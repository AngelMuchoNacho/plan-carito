// Service Worker básico para Plan de Carito (PWA)
const CACHE_NAME = 'plan-carito-v23';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/styles.css',
  './css/temas-base.css',
  './css/tema-jardin.css',
  './js/storage.js',
  './js/requerimientos.js',
  './js/perfil.js',
  './js/alimentos.js',
  './js/condiciones.js',
  './js/recetas.js',
  './js/nutricion-recetas.js',
  './js/plan-comidas.js',
  './js/planeador-semanal.js',
  './js/registro-compras.js',
  './js/diario.js',
  './js/hidratacion.js',
  './js/horarios.js',
  './js/medicamentos.js',
  './js/recomendaciones.js',
  './js/temas.js',
  './js/app.js',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Solo interceptar solicitudes GET
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Devolver caché e intentar actualizar en segundo plano
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
          }
        }).catch(() => {/* Offline */});
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        // Cachear dinámicamente recursos estáticos externos (Tailwind CDN, Google Fonts) para modo offline
        if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
          const url = event.request.url;
          if (url.includes('cdn.tailwindcss.com') || url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
        }
        return networkResponse;
      }).catch(() => {
        // Si no hay red y solicita HTML, devolver index.html de la caché
        if (event.request.headers.get('accept')?.includes('text/html')) {
          return caches.match('./index.html');
        }
      });
    })
  );
});
