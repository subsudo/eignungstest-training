# Gestaltung: «Schweizer Raster»

Christoph hat aus mehreren Entwürfen diese Richtung gewählt. Ziel: hochwertig, eigenständig, ruhig und klar. Es soll nicht nach Vorlage oder KI-generiert aussehen. Funktioniert auf Handy und Computer gleich gut.

## Grundidee

Typografisches Plakat im Stil der Schweizer Grafik: Schwarz auf Weiss, eine grosse Zahl oder ein grosser Titel als Blickfang, feine schwarze Linien als Raster, eine einzige kräftige Akzentfarbe pro Beruf.

## Elemente

- **Farbe:** Weiss `#ffffff`, Schwarz `#0a0a0a`, Grau `#6b6b6b` für Nebeninfos, helle Linien `#e6e6e6`. Akzent pro Beruf über `--accent` (FaGe: Grün `#00a86b`). Rot `#e0301e` nur für Fehler und tiefe Werte. Keine weiteren Farben, keine Verläufe, keine Schatten.
- **Schrift:** Inter Tight, lokal eingebunden (400, 500, 800). Titel und grosse Zahlen in 800 mit enger Laufweite (letter-spacing ca. −0.035em), Fliesstext 17 px, Nebeninfos 13 px. Zahlen mit `tabular-nums`.
- **Linien statt Kästen:** Abschnitte werden durch eine 1 px schwarze Linie oben getrennt, darunter eine kleine graue Überschrift. Keine abgerundeten Karten mit Rahmen.
- **Ecken:** eckig (border-radius 0). Einzige Ausnahme: Farbkreise der Aufgabe Farbkombination.
- **Aktionen als Zeilen:** Grosse Links über die ganze Breite (Text links, Pfeil ↗ rechts, Linie unten). Beim Darüberfahren füllt sich die Zeile mit der Akzentfarbe. Die wichtigste Aktion darf bereits gefüllt sein.
- **Auswahlfelder:** Raster aus Zellen mit gemeinsamen Linien (wie eine Tabelle). Gewählt = schwarz gefüllt, weisse Schrift.
- **Grosse Zahl:** Ergebnis der letzten Simulation oder einer Übung riesig (bis 200 px) mit kleiner Einheit daneben.
- **Werte-Raster:** Bereiche als Zellen nebeneinander (Name klein, Wert gross). Der schwächste Bereich ist mit der Akzentfarbe hinterlegt und führt direkt zur Übung.
- **Rückmeldung:** Kein farbiger Kasten. Ein grosses Wort («Richtig.» in Akzentfarbe, «Falsch.» in Rot), darunter Lösung und Lösungsweg, dann «Weiter».
- **Zeitbalken:** 3 px hohe Linie unter der Kopfzeile, wird kürzer, die letzten 15 Sekunden rot.

## Nicht verwenden

Farbige Balken am linken Rand, abgerundete Karten mit Schatten, Pastellflächen, Etiketten in Pillenform, Emojis, Verläufe, mehrere Akzentfarben, zentrierte Textblöcke, Systemschrift.

## Layout

- Inhalt maximal 1180 px breit, Seitenrand `clamp(18px, 4vw, 48px)`.
- Kopfzeile als dreispaltiges Raster: Marke · Beruf · Navigation, mit Linie unten.
- Startseite eines Berufs (Computer): links grosser Titel oder grosse Zahl, rechts die Aktionen; darunter das Werte-Raster der Bereiche. Auf dem Handy untereinander: Titel, Zahl, Aktionen, Werte.
- Ohne gespeicherte Daten: grosser Titel statt Zahl, Werte-Raster zeigt die Bereiche ohne Werte (oder wird weggelassen). Darf nie leer oder kaputt wirken.
- Aufgabenkatalog: links schmale Spalte mit dem Bereich, rechts die Aufgabentypen als Zeilen. Auf dem Handy der Bereich als kleine graue Überschrift.
- Aufgabe: oben schmale Leiste mit Name, Fortschritt (kleine Striche) und «Abbrechen», darunter grosszügiger Raum für die Aufgabe. Aufgaben selbst (Zahlen, Fragen) gross gesetzt.
- Auswertung: grosse Gesamtzahl, darunter Balken pro Bereich und Aufgabentyp (schwarz, tiefe Werte rot), dann Empfehlungen als Aktionszeilen.

## Einstiegsseite (mehrere Berufe)

Grosser Titel «Eignungstest-Training», kurzer Einleitungssatz, darunter jeder Beruf als Aktionszeile mit einem kleinen Quadrat in seiner Akzentfarbe. Berufe in Vorbereitung als graue, nicht klickbare Zeile. Darunter drei kurze Spalten «So funktioniert es».

## Umsetzungsstand

Die Gestaltung «Schweizer Raster» ist in `shared/style.css`, `shared/engine.js`, `index.html`, `fage/index.html` und `shared/pwa.js` vollständig umgesetzt. `docs/design-c3-entwurf.css` bleibt als ursprünglicher Entwurf zur Referenz erhalten.
