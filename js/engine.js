// Lernlogik ohne DOM: Stufen pro Thema, Fehlertreppe, Wiederholung
import * as d1 from './data1.js';
import * as d2 from './data2.js';
import { FACH } from './neu.js';

export const SUBJECTS = [
  ['innere', 'Innere', d1.INNERE], ['neuro', 'Neurologie', d1.NEURO], ['pharma', 'Pharmakologie', d2.PHARMA],
  ['anatomie', 'Anatomie', d2.ANATOMIE], ['biochemie', 'Biochemie', d2.BIOCHEMIE],
].map(([id, name, topics]) => {
  const all = topics.map(t => [...t]); // Karten aus inhalt/ anhängen: neues Thema oder Ergänzung
  for (const [tid, tname, qs, fs] of FACH[id] || []) { const t = all.find(t => t[0] === tid); if (t) { t[2] = [...t[2], ...qs]; t[3] = [...t[3], ...fs]; } else all.push([tid, tname, qs, fs]); }
  return { id, name, topics: all };
});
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
  ['parasympathikus', 'Trockener Mund, weite Pupillen, heiße rote Haut, verwirrt. Welche Vergiftung?', 'Trockener Mund, weite Pupillen, rote Haut, verwirrt. Vergiftung?'],
  ['parasympathikus', 'Pestizid am Feld, viel Speichel, enge Pupillen, langsamer Puls. Verdacht?', 'Pestizid, viel Speichel, enge Pupillen, langsamer Puls. Verdacht?'],
  ['diuretika', 'Schnell gespritztes Furosemid in hoher Dosis: Was kann geschädigt werden?', 'Zu schnell gespritztes Furosemid: Was kann leiden?'],
  ['diuretika', 'Diabetes insipidus der Niere und ein Thiazid. Was passiert mit der Urinmenge?', 'Renaler Diabetes insipidus: Was macht ein Thiazid mit der Urinmenge?'],
  ['antiarrhythmika', 'Welches Mittel stoppt viele Anfälle von AV-Knoten-Tachykardie in Sekunden?', 'Was stoppt eine AV-Knoten-Tachykardie oft in Sekunden?'],
  ['antiarrhythmika', 'Schwere Digoxin-Vergiftung mit Kalium von 6,5 mmol/l. Was ist das Gegenmittel?', 'Schwere Digoxin-Vergiftung, Kalium 6,5. Gegenmittel?'],
  ['antiarrhythmika', 'Nach Herzinfarkt: Welches Antiarrhythmikum erhöhte in einer Studie die Sterblichkeit?', 'Welches Antiarrhythmikum erhöhte nach Infarkt die Sterblichkeit?'],
  ['lipidsenker', 'Statin seit Monaten abgesetzt, trotzdem Muskelschwäche und hohe CK. Woran denken?', 'Statin längst abgesetzt, Muskeln weiter schwach, CK hoch. Woran denken?'],
  ['antiepileptika', 'Welches Mittel gegen Epilepsie ist in der Schwangerschaft besonders gefährlich?', 'Epilepsie und Schwangerschaft: Welches Mittel ist besonders riskant?'],
  ['antiepileptika', 'Einschießender Gesichtsschmerz beim Zähneputzen. Welches Mittel ist hier klassisch?', 'Einschießender Gesichtsschmerz beim Zähneputzen. Was hilft?'],
  ['antiepileptika', 'Phenytoin: Die Dosis steigt nur wenig, der Spiegel schießt hoch. Warum?', 'Phenytoin etwas erhöht, Spiegel schießt hoch. Warum?'],
  ['antiepileptika', 'Unter Valproat plötzlich schläfrig und verwirrt, Leberwerte normal. Was misst du?', 'Unter Valproat schläfrig und verwirrt. Was misst du?'],
  ['beruhigung', 'Mann nimmt seit Jahren täglich Benzodiazepine, jetzt Überdosis. Warum ist Flumazenil riskant?', 'Jahrelang Benzodiazepine, jetzt Überdosis. Warum ist Flumazenil riskant?'],
  ['beruhigung', 'Alkoholentzug: Zittern, Schwitzen, Unruhe. Welche Mittel sind Standard?', 'Alkoholentzug mit Zittern und Unruhe: Was ist Standard?'],
  ['beruhigung', 'Welches Benzodiazepin wirkt durch einen aktiven Abbaustoff tagelang nach?', 'Welches Benzodiazepin wirkt tagelang nach?'],
  ['beruhigung', 'Barbiturat oder Benzodiazepin: Was ist bei Überdosis gefährlicher und warum?', 'Überdosis: Was ist gefährlicher?'],
  ['psyche', 'Mann mit Lithium: grobes Zittern, verwaschene Sprache, unsicherer Gang. Woran denken?', 'Unter Lithium: grobes Zittern, verwaschene Sprache. Woran denken?'],
  ['psyche', 'Mirtazapin: Welche Nebenwirkung kann bei Schlaflosen ohne Appetit nützen?', 'Mirtazapin: Welche Nebenwirkung kann sogar nützen?'],
  ['psyche', 'Älterer Mensch nimmt neu ein SSRI und wird verwirrt. Welchen Wert prüfst du?', 'Neu ein SSRI, jetzt verwirrt. Welchen Wert prüfst du bei Älteren?'],
  ['parkinsonmittel', 'Parkinson-Patient verspielt plötzlich sein Erspartes. Welches Mittel passt?', 'Parkinson, plötzlich Spielsucht. Welches Mittel passt?'],
  ['parkinsonmittel', 'Nach Jahren mit Levodopa: unwillkürliche, tänzelnde Bewegungen. Wie heißt das?', 'Nach Jahren Levodopa: unwillkürliche Bewegungen. Wie heißt das?'],
  ['narkose', 'Kind auf Intensivstation, tagelang hoch dosiert Propofol: Azidose, Muskelzerfall, Herzversagen. Was ist das?', 'Tagelang hoch dosiert Propofol: Azidose, Muskelzerfall. Was ist das?'],
  ['muskelrelaxans', 'Schwere Verbrennung vor zwei Tagen: Warum ist Succinylcholin jetzt gefährlich?', 'Frische schwere Verbrennung: Warum kein Succinylcholin?'],
  ['muskelrelaxans', 'Nach örtlicher Betäubung: Metallgeschmack, Ohrensausen, dann Krampfanfall. Was hilft?', 'Lokalbetäubung, Metallgeschmack, dann Krampfanfall. Was hilft?'],
  ['muskelrelaxans', 'Neostigmin hebt eine Lähmung auf. Warum gibt man Glycopyrronium oder Atropin dazu?', 'Wozu gibt man Atropin zu Neostigmin?'],
  ['muskelrelaxans', 'Nach Succinylcholin atmet jemand stundenlang nicht selbst. Welche Ursache passt?', 'Nach Succinylcholin stundenlang gelähmt. Welcher Mangel?'],
  ['muskelrelaxans', 'Baclofenpumpe fällt aus: Fieber, Krämpfe, Halluzinationen. Was ist das?', 'Baclofenpumpe defekt: Fieber, Krämpfe. Was ist das?'],
  ['sucht', 'MDMA auf der Party, viel Wasser getrunken, jetzt Krampfanfall. Welcher Wert ist gefährlich?', 'MDMA, viel Wasser getrunken, Krampfanfall. Welcher Wert?'],
  ['sucht', 'Neugeborenes einer opioidabhängigen Mutter: schreit schrill, zittert, trinkt schlecht. Was gibt man, wenn Ruhe und Nähe nicht reichen?', 'Baby im Opioidentzug, Nähe reicht nicht. Was gibt man?'],
  ['betalaktame', 'Dicke Mandeln, Fieber, dann Amoxicillin: Jetzt überall Ausschlag. Was steckt oft dahinter?', 'Mandeln dick, nach Amoxicillin überall Ausschlag. Was steckt oft dahinter?'],
  ['betalaktame', 'Wie viele Menschen mit „Penicillinallergie“ vertragen Penicillin trotzdem?', '„Penicillinallergie“: Wie viele vertragen es trotzdem?'],
  ['betalaktame', 'Meningitis: Gegen welches Bakterium braucht man Ampicillin statt eines Cephalosporins?', 'Meningitis: Wogegen braucht man Ampicillin?'],
  ['betalaktame', 'Fieber und Schüttelfrost wenige Stunden nach Penicillin bei Syphilis. Was ist das?', 'Syphilis: Fieber wenige Stunden nach Penicillin. Was ist das?'],
  ['proteinsynthese', 'Neugeborenes bekommt Erythromycin und erbricht später im Schwall. Woran denken?', 'Baby bekam Erythromycin, jetzt Erbrechen im Schwall. Verdacht?'],
  ['proteinsynthese', 'Staphylokokken: Erythromycin-resistent, Clindamycin scheinbar wirksam. Welcher Test klärt es?', 'Welcher Test deckt versteckte Clindamycin-Resistenz auf?'],
  ['proteinsynthese', 'Neugeborenes unter Chloramphenicol: aschgraue Haut, kalt, Kreislauf bricht ein. Was fehlt ihm?', 'Baby wird unter Chloramphenicol grau und kalt. Was fehlt ihm?'],
  ['spezialantibiotika', 'Vancomycin läuft zu schnell ein, Gesicht und Hals werden rot und jucken. Was tun?', 'Vancomycin läuft, Gesicht und Hals werden rot. Was tun?'],
  ['spezialantibiotika', 'Cotrimoxazol plus ACE-Hemmer bei Nierenschwäche. Welcher Wert wird gefährlich?', 'Cotrimoxazol plus ACE-Hemmer: Welcher Wert wird gefährlich?'],
  ['spezialantibiotika', 'Vancomycin-resistente Enterokokken: Was haben sie an ihrer Zellwand geändert?', 'VRE: Was ist an ihrer Zellwand anders?'],
  ['tbmittel', 'Gelenkschmerz und Ausschlag unter Isoniazid. Welche Krankheit wird nachgeahmt?', 'Gelenkschmerz und Ausschlag unter Isoniazid. Was wird nachgeahmt?'],
  ['virostatika', 'HIV-Therapie begonnen, Viruslast sinkt, plötzlich flammt eine Infektion auf. Was ist das?', 'HIV-Therapie wirkt, plötzlich flammt eine Infektion auf. Was ist das?'],
  ['antimykotika', 'Patient nimmt Tacrolimus und bekommt neu ein Azol. Was passiert mit dem Tacrolimusspiegel?', 'Tacrolimus plus neues Azol: Was macht der Spiegel?'],
  ['antimykotika', 'Kryptokokken-Meningitis: Womit kombiniert man Amphotericin B am Anfang?', 'Kryptokokken-Meningitis: Amphotericin B plus …?'],
  ['antiparasitika', 'Malaria tertiana kommt Monate später zurück. Wo hat sich der Erreger versteckt?', 'Malaria kommt nach Monaten zurück. Wo war der Erreger?'],
  ['antiparasitika', 'Welches Malariamittel zur Vorbeugung meidet man bei Depression oder Psychose?', 'Welches Malariamittel meidet man bei Depression oder Psychose?'],
  ['antiparasitika', 'Schwere Malaria und Chinin: Welcher Laborwert kann plötzlich abstürzen?', 'Schwere Malaria und Chinin: Welcher Wert kann abstürzen?'],
];
const MOVED = new Map(RENAMED.map(([t, a, b]) => [t + ':' + hash(a), t + ':' + hash(b)]));
export const QBYID = new Map(QUESTIONS.map(q => [q.id, q]));
const BYTOPIC = new Map(TOPICS.map(t => [t.id, QUESTIONS.filter(q => q.topic === t.id)]));

