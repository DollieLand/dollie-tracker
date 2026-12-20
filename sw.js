// Кешируем только оболочку этого приложения. Данные пользователей сюда не попадают.
const VERSION = 'dl-v11.1';
const scope = self.registration.scope;
const key = path => new URL(path, scope).href;
const page = key('./index.html');
const script = key('./pwa.js?v=20261219-1');
const assets = [script, key('./manifest.webmanifest?v=20261219-1'),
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
    await Promise.all(names.filter(name => /^dl-v(?:[1-9]|8\.1|9\.[123456789]|10\.[0-3]|10\.3\.[12]|11)$/.test(name)).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

// Cache only public shell files. For navigations serve the installed version immediately.
function shell(event,cacheKey,refresh){
  const cached=caches.match(cacheKey,{cacheName:VERSION}).catch(()=>null);
  const network=async()=>{
    try{
      const res=await fetch(cacheKey,{cache:'no-cache'});
      if(res.ok&&!res.redirected){
        const copy=res.clone();
        try{await (await caches.open(VERSION)).put(cacheKey,copy)}catch{}
      }
      if(res.status<500)return res
    }catch{}
    return await cached || new Response('Нет сети. Повторите попытку.',{status:503})
  };
  if(refresh){
    const fresh=network();
    event.waitUntil(fresh.then(()=>{}));
    event.respondWith(cached.then(hit=>hit||fresh));
  }else event.respondWith(cached.then(hit=>hit||network()))
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const path = url.origin + url.pathname;
  if (req.mode === 'navigate' && (path === key('./') || path === page)) {
    shell(event,page,true);
  } else if (assets.includes(url.href)) {
    shell(event,url.href,false);
  }
});
