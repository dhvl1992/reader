// Quiet Reader — offline cache.
// To ship an update: change VERSION, commit, push. Phones pick it up on next open.
const VERSION = 'qr-v10';
const SHELL = [
  './',
  './index.html',
  './vendor/fonts/literata.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];
const FONT_CACHE = 'qr-fonts';
// Optional files: cached when present, skipped if not yet copied in by the workflow
const OPTIONAL = ['./vendor/compromise.js'];
// Shared files from the hub (theme, top bar, app list, install file).
// Network first so every change reaches this app at once; saved copy only when offline.
const SHARED = ['/theme.css', '/topbar.js', '/apps.js', '/manifest.json', '/icons/icon-192.png', '/particles.js'];

// 1. Install: save the app files
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL).then(() => Promise.all([...SHARED, ...OPTIONAL].map((u) => c.add(u).catch(() => {}))))));
});

// 2. Activate: delete old versions
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== FONT_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 3. Fetch
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Our own font files (vendor/fonts/*.woff2): cache forever after first download
  if (url.origin === location.origin && url.pathname.includes('/vendor/fonts/') && url.pathname.endsWith('.woff2')) {
    e.respondWith(
      caches.open(FONT_CACHE).then((c) =>
        c.match(req).then((hit) => hit || fetch(req).then((res) => { c.put(req, res.clone()); return res; }))
      )
    );
    return;
  }

  // Shared hub files: network first, saved copy when offline
  if (url.origin === location.origin && SHARED.includes(url.pathname)) {
    e.respondWith(
      fetch(req).then((res) => { if (res.ok) caches.open(VERSION).then((c) => c.put(req, res.clone())); return res; })
        .catch(() => caches.match(req))
    );
    return;
  }

  // App files: cache first, fall back to network; page navigations fall back to index.html offline
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) =>
        hit || fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      )
    );
  }
});
