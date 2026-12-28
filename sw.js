/* Uygulama dosyalarını saklar. Önce internetten yenisini alır, bağlantı yoksa saklananı açar. Üye verilerine dokunmaz. */
const AD = "akilli-tus-7";
const DOSYA = ["./", "stil.css", "uygulama.js", "ayar.js", "supabase.js", "simge.svg", "yazi/barlow-latin-400-normal.woff2", "yazi/barlow-latin-600-normal.woff2", "yazi/barlow-latin-ext-400-normal.woff2", "yazi/barlow-latin-ext-600-normal.woff2", "yazi/barlow-semi-condensed-latin-700-normal.woff2", "yazi/barlow-semi-condensed-latin-ext-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("akilli-tus-") && x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(), ad = e.request.mode === "navigate" ? "./" : u.origin + u.pathname; e.waitUntil(caches.open(AD).then(c => c.put(ad, k))); }
    return r;
  }).catch(async () => (await caches.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })) || Response.error()));
});
