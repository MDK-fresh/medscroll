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
test('60 Tage Simulation: nie leer, gesperrte Fragen nie gezeigt, alle Stufen erreichbar', () => {
  for (const p of [.45, .75, 1]) { const s = E.newState(), rnd = rng(7); let max = 0, prev = [];
    for (let day = 0; day < 60; day++) for (let i = 0; i < 60; i++) {
      const before = structuredClone(s.missed), c = E.nextCard(s, day, rnd); assert.ok(c);
      if (c.kind === 'f') continue;
      const m = before[c.id]; if (m) assert.ok(day > m.day && !m.need.length);
      E.answer(s, c, rnd() < p, day); max = Math.max(max, c.level);
    }
    assert.equal(max, 5); assert.equal(s.day.streak, 60);
    if (p === 1) assert.equal(Object.keys(s.q).length, E.QUESTIONS.length); }
});
test('Fach abgewählt', () => { const s = E.newState(); s.off = ['innere', 'neuro', 'pharma', 'anatomie']; for (let i = 0; i < 80; i++) { const c = E.nextCard(s, 1); assert.equal(c.subject, 'biochemie'); if (c.kind === 'q') E.answer(s, c, i % 3 > 0, 1); } });
test('eindeutige IDs, robustes Laden', () => { assert.equal(E.QBYID.size, E.QUESTIONS.length); assert.equal(new Set(E.FACTS.map(f => f.id)).size, E.FACTS.length); assert.equal(E.load('kaputt').v, 1); assert.equal(E.load(null).v, 1); });
test('umformulierte Fragen behalten ihren Lernstand, Unbekanntes blockiert nichts', () => {
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  for (const [t, a, b] of E.RENAMED) {
    const alt = t + ':' + hash(a), neu = t + ':' + hash(b); assert.ok(E.QBYID.has(neu), b); assert.ok(!E.QBYID.has(alt));
    const s = E.load(JSON.stringify({ ...E.newState(), xp: 70, q: { [alt]: { box: 2, due: 9 } }, missed: { [alt]: { day: 3, need: [alt, 'weg:1'] }, 'weg:1': { day: 1, need: [] } }, saved: [alt], recent: [alt] }));
    assert.deepEqual([s.q[neu], s.missed, s.saved, s.recent, s.xp], [{ box: 2, due: 9 }, { [neu]: { day: 3, need: [neu] } }, [neu], [neu], 70]); }
});
