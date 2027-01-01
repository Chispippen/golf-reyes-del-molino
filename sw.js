// Service Worker con soporte OFFLINE real (Network-First con respaldo en caché para jugar Café Golf sin internet)
const OFFLINE_CACHE = 'golf-reyes-molino-offline-v106';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== OFFLINE_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  // No interceptar llamadas a APIs externas de ranking/acortador
  if (reqUrl.hostname.includes('restful-api.dev') || reqUrl.hostname.includes('is.gd') || reqUrl.hostname.includes('v.gd')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((netRes) => {
        // Si el usuario ya descargó los campos offline, mantener actualizada la caché en segundo plano
        if (netRes && (netRes.ok || netRes.type === 'opaque')) {
          const clone = netRes.clone();
          caches.has(OFFLINE_CACHE).then((hasCache) => {
            if (hasCache) {
              caches.open(OFFLINE_CACHE).then((cache) => cache.put(event.request, clone)).catch(() => {});
            }
          });
        }
        return netRes;
      })
      .catch(async () => {
        // Sin internet: servir desde la caché offline descargada (ignorando parámetros ?v= si cambia)
        const cache = await caches.open(OFFLINE_CACHE);
        const exact = await cache.match(event.request);
        if (exact) return exact;
        const loose = await cache.match(event.request, { ignoreSearch: true });
        if (loose) return loose;
        if (event.request.mode === 'navigate') {
          const indexFallback = await cache.match('./index.html', { ignoreSearch: true });
          if (indexFallback) return indexFallback;
        }
        return new Response('Sin conexión. Descarga los campos desde Café Golf cuando tengas internet.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});
