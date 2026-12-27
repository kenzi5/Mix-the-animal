const CACHE = "animal-mixer-v2";
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"]).catch(() => {}))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
// internet dulu, kalau gagal pakai cache
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const salin = r.clone(); caches.open(CACHE).then(c => c.put(e.request, salin)); return r; }).catch(() => caches.match(e.request)));
});
