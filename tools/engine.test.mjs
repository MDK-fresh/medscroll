import test from 'node:test'; import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
const rng = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
const T = 'antipsychotika', by = l => E.QUESTIONS.filter(q => q.topic === T && q.level === l);
test('Antipsychotika-Beispiel: falsch, leichter, dann Rückkehr', () => {
  const s = E.newState(); E.topicState(s, T).level = 4;
  const hard = by(4)[0];
  E.answer(s, hard, false, 100);
  assert.equal(E.topicState(s, T).level, 3);
  assert.equal(E.status(s, hard, 101), null, 'am nächsten Tag noch gesperrt');
  assert.ok(by(4).every(q => !E.status(s, q, 101)) && by(5).every(q => !E.status(s, q, 101)));
  const need = [...s.missed[hard.id].need]; assert.equal(need.length, 2);
  for (const id of need) { assert.equal(E.status(s, E.QBYID.get(id), 100), 'step'); E.answer(s, E.QBYID.get(id), true, 100); }
  assert.equal(E.status(s, hard, 100), null, 'nicht am selben Tag');
  assert.equal(E.status(s, hard, 101), 'rematch');
  const r = E.answer(s, hard, true, 101);
  assert.ok(r.rematch); assert.ok(E.topicState(s, T).level >= 4); assert.deepEqual(s.missed, {});
});
test('auch die leichtere Frage falsch: noch eine Stufe tiefer, keine Sackgasse', () => {
  const s = E.newState(); E.topicState(s, T).level = 4; const h = by(4)[0];
  E.answer(s, h, false, 1); const e = E.QBYID.get(s.missed[h.id].need[0]); E.answer(s, e, false, 1);
  assert.equal(E.topicState(s, T).level, 2);
  let d = 2; for (; s.missed[h.id] && d < 60; d++) for (const q of E.QUESTIONS.filter(q => q.topic === T)) if (E.status(s, q, d)) E.answer(s, q, true, d);
  assert.ok(!s.missed[h.id], 'kommt irgendwann zurück'); });
test('60 Tage Simulation: gesperrte Fragen nie gezeigt, alle Stufen erreichbar', () => {
  for (const p of [.45, .75, 1]) { const s = E.newState(), rnd = rng(7); let max = 0; const right = new Map();
    for (let day = 0; day < 60; day++) for (let i = 0; i < 60; i++) {
      const before = structuredClone(s.missed), c = E.nextCard(s, day, rnd); if (c.kind === 'end') break;
      if (c.kind === 'f') continue;
      assert.ok(!(day - right.get(c.id) < 28), 'richtig Beantwortetes ruht 4 Wochen');
      const m = before[c.id]; if (m) assert.ok(day > m.day && !m.need.length);
      const ok = rnd() < p; E.answer(s, c, ok, day); ok ? right.set(c.id, day) : right.delete(c.id); max = Math.max(max, c.level);
    }
    assert.equal(max, 5); assert.ok(Object.keys(s.q).length > E.QUESTIONS.length * (p === 1 ? .999 : .9)); }
});
test('Fach abgewählt', () => { const s = E.newState(); s.off = ['innere', 'neuro', 'pharma', 'anatomie']; for (let i = 0; i < 80; i++) { const c = E.nextCard(s, 1); if (c.kind === 'end') { assert.ok(i > 20); break; } assert.equal(c.subject, 'biochemie'); if (c.kind === 'q') E.answer(s, c, i % 3 > 0, 1); } });
test('eindeutige IDs, robustes Laden', () => { assert.equal(E.QBYID.size, E.QUESTIONS.length); assert.equal(new Set(E.FACTS.map(f => f.id)).size, E.FACTS.length); assert.equal(E.load('kaputt').v, 1); assert.equal(E.load(null).v, 1); });
test('umformulierte Fragen behalten ihren Lernstand, Unbekanntes blockiert nichts', () => {
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  for (const [t, a, b] of E.RENAMED) {
    const alt = t + ':' + hash(a), neu = t + ':' + hash(b); assert.ok(E.QBYID.has(neu), b); assert.ok(!E.QBYID.has(alt));
    const s = E.load(JSON.stringify({ ...E.newState(), xp: 70, q: { [alt]: { box: 2, due: 9 } }, missed: { [alt]: { day: 3, need: [alt, 'weg:1'] }, 'weg:1': { day: 1, need: [] } }, saved: [alt], recent: [alt] }));
    assert.deepEqual([s.q[neu], s.missed, s.saved, s.recent, s.xp], [{ box: 2, due: 9 }, { [neu]: { day: 3, need: [neu] } }, [neu], [neu], 70]); }
});
test('Ungesehenes zuerst, dann Schluss, auf Wunsch weiter mit dem Ältesten', () => {
  const s = E.newState(), rnd = rng(3), seen = new Set(); let c;
  while ((c = E.nextCard(s, 5, rnd)).kind !== 'end') { assert.ok(!seen.has(c.id)); seen.add(c.id); if (c.kind === 'q') E.answer(s, c, true, 5); }
  assert.equal(seen.size, E.QUESTIONS.length + E.FACTS.length);
  assert.equal(E.nextCard(s, 6, rnd).kind, 'end'); assert.notEqual(E.nextCard(s, 6, rnd, true).kind, 'end'); assert.equal(E.nextQuestion(s, 33, rnd).why, 'review');
});
test('alter Lernstand: gestern Richtiges ruht, XP und Verpasstes bleiben', () => {
  const [a, b, c] = by(2), h = by(3)[0], s = E.load(JSON.stringify({ ...E.newState(), rest: undefined, xp: 9, q: { [a.id]: { box: 1, due: 101 }, [b.id]: { box: 3, due: 107 }, [h.id]: { box: 0, due: 101 } }, missed: { [h.id]: { day: 100, need: [a.id] } }, day: { last: 100, streak: 2, count: 3 } }));
  assert.deepEqual([s.q[a.id].due, s.q[b.id].due, s.xp, s.missed[h.id]], [128, 212, 9, { day: 100, need: [] }]);
  assert.equal(E.status(s, a, 101), null); assert.equal(E.status(s, h, 101), 'rematch');
  assert.deepEqual(E.load(JSON.stringify(s)), s, 'nur einmal umrechnen');
});
