// Schreibt sw.js mit einer Version aus dem Inhalt aller Dateien. Nach jeder Änderung ausführen: node tools/build-sw.mjs
import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const files = ['index.html', 'style.css', 'manifest.webmanifest', 'js/app.js', 'js/engine.js', 'js/data1.js', 'js/data2.js', 'js/sources.js', 'icons/180.png', 'icons/192.png', 'icons/512.png'];
const h = createHash('sha256'); for (const f of files) h.update(readFileSync(new URL('../' + f, import.meta.url)));
writeFileSync(new URL('../sw.js', import.meta.url), `// Erzeugt von tools/build-sw.mjs
const CACHE = 'medscroll-${h.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify(['./', ...files])};
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('medscroll-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
`);
