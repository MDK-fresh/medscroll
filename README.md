# medscroll

Kurze Medizinfragen zum Durchscrollen. Deutsch, offline, für den iPhone-Home-Bildschirm.

- `js/data1.js`, `js/data2.js`: Fragen und Fakten, jede mit Quelle aus `js/sources.js`
- `inhalt/*.txt`: neuere Karten in einem einfachen Textformat (erklärt in `tools/build-inhalt.mjs`), daraus entsteht `js/neu.js`. Zeilen mit `!` nennen Quelle und Suchwörter für den Beleg
- `js/engine.js`: Lernlogik (Stufen pro Thema, Rückkehr verpasster Fragen, richtig Beantwortetes ruht mindestens 28 Tage)
- `js/mehr.js`: ausführliche Erklärung zu jeder Karte für die Bibliothek (Lesezeichen), mit zusätzlichen Quellen
- `js/app.js`, `style.css`: Oberfläche

Nach jeder Änderung:

```
node tools/build-inhalt.mjs          # nur nach Änderungen in inhalt/
node tools/check.mjs                 # Inhalte prüfen
node --test tools/engine.test.mjs    # Lernlogik testen
node tools/build-sw.mjs              # neue Offline-Version, sonst kommt das Update nicht an
```

Nur zum Lernen, nicht für Behandlungsentscheidungen.

## Bilder

`js/bilder.js` ordnet jeder Karte ein Bild aus `img/` oder ein kleines Schaubild zu und nennt Urheber und Lizenz. Die Zeichnungen stammen aus OpenStax (CC BY-NC-SA 4.0, bearbeitete Fassungen stehen unter derselben Lizenz), die Fotos, EKG und Röntgenbilder aus frei lizenzierten Fachartikeln (CC BY). Alle Bilder sind zugeschnitten, viele sind deutsch beschriftet. Der Nachweis steht unter jedem Bild.

Für eine Bildfrage steht der Bildname als siebtes Feld der Frage in `js/data1.js` oder `js/data2.js`.
