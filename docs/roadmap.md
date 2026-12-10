# Roadmap

## Stand (10. Dezember 2026)

- Live auf GitHub Pages: https://subsudo.github.io/eignungstest-training/ (`subsudo/eignungstest-training`, `referenz/` lokal und in `.gitignore`).
- **Design «Atelier» umgesetzt:** sanfter Tageslicht-Verlauf, transluzente Kopfzeile, satinierte Karten, 1.75-px-Strich-Icons, Bereichs-Filter und direkte Stufenwahl, ohne Werbefloskeln.
- **KV (Kauffrau / Kaufmann EFZ) komplett (21 / 21 Aufgabentypen):** Merkfähigkeit (30 Piktogramme & 9 Texte inkl. Lernteil am Anfang und Abfrage am Ende der Simulation), Deutsch (4), Englisch (3), Organisation (Terminplanung mit Solver), Französisch (3 inkl. SVG-Szenen), Vernetztes Denken (Unternehmensgeschichte), Mathematik (2), Logik (2), Digitale Kompetenzen (SVG-Diagramm-Generator & IT), Konzentration (2).
- **FaGe (Fachfrau / Fachmann Gesundheit EFZ) komplett (24 / 24 Aufgabentypen):** alle gemeinsamen Typen plus Formulieren, Naturwissenschaften (30 Fragen), Kurzzeitgedächtnis (2), Numerische Verarbeitung, Fotos zusammensetzen (6 eigene SVG-Illustrationen) und Räumliches Sehen.
- Mit `tools/robot.py` geprüft (alle 21 KV-Typen Stufe 1 & 3, 23-teilige KV-Simulation, alle 24 FaGe-Typen, Desktop 1280 px und Handy 375 px, `ERRORS []`).

## Ausbau 10. Dezember 2026

- **Piktogramme merken:** Testformat übernommen. 20 Piktogramme während 90 Sekunden einprägen, danach 20 einzeln abfragen (7 bekannte, 13 neue). Stufe 1: 12 (5 alt), Stufe 3: 24 (8 alt). 16 neue SVG-Piktogramme (jetzt 46). Im Lernmodus wählbar: Pause vor der Abfrage (keine, 10, 20 oder 30 Minuten mit Countdown, überspringbar), gilt auch für «Text merken».
- **Rechtschreibung:** Ein zusammenhängender Text mit 14 Zeilen, Zeilen einzeln nacheinander, im Test 8 Minuten. 6 Texte mit 256 möglichen Fehlern (Gross/Klein, Doppelkonsonant, tz, ck, ie, Dehnungs-h, das/dass). Der Generator verteilt die Fehler bei jedem Durchgang neu (Stufe 1: 8 bis 9, Stufe 2: 9 bis 10, Stufe 3: 10 bis 11 Fehlerzeilen). Erklärung pro Zeile.
- **Französisch Grammatik:** Ein Satz mit einer Lücke pro Aufgabe, gesucht sind kurze Wörter (et, avec, dans, parce que, malgré ...) mit deutschem Hinweis, vereinzelt weibliche Form. 69 Sätze, Akzent-Tasten. Im Test 8 Sätze in 3 Minuten.
- **Pools vergrössert:** Englisch Grammatik 27/29/34 Sätze je Stufe (vorher 10), Kommunizieren 10 je Stufe (vorher 4), Wortschatz 14/14/15 (vorher 5). Deutsch Grammatik 17 je Stufe, Wortschatz 12, Textverständnis 5. Französisch Kommunizieren 7 je Stufe.
- **Engine:** Aufgabentypen können eigene Einstellungen haben (`optionen`), Wartezeit mit Countdown (`ET.pause`), Teilpunkte bei Zeitablauf (`ctx.partial`), Akzent-Tasten und Hinweise in `ET.grammarSet`.

## Erledigte Phasen

- **Phase 1:** Gestaltung «Atelier» vollständig umgesetzt (ohne farbige Kachelbalken oben), Manifest, App-Symbole und mobiler Home-Bildschirm-Hinweis integriert.
- **Phase 2:** GitHub Pages (`subsudo/eignungstest-training`) aktiviert.
- **Phase 3:** Logik & Wahrnehmung (Verbale Analogien, Figurale Analogien, Räumliches Sehen).
- **Phase 4:** Organisation & Vernetztes Denken (Terminplanung mit exaktem Backtracking-Solver, Unternehmensgeschichte).
- **Phase 5 (KV 21/21 & FaGe 24/24 komplett):** Digitale Kompetenzen, Deutsch (5 inkl. Formulieren), Englisch (3), Französisch (3), Merkfähigkeit (30 Piktogramme & 9 Texte), Naturwissenschaften, Fotos zusammensetzen.

## Nächste Schritte

1. **Aufgabenbanken fachlich prüfen und weiter ausbauen:** Französisch Wortschatz (erst 3 Bilder je Stufe, neue SVG-Szenen nötig), Französisch Kommunizieren, Deutsch Formulieren und Merkfähigkeit Text (3 Texte je Stufe).
2. **Phase 6: Druck & weitere Berufe:** Druckbare Übungsblätter mit Lösungsblatt, weitere Berufe nach Wahl von Christoph (z.B. Detailhandel, Gewerbe, Informatik).

## Offene Fragen

- Sollen Verhaltensaufgaben (Kundenkontakt / Teamarbeit) später als optionaler Reflexionsteil ohne Punktzahl ergänzt werden?
- Welche weiteren Berufe folgen nach KV und FaGe?
