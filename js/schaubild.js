// Zeichnet Bilder und Schaubilder. Kurven sind Schemata ohne Messwerte.
import { BILD, CREDIT, ZU, FOTO_ZU } from './bilder.js';

export function el(tag, cls, ...kids) {
  const e = document.createElement(tag); if (cls) e.className = cls;
  e.append(...kids.filter(k => k != null)); return e;
}
const passt = c => ([t, start]) => t === c.topic && (c.text || c.title).startsWith(start);
export const fotoOf = c => FOTO_ZU.find(passt(c)); // echtes Bild, geht im Feed vor
export const specOf = c => ZU.find(passt(c));

// Zeichnungen auf weißem Grund, Fotos und Röntgenbilder auf dunklem
const HELL = new Set(['ap', 'bio', 'mikro', 'eigen', 'eigenhand', 'leistea', 'leisteb', 'celiac', 'sgn', 'trend', 'ocb', 'spiro', 'hit', 'tca', 'eeg']);
function zoom(src, alt) {
  const d = el('dialog', 'lupe'), img = el('img'); img.src = src; img.alt = alt; d.setAttribute('aria-label', 'Bild vergrößert');
  d.append(img, el('button', 'zu', 'Schließen')); d.onclick = () => d.close(); d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal();
}
export function picture(name, frage) {
  const [text, key] = BILD[name], [who, url] = CREDIT[key], img = el('img', HELL.has(key) ? 'hell' : ''), b = el('button', 'lupeb', img);
  img.src = `img/${name}.webp`; img.alt = text; b.setAttribute('aria-label', 'Bild vergrößern'); b.onclick = () => zoom(img.src, text);
  const a = el('a', 'credit', `Bild: ${who}${key.startsWith('eigen') ? '' : ', bearbeitet'}`); a.href = url; a.target = '_blank'; a.rel = 'noopener';
  return el('figure', 'pic', b, el('figcaption', '', frage ? null : el('span', '', text), a));
}

