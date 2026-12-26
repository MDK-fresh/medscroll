// Baut js/neu.js aus inhalt/*.txt. Format je Karte (¶ = neuer Absatz im langen Text):
//   @ fach            ## themaId | Name        (vorhandene Themen werden ergänzt)
//   ? Stufe | Frage | richtig | falsch | …     F Titel | Text (Fakt)
//   w kurze Erklärung    t langer Text für die Bibliothek    d Schaubild (siehe js/bilder.js)
//   s Quellen, die erste steht auf der Karte: StatPearls-Nummer (inhalt/statpearls.json) oder Schlüssel aus js/sources.js
//   ! Notiz: Quelle und Suchwörter für den Beleg
// inhalt/plus.txt: + thema | Anfang der Karte, dann t und s: mehr Text für Karten aus js/mehr.js
// Ein Absatz „Name:: Text“ bekommt in der Bibliothek eine kleine Überschrift
// inhalt/begriffe.txt: Suchwort | Begriff | Erklärung | StatPearls-Nummer, erscheint nur in der Bibliothek
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const dir = new URL('../inhalt/', import.meta.url), SP = JSON.parse(readFileSync(new URL('statpearls.json', dir)));
const FACH = {}, MEHR = {}, ZU = [], QUELLEN = {};
const src = k => { if (!/^\d+$/.test(k)) return k; if (!SP[k]) throw Error('StatPearls ' + k); const [t, , alt] = SP[k]; QUELLEN['n' + k] = { k: 'StatPearls ' + t, t: `StatPearls: ${t}`, u: `https://www.ncbi.nlm.nih.gov/books/NBK${k}/`, ...(alt && { x: 'archiviert, wird nicht mehr aktualisiert' }) }; return 'n' + k; };
for (const f of readdirSync(dir).filter(f => f.endsWith('.txt') && f !== 'begriffe.txt' && f !== 'plus.txt').sort()) {
  let fach, thema, c, tag; const karten = [];
  for (const l of readFileSync(new URL(f, dir), 'utf8').split('\n')) {
    const m = /^(@|##|[?Fwtds!]) (.*)$/.exec(l);
    if (!m) { if (l.trim() && tag === 't') c.t += '\n' + l; else if (l.trim()) throw Error(`${f}: ${l}`); continue; }
    tag = m[1]; const teile = m[2].split(' | ').map(x => x.trim());
    if (tag === '@') fach = teile[0];
    else if (tag === '##') { thema = [teile[0], teile[1], [], []]; (FACH[fach] ||= []).push(thema); }
    else if (tag === '?' || tag === 'F') karten.push(c = { thema, art: tag, teile });
    else c[tag] = m[2].trim();
  }
  for (const { thema: [id, , qs, fs], art, teile, w, t, d, s } of karten) {
    const start = teile[art === '?' ? 1 : 0], [q, ...mehr] = (s || '').split(/\s+/).map(src);
    if (!t || !s || (art === '?' && (!w || teile.length < 4))) throw Error(`${f}: ${start}`);
    // Karten im Feed bleiben kurz, Einzelheiten gehören in den langen Text
    const lang = art === '?' ? start.length > 75 || w.length > 75 || teile.slice(2).some(x => x.length > 44) : teile[1].length > 135;
    if (lang) throw Error(`${f}: zu lang für den Feed: ${start}`);
    if (art === '?') qs.push([+teile[0], start, teile.slice(2), w, q]); else fs.push([start, teile[1], q]);
    (MEHR[id] ||= []).push([start, t.replaceAll('¶', '\n\n'), ...(mehr.length ? [mehr] : [])]);
    if (d) ZU.push([id, start, new Function(`return ${d}`)()]);
  }
}
const PLUS = {}; let plus;
for (const l of readFileSync(new URL('plus.txt', dir), 'utf8').split('\n').filter(Boolean)) {
  const x = l.slice(2).trim();
  if (l[0] === '+') { const [id, start] = x.split(' | '); (PLUS[id] ||= []).push(plus = [start, '', []]); }
  else if (l[0] === 't') plus[1] = x.replaceAll('¶', '\n\n'); else if (l[0] === 's') plus[2] = x.split(/\s+/).map(src); else throw Error('plus.txt: ' + l);
}
const BEGRIFFE = readFileSync(new URL('begriffe.txt', dir), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => {
  const [rx, name, text, nr] = l.split(' | '); new RegExp(rx);
  if (!nr || text.length > 130) throw Error('Begriff ' + l); return [rx, name, text, src(nr)];
});
const j = x => JSON.stringify(x), liste = a => '[\n' + a.map(x => '  ' + j(x) + ',\n').join('') + ']';
writeFileSync(new URL('../js/neu.js', import.meta.url), `// Erzeugt von tools/build-inhalt.mjs aus inhalt/*.txt. Nicht von Hand ändern.
export const FACH = {\n${Object.entries(FACH).map(([k, v]) => `${k}: ${liste(v)},\n`).join('')}};
export const MEHR_NEU = {\n${Object.entries(MEHR).map(([k, v]) => `${k}: ${liste(v)},\n`).join('')}};
export const PLUS = {\n${Object.entries(PLUS).map(([k, v]) => `${k}: ${liste(v)},\n`).join('')}};
export const ZU_NEU = ${liste(ZU)};
export const BEGRIFFE = ${liste(BEGRIFFE)};
export const QUELLEN_NEU = {\n${Object.entries(QUELLEN).map(([k, v]) => `${k}: ${j(v)},\n`).join('')}};
`);
console.log({ themen: Object.values(FACH).flat().length, karten: ZU.length });
