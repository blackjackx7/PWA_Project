// BUILD 由 scripts/sync.js 在每次同步時改寫，內容有變就會換新快取，舊快取在 activate 時清掉
const BUILD = 'd831c9ad95';
const CACHE = `gta6-guide-${BUILD}`;

const PRECACHE = [
  './',
  'index.html',
  'data.js',
  'pwa-init.js',
  'vendor/leaflet.min.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gta6-guide-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 先回快取、背景更新（stale-while-revalidate）：離線也能開，下次開啟就是新版
function staleWhileRevalidate(request) {
  return caches.open(CACHE).then((cache) =>
    cache.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.ok) cache.put(request, res.clone());
          return res;
        })
        .catch(() => cached || Response.error());
      return cached || network;
    })
  );
}

// 地圖圖磚看過才存，放獨立快取（換版不清掉）；圖磚內容換了要改這個名稱
const TILE_CACHE = 'gta6-tiles-v1';
function cacheFirstTile(request) {
  return caches.open(TILE_CACHE).then((cache) =>
    cache.match(request).then((cached) => cached || fetch(request).then((res) => {
      if (res && res.ok) cache.put(request, res.clone());
      return res;
    }))
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(url.pathname.includes('/tiles/') ? cacheFirstTile(request) : staleWhileRevalidate(request));
});
