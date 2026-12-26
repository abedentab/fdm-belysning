"""Date and rule calculations, independent of the dashboard."""
from datetime import datetime, timedelta, timezone
from functools import lru_cache

from astral import Observer
from astral.sun import dawn, dusk

UTC = timezone.utc


def local_time(at, tz):
    return datetime.fromtimestamp(at, tz)


def weekday(at, tz):
    # Same weekday numbering as the card: Sunday is zero.
    return (local_time(at, tz).weekday() + 1) % 7


def wall_time(day, seconds, tz):
    """Skip a non-existent wall time in the spring. Use the first in autumn."""
    dt = datetime(day.year, day.month, day.day, tzinfo=tz) + timedelta(seconds=seconds)
    at = dt.timestamp()
    if local_time(at, tz).replace(tzinfo=None) != dt.replace(tzinfo=None):
        return None
    return int(at)


def resume_time(now, seconds, tz):
    today = local_time(now, tz).date()
    for delta in range(3):
        at = wall_time(today + timedelta(days=delta), seconds, tz)
        if at is not None and at > now:
            return at
    raise ValueError("Ogiltig tid för återstart")


@lru_cache(maxsize=256)
def civil(day, kind, site):
    fn = dawn if kind == "dawn" else dusk
    try:
        value = fn(Observer(*site), date=day, depression=6, tzinfo=UTC)
    except ValueError:
        return None
    return round(value.timestamp())


def next_event(program, now, tz, site):
    """Honor the weekday of the actual action, including offsets across midnight."""
    day = local_time(now, tz).date()
    best = None

    def consider(at, action, source, days):
        nonlocal best
        if at is None or at <= now or weekday(at, tz) not in days:
            return
        if best is None or at < best["at"] or (at == best["at"] and action == "off"):
            best = {"at": at, "action": action, "source": source}

    timer = program["timer"]
    for i in range(-1, 9):
        date = day + timedelta(days=i)
        for action in ("on", "off"):
            cfg = timer[action]
            if cfg["enabled"]:
                consider(wall_time(date, cfg["seconds"], tz), action, "timer", timer["days"])
        for key in ("dawn", "dusk"):
            cfg = program[key]
            if cfg["enabled"]:
                base = civil(date, key, site)
                if base is not None:
                    consider(base + 60 * cfg["offset"], cfg["action"], key, cfg["days"])
        if best and date > local_time(best["at"], tz).date():
            break
    return best


def match(rules, source, state, now, tz, site):
    """Return matching rules; an explicit off wins over on."""
    date = local_time(now, tz).date()
    start, end = civil(date, "dawn", site), civil(date, "dusk", site)
    phase = None
    if start is not None and end is not None:
        phase = "light" if start <= now < end else "dark"
    hits = [r for r in rules if r["enabled"] and r["entity"] == source
            and r["when"] == state and weekday(now, tz) in r["days"]
            and r["condition"] in ("always", phase)]
    return next((r for r in hits if r["action"] == "off"),
                next((r for r in hits if r["restart"]), hits[0] if hits else None))
