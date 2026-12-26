"""FdM Belysning: local, persistent per-light scheduling."""
import asyncio
from copy import deepcopy
from datetime import datetime, timedelta
import logging
from pathlib import Path
import time
from zoneinfo import ZoneInfo

import voluptuous as vol

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_point_in_utc_time, async_track_state_change_event
from homeassistant.helpers.service import async_register_admin_service
from homeassistant.helpers.storage import Store

from .plan import UTC, civil, local_time, match, next_event, resume_time, wall_time, weekday

DOMAIN = "fdm_belysning"
LOG = logging.getLogger(__name__)
CARD_PATH = "/fdm_belysning/fdm-belysning.js"
CARD_URL = f"{CARD_PATH}?v=1.0.0"
LIGHT = vol.All(cv.entity_id, vol.Match(r"^light\.[a-z0-9_]{1,220}$"))
SOURCE = vol.All(cv.entity_id, vol.Match(r"^(binary_sensor|light|switch|input_boolean)\.[a-z0-9_]+$"))
ACTION = vol.In(("on", "off"))
DAY_LIST = vol.All([vol.All(int, vol.Range(min=0, max=6))], vol.Length(min=1, max=7))
TIME = {vol.Required("enabled"): bool,
        vol.Required("seconds"): vol.All(int, vol.Range(min=0, max=86399))}
SOLAR = {vol.Required("enabled"): bool, vol.Required("action"): ACTION,
         vol.Required("offset"): vol.All(int, vol.Range(min=-720, max=720)),
         vol.Required("days"): DAY_LIST}
RULE = {vol.Required("enabled"): bool, vol.Required("entity"): vol.Any("", SOURCE),
        vol.Required("when"): ACTION, vol.Required("action"): ACTION,
        vol.Required("condition"): vol.In(("always", "light", "dark")),
        vol.Required("days"): DAY_LIST, vol.Required("restart"): bool}
PROGRAM = vol.Schema({
    vol.Required("timer"): {vol.Required("on"): TIME, vol.Required("off"): TIME,
                           vol.Required("days"): DAY_LIST},
    vol.Required("count"): {vol.Required("enabled"): bool,
                           vol.Required("seconds"): vol.All(int, vol.Range(min=0, max=863999999)),
                           vol.Required("days"): DAY_LIST},
    vol.Required("dawn"): SOLAR, vol.Required("dusk"): SOLAR,
    vol.Required("rules"): vol.All([RULE], vol.Length(max=32)),
})
SAVE = vol.Schema({vol.Required("light"): LIGHT, vol.Required("program"): PROGRAM,
                   vol.Required("revision"): vol.All(int, vol.Range(min=0))})
PAUSE = vol.Schema({vol.Required("light"): LIGHT, vol.Required("paused"): bool,
                    vol.Optional("seconds"): vol.All(int, vol.Range(min=0, max=86399))})


def validate(light, program):
    timer = program["timer"]
    if timer["on"]["enabled"] and timer["off"]["enabled"] and timer["on"]["seconds"] == timer["off"]["seconds"]:
        raise HomeAssistantError("Välj olika tider för Tänd och Släck.")
    if program["count"]["enabled"] and not program["count"]["seconds"]:
        raise HomeAssistantError("Nedräkningen måste vara längre än noll.")
    for r in program["rules"]:
        if r["entity"] == light or (r["enabled"] and not r["entity"]):
            raise HomeAssistantError("Välj en annan enhet för regeln.")
        if r["restart"] and (r["when"] != "on" or r["action"] != "on"):
            raise HomeAssistantError("Omstart kräver att regeln tänder lampan.")


async def async_setup(hass, config):
    # Load the card from this integration, without writing to www or dashboard resources.
    await hass.http.async_register_static_paths([
        StaticPathConfig(CARD_PATH, str(Path(__file__).with_name("fdm-belysning.js")), False)
    ])
    add_extra_js_url(hass, CARD_URL)

    async def dispatch(call):
        manager = hass.data.get(DOMAIN)
        if manager is None or not manager.ready:
            raise HomeAssistantError("Aktivera FdM Belysning under Enheter och tjänster.")
        await manager.configure(call)

    async_register_admin_service(hass, DOMAIN, "save", dispatch, schema=SAVE)
    async_register_admin_service(hass, DOMAIN, "pause", dispatch, schema=PAUSE)
    return True


