const CACHE_NAME = "banrai-school-hub-v33";
const APP_SHELL = ["./", "./index.html", "./style.css", "./themes.css", "./eservice.css", "./eservice-data.js", "./illus.js", "./neon.js", "./fonts/Mali-Bold.woff", "./app.js", "./config.js", "./manifest.json", "./icons/logo.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/favicon.png", "./icons/splash-logo.png", "./icons/apple-touch-icon.png"];
// cache:"reload" = ขอไฟล์จากเซิร์ฟเวอร์จริง ไม่เอาของที่เบราว์เซอร์จำไว้ (ไม่งั้นอาจเก็บไฟล์เก่าซ้ำ)
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL.map(url => new Request(url, {cache: "reload"})))).then(() => self.skipWaiting()));
});
// มีฉบับเก่าอยู่ = เพิ่งอัปเดต → ลบของเก่าแล้วโหลดหน้าที่เปิดค้างใหม่ให้เองหนึ่งครั้ง
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith("banrai-school-hub-") && key !== CACHE_NAME);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
    if (!old.length) return;
    const pages = await self.clients.matchAll({type: "window"});
    pages.forEach(page => page.navigate(page.url).catch(() => {}));
  })());
});
// หน้าเว็บ/โค้ด: ขอฉบับล่าสุดก่อน ถ้าเน็ตช้าเกิน 2.5 วินาทีหรือออฟไลน์ใช้ของที่เก็บไว้ • รูป/ฟอนต์: ใช้ของที่เก็บไว้ก่อน (เปิดเร็ว)
// คำขอไปยังโดเมนอื่น (เช่น Apps Script API) ไม่ผ่านตัวนี้ จึงไม่ถูกแคช
self.addEventListener("fetch", event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const isCode = request.mode === "navigate" || /\.(?:html|css|js|json)$/.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME), cached = await cache.match(request, {ignoreSearch: true});
    if (cached && !isCode) return cached;
    const network = fetch(isCode ? new Request(request.url, {cache: "no-cache"}) : request).then(response => {
      if (response.status === 200) cache.put(url.origin + url.pathname, response.clone());
      return response;
    });
    if (!cached) return network.catch(async () => (await cache.match("./index.html")) || Response.error());
    network.catch(() => {});
    return Promise.race([network.catch(() => cached), new Promise(done => setTimeout(() => done(cached), 2500))]);
  })());
});
