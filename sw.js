// Service worker: lets the Delivery and First Week checklists open without a signal.
// Strategy: network first for everything on this site (so visitors always get the latest page when online),
// falling back to the saved copy when offline. Other sites (analytics, Amazon) are never touched.
const CACHE = 'rr-v3';
const PRECACHE = [
  '/delivery/', '/r2-delivery-checklist/', '/first-week/',
  '/shared.css?v=9', '/sheet.css?v=3', '/shared.js', '/nav-init.js', '/nav.html', '/journey.js', '/checklist-a11y.js',
  '/fonts/overpass-latin-400-normal.woff2', '/fonts/overpass-latin-700-normal.woff2', '/fonts/overpass-latin-800-normal.woff2',
  '/fonts/schibsted-grotesk-latin-400-normal.woff2', '/fonts/schibsted-grotesk-latin-600-normal.woff2', '/fonts/schibsted-grotesk-latin-800-normal.woff2',
  '/images/logo.svg?v=4', '/favicon-32x32.png?v=4', '/images/icon-192.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(r => r || caches.match(url.pathname)))
  );
});
