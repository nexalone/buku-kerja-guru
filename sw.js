// Service worker sederhana: hanya menyimpan "cangkang" aplikasi agar terbuka cepat.
// Data (API) tidak pernah disimpan di sini.
const V = 'bkg-v2';
const FILES = ['./', 'index.html', 'logo.png', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  // jaringan dulu supaya versi terbaru selalu dipakai; cache hanya bila offline
  e.respondWith(fetch(r, { cache: 'no-cache' }).then((res) => { const s = res.clone(); caches.open(V).then((c) => c.put(r, s)); return res; }).catch(() => caches.match(r).then((m) => m || caches.match('index.html'))));
});