async def async_setup_entry(hass, entry):
    manager = Manager(hass)
    await manager.load()
    hass.data[DOMAIN] = manager
    entry.runtime_data = manager
    if hass.is_running:
        manager.start()
    else:
        manager.start_listener = hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, manager.start)
    return True


async def async_unload_entry(hass, entry):
    await entry.runtime_data.stop()
    hass.data.pop(DOMAIN, None)
    return True


class Manager:
    def __init__(self, hass):
        self.hass = hass
        self.store = Store(hass, 1, DOMAIN)
        self.items = {}
        self.ready = False
        self.start_listener = None
        self.lock = asyncio.Lock()

    async def load(self):
        data = await self.store.async_load() or {}
        for light, saved in data.items():
            try:
                light = LIGHT(light)
                program = PROGRAM(saved["program"])
                validate(light, program)
                saved["program"] = program
                self.items[light] = LightProgram(self, light, saved)
            except (KeyError, TypeError, vol.Invalid, HomeAssistantError):
                LOG.error("Felaktig sparad konfiguration för %s. Programmet körs inte.", light)

    @callback
    def start(self, event=None):
        self.start_listener = None
        self.ready = True
        for item in self.items.values():
            item.listen()
            item.restore(time.time())
        self.persist()

    async def stop(self):
        self.ready = False
        if self.start_listener:
            self.start_listener()
        for item in self.items.values():
            item.detach()
            self.hass.states.async_remove(item.sensor)
        async with self.lock:
            await self.store.async_save(self.data())

    def data(self):
        return {key: deepcopy(item.saved) for key, item in self.items.items()}

    @callback
    def persist(self):
        self.store.async_delay_save(self.data, 1)

    async def configure(self, call):
        data = call.data
        light = data["light"]
        async with self.lock:
            if not self.ready:
                raise HomeAssistantError("FdM Belysning är inte aktiv.")
            if self.hass.states.get(light) is None:
                raise HomeAssistantError("Lampan finns inte i Home Assistant.")
            item = self.items.get(light)
            if call.service == "save":
                program = data["program"]
                validate(light, program)
                for rule in program["rules"]:
                    if rule["enabled"] and not self.hass.states.get(rule["entity"]):
                        raise HomeAssistantError("Enhet för regel saknas.")
                if data["revision"] != (item.saved["revision"] if item else 0):
                    raise HomeAssistantError("Inställningarna har ändrats. Ladda om panelen.")
                if not item:
                    item = self.items[light] = LightProgram(self, light, {})
                item.update(program, time.time())
            else:
                if item is None:
                    raise HomeAssistantError("Spara inställningarna först.")
                item.pause(data["paused"], data.get("seconds"), time.time())
            await self.store.async_save(self.data())


