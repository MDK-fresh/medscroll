// Karte: [Stufe, Frage, [richtig, falsch...], Erklärung, Quelle, USA?]
// USA: ['=', Quelle] = gleich, ['Text', Quelle] = eigene Zeile
export const INNERE = [
['hypertonie', 'Hypertonie', [
 [1, 'Ab welchem Praxisblutdruck spricht man in Deutschland von Hypertonie?', ['≥ 140/90 mmHg', '≥ 120/80 mmHg', '≥ 130/80 mmHg', '≥ 160/100 mmHg'], 'In der Praxis gemessen gilt der Grenzwert 140/90 mmHg.', 'hyp', ['Hypertonie beginnt schon ab 130/80 mmHg (Stage 1).', 'uBp']],
 [2, 'Welcher Grenzwert gilt bei der Blutdruckmessung zu Hause?', ['≥ 135/85 mmHg', '≥ 140/90 mmHg', '≥ 150/95 mmHg'], 'Zu Hause liegt der Cut-off 5 mmHg niedriger als in der Praxis.', 'hyp'],
 [2, '165/95 mmHg in der Praxis. Welcher Schweregrad?', ['Grad 2', 'Grad 1', 'Grad 3'], 'Grad 2 heißt 160–179 mmHg systolisch und/oder 100–109 mmHg diastolisch.', 'hyp', ['Ab 140/90 mmHg gilt schon Stage 2.', 'uBp']],
 [3, 'Welche Wirkstoffklasse ist ohne Herzerkrankung KEINE erste Wahl?', ['Betablocker', 'ACE-Hemmer', 'Kalziumkanalblocker', 'Thiazidartige Diuretika'], 'Ohne manifeste kardiale Erkrankung sieht die NVL für Betablocker keine primäre Indikation.', 'hyp', ['Betablocker stehen auch dort nicht in der Liste der Mittel für den Start.', 'uBp']],
 [3, 'Hoher Praxiswert, Verdacht bleibt. Welche Messung empfiehlt die NVL als Nächstes?', ['24-Stunden-Messung', 'Belastungs-EKG', 'Erneute Messung nach 6 Monaten'], 'Die ambulante 24-h-Messung ist der empfohlene Weg, die Heimmessung die Alternative.', 'hyp'],
 [4, 'Welchen idealen Blutdruckzielwert nennt die NVL?', ['< 140/90 mmHg', '< 130/80 mmHg', '< 150/90 mmHg'], 'Der Zielwert wird individuell vereinbart, ideal ist < 140/90 mmHg.', 'hyp', ['Ziel ist systolisch < 130 mmHg.', 'uBp']],
 [5, 'Welche Diuretika bevorzugt die NVL bei Hypertonie?', ['Chlortalidon oder Indapamid', 'Furosemid oder Torasemid', 'Amilorid oder Triamteren'], 'Thiazidartige Diuretika wie Chlortalidon und Indapamid werden bevorzugt.', 'hyp'],
], [
 ['Nachts gilt weniger', 'In der 24-h-Messung zählt nachts schon ein Mittelwert ab 120/70 mmHg als erhöht. Tagsüber sind es 135/85 mmHg.', 'hyp'],
 ['Gleicher Wert, andere Diagnose', '135/85 mmHg in der Praxis: in Deutschland keine Hypertonie, in den USA Stage 1.', 'hyp', ['Stage 1 reicht von 130–139 oder 80–89 mmHg.', 'uBp']],
]],
['herzinsuffizienz', 'Herzinsuffizienz', [
 [1, 'Welche Abkürzung steht für Herzinsuffizienz mit reduzierter Pumpfunktion?', ['HFrEF', 'HFpEF', 'HFmrEF'], 'Das „r“ steht für reduced, das „p“ für preserved.', 'hiA'],
 [2, 'Ab welcher LVEF spricht man von erhaltener Pumpfunktion (HFpEF)?', ['≥ 50 %', '≥ 40 %', '≥ 60 %'], 'HFpEF heißt LVEF ab 50 %.', 'hiA'],
 [2, 'Welcher Laborwert gehört zur Diagnostik der Herzinsuffizienz?', ['NT-proBNP', 'Lipase', 'CK-MB', 'Haptoglobin'], 'BNP > 35 oder NT-proBNP > 125 pg/ml sind Teil der Diagnosekriterien.', 'hiA'],
 [3, 'Welche Klasse gehört NICHT zur Basistherapie bei HFrEF?', ['Kalziumkanalblocker', 'SGLT2-Inhibitor', 'Betablocker', 'Mineralokortikoid-Antagonist'], 'Die vier Säulen sind RAAS-Hemmung, Betablocker, MRA und SGLT2-Inhibitor.', 'hi', ['Auch dort vier Klassen, darunter SGLT2-Inhibitoren.', 'uHf']],
 [3, 'Welches Schmerzmittel ist bei Herzinsuffizienz problematisch?', ['Ibuprofen', 'Metamizol', 'Paracetamol'], 'NSAR wie Ibuprofen können zu Salz- und Wasserretention führen.', 'hi'],
 [4, 'HFpEF: Welche Substanz sollte laut NVL empfohlen werden?', ['Empagliflozin', 'Digoxin', 'Ivabradin', 'Verapamil'], 'SGLT2-Inhibitoren (Empagliflozin, Dapagliflozin) sollten bei HFpEF empfohlen werden.', 'hi', ['=', 'uHf']],
 [5, 'LVEF 45 % und Symptome. Wie heißt das in der ESC-Leitlinie 2026?', ['HFrEF', 'HFmrEF', 'HFpEF'], 'Die ESC hat HFmrEF gestrichen: HFrEF heißt dort LVEF unter 50 %. Die NVL von 2023 führt HFmrEF noch.', 'esc26'],
], [
 ['Diabetesmittel fürs Herz', 'SGLT2-Inhibitoren gehören heute zu den vier Säulen der HFrEF-Therapie.', 'hi', ['=', 'uHf']],
 ['Gewicht als Frühwarnung', 'Nimmt jemand mit Herzinsuffizienz kurzfristig ungewöhnlich zu, soll die behandelnde Praxis informiert werden. Eine schnelle Gewichtszunahme zählt zu den Zeichen der Wassereinlagerung.', 'hiA'],
]],
['diabetes', 'Diabetes mellitus', [
 [1, 'Welcher HbA1c-Wert spricht für Diabetes?', ['≥ 6,5 %', '≥ 5,7 %', '≥ 7,5 %'], 'Ab 6,5 % (48 mmol/mol) ist das Kriterium erfüllt.', 'dmdx', ['=', 'uDm']],
 [2, 'Welche Nüchternglukose spricht für Diabetes?', ['≥ 126 mg/dl', '≥ 100 mg/dl', '≥ 140 mg/dl', '≥ 200 mg/dl'], '126 mg/dl entsprechen 7,0 mmol/l.', 'dmdx', ['=', 'uDm']],
 [2, 'Wie viel Glukose trinkt man beim oralen Glukosetoleranztest?', ['75 g', '50 g', '150 g'], 'Gemessen wird zum Zeitpunkt 0 und nach 120 Minuten.', 'dmdx', ['=', 'uDm']],
 [3, 'Ab welcher eGFR ist Metformin kontraindiziert?', ['< 30 ml/min', '< 60 ml/min', '< 45 ml/min', '< 15 ml/min'], 'Bei Krankheit („Sick Days“) soll es pausiert werden, weil eine Laktatazidose droht.', 'dmtx'],
 [3, 'Typ-2-Diabetes plus kardiovaskuläre Erkrankung: Was kommt vorrangig zu Metformin dazu?', ['SGLT2-Hemmer oder GLP-1-RA', 'Sulfonylharnstoff', 'DPP-4-Hemmer'], 'Beide Klassen senken nachweislich kardiovaskuläre und renale Ereignisse.', 'dmtx'],
 [4, 'Welches Antidiabetikum kann schwere, lang anhaltende Hypoglykämien auslösen?', ['Sulfonylharnstoff', 'Metformin', 'SGLT2-Hemmer'], 'Sulfonylharnstoffe bergen das Risiko protrahierter Hypoglykämien und steigern das Gewicht.', 'dmtx'],
 [4, 'Bei wem taugt der HbA1c NICHT zur Diagnose?', ['Schwangere', 'Menschen mit Bluthochdruck', 'Menschen mit Heuschnupfen'], 'In der Schwangerschaft ist der HbA1c dafür ungeeignet, ebenso nach Bluttransfusionen.', 'dmdx'],
 [5, 'SGLT2-Hemmer und akuter Infekt mit Erbrechen. Was tun?', ['Pausieren', 'Dosis verdoppeln', 'Unverändert weitergeben'], 'Bei Krankheit („Sick Days“) pausieren. Zu den Risiken zählt eine atypische Ketoazidose.', 'dmtx'],
], [
 ['Zielkorridor statt Zielwert', 'Als Regelfall beim Typ-2-Diabetes gilt ein HbA1c zwischen 6,5 und 7,5 %. Bei multimorbiden älteren Menschen reicht ein Wert unter 8,0 %.', 'dmtx'],
 ['Kleinkind-Marker', 'Insulin-Autoantikörper finden sich bei über 90 % der Kinder unter 5 Jahren mit Typ-1-Diabetes, bei Erwachsenen nur bei unter 30 %.', 'dmdx'],
]],
['pneumonie', 'Pneumonie', [
 [1, 'Häufigster Erreger der leichten ambulant erworbenen Pneumonie?', ['Streptococcus pneumoniae', 'Klebsiella pneumoniae', 'Pseudomonas aeruginosa', 'Staphylococcus aureus'], 'Pneumokokken führen, danach folgen Mykoplasmen und Viren.', 'cap'],
 [2, 'Wofür steht das „C“ in CRB-65?', ['Bewusstseinstrübung (Confusion)', 'CRP-Erhöhung', 'COPD'], 'Confusion, Respiratory rate, Blood pressure und Alter ab 65.', 'cap'],
 [2, 'Welche Atemfrequenz gibt einen Punkt im CRB-65?', ['≥ 30/min', '≥ 20/min', '≥ 25/min'], 'Gezählt wird ab 30 Atemzügen pro Minute.', 'cap'],
 [3, 'Leichte Pneumonie ohne Begleiterkrankung: erste Wahl?', ['Hoch dosiertes Aminopenicillin', 'Moxifloxacin', 'Clindamycin', 'Cefuroxim'], 'Empfohlen wird die Monotherapie mit einem hoch dosierten Aminopenicillin.', 'capth'],
 [4, 'Leichte Pneumonie und Penicillinallergie: Welche Alternative nennt die Leitlinie?', ['Doxycyclin', 'Ampicillin', 'Nitrofurantoin'], 'Alternativen sind Doxycyclin oder ein Makrolid.', 'capth', ['Makrolide werden als Monotherapie nicht mehr routinemäßig empfohlen.', 'uCap']],
 [4, 'Wie lange wird eine leichte bis mittelschwere Pneumonie meist behandelt?', ['5 Tage', '10 Tage', '14 Tage'], 'Die Leitlinie hat die Therapie bei leichten bis mittelschweren Verläufen auf 5 Tage verkürzt.', 'cap', ['Seit 2025 können 3–5 Tage reichen, sobald der Zustand stabil ist.', 'uAts']],
 [5, 'Wie sensitiv ist der Legionellen-Urin-Antigentest etwa?', ['75 %', '50 %', '99 %'], 'Er erfasst nur Legionella pneumophila der Serogruppe 1.', 'cap'],
 [2, 'Was siehst du auf diesem Röntgenbild?', ['Pneumonie rechts', 'Pneumonie links', 'Pneumothorax rechts'], 'Rechts unten und in der Mitte ist die Lunge dicht. Rechts ist im Bild links.', 'bLobar', , 'lobaer'],
], [
 ['Vier Fragen, kein Labor', 'Der CRB-65 braucht nur Bewusstsein, Atemfrequenz, Blutdruck und Alter. In der CAPNETZ-Kohorte stieg die Letalität bei 1–2 Punkten auf 6 %.', 'cap', ['Statt CURB-65 wird der Pneumonia Severity Index bevorzugt.', 'uCap']],
]],
['vte', 'Thrombose und Lungenembolie', [
 [1, 'Welche Bildgebung kommt bei Verdacht auf Beinvenenthrombose zuerst?', ['Kompressionssonografie', 'MR-Phlebografie', 'Röntgen', 'Szintigrafie'], 'Primär wird die duplex-unterstützte vollständige Kompressionssonografie eingesetzt.', 'vte'],
 [2, 'Niedrige klinische Wahrscheinlichkeit, D-Dimer negativ. Was heißt das?', ['Thrombose ausgeschlossen', 'Sofort antikoagulieren', 'Phlebografie nötig'], 'Bei niedriger Wahrscheinlichkeit schließt ein negativer D-Dimer die Thrombose sicher aus.', 'vtekey'],
 [2, 'Wells-Score bei Verdacht auf Beinvenenthrombose: Ab wann gilt die Wahrscheinlichkeit als hoch?', ['Ab 2 Punkten', 'Ab 1 Punkt', 'Ab 5 Punkten'], '0–1 Punkte bedeuten eine niedrige Wahrscheinlichkeit.', 'vte'],
 [3, 'D-Dimer bei einer 70-jährigen Person: Welcher Grenzwert gilt?', ['700 µg/l', '500 µg/l', '1000 µg/l'], 'Ab 50 Jahren gilt: Lebensalter × 10 µg/l.', 'vte'],
 [3, 'Womit wird eine Venenthrombose meist bevorzugt behandelt?', ['DOAK', 'Vitamin-K-Antagonist', 'ASS'], 'DOAK sollten gegenüber Vitamin-K-Antagonisten bevorzugt werden, wenn nichts dagegen spricht.', 'vtek'],
 [4, 'Verdacht auf Lungenembolie und kreislaufinstabil. Welche Untersuchung sofort?', ['Echokardiografie', 'D-Dimer', 'Röntgen-Thorax', 'Beinvenen-MRT'], 'Bei instabilen, nicht transportablen Patienten steht das Echo an erster Stelle.', 'vtekey'],
 [5, 'Antiphospholipid-Syndrom, triple-positiv, Venenthrombose. Womit antikoagulieren?', ['Vitamin-K-Antagonist', 'Rivaroxaban', 'Apixaban', 'ASS'], 'DOAK sind hier nicht empfohlen, VKA sind das Mittel der Wahl.', 'vtek', ['=', 'uVte']],
 [3, 'Worauf zeigt der Pfeil in dieser CT-Angiografie?', ['Reitender Embolus', 'Aortendissektion', 'Bronchialkarzinom'], 'Er liegt über der Teilung der Pulmonalarterie.', 'bSaddle', , 'reitender-embolus'],
], [
 ['Mindestens drei Monate', 'Nach einer akuten Lungenembolie sollen alle Betroffenen mindestens 3 Monate antikoaguliert werden. Danach wird neu entschieden.', 'ledgk'],
]],
['asthma', 'Asthma', [
 [1, 'Welche Untersuchung ist die Basis der Asthma-Diagnostik?', ['Spirometrie', 'CT-Thorax', 'Bronchoskopie', 'Blutgasanalyse'], 'Die Spirometrie mit Fluss-Volumen-Kurve ist die Basis der Funktionsdiagnostik.', 'asthma'],
 [2, 'Welche Medikamentengruppe kann Asthma auslösen?', ['Betablocker', 'Statine', 'Protonenpumpenhemmer'], 'Auch ASS und NSAR nennt die NVL als Auslöser.', 'asthma'],
 [2, 'Was ist die Basis der Dauertherapie ab Stufe 2?', ['Inhalatives Kortikosteroid', 'Theophyllin', 'Orales Kortikosteroid'], 'In Stufe 2 heißt das: niedrig dosiertes ICS als Langzeittherapie, dazu ein SABA bei Bedarf.', 'asthmaF'],
 [3, 'Welcher FEV1-Anstieg nach SABA macht Asthma wahrscheinlich?', ['> 12 % bzw. > 200 ml', '> 5 % bzw. > 50 ml', '> 2 % bzw. > 20 ml'], 'Fehlt die Reversibilität in einem einzelnen Test, ist Asthma trotzdem nicht ausgeschlossen.', 'asthma'],
 [4, 'Welcher FeNO-Wert spricht bei passender Anamnese stark für Asthma?', ['> 50 ppb', '> 5 ppb', '> 15 ppb'], 'Ein hoher Wert sagt auch ein gutes Ansprechen auf ICS voraus.', 'asthma'],
 [4, 'Asthmaanfall: Welcher Befund ist lebensbedrohlich?', ['Kein Atemgeräusch', 'Lautes Giemen', 'PEF bei 60 %'], 'Die „stille Lunge“ zählt zu den Kriterien, genauso ein PEF unter 33 % des persönlichen Bestwerts.', 'asthmaF'],
 [5, 'Schwerer Asthmaanfall, pCO₂ „normal“. Wie bewertest du das?', ['Als Alarmzeichen', 'Als Entwarnung', 'Als Messfehler'], 'Ein normaler pCO₂ oder Werte über 45 mmHg zählen zu den Kriterien des lebensbedrohlichen Anfalls.', 'asthmaF'],
], [
 ['Zwei Wege in Stufe 1', 'In Stufe 1 gibt es zwei Bedarfstherapien: SABA oder die Fixkombination aus niedrig dosiertem ICS und Formoterol.', 'asthmaF', ['Bei moderatem bis schwerem Asthma wird ICS/Formoterol täglich und bei Bedarf bevorzugt (SMART).', 'uAst']],
]],
];
export const NEURO = [
['schlaganfall', 'Schlaganfall', [
 [1, 'Verdacht auf Schlaganfall, Lyse kommt infrage. Was kommt zuerst?', ['CT oder MRT des Kopfes', 'EEG', 'ASS geben', 'Lumbalpunktion'], 'Die sofortige Bildgebung muss vor jeder Rekanalisation stehen.', 'insult'],
 [2, 'Wo sollen alle akuten Schlaganfälle behandelt werden?', ['Stroke Unit', 'Normalstation', 'Kardiologie'], 'Die Stroke Unit ist für alle akuten Schlaganfälle empfohlen.', 'insult'],
 [2, 'Bis wann nach Symptombeginn gilt das Standard-Zeitfenster der Lyse?', ['4,5 Stunden', '3 Stunden', '6 Stunden', '12 Stunden'], 'Danach kommt die Lyse nur mit passender Bildgebung infrage.', 'insult', ['=', 'uIns']],
 [3, 'Auf welchen Wert soll der Blutdruck rund um die Lyse gesenkt werden?', ['≤ 180/105 mmHg', '≤ 140/90 mmHg', '≤ 220/120 mmHg'], 'Das gilt vor, während und nach der Thrombolyse.', 'insult'],
 [3, 'Sättigung 97 % beim akuten Schlaganfall. Sauerstoff geben?', ['Nein', 'Ja, immer', 'Ja, 2 l/min'], 'Sauerstoff sollte erst unter 95 % gegeben werden, nicht routinemäßig.', 'insult'],
 [4, 'Wake-up-Stroke mit DWI/FLAIR-Mismatch im MRT. Was folgt?', ['Alteplase i.v.', 'Nur ASS', 'Keine Akuttherapie'], 'Bei diesem Mismatch soll laut Leitlinie mit Alteplase lysiert werden.', 'insult'],
 [5, 'Großer Mediainfarkt, 52 Jahre. Bis wann soll hemikraniektomiert werden?', ['Innerhalb von 48 Stunden', 'Innerhalb von 7 Tagen', 'Gar nicht'], 'Bis 60 Jahre ist es eine Soll-Empfehlung, darüber eine Kann-Empfehlung.', 'insult'],
 [3, 'In welchem Stromgebiet liegt dieser Infarkt?', ['A. cerebri media links', 'A. cerebri media rechts', 'A. cerebri posterior links'], 'Das Infarktgebiet ist dunkler. Links ist im CT rechts.', 'bHemi', , 'mediainfarkt'],
], [
 ['Zeitfenster bis 24 Stunden', 'Die Thrombektomie ist bei passender Bildgebung bis 24 Stunden nach Symptombeginn möglich.', 'insult', ['Auch bei Basilarisverschluss bis 24 h stark empfohlen (NIHSS ≥ 10).', 'uIns']],
 ['Erst schlucken testen', 'Alle Menschen mit Schlaganfall sollten so früh wie möglich ein Dysphagie-Screening bekommen.', 'insult'],
]],
['epilepsie', 'Epilepsie', [
 [1, 'Ab welcher Dauer gilt ein epileptischer Anfall als Status epilepticus?', ['5 Minuten', '1 Minute', '15 Minuten', '30 Minuten'], 'Ab 5 Minuten soll akut medikamentös behandelt werden.', 'status'],
 [2, 'Zungenbiss seitlich. Was spricht dafür?', ['Tonisch-klonischer Anfall', 'Synkope', 'Psychogener Tremor'], 'Lateral spricht für den Anfall, an der Zungenspitze eher für die Synkope.', 'epi'],
 [2, 'Welche Wirkstoffgruppe ist beim Status epilepticus die erste Stufe?', ['Benzodiazepine', 'Barbiturate', 'Opioide'], 'Empfohlen ist Lorazepam i.v., ohne Venenzugang Midazolam i.m. oder nasal.', 'status'],
 [3, 'Neu aufgetretene fokale Epilepsie: Mittel der ersten Wahl?', ['Lamotrigin', 'Valproat', 'Phenytoin', 'Phenobarbital'], 'Lamotrigin sollte als Monotherapie begonnen werden.', 'epi'],
 [3, 'Anfall bei schwerer Hyponatriämie. Wie heißt das?', ['Akut-symptomatischer Anfall', 'Epilepsie', 'Fieberkrampf'], 'Stoffwechselstörungen wie ein Natrium unter 115 mmol/l zählen zu den akuten Auslösern.', 'epi'],
 [4, 'Junge Frau mit Kinderwunsch und generalisierter Epilepsie. Was möglichst NICHT?', ['Valproat', 'Lamotrigin', 'Levetiracetam'], 'Valproat kommt nur infrage, wenn andere sinnvolle Mittel nicht wirken.', 'epi'],
 [5, 'Ab wann gilt eine Epilepsie als pharmakoresistent?', ['Nach 2 erfolglosen Mitteln', 'Nach 1 erfolglosen Mittel', 'Nach 5 erfolglosen Mitteln'], 'Gemeint sind zwei ausreichend dosierte Mittel, unter denen keine Anfallsfreiheit erreicht wurde.', 'epi'],
], [
 ['EEG: schnell sein', 'Nach einem ersten Anfall soll das EEG so früh wie möglich abgeleitet werden, idealerweise innerhalb von 24 Stunden.', 'epi'],
]],
['meningitis', 'Bakterielle Meningitis', [
 [1, 'Welches Trio ist typisch für eine bakterielle Meningitis?', ['Kopfschmerz, Fieber, Meningismus', 'Husten, Auswurf, Fieber', 'Tremor, Rigor, Akinese'], 'Viertes Kardinalsymptom ist die Vigilanzminderung (69 %).', 'men'],
 [2, 'Häufigster Erreger bei Erwachsenen in Mitteleuropa?', ['Pneumokokken', 'Meningokokken', 'Listerien', 'E. coli'], 'Danach folgen Meningokokken und Listerien.', 'men'],
 [2, 'Typischer Liquor bei bakterieller Meningitis?', ['> 1000 Granulozyten/µl', '20 Lymphozyten/µl', '0 Zellen/µl'], 'Dazu Laktat > 3,5 mmol/l und ein Glukosequotient < 0,3.', 'men'],
 [3, 'Kalkulierte Antibiose bei Erwachsenen?', ['Ceftriaxon + Ampicillin', 'Amoxicillin allein', 'Ciprofloxacin allein', 'Doxycyclin'], 'Empfohlen sind Ceftriaxon 2 × 2 g plus Ampicillin 6 × 2 g pro Tag.', 'men'],
 [3, 'Keine Fokalneurologie, wach. CT vor der Lumbalpunktion?', ['Nein', 'Ja, immer'], 'Ein CT vorab braucht es bei fokalem Defizit, schwerer Bewusstseinsstörung oder frischen Anfällen.', 'men', ['CT vorher auch bei Immunsuppression, Papillenödem oder Anfall in der letzten Woche.', 'uMen']],
 [4, 'Pneumokokken nachgewiesen. Wie lange Dexamethason?', ['4 Tage', '1 Tag', '14 Tage'], '10 mg i.v. viermal täglich über 4 Tage.', 'men', ['0,15 mg/kg alle 6 h über 2–4 Tage.', 'uMen']],
 [5, 'Wie lange muss man bei Meningokokken-Verdacht isolieren?', ['24 h ab wirksamer Therapie', '7 Tage', 'Bis zur Entlassung'], 'Entscheidend ist der Beginn der wirksamen Antibiotikatherapie.', 'men'],
], [
 ['Drei Stunden, nicht mehr', 'Mehr als 3 Stunden zwischen Aufnahme und Antibiotikum sollen unbedingt vermieden werden.', 'men'],
]],
['parkinson', 'Parkinson', [
 [1, 'Welches Symptom MUSS beim Parkinson-Syndrom vorliegen?', ['Bradykinese', 'Ruhetremor', 'Demenz', 'Rigor'], 'Bradykinese ist Pflicht, Rigor, Tremor oder posturale Instabilität kommen dazu.', 'park'],
 [2, 'Welcher Wirkstoff ist ein MAO-B-Hemmer?', ['Rasagilin', 'Pramipexol', 'Biperiden'], 'Rasagilin und Selegilin hemmen die MAO-B.', 'park'],
 [3, 'Plötzliche Spielsucht unter Parkinsontherapie. Welche Gruppe verdächtigst du?', ['Dopaminagonisten', 'COMT-Hemmer', 'Anticholinergika'], 'Vor Dopaminagonisten soll über Impulskontrollstörungen aufgeklärt werden.', 'park', ['=', 'uPar']],
 [3, 'Parkinson-Demenz: Welches Medikament soll eingesetzt werden?', ['Rivastigmin', 'Haloperidol', 'Biperiden'], 'Rivastigmin ist für die Parkinson-Demenz empfohlen.', 'park'],
 [4, 'Jüngere Person, neu Parkinson. Was bevorzugt die deutsche Leitlinie?', ['Dopaminagonist oder MAO-B-Hemmer', 'Levodopa', 'Budipin'], 'Das ist eine „sollte erwogen werden“-Empfehlung. Wer Levodopa anfangs braucht, soll es bekommen.', 'park', ['Levodopa ist bevorzugte Ersttherapie, Agonisten nur für Ausgewählte unter 60.', 'uPar']],
 [5, 'Welche Dopaminagonisten sollen NICHT mehr eingesetzt werden?', ['Ergoline wie Pergolid', 'Non-ergoline wie Ropinirol', 'Alle Agonisten'], 'Bromocriptin, Cabergolin und Pergolid sind raus.', 'park'],
], [
 ['Sicheres Schlafzimmer', 'Bei der REM-Schlaf-Verhaltensstörung soll zuerst für eine sichere Schlafumgebung gesorgt werden. Clonazepam oder Melatonin können erwogen werden.', 'park'],
]],
['migraene', 'Migräne', [
 [1, 'Welches Mittel wirkt gut belegt in der Migräneattacke?', ['Ibuprofen', 'Tilidin', 'Diazepam'], 'ASS und Ibuprofen sind unter den Analgetika am besten belegt.', 'mig'],
 [2, 'Welche Analgetika sollen bei Migräne NICHT verwendet werden?', ['Opioide', 'NSAR', 'Triptane'], 'Opioide sollen in der akuten Attacke nicht eingesetzt werden.', 'mig'],
 [3, 'Bei welcher Vorerkrankung sind Triptane kontraindiziert?', ['Koronare Herzkrankheit', 'Asthma', 'Hypothyreose', 'Gastritis'], 'Auch bei Angina pectoris und nach Herzinfarkt sollten sie nicht eingesetzt werden.', 'mig'],
 [3, 'Wann wirkt ein Triptan bei Migräne mit Aura?', ['Erst ab Kopfschmerzbeginn', 'Während der Aura', 'Am Vorabend'], 'Während der Aura ohne Kopfschmerz ist es nicht wirksam.', 'mig'],
 [4, 'Ab wie vielen Triptan-Tagen pro Monat droht Medikamentenübergebrauch?', ['10 Tage', '5 Tage', '20 Tage'], 'Bei Monoanalgetika liegt die Schwelle bei 15 Tagen.', 'mig'],
 [5, 'Wie lange darf man nach Lasmiditan nicht Auto fahren?', ['8 Stunden', '2 Stunden', '48 Stunden'], 'Das Fahrverbot gilt bis 8 Stunden nach der Einnahme.', 'mig'],
], [
 ['Blutdruckmittel gegen Migräne', 'Propranolol und Metoprolol gehören zu den wirksamen Mitteln der Prophylaxe.', 'mig', ['CGRP-Therapien gelten als eine Erstlinienoption, ohne vorherige Versuche.', 'uMig']],
]],
['ms', 'Multiple Sklerose', [
 [1, 'Was muss für die MS-Diagnose nachgewiesen werden?', ['Räumliche Dissemination', 'Ein positiver Gentest', 'Erhöhtes CRP'], 'Die zeitliche Dissemination ist seit den McDonald-Kriterien 2024 nicht mehr in jeder Situation nötig.', 'ms'],
 [2, 'Welcher Liquorbefund passt zu MS?', ['Oligoklonale Banden', 'Granulozytäre Pleozytose', 'Xanthochromie'], 'Sie zeigen, dass im ZNS selbst IgG gebildet wird (intrathekale Synthese).', 'ms'],
 [2, 'Wie lange müssen Symptome mindestens anhalten, um als Schub zu gelten?', ['24 Stunden', '1 Stunde', '30 Tage'], 'Außerdem müssen seit Beginn des letzten Schubs mehr als 30 Tage vergangen sein.', 'ms'],
 [3, 'Therapie des akuten MS-Schubs?', ['Methylprednisolon 500–1000 mg/Tag', 'Interferon-beta sofort', 'Aciclovir', 'Prednisolon 10 mg/Tag'], 'Gegeben wird es über 3–5 Tage.', 'ms'],
 [4, 'Schweres Defizit bleibt trotz Steroiden. Was als Nächstes?', ['Plasmapherese oder Immunadsorption', 'Abwarten', 'Antibiotika'], 'Bleibt nach der Steroidpulstherapie ein behinderndes Defizit, sollte eine der beiden erfolgen.', 'ms'],
 [4, 'Primär progrediente MS: Welches Medikament kommt infrage?', ['Ocrelizumab', 'Glatirameracetat', 'Teriflunomid'], 'Nur die CD20-Antikörper Ocrelizumab und Rituximab (off-label) sollen eingesetzt werden.', 'ms'],
 [5, 'Welche Region kam mit den McDonald-Kriterien 2024 dazu?', ['Nervus opticus', 'Kleinhirnrinde', 'Cauda equina'], 'Der Sehnerv zählt jetzt als fünfte Region.', 'ms'],
], [
 ['Nicht jede Optikusneuritis ist MS', 'Bei der NMOSD wird unterschieden, ob Antikörper gegen Aquaporin-4 vorliegen oder nicht.', 'ms'],
]],
];
