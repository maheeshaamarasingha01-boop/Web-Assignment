const CACHE = 'readify-v1';
const ASSETS = [
  './', './home.html', './explorer.html', './tracker.html', './recommender.html', './flow.html', './feedback.html',
  './manifest.webmanifest',
  './styles.css',
  './util.js', './data.js', './main.js',
  './explorer.js', './tracker.js', './recommender.js', './flow.js', './feedback.js',
  './image/hero.jpg', './image/author-placeholder.jpg',
  
  './icons/icon-192.png', 
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(()=> self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  e.respondWith(
    caches.match(req).then(res => res || fetch(req).then(fetchRes => {
      const copy = fetchRes.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{});
      return fetchRes;
    }).catch(()=> caches.match('./home.html')))
  );
});
