const CACHE_NAME = 'golf-reyes-molino-v6';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './chips.js',
  './app.js',
  './skins.js',
  './club-steal.js',
  './manifest.webmanifest',
  './assets/cover-hole.png',
  './assets/icon-512.png',
  './assets/icon-192.png',
  './assets/og-preview.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Navegación principal (abrir la app desde pantalla de inicio):
  // Network-first con respaldo garantizado a ./index.html en caché
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
            return response;
          }
          return caches.match('./index.html').then((c) => c || response);
        })
        .catch(() =>
          caches.match('./index.html').then((c) => c || caches.match('./'))
        )
    );
    return;
  }

  // Recursos estáticos (CSS, JS, imágenes): Network-first con respaldo a caché
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
