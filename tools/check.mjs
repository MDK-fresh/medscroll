import { existsSync, readdirSync } from 'node:fs';
import {SOURCES as S} from '../js/sources.js'; import * as E from '../js/engine.js';
let q=0,f=0,us=0,used=new Set,bad=[],ids=new Set,lt=0;
for(const {topics} of E.SUBJECTS) for(const [id,,Q,F] of topics){ if(ids.has(id))bad.push('dup '+id); ids.add(id);
 for(let l=1;l<=5;l++) if(!Q.some(x=>x[0]===l)) bad.push(id+' keine Stufe '+l);
 for(const c of Q){q++; const [,qq,o,e,s,u]=c; if(!S[s])bad.push(qq); used.add(s); if(u){us++;const k=u[1]; if(!S[k])bad.push('US '+qq); used.add(k)} if(o.length<2||o.length>4||new Set(o).size!==o.length||!e)bad.push('opt '+qq); if(o[0].length>1.3*Math.max(...o.slice(1).map(x=>x.length)))lt++;}
 for(const c of F){f++; if(!S[c[2]])bad.push(c[0]); used.add(c[2]); if(c[3]){us++; if(!S[c[3][1]])bad.push(c[0]); used.add(c[3][1])}}
}
// Bilder: jeder Eintrag trifft genau eine Karte, jede Datei existiert und hat einen Nachweis
const P = await import('../js/bilder.js'), cards = [...E.QUESTIONS, ...E.FACTS], seen = new Set, gebraucht = new Set(E.QUESTIONS.map(x => x.pic).filter(Boolean));
for (const [t, start, spec] of P.ZU) { const m = cards.filter(c => c.topic === t && (c.text || c.title).startsWith(start)); if (m.length !== 1 || seen.has(m[0]?.id)) bad.push(`Bild ${t}: ${start} (${m.length})`); else seen.add(m[0].id); if (typeof spec === 'string') gebraucht.add(spec); }
const foto = new Set;
for (const [t, start, n] of P.FOTO_ZU) { const m = cards.filter(c => c.topic === t && (c.text || c.title).startsWith(start)); if (m.length !== 1 || foto.has(m[0]?.id)) bad.push(`Foto ${t}: ${start} (${m.length})`); else foto.add(m[0].id); gebraucht.add(n); }
const echt = cards.filter(c => c.pic || foto.has(c.id) || P.ZU.some(z => typeof z[2] === 'string' && z[0] === c.topic && (c.text || c.title).startsWith(z[1]))).length;
for (const n of gebraucht) if (!P.BILD[n] || !P.CREDIT[P.BILD[n][1]] || !existsSync(new URL(`../img/${n}.webp`, import.meta.url))) bad.push('Bild fehlt ' + n);
for (const n of Object.keys(P.BILD)) if (!gebraucht.has(n)) bad.push('Bild unbenutzt ' + n);
for (const f of readdirSync(new URL('../img', import.meta.url))) if (!gebraucht.has(f.replace('.webp', ''))) bad.push('Datei unbenutzt ' + f);
// Ausführliche Erklärungen: jeder Eintrag trifft genau eine Karte
const M = await import('../js/mehr.js'), lang = new Set, worte = [];
for (const [t, L] of Object.entries(M.MEHR)) for (const [start, text, src = []] of L) { const m = cards.filter(c => c.topic === t && (c.text || c.title).startsWith(start)); if (m.length !== 1 || lang.has(m[0]?.id)) bad.push(`Mehr ${t}: ${start} (${m.length})`); else lang.add(m[0].id); for (const k of src) { if (!S[k]) bad.push('Mehr Quelle ' + k); used.add(k); } worte.push(text.split(/\s+/).length); if (/[—–] /.test(text)) bad.push('Strich ' + start); if (text.split('\n\n').some(x => (x.match(/::/g) || []).length > 1 || (x.includes('::') && !/^[^\n]{2,40}?:: /.test(x)))) bad.push('Überschrift ' + start); }
// Fachwörter der Bibliothek: Quelle vorhanden, Karte bekommt höchstens fünf
for (const [, name, , k] of (await import('../js/neu.js')).BEGRIFFE) { if (!S[k]) bad.push('Begriff ' + name); used.add(k); }
for (const c of cards) if (M.begriffe(c).length > 5) bad.push('Begriffe ' + c.id);
console.log({ lang: lang.size, langOhne: cards.length - lang.size, worteMin: Math.min(...worte), worteMax: Math.max(...worte), themenOffen: E.TOPICS.filter(t => cards.some(c => c.topic === t.id && !lang.has(c.id))).map(t => t.id).join(' ') });
console.log({ echteBilder: echt, mitBild: P.ZU.filter(x => typeof x[2] === 'string').length, schaubild: P.ZU.filter(x => typeof x[2] !== 'string').length, bildfragen: E.QUESTIONS.filter(x => x.pic).length, ohne: cards.filter(c => !seen.has(c.id) && !foto.has(c.id)).map(c => c.text || c.title) });
console.log({q,f,us,topics:ids.size,bad,unused:Object.keys(S).filter(k=>!used.has(k)),correctMuchLonger:lt});
