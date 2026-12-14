/* Service Worker aislado exclusivamente al ámbito /hv-preview-2026/
 * Estrategia network-first para evitar servir versiones obsoletas
 * y sin interferir con otros proyectos en fitogirolami.github.io.
 */
const CACHE_NAME = 'hv-preview-2026-v1';
const SCOPE_PREFIX = '/hv-preview-2026/';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('hv-preview-2026-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(SCOPE_PREFIX)) return;

  // Network-first: siempre obtiene la versión más reciente; solo usa caché si no hay conexión
  event.respondWith(
    fetch(req, { cache: 'no-store' })
      .then((res) => {
        if (res.ok && (url.pathname.endsWith('.svg') || url.pathname.endsWith('.webmanifest'))) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => undefined);
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || Response.error()))
  );
});
