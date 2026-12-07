// The app moved to /trackyourbucks/. This replaces the old service worker, clears its caches and sends open windows to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys(); await Promise.all(keys.filter(k => /^kharcha-/.test(k)).map(k => caches.delete(k)));
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window' });
  cs.forEach(c => { try { const u = new URL(c.url); c.navigate('/trackyourbucks/' + u.pathname.replace(/^\/kharcha\/?/, '') + u.search + u.hash) } catch (x) {} });
})()));
