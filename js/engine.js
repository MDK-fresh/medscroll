// Lernlogik ohne DOM: Stufen pro Thema, Fehlertreppe, Wiederholung
import * as d1 from './data1.js';
import * as d2 from './data2.js';

export const SUBJECTS = [
  ['innere', 'Innere', d1.INNERE], ['neuro', 'Neurologie', d1.NEURO], ['pharma', 'Pharmakologie', d2.PHARMA],
  ['anatomie', 'Anatomie', d2.ANATOMIE], ['biochemie', 'Biochemie', d2.BIOCHEMIE],
].map(([id, name, topics]) => ({ id, name, topics }));
export const LEVELS = ['', 'Basics', 'Physikum', 'M2', 'M3', 'Facharzt'];

const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
export const TOPICS = [], QUESTIONS = [], FACTS = [];
for (const s of SUBJECTS) for (const [id, name, qs, fs] of s.topics) {
  TOPICS.push({ id, name, subject: s.id });
  for (const [level, text, options, why, src, usa, pic] of qs)
    QUESTIONS.push({ kind: 'q', id: id + ':' + hash(text), topic: id, subject: s.id, level, text, options, why, src, usa, pic });
  for (const [title, body, src, usa] of fs)
    FACTS.push({ kind: 'f', id: 'f:' + hash(title), topic: id, subject: s.id, title, body, src, usa });
}
// Umformulierte Fragen: [Thema, alter Text, neuer Text]. So bleibt der Lernstand auf dem Handy erhalten.
export const RENAMED = [
  ['hand', 'Woher kommt der „Musikantenknochen“-Schmerz? Welcher Nerv liegt am Epicondylus medialis?', 'Welcher Nerv liegt direkt am Epicondylus medialis?'],
  ['antikoagulanzien', 'Welches Vitamin blockieren Phenprocoumon und Warfarin?', 'Gegen welches Vitamin wirkt Warfarin?'],
  ['glykolyse', 'Welches Molekül aktiviert die Phosphofruktokinase-1 stark?', 'Welches Molekül aktiviert die Phosphofruktokinase-1?'],
];
const MOVED = new Map(RENAMED.map(([t, a, b]) => [t + ':' + hash(a), t + ':' + hash(b)]));
export const QBYID = new Map(QUESTIONS.map(q => [q.id, q]));
const BYTOPIC = new Map(TOPICS.map(t => [t.id, QUESTIONS.filter(q => q.topic === t.id)]));

const START = 2;                       // Einstieg auf Physikum-Niveau
const GAPS = [1, 3, 7, 16, 35, 70];    // Tage bis zur nächsten Wiederholung
export const newState = () => ({ v: 1, topics: {}, q: {}, missed: {}, facts: {}, off: [], saved: [], recent: [], n: 0, right: 0, answered: 0, xp: 0, combo: 0, best: 0, day: { last: -1, streak: 0, count: 0 } });
export const today = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
export const topicState = (s, id) => s.topics[id] ||= { level: START, streak: 0 };
const missedIn = (s, topic) => Object.keys(s.missed).filter(id => QBYID.get(id)?.topic === topic);

// Warum darf diese Frage jetzt kommen? null = gesperrt
export function status(s, q, day) {
  const m = s.missed[q.id], missed = missedIn(s, q.topic);
  if (m) return !m.need.length && day > m.day && !missed.some(id => QBYID.get(id).level < q.level) ? 'rematch' : null;
  if (missed.some(id => s.missed[id].need.includes(q.id))) return 'step';
  const cap = Math.min(6, ...missed.map(id => QBYID.get(id).level));
  if (q.level >= cap || q.level > topicState(s, q.topic).level) return null;
  const r = s.q[q.id];
  if (!r) return 'new';
  return r.due <= day ? 'review' : null;
}

function weighted(list, rnd) {
  let x = rnd() * list.reduce((a, [, w]) => a + w, 0);
  for (const [v, w] of list) if ((x -= w) <= 0) return v;
  return list.at(-1)[0];
}

