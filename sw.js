// Service Worker ligero: habilita instalación directa PWA en Android/Chrome sin bloquear ni cachear la apertura
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// Listener pasivo de red para cumplir requisito PWA de instalación en 1 clic en Android Chrome
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});
