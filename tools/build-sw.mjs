// Schreibt sw.js mit einer Version aus dem Inhalt aller Dateien. Nach jeder Änderung ausführen: node tools/build-sw.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'; import { createHash } from 'node:crypto';
const files = ['index.html', 'style.css', 'manifest.webmanifest', 'js/app.js', 'js/engine.js', 'js/data1.js', 'js/data2.js', 'js/neu.js', 'js/sources.js', 'js/bilder.js', 'js/fotos.js', 'js/schaubild.js', 'js/mehr.js', 'icons/180.png', 'icons/192.png', 'icons/512.png'];
const sum = f => createHash('sha256').update(readFileSync(new URL('../' + f, import.meta.url))).digest('hex').slice(0, 8);
const bilder = readdirSync(new URL('../img', import.meta.url)).sort().map(f => `img/${f}?v=${sum('img/' + f)}`); // ?v bleibt gleich, solange das Bild gleich bleibt
const h = createHash('sha256'); for (const f of files) h.update(readFileSync(new URL('../' + f, import.meta.url))); h.update(bilder.join());
writeFileSync(new URL('../sw.js', import.meta.url), `// Erzeugt von tools/build-sw.mjs
const CACHE = 'medscroll-${h.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify(['./', ...files])};
const BILDER = ${JSON.stringify(bilder)};
// Lädt fehlende Bilder in kleinen Gruppen. Unveränderte kommen aus dem alten Cache. Ein Fehler stoppt das Update nicht, der Rest folgt beim nächsten Öffnen.
async function bilder(c) {
  const da = new Set((await c.keys()).map(r => r.url)), offen = BILDER.filter(f => !da.has(new URL(f, self.registration.scope).href));
  for (let i = 0; i < offen.length; i += 8) await Promise.all(offen.slice(i, i + 8).map(async f => { try { const alt = await caches.match(f); await (alt ? c.put(f, alt) : c.add(f)); } catch {} }));
}
let laedt = false;
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  await bilder(c);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('medscroll-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate' && !laedt) { laedt = true; e.waitUntil(caches.open(CACHE).then(bilder).finally(() => { laedt = false; })); }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
`);