const START = 2;                       // Einstieg auf Physikum-Niveau
const REST = [28, 56, 112];            // Tage Ruhe nach einer richtigen Antwort
const OLD_GAPS = [1, 3, 7, 16, 35, 70]; // frühere Abstände, nur noch zum Umrechnen alter Lernstände
export const newState = () => ({ v: 1, rest: 1, topics: {}, q: {}, missed: {}, facts: {}, factDay: {}, off: [], saved: [], recent: [], n: 0, right: 0, answered: 0, xp: 0, combo: 0, best: 0, day: { last: -1, streak: 0, count: 0 } });
export const today = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
export const topicState = (s, id) => s.topics[id] ||= { level: START, streak: 0 };
const missedIn = (s, topic) => Object.keys(s.missed).filter(id => QBYID.get(id)?.topic === topic);

// Warum darf diese Frage jetzt kommen? null = gesperrt
export function status(s, q, day) {
  const m = s.missed[q.id], missed = missedIn(s, q.topic);
  if (m) return !m.need.length && day > m.day && !missed.some(id => QBYID.get(id).level < q.level) ? 'rematch' : null;
  if (missed.some(id => s.missed[id].need.includes(q.id))) return 'step';
  const cap = Math.min(6, ...missed.map(id => QBYID.get(id).level));
  const r = s.q[q.id];
  if (q.level >= cap) return null;
  if (!r) return q.level > topicState(s, q.topic).level ? 'stretch' : 'new';
  return r.due <= day ? 'review' : null;
}