export function nextQuestion(s, day, rnd = Math.random) {
  const recent = s.recent.map(id => QBYID.get(id)).filter(Boolean);
  const lastSubject = recent.at(-1)?.subject;
  const W = { rematch: 14, step: 9, review: 4 };
  const pool = QUESTIONS.filter(q => !s.off.includes(q.subject)).map(q => [q, status(s, q, day)]);
  for (const gap of [4, 1]) {
    const near = new Set(recent.slice(-gap).map(q => q.topic));
    const list = pool.filter(([q, st]) => st && !near.has(q.topic) && !s.recent.slice(-12).includes(q.id))
      .map(([q, st]) => [{ q, why: st }, (W[st] ?? (q.level === topicState(s, q.topic).level ? 5 : 2)) * (q.subject === lastSubject ? .3 : 1)]);
    if (list.length) return weighted(list, rnd);
  }
  // Alles für heute erledigt: Bekanntes zur freien Wiederholung, Verpasstes bleibt gesperrt
  const known = pool.filter(([q]) => s.q[q.id] && !s.missed[q.id]);
  const fresh = known.filter(([q]) => !s.recent.slice(-Math.min(20, known.length >> 1)).includes(q.id));
  const list = (fresh.length ? fresh : known).map(([q]) => [{ q, why: 'extra' }, 1]);
  return list.length ? weighted(list, rnd) : null;
}

export function nextFact(s, rnd = Math.random) {
  const list = FACTS.filter(f => !s.off.includes(f.subject));
  if (!list.length) return null;
  const min = Math.min(...list.map(f => s.facts[f.id] || 0));
  return weighted(list.filter(f => (s.facts[f.id] || 0) === min).map(f => [f, 1]), rnd);
}

export function nextCard(s, day, rnd = Math.random) {
  s.n++;
  if (s.n % 6 === 4) { const f = nextFact(s, rnd); if (f) { s.facts[f.id] = (s.facts[f.id] || 0) + 1; return f; } }
  const pick = nextQuestion(s, day, rnd);
  if (!pick) return nextFact(s, rnd);
  s.recent.push(pick.q.id); s.recent = s.recent.slice(-40);
  return { ...pick.q, why2: pick.why };
}

export function answer(s, q, correct, day) {
  const t = topicState(s, q.topic), out = { correct, rematch: false, levelUp: 0, xp: 0 };
  s.answered++;
  if (s.day.last !== day) { s.day = { last: day, streak: s.day.last === day - 1 ? s.day.streak + 1 : 1, count: 0 }; }
  s.day.count++;
  const r = s.q[q.id] ||= { box: 0, due: day };
  if (correct) {
    s.right++; s.combo++; s.best = Math.max(s.best, s.combo);
    if (r.due <= day) { r.due = day + GAPS[Math.min(r.box, GAPS.length - 1)]; r.box++; }
    if (s.missed[q.id]) { delete s.missed[q.id]; out.rematch = true; }
    const open = missedIn(s, q.topic);
    for (const id of open) s.missed[id].need = s.missed[id].need.filter(x => x !== q.id);
    if (out.rematch && !open.length) { t.level = Math.max(t.level, q.level); t.streak = 0; }
    if (!open.length && q.level >= t.level) {
      t.streak++;
      const all = BYTOPIC.get(q.topic).filter(x => x.level === t.level).every(x => s.q[x.id]?.box);
      if (t.level < 5 && (t.streak >= 2 || all)) { t.level++; t.streak = 0; out.levelUp = t.level; }
    }
    out.xp = q.level * 10 + (out.rematch ? 20 : 0) + Math.min(s.combo - 1, 10);
    s.xp += out.xp;
  } else {
    s.combo = 0; r.box = 0; r.due = day + 1; t.streak = 0;
    t.level = Math.max(1, Math.min(t.level, q.level - 1));
    // Erst müssen bis zu zwei Fragen der Stufe darunter sitzen
    const need = BYTOPIC.get(q.topic).filter(x => x.level === q.level - 1 && !s.missed[x.id]).slice(0, 2).map(x => x.id);
    s.missed[q.id] = { day, need };
  }
  return out;
}

// Nach einem Update: Einträge zu gelöschten oder umformulierten Fragen entfernen
export function load(raw) {
  let s; try { s = JSON.parse(raw); } catch { s = null; }
  if (!s || s.v !== 1) return newState();
  s = { ...newState(), ...s };
  const to = id => MOVED.get(id) ?? id, keys = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [to(k), v]));
  s.q = keys(s.q); s.missed = keys(s.missed); s.recent = s.recent.map(to); s.saved = s.saved.map(to);
  for (const m of Object.values(s.missed)) m.need = m.need.map(to);
  for (const id of Object.keys(s.missed)) {
    if (!QBYID.has(id)) delete s.missed[id];
    else s.missed[id].need = s.missed[id].need.filter(x => QBYID.has(x));
  }
  return s;
}
