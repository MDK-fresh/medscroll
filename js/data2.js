export const PHARMA = [
['antipsychotika', 'Antipsychotika', [
 [1, 'An welchem Rezeptor setzen Antipsychotika vor allem an?', ['Dopamin D2', 'Histamin H2', 'GABA-A', 'Opioid µ'], 'Atypika blockieren zusätzlich Serotoninrezeptoren, meist 5-HT2A.', 'stAp'],
 [1, 'Welche Gruppe macht häufiger Bewegungsstörungen?', ['Erste Generation (z. B. Haloperidol)', 'Zweite Generation (z. B. Quetiapin)'], 'Atypika haben ein geringeres Risiko für extrapyramidale Nebenwirkungen.', 'stAp'],
 [2, 'Warum steigt unter Haloperidol das Prolaktin?', ['D2-Blockade tuberoinfundibulär', 'Aktivierung von 5-HT3', 'Hemmung der MAO'], 'Die Dopaminblockade in der tuberoinfundibulären Bahn lässt das Prolaktin steigen.', 'stAp'],
 [2, 'Welches Antipsychotikum ist am ehesten mit Gewichtszunahme verbunden?', ['Olanzapin', 'Haloperidol', 'Ziprasidon'], 'Olanzapin wird am häufigsten mit Gewichtszunahme assoziiert.', 'stAp'],
 [3, 'Welche gefährliche Blutbildveränderung droht unter Clozapin?', ['Agranulozytose', 'Polyglobulie', 'Thrombozytose'], 'Deshalb wird die absolute Neutrophilenzahl überwacht.', 'stAp'],
 [3, 'Blickkrampf wenige Stunden nach Haloperidol. Was ist das?', ['Akute Dystonie', 'Spätdyskinesie', 'Akathisie'], 'Dystonien beginnen fast immer in den ersten fünf Tagen.', 'apse', ['Behandlung mit einem Anticholinergikum empfohlen.', 'uSch']],
 [4, 'Fieber, Rigor, Verwirrtheit und hohe CK unter Antipsychotikum?', ['Malignes neuroleptisches Syndrom', 'Akathisie', 'Spätdyskinesie'], 'Es entwickelt sich meist über 24–72 Stunden.', 'stAp'],
 [4, 'Gesicherte Behandlungsresistenz bei Schizophrenie. Was soll angeboten werden?', ['Clozapin', 'Haloperidol hoch dosiert', 'Zwei Atypika kombiniert'], 'Clozapin soll zunächst als Monotherapie angeboten werden.', 'schiz', ['=', 'uSch']],
 [5, 'Wie oft kontrolliert man die Neutrophilen in den ersten 18 Wochen Clozapin?', ['Wöchentlich', 'Monatlich', 'Täglich'], 'Danach monatlich bis zum Ende des ersten Jahres, dann seltener.', 'cloz'],
 [5, 'Clozapin: Bei welchem Neutrophilenwert muss sofort abgesetzt werden?', ['< 1000/mm³', '< 1500/mm³', '< 2500/mm³'], 'Eine erneute Gabe ist dann nicht zulässig. Bei benigner ethnischer Neutropenie gilt < 500/mm³.', 'cloz'],
], [
 ['Neu seit 2025', 'Beim Clozapin zählt jetzt nur noch die absolute Neutrophilenzahl. Nach zwei Jahren ohne Neutropenie reicht eine Kontrolle pro Jahr.', 'cloz'],
 ['Innere Unruhe', 'Akathisie ist eine quälende Unruhe, die meist zu fast ständiger Bewegung zwingt.', 'apse', ['Optionen: Dosis senken, wechseln, Benzodiazepin oder Betablocker.', 'uSch']],
]],
['antidepressiva', 'Antidepressiva', [
 [1, 'Was hemmen SSRI?', ['Serotonin-Wiederaufnahme', 'Dopaminrezeptoren', 'Monoaminoxidase'], 'Der Transporter SERT holt Serotonin sonst aus dem synaptischen Spalt zurück in die Zelle.', 'stSer'],
 [2, 'Wie lange müssen Symptome mindestens bestehen, um eine depressive Episode zu diagnostizieren?', ['2 Wochen', '3 Tage', '3 Monate'], 'Und zwar fast jeden Tag.', 'dep'],
 [2, 'Unruhe, Schwitzen, Klonus nach neuer Kombination. Woran denkst du?', ['Serotoninsyndrom', 'Hypothyreose', 'Anticholinerges Delir'], 'Klonus und Hyperreflexie, vor allem an den Beinen, sind die häufigsten neuromuskulären Zeichen.', 'stSer'],
 [3, 'Schwere depressive Episode. Was empfiehlt die NVL?', ['Medikament plus Psychotherapie', 'Nur Medikament', 'Nur Online-Programm'], 'Bei schwerer Episode ist die Kombination empfohlen.', 'dep', ['Starke Empfehlung für Verhaltenstherapie ODER Antidepressivum, Kombination nur bedingt.', 'uDep']],
 [3, 'Trizyklika-Vergiftung mit breitem QRS. Welches Antidot?', ['Natriumbikarbonat', 'Naloxon', 'Flumazenil', 'Vitamin K'], 'Natriumbikarbonat verschmälert den QRS-Komplex.', 'tca'],
 [4, 'Remission erreicht. Wie lange soll das Antidepressivum weiterlaufen?', ['6–12 Monate', '4 Wochen', '5 Jahre'], 'Die aktuelle NVL hat die Dauer von 4–9 auf 6–12 Monate verlängert.', 'dep'],
 [5, 'Serotoninsyndrom oder malignes neuroleptisches Syndrom: Was beginnt innerhalb von Stunden?', ['Serotoninsyndrom', 'Malignes neuroleptisches Syndrom'], 'Das maligne neuroleptische Syndrom entwickelt sich langsamer, über Tage bis Wochen.', 'stSer'],
], [
 ['Besonders riskant', 'MAO-Hemmer verursachen meist die schwersten Serotoninsyndrome. Mehrere serotonerge Mittel zusammen erhöhen das Risiko, aber auch ein einzelnes kann reichen.', 'stSer'],
]],
['antikoagulanzien', 'Antikoagulanzien', [
 [1, 'Gegen welches Vitamin wirkt Warfarin?', ['Vitamin K', 'Vitamin C', 'Vitamin D', 'Vitamin B12'], 'Warfarin hemmt die Vitamin-K-Epoxid-Reduktase.', 'stAc'],
 [2, 'Welche Gerinnungsfaktoren sind Vitamin-K-abhängig?', ['II, VII, IX, X', 'I, V, VIII, XIII', 'III, XI, XII'], 'Merkhilfe: 1972 für 10, 9, 7, 2. Dazu kommen Protein C und S.', 'stAc'],
 [2, 'Was hemmt Dabigatran direkt?', ['Thrombin', 'Faktor Xa', 'Antithrombin'], 'Dabigatran ist ein direkter Thrombininhibitor, genau wie Argatroban.', 'stAc'],
 [3, 'Womit antagonisiert man unfraktioniertes Heparin?', ['Protamin', 'Vitamin K', 'Idarucizumab'], 'Bei niedermolekularem Heparin wirkt Protamin nur teilweise.', 'stAc'],
 [3, 'Blutung unter Dabigatran. Welches Antidot?', ['Idarucizumab', 'Andexanet alfa', 'Protamin'], 'Idarucizumab ist ein Antikörperfragment gegen Dabigatran.', 'stAc'],
 [4, 'Thrombozytenabfall ab etwa Tag 5 unter Heparin. Verdacht?', ['Heparin-induzierte Thrombozytopenie', 'Vitamin-K-Mangel', 'Eisenmangel'], 'Typisch ist ein klarer Abfall zwischen Tag 5 und 10. IgG gegen den Komplex aus Heparin und Plättchenfaktor 4 sind die Ursache.', 'hit'],
 [5, 'Akute HIT gesichert. Was ist richtig?', ['Heparin stoppen, anders antikoagulieren', 'Auf niedermolekulares Heparin wechseln', 'Nur Heparin stoppen'], 'Vitamin-K-Antagonisten erst, wenn sich die Thrombozyten erholt haben.', 'hit'],
], [
 ['Der 4T-Score', 'Mit 0–3 Punkten im 4T-Score ist eine HIT unwahrscheinlich. Ab 6 Punkten ist das Risiko hoch.', 'hit'],
]],
['opioide', 'Opioide', [
 [1, 'Welcher Rezeptor vermittelt die Hauptwirkung von Morphin?', ['µ-Rezeptor', 'D2-Rezeptor', 'NMDA-Rezeptor'], 'Er ist ein G-Protein-gekoppelter Rezeptor.', 'opCkd'],
 [1, 'Enge Pupillen, flache Atmung, bewusstlos. Welche Vergiftung?', ['Opioide', 'Kokain', 'Atropin', 'Amphetamin'], 'Das ist die klassische Opioid-Trias. Die Miosis kann aber fehlen.', 'stOp'],
 [2, 'Welches Antidot gibt man bei Opioidvergiftung?', ['Naloxon', 'Flumazenil', 'Physostigmin'], 'Naloxon ist ein Opioidantagonist.', 'stOp'],
 [2, 'An welche Nebenwirkung gewöhnt sich der Körper NICHT?', ['Obstipation', 'Übelkeit', 'Müdigkeit'], 'Gegen die Opioid-Obstipation entsteht keine Toleranz.', 'opCkd'],
 [3, 'Nach Naloxon wieder wach. Warum trotzdem überwachen?', ['Das Opioid kann länger wirken', 'Naloxon macht süchtig', 'Naloxon wirkt tagelang'], 'Wirkt das Opioid länger als Naloxon, kann die Vergiftung zurückkommen.', 'stOp'],
 [3, 'Warum ist Morphin bei Niereninsuffizienz riskant?', ['Aktive Metabolite häufen sich an', 'Es wird nicht resorbiert', 'Es zerstört Glomeruli'], 'Die Metabolite M6G und M3G werden dann viel schlechter ausgeschieden.', 'opMet'],
 [4, 'Welches Enzym macht aus Codein Morphin?', ['CYP2D6', 'CYP3A4', 'MAO-B'], 'Wer besonders schnell verstoffwechselt, kann schon bei Normaldosis stärkere Opioidwirkungen spüren.', 'opMet'],
 [5, 'Was ist Buprenorphin am µ-Rezeptor?', ['Partialagonist', 'Vollagonist', 'Reiner Antagonist'], 'Für die Atemdepression ist ein Ceiling-Effekt beschrieben.', 'bup'],
], [
 ['Tramadol kann mehr', 'Tramadol hemmt zusätzlich die Wiederaufnahme von Serotonin und Noradrenalin.', 'opMet'],
]],
['anaphylaxie', 'Adrenalin und Anaphylaxie', [
 [1, 'Wichtigstes Medikament bei Anaphylaxie?', ['Adrenalin', 'Cortison', 'Antihistaminikum', 'Salbutamol'], 'Antihistaminika dürfen die Adrenalingabe i.m. nicht verzögern.', 'ana'],
 [2, 'Wohin wird Adrenalin bei Anaphylaxie gespritzt?', ['Außenseite des Oberschenkels, i.m.', 'Oberarm, s.c.', 'Gesäß, i.m.'], 'Intramuskulär in den lateralen Oberschenkel.', 'ana'],
 [2, 'Welche Rezeptoren aktiviert Adrenalin?', ['Alpha und Beta', 'Nur Alpha', 'Nur Beta'], 'So verengt es Gefäße, weitet Bronchien und stärkt das Herz.', 'ana'],
 [3, 'Keine Besserung nach der ersten Dosis. Wann darf man wiederholen?', ['Nach 5–10 Minuten', 'Nach 30 Minuten', 'Gar nicht'], 'Je nach Symptomen alle 5–10 Minuten.', 'ana'],
 [3, 'Häufigster Anaphylaxie-Auslöser bei Erwachsenen im Register?', ['Insektengift', 'Nahrungsmittel', 'Latex'], 'Bei Kindern führen dagegen Nahrungsmittel (60 %).', 'ana'],
 [4, 'Unter Betablocker wirkt Adrenalin nicht genug. Was hilft?', ['Glukagon', 'Atropin', 'Insulin'], 'Empfohlen, wenn mehrere Adrenalingaben nicht wirken. Glukagon hilft nur gegen die kardialen Symptome.', 'ana'],
 [5, 'Wann misst man Serum-Tryptase am besten?', ['1–3 Stunden nach Beginn', 'Nach 24 Stunden', 'Nach 7 Tagen'], 'Wenn möglich mit dem Basalwert vergleichen. Die Tryptase ist nicht immer erhöht.', 'ana'],
], [
 ['Zweite Welle', 'Bei 5–20 % kommen die Symptome nach 6–24 Stunden zurück. Schwere Reaktionen gehören deshalb 24 Stunden überwacht.', 'ana'],
 ['Wie viel Adrenalin?', 'Für Erwachsene nennt die deutsche Leitlinie 0,15–0,6 mg i.m.', 'ana', ['0,01 mg/kg, maximal 0,5 mg bei Erwachsenen.', 'uAna']],
]],
['antibiotika', 'Antibiotika bei Harnwegsinfekt', [
 [1, 'Häufigster Erreger von Harnwegsinfektionen?', ['E. coli', 'Pseudomonas', 'Enterokokken', 'Candida'], 'Das gilt vor allem für unkomplizierte Harnwegsinfektionen.', 'hwi'],
 [2, 'Welches Antibiotikum wird bei Zystitis nur EINMAL gegeben?', ['Fosfomycin', 'Nitrofurantoin', 'Pivmecillinam'], 'Fosfomycin-Trometamol 3 g als Einmaldosis.', 'hwi'],
 [3, 'Welche Gruppe ist bei unkomplizierter Zystitis NICHT erste Wahl?', ['Fluorchinolone', 'Fosfomycin', 'Pivmecillinam'], 'Fluorchinolone und Cephalosporine sollen nicht erste Wahl sein.', 'hwi'],
 [3, 'Bakterien im Urin, aber keine Beschwerden. Junge, nicht schwangere Frau. Antibiotikum?', ['Nein', 'Ja'], 'Eine asymptomatische Bakteriurie soll hier nicht behandelt werden.', 'hwi', ['Auch hier: kein Screening bei nicht schwangeren Erwachsenen (Grad D).', 'uAsb']],
 [4, 'Schwangerschaft: Soll systematisch auf asymptomatische Bakteriurie gescreent werden?', ['Nein', 'Ja'], 'Die deutsche Leitlinie rät vom systematischen Screening ab.', 'hwi', ['Screening per Urinkultur in der Schwangerschaft empfohlen (Grad B).', 'uAsb']],
 [4, 'Bis zu welcher lokalen E.-coli-Resistenz ist Trimethoprim eine Option?', ['Unter 20 %', 'Unter 50 %', 'Unter 1 %'], 'Über 20 % ist es nicht mehr Mittel der ersten Wahl. Bei wiederkehrenden Infekten liegt die Resistenz oft darüber.', 'hwi', ['Ähnliche Grenze: Trimethoprim-Sulfamethoxazol nur bei lokaler Resistenz unter 20 %.', 'uUti']],
 [5, 'Leichte bis mittelschwere Pyelonephritis: Wie lange behandeln?', ['5–10 Tage', '1–3 Tage', '21 Tage'], 'Bei sonst gesunden Frauen vor der Menopause empfiehlt die Leitlinie das als orale Therapie.', 'hwi'],
], [
 ['Auch ohne Antibiotikum?', 'Bei unkomplizierter Zystitis kann nach gemeinsamer Entscheidung auch eine Behandlung ohne Antibiotikum erwogen werden, etwa mit Ibuprofen.', 'hwi'],
]],
];
export const ANATOMIE = [
['hand', 'Nerven der Hand', [
 [1, 'Fallhand! Welcher Nerv ist ausgefallen?', ['N. radialis', 'N. medianus', 'N. ulnaris'], 'Handgelenk und Finger lassen sich nicht mehr strecken.', 'tmRad'],
 [1, 'Welcher Nerv läuft durch den Karpaltunnel?', ['N. medianus', 'N. ulnaris', 'N. radialis'], 'Seine Kompression ist das Karpaltunnelsyndrom.', 'tmMed'],
 [2, 'Welcher Nerv liegt direkt am Epicondylus medialis?', ['N. ulnaris', 'N. radialis', 'N. axillaris'], 'Er läuft zwischen Epicondylus medialis und Olecranon.', 'tmUln'],
 [2, 'Humerusschaftfraktur. Welcher Nerv ist gefährdet?', ['N. radialis', 'N. medianus', 'N. musculocutaneus'], 'Er liegt eng im Sulcus nervi radialis.', 'tmRad'],
 [3, 'Froment-Zeichen positiv. Welcher Muskel ist schwach?', ['M. adductor pollicis', 'M. opponens pollicis', 'M. extensor pollicis longus'], 'Der Daumen wird stattdessen gebeugt, typisch für eine Ulnarisläsion.', 'tmUln'],
 [3, 'Beim Faustschluss beugen nur Ring- und Kleinfinger. Welche Läsion?', ['N. medianus, proximal', 'N. ulnaris, distal', 'N. radialis, distal'], 'Das ist die Schwurhand nach Schädigung am Ellenbogen.', 'tmMed'],
 [4, 'Welche Segmente bilden den N. ulnaris?', ['C8–Th1', 'C5–C6', 'C3–C5'], 'Er ist die Fortsetzung des Fasciculus medialis.', 'tmUln'],
 [5, 'Sensibilität über dem lateralen Handrücken fehlt. Welcher Nerv?', ['N. radialis', 'N. ulnaris', 'N. medianus'], 'Er versorgt dort die Haut und die dorsale Seite der radialen dreieinhalb Finger.', 'tmRad'],
], [
 ['Merke dir die Hand', 'Thenar und die zwei lateralen Mm. lumbricales: Medianus. Fast alle übrigen kleinen Handmuskeln: Ulnaris.', 'tmUln'],
]],
['herz', 'Herz', [
 [1, 'Welche Klappe trennt linken Vorhof und linke Kammer?', ['Mitralklappe', 'Trikuspidalklappe', 'Aortenklappe', 'Pulmonalklappe'], 'Sie hängt über Sehnenfäden an den Papillarmuskeln.', 'osAp'],
 [1, 'Woraus entspringen die Koronararterien?', ['Sinus aortae', 'Aortenbogen', 'Truncus pulmonalis'], 'Sie entspringen dem linken und rechten Aortensinus.', 'tmCor'],
 [2, 'Wann fließt am meisten Blut durch die Koronarien?', ['In der Diastole', 'In der Systole', 'Immer gleich viel'], 'In der Diastole ist das Myokard entspannt.', 'tmCor'],
 [2, 'Wohin mündet der Sinus coronarius?', ['Rechter Vorhof', 'Linker Vorhof', 'Vena cava superior'], 'Er sammelt das venöse Blut des Herzmuskels.', 'tmCor'],
 [3, 'Welches Gefäß versorgt die vorderen zwei Drittel des Septums?', ['RIVA (LAD)', 'Ramus circumflexus', 'Rechte Koronararterie'], 'Der RIVA läuft in der vorderen Interventrikularfurche zur Spitze.', 'tmCor'],
 [4, 'Verschluss der rechten Koronararterie. Welche Struktur ist typischerweise mitbetroffen?', ['AV-Knoten', 'Vorderes Septum', 'Linkes Herzohr'], 'Sinus- und AV-Knoten gehören zum Versorgungsgebiet der rechten Koronararterie.', 'tmCor'],
 [5, 'Aus welchem Gefäß kommt der Ramus interventricularis posterior bei etwa 80 %?', ['Rechte Koronararterie', 'Ramus circumflexus', 'RIVA (LAD)'], 'Bei etwa 80–85 % gibt die rechte Koronararterie diesen Ast ab.', 'tmCor'],
], [
 ['Drei rechts', 'Der rechte Ventrikel hat drei Papillarmuskeln: anterior, posterior und septal. Passend zu den drei Segeln der Trikuspidalklappe.', 'osAp'],
]],
['hirnnerven', 'Hirnnerven', [
 [1, 'Wie viele Hirnnervenpaare gibt es?', ['12', '10', '14'], 'Nummeriert mit römischen Zahlen von I bis XII.', 'stCn'],
 [1, 'Welcher Hirnnerv steuert den M. rectus lateralis?', ['N. abducens (VI)', 'N. trochlearis (IV)', 'N. oculomotorius (III)'], 'Er abduziert das Auge, daher der Name.', 'stCn'],
 [2, 'Durch welches Loch zieht V3 (N. mandibularis)?', ['Foramen ovale', 'Foramen rotundum', 'Foramen spinosum', 'Fissura orbitalis superior'], 'V2 zieht durch das Foramen rotundum.', 'tmTri'],
 [2, 'Welcher Trigeminusast hat motorische Fasern?', ['V3', 'V1', 'V2'], 'Er versorgt die Kaumuskulatur.', 'tmTri'],
 [3, 'Zunge weicht beim Herausstrecken nach rechts ab. Periphere Läsion wo?', ['N. hypoglossus rechts', 'N. hypoglossus links', 'N. vagus rechts'], 'Die Zunge weicht zur kranken Seite ab.', 'stCn'],
 [3, 'Welche Nerven ziehen durch das Foramen jugulare?', ['IX, X, XI', 'VII, VIII', 'III, IV, VI'], 'Glossopharyngeus, Vagus und Accessorius.', 'tmFor'],
 [4, 'Zentrale Fazialisparese. Was ist gelähmt?', ['Untere Gesichtshälfte, Gegenseite', 'Ganze Gesichtshälfte, gleiche Seite', 'Nur die Stirn'], 'Die zentralen Fasern für die untere Gesichtshälfte kommen von der Gegenseite.', 'tmPyr'],
 [5, 'Doppelbilder beim Treppabgehen und Lesen. Welcher Nerv?', ['N. trochlearis', 'N. abducens', 'N. opticus'], 'Typisch sind vertikale Doppelbilder beim Blick nach unten innen.', 'tmTro'],
], [
 ['Der Außenseiter', 'Der N. trochlearis ist der einzige Hirnnerv, der hinten aus dem Mittelhirn austritt.', 'tmTro'],
 ['Blinzelreflex', 'Beim Kornealreflex meldet V1 die Berührung, und der N. facialis schließt das Auge.', 'tmTri'],
]],
['bein', 'Bein und Hüfte', [
 [1, 'Welche Muskelgruppe streckt das Knie?', ['Quadrizeps', 'Ischiokrurale Muskeln', 'Adduktoren'], 'Der M. quadriceps femoris hat vier Köpfe.', 'osAp'],
 [2, 'Um welchen Knochen schlingt sich der N. fibularis communis?', ['Fibulahals', 'Tibiaplateau', 'Trochanter major'], 'Fibulafrakturen gehören zu den häufigsten Ursachen einer Schädigung.', 'tmFib'],
 [2, 'Der N. ischiadicus besteht aus welchen zwei Nerven?', ['N. tibialis und N. fibularis', 'N. femoralis und N. obturatorius', 'N. pudendus und N. tibialis'], 'Er stammt aus dem Plexus sacralis.', 'osAp'],
 [3, 'Zu enger Unterschenkelgips, jetzt Fallfuß. Welcher Nerv?', ['N. fibularis communis', 'N. tibialis', 'N. femoralis'], 'Fibulafraktur und enger Gips sind die häufigsten Ursachen.', 'tmFib'],
 [4, 'Taubheit nur zwischen erster und zweiter Zehe. Welcher Nerv?', ['N. fibularis profundus', 'N. fibularis superficialis', 'N. suralis'], 'Sein sensibles Gebiet ist der erste Zwischenzehenraum.', 'tmDf'],
 [5, 'Trendelenburg-Gang nach einer Hüft-OP. Welcher Nerv?', ['N. gluteus superior', 'N. gluteus inferior', 'N. obturatorius'], 'Er versorgt M. gluteus medius und minimus sowie den M. tensor fasciae latae.', 'sgn'],
], [
 ['Oben raus', 'Der N. gluteus superior verlässt das Becken oberhalb des M. piriformis.', 'sgn'],
]],
['leiste', 'Leistenkanal', [
 [1, 'Was läuft beim Mann durch den Leistenkanal?', ['Samenstrang', 'Harnleiter', 'A. femoralis'], 'Bei der Frau ist es das Ligamentum teres uteri.', 'tmIng'],
 [2, 'Was bildet den Boden des Leistenkanals?', ['Leistenband', 'Fascia transversalis', 'M. rectus abdominis'], 'Das Ligamentum inguinale, medial verstärkt durch das Ligamentum lacunare.', 'tmIng'],
 [2, 'Welche Leistenhernie ist häufiger?', ['Indirekte', 'Direkte'], 'Sie tritt durch den inneren Leistenring.', 'tmIng'],
 [3, 'Direkte Leistenhernie: Wo liegt sie zu den epigastrischen Gefäßen?', ['Medial', 'Lateral'], 'Sie tritt medial der Gefäße durch die Hinterwand.', 'tmIng'],
 [4, 'Welcher Nerv ist bei der Leistenhernien-OP am meisten gefährdet?', ['N. ilioinguinalis', 'N. femoralis', 'N. obturatorius'], 'Er zieht durch einen Teil des Kanals.', 'tmIng'],
 [5, 'Woraus besteht die Hinterwand des Leistenkanals?', ['Fascia transversalis', 'Externusaponeurose', 'Leistenband'], 'Die Externusaponeurose bildet dagegen die Vorderwand.', 'tmIng'],
], [
 ['Zwei Ringe', 'Der innere Leistenring liegt über der Mitte des Leistenbandes, der äußere knapp über dem Tuberculum pubicum.', 'tmIng'],
]],
['bauchgefaesse', 'Bauchgefäße', [
 [1, 'Welches Gefäß bringt das nährstoffreiche Blut vom Darm zur Leber?', ['Pfortader', 'A. hepatica', 'V. cava inferior'], 'Die Pfortader liefert etwa 75 % der Leberdurchblutung.', 'stPv'],
 [2, 'Welche drei Äste hat der Truncus coeliacus?', ['A. gastrica sinistra, A. splenica, A. hepatica communis', 'A. renalis, A. splenica, A. hepatica communis', 'A. mesenterica superior, A. gastrica sinistra, A. splenica'], 'Er versorgt den Vorderdarm.', 'stCel'],
 [2, 'Auf welcher Höhe entspringt der Truncus coeliacus?', ['Th12', 'L3', 'Th8'], 'Die A. mesenterica superior entspringt darunter.', 'stCel'],
 [3, 'Welche zwei Venen bilden die Pfortader?', ['V. mesenterica superior und V. splenica', 'V. renalis und V. splenica', 'V. cava inferior und V. hepatica'], 'Sie vereinigen sich hinter dem Pankreashals.', 'tmVen'],
 [4, 'Portale Hypertension: Wo entstehen gefährliche Umgehungskreisläufe?', ['Ösophagus', 'Harnblase', 'Schilddrüse'], 'Weitere Stellen sind rektal, paraumbilikal und retroperitoneal.', 'tmVen'],
 [5, 'Linke Varikozele: In welche Vene mündet die linke V. testicularis?', ['V. renalis sinistra', 'V. cava inferior', 'V. splenica'], 'Die linke mündet in die Nierenvene.', 'tmVen'],
], [
 ['Mehr Sauerstoff als gedacht', 'Die Pfortader führt teils sauerstoffarmes Blut und liefert der Leber trotzdem mehr Sauerstoff als die Leberarterie.', 'osAp'],
]],
];
export const BIOCHEMIE = [
['glykolyse', 'Glykolyse', [
 [1, 'Wo in der Zelle läuft die Glykolyse ab?', ['Zytosol', 'Mitochondrium', 'Zellkern', 'Lysosom'], 'Sauerstoff braucht sie dafür nicht.', 'stGly'],
 [1, 'Wie viele ATP bringt die Glykolyse netto pro Glukose?', ['2', '4', '32'], 'Vier werden gebildet, zwei vorher investiert.', 'stGly'],
 [2, 'Welches Enzym ist geschwindigkeitsbestimmend?', ['Phosphofruktokinase-1', 'Pyruvatkinase', 'Aldolase', 'Hexokinase'], 'Der Schritt ist irreversibel.', 'stGly'],
 [2, 'Warum gewinnen Erythrozyten ATP nur anaerob?', ['Sie haben keine Mitochondrien', 'Sie haben keine Glukose', 'Sie brauchen kein ATP'], 'Die Laktatgärung ist ihre einzige ATP-Quelle.', 'stGly'],
 [3, 'Welches Molekül aktiviert die Phosphofruktokinase-1?', ['Fruktose-2,6-bisphosphat', 'Citrat', 'Glukagon'], 'Insulin lässt Fruktose-2,6-bisphosphat steigen, Glukagon lässt es sinken.', 'stGly'],
 [4, 'Hämolytische Anämie durch defekte Glykolyse. Welches Enzym?', ['Pyruvatkinase', 'Glukokinase', 'Laktatdehydrogenase'], 'Der Mangel wird autosomal-rezessiv vererbt.', 'stGly'],
 [5, 'Glukokinase im Vergleich zur Hexokinase: Affinität zu Glukose?', ['Niedriger', 'Höher', 'Gleich'], 'Bei wenig Glukose bindet zuerst die Hexokinase. Steigt der Spiegel, lenkt die Glukokinase Glukose in die Glykogensynthese der Leber.', 'stAer'],
], [
 ['Sauerstoff loslassen', '2,3-BPG verschiebt die Sauerstoffbindungskurve nach rechts. Hämoglobin gibt O₂ dann leichter ab.', 'stAer'],
]],
['citrat', 'Citratzyklus', [
 [1, 'Wo läuft der Citratzyklus ab?', ['Mitochondriale Matrix', 'Zytosol', 'Golgi-Apparat'], 'Bei Eukaryoten in der Matrix der Mitochondrien.', 'osCac'],
 [2, 'Wie viele NADH entstehen pro Runde?', ['3', '1', '6'], 'Dazu kommen ein FADH₂ und ein GTP (oder ATP).', 'osCac'],
 [2, 'Wie viel CO₂ wird pro Acetyl-CoA frei?', ['2', '1', '4'], 'So verlassen zwei Kohlenstoffatome den Zyklus.', 'osCac'],
 [3, 'Welches Enzym ist ein irreversibler Regulationsschritt des Zyklus?', ['Isocitratdehydrogenase', 'Fumarase', 'Malatdehydrogenase'], 'Das andere zentrale Enzym ist die α-Ketoglutarat-Dehydrogenase.', 'ltTca'],
 [4, 'Welches Vitamin fehlt, wenn Pyruvat- und α-Ketoglutaratdehydrogenase stocken?', ['Thiamin (B1)', 'Vitamin C', 'Folsäure'], 'Beide Enzymkomplexe hängen von Thiamin ab.', 'ltVit'],
 [5, 'Was macht Citrat mit der Phosphofruktokinase?', ['Hemmt sie', 'Aktiviert sie', 'Spaltet sie'], 'Citrat bremst die Glykolyse über eine Rückkopplung.', 'osCac'],
], [
 ['Kaum ATP, viel Strom', 'Pro Runde entsteht direkt nur ein GTP oder ATP. Der große Gewinn steckt in NADH und FADH₂.', 'osCac'],
]],
['atmungskette', 'Atmungskette', [
 [1, 'Wer nimmt am Ende der Atmungskette die Elektronen auf?', ['Sauerstoff', 'CO₂', 'NAD⁺', 'Wasser'], 'Dabei entsteht Wasser.', 'ltEtc'],
 [2, 'Was treibt die ATP-Synthase an?', ['Protonengradient', 'Natriumgradient', 'Licht'], 'Protonen fließen durch das Enzym zurück in die Matrix.', 'osCac'],
 [3, 'Cyanidvergiftung: Welcher Komplex ist blockiert?', ['Komplex IV', 'Komplex I', 'Komplex II', 'ATP-Synthase'], 'Cyanid hemmt die Cytochrom-c-Oxidase.', 'ltEtc'],
 [3, 'Welches Gift hemmt ebenfalls Komplex IV?', ['Kohlenmonoxid', 'Rotenon', 'Oligomycin'], 'CO bindet an Komplex IV, genau wie Cyanid.', 'ltEtc'],
 [4, 'Dinitrophenol macht Hitze statt ATP. Wie heißt das Prinzip?', ['Entkopplung', 'Kompetitive Hemmung', 'Gärung'], 'Der Protonengradient geht verloren, und die Energie wird als Wärme frei.', 'ltEtc'],
 [5, 'Was hemmt Oligomycin?', ['ATP-Synthase', 'Komplex I', 'Komplex III'], 'Rotenon hemmt Komplex I, Antimycin Komplex III.', 'ltEtc'],
], [
 ['Eingebaute Heizung', 'Braunes Fett nutzt Entkopplungsproteine, um ohne Zittern Wärme zu machen.', 'ltEtc'],
]],
['harnstoff', 'Harnstoffzyklus', [
 [1, 'In welchem Organ läuft der Harnstoffzyklus?', ['Leber', 'Niere', 'Gehirn'], 'Er verteilt sich auf Mitochondrium und Zytosol.', 'vtN'],
 [2, 'Welche Aminosäuren transportieren Stickstoff ungiftig zur Leber?', ['Alanin und Glutamin', 'Lysin und Leucin', 'Tryptophan und Tyrosin'], 'So muss kaum freies Ammoniak durchs Blut.', 'vtN'],
 [2, 'Zweite Stickstoffquelle neben Ammoniak?', ['Aspartat', 'Glycin', 'Harnsäure'], 'Der zweite Stickstoff kommt später im Zyklus über Aspartat dazu.', 'vtN'],
 [3, 'Welches Enzym ist das zentrale Regulationsenzym?', ['Carbamoylphosphat-Synthetase 1', 'Arginase', 'Glutaminase'], 'Es braucht N-Acetylglutamat als Aktivator.', 'vtN'],
 [4, 'Häufigster angeborener Harnstoffzyklusdefekt?', ['OTC-Mangel', 'Arginasemangel', 'CPS1-Mangel'], 'Er macht rund 60 % der Fälle aus.', 'ucd'],
 [5, 'Hyperammonämie, Orotsäure im Urin hoch, Citrullin niedrig. Defekt?', ['OTC-Mangel', 'Phenylketonurie', 'Galaktosämie'], 'Orotazidurie mit niedrigem Citrullin ist typisch.', 'otc'],
], [
 ['Der X-Faktor', 'Fast alle Harnstoffzyklusdefekte sind autosomal-rezessiv. Der OTC-Mangel wird dagegen X-chromosomal vererbt.', 'ucd'],
]],
['enzyme', 'Enzymkinetik', [
 [1, 'Was machen Enzyme mit der Aktivierungsenergie?', ['Senken', 'Erhöhen', 'Nichts'], 'So laufen Reaktionen viel schneller ab.', 'ltKin'],
 [2, 'Was ist der Km-Wert?', ['Substratkonzentration bei ½ Vmax', 'Maximale Geschwindigkeit', 'Enzymmenge pro Zelle'], 'Er wird in einer Konzentration angegeben.', 'ltKin'],
 [2, 'Niedriger Km heißt …', ['hohe Affinität', 'niedrige Affinität', 'hohe Vmax'], 'Das Enzym ist schon bei wenig Substrat halb ausgelastet.', 'ltKin'],
 [3, 'Kompetitive Hemmung: Was ändert sich?', ['Km steigt, Vmax bleibt', 'Vmax sinkt, Km bleibt', 'Beide sinken'], 'Genug Substrat verdrängt den Hemmstoff wieder.', 'ltKin'],
 [4, 'Nichtkompetitive Hemmung: Was ändert sich?', ['Vmax sinkt, Km bleibt', 'Km steigt, Vmax bleibt', 'Nichts'], 'Mehr Substrat hilft hier nicht.', 'ltKin'],
 [5, 'Lineweaver-Burk: Was zeigt der Schnittpunkt mit der y-Achse?', ['1/Vmax', '−1/Km', 'Km'], 'Der x-Achsenschnittpunkt ist −1/Km.', 'ltKin'],
], [
 ['Selbstmord-Hemmstoffe', 'Irreversible Hemmstoffe binden kovalent und legen das Enzym dauerhaft lahm.', 'ltKin'],
]],
['lipide', 'Cholesterin und Lipoproteine', [
 [1, 'Welches Lipoprotein bringt überschüssiges Cholesterin zurück zur Leber?', ['HDL', 'LDL', 'VLDL', 'Chylomikronen'], 'Das heißt reverser Cholesterintransport.', 'vtL'],
 [2, 'Schrittmacherenzym der Cholesterinsynthese?', ['HMG-CoA-Reduktase', 'Lipoproteinlipase', 'LCAT'], 'Sie bildet Mevalonat und ist das Ziel der Statine.', 'vtL'],
 [2, 'Welches Apolipoprotein ist typisch für Chylomikronen?', ['ApoB-48', 'ApoB-100', 'Apo(a)'], 'ApoB-100 trägt dagegen das VLDL aus der Leber.', 'vtL'],
 [3, 'Welches Apolipoprotein aktiviert die Lipoproteinlipase?', ['ApoC-II', 'ApoE', 'ApoB-48'], 'So werden Triglyzeride im Kapillarbett gespalten.', 'vtL'],
 [4, 'Wie senken Statine das LDL im Blut zusätzlich?', ['Mehr LDL-Rezeptoren', 'Weniger HDL', 'Hemmung der Lipase'], 'Die Leber bildet mehr Rezeptoren und holt LDL aus dem Blut.', 'fh'],
 [5, 'Familiäre Hypercholesterinämie: Welches Gen ist meist mutiert?', ['LDL-Rezeptor', 'HMG-CoA-Reduktase', 'ApoC-II'], 'Über 80 % der monogenen Fälle, Vererbung meist autosomal-dominant.', 'fh'],
], [
 ['Mal tasten', 'Sehnenxanthome übersieht man leicht. Bei Verdacht auf familiäre Hypercholesterinämie die Achillessehne abtasten.', 'fh'],
]],
['vitamine', 'Vitamine', [
 [1, 'Welcher Vitaminmangel verursacht Skorbut?', ['Vitamin C', 'Vitamin D', 'Vitamin A', 'Vitamin K'], 'Ohne Vitamin C wird Kollagen schlecht hydroxyliert, Wunden heilen schlecht.', 'ltVit'],
 [2, 'Dermatitis, Diarrhö, Demenz. Welches Vitamin fehlt?', ['Niacin', 'Biotin', 'Folsäure'], 'Die drei D der Pellagra.', 'ltVit'],
 [2, 'Wofür braucht die Leber Vitamin K?', ['Gerinnungsfaktoren II, VII, IX, X', 'Glukoneogenese', 'Gallensäuren'], 'Es ist Cofaktor der γ-Carboxylierung.', 'ltVit'],
 [3, 'Verwirrtheit, Ataxie, Nystagmus bei Alkoholabhängigkeit. Welcher Mangel?', ['Thiamin (B1)', 'Vitamin B12', 'Vitamin C'], 'Das sind typische Zeichen des Wernicke-Korsakow-Syndroms.', 'ltVit'],
 [4, 'Methylmalonsäure erhöht. Welches Vitamin fehlt?', ['Vitamin B12', 'Folsäure', 'Vitamin B6'], 'Homocystein steigt bei beiden, Methylmalonsäure nur bei B12-Mangel.', 'ltVit'],
 [5, 'Welcher Cofaktor steckt in der Pyruvatcarboxylase?', ['Biotin', 'Thiamin', 'Niacin'], 'Biotin ist der Cofaktor der Carboxylierungen.', 'ltVit'],
], [
 ['Huckepack', 'Vitamin B12 braucht den Intrinsic Factor aus den Belegzellen des Magens, um im Darm aufgenommen zu werden.', 'ltVit'],
]],
];
