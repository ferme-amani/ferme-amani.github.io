/* Offline support: cache the app shell, serve from cache first, update in the background. */
var CACHE = 'layerfarm-v19';
var FILES = ['./', 'index.html', 'manifest.json', 'css/app.css', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/i18n.js', 'js/data.js', 'js/store.js', 'js/calc.js', 'js/ui.js', 'js/forms.js', 'js/screens.js', 'js/app.js',
  'js/lesson.js', 'js/anims.js', 'js/anims2.js', 'js/glossary.js', 'js/lessons-1.js', 'js/lessons-2.js',
  'js/lessons-3.js', 'js/lessons-4.js', 'js/anims3.js', 'js/lessons-5.js', 'js/lessons-6.js', 'js/help.js', 'js/broiler-data.js', 'js/broiler.js', 'js/anims-b.js', 'js/glossary-b.js', 'js/lessons-b1.js', 'js/lessons-b2.js', 'js/lessons-b3.js', 'js/lessons-b4.js', 'js/help-b.js', 'js/housing.js', 'js/datafile.js', 'js/sqlite-export.js', 'js/pricebook.js', 'js/tasks-stage.js'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (r) { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
