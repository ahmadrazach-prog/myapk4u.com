/* MyAPK4U Service Worker — App Shell + Offline Tutorial Guides Cache */
const CACHE_VERSION = 'myapk4u-v1.0.0';
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const ASSETS_CACHE = `${CACHE_VERSION}-assets`;
const GUIDES_CACHE = `${CACHE_VERSION}-guides`;
const MAX_CACHED_GUIDES = 24;

const PRECACHE_URLS = [
  '/',
  '/baixar-app',
  '/guias/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon-180.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const validCaches = new Set([SHELL_CACHE, ASSETS_CACHE, GUIDES_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (!validCaches.has(key)) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxEntries) {
    const excess = keys.slice(0, keys.length - maxEntries);
    await Promise.all(excess.map((req) => cache.delete(req)));
  }
}

function shouldBypass(url) {
  if (url.origin !== self.location.origin) {
    return true;
  }
  if (
    url.pathname.startsWith('/downloads/') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.endsWith('.apk') ||
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/robots.txt'
  ) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (shouldBypass(url)) return;

  // 1. Static assets (hashed JS/CSS bundles, icons, images): Stale-While-Revalidate
  const isStaticAsset =
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/images/') ||
    /\.(?:js|css|png|jpg|jpeg|webp|svg|ico|woff2?)$/i.test(url.pathname);

  if (isStaticAsset) {
    event.respondWith(
      caches.open(ASSETS_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok && response.type === 'basic') {
              cache.put(request, response.clone()).catch(() => undefined);
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkPromise;
      })
    );
    return;
  }

  // 2. HTML navigation requests (prioritize /guias/ tutorials + app shell for offline reading)
  const isNavigation =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html');

  if (isNavigation) {
    const isGuideOrAppRoute =
      url.pathname.startsWith('/guias') ||
      url.pathname.startsWith('/app/') ||
      url.pathname === '/baixar-app';
    const targetCacheName = isGuideOrAppRoute ? GUIDES_CACHE : SHELL_CACHE;

    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(targetCacheName).then((cache) => {
              cache.put(request, copy).catch(() => undefined);
              if (targetCacheName === GUIDES_CACHE) {
                trimCache(GUIDES_CACHE, MAX_CACHED_GUIDES).catch(() => undefined);
              }
            });
          }
          return response;
        })
        .catch(async () => {
          const cachedExact = await caches.match(request);
          if (cachedExact) return cachedExact;
          const cachedGuides = await caches.match('/guias/');
          if (url.pathname.startsWith('/guias') && cachedGuides) return cachedGuides;
          const cachedHome = await caches.match('/');
          return (
            cachedHome ||
            new Response(
              '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MyAPK4U — Modo Offline</title></head><body style="font-family:system-ui,sans-serif;background:#020617;color:#f8fafc;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px;text-align:center"><div><h1>Sem conexão no momento</h1><p>Os guias que você visitou recentemente ficam disponíveis offline. Reconecte-se à internet para acessar novas páginas do MyAPK4U.</p></div></body></html>',
              { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            )
          );
        })
    );
  }
});
