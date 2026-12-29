const CACHE_NAME = 'nucleo-errante-dev-dungeon-editor-v1';
const APP_FILES = ['./', './index.html', './editor.html', './manifest.webmanifest', './data/dungeon-runtime.js', './data/dungeon-project.json', './data/dungeon-project.schema.json', './icon-192.png', './icon-512.png', './assets/slime_mago_cuerpo_8dir_mod_1.b64', './assets/slime_mago_cuerpo_8dir_mod_2.b64', './assets/slime_mago_cuerpo_8dir_mod_3.b64', './assets/slime_mago_cuerpo_8dir_mod_4.b64', './assets/slime_mago_cuerpo_8dir_mod_5.b64', './assets/slime_mago_cuerpo_8dir_2.b64', './assets/slime_mago_cuerpo_8dir_3.b64', './assets/slime_mago_cuerpo_8dir_4.b64', './assets/slime_mago_cuerpo_8dir_5.b64', './assets/slime_mago_cuerpo_8dir_6.b64', './assets/slime_mago_cuerpo_8dir_7.b64', './assets/slime_mago_cuerpo_8dir_8.b64', './assets/fountain_bg_1.b64', './assets/fountain_bg_2.b64', './assets/fountain_bg_3.b64', './assets/fountain_bg_4.b64', './assets/fountain_bg_5.b64', './assets/water_elder_1.b64', './assets/water_elder_2.b64', './assets/water_elder_3.b64', './assets/water_elder_4.b64', './assets/nucleus_cursor.b64', './assets/water_elder_full.webp'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});
