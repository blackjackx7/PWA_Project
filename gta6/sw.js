// GTA 6 攻略 PWA 已下架。這支只負責讓裝過的裝置清掉快取並解除註冊；
// 直接刪掉 sw.js 的話，舊的 service worker 會一直拿快取顯示舊頁面。
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gta6-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => clients.forEach((c) => c.navigate(c.url)))
  );
});
