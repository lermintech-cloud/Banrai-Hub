/* ===== หน้าจอของฉัน (iOS Home Screen) =====
   • แต่ละคนเลือกปุ่มจากทั้งหมด (ระบบโรงเรียน + บริการ สพป.) มาวางเองได้
   • แตะค้างที่ไอคอน (หรือกด “แก้ไข”) → ไอคอนสั่น → ลากสลับตำแหน่ง / ลากลงด็อก / กด − เพื่อเอาออก
   • จำไว้ในเครื่อง/เบราว์เซอร์นี้ (localStorage) ไม่กระทบคนอื่น และไม่ต้องใช้รหัสผู้ดูแล
   ใช้ตัวแปร/ฟังก์ชันจาก app.js: systems, es, GROUPS, GROUP_ORDER, svgIcon, esc, safeUrl, showToast, readLS, effPin, esLabel, hostOf */
(() => {
 const HS_KEY = "banrai-hub-home-v1";
 const DOCK_MAX = 4;
 const IC_STYLES = [["luxe","สีสดพรีเมียม"],["gold","ทองคำ"],["glass","กระจกฝ้า"]];
 const WALLS = [["aurora","ออโรร่า"],["pearl","มุกขาว"],["noir","ดำนิล"]];
 const DOCK_PREF = ["sys:attendance","sys:gradeentry","sys:leave","sys:calendar"];
 const SVG = {
  plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  edit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.83 2.83 0 0 0-4-4L4 16z"/></svg>',
  palette:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/></svg>'
 };
 const $ = id => document.getElementById(id);
 const root = $("hs"), grid = $("hsGrid"), dock = $("hsDock"), sheet = $("hsSheet");
 if(!root || !grid || !dock) return;
 const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "calm";

 /* ---------- สถานะ (จำในเครื่องนี้) ---------- */
 function load(){
  const v = readLS(HS_KEY) || {};
  return {
   home: Array.isArray(v.home) ? v.home.map(String) : null,     // null = ยังไม่เคยจัดเอง → ใช้ค่าเริ่มต้น
   dock: Array.isArray(v.dock) ? v.dock.map(String) : null,
   ic: IC_STYLES.some(x => x[0] === v.ic) ? v.ic : "luxe",
   wp: WALLS.some(x => x[0] === v.wp) ? v.wp : "aurora"
  };
 }
 let hs = load(), editing = false;
 function save(){ try{ localStorage.setItem(HS_KEY, JSON.stringify(hs)); }catch{ showToast("พื้นที่จัดเก็บในเครื่องเต็ม — การจัดเรียงอาจไม่ถูกจำ"); } }

 function item(key){
  if(key.startsWith("sys:")){
   const s = systems.find(x => x.id === key.slice(4));
   return s && {key, name:s.name, label:s.name, desc:s.desc || GROUPS[s.group], url:s.url, icon:s.icon, color:s.color};
  }
  if(key.startsWith("es:")){
   const l = es.links.find(x => x.id === key.slice(3));
   return l && {key, name:l.name, label:esLabel(l), desc:l.desc || hostOf(l.url), url:l.url, icon:l.icon, color:l.color};
  }
  return null;
 }
 function defaults(){
  const sys = systems.map(s => "sys:" + s.id);
  const pref = DOCK_PREF.filter(k => sys.includes(k));
  const dk = [...pref, ...sys.filter(k => !pref.includes(k))].slice(0, DOCK_MAX);
  const pins = es.links.filter(effPin).map(l => "es:" + l.id);
  return {dock:dk, home:[...sys.filter(k => !dk.includes(k)), ...pins]};
 }
 function lists(){
  const d = hs.home && hs.dock ? null : defaults(), seen = new Set();
  const clean = arr => arr.filter(k => typeof k === "string" && !seen.has(k) && item(k) && seen.add(k));
  const dk = clean(hs.dock || d.dock).slice(0, DOCK_MAX);
  return {dock:dk, home:clean(hs.home || d.home)};
 }
 const onScreen = () => { const L = lists(); return new Set([...L.home, ...L.dock]); };

 /* ---------- แสดงผล ---------- */
 function appHtml(it, i){
  return `<a class="hs-app" data-key="${esc(it.key)}" href="${esc(safeUrl(it.url))}" target="_blank" rel="noopener noreferrer" draggable="false" title="${esc(it.name)}" aria-label="${esc(it.name)}" style="--c:${esc(it.color)};--jd:${(-(i * 37 % 100) / 330).toFixed(2)}s">`
   + `<span class="hs-icw"><span class="hs-ic">${svgIcon(it.icon)}</span><span class="hs-del" role="button" aria-label="เอา ${esc(it.name)} ออกจากหน้าจอ">${SVG.minus}</span></span>`
   + `<span class="hs-lab">${esc(it.label)}</span></a>`;
 }
 const addTile = solo => `<button type="button" class="hs-app hs-add${solo ? " solo" : ""}" aria-label="เพิ่มปุ่มบนหน้าจอ"><span class="hs-icw"><span class="hs-ic">${SVG.plus}</span></span><span class="hs-lab">เพิ่มปุ่ม</span></button>`;
 function renderHome(){
  if(drag) return;                                   // กำลังลากอยู่ ไม่วาดทับ
  root.dataset.ic = hs.ic; root.dataset.wp = hs.wp;
  if(!systems.length){
   grid.innerHTML = '<div class="hs-sk"><i></i><b></b></div>'.repeat(8); dock.innerHTML = ""; dock.classList.remove("empty"); return;
  }
  const L = lists();
  grid.innerHTML = L.home.map((k, i) => appHtml(item(k), i)).join("") + addTile(!L.home.length);
  dock.innerHTML = L.dock.map((k, i) => appHtml(item(k), i + 3)).join("");
  dock.classList.toggle("empty", !L.dock.length);
  if(sheet && sheet.open) renderSheet();
 }
 function setEdit(on){
  editing = on; root.classList.toggle("editing", on);
  const b = $("hsEdit");
  b.innerHTML = on ? "เสร็จ" : SVG.edit + "แก้ไข"; b.classList.toggle("done", on); b.setAttribute("aria-pressed", String(on));
  $("hsHint").textContent = on ? "ลากเพื่อจัดเรียง • กด − เพื่อเอาออก" : "แตะค้างที่ไอคอนเพื่อจัดเรียง • เลือกปุ่มเองได้";
 }
 function commitFromDom(){
  const keys = box => [...box.querySelectorAll(".hs-app[data-key]")].map(el => el.dataset.key);
  hs.home = keys(grid); hs.dock = keys(dock).slice(0, DOCK_MAX); save();
  dock.classList.toggle("empty", !hs.dock.length);
  grid.querySelector(".hs-add")?.classList.toggle("solo", !hs.home.length);
 }

 /* FLIP: ไอคอนอื่นเลื่อนหลบอย่างนุ่มนวล */
 function flip(mutate){
  const els = [...root.querySelectorAll(".hs-app")];
  const before = new Map(els.map(el => [el, el.getBoundingClientRect()]));
  mutate();
  if(reduce()) return;
  els.forEach(el => {
   if(!el.isConnected || (drag && el === drag.app)) return;
   el.getAnimations().forEach(a => a.cancel());
   const a = before.get(el), b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
   if(Math.abs(dx) > .5 || Math.abs(dy) > .5) el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}], {duration:300, easing:"cubic-bezier(.2,.85,.25,1)"});
  });
 }

 /* ---------- ลากวาง (เมาส์ + นิ้ว) ---------- */
 let press = null, drag = null, suppressClick = false;
 window.addEventListener("pointerdown", () => { suppressClick = false; }, true);
 root.addEventListener("pointerdown", e => {
  if(e.button > 0 || drag) return;
  const app = e.target.closest(".hs-app[data-key]");
  if(!app || e.target.closest(".hs-del")) return;
  press = {app, id:e.pointerId, x:e.clientX, y:e.clientY, t:0};
  if(!editing) press.t = setTimeout(() => {          // แตะค้าง = เข้าโหมดแก้ไข แล้วลากต่อได้เลย
   if(!press) return;
   try{ navigator.vibrate && navigator.vibrate(12); }catch{}
   suppressClick = true; setEdit(true); startDrag(press, press.x, press.y);
  }, 430);
 });
 window.addEventListener("pointermove", e => {
  if(drag){ if(e.pointerId === drag.id) moveDrag(e.clientX, e.clientY); return; }
  if(!press || e.pointerId !== press.id) return;
  const d = Math.hypot(e.clientX - press.x, e.clientY - press.y);
  if(editing){ if(d > 5) startDrag(press, e.clientX, e.clientY); }
  else if(d > 10){ clearTimeout(press.t); press = null; }
 });
 const endPointer = e => {
  if(drag && e.pointerId === drag.id){ drop(); return; }
  if(press && e.pointerId === press.id){ clearTimeout(press.t); press = null; }
 };
 window.addEventListener("pointerup", endPointer);
 window.addEventListener("pointercancel", endPointer);
 document.addEventListener("touchmove", e => { if(drag || (press && editing)) e.preventDefault(); }, {passive:false});   // กันหน้าเลื่อนขณะลาก
 root.addEventListener("contextmenu", e => { if(e.target.closest(".hs-app")) e.preventDefault(); });
 root.addEventListener("dragstart", e => e.preventDefault());

 function startDrag(p, x, y){
  clearTimeout(p.t); press = null;
  const app = p.app, r = app.getBoundingClientRect();
  app.getAnimations().forEach(a => a.cancel());
  const ghost = app.cloneNode(true);
  ghost.classList.add("hs-ghost"); ghost.removeAttribute("href"); ghost.setAttribute("aria-hidden", "true");
  ghost.dataset.ic = hs.ic; ghost.dataset.wp = hs.wp;
  Object.assign(ghost.style, {left:r.left + "px", top:r.top + "px", width:r.width + "px", height:r.height + "px"});
  ghost.style.setProperty("--ic", getComputedStyle(root).getPropertyValue("--ic"));
  document.body.appendChild(ghost);
  app.classList.add("hs-ph");
  drag = {id:p.id, app, ghost, ox:r.left, oy:r.top, sx:p.x, sy:p.y, raf:0, last:0};
  root.classList.add("dragging");
  if(!reduce()) ghost.animate([{transform:"scale(1)"},{transform:"scale(1.12)"}], {duration:160, easing:"ease-out"});
  moveDrag(x, y);
 }
 function moveDrag(x, y){
  drag.x = x; drag.y = y;
  drag.ghost.style.transform = `translate3d(${x - drag.sx}px,${y - drag.sy}px,0) scale(1.12)`;
  if(!drag.raf) drag.raf = requestAnimationFrame(() => { if(!drag) return; drag.raf = 0; reflow(drag.x, drag.y); autoScroll(drag.y); });
 }
 function autoScroll(y){
  const edge = 70;
  if(y < edge) window.scrollBy(0, -Math.ceil((edge - y) / 5));
  else if(y > innerHeight - edge - 60) window.scrollBy(0, Math.ceil((y - (innerHeight - edge - 60)) / 5));
 }
 /* ตำแหน่งตามเลย์เอาต์จริง (ไม่นับแอนิเมชันที่กำลังเลื่อน) จึงไม่กระตุก */
 const rectOf = (el, br) => ({l:br.left + el.offsetLeft, t:br.top + el.offsetTop, w:el.offsetWidth, h:el.offsetHeight});
 function reflow(x, y){
  const ph = drag.app, now = performance.now();
  if(now - drag.last < 90) return;                   // หน่วงเล็กน้อย กันสลับไปมา
  const dr = dock.getBoundingClientRect();
  let box = (y >= dr.top - 18 && y <= dr.bottom + 30 && x >= dr.left - 12 && x <= dr.right + 12) ? dock : grid;
  if(box === dock && ph.parentElement !== dock && dock.querySelectorAll(".hs-app[data-key]").length >= DOCK_MAX) box = grid;
  const br = box.getBoundingClientRect();
  const items = [...box.querySelectorAll(".hs-app[data-key]")].filter(el => el !== ph);
  let ref = null;
  if(items.length){
   let best = null, bd = Infinity;
   for(const el of items){
    const r = rectOf(el, br), cx = r.l + r.w / 2, cy = r.t + r.h / 2, d = (cx - x) ** 2 + ((cy - y) * 1.25) ** 2;
    if(d < bd){ bd = d; best = {el, r, cx, cy}; }
   }
   const sameRow = box === dock || Math.abs(best.cy - y) < best.r.h / 2 + 6;
   const after = sameRow ? x > best.cx : y > best.cy;
   ref = after ? best.el.nextElementSibling : best.el;
  }
  if(box === grid && !ref) ref = grid.querySelector(".hs-add");   // ปุ่ม “เพิ่ม” อยู่ท้ายเสมอ
  if(ref === ph || (ph.parentElement === box && ph.nextElementSibling === ref)) return;
  drag.last = now;
  flip(() => box.insertBefore(ph, ref));
  dock.classList.toggle("empty", !dock.querySelector(".hs-app[data-key]"));
 }
 function drop(){
  const {app, ghost} = drag;
  cancelAnimationFrame(drag.raf);
  const r = app.getBoundingClientRect(), tx = r.left - drag.ox, ty = r.top - drag.oy;
  const finish = () => { ghost.remove(); app.classList.remove("hs-ph"); };
  if(reduce()) finish();
  else ghost.animate([{transform:ghost.style.transform},{transform:`translate3d(${tx}px,${ty}px,0) scale(1)`}], {duration:240, easing:"cubic-bezier(.2,.85,.25,1)", fill:"forwards"}).onfinish = finish;
  drag = null; press = null; suppressClick = true;
  root.classList.remove("dragging");
  commitFromDom();
 }

 /* ---------- แตะ / ปุ่มต่างๆ ---------- */
 root.addEventListener("click", e => {
  if(e.target.closest(".hs-bar")) return;
  if(e.target.closest(".hs-del")){ e.preventDefault(); e.stopPropagation(); removeKey(e.target.closest(".hs-app").dataset.key); return; }
  if(e.target.closest(".hs-add")){ openSheet(); return; }
  const app = e.target.closest(".hs-app[data-key]");
  if(suppressClick){ suppressClick = false; e.preventDefault(); e.stopPropagation(); return; }
  if(editing){ if(app) e.preventDefault(); else setEdit(false); }      // แตะพื้นที่ว่าง = เสร็จ
 }, true);
 document.addEventListener("pointerdown", e => {     // แตะนอกหน้าจอของฉัน = เสร็จ
  if(editing && !drag && !root.contains(e.target) && !(sheet && sheet.contains(e.target))) setEdit(false);
 });
 document.addEventListener("keydown", e => { if(e.key === "Escape" && editing && !(sheet && sheet.open)) setEdit(false); });
 $("hsEdit").addEventListener("click", () => setEdit(!editing));
 $("hsAdd").addEventListener("click", () => openSheet());
 $("hsLook").addEventListener("click", () => openSheet(true));

 function removeKey(key){
  const el = [...root.querySelectorAll(".hs-app[data-key]")].find(x => x.dataset.key === key), it = item(key);
  const done = () => {
   const L = lists(); hs.home = L.home.filter(k => k !== key); hs.dock = L.dock.filter(k => k !== key); save();
   flip(() => { if(el) el.remove(); });
   dock.classList.toggle("empty", !hs.dock.length); grid.querySelector(".hs-add")?.classList.toggle("solo", !hs.home.length);
   if(sheet && sheet.open) renderSheet();
   if(it) showToast(`เอา “${it.label}” ออกจากหน้าจอแล้ว`);
  };
  if(el && !reduce()) el.animate([{transform:"scale(1)", opacity:1},{transform:"scale(.25)", opacity:0}], {duration:170, easing:"ease-in", fill:"forwards"}).onfinish = done;
  else done();
 }
 function addKey(key){
  const L = lists(); if(L.home.includes(key) || L.dock.includes(key)) return;
  hs.home = [...L.home, key]; hs.dock = L.dock; save(); renderHome();
  const it = item(key); if(it) showToast(`เพิ่ม “${it.label}” บนหน้าจอแล้ว`);
 }

 /* ---------- แผงเลือกปุ่มมาวาง + ปรับแต่ง ---------- */
 let shFilter = "all", shQuery = "";
 function sections(){
  const out = [];
  GROUP_ORDER.forEach(g => { const keys = systems.filter(s => s.group === g).map(s => "sys:" + s.id); if(keys.length) out.push({kind:"sys", title:GROUPS[g], keys}); });
  es.cats.forEach(c => { const keys = es.links.filter(l => l.cat === c.id).map(l => "es:" + l.id); if(keys.length) out.push({kind:"es", title:c.name, color:c.color, icon:c.icon, keys}); });
  return out;
 }
 function renderLook(){
  $("hsIcOpts").dataset.wp = hs.wp;
  $("hsIcOpts").innerHTML = IC_STYLES.map(([v, n]) => `<button type="button" class="hs-opt${hs.ic === v ? " on" : ""}" data-ic-v="${v}" aria-pressed="${hs.ic === v}"><span class="hs-pv" data-ic="${v}"><span class="hs-ic" style="--c:#6D5BFF">${svgIcon("star")}</span></span>${n}</button>`).join("");
  $("hsWpOpts").innerHTML = WALLS.map(([v, n]) => `<button type="button" class="hs-opt${hs.wp === v ? " on" : ""}" data-wp-v="${v}" aria-pressed="${hs.wp === v}"><span class="hs-wsw" data-wp="${v}"><i></i><i></i><i></i></span>${n}</button>`).join("");
 }
 function renderSheet(){
  const on = onScreen(), q = shQuery.trim().toLocaleLowerCase("th"), secs = sections();
  const all = secs.flatMap(s => s.keys), nSys = systems.length, nEs = es.links.length;
  const chip = (v, t, n) => `<button type="button" class="es-chip${shFilter === v ? " on" : ""}" data-f="${v}">${t}<i>${n}</i></button>`;
  $("hsChips").innerHTML = chip("all", "ทั้งหมด", all.length) + chip("on", "อยู่บนหน้าจอ", on.size) + chip("sys", "ระบบโรงเรียน", nSys) + (nEs ? chip("es", "บริการ สพป.", nEs) : "");
  $("hsShSub").textContent = `บนหน้าจอ ${on.size} ปุ่ม · เลือกได้ทั้งหมด ${all.length} ปุ่ม`;
  let html = "", shown = 0;
  secs.forEach(sec => {
   if((shFilter === "sys" || shFilter === "es") && sec.kind !== shFilter) return;
   const keys = sec.keys.filter(k => {
    if(shFilter === "on" && !on.has(k)) return false;
    if(!q) return true;
    const it = item(k); return it && (it.name + " " + it.label + " " + it.desc + " " + sec.title).toLocaleLowerCase("th").includes(q);
   });
   if(!keys.length) return; shown += keys.length;
   html += `<section><h3 class="es-gh">${esc(sec.title)}<small>${keys.length}</small></h3><div class="hs-list">` + keys.map(k => {
    const it = item(k), yes = on.has(k);
    return `<div class="hs-row${yes ? " on" : ""}"><span class="hs-ic" style="--c:${esc(it.color)}">${svgIcon(it.icon)}</span><span class="hs-rtx"><b>${esc(it.name)}</b><small>${esc(it.desc)}</small></span>`
     + `<button type="button" class="hs-tg" data-key="${esc(k)}" aria-pressed="${yes}" aria-label="${yes ? "เอาออกจากหน้าจอ" : "เพิ่มบนหน้าจอ"}: ${esc(it.name)}">${yes ? SVG.check + "บนหน้าจอ" : SVG.plus + "เพิ่ม"}</button></div>`;
   }).join("") + `</div></section>`;
  });
  const body = $("hsShBody"); body.dataset.ic = hs.ic;
  body.innerHTML = shown ? html : `<p class="hs-none">${shFilter === "on" && !q ? "ยังไม่มีปุ่มบนหน้าจอ — กด “เพิ่ม” ที่รายการด้านล่าง" : "ไม่พบปุ่มที่ค้นหา"}</p>`;
 }
 function openSheet(look){
  if(!sheet || typeof sheet.showModal !== "function"){ showToast("เบราว์เซอร์นี้ไม่รองรับแผงเลือกปุ่ม"); return; }
  shFilter = "all"; shQuery = ""; $("hsSearch").value = "";
  renderLook(); renderSheet(); sheet.showModal(); $("hsShScroll").scrollTop = 0;
 }
 if(sheet){
  $("hsShClose").addEventListener("click", () => sheet.close());
  $("hsShDone").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", e => { if(e.target === sheet) sheet.close(); });
  $("hsSearch").addEventListener("input", e => { shQuery = e.target.value; renderSheet(); });
  $("hsChips").addEventListener("click", e => { const b = e.target.closest("button[data-f]"); if(b){ shFilter = b.dataset.f; renderSheet(); } });
  $("hsShBody").addEventListener("click", e => {
   const b = e.target.closest("button[data-key]"); if(!b) return;
   const k = b.dataset.key;
   if(onScreen().has(k)) removeKey(k); else addKey(k);
   renderSheet();
  });
  $("hsLookBox").addEventListener("click", e => {
   const a = e.target.closest("[data-ic-v]"), w = e.target.closest("[data-wp-v]");
   if(a){ hs.ic = a.dataset.icV; save(); renderLook(); renderHome(); renderSheet(); }
   if(w){ hs.wp = w.dataset.wpV; save(); renderLook(); renderHome(); }
  });
  $("hsReset").addEventListener("click", () => {
   if(!confirm("คืนค่าหน้าจอของฉันเป็นแบบเริ่มต้น?\n(ปุ่มที่เลือกและการจัดเรียงในเครื่องนี้จะถูกล้าง)")) return;
   hs = {home:null, dock:null, ic:"luxe", wp:"aurora"}; save(); renderLook(); renderHome(); renderSheet(); showToast("คืนค่าหน้าจอเริ่มต้นแล้ว");
  });
 }

 /* ---------- เชื่อมกับ app.js: วาดใหม่เมื่อข้อมูลปุ่มเปลี่ยน ---------- */
 const _renderCards = renderCards, _renderEsBanner = renderEsBanner;
 renderCards = function(){ _renderCards.apply(this, arguments); renderHome(); };
 renderEsBanner = function(){ _renderEsBanner.apply(this, arguments); renderHome(); };
 if(typeof QUICK_ACTIONS === "object") QUICK_ACTIONS.myhome = {ic:"apps", label:"หน้าจอของฉัน", run(){ root.scrollIntoView({behavior:"smooth", block:"start"}); }};

 setEdit(false); renderHome();
})();