const W = 300, H = 170, X = 34, Y = 140, path = f => { let d = ''; for (let i = 0; i <= 60; i++) { const x = i / 60, y = f(x); d += `${i ? 'L' : 'M'}${(X + x * (W - X - 12)).toFixed(1)} ${(Y - y * 118).toFixed(1)}`; } return d; };
const px = x => X + x * (W - X - 12), py = y => Y - y * 118;
const mm = (v, k) => x => v * x / (k + x) * (1 + .12); // Michaelis-Menten
const t = (x, y, s, a = 'start', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const line = (f, c) => `<path d="${path(f)}" class="${c}"/>`;
const guide = (x, y) => `<path class="g" d="M${X} ${py(y)}H${px(x)}V${Y}"/>`;
const hill = x => { const p = (x * 100) ** 2.7; return p; };
const KURVE = {
  aktiv: ['Energie', 'Reaktionsverlauf', 'Enzyme senken den Berg, nicht Start und Ziel.', () => { const b = h => x => .3 + h * Math.exp(-(((x - .45) / .13) ** 2)) - .2 / (1 + Math.exp(-(x - .62) * 22)); return line(b(.66), 'n') + line(b(.3), 'h') + t(px(.45), py(1.0), 'ohne Enzym', 'middle') + t(px(.45), py(.35), 'mit Enzym', 'middle', 'f'); }],
  km: ['Tempo (V)', 'Substrat', 'Km ist die Substratmenge bei halber Höchstgeschwindigkeit.', () => line(mm(.9, .16), 'h') + `<path class="g" d="M${X} ${py(.93)}H${W - 12}"/>` + guide(.13, .45) + t(X + 6, py(.93) - 5, 'Vmax') + t(px(.17), py(.41), '½ Vmax') + t(px(.13), Y + 14, 'Km', 'middle', 'f')],
  affin: ['Tempo (V)', 'Substrat', 'Je kleiner der Km, desto weiter links und steiler die Kurve.', () => line(mm(.88, .07), 'h') + line(mm(1.05, .38), 'n') + t(px(.25), py(.96), 'niedriger Km', 'start', 'f') + t(px(.5), py(.5), 'hoher Km')],
  komp: ['Tempo (V)', 'Substrat', 'Gleiche Höhe, aber mehr Substrat nötig: Km steigt, Vmax bleibt.', () => { const v = k => x => .92 * (x * 6) / (k + x * 6) * 1.05; return `<path class="g" d="M${X} ${py(.97)}H${W - 12}"/>` + t(W - 14, py(.97) - 4, 'Vmax', 'end') + line(v(.25), 'n') + line(v(1), 'h') + t(px(.06), py(1.02), 'ohne') + t(px(.4), py(.5), 'kompetitiv gehemmt', 'start', 'f'); }],
  nichtk: ['Tempo (V)', 'Substrat', 'Die Kurve bleibt niedriger: Vmax sinkt, Km bleibt.', () => { const v = m => x => m * (x * 6) / (.5 + x * 6); const m = .5 / 6; return line(v(1), 'n') + line(v(.52), 'h') + `<path class="g" d="M${px(m)} ${py(.5)}V${Y}"/>` + t(px(m), Y + 14, 'Km', 'middle') + t(px(.5), py(.94), 'ohne') + t(px(.38), py(.33), 'nichtkompetitiv gehemmt', 'start', 'f'); }],
  gluko: ['Bindung', 'Glukose', 'Hexokinase greift schon bei wenig Glukose zu, Glukokinase erst bei viel.', () => line(mm(.86, .05), 'n') + line(mm(1.2, .6), 'h') + t(px(.22), py(.97), 'Hexokinase') + t(px(.5), py(.42), 'Glukokinase', 'start', 'f')],
  o2: ['O₂-Sättigung', 'O₂-Partialdruck', 'Rechtsverschiebung: weniger O₂ bleibt gebunden, mehr geht ins Gewebe.', () => { const s = p => x => hill(x) / (hill(x) + p ** 2.7) * .98; return line(s(27), 'n') + line(s(40), 'h') + t(px(.05), py(.8), 'normal') + t(px(.47), py(.42), 'mit 2,3-BPG', 'start', 'f'); }],
  ceiling: ['Wirkung', 'Dosis', 'Ein Partialagonist erreicht auch bei hoher Dosis nicht die volle Wirkung.', () => { const s = m => x => m / (1 + Math.exp(-(x - .42) * 11)); return line(s(1), 'n') + line(s(.48), 'h') + t(px(.6), py(1.02), 'voller Agonist', 'end') + t(W - 12, py(.36), 'Partialagonist', 'end', 'f'); }],
  lb: ['1/V', '1/Substrat', 'y-Achse: 1/Vmax. x-Achse: −1/Km.', () => { const x0 = 70, y0 = 140, ox = 130; return `<path class="a" d="M${ox} 12V${y0}"/><path class="h" d="M${x0} ${y0}L280 26"/><circle class="d" cx="${ox}" cy="${y0 - (ox - x0) * 114 / 210}" r="5"/><circle class="e" cx="${x0}" cy="${y0}" r="4"/>` + t(ox - 9, 102, '1/Vmax', 'end', 'f') + t(x0, y0 + 15, '−1/Km', 'middle'); }],
};
function kurve(k) {
  const [y, x, cap, draw] = KURVE[k], box = el('div', 'kurve');
  const achse = k === 'lb' ? `<path class="a" d="M30 ${Y}H${W - 6}"/>` + t(136, 18, y) : `<path class="a" d="M${X} 10V${Y}H${W - 6}"/><text transform="translate(${X - 12} ${Y}) rotate(-90)">${y}</text>`;
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${cap}">${achse}${draw()}${t(W - 8, Y + 24, x + ' →', 'end')}</svg>`;
  return [box, el('figcaption', '', cap + ' Schema.')];
}

function schaubild(s) {
  const hot = i => (Array.isArray(s.h) ? s.h.includes(i) : s.h === i) ? 'hot' : '', title = s.t && el('figcaption', 'ti', s.t);
  if (s.z) return [title, el('div', 'z' + (s.z.length > 3 ? ' vier' : ''), ...s.z.map(([a, b, h]) => el('div', h ? 'hot' : '', el('b', '', a), b && el('span', '', b))))];
  if (s.s) return [title, el('ol', 's', ...s.s.map((x, i) => el('li', hot(i), x)))];
  if (s.p) return [title, el('ul', 'p', ...s.p.map((x, i) => el('li', hot(i), x)))];
  if (s.l) return [title, el('ol', 'l', ...s.l.map(([a, b, h]) => el('li', h ? 'hot' : '', el('b', '', a), b && el('span', '', b))))];
  if (s.b) return [title, el('div', 'b', ...s.b.map(([n, v, l, h]) => { const bar = el('i', h || s.b.length > 1 && s.b[0][0] === n ? 'hot' : ''); bar.style.width = v + '%'; return el('div', '', el('span', '', n, el('b', '', l)), el('span', 'spur', bar)); }))];
  if (s.c) return kurve(s.c);
}
export function visual(c, nurSchaubild) {
  const f = fotoOf(c)?.[2], s = specOf(c)?.[2]; if (f && !nurSchaubild) return picture(f);
  if (!s) return null;
  return typeof s === 'string' ? picture(s) : el('figure', 'pic dia', ...schaubild(s));
}
