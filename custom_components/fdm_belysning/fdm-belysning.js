const PANEL="<div id=\"infart\" class=\"fdm-light\" lang=\"sv\">\n <section>\n  \n  <div class=\"top\">\n   <button id=\"lamp\" type=\"button\" class=\"cursor-interaction\" aria-pressed=\"false\" aria-label=\"Belysning infart\" aria-description=\"Långt tryck öppnar inställningarna.\">\n    <ha-icon icon=\"mdi:lightbulb\" aria-hidden=\"true\"></ha-icon>\n    <ha-icon id=\"programMark\" icon=\"mdi:clock-outline\" aria-hidden=\"true\" hidden></ha-icon>\n    <span id=\"lampName\">Belysning</span><small id=\"state\">Av</small>\n   </button>\n  </div>\n  <div id=\"editor\" hidden>\n  <div class=\"row\"><button id=\"close\" type=\"button\" class=\"action\">Stäng</button><button type=\"button\" class=\"action\" id=\"save\">Spara inställningar</button></div>\n  <div id=\"message\" role=\"status\"></div>\n  <div id=\"pauseBox\">\n   <label class=\"switch cursor-interaction\"><ha-icon icon=\"mdi:pause\" aria-hidden=\"true\"></ha-icon><span>Pausa automatiken</span><input id=\"pause\" type=\"checkbox\" role=\"switch\"></label>\n   <div id=\"pauseFields\" hidden>\n    <div class=\"pauseOptions\">\n     <select id=\"resumeMode\" aria-label=\"Avsluta pausen\"><option value=\"manual\">Tills jag slår av pausen</option><option value=\"time\">Återuppta kl.</option></select>\n     <input id=\"resumeTime\" type=\"time\" value=\"00:00\" aria-label=\"Återuppta automatiken klockan\" hidden required>\n    </div>\n    <small id=\"pauseStatus\" role=\"status\"></small>\n   </div>\n  </div>\n  <div class=\"row test\"><span>Nästa händelse</span><small id=\"next\" aria-live=\"polite\"></small></div>\n  <div id=\"running\" hidden><span id=\"remain\"></span><progress id=\"bar\" max=\"1\" value=\"0\" aria-label=\"Tid kvar\"></progress></div>\n  <details id=\"timer\" open>\n   <summary class=\"cursor-interaction\"><span id=\"timerDot\" class=\"dot\"></span><span class=\"menuName\">Timer</span><small id=\"timerState\">Avstängd</small></summary>\n   <div class=\"times\">\n    <span></span><small><span class=\"long\">Timmar</span><span class=\"short\" aria-hidden=\"true\">Tim</span></small><small><span class=\"long\">Minuter</span><span class=\"short\" aria-hidden=\"true\">Min</span></small><small><span class=\"long\">Sekunder</span><span class=\"short\" aria-hidden=\"true\">Sek</span></small>\n    <label class=\"switch\"><input id=\"on\" type=\"checkbox\" role=\"switch\">Tänd</label>\n    <input id=\"onH\" aria-label=\"Tänd, timmar\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"23\" value=\"0\" required>\n    <input id=\"onM\" aria-label=\"Tänd, minuter\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"59\" value=\"0\" required>\n    <input id=\"onS\" aria-label=\"Tänd, sekunder\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"59\" value=\"0\" required>\n    <label class=\"switch\"><input id=\"off\" type=\"checkbox\" role=\"switch\">Släck</label>\n    <input id=\"offH\" aria-label=\"Släck, timmar\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"23\" value=\"0\" required>\n    <input id=\"offM\" aria-label=\"Släck, minuter\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"59\" value=\"0\" required>\n    <input id=\"offS\" aria-label=\"Släck, sekunder\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"59\" value=\"0\" required>\n   </div>\n   <fieldset><legend>Veckodagar</legend><div class=\"week\" id=\"timerWeek\"></div></fieldset>\n   <div id=\"timerError\" role=\"alert\" hidden></div>\n  </details>\n  <details id=\"count\">\n   <summary class=\"cursor-interaction\"><span id=\"countDot\" class=\"dot\"></span><span class=\"menuName\">Nedräkning</span><small id=\"countState\">Avstängd</small></summary>\n   <fieldset>\n    <legend>Släck efter</legend>\n    <div class=\"duration\">\n     <label><span>Dagar</span><input id=\"d\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"9999\" value=\"0\" required></label>\n     <label><span><span class=\"long\">Timmar</span><span class=\"short\" aria-hidden=\"true\">Tim</span></span><input id=\"h\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"23\" value=\"0\" required></label>\n     <label><span><span class=\"long\">Minuter</span><span class=\"short\" aria-hidden=\"true\">Min</span></span><input id=\"m\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"59\" value=\"0\" required></label>\n     <label><span><span class=\"long\">Sekunder</span><span class=\"short\" aria-hidden=\"true\">Sek</span></span><input id=\"s\" type=\"number\" inputmode=\"numeric\" min=\"0\" max=\"59\" value=\"0\" required></label>\n    </div>\n   </fieldset>\n   <fieldset><legend>Startdagar</legend><div class=\"week\" id=\"countWeek\"></div></fieldset>\n   <div class=\"row\"><label class=\"switch\"><input id=\"active\" type=\"checkbox\" role=\"switch\" disabled>Aktiv</label><small id=\"duration\"></small></div>\n   <div id=\"countError\" role=\"alert\" hidden></div>\n  </details>\n  <details id=\"twilight\">\n   <summary class=\"cursor-interaction\"><span id=\"twilightDot\" class=\"dot\"></span><span class=\"menuName\">Gryning och skymning</span><small id=\"twilightState\">Avstängd</small></summary>\n   <div class=\"twilightRules\">\n    <div id=\"dawnFields\" class=\"phase dawn\" role=\"group\" aria-labelledby=\"dawnTitle\">\n     <div class=\"phaseHead\"><ha-icon icon=\"mdi:weather-sunset-up\" aria-hidden=\"true\"></ha-icon><h3 id=\"dawnTitle\">Gryning</h3><label class=\"switch\"><span>Aktiv</span><input type=\"checkbox\" id=\"dawnactive\" role=\"switch\" aria-label=\"Aktivera gryning\"></label></div>\n    </div>\n    <div id=\"duskFields\" class=\"phase dusk\" role=\"group\" aria-labelledby=\"duskTitle\">\n     <div class=\"phaseHead\"><ha-icon icon=\"mdi:weather-sunset-down\" aria-hidden=\"true\"></ha-icon><h3 id=\"duskTitle\">Skymning</h3><label class=\"switch\"><span>Aktiv</span><input type=\"checkbox\" id=\"duskactive\" role=\"switch\" aria-label=\"Aktivera skymning\"></label></div>\n    </div>\n   </div>\n  </details>\n  <details id=\"rules\">\n   <summary class=\"cursor-interaction\"><span id=\"rulesDot\" class=\"dot\"></span><span class=\"menuName\">Regler</span><small id=\"rulesState\">Avstängda</small></summary>\n   <div id=\"ruleList\"></div>\n   <button type=\"button\" class=\"action cursor-interaction\" id=\"addRule\">+ Lägg till regel</button>\n  </details>\n  </div>\n </section>\n <template id=\"sunFields\">\n  <div class=\"phaseTime\"><span data-part=\"preview\"></span></div>\n  <div class=\"solar\">\n   <label>Åtgärd<select data-part=\"action\"><option value=\"on\">Tänd</option><option value=\"off\">Släck</option></select></label>\n   <label>Tidpunkt<select data-part=\"when\"><option value=\"-1\">Före</option><option value=\"0\" selected>Vid</option><option value=\"1\">Efter</option></select></label>\n   <label><span><span class=\"long\">Minuter</span><span class=\"short\" aria-hidden=\"true\">Min</span></span><input data-part=\"minutes\" type=\"number\" inputmode=\"numeric\" value=\"0\" min=\"0\" max=\"720\" required></label>\n  </div>\n  <fieldset><legend>Veckodagar</legend><div class=\"week\" data-part=\"Week\"></div></fieldset>\n  <div data-part=\"Error\" role=\"alert\" hidden></div>\n </template>\n <template id=\"ruleTemplate\">\n  <div class=\"phase rule\" role=\"group\">\n   <div class=\"phaseHead\"><h3 data-part=\"title\"></h3><label class=\"switch\"><span>Aktiv</span><input type=\"checkbox\" role=\"switch\" data-part=\"enabled\"></label></div>\n   <div class=\"ruleFields\">\n    <label>Enhet<select data-part=\"entity\"></select></label>\n    <label>När<select data-part=\"event\"><option value=\"on\">Slås på / registrerar</option><option value=\"off\">Slås av / återgår</option></select></label>\n    <label>Om<select data-part=\"condition\">\n     <option value=\"always\">Alltid</option>\n     <option value=\"dark\">Skymning till gryning</option>\n     <option value=\"light\">Gryning till skymning</option>\n    </select></label>\n    <label>Gör<select data-part=\"action\"><option value=\"on\">Tänd lampan</option><option value=\"off\">Släck lampan</option></select></label>\n   </div>\n   <label class=\"switch restart\"><input data-part=\"restart\" type=\"checkbox\">Starta om nedräkningen vid ny aktivering</label>\n   <fieldset><legend>Veckodagar</legend><div class=\"week\" data-part=\"week\"></div></fieldset>\n   <div data-part=\"error\" role=\"alert\" hidden></div>\n   <div class=\"row ruleFoot\"><small data-part=\"hint\"></small><button type=\"button\" data-part=\"delete\" class=\"remove cursor-interaction\">Ta bort</button></div>\n  </div>\n </template>\n</div>\n<style>\n#infart{color-scheme:light dark;--ink:light-dark(#30363b,#e5eaef);--sub:light-dark(#535f67,#bcc7d1);--line:light-dark(#dce0e4,#414951);--paper:light-dark(#fff,#21262d);--soft:light-dark(#f5f7f9,#2b323a);font:400 16px/1.35 system-ui,sans-serif;container:panel / inline-size;color:var(--ink);padding:0}\n#infart [hidden]{display:none!important}\n#infart *{box-sizing:border-box;font-size:inherit;line-height:inherit}\n#infart section{margin:auto;container:content / inline-size}\n#infart section:has(#editor:not([hidden])){background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px}\n#infart .top,#infart .row,#infart summary,#infart .switch,#infart .phaseHead{display:flex;align-items:center;gap:10px}\n#infart button,#infart input,#infart select,#infart summary{font:inherit;color:inherit}\n#infart #lamp{display:grid;justify-items:start;gap:4px;position:relative;width:100%;min-width:0;text-align:left;background:light-dark(#e6e7e8,#373d44);border:1px solid transparent;border-radius:10px;padding:10px;touch-action:manipulation;user-select:none;-webkit-touch-callout:none}\n#infart #lamp[aria-pressed=true]{background:light-dark(#fff,#313338);border-color:var(--line)}\n#infart #lamp ha-icon[icon=\"mdi:lightbulb\"]{margin-bottom:10px;color:var(--sub)}\n#infart #lamp #programMark{position:absolute;top:10px;right:10px;--mdc-icon-size:18px;width:18px;height:18px;color:light-dark(#087ba5,#75cef5);pointer-events:none}\n#infart.paused #lamp #programMark{color:var(--sub)}\n#infart #lamp[aria-pressed=true] ha-icon[icon=\"mdi:lightbulb\"]{color:light-dark(#bb8500,#f6cf41);fill:light-dark(#ffe28d,#775600)}\n#infart small{color:var(--sub)}\n#infart #running{margin-bottom:12px}\n#infart #remain{font-variant-numeric:tabular-nums;color:var(--ink);overflow-wrap:anywhere}\n#infart #editor{margin-top:12px}\n#infart progress{width:100%;height:8px;display:block;accent-color:light-dark(#27894c,#5cca7d)}\n#infart details{border-top:1px solid var(--line)}\n#infart details[open]{padding-bottom:10px}\n#infart summary{display:grid;min-height:52px;grid-template-columns:13px minmax(0,1fr) max-content 14px;list-style:none;gap:8px;align-items:center;padding:5px 0}\n#infart summary::-webkit-details-marker{display:none}\n#infart summary small{text-align:right;white-space:nowrap}\n#infart summary:after{content:'';border-right:2px solid var(--sub);border-bottom:2px solid var(--sub);width:9px;height:9px;transform:rotate(45deg);margin:0 0 4px;justify-self:center;flex-shrink:0}\n#infart details[open] summary:after{transform:rotate(225deg);margin-top:8px}\n#infart .dot{width:13px;height:13px;flex-shrink:0;border-radius:50%;background:light-dark(#93999e,#98a3ac)}\n#infart .dot.on{background:light-dark(#248440,#46c46e)}\n#infart .paused .dot.on{background:light-dark(#b57600,#ffc356)}\n#infart fieldset{margin:0 0 12px;padding:0;border:0;min-width:0}\n#infart legend{padding:0;margin:0 0 8px;font-weight:500}\n#infart .duration,#infart .week,#infart .times,#infart .solar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n#infart .times{grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:14px}\n#infart .solar{grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:14px}\n#infart .solar label,#infart .times small,#infart .duration label{color:var(--sub);text-align:center;min-width:0}\n#infart .duration label,#infart .solar label{display:grid;gap:5px}\n#infart input[type=number],#infart input[type=time],#infart select{width:100%;height:46px;min-width:0;border:1px solid var(--line);border-radius:8px;background:var(--paper);padding:3px;text-align:center;color:var(--ink);font-variant-numeric:tabular-nums}\n#infart input[type=number]{appearance:textfield;cursor:text}\n#infart input[type=number]::-webkit-inner-spin-button,#infart input[type=number]::-webkit-outer-spin-button{appearance:none;margin:0}\n#infart input:invalid{border-color:light-dark(#b43629,#ff9184)}\n#infart .week{grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}\n#infart .week label{display:block;position:relative}\n#infart .week input{inset:0;position:absolute;opacity:0;width:100%;height:100%;margin:0}\n#infart .week span{display:grid;place-items:center;min-height:44px;border:1px solid var(--line);border-radius:8px;letter-spacing:-.3px;color:var(--sub);background:var(--paper)}\n#infart .week input:checked+span{color:light-dark(#fff,#102833);background:light-dark(#087da5,#7ccce7);border-color:transparent;font-weight:500}\n#infart .week input:focus-visible+span{outline:2px solid currentColor;outline-offset:2px}\n#infart .row{justify-content:space-between;flex-wrap:wrap;gap:4px 10px}\n#infart .test{margin:12px 0}\n#infart .switch{min-height:44px;gap:8px}\n#infart .switch input{width:22px;height:22px;accent-color:light-dark(#258341,#5cca7d);margin:0;flex-shrink:0}\n#infart .action,#infart .remove{padding:9px 12px;font-weight:500;background:light-dark(#e3f3fa,#233d49);color:light-dark(#075d80,#b0e8ff);border:1px solid light-dark(#b6dce9,#437183);border-radius:8px;min-height:46px}\n#infart .action:disabled{background:var(--soft);color:var(--sub);border-color:var(--line);cursor:default}\n#infart [role=alert]{color:light-dark(#aa3428,#ff9e92);margin:6px 0}\n#infart .twilightRules,#infart #ruleList{display:grid;gap:14px}\n#infart .phase,#infart #pauseBox{background:var(--soft);border-radius:12px;padding:8px 12px 12px;min-width:0}\n#infart .phaseHead ha-icon,#infart #pauseBox ha-icon{width:21px;height:21px;flex-shrink:0;color:light-dark(#a76605,#f9c160)}\n#infart .dusk .phaseHead ha-icon{color:light-dark(#505c9f,#b2bcff)}\n#infart .phaseHead h3{margin:0;font:inherit;font-weight:500;flex:1}\n#infart .phaseTime{font-variant-numeric:tabular-nums;color:var(--sub);margin-bottom:12px}\n#infart .phase fieldset{margin-bottom:0}\n#infart input[role=switch]:not(#active):not(#on):not(#off){appearance:none;width:40px;height:24px;padding:3px;border-radius:20px;background:light-dark(#818a93,#687381);display:flex;align-items:center}\n#infart input[role=switch]:not(#active):not(#on):not(#off):before{content:'';width:18px;height:18px;background:light-dark(#fff,#f8f9fa);border-radius:50%}\n#infart input[role=switch]:not(#active):not(#on):not(#off):checked{background:light-dark(#278342,#3d905a);justify-content:flex-end}\n#infart #pauseBox{margin-top:12px;padding:2px 12px}\n#infart #pauseBox .switch span{flex:1;font-weight:500}\n#infart .paused #pauseBox{background:light-dark(#fff2d6,#403422)}\n#infart #pauseBox #pause:checked{background:light-dark(#a96600,#bd7811)}\n#infart #pauseFields{padding:4px 0 10px}\n#infart .pauseOptions,#infart .testEvent{display:flex;gap:8px;align-items:center}\n#infart .pauseOptions select,#infart .testEvent select,#infart .ruleFields select{text-align:left;padding:4px 6px;flex:1;min-width:0}\n#infart #resumeTime{width:110px;flex-shrink:0}\n#infart #pauseStatus{display:block;margin-top:8px;color:var(--ink)}\n#infart .ruleFields{display:grid;gap:8px;margin:6px 0 10px}\n#infart .ruleFields label{display:grid;grid-template-columns:56px minmax(0,1fr);align-items:center;gap:6px;}\n#infart .restart{margin-bottom:8px}\n#infart .ruleFoot{margin-top:6px}\n#infart .ruleFoot small{flex:1;min-width:0}\n#infart .remove{border:0;color:light-dark(#9e3731,#ffaba6);background:transparent}\n#infart #addRule{margin-top:10px}\n\n#infart .short{display:none}\n#infart .times .switch{gap:6px;min-width:0}\n#infart .times small,#infart .duration label>span{white-space:nowrap}\n#infart .menuName{min-width:0;overflow-wrap:normal}\n#infart .week label,#infart .week span{min-width:0}\n#infart .ruleFields select,#infart .testEvent select{min-width:0}\n#infart #lamp>span{overflow-wrap:normal}\n#infart .test{gap:8px}\n#infart .test small{font-variant-numeric:tabular-nums}\n#infart .phaseHead,#infart .row{min-width:0}\n#infart .phaseHead h3{min-width:0}\n#infart .phaseHead .switch{flex-shrink:0}\n#infart .switch:not(.restart){white-space:nowrap}\n#infart .ruleFields label{min-width:0}\n#infart #pauseBox .switch span{min-width:0}\n#infart .phaseTime{font-variant-numeric:tabular-nums}\n@container panel (width < 425px){\n #infart section:has(#editor:not([hidden])){padding:10px}\n #infart #lamp{padding:9px}\n #infart .phase{padding:8px}\n #infart .ruleFields label{grid-template-columns:minmax(0,1fr);gap:4px}\n #infart .ruleFields select{width:100%}\n #infart .test{display:grid;grid-template-columns:1fr}\n #infart .test small{text-align:center}\n #infart .test small:empty{display:none}\n #infart .test button{width:100%}\n}\n@container content (width < 336px){\n #infart .times,#infart .duration{gap:4px}\n #infart .long{display:none}\n #infart .short{display:inline}\n #infart .times .switch{gap:4px}\n #infart .times .switch input{width:20px;height:20px}\n #infart .week{gap:3px}\n #infart summary{gap:5px;min-height:56px}\n #infart .menuName{letter-spacing:-.25px}\n #infart .phase{padding:8px 6px}\n #infart .solar{gap:4px}\n #infart .solar select{padding:1px}\n #infart .testEvent{display:grid;grid-template-columns:minmax(0,1fr)}\n #infart .testEvent button{width:100%}\n #infart .pauseOptions{flex-wrap:wrap}\n #infart .pauseOptions select{min-width:148px}\n #infart #resumeTime{flex:1;min-width:100px}\n}\n@container content (width < 292px){\n #infart .week{gap:2px}\n #infart .week span{letter-spacing:-.7px}\n #infart .phase{padding-inline:4px}\n #infart .times .switch{gap:3px}\n #infart .times .switch input{width:18px;height:18px}\n #infart .times,#infart .duration{gap:3px}\n}\n\n#infart{--paper:var(--ha-card-background,var(--card-background-color,#fff));--ink:var(--primary-text-color,#30363b);--sub:var(--secondary-text-color,#535f67);--line:var(--divider-color,#dce0e4);--soft:var(--secondary-background-color,#f5f7f9)}\n#infart button:not(:disabled),#infart summary,#infart .switch,#infart .week label,#infart select{cursor:pointer}\n#infart #lampName{overflow-wrap:anywhere;min-width:0;max-width:100%}\n#infart #message:not(:empty){margin:10px 0;color:var(--ink);overflow-wrap:anywhere}\n#infart #save:not(:disabled){background:var(--primary-color,#007eaa);color:var(--text-primary-color,#fff)}\n#infart #lamp ha-icon{--mdc-icon-size:24px}\n#infart #lamp[aria-pressed=true] ha-icon[icon=\"mdi:lightbulb\"]{color:#e5ba38}\n#infart select{max-width:100%}\n#infart .ruleFields label{min-width:0}\n#infart #next{overflow-wrap:anywhere}\n#infart #pauseBox{margin-bottom:8px}\n#infart #editor>.row{gap:6px}\n#infart #editor>.row button{flex:1}\n#infart #editor>.row #save{flex:2}\n#infart .row.test{display:flex;align-items:center;justify-content:space-between}\n#infart .row.test span{color:var(--ink)}\n#infart .row.test small{text-align:right}\n#infart .week span{min-height:44px}\n@container content (width < 285px){#infart .week span{letter-spacing:-.7px}#infart .week{gap:2px}#infart .phase{padding-inline:3px}#infart .times .switch{gap:2px}#infart .times .switch input{width:16px;height:16px}#infart .menuName{overflow-wrap:anywhere}}\n</style>\n";

