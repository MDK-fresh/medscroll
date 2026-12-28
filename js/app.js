import { SOURCES } from './sources.js';
import * as E from './engine.js';
import { el, fotoOf, picture, visual } from './schaubild.js';
import { mehr, begriffe } from './mehr.js';

const KEY = 'medscroll', $ = id => document.getElementById(id), feed = $('feed'), sheet = $('sheet'), lib = $('lib');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
let S = E.load(read());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = a => a[Math.random() * a.length | 0];

// Trennstellen für Wörter, die nicht in eine Zeile passen
const silben = t => t.replace('geschwindigkeitsbestimmend', 'geschwindigkeits\u00ADbestimmend').replace('Medikamentenübergebrauch', 'Medikamenten\u00ADübergebrauch').replace('Ketoglutaratdehydrogenase', 'Ketoglutarat\u00ADdehydrogenase');
const TOPIC = new Map(E.TOPICS.map(t => [t.id, t.name]));
const GOOD = ['Sauber.', 'Sitzt.', 'Genau.', 'Stark.', 'Läuft bei dir.', 'Visite bestanden.', 'Oberarzt nickt.', 'Lehrbuchreif.'];
const BAD = ['Knapp daneben.', 'Passiert.', 'Jetzt merkst du es dir.', 'Fast.', 'Kein Drama.'];
const COMBO = { 3: '3 in Folge', 5: '5 in Folge. Heiß gelaufen!', 10: '10 in Folge. Chefarztniveau!', 20: '20 in Folge. Unheimlich.', 50: '50 in Folge. Geh mal raus.' };