class LightProgram:
    def __init__(self, manager, light, saved):
        self.manager = manager
        self.hass = manager.hass
        self.light = light
        self.sensor = DOMAIN + "." + light.split(".", 1)[1]
        self.saved = saved
        self.saved.setdefault("paused", False)
        self.saved.setdefault("resume", 0)
        self.saved.setdefault("frozen", 0)
        self.saved.setdefault("until", 0)
        self.saved.setdefault("revision", 0)
        self.unlisten = None
        self.cancel = None
        self.next = None
        self.error = ""

    @property
    def program(self):
        return self.saved["program"]

    @property
    def zone(self):
        return ZoneInfo(self.hass.config.time_zone)

    @property
    def site(self):
        cfg = self.hass.config
        return (cfg.latitude, cfg.longitude, cfg.elevation or 0)

    def state(self):
        current = self.hass.states.get(self.light)
        return current.state if current else "unavailable"

    @callback
    def detach(self):
        if self.cancel:
            self.cancel()
            self.cancel = None
        if self.unlisten:
            self.unlisten()
            self.unlisten = None

    @callback
    def listen(self):
        self.detach()
        watch = {self.light} | {r["entity"] for r in self.program["rules"] if r["enabled"]}
        self.unlisten = async_track_state_change_event(self.hass, list(watch), self.changed)

    @callback
    def restore(self, now):
        s = self.saved
        if self.state() == "off":
            s["until"] = s["frozen"] = 0
        if s["paused"] and s["resume"] and s["resume"] <= now:
            self.resume(s["resume"])
        if not s["paused"] and s["until"] and s["until"] <= now:
            self.expire()
        self.arm(now)

    @callback
    def update(self, program, now):
        previous = self.saved.get("program", {}).get("count")
        self.saved["program"] = deepcopy(program)
        self.saved["revision"] += 1
        self.error = ""
        if not program["count"]["enabled"]:
            self.saved["until"] = self.saved["frozen"] = 0
        elif self.state() == "on" and not self.saved["paused"] and previous != program["count"]:
            self.start_count(now)
        self.listen()
        self.arm(now)

    @callback
    def start_count(self, now):
        c = self.program["count"]
        if c["enabled"] and weekday(now, self.zone) in c["days"]:
            self.saved["until"] = now + c["seconds"]
            return True
        return False

    @callback
    def pause(self, value, seconds, now):
        s = self.saved
        if value:
            if not s["paused"]:
                s["frozen"] = max(0, s["until"] - now)
                s["until"] = 0
            s["paused"] = True
            s["resume"] = resume_time(now, seconds, self.zone) if seconds is not None else 0
        elif s["paused"]:
            self.resume(now)
        self.arm(now)

    @callback
    def resume(self, at):
        s = self.saved
        s["paused"] = False
        s["resume"] = 0
        if s["frozen"] and self.state() == "on" and self.program["count"]["enabled"]:
            s["until"] = at + s["frozen"]
        s["frozen"] = 0

    @callback
    def changed(self, event):
        if not self.manager.ready:
            return
        old, new = event.data["old_state"], event.data["new_state"]
        if new is None or new.state not in ("on", "off") or (old and old.state == new.state):
            return
        now = time.time()
        s = self.saved
        if new.entity_id == self.light:
            self.error = ""
            if new.state == "off":
                s["until"] = s["frozen"] = 0
            elif not s["paused"]:
                if old and old.state == "off":
                    self.start_count(now)
                elif s["until"] and s["until"] <= now:
                    self.expire()
            self.arm(now)
            self.manager.persist()
        elif not s["paused"] and old and old.state in ("on", "off"):
            picked = match(self.program["rules"], new.entity_id, new.state, now, self.zone, self.site)
            if picked:
                if picked["restart"] and self.state() == "on":
                    if self.start_count(now):
                        self.arm(now)
                        self.manager.persist()
                else:
                    self.send(picked["action"])

    @callback
    def send(self, action):
        if self.state() not in ("on", "off") or self.state() == action:
            return
        self.hass.async_create_task(self.act(action))

    async def act(self, action):
        if self.saved["paused"] or not self.manager.ready:
            return
        try:
            await self.hass.services.async_call("light", "turn_" + action,
                                               {"entity_id": self.light}, blocking=True)
        except Exception as exc:
            LOG.warning("Kunde inte styra %s: %s", self.light, exc)
            self.error = "Kunde inte styra lampan. Kontrollera anslutningen."
            self.publish(time.time())

    @callback
    def expire(self):
        if self.state() in ("off", "on"):
            self.saved["until"] = 0
            self.send("off")

    @callback
    def arm(self, now):
        if self.cancel:
            self.cancel()
        s = self.saved
        day = local_time(now, self.zone).date()
        midnight = wall_time(day + timedelta(days=1), 0, self.zone)
        due = [midnight or now + 3600]
        self.next = None
        if s["paused"]:
            if s["resume"]:
                due.append(s["resume"])
        else:
            self.next = next_event(self.program, now, self.zone, self.site)
            if self.next:
                due.append(self.next["at"])
            if s["until"] > now:
                due.append(s["until"])
        self.cancel = async_track_point_in_utc_time(
            self.hass, self.wake, datetime.fromtimestamp(min(due), UTC))
        self.publish(now)

    @callback
    def wake(self, when):
        self.cancel = None
        if not self.manager.ready:
            return
        now = max(time.time(), when.timestamp())
        s = self.saved
        if s["paused"] and s["resume"] and s["resume"] <= now:
            self.resume(s["resume"])
        if not s["paused"]:
            if s["until"] and s["until"] <= now:
                self.expire()
            elif self.next and self.next["at"] <= now:
                self.send(self.next["action"])
        self.arm(now)
        self.manager.persist()

    @callback
    def publish(self, now):
        date = local_time(now, self.zone).date()
        attrs = deepcopy(self.saved)
        attrs["next"] = self.next
        attrs["timezone"] = self.hass.config.time_zone
        attrs["error"] = self.error
        attrs["solar"] = {key: civil(date, key, self.site) for key in ("dawn", "dusk")}
        attrs["friendly_name"] = "FdM · " + self.light
        self.hass.states.async_set(self.sensor, "paused" if self.saved["paused"] else "ready", attrs)
