/* ÓNIX Capital · service worker: app instalable y apertura rápida. Los datos siempre vienen en vivo del servidor. */
const CACHE = 'onix-v1';
const SHELL = ['./', 'index.html', 'admin.html', 'cobrador.html', 'manifest-cliente.json', 'manifest-admin.json', 'manifest-cobrador.json',
  'icon-cliente-192.png', 'icon-admin-192.png', 'icon-cobrador-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // API de Apps Script y fuentes: directo a la red
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
