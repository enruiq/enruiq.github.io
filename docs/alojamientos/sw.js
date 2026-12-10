/* Service worker: permite instalar la app y abrirla sin conexión.
 * - Páginas, config.js y manifest: primero la red (así los cambios se ven al momento) y, si no hay red, la copia guardada.
 * - Fotos y demás recursos: primero la copia guardada.
 */
const CACHE = 'alojamientos-v1';
const BASE = ['./', 'index.html', 'config.js', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const guardar = res => {
    if (res.ok || res.type === 'opaque') {
      const copia = res.clone();
      caches.open(CACHE).then(c => c.put(req, copia));
    }
    return res;
  };
  const primeroRed = req.mode === 'navigate' || /\/(config\.js|manifest\.webmanifest)$/.test(url.pathname);

  if (primeroRed) {
    e.respondWith(fetch(req).then(guardar).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(guardar)));
  }
});
