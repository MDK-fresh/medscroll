# medscroll

Kurze Medizinfragen zum Durchscrollen. Deutsch, offline, für den iPhone-Home-Bildschirm.

- `js/data1.js`, `js/data2.js`: Fragen und Fakten, jede mit Quelle aus `js/sources.js`
- `js/engine.js`: Lernlogik (Stufen pro Thema, Rückkehr verpasster Fragen)
- `js/app.js`, `style.css`: Oberfläche

Nach jeder Änderung:

```
node tools/check.mjs                 # Inhalte prüfen
node --test tools/engine.test.mjs    # Lernlogik testen
node tools/build-sw.mjs              # neue Offline-Version, sonst kommt das Update nicht an
```

Nur zum Lernen, nicht für Behandlungsentscheidungen.