function weighted(list, rnd) {
  let x = rnd() * list.reduce((a, [, w]) => a + w, 0);
  for (const [v, w] of list) if ((x -= w) <= 0) return v;
  return list.at(-1)[0];
}

export function nextQuestion(s, day, rnd = Math.random, extra = false) {
  const recent = s.recent.map(id => QBYID.get(id)).filter(Boolean);
  const lastSubject = recent.at(-1)?.subject;
  const W = { rematch: 14, step: 9 };
  const pool = QUESTIONS.filter(q => !s.off.includes(q.subject)).map(q => [q, status(s, q, day)]);
  // Erst Ungesehenes und Verpasstes, dann Ungesehenes über der eigenen Stufe, erst danach Bekanntes, das lange genug geruht hat
  for (const kinds of [['rematch', 'step', 'new'], ['stretch'], ['review']]) {
    let open = pool.filter(([, st]) => kinds.includes(st));
    if (kinds[0] === 'stretch') { const over = q => q.level - topicState(s, q.topic).level, min = Math.min(...open.map(([q]) => over(q))); open = open.filter(([q]) => over(q) === min); }
    for (const [gap, same] of [[4, 12], [1, 12], [0, 4]]) {
      const near = new Set(gap ? recent.slice(-gap).map(q => q.topic) : []), seen = s.recent.slice(-same);
      const list = open.filter(([q]) => !near.has(q.topic) && !seen.includes(q.id))
        .map(([q, st]) => [{ q, why: st }, (W[st] ?? (q.level === topicState(s, q.topic).level ? 5 : 2)) * (q.subject === lastSubject ? .3 : 1)]);
      if (list.length) return weighted(list, rnd);
    }
  }
  if (!extra) return null;
  // Nur auf Wunsch: erst Ungesehenes aus gesperrten Themen, dann Bekanntes, das am längsten her ist. Verpasstes bleibt gesperrt
  const locked = pool.filter(([q]) => !s.q[q.id] && !s.recent.slice(-4).includes(q.id));
  if (locked.length) return weighted(locked.map(([q]) => [{ q, why: 'extra' }, 1 / q.level]), rnd);
  const known = pool.filter(([q]) => s.q[q.id] && !s.missed[q.id]);
  const old = known.filter(([q]) => !s.recent.slice(-Math.min(20, known.length >> 1)).includes(q.id)).sort(([a], [b]) => s.q[a.id].due - s.q[b.id].due).slice(0, 10);
  return old.length ? weighted(old.map(([q]) => [{ q, why: 'extra' }, 1]), rnd) : null;
}

