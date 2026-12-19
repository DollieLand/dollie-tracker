// Кешируем только оболочку этого приложения. Данные пользователей сюда не попадают.
const VERSION = 'dl-v9.2';
const scope = self.registration.scope;
const key = path => new URL(path, scope).href;
const page = key('./index.html');
const script = key('./pwa.js?v=20261219-1');
const assets = [script, key('./support-logo.png'), key('./manifest.webmanifest?v=20261219-1'),
  ...['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'].map(name => key('./icons/' + name))];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll([page, script].map(url => new Request(url, { cache: 'reload' })));
    await Promise.allSettled(assets.slice(1).map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => /^dl-v(?:[1-9]|[89]\.1)$/.test(name)).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function loadShell(request, cacheKey) {
  let response;
  try {
    response = await fetch(request, { cache: 'no-cache' });
    if (response.ok && !response.redirected) {
      const copy = response.clone();
      try { await (await caches.open(VERSION)).put(cacheKey, copy); } catch (_) {}
    }
    if (response.status < 500) return response;
  } catch (_) {}
  const cached = await caches.match(cacheKey, { cacheName: VERSION }).catch(() => null);
  return cached || response || new Response('Нет сети. Повторите попытку.', { status: 503 });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const path = url.origin + url.pathname;
  if (req.mode === 'navigate' && (path === key('./') || path === page)) {
    event.respondWith(loadShell(req, page));
  } else if (assets.includes(url.href)) {
    event.respondWith(loadShell(req, url.href));
  }
});
