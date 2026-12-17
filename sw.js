// Service worker: permite instalar la app y abrirla sin cobertura.
// La página se pide primero a la red (así llegan las versiones nuevas) y, si no responde, sale de la caché.
// Si cambias los iconos, el manifest o la versión de Three.js, sube el número de VERSION.
const VERSION = 'sn3d-v1';
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const ASSETS = [
  './', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png',
  CDN + 'build/three.module.js',
  CDN + 'examples/jsm/controls/OrbitControls.js',
  CDN + 'examples/jsm/utils/BufferGeometryUtils.js'
];
const PAGE = new URL('./', self.location).href;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('sn3d-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function page(request) {
  const cache = await caches.open(VERSION);
  const network = fetch(request).then(async res => {
    if (res.ok) await cache.put(PAGE, res.clone());
    return res;
  });
  const cached = await cache.match(PAGE);
  if (!cached) return network;
  // Con mala cobertura no se espera más de 4 s.
  const timeout = new Promise(resolve => setTimeout(resolve, 4000, cached));
  return Promise.race([network.then(res => res.ok ? res : cached, () => cached), timeout]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = req.url.split(/[?#]/)[0];
  if (req.mode === 'navigate') {
    if (url === PAGE || url === PAGE + 'index.html') e.respondWith(page(req));
    return;
  }
  // Sólo los ficheros propios de la app; las descargas de datos (relieve, OpenStreetMap) van siempre a la red.
  if (ASSETS.some(a => new URL(a, PAGE).href === req.url))
    e.respondWith(caches.match(req.url, { cacheName: VERSION }).then(hit => hit || fetch(req)));
});
