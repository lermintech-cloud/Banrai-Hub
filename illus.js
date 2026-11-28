/* ภาพประกอบการ์ด (รูปแบบปุ่ม "การ์ดภาพประกอบ")
   วาดด้วย SVG ล้วน ไม่ต้องใช้ไฟล์รูป • สีหลักมาจากสีของปุ่มแต่ละปุ่ม
   window.illusArt(icon, color) → สตริง <svg> • ไอคอนที่ไม่มีภาพเฉพาะจะใช้ภาพ "link" */
(function(){
 const hex = c => { c = /^#[0-9a-f]{6}$/i.test(c || "") ? c : "#8A6CFF"; return [1,3,5].map(i => parseInt(c.slice(i, i + 2), 16)); };
 const mix = (c, to, t) => { const a = hex(c), b = hex(to); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join(""); };

 // สีป๊อปประจำชุด (สไตล์อิลลัสเตรเตอร์สีสด)
 let Y = "#FFC93C"; const P = "#FF6B8B", T = "#22C3A6", B = "#4D7CFE", W = "#FFFFFF", K = "#2B2F4A", S = "#FFD6B8", G = "#C9D3E6";

 const sp = (x, y, s, c, o = 1) => `<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${c}" opacity="${o}"/>`;
 const shadow = (cx, cy, rx, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${(rx * .16).toFixed(1)}" fill="${c}" opacity=".28"/>`;
 const check = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${W}" stroke-width="2.5" opacity=".55"/><path d="M${x-r*.42} ${y+r*.02}l${r*.3} ${r*.3} ${r*.55}-${r*.58}" fill="none" stroke="${W}" stroke-width="${(r*.24).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const kid = (x, y, shirt, hair) =>
  `<path d="M${x-24} ${y+52}V${y+38}A24 22 0 0 1 ${x+24} ${y+38}V${y+52}Z" fill="${shirt}"/>`
  + `<path d="M${x-7} ${y+17}h14l-7 9z" fill="${W}" opacity=".85"/>`
  + `<circle cx="${x}" cy="${y}" r="16" fill="${S}"/>`
  + `<path d="M${x-17} ${y+2}A17 17 0 0 1 ${x+17} ${y+2}Q${x+4} ${y-9} ${x-17} ${y+2}Z" fill="${hair}"/>`
  + `<circle cx="${x-5.5}" cy="${y+4}" r="1.9" fill="${K}"/><circle cx="${x+5.5}" cy="${y+4}" r="1.9" fill="${K}"/>`
  + `<ellipse cx="${x-9.5}" cy="${y+9}" rx="3" ry="2" fill="${P}" opacity=".5"/><ellipse cx="${x+9.5}" cy="${y+9}" rx="3" ry="2" fill="${P}" opacity=".5"/>`
  + `<path d="M${x-3.5} ${y+9.5}q3.5 3.2 7 0" fill="none" stroke="${K}" stroke-width="1.6" stroke-linecap="round"/>`;
 const cube = (x, y, s, c, L) => { const d = s * .28;
  return `<path d="M${x} ${y}l${d}-${d}h${s}l-${d} ${d}z" fill="${mix(c, W, .35)}"/><path d="M${x+s} ${y}l${d}-${d}v${s}l-${d} ${d}z" fill="${mix(c, K, .25)}"/>`
   + `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${c}"/><rect x="${x+4}" y="${y+4}" width="${s-8}" height="${s-8}" rx="3" fill="none" stroke="${W}" stroke-width="2" opacity=".5"/>`
   + `<text x="${x+s/2}" y="${y+s/2+7}" text-anchor="middle" font-size="${Math.round(s*.52)}" font-weight="800" font-family="Arial,sans-serif" fill="${W}">${L}</text>`; };
 const lines = (x, y, w, n, gap, c) => Array.from({length:n}, (_, i) => `<rect x="${x}" y="${y+i*gap}" width="${i % 2 ? w*.7 : w}" height="4" rx="2" fill="${c}"/>`).join("");
 const pencil = (x, y, rot, len = 62) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="0" y="-6" width="${len}" height="12" rx="2" fill="${Y}"/><rect x="0" y="-6" width="${len}" height="4" fill="#FFE08A"/>`
  + `<rect x="${len}" y="-6" width="9" height="12" fill="${G}"/><rect x="${len+9}" y="-6" width="11" height="12" rx="4" fill="${P}"/><path d="M0 -6L-14 0L0 6Z" fill="${S}"/><path d="M-9 -2.2L-14 0L-9 2.2Z" fill="${K}"/></g>`;

 const A = {
  users: (a, d) => kid(124, 58, B, "#5A3A2E") + kid(84, 62, a, "#3B2B3A") + check(46, 44, 13, T) + sp(158, 62, 6, Y) + sp(148, 46, 3.5, W),
  home: (a, d) => shadow(100, 120, 52, d)
   + `<circle cx="48" cy="96" r="18" fill="${T}"/><circle cx="40" cy="84" r="12" fill="${mix(T, W, .2)}"/><rect x="45" y="100" width="6" height="20" rx="2" fill="#9B6A4C"/>`
   + `<rect x="114" y="46" width="10" height="22" fill="${d}"/>`
   + `<rect x="68" y="70" width="64" height="50" rx="3" fill="${W}"/><path d="M60 76L100 42L140 76Z" fill="${a}" stroke="${a}" stroke-width="6" stroke-linejoin="round"/>`
   + `<rect x="91" y="94" width="18" height="26" rx="3" fill="${d}"/><circle cx="105" cy="108" r="1.6" fill="${Y}"/>`
   + `<rect x="74" y="80" width="13" height="13" rx="2" fill="${Y}"/><rect x="113" y="80" width="13" height="13" rx="2" fill="${Y}"/><path d="M80.5 80v13M74 86.5h13M119.5 80v13M113 86.5h13" stroke="${W}" stroke-width="1.6"/>`
   + `<g transform="translate(-6 18)"><path d="M156 52c0-9 7-15 14-15s14 6 14 15c0 11-14 24-14 24s-14-13-14-24z" fill="${P}"/><circle cx="170" cy="52" r="5.5" fill="${W}"/></g>`,
  book: (a, d) => shadow(100, 120, 54, d)
   + `<path d="M100 64Q76 52 50 58V116Q76 108 100 118Q124 108 150 116V58Q124 52 100 64Z" fill="${d}"/>`
   + `<path d="M100 60Q78 48 56 54V110Q78 104 100 114Z" fill="${W}"/><path d="M100 60Q122 48 144 54V110Q122 104 100 114Z" fill="#F3F5FF"/>`
   + `<path d="M66 66q14-3 26 2M66 76q14-3 26 2M66 86q14-3 26 2M66 96q10-2 18 1" fill="none" stroke="${mix(a, W, .5)}" stroke-width="3" stroke-linecap="round"/>`
   + `<path d="M108 68q12-5 26-2M108 78q12-5 26-2M108 88q12-5 26-2" fill="none" stroke="${mix(a, W, .5)}" stroke-width="3" stroke-linecap="round"/>`
   + `<path d="M126 52v26l6-5 6 5V50z" fill="${P}"/>` + sp(52, 36, 7, Y) + sp(150, 32, 5, W) + sp(164, 50, 3, Y),
  edit: (a, d) => shadow(96, 122, 46, d)
   + `<g transform="rotate(-7 92 80)"><rect x="60" y="38" width="64" height="82" rx="7" fill="${W}"/><rect x="60" y="38" width="64" height="14" rx="7" fill="${a}"/><rect x="60" y="45" width="64" height="7" fill="${a}"/>`
   + lines(70, 62, 30, 5, 10, mix(a, W, .72)) + `<circle cx="110" cy="96" r="12" fill="${P}"/><text x="110" y="100.5" text-anchor="middle" font-size="12" font-weight="800" font-family="Arial,sans-serif" fill="${W}">A+</text></g>`
   + pencil(130, 104, -58) + sp(150, 36, 6, Y) + sp(46, 52, 4, W),
  chart: (a, d) => shadow(100, 122, 50, d)
   + `<rect x="56" y="36" width="88" height="80" rx="10" fill="${W}"/><rect x="56" y="36" width="88" height="80" rx="10" fill="none" stroke="${mix(a, W, .6)}" stroke-width="2"/>`
   + `<rect x="68" y="84" width="13" height="22" rx="3" fill="${T}"/><rect x="87" y="70" width="13" height="36" rx="3" fill="${Y}"/><rect x="106" y="76" width="13" height="30" rx="3" fill="${P}"/><rect x="125" y="56" width="11" height="50" rx="3" fill="${a}"/>`
   + `<path d="M66 72L88 56L108 62L132 44" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M124 42h9v9" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
   + sp(42, 44, 6, Y) + sp(160, 96, 5, W) + sp(158, 34, 3.5, Y),
  file: (a, d) => shadow(100, 122, 44, d)
   + `<path d="M68 34h44l20 20v66H68z" fill="${W}"/><path d="M112 34v20h20z" fill="${mix(a, W, .55)}"/>`
   + `<rect x="78" y="48" width="26" height="6" rx="3" fill="${a}"/>`
   + [62, 78, 94].map(y => `<rect x="78" y="${y}" width="10" height="10" rx="3" fill="${mix(a, W, .75)}"/><rect x="94" y="${y+3}" width="28" height="4" rx="2" fill="${G}"/>`).join("")
   + `<path d="M80 67l2.5 2.5 4.5-5M80 83l2.5 2.5 4.5-5" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
   + pencil(146, 108, -122, 50) + sp(48, 40, 6, Y) + sp(152, 40, 4, W),
  filecheck: (a, d) => shadow(96, 122, 44, d)
   + `<path d="M62 34h44l20 20v66H62z" fill="${W}"/><path d="M106 34v20h20z" fill="${mix(a, W, .55)}"/>`
   + lines(72, 50, 26, 2, 9, a) + lines(72, 72, 40, 4, 9, G)
   + check(128, 100, 20, T) + sp(150, 40, 7, Y) + sp(44, 56, 4, W) + sp(46, 98, 3.5, Y),
  blocks: (a, d) => shadow(100, 122, 58, d)
   + cube(56, 84, 34, a, "A") + cube(94, 84, 34, Y, "B") + cube(75, 46, 34, P, "C")
   + `<circle cx="150" cy="106" r="14" fill="${T}"/><path d="M136 106a14 14 0 0 0 28 0" fill="${B}"/><path d="M137 100q13 6 26 0" fill="none" stroke="${W}" stroke-width="3"/>`
   + sp(146, 46, 7, Y) + sp(42, 52, 5, W),
  clipboard: (a, d) => shadow(100, 122, 44, d)
   + `<rect x="64" y="38" width="72" height="84" rx="9" fill="${d}"/><rect x="71" y="48" width="58" height="68" rx="5" fill="${W}"/><rect x="86" y="32" width="28" height="12" rx="5" fill="${G}"/>`
   + [58, 76, 94].map((y, i) => `<circle cx="81" cy="${y+4}" r="5" fill="${[T, Y, P][i]}"/>` + [0, 1, 2].map(j => sp(96 + j * 11, y + 4, 4.5, j <= 2 - i ? Y : G)).join("")).join("")
   + `<circle cx="144" cy="44" r="13" fill="${Y}"/><circle cx="140" cy="42" r="1.7" fill="${K}"/><circle cx="148" cy="42" r="1.7" fill="${K}"/><path d="M139 47q5 4 10 0" fill="none" stroke="${K}" stroke-width="1.6" stroke-linecap="round"/>`
   + sp(48, 48, 6, W),
  bookcheck: (a, d) => shadow(100, 122, 56, d)
   + `<rect x="56" y="100" width="88" height="18" rx="4" fill="${T}"/><rect x="132" y="103" width="9" height="12" fill="${W}"/><rect x="66" y="100" width="5" height="18" fill="${W}" opacity=".5"/>`
   + `<rect x="62" y="82" width="80" height="18" rx="4" fill="${Y}"/><rect x="62" y="85" width="9" height="12" fill="${W}"/><rect x="128" y="82" width="5" height="18" fill="${W}" opacity=".5"/>`
   + `<rect x="54" y="64" width="84" height="18" rx="4" fill="${a}"/><rect x="126" y="67" width="9" height="12" fill="${W}"/><rect x="64" y="64" width="5" height="18" fill="${W}" opacity=".5"/>`
   + `<path d="M96 64V40Q108 34 122 40V64Q108 58 96 64ZM96 64V40Q84 34 70 40V64Q84 58 96 64Z" fill="${W}" stroke="${mix(a, K, .2)}" stroke-width="2.5" stroke-linejoin="round"/>`
   + check(150, 44, 13, T) + sp(46, 44, 6, Y) + sp(162, 76, 4, W),
  wrench: (a, d) => shadow(100, 122, 54, d)
   + `<g transform="rotate(-24 84 64)"><rect x="80" y="38" width="9" height="46" rx="4.5" fill="#AEB9CF"/><circle cx="84.5" cy="38" r="11" fill="#AEB9CF"/><rect x="80" y="24" width="9" height="14" fill="${mix(a, W, .78)}"/></g>`
   + `<g transform="rotate(18 120 60)"><rect x="116" y="30" width="7" height="40" rx="2" fill="#AEB9CF"/><rect x="112" y="54" width="15" height="28" rx="6" fill="${P}"/></g>`
   + `<rect x="54" y="74" width="92" height="46" rx="8" fill="${a}"/><rect x="54" y="74" width="92" height="14" rx="6" fill="${d}"/><rect x="92" y="82" width="16" height="12" rx="3" fill="${Y}"/>`
   + `<path d="M80 74v-8a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v8" fill="none" stroke="${K}" stroke-width="4" opacity=".7"/>`
   + sp(42, 44, 6, Y) + sp(160, 42, 5, W),
  calendar: (a, d) => shadow(100, 122, 46, d)
   + `<rect x="58" y="42" width="84" height="78" rx="11" fill="${W}"/><path d="M58 53a11 11 0 0 1 11-11h62a11 11 0 0 1 11 11v11H58z" fill="${a}"/>`
   + `<rect x="74" y="34" width="7" height="18" rx="3.5" fill="${K}"/><rect x="119" y="34" width="7" height="18" rx="3.5" fill="${K}"/>`
   + [0, 1, 2].map(r => [0, 1, 2, 3].map(c => (r === 1 && c === 2) ? "" : `<rect x="${68 + c*17}" y="${72 + r*15}" width="11" height="9" rx="3" fill="${mix(a, W, .78)}"/>`).join("")).join("")
   + `<circle cx="107.5" cy="91.5" r="9" fill="${P}"/>` + sp(107.5, 91.5, 5, W)
   + sp(46, 46, 6, Y) + sp(158, 40, 5, Y) + sp(162, 100, 3.5, W),
  calendarcheck: (a, d) => shadow(96, 122, 44, d)
   + `<rect x="52" y="44" width="80" height="76" rx="11" fill="${W}"/><path d="M52 55a11 11 0 0 1 11-11h58a11 11 0 0 1 11 11v10H52z" fill="${a}"/>`
   + `<rect x="68" y="36" width="7" height="17" rx="3.5" fill="${K}"/><rect x="109" y="36" width="7" height="17" rx="3.5" fill="${K}"/>`
   + [0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${62 + c*16}" y="${73 + r*14}" width="10" height="8" rx="3" fill="${mix(a, W, .78)}"/>`).join("")).join("")
   + check(132, 104, 17, T)
   + `<path d="M140 46l30-12-10 28-7-9z" fill="${Y}"/><path d="M153 53l17-19-16 26z" fill="${mix(Y, K, .2)}"/><path d="M136 52q-10 4-18-2" fill="none" stroke="${W}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>`
   + sp(40, 52, 5, W),
  school: (a, d) => shadow(100, 122, 60, d)
   + `<circle cx="38" cy="100" r="14" fill="${T}"/><rect x="35" y="106" width="6" height="14" rx="2" fill="#9B6A4C"/><circle cx="164" cy="102" r="12" fill="${mix(T, W, .2)}"/><rect x="161" y="106" width="6" height="14" rx="2" fill="#9B6A4C"/>`
   + `<rect x="54" y="66" width="92" height="54" rx="3" fill="${W}"/><path d="M48 70L100 40L152 70Z" fill="${a}" stroke="${a}" stroke-width="6" stroke-linejoin="round"/>`
   + `<circle cx="100" cy="58" r="8" fill="${W}"/><path d="M100 53v5l3.5 2" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>`
   + `<rect x="99" y="16" width="2.5" height="26" fill="${K}"/><path d="M101.5 17h18l-5 5 5 5h-18z" fill="${P}"/>`
   + [62, 80, 112, 130].map(x => `<rect x="${x}" y="76" width="10" height="11" rx="2" fill="${Y}"/>`).join("")
   + `<rect x="90" y="96" width="20" height="24" rx="3" fill="${d}"/><rect x="62" y="96" width="10" height="11" rx="2" fill="${Y}"/><rect x="130" y="96" width="10" height="11" rx="2" fill="${Y}"/>`
   + sp(162, 46, 5, W),
  globe: (a, d) => shadow(100, 122, 40, d)
   + `<circle cx="100" cy="76" r="36" fill="${B}"/><path d="M76 56q10-6 18 0t4 12-12 8-6 10-10-4q-4-12 6-26zM112 46q14 4 20 16-6 4-12 0t-12 4-4-10 8-10zM108 92q10-6 18 0-2 10-12 14-8-6-6-14z" fill="${T}"/>`
   + `<path d="M78 50a36 36 0 0 1 22-10" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`
   + `<ellipse cx="100" cy="76" rx="56" ry="14" fill="none" stroke="${Y}" stroke-width="4" transform="rotate(-16 100 76)"/><circle cx="150" cy="58" r="6" fill="${P}"/>`
   + sp(46, 40, 6, W) + sp(160, 104, 5, Y),
  link: (a, d) => shadow(100, 122, 46, d)
   + `<rect x="56" y="58" width="58" height="30" rx="15" fill="none" stroke="${a}" stroke-width="11" transform="rotate(-35 85 73)"/>`
   + `<rect x="88" y="58" width="58" height="30" rx="15" fill="none" stroke="${Y}" stroke-width="11" transform="rotate(-35 117 73)"/>`
   + sp(52, 40, 7, Y) + sp(150, 36, 5, W) + sp(156, 102, 4, P),
  megaphone: (a, d) => shadow(96, 122, 46, d)
   + `<path d="M60 64h18l44-24v72L78 88H60a6 6 0 0 1-6-6V70a6 6 0 0 1 6-6z" fill="${a}"/><rect x="118" y="38" width="12" height="76" rx="6" fill="${d}"/>`
   + `<path d="M64 88l6 26h12l-4-26" fill="${G}"/><rect x="60" y="64" width="18" height="24" fill="${W}" opacity=".35"/>`
   + `<path d="M142 62q8 14 0 28M152 54q14 22 0 44" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>` + sp(44, 46, 6, W) + sp(160, 36, 5, P),
  bell: (a, d) => shadow(100, 122, 40, d)
   + `<path d="M72 98c6-6 4-18 6-30 3-16 12-24 22-24s19 8 22 24c2 12 0 24 6 30z" fill="${Y}"/><path d="M84 66c2-10 6-14 12-16" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`
   + `<rect x="66" y="96" width="68" height="9" rx="4.5" fill="${mix(Y, K, .15)}"/><circle cx="100" cy="112" r="7" fill="${a}"/><circle cx="100" cy="40" r="5" fill="${mix(Y, K, .15)}"/>`
   + `<path d="M52 56q-6 12 0 24M142 56q6 12 0 24M42 50q-10 18 0 36M152 50q10 18 0 36" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"/>` + sp(160, 34, 5, P),
  camera: (a, d) => shadow(100, 122, 50, d)
   + `<rect x="78" y="44" width="28" height="14" rx="4" fill="${d}"/><rect x="52" y="54" width="96" height="62" rx="12" fill="${a}"/><rect x="52" y="64" width="96" height="10" fill="${d}" opacity=".35"/>`
   + `<circle cx="100" cy="86" r="22" fill="${W}"/><circle cx="100" cy="86" r="16" fill="${K}"/><circle cx="100" cy="86" r="9" fill="${B}"/><circle cx="95" cy="81" r="4" fill="${W}" opacity=".85"/>`
   + `<rect x="128" y="62" width="12" height="7" rx="3" fill="${Y}"/>` + sp(158, 42, 7, Y) + sp(44, 48, 5, W),
  wallet: (a, d) => shadow(100, 122, 52, d)
   + `<rect x="62" y="44" width="62" height="38" rx="6" fill="${Y}" transform="rotate(-10 93 63)"/><rect x="70" y="46" width="40" height="6" fill="${K}" opacity=".7" transform="rotate(-10 93 63)"/>`
   + `<rect x="52" y="62" width="96" height="56" rx="12" fill="${a}"/><path d="M110 78h40v24h-40a12 12 0 0 1 0-24z" fill="${d}"/><circle cx="114" cy="90" r="5" fill="${Y}"/>`
   + `<circle cx="160" cy="114" r="10" fill="${Y}"/><circle cx="160" cy="114" r="6" fill="none" stroke="${mix(Y, K, .2)}" stroke-width="2"/><circle cx="44" cy="112" r="8" fill="${Y}"/>`
   + sp(158, 46, 6, W) + sp(42, 48, 5, Y),
  truck: (a, d) => shadow(100, 122, 62, d)
   + `<rect x="40" y="54" width="76" height="52" rx="6" fill="${a}"/><path d="M116 70h24l16 18v18h-40z" fill="${Y}"/><path d="M122 76h16l10 12h-26z" fill="${W}" opacity=".85"/>`
   + `<rect x="50" y="66" width="30" height="5" rx="2.5" fill="${W}" opacity=".7"/><rect x="50" y="76" width="20" height="5" rx="2.5" fill="${W}" opacity=".7"/>`
   + [62, 134].map(x => `<circle cx="${x}" cy="108" r="11" fill="${K}"/><circle cx="${x}" cy="108" r="4.5" fill="${G}"/>`).join("")
   + `<path d="M28 70h-12M30 82h-18M28 94h-10" stroke="${W}" stroke-width="3.5" stroke-linecap="round"/>` + sp(160, 44, 6, Y),
  utensils: (a, d) => shadow(100, 122, 48, d)
   + `<circle cx="100" cy="80" r="38" fill="${W}"/><circle cx="100" cy="80" r="28" fill="${mix(a, W, .82)}"/>`
   + `<circle cx="92" cy="76" r="9" fill="${P}"/><circle cx="108" cy="72" r="7" fill="${T}"/><circle cx="104" cy="88" r="8" fill="${Y}"/>`
   + `<rect x="46" y="44" width="5" height="70" rx="2.5" fill="#AEB9CF"/><path d="M40 42v18a8.5 8.5 0 0 0 17 0V42" fill="none" stroke="#AEB9CF" stroke-width="4" stroke-linecap="round"/>`
   + `<rect x="150" y="70" width="5" height="46" rx="2.5" fill="#AEB9CF"/><ellipse cx="152.5" cy="58" rx="9" ry="14" fill="#AEB9CF"/>` + sp(150, 32, 5, Y),
  star: (a, d) => shadow(100, 122, 40, d)
   + `<path d="M100 32l14 28 31 4-22 22 5 31-28-14-28 14 5-31-22-22 31-4z" fill="${Y}" stroke="${Y}" stroke-width="6" stroke-linejoin="round"/>`
   + `<circle cx="91" cy="78" r="2.6" fill="${K}"/><circle cx="109" cy="78" r="2.6" fill="${K}"/><path d="M93 86q7 6 14 0" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/>`
   + `<ellipse cx="84" cy="85" rx="4" ry="2.5" fill="${P}" opacity=".55"/><ellipse cx="116" cy="85" rx="4" ry="2.5" fill="${P}" opacity=".55"/>`
   + sp(44, 44, 7, W) + sp(158, 40, 6, P) + sp(160, 98, 4, W),
  heart: (a, d) => shadow(100, 122, 40, d)
   + `<path d="M100 114S56 88 56 60a22 22 0 0 1 44-6 22 22 0 0 1 44 6c0 28-44 54-44 54z" fill="${P}"/><path d="M68 58a12 12 0 0 1 12-12" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`
   + `<path d="M152 50s-10-6-10-12a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-10 12-10 12z" fill="${Y}"/><path d="M44 92s-8-5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-8 10-8 10z" fill="${W}"/>` + sp(150, 96, 5, W),
  mail: (a, d) => shadow(100, 122, 52, d)
   + `<rect x="74" y="34" width="52" height="50" rx="4" fill="${W}"/>` + lines(82, 44, 36, 3, 9, mix(a, W, .6))
   + `<path d="M52 66l48 30 48-30v46a6 6 0 0 1-6 6H58a6 6 0 0 1-6-6z" fill="${a}"/><path d="M52 112l38-26M148 112l-38-26" stroke="${d}" stroke-width="3"/>`
   + `<path d="M52 66l48 30 48-30" fill="none" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>`
   + `<path d="M160 50s-9-6-9-11a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 5-9 11-9 11z" fill="${P}"/>` + sp(42, 48, 6, Y),
  folder: (a, d) => shadow(100, 122, 54, d)
   + `<path d="M50 50a6 6 0 0 1 6-6h26l8 8h54a6 6 0 0 1 6 6v58H50z" fill="${d}"/>`
   + `<rect x="62" y="40" width="58" height="50" rx="4" fill="${W}" transform="rotate(-6 91 65)"/><rect x="78" y="44" width="58" height="46" rx="4" fill="#F3F5FF" transform="rotate(5 107 67)"/>`
   + `<path d="M46 70a6 6 0 0 1 6-6h96a6 6 0 0 1 6 6l-4 44a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6z" fill="${a}"/><rect x="88" y="82" width="24" height="6" rx="3" fill="${W}" opacity=".6"/>`
   + sp(160, 42, 6, Y) + sp(40, 48, 5, W),
  shield: (a, d) => shadow(100, 122, 40, d)
   + `<path d="M100 30l38 14v28c0 24-16 40-38 48-22-8-38-24-38-48V44z" fill="${a}"/><path d="M100 30l38 14v28c0 24-16 40-38 48z" fill="${d}" opacity=".35"/>`
   + `<path d="M84 74l11 11 22-22" fill="none" stroke="${W}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`
   + sp(46, 44, 7, Y) + sp(156, 42, 5, W) + sp(158, 96, 4, Y),
  laptop: (a, d) => shadow(100, 122, 64, d)
   + `<rect x="56" y="40" width="88" height="62" rx="7" fill="${K}"/><rect x="62" y="46" width="76" height="50" rx="3" fill="${mix(a, W, .85)}"/>`
   + `<rect x="62" y="46" width="76" height="10" fill="${a}"/><rect x="70" y="80" width="9" height="10" rx="2" fill="${T}"/><rect x="83" y="70" width="9" height="20" rx="2" fill="${Y}"/><rect x="96" y="74" width="9" height="16" rx="2" fill="${P}"/>`
   + `<rect x="112" y="64" width="18" height="4" rx="2" fill="${G}"/><rect x="112" y="72" width="14" height="4" rx="2" fill="${G}"/>`
   + `<path d="M40 102h120l-8 12H48z" fill="${G}"/><rect x="86" y="102" width="28" height="4" rx="2" fill="#AEB9CF"/>` + sp(160, 36, 6, Y) + sp(40, 50, 5, W),
  trophy: (a, d) => shadow(100, 122, 36, d)
   + `<path d="M72 46H58v8a16 16 0 0 0 18 16M128 46h14v8a16 16 0 0 1-18 16" fill="none" stroke="${mix(Y, K, .12)}" stroke-width="6"/>`
   + `<path d="M70 36h60v22a30 30 0 0 1-60 0z" fill="${Y}"/><path d="M80 42v14a20 20 0 0 0 8 16" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`
   + `<rect x="94" y="86" width="12" height="16" fill="${mix(Y, K, .12)}"/><rect x="76" y="100" width="48" height="18" rx="4" fill="${a}"/>` + sp(100, 58, 9, W)
   + sp(46, 42, 7, Y) + sp(156, 40, 6, P) + sp(160, 100, 4, W),
  gear: (a, d) => shadow(100, 122, 50, d)
   + `<circle cx="86" cy="76" r="26" fill="none" stroke="${a}" stroke-width="10" stroke-dasharray="9 7.3"/><circle cx="86" cy="76" r="22" fill="${a}"/><circle cx="86" cy="76" r="9" fill="${mix(a, W, .82)}"/>`
   + `<circle cx="132" cy="50" r="16" fill="none" stroke="${Y}" stroke-width="8" stroke-dasharray="6.5 6"/><circle cx="132" cy="50" r="13" fill="${Y}"/><circle cx="132" cy="50" r="5" fill="${W}"/>`
   + sp(46, 44, 6, W) + sp(150, 100, 5, P)
 };

 window.illusArt = function(icon, color){
  const a = /^#[0-9a-f]{6}$/i.test(color || "") ? color : "#8A6CFF", d = mix(a, K, .28);
  const draw = A[icon] || A.link;
  const ca = hex(a); Y = (Math.abs(ca[0] - 255) + Math.abs(ca[1] - 201) + Math.abs(ca[2] - 60) < 150) ? "#FF8A3D" : "#FFC93C";   // ปุ่มสีเหลือง → ใช้ส้มแทนให้ตัดกัน
  // ฉากหลังร่วม (การ์ดแนวตั้ง 200×190): ด้านบนเว้นให้ชื่อระบบ วัตถุอยู่ครึ่งล่าง
  const bg = `<circle cx="176" cy="18" r="36" fill="${W}" opacity=".3"/><circle cx="18" cy="182" r="34" fill="${W}" opacity=".18"/>`
   + `<path d="M150 78a9 9 0 0 1 17-4 7 7 0 0 1 9 7h-32a6 6 0 0 1 6-3z" fill="${W}" opacity=".7"/>`
   + `<path d="M0 166Q46 150 96 160T200 156V190H0z" fill="${mix(a, W, .5)}" opacity=".6"/>`
   + `<circle cx="188" cy="118" r="2.5" fill="${W}" opacity=".8"/><circle cx="12" cy="104" r="2" fill="${W}" opacity=".8"/>`;
  return `<svg class="art-svg" viewBox="0 0 200 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${bg}<g transform="translate(-7 38) scale(1.11)"><g class="art-obj">${draw(a, d)}</g></g></svg>`;
 };
 window.illusBg = c => { const a = /^#[0-9a-f]{6}$/i.test(c || "") ? c : "#8A6CFF"; return `linear-gradient(170deg,${mix(a, W, .9)} 0%,${mix(a, W, .74)} 45%,${mix(a, W, .56)} 100%)`; };
 window.illusInk = c => mix(/^#[0-9a-f]{6}$/i.test(c || "") ? c : "#8A6CFF", K, .62);   // สีตัวหนังสือบนภาพ
})();
