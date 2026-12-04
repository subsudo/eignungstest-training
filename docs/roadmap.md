# Roadmap

## Stand (4. Dezember 2026)

- Lauffähige Version online unter https://subsudo.github.io/eignungstest-training/ (GitHub Pages aus `main`, `referenz/` lokal und in `.gitignore`).
- 12 Aufgabentypen fertig: Terminplanung, Unternehmensgeschichte, Farbkombination, Zeichenkombination, Schätzen, Rechnen, Zahlenreihen, Koordinaten, Verbale Analogien, Figurale Analogien, Numerische Verarbeitung, Räumliches Sehen.
- Gestaltung «Schweizer Raster» vollständig umgesetzt (`shared/style.css`, `shared/engine.js`, `index.html`, `fage/index.html`, Akzentfarbe aus `fage/config.js`).
- Web-App-Manifest (`manifest.webmanifest`), App-Symbole (`shared/icon.svg` und PNGs) und mobiler Hinweis «Zum Home-Bildschirm hinzufügen» (`shared/pwa.js`) ergänzt.
- Mit `tools/robot.py` getestet (alle 12 Typen Stufe 1 und 3, ganze Simulation, Desktop 1280 px und Handy 375 px inkl. iOS-Hinweis und Überlauf-Prüfung, keine Fehler).

## Phase 1: Gestaltung umsetzen (erledigt)

1. Ansichten in `engine.js` auf «Schweizer Raster» umgebaut (siehe `docs/design.md`).
2. Akzentfarbe pro Beruf aus `config.js` gesetzt (`--accent`).
3. Einstiegsseite (`index.html`) und Berufskopf (`fage/index.html`) neu gestaltet.
4. Hinweis «Zum Home-Bildschirm hinzufügen» (`shared/pwa.js`, nur iPhone/Android, nicht im installierten Modus), Web-App-Manifest und App-Symbole ergänzt.
5. Auf 375 px und 1280 px geprüft, Roboter grün (`ERRORS []`).

## Phase 2: GitHub Pages (erledigt)

Öffentliches Repository `subsudo/eignungstest-training` angelegt, GitHub Pages aus `main` aktiviert. `referenz/` bleibt draussen.

## Phase 3: Logik und Wahrnehmung (erledigt)

Figurale Analogien (SVG-Generator), Räumliches Sehen (3D-zu-2D-SVG-Generator mit Verdeckungs- und Eindeutigkeitsprüfung), Verbale Analogien (60 eigene Aufgaben in 3 Stufen) in `shared/aufgaben-logik.js` umgesetzt und in FaGe eingebunden.

## Phase 4: Organisation und Vernetztes Denken (erledigt)

Terminplanung (Wochenplan Mo bis Fr, 08 bis 17 Uhr, mit Backtracking-Solver für eindeutige Lösungen und Touch-Bedienung ohne Drag and Drop) sowie Unternehmensgeschichte (Generator mit Firmentext, Kennzahlen-Tabelle, Organigramm und 3 Kombinationsfragen) in `shared/aufgaben-org.js` umgesetzt und in FaGe eingebunden.

## Phase 5: Kaufmännische Berufe (KV) vorziehen + Sprache und Wissen

KV-App (`kv/index.html`, `kv/config.js`, Akzentfarbe `#1f4fd6`) ist vorbereitet und teilt die 12 allgemeinen Aufgabentypen mit FaGe. Sobald die Unterlagen in `referenz/kv/` liegen: KV-spezifische Aufgabentypen und gemeinsame Sprach-/Wissenstypen (Deutsch, Englisch, Merkfähigkeit, KV-Spezifisches) zuerst umsetzen, danach FaGe-spezifische Typen (Naturwissenschaften) ergänzen. Aufgabenbanken als JSON/JS-Dateien in `shared/` oder im jeweiligen Berufsordner, von Christoph fachlich prüfen lassen.

## Phase 6: Druck und weitere Berufe

Übungsblätter mit Lösungsblatt als druckbare Seite. Zweiter Beruf nach Wahl von Christoph.

## Offene Fragen

- Zeitlimits pro Teil im echten Test sind unbekannt; aktuell Schätzwerte in `fage/config.js`.
- Sollen Lernende ihre Auswertung als Datei exportieren können (zusätzlich zum Drucken)?
- Welche Berufe folgen als Nächstes?
