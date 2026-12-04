# Eignungstest-Training

Webapp zum Üben von Eignungstests vor der Lehrstellensuche (Format ähnlich wie Multicheck). Zuerst für den Beruf Fachfrau / Fachmann Gesundheit EFZ (FaGe), später für weitere Berufe. Zielgruppe: Jugendliche und junge Erwachsene, teils mit Deutsch als Zweitsprache, die in einem Brückenangebot oder Vorbereitungsprogramm auf die Lehrstellensuche hinarbeiten.

Projektverantwortlich: Christoph (Bildung, FuturX Luzern).

## Ziele

- Gezielt üben: einen Aufgabentyp wählen, Stufe 1 bis 3, nach jeder Aufgabe Lösung und Lösungsweg.
- Test simulieren: alle Bereiche nacheinander, mit Zeitlimit, ohne Hilfen, danach Auswertung nach Bereich und Empfehlung.
- Sieht richtig gut aus, auf Handy und Computer. So wenig «KI-Look» wie möglich (siehe `docs/design.md`).
- Später: mehrere Berufe über eine Einstiegsseite, Druckversion mit Übungsblättern.

## Feste Regeln

- **Sprache:** Schweizer Hochdeutsch. «ss» statt «ß», Umlaute immer ä/ö/ü (nie ae/oe/ue). Keine Gedankenstriche (– oder —) in Texten. Einfache, klare Sätze, Niveau etwa A2 bis B1 für Anleitungen.
- **Name:** Nie «Multicheck» als Name, Titel oder Logo. Die App heisst «Eignungstest-Training», pro Beruf z.B. «FaGe Training». Im Fuss steht: «Unabhängiges Übungsangebot, kein offizielles Angebot eines Testanbieters.»
- **Urheberrecht:** Keine Texte, Bilder, Piktogramme oder Fotos aus dem Originaltest übernehmen. Der Ordner `referenz/` (Screenshots und Protokoll des Originals) dient nur als Vorlage für Format und Schwierigkeit. Er ist in `.gitignore` und wird nie committet oder veröffentlicht. Alle Aufgabeninhalte selbst erfinden; Bilder selbst als SVG zeichnen oder generieren.
- **Technik:** Reine statische Seite (HTML, CSS, JavaScript ohne Build-Schritt, ohne Framework, ohne Server, ohne externe CDNs). Läuft auf GitHub Pages und auch als lokal geöffnete Datei. Schriften liegen lokal in `shared/fonts/`.
- **Daten:** Kein Login, keine Datenbank, nichts wird übertragen. Resultate nur im `localStorage` (mit try/catch). Fortschritt ist ein Bonus: Jede Ansicht muss auch ohne gespeicherte Daten gut aussehen. Auf dem iPhone löscht Safari solche Daten nach 7 Tagen ohne Besuch, ausser die Seite ist als App-Symbol auf dem Home-Bildschirm gespeichert. Darum ein dezenter Hinweis «Zum Home-Bildschirm hinzufügen» und Auswertung zum Drucken oder als PDF.
- **Jede Aufgabe hat genau eine richtige Lösung** (Ausnahme Textverständnis: 1 bis 2 richtige Aussagen). Wo möglich wird die Lösung im Code berechnet und geprüft, nicht von Hand geschrieben.

## Aufbau

