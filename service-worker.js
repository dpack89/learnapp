const CACHE_NAME = 'lernapp-v1';
const urlsToCache = [
  './',
  './index.html',
  './lernapp-data.js',
  './vocab-data-en.js',
  './phrases-data-en.js',
  './lernapp-logic.js'
];

// Installation - Cache alle wichtigen Dateien
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache geöffnet');
        return cache.addAll(urlsToCache);
      })
  );
  // Aktiviere den neuen Service Worker sofort
  self.skipWaiting();
});

// Aktivierung - Lösche alte Caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Lösche alten Cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Übernehme die Kontrolle über alle Clients sofort
  return self.clients.claim();
});

// Fetch - Lade aus Cache oder Netzwerk
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - gib die gecachte Antwort zurück
        if (response) {
          return response;
        }

        return fetch(event.request).then(
          fetchResponse => {
            // Prüfe ob wir eine gültige Antwort erhalten haben
            if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
              return fetchResponse;
            }

            // Clone die Antwort
            const responseToCache = fetchResponse.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return fetchResponse;
          }
        );
      })
  );
});
