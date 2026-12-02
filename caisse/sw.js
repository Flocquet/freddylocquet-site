const C = 'caisse-freddy-v1cef';
const F = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'jspdf.min.js', 'icon-512.png', 'fonts/montserrat-latin-700-normal.woff2', 'fonts/open-sans-latin-400-normal.woff2', 'fonts/open-sans-latin-600-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))));
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request))));
