// Kochzettel: App-Dateien offline verfügbar, Rezepte immer frisch aus dem Netz (Fallback: letzte Kopie)
const CACHE = "kochzettel-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon.svg"];

self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Netz zuerst, damit neue Rezepte und App-Updates sofort ankommen
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); const key = req.url.includes("rezepte.json") ? "./rezepte.json" : req; caches.open(CACHE).then(c => c.put(key, copy)); }
      return res;
    }).catch(() => caches.match(req.url.includes("rezepte.json") ? "./rezepte.json" : req).then(r => r || caches.match("./index.html")))
  );
});
