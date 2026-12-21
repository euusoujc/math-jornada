// Service worker: o app abre sem internet. Arquivos do site: rede primeiro, cache como reserva
// (assim uma versão nova aparece logo). Fontes e miniaturas: cache primeiro.
const CACHE = 'basecalculo-v2';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/config.js', 'js/curriculum.js', 'js/exercises.js', 'js/store.js', 'js/app.js',
  'vendor/katex.min.css', 'vendor/katex.min.js', 'vendor/auto-render.min.js', 'vendor/supabase.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname.endsWith('supabase.co') || url.hostname.includes('youtube')) return;
  const cacheFirst = /fonts\.(googleapis|gstatic)\.com|i\.ytimg\.com/.test(url.hostname) || url.pathname.includes('/vendor/fonts/');
  if (cacheFirst) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
