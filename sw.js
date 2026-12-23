/* Service Worker da SEV-Relatoria — cache do app shell e limpeza automática. */
const CACHE_VERSION = 'sev-relatoria-v2026-12-23';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './404.html',
  './robots.txt',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isCdnAsset = /cdn\.tailwindcss\.com|cdnjs\.cloudflare\.com|unpkg\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(url.hostname);

  if (!isSameOrigin && !isCdnAsset) return;

  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: isSameOrigin });
      const networkFetch = fetch(request).then((response) => {
        if (response && (response.ok || response.type === 'opaque')) {
          cache.put(request, response.clone());
        }
        return response;
      }).catch(() => cached);

      if (cached) {
        event.waitUntil(networkFetch.catch(() => {}));
        return cached;
      }
      const networked = await networkFetch;
      if (networked) return networked;
      if (request.mode === 'navigate') {
        return cache.match('./index.html') || cache.match('./');
      }
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    })
  );
});
