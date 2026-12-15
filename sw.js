const CACHE_NAME = 'esz-ses-cache-v1';
const urlsToCache = [
  '/esz-ses-app/',
  '/esz-ses-app/index.html',
  '/esz-ses-app/style.css',
  '/esz-ses-app/app.js',
  '/esz-ses-app/manifest.json'
];

// Установка Service Worker и кэширование файлов
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Кэширование файлов приложения');
        return cache.addAll(urlsToCache);
      })
  );
});

// Перехват запросов и отдача из кэша (офлайн-режим)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Если есть в кэше — отдаём, иначе — запрашиваем из сети
        return response || fetch(event.request);
      })
  );
});

// Очистка старого кэша при обновлении
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