function connect(card){
 const root=card.shadowRoot.getElementById('infart'),el=id=>root.querySelector('#'+id);
 const entity=card.config.entity, sensor='fdm_belysning.'+entity.slice(6);
 const days=['Söndag','Måndag','Tisdag','Onsdag','Torsdag','Fredag','Lördag'];
 const pad=n=>String(n).padStart(2,'0');
 let zone;
 function local(t){
   const p={};for(const item of zone.formatToParts(t))p[item.type]=+item.value;
   return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
 }
 function clockText(t,seconds=true){
   const d=new Date(local(t));
   return days[d.getUTCDay()].slice(0,3)+' '+pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())+(seconds?':'+pad(d.getUTCSeconds()):'');
 }
 const sunKeys=['dawn','dusk'], keys=['timer','count',...sunKeys], menus=['timer','count','twilight','rules'];
 for(const key of sunKeys){
   const fragment=el('sunFields').content.cloneNode(true);
   for(const node of fragment.querySelectorAll('[data-part]'))node.id=key+node.dataset.part;
   el(key+'Fields').append(fragment);
   el(key+'action').value=key==='dusk'?'on':'off';
   el(key+'when').value='0';
 }
 function week(container){
   return [1,2,3,4,5,6,0].map(day=>{
     const label=document.createElement('label'), box=document.createElement('input'), name=document.createElement('span');
     label.className='cursor-interaction';box.type='checkbox';box.checked=true;box.value=String(day);box.setAttribute('aria-label',days[day]);
     name.textContent=days[day].slice(0,3);
     label.append(box,name);container.append(label);
     return box;
   });
 }
 const weeks=Object.fromEntries(keys.map(k=>[k,week(el(k+'Week'))]));
 const lamp=el('lamp'),active=el('active'),nums=Array.from(root.querySelectorAll('input[type=number]'));
 let lit=false,until=0,clock=Date.now(),press=0,held=false,previewDay=null;
 let paused=false, frozen=0, resumeAt=0, ruleId=0, revision=-1, data={}, dirty=false, busy=false;
 let lastZone='', defined=false, saved=false;
 const rules=[];
 const number=id=>Number(el(id).value);
 const chosen=boxes=>boxes.filter(f=>f.checked).map(f=>Number(f.value));
 function text(id,message){const target=el(id);if(target.textContent!==message)target.textContent=message}
 function span(n){return (n>=86400?Math.floor(n/86400)+' d ':'')+[Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60].map(pad).join(':')}
 function read(){
   const selected={},errors={},schedule=[];
   for(const k of keys){
     selected[k]=chosen(weeks[k]);errors[k]=selected[k].length?'':'Välj minst en veckodag.';
   }
   const offsets={};
   for(const k of sunKeys){
     const min=el(k+'minutes'), when=number(k+'when');
     if(!min.validity.valid)errors[k]='Ange 0–720 hela minuter.';
     offsets[k]=when*Number(min.value)*60000;
     if(!errors[k] && el(k+'active').checked)schedule.push({key:k,on:el(k+'action').value==='on',offset:offsets[k]});
   }
   const times=['on','off'].filter(k=>el(k).checked).map(k=>{
     const valid=['H','M','S'].every(s=>el(k+s).validity.valid);
     return {key:'timer',on:k==='on',sec:number(k+'H')*3600+number(k+'M')*60+number(k+'S'),valid};
   });
   if(times.some(t=>!t.valid))errors.timer='Ange 0–23 timmar och 0–59 minuter och sekunder.';
   else if(times.length===2 && times[0].sec===times[1].sec)errors.timer='Välj olika klockslag för Tänd och Släck.';
   if(!errors.timer)schedule.push(...times);
   const duration=number('d')*86400+number('h')*3600+number('m')*60+number('s');
   if(['d','h','m','s'].some(id=>!el(id).validity.valid))errors.count='Kontrollera tiden för nedräkningen.';
   return {schedule,selected,offsets,errors,duration,canCount:!errors.count && duration>0};
 }
 let cfg=read();
 function setDays(nodes,list){for(const node of nodes)node.checked=list.includes(+node.value)}
 function putTime(prefix,sec){
   el(prefix+'H').value=Math.floor(sec/3600)%24;
   el(prefix+'M').value=Math.floor(sec/60)%60;
   el(prefix+'S').value=sec%60;
 }
 function fill(p){
   for(const action of ['on','off']){
     el(action).checked=p.timer[action].enabled;putTime(action,p.timer[action].seconds);
   }
   setDays(weeks.timer,p.timer.days);
   active.checked=p.count.enabled;setDays(weeks.count,p.count.days);
   const sec=p.count.seconds;
   el('d').value=Math.floor(sec/86400);el('h').value=Math.floor(sec/3600)%24;
   el('m').value=Math.floor(sec/60)%60;el('s').value=sec%60;
   for(const key of sunKeys){
     const solar=p[key];el(key+'active').checked=solar.enabled;
     el(key+'action').value=solar.action;el(key+'when').value=Math.sign(solar.offset);
     el(key+'minutes').value=Math.abs(solar.offset);setDays(weeks[key],solar.days);
   }
   el('ruleList').replaceChildren();rules.length=0;ruleId=0;
   for(const r of p.rules)addRule(r);
   cfg=read();previewDay=null;
 }
 function program(){
   const p={timer:{days:cfg.selected.timer},count:{enabled:active.checked,seconds:cfg.duration,days:cfg.selected.count}};
   for(const action of ['on','off']){
     p.timer[action]={enabled:el(action).checked,seconds:number(action+'H')*3600+number(action+'M')*60+number(action+'S')};
   }
   for(const key of sunKeys){
     p[key]={enabled:el(key+'active').checked,action:el(key+'action').value,offset:cfg.offsets[key]/60000,days:cfg.selected[key]};
   }
   p.rules=rules.map(r=>({enabled:r.enabled.checked,entity:r.entity.value,when:r.event.value,
     action:r.action.value,condition:r.condition.value,restart:r.restart.checked,days:chosen(r.days)}));
   return p;
 }
 function update(){
   const hass=card.hass, light=hass.states[entity];
   const state=hass.states[sensor];
   const oldPause=paused,oldResume=resumeAt;
   data=state?.attributes||{};saved=!!data.program;clock=Date.now();
   const tz=data.timezone||hass.config.time_zone;
   if(lastZone!==tz||!zone){
     zone=new Intl.DateTimeFormat('sv-SE',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
     lastZone=tz;previewDay=null;
   }
   lit=light?.state==='on';defined=lit||light?.state==='off';
   lamp.disabled=!defined;
   const name=card.config.name||light?.attributes.friendly_name||entity;
   text('lampName',name);lamp.setAttribute('aria-label',name);
   const p=data.program;
   const programmed=!!(p && (p.timer.on.enabled || p.timer.off.enabled || p.count.enabled ||
     p.dawn.enabled || p.dusk.enabled || p.rules.some(rule=>rule.enabled)));
   const mark=el('programMark');
   mark.hidden=!programmed;
   mark.setAttribute('icon',data.paused?'mdi:pause':'mdi:clock-outline');
   lamp.setAttribute('aria-description',(programmed?(data.paused?'Program pausat. ':'Program aktivt. '):'')+'Långt tryck öppnar inställningarna.');
   paused=!!data.paused;frozen=(data.frozen||0)*1000;until=(data.until||0)*1000;resumeAt=(data.resume||0)*1000;
   if(paused && (!oldPause||oldResume!==resumeAt) && !busy){
     el('resumeMode').value=resumeAt?'time':'manual';
     if(resumeAt)el('resumeTime').value=clockText(resumeAt,false).slice(-5);
   }
   if(!dirty && (data.revision||0)!==revision){
     revision=data.revision||0;
     if(saved)fill(data.program);
   }
   if(data.error)text('message',data.error);
   if(!hass.services?.fdm_belysning?.save)text('message','Lägg till integrationen FdM Belysning först.');
   else if(!saved&&!dirty&&!busy)text('message','Spara inställningarna för att aktivera kortets funktioner.');
   draw();
 }
 async function save(){
   if(busy||(!dirty&&saved))return;
   cfg=read();
   if(Object.values(cfg.errors).some(Boolean)||rules.some(r=>!chosen(r.days).length||(r.enabled.checked&&!card.hass.states[r.entity.value]))||(active.checked&&!cfg.canCount)){
     text('message','Kontrollera tid, veckodagar och valda enheter.');return;
   }
   busy=true;draw();
   const payload=program();
   try{
     await card.hass.callService('fdm_belysning','save',{light:entity,revision,program:payload});
     dirty=JSON.stringify(program())!==JSON.stringify(payload);
     if(dirty)revision+=1;
     text('message',dirty?'Ändringar ej sparade':'Sparat i Home Assistant');
   }catch(e){text('message',e.message||'Kunde inte spara.')}
   finally{busy=false;update()}
 }
 async function sendPause(){
   if(busy||!saved)return;
   const payload={light:entity,paused:el('pause').checked};
   if(payload.paused&&el('resumeMode').value==='time'){
     if(!el('resumeTime').value){text('message','Välj ett klockslag.');return}
     const [hr,min]=el('resumeTime').value.split(':').map(Number);
     payload.seconds=hr*3600+min*60;
   }
   busy=true;draw();
   try{
     await card.hass.callService('fdm_belysning','pause',payload);
     text('message',payload.paused?'Automatiken pausad':'Automatiken återupptagen');
   }catch(e){text('message',e.message||'Kunde inte ändra pausen.')}
   finally{busy=false;update()}
 }
 function addRule(item=null){
   const fragment=el('ruleTemplate').content.cloneNode(true),box=fragment.querySelector('.rule');
   const id=++ruleId,r={box,id};
   for(const node of fragment.querySelectorAll('[data-part]')){
     const key=node.dataset.part;
     r[key]=node;node.id='r'+id+key;
   }
   r.title.textContent='Regel '+id;
   box.setAttribute('aria-labelledby',r.title.id);
   r.enabled.setAttribute('aria-label','Aktivera regel '+id);
   r.delete.setAttribute('aria-label','Ta bort regel '+id);
   r.days=week(r.week);
   const sources=Object.keys(card.hass.states).filter(k=>k!==entity && /^(light|binary_sensor|switch|input_boolean)\./.test(k));
   const options=sources.map(k=>[k,(card.hass.states[k].attributes.friendly_name||k)+' · '+k]);
   options.sort((a,b)=>a[1].localeCompare(b[1],'sv'));
   r.entity.add(new Option('Välj enhet',''));
   for(const [key,name] of options)r.entity.add(new Option(name,key));
   if(item?.entity && !sources.includes(item.entity))r.entity.add(new Option('Saknas: '+item.entity,item.entity));
   r.entity.value=item?.entity||'';
   r.event.value=item?.when||'on';r.action.value=item?.action||'on';r.condition.value=item?.condition||'always';
   r.enabled.checked=!!item?.enabled;r.restart.checked=!!item?.restart;
   if(item)setDays(r.days,item.days);
   box.addEventListener('change',()=>{
     if(r.event.value!=='on'||r.action.value!=='on')r.restart.checked=false;
     configure();
   });
   r.delete.addEventListener('click',()=>{
     rules.splice(rules.indexOf(r),1);box.remove();configure();el('addRule').focus();
   });
   rules.push(r);el('ruleList').append(fragment);if(!item){configure();r.entity.focus()}
 }
 function drawRules(){
   let n=0;
   for(const r of rules){
     const ok=chosen(r.days).length>0 && (!r.enabled.checked || !!card.hass.states[r.entity.value]);
     if(ok && r.enabled.checked)n++;
     const canRestart=r.action.value==='on'&&r.event.value==='on';
     r.restart.parentElement.hidden=!canRestart;
     r.error.hidden=ok;r.error.textContent=ok?'':!chosen(r.days).length?'Välj minst en veckodag.':'Välj en tillgänglig enhet.';
     r.hint.textContent=canRestart && r.restart.checked && !(active.checked && cfg.canCount)?'Aktivera Nedräkning först.':'';
   }
   el('addRule').disabled=rules.length>=32;
   el('rulesDot').classList.toggle('on',n>0);
   text('rulesState',n?(paused?'Pausade':n+(n===1?' aktiv':' aktiva')):'Avstängda');
 }
 function draw(){
   lamp.setAttribute('aria-pressed',String(lit));text('state',defined?(lit?'På':'Av'):'—');
   const counting=active.checked && cfg.canCount;
   el('running').hidden=!(until||frozen);
   if(until||frozen){const n=Math.max(0,Math.ceil((frozen||until-clock)/1000));text('remain',span(n));el('bar').max=Math.max(n,data.program?.count.seconds||0,1);el('bar').value=n}
   root.classList.toggle('paused',paused);
   el('pauseFields').hidden=!paused;el('pause').checked=paused;
   el('resumeTime').hidden=el('resumeMode').value!=='time';
   text('pauseStatus',!paused?'':resumeAt?'Pausad till '+clockText(resumeAt,false):el('resumeMode').value==='time'?'Välj ett klockslag.':'Pausad tills du slår av brytaren.');
   for(const k of ['timer','count']){
     const enabled=k==='count'?counting:cfg.schedule.some(a=>a.key===k);
     el(k+'Dot').classList.toggle('on',enabled);text(k+'State',enabled?(paused?'Pausad':'Aktiv'):'Avstängd');
   }
   const phases=cfg.schedule.filter(a=>sunKeys.includes(a.key)).length;
   el('twilightDot').classList.toggle('on',phases>0);
   text('twilightState',phases===0?'Avstängd':paused?'Pausad':phases===2?'Båda aktiva':'1 aktiv');
   for(const k of keys){
     el(k+'Error').hidden=!cfg.errors[k];text(k+'Error',cfg.errors[k]);
   }
   const day=data.solar;
   if(day!==previewDay){
     for(const k of sunKeys){
       const at=day?.[k]*1000;if(!at){text(k+'preview',saved?'Ingen tid i dag':'Spara för att visa tid');continue}
       const time=clockText(at,false),adjusted=clockText(at+cfg.offsets[k],false);
       const action=el(k+'action').value==='on'?'Tänd':'Släck';
       text(k+'preview',time+(!cfg.errors[k] && cfg.offsets[k]?' → '+action+' '+adjusted:''));
     }
     previewDay=day;
   }
   active.disabled=!cfg.canCount && !active.checked;
   text('duration',cfg.errors.count?'':span(cfg.duration)+' · '+(cfg.selected.count.length===7?'Alla dagar':cfg.selected.count.length+' av 7 dagar'));
   const step=data.next, count=until && (!step || until<=step.at*1000);
   text('next',paused?(resumeAt?'Återuppta · '+clockText(resumeAt,false):'Pausad'):count?'Släck · '+clockText(until):step?(step.action==='on'?'Tänd':'Släck')+' · '+clockText(step.at*1000):'Ingen planerad tid');
   el('save').disabled=busy||!defined||(!dirty&&saved);
   el('pause').disabled=busy||!saved;el('pause').title=saved?'':'Spara inställningarna först';
   drawRules();
 }
 function configure(){
   cfg=read();previewDay=null;dirty=true;text('message','Ändringar ej sparade');draw();
 }
 for(const k of sunKeys){
   const when=el(k+'when'),min=el(k+'minutes');
   when.addEventListener('change',()=>{if(when.value==='0')min.value='0';configure()});
   min.addEventListener('input',()=>{if(Number(min.value)>0 && when.value==='0')when.value='1'});
   el(k+'action').addEventListener('change',configure);
   el(k+'active').addEventListener('change',configure);
 }
 for(const f of nums){
   f.addEventListener('focus',()=>f.select());
   f.addEventListener('input',configure);
   f.addEventListener('blur',()=>{if(!f.value && !f.validity.badInput)f.value='0';configure()});
 }
 for(const f of [...Object.values(weeks).flat(),active,el('on'),el('off')])f.addEventListener('change',configure);
 el('pause').addEventListener('change',sendPause);
 for(const k of ['resumeMode','resumeTime'])el(k).addEventListener('change',sendPause);
 el('addRule').addEventListener('click',()=>addRule());
 el('save').addEventListener('click',save);
 el('close').addEventListener('click',()=>{
   if(dirty){if(!window.confirm('Stäng utan att spara ändringarna?'))return;dirty=false;revision=-1;card.session.stop();card.session=null;card.init();return}
   el('editor').hidden=true;
 });
 function openTimer(){
   el("editor").hidden=false;
   for(const k of menus)el(k).open=k==='timer';
 }
 lamp.addEventListener('pointerdown',e=>{
   if(e.button!==0 || e.isPrimary===false)return;
   held=false;clearTimeout(press);
   press=setTimeout(()=>{held=true;openTimer()},500);
 });
 for(const e of ['pointerup','pointerleave','pointercancel'])lamp.addEventListener(e,()=>clearTimeout(press));
 lamp.addEventListener('contextmenu',e=>e.preventDefault());
 lamp.addEventListener('click',e=>{
   if(held && e.detail!==0){held=false;return}
   held=false;
   if(defined)card.hass.callService('light','toggle',{entity_id:entity}).catch(e=>text('message',e.message));
 });
 const ticker=setInterval(()=>{clock=Date.now();if(zone)draw()},1000);
 return {update,stop(){clearInterval(ticker);clearTimeout(press)}};
}


class FdmBelysning extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'})}
 setConfig(config){
   if(!/^light\.[a-z0-9_]+$/.test(config?.entity||''))throw Error('Ange en light-entitet.');
   this.config=config;
   this.session?.stop();this.session=null;
   this.shadowRoot.innerHTML=PANEL;
   this.init();
 }
 set hass(hass){this._hass=hass;this.init()}
 get hass(){return this._hass}
 connectedCallback(){this.init()}
 disconnectedCallback(){this.session?.stop();this.session=null}
 init(){
   if(!this.isConnected||!this.config||!this.hass)return;
   if(!this.session){this.shadowRoot.innerHTML=PANEL;this.session=connect(this)}
   this.session.update();
 }
 getCardSize(){return 3}
 getGridOptions(){return {columns:12,rows:'auto',min_columns:6,min_rows:3}}
}
if(!customElements.get('fdm-belysning'))customElements.define('fdm-belysning',FdmBelysning);
