/* Gastos ZUMA — service worker. Cambia VERSION al publicar una versión nueva. */
const VERSION = 'gastos-zuma-2.8.1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './archivo-latin-wght-normal.woff2',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './lib/jspdf.umd.min.js',
  './lib/pdf-lib.min.js',
  './lib/jspdf.plugin.autotable.min.js',
  './lib/xlsx.mini.min.js',
  './lib/firebase.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gastos-zuma-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // La carpeta supervision/ es otra app (Supervisión ZUMA) con su propio service worker.
  if (url.pathname.startsWith(new URL('./supervision/', self.location).pathname)) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then(r => r || fetch(req)));
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
