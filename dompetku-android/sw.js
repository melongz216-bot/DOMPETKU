// Naikkan versi ini setiap kali ada file yang diubah
const CACHE = 'dompetku-v4';
const FILES = ["./", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest", "vendor/chart.js", "vendor/fonts.css", "vendor/inter-latin-400-normal.woff2", "vendor/inter-latin-500-normal.woff2", "vendor/inter-latin-600-normal.woff2", "vendor/inter-latin-700-normal.woff2", "vendor/inter-latin-800-normal.woff2", "vendor/lucide.js", "vendor/tailwind.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dompetku-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