let toastT;
function toast(text) { const t = $('toast'); t.textContent = text; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2300); }
function stats() {
  const d = E.today(), alive = S.day.last >= d - 1 ? S.day.streak : 0;
  $('me').replaceChildren(el('span', '', el('b', '', String(alive)), alive === 1 ? ' Tag' : ' Tage'), el('span', '', el('b', '', String(S.xp)), ' XP'));
}
function burst(x, y, color) {
  if (calm) return;
  for (let i = 0; i < 16; i++) {
    const p = el('i', 'spark'), a = Math.random() * 6.28, r = 50 + Math.random() * 90;
    p.style.cssText = `left:${x - 4}px;top:${y - 4}px;background:${i % 3 ? color : '#fff'}`;
    document.body.append(p);
    p.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(.2)`, opacity: 0 }], { duration: 600 + Math.random() * 250, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => p.remove();
  }
}

function link(key, cls) {
  const s = SOURCES[key], a = el('a', cls, s.k, s.x && el('b', 'old', s.x));
  a.href = s.u; a.target = '_blank'; a.rel = 'noopener'; a.title = s.t; return a;
}
const same = c => c.usa?.[0] === '=';
const usa = c => c.usa && el('p', 'usa', el('b', '', 'USA'), same(c) ? 'gleich' : c.usa[0]);
const sources = c => el('p', 'src', link(c.src), c.usa && link(c.usa[1], 'us'));

function saveBtn(c) {
  const b = el('button', 'save'); b.setAttribute('aria-label', 'Karte merken');
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" stroke-linejoin="round"/></svg>';
  const sync = () => b.setAttribute('aria-pressed', S.saved.includes(c.id)); sync();
  b.sync = sync; b.onclick = () => { S.saved = S.saved.includes(c.id) ? S.saved.filter(x => x !== c.id) : [c.id, ...S.saved]; save(); sync(); toast(S.saved.includes(c.id) ? 'In deiner Bibliothek' : 'Entfernt'); };
  return b;
}
const TAG = { rematch: 'Rematch', review: 'Wiederholung', extra: 'Extra-Runde' };
const meta = (c, right, tag) => el('div', 'meta', el('span', 't', TOPIC.get(c.topic)), el('span', '', right), tag && el('span', 're', tag), saveBtn(c));

export function questionCard(c) {
  const card = el('section', 'card q'), opts = el('div', 'opts'), hint = el('p', 'hint', 'Doppeltippen zum Antworten');
  card.dataset.s = c.subject;
  const ask = c.pic && picture(c.pic, true), show = visual(c); // vorab gebaut, damit das Bild beim Antworten schon geladen ist
  if (show) card.classList.add('mitbild');
  if (ask && c.options.length === 4) card.classList.add('zwei');
  const order = c.options.map((text, i) => ({ text, ok: !i }));
  for (let i = order.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }
  let armed = null, done = false;
  const buttons = order.map(o => {
    const b = el('button', 'opt', o.text); b.ok = o.ok;
    b.onclick = ev => {
      if (done) return;
      if (ev.detail === 0 || armed === b) return solve(b, ev);
      armed?.classList.remove('armed'); armed = b; b.classList.add('armed'); hint.textContent = 'Noch mal tippen';
    };
    return b;
  });
  function solve(b, ev) {
    done = true; armed?.classList.remove('armed'); card.classList.add('done');
    for (const x of buttons) { if (x.ok) x.classList.add('ok'); x.setAttribute('aria-disabled', 'true'); }
    if (!b.ok) b.classList.add('no');
    const r = E.answer(S, c, b.ok, E.today()); save(); stats();
    if (b.ok) {
      const box = b.getBoundingClientRect();
      burst(ev.clientX || box.x + box.width / 2, ev.clientY || box.y + box.height / 2, getComputedStyle(card).getPropertyValue('--c'));
    }
    fill();
    if (r.levelUp) toast(`${TOPIC.get(c.topic)}: jetzt ${E.LEVELS[r.levelUp]}`);
    else if (r.rematch) toast('Rematch gewonnen');
    else if (b.ok && COMBO[S.combo]) toast(COMBO[S.combo]);
    else if (S.day.count % 25 === 0) toast(`${S.day.count} Fragen heute`);
    const lead = b.ok ? el('b', 'ok', `${pick(GOOD)} +${r.xp} XP `) : el('b', 'no', pick(BAD) + ' ');
    const why = el('div', 'why', el('p', '', lead, c.why), usa(c), sources(c)); if (show) { ask?.remove(); hint.before(show); } why.setAttribute('aria-live', 'polite');
    hint.replaceWith(why);
    if (show?.matches('.dia') && card.lastChild.getBoundingClientRect().bottom > card.getBoundingClientRect().bottom - 12) show.remove(); // sehr kleine Displays: Text geht vor
  }
  opts.append(...buttons);
  card.append(meta(c, E.LEVELS[c.level], TAG[c.why2]), el('h2', '', silben(c.text)), ...[ask].filter(Boolean), opts, hint);
  return card;
}
export function factCard(c) {
  const card = el('section', 'card fact'); card.dataset.s = c.subject;
  card.append(meta(c, 'Fakt'), el('h2', '', c.title), el('p', 'body', c.body), ...[visual(c), usa(c), sources(c)].filter(Boolean));
  return card;
}
function introCard() {
  const card = el('section', 'card'), standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const li = (a, b) => el('li', '', el('b', '', a), ' ' + b);
  const list = standalone || !/iPhone|iPad/.test(navigator.userAgent)
    ? [li('Wischen:', 'nächste Karte.'), li('Doppeltippen:', 'antworten.'), li('Falsch?', 'Dann wird das Thema leichter. Die Frage kommt zurück, wenn die Grundlagen sitzen.')]
    : [li('1.', 'Unten auf Teilen tippen.'), li('2.', '„Zum Home-Bildschirm“ wählen.'), li('3.', 'medscroll einmal mit Internet vom Home-Bildschirm öffnen. Danach geht es offline.')];
  const install = list.length && list[0].textContent.startsWith('1.');
  card.append(el('h2', '', install ? 'Hol dir medscroll auf den Home-Bildschirm.' : 'Scrollen, aber mit Lerneffekt.'), el('ul', 'steps', ...list),
    el('p', 'hint', install ? 'Oder einfach hier hochwischen' : 'Hochwischen zum Start'));
  return card;
}

let extraDay = -1; // Tag, an dem bewusst mit Bekanntem weitergescrollt wird
function endCard() {
  const card = el('section', 'card ende'), b = el('button', 'opt', 'Trotzdem weiterscrollen');
  b.onclick = () => { extraDay = E.today(); fill(); };
  card.append(el('h2', '', 'Für heute hast du alles durch.'), el('p', 'body', 'Was du richtig hattest, ruht jetzt ein paar Wochen. Verpasste Fragen kommen ab morgen wieder.'), b,
    el('p', 'hint', 'Dann kommen schwerere Fragen und bekannte, die ältesten zuerst'));
  return card;
}
function add() {
  const c = E.nextCard(S, E.today(), Math.random, extraDay === E.today());
  feed.append(c.kind === 'q' ? questionCard(c) : c.kind === 'f' ? factCard(c) : endCard()); save();
}
function fill() {
  const last = feed.lastElementChild;
  if (last?.matches('.ende')) { if (E.nextQuestion(S, E.today(), Math.random, extraDay === E.today())) { add(); last.remove(); } else return; }
  const h = feed.clientHeight || 1, at = Math.round(feed.scrollTop / h);
  while (feed.children.length < at + 3) { const n = feed.children.length; add(); if (feed.children.length === n || feed.lastElementChild.matches('.ende')) break; }
}
let idle;
feed.addEventListener('scroll', () => {
  fill(); clearTimeout(idle);
  idle = setTimeout(() => { // alte Karten entfernen, damit der Feed schnell bleibt
    const h = feed.clientHeight, at = Math.round(feed.scrollTop / h);
    if (at > 40 && Math.abs(feed.scrollTop - at * h) < 2) { for (let i = 0; i < at - 15; i++) feed.firstChild.remove(); feed.scrollTo({ top: 15 * h, behavior: 'instant' }); }
  }, 400);
}, { passive: true });

function openSheet() {
  const box = el('div', '', el('div', 'bar', el('span', 'logo', 'Dein Stand'), el('button', 'x', 'Fertig')));
  const num = (n, t) => el('div', '', el('b', '', String(n)), el('span', '', t));
  box.append(el('div', 'nums', num(S.answered, 'Fragen'), num((S.answered ? Math.round(100 * S.right / S.answered) : 0) + ' %', 'richtig'), num(S.best, 'beste Serie')));
  for (const s of E.SUBJECTS) {
    const g = el('div', S.off.includes(s.id) ? 'off' : ''); g.dataset.s = s.id;
    const b = el('button', 'sub', s.name, el('span', 'sw')); b.setAttribute('role', 'switch');
    const sync = () => { const off = S.off.includes(s.id); g.className = off ? 'off' : ''; b.setAttribute('aria-checked', !off); }; sync();
    b.onclick = () => {
      if (S.off.includes(s.id)) S.off = S.off.filter(x => x !== s.id);
      else if (S.off.length < E.SUBJECTS.length - 1) S.off.push(s.id); else return toast('Ein Fach muss an bleiben');
      save(); sync(); dirty = true;
    };
    g.append(b);
    for (const t of E.TOPICS.filter(t => t.subject === s.id)) {
      const seen = E.QUESTIONS.some(q => q.topic === t.id && S.q[q.id]), l = E.topicState(S, t.id).level, p = el('span', 'pips');
      for (let i = 1; i <= 5; i++) p.append(el('i', seen && i <= l ? 'on' : ''));
      g.append(el('div', 'row', el('span', '', t.name), el('span', '', p, seen ? E.LEVELS[l] : 'neu')));
    }
    box.append(g);
  }
  const reset = el('button', 'danger', 'Fortschritt löschen'); let sure = false;
  reset.onclick = () => { if (!sure) { sure = true; reset.textContent = 'Wirklich alles löschen? Noch mal tippen'; return; } S = E.newState(); save(); location.reload(); };
  box.append(el('h3', '', 'Info'), el('p', 'small', `${E.QUESTIONS.length} Fragen, ${E.FACTS.length} Fakten. Die deutsche Leitlinie bestimmt die richtige Antwort, die blaue Zeile zeigt die USA. Nur zum Lernen, nicht für Behandlungsentscheidungen.`), reset);
  sheet.replaceChildren(box); box.querySelector('.x').onclick = () => sheet.close(); sheet.showModal(); sheet.scrollTop = 0;
}
// Bibliothek: alle gemerkten Karten, beim Antippen die ausführliche Erklärung
const CARD = new Map([...E.QUESTIONS, ...E.FACTS].map(c => [c.id, c]));
let fach = '';
function openLib() { libList(); lib.showModal(); lib.scrollTop = 0; }
function libBar(left, right) { const b = el('div', 'bar', left, el('button', '', right)); b.lastChild.onclick = () => lib.close(); return b; }
function libList() {
  const all = S.saved.map(id => CARD.get(id)).filter(Boolean), da = E.SUBJECTS.filter(s => all.some(c => c.subject === s.id));
  if (!da.some(s => s.id === fach)) fach = '';
  const box = el('div', '', libBar(el('span', 'logo', 'Bibliothek'), 'Fertig'));
  if (!all.length) box.append(el('p', 'leer', 'Noch leer. Tippe im Feed auf das Lesezeichen einer Karte. Hier findest du sie wieder, mit ausführlicher Erklärung.'));
  if (da.length > 1) {
    const chip = (id, name) => { const b = el('button', 'chip', name); if (id) b.dataset.s = id; b.setAttribute('aria-pressed', fach === id); b.onclick = () => { fach = id; libList(); }; return b; };
    box.append(el('div', 'chips', chip('', `Alle ${all.length}`), ...da.map(s => chip(s.id, s.name))));
  }
  for (const c of all.filter(c => !fach || c.subject === fach)) {
    const b = el('button', 'eintrag', el('span', 't', TOPIC.get(c.topic)), el('b', '', c.text || c.title), c.kind === 'q' ? el('span', 'a', c.options[0]) : '');
    b.dataset.s = c.subject; b.onclick = () => { const y = lib.scrollTop; libCard(c, y); }; box.append(b);
  }
  lib.replaceChildren(box);
}
function glossar(c) {
  const quelle = k => { const a = link(k); a.replaceChildren('Quelle'); return a; }, l = begriffe(c);
  return l.length ? [el('section', 'begriffe', el('h3', '', 'Begriffe'), ...l.map(([n, t, k]) => el('p', '', el('b', '', n), ' ', t, '\u00a0', quelle(k))))] : [];
}
// „Name:: Text“ wird zu kleiner Überschrift und Text
function absatz(t) { const [, n, x] = /^([^\n]{2,40}?):: ([^]*)$/.exec(t) || []; return n ? el('p', '', el('b', 'teil', n), x) : el('p', '', t); }
function libCard(c, y) {
  const back = el('button', 'zur', '‹ Bibliothek'), m = mehr(c), box = el('article', 'lang'); box.dataset.s = c.subject;
  back.onclick = () => { libList(); lib.scrollTop = y; };
  box.append(libBar(back, 'Fertig'), meta(c, c.kind === 'q' ? E.LEVELS[c.level] : 'Fakt'), el('h2', '', silben(c.text || c.title)));
  if (c.kind === 'q') box.append(el('p', 'antwort', c.options[0]));
  const show = visual(c) || (c.pic && picture(c.pic)), dazu = fotoOf(c) && visual(c, true); // Bibliothek zeigt Bild und Schaubild
  box.append(el('p', 'kurz', c.kind === 'q' ? c.why : c.body), ...[show, dazu].filter(Boolean), ...(m?.text || []).map(absatz), ...glossar(c), ...[usa(c), sources(c)].filter(Boolean));
  if (m?.src.length) box.querySelector('.src').append(...m.src.map(k => link(k)));
  lib.replaceChildren(box); lib.scrollTop = 0;
}
$('merk').onclick = openLib;
lib.addEventListener('close', () => { for (const b of feed.querySelectorAll('.save')) b.sync(); });
let dirty = false, check = () => {};
sheet.addEventListener('close', () => { if (dirty) { dirty = false; const at = Math.round(feed.scrollTop / feed.clientHeight); while (feed.children.length > at + 1) feed.lastChild.remove(); fill(); } });
$('me').onclick = openSheet;

stats(); if (!S.answered) feed.append(introCard()); fill();
document.addEventListener('visibilitychange', () => { if (!document.hidden) { stats(); fill(); check(); } });
navigator.storage?.persist?.().catch(() => {});

// Neue Version: noch nichts gemacht = sofort laden, sonst antippen
const start = S.answered;
function neu() {
  if (S.answered === start && feed.scrollTop < 5 && !document.querySelector('dialog[open]')) return location.reload();
  const b = $('neu'); b.hidden = false; b.onclick = () => location.reload();
}
if ('serviceWorker' in navigator && !/[?&]nosw/.test(location.search)) {
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', neu, { once: true });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { check = () => r.update().catch(() => {}); check(); }).catch(() => {});
}
