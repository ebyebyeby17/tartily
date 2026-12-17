/* Menyimpan aplikasi di HP agar tetap terbuka tanpa internet (versi web). */
var CACHE = 'tartily-v1';
var SHELL = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/match.js', 'js/speech.js', 'data/index.json',
  'js/sholat.js', 'js/tajwid.js', 'data/mushaf.json', 'data/dzikir.json', 'js/theme.js', 'img/icon-180.png', 'img/icon-192.png',
  'img/emblem.webp', 'img/emblem-ring.webp', 'img/emblem-quran.webp', 'fonts/PlusJakartaSans-latin.woff2', 'fonts/PlusJakartaSans-latin-ext.woff2',
  'fonts/hafs.18.woff2', 'js/belajar.js', 'js/kepala3d.js', 'vendor/kepala/fama-kepala.bin', 'img/makhraj-head.webp', 'data/kelas.json'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return res;
    });
  }));
});
