# Gestaltung: «Atelier»

Christoph hat aus mehreren interaktiven Entwürfen die Richtung **«Atelier»** gewählt: modern, zurückhaltend, durchdacht, ohne KI-Look und ohne Werbefloskeln («Kostenlos / Ohne Login» bewusst weggelassen). Funktioniert auf Handy und Computer gleich gut.

## Grundidee

Ruhiges modernes Schweizer Produktdesign: ein hauchzarter Tageslicht-Verlauf im Hintergrund (abgeleitet aus der jeweiligen Berufsfarbe), transluzente Kopfzeile, satinierte weisse Karten mit feiner Haarlinie und sanfter Tiefe, schlichte 1.75-px-Strich-Icons pro Bereich.

## Elemente

- **Farbe:** Helles Grau-Weiss `#fafbfc` → `#f2f4f8` mit sanftem Tageslicht-Verlauf (`--glow-1`) oben links. Text in tiefem Schiefer `#0f172a`, Nebeninfos `#64748b`, feine Linien `rgba(15, 23, 42, .09)`. Berufsfarbe über `--accent` (KV: Blau `#2553d6`, FaGe: Grün `#0b875b`). Grün `#059669` für richtige Lösungen, Rot `#dc2626` für Fehler und tiefe Werte.
- **Schrift:** Inter Tight, lokal eingebunden (400, 500, 800), Zahlen mit `tabular-nums`.
- **Kopfzeile:** Fixiert und transluzent (`backdrop-filter: blur(14px)`), links Logo-Marke und Pfad (`Eignungstest-Training / Beruf`), rechts kompakte Umschaltung `Üben | Simulation | Berufe`.
- **Einstiegsseite:** Ruhiger Titel, direkt darunter die Berufskarten (KV, FaGe, Weitere Berufe) mit feiner Farblinie oben. Keine Werbe- oder Erklärkästen.
- **Berufs-Übersicht:** Kompakte Kopfkarte mit letztem Simulationswert (falls vorhanden) und direktem Start zur Simulation. Darunter Bereichs-Filter (Pills) und Stufen-Umschalter (`Stufe 1 | Stufe 2 | Stufe 3`) direkt über den aktiven Aufgabenkacheln. Jede Kachel zeigt Bereichs-Icon, letzten Übungsstand und Kurzbeschreibung. Noch offene Typen stehen dezent ganz unten.
- **Aufgaben-Bühne:** Fokussierte weisse Karte (`.stage`, max. 780 px) mit schmalem Fortschritts- bzw. Zeitbalken oben. Rückmeldung erscheint ruhig integriert unter einer Trennlinie mit Lösungsweg und «Weiter».

## Umsetzungsstand

Die Gestaltung «Atelier» ist in `shared/style.css`, `shared/engine.js`, `index.html`, `kv/index.html` und `fage/index.html` vollständig umgesetzt.