```
index.html              Einstiegsseite: Beruf wählen
shared/engine.js        App-Rahmen: Menü, Lernmodus, Testsimulation, Auswertung, Hilfsfunktionen (ET.*)
shared/aufgaben-basis.js      Kurzzeitgedächtnis, Mathematik, Konzentration, Numerisch
shared/aufgaben-logik.js      Verbale/Figurale Analogien, Räumliches Sehen
shared/aufgaben-org.js        Terminplanung (mit Solver), Unternehmensgeschichte
shared/aufgaben-digital.js    Digitale Kompetenzen (SVG-Diagramme und IT)
shared/aufgaben-deutsch.js    Deutsch (Rechtschreibung, Grammatik, Textverständnis, Wortschatz)
shared/aufgaben-englisch.js   Englisch (Grammatik, Kommunizieren, Wortschatz)
shared/aufgaben-franzoesisch.js Französisch (Grammatik, Kommunizieren, Wortschatz mit SVGs)
shared/aufgaben-merk.js       Merkfähigkeit (Piktogramme und Text, Lernteil + Abfrage)
shared/style.css              Gestaltung «Atelier» (siehe docs/design.md)
shared/pwa.js           Hinweis «Zum Home-Bildschirm hinzufügen» (nur mobil)
shared/fonts/           Inter Tight (OFL), lokal
kv/index.html           KV-App (Kauffrau / Kaufmann EFZ, Akzent #1f4fd6)
kv/config.js            KV-Bereiche, Reihenfolge, Testablauf
fage/index.html               FaGe-App (Fachfrau / Fachmann Gesundheit EFZ, Akzent #0b875b)
fage/aufgaben-fage.js         FaGe-spezifische Typen (Naturwissenschaften, Fotos zusammensetzen)
fage/config.js                FaGe-Bereiche, Reihenfolge, Testablauf
docs/                   Projektdokumentation (siehe unten)
tools/robot.py          Automatischer Klicktest mit Playwright
referenz/               NICHT im Git: Unterordner pro Beruf (referenz/fage/, referenz/kv/)
```

Ein neuer Beruf = neuer Ordner mit `index.html` und `config.js`. Allgemeine Aufgabentypen kommen in `shared/`, berufsspezifische Inhalte (z.B. Fachwortschatz, Naturwissenschaften) in eine eigene Datei im Berufsordner.

### Schnittstelle eines Aufgabentyps

```js
ET.register({
  id: 'zahlenreihen',            // eindeutig, wird in config.js referenziert
  bereich: 'Konzentration',
  name: 'Zahlenreihen vergleichen',
  kurz: 'Ein Satz für die Übersicht.',
  info: 'Anleitung für Lernende (einfach, klar).',
  anzahl: [3, 5, 10],            // wählbare Anzahl im Lernmodus
  maxPoints: (stufe) => 6,       // Punkte pro Aufgabe (für die Testauswertung)
  async run(stage, ctx) {        // ctx.level 1..3, ctx.mode 'lernen' | 'test'
    // Aufgabe erzeugen, in stage darstellen, auf Antwort warten
    // Wartezeiten nur mit await ctx.wait(ms) (bricht sauber ab, wenn die Zeit abläuft)
    // Tastatur: ctx.keys = (e) => { ... }
    return { points, max, loesung: '<html>', weg: 'Lösungsweg als Text' };
  },
});
```

Hilfsbausteine in `engine.js`: `ET.h` (Elemente bauen), `ET.rnd`, `ET.pick`, `ET.shuffle`, `ET.fmt` (Zahlen mit Apostroph), `ET.esc`, `ET.countdown`, `ET.numpad`, `ET.choose`, `ET.input`.

## Arbeitsweise

- Lokal starten: `python3 -m http.server 8000` im Projektordner, dann http://localhost:8000
- Nach jeder Änderung an Aufgaben oder Engine: `python3 tools/robot.py` laufen lassen. Am Ende muss `ERRORS []` stehen. Bei neuen Aufgabentypen den Roboter erweitern.
- Generatoren zusätzlich mit vielen Durchläufen prüfen (Lösung eindeutig, Optionen verschieden, Werte im erlaubten Bereich).
- Immer auch in Handybreite (375 px) und am Computer (1280 px) per Screenshot ansehen.
- Commits klein und auf Deutsch beschreiben. Nicht pushen ohne Rückfrage.
- Stand und nächste Schritte in `docs/roadmap.md` nachführen.

## Weitere Dokumente

- `docs/design.md`: Gestaltung «Schweizer Raster» (verbindlich)
- `docs/design-c3-entwurf.css`: erster Entwurf des neuen Stils (noch nicht an engine.js angepasst)
- `docs/aufgabentypen.md`: alle Aufgabentypen mit Bauregeln, Stufen und Status
- `docs/roadmap.md`: Phasen, Stand, offene Fragen
- `referenz/Multicheck_Kontext_fuer_KI.md`: Protokoll des Originaltests mit allen Beispielaufgaben und Lösungen (nur lokal)