export function nextFact(s, day, rnd = Math.random, extra = false) {
  const all = FACTS.filter(f => !s.off.includes(f.subject)), list = extra ? all : all.filter(f => !(day - s.factDay[f.id] < REST[0]));
  if (!list.length) return null;
  const min = Math.min(...list.map(f => s.facts[f.id] || 0));
  const f = weighted(list.filter(f => (s.facts[f.id] || 0) === min).map(f => [f, 1]), rnd);
  s.facts[f.id] = min + 1; s.factDay[f.id] = day;
  return f;
}

// Für heute nichts Neues mehr: { kind: 'end' }. Mit extra geht es trotzdem weiter
export function nextCard(s, day, rnd = Math.random, extra = false) {
  const pick = nextQuestion(s, day, rnd, extra);
  if (!pick || ++s.n % 6 === 4) { const f = nextFact(s, day, rnd, extra); if (f) return f; }
  if (!pick) return { kind: 'end' };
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
    if (r.due <= day) r.box++;
    r.due = Math.max(r.due, day + REST[Math.min(Math.max(r.box, 1), REST.length) - 1]);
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
    // Erst müssen bis zu zwei Fragen der Stufe darunter sitzen. Was schon sitzt, wird nicht noch einmal gefragt
    const need = BYTOPIC.get(q.topic).filter(x => x.level === q.level - 1 && !s.missed[x.id] && !s.q[x.id]?.box).slice(0, 2).map(x => x.id);
    s.missed[q.id] = { day, need };
  }
  return out;
}

// Nach einem Update: Einträge zu gelöschten oder umformulierten Fragen entfernen
export function load(raw) {
  let s; try { s = JSON.parse(raw); } catch { s = null; }
  if (!s || s.v !== 1) return newState();
  const alt = !s.rest;
  s = { ...newState(), ...s };
  const to = id => MOVED.get(id) ?? id, keys = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [to(k), v]));
  s.q = keys(s.q); s.missed = keys(s.missed); s.recent = s.recent.map(to); s.saved = s.saved.map(to);
  for (const m of Object.values(s.missed)) m.need = m.need.map(to);
  for (const id of Object.keys(s.missed)) {
    if (!QBYID.has(id)) delete s.missed[id];
    else s.missed[id].need = s.missed[id].need.filter(x => QBYID.has(x));
  }
  if (alt) { // Lernstand von vor der langen Ruhezeit: richtig Beantwortetes ab dem Tag der Antwort ruhen lassen
    for (const [id, r] of Object.entries(s.q)) if (r.box) {
      const day = s.recent.includes(id) ? s.day.last : r.due - OLD_GAPS[Math.min(r.box, OLD_GAPS.length) - 1];
      r.due = Math.max(r.due, day + REST[Math.min(r.box, REST.length) - 1]);
    }
    for (const id of Object.keys(s.facts)) s.factDay[id] = s.day.last;
    for (const m of Object.values(s.missed)) m.need = m.need.filter(x => !s.q[x]?.box);
  }
  return s;
}
