// SecureConnect — Service Worker (PWA)
// Permite o site funcionar offline e cacheia assets para carregamento rápido

const CACHE_NAME = 'secureconnect-v1';
const ASSETS = [
  './',
  './index.html',
  './servicos.html',
  './sobre.html',
  './portfolio.html',
  './contato.html',
  './css/main.css',
  './js/main.js',
  './assets/favicon.svg',
  './manifest.json'
];

// Install — cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Activate — limpa caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
});

// Fetch — serve do cache, tenta rede se não tiver
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // Só cacheia requisições GET bem-sucedidas
        if (response.ok && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Fallback para página offline se for navegação
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});