
const CACHE_NAME = 'pmesp-v6-final';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache PMESP Iniciado');
      return cache.addAll(CORE_ASSETS);
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((k) => {
        if (k !== CACHE_NAME) {
          console.log('Limpando cache antigo:', k);
          return caches.delete(k);
        }
      })
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  // Ignora ferramentas de telemetria ou analytics se existirem no ambiente de deploy
  if (e.request.url.includes('google-analytics') || e.request.url.includes('doubleclick')) return;

  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request).then((fetchRes) => {
        // Cacheia recursos de CDN (Tailwind, FontAwesome, React ESM) para uso offline
        if (
          e.request.url.includes('esm.sh') || 
          e.request.url.includes('cdnjs') || 
          e.request.url.includes('tailwindcss.com')
        ) {
          const clone = fetchRes.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return fetchRes;
      });
    }).catch(() => {
      // Se estiver offline e tentar navegar para uma página não cacheada, mostra o index
      if (e.request.mode === 'navigate') {
        return caches.match('./index.html');
      }
    })
  );
});
