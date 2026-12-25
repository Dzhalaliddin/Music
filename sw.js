// Сохраняет саму страницу, чтобы она открывалась без интернета
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.clients.claim();
  const c = await caches.open('sandyq');
  const pages = await self.clients.matchAll({ type: 'window' });
  await Promise.all(pages.map(p => c.add(p.url).catch(() => {})));
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('sandyq').then(async c => {
    try {
      const r = await fetch(e.request);
      c.put(e.request, r.clone()).catch(() => {});
      return r;
    } catch (x) { return (await c.match(e.request)) || Response.error(); }
  }));
});
