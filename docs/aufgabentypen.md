# Aufgabentypen

Übersicht aller objektiven Aufgabentypen für **KV (Wirtschaft und Administration, 21 Typen)** und **FaGe (Gesundheit und Soziales, 24 Typen)**. Originalmaterial liegt ausschliesslich lokal in `referenz/kv/` und `referenz/fage/` (nicht im Git); alle Inhalte, Texte und SVGs sind eigenständig erstellt.

Stufen: 1 = Einstieg, 2 = Testniveau, 3 = schwieriger. Offene Textschreib- und Verhaltensaufgaben ohne eindeutig richtige Lösung werden bewusst weggelassen.

## Status (28 Typen total: KV 21/21 komplett, FaGe 24/24 komplett)

| Bereich | Aufgabentyp | id | KV | FaGe | Status | Datei |
| --- | --- | --- | --- | --- | --- | --- |
| Merkfähigkeit | Piktogramme merken (Lernteil + Abfrage) | merk_piktogramme | ja | ja | fertig | `shared/aufgaben-merk.js` |
| Merkfähigkeit | Text merken (Lernteil + Abfrage) | merk_text | ja | ja | fertig | `shared/aufgaben-merk.js` |
| Deutsch | Formulieren | de_formulieren | – | ja | fertig | `shared/aufgaben-deutsch.js` |
| Deutsch | Rechtschreibung | de_rechtschreibung | ja | ja | fertig | `shared/aufgaben-deutsch.js` |
| Deutsch | Grammatik | de_grammatik | ja | ja | fertig | `shared/aufgaben-deutsch.js` |
| Deutsch | Textverständnis | de_text | ja | ja | fertig | `shared/aufgaben-deutsch.js` |
| Deutsch | Wortschatz | de_wortschatz | ja | ja | fertig | `shared/aufgaben-deutsch.js` |
| Englisch | Grammatik | en_grammatik | ja | ja | fertig | `shared/aufgaben-englisch.js` |
| Englisch | Kommunizieren | en_komm | ja | ja | fertig | `shared/aufgaben-englisch.js` |
| Englisch | Wortschatz | en_wortschatz | ja | ja | fertig | `shared/aufgaben-englisch.js` |
| Organisationsfähigkeit | Terminplanung | terminplanung | ja | ja | fertig | `shared/aufgaben-org.js` |
| Französisch | Grammatik | fr_grammatik | ja | – | fertig | `shared/aufgaben-franzoesisch.js` |
| Französisch | Kommunizieren | fr_komm | ja | – | fertig | `shared/aufgaben-franzoesisch.js` |
| Französisch | Wortschatz (mit eigenen SVGs) | fr_wortschatz | ja | – | fertig | `shared/aufgaben-franzoesisch.js` |
| Vernetztes Denken | Unternehmensgeschichte | unternehmen | ja | ja | fertig | `shared/aufgaben-org.js` |
| Kurzzeitgedächtnis | Farbkombination | farben | – | ja | fertig | `shared/aufgaben-basis.js` |
| Kurzzeitgedächtnis | Zeichenkombination | zeichen | – | ja | fertig | `shared/aufgaben-basis.js` |
| Mathematik | Schätzen | schaetzen | ja | ja | fertig | `shared/aufgaben-basis.js` |
| Mathematik | Rechnen | rechnen | ja | ja | fertig | `shared/aufgaben-basis.js` |
| Naturwissenschaften | Grundwissen | naturwissenschaften | – | ja | fertig | `fage/aufgaben-fage.js` |
| Digitale Kompetenzen | Diagramme und IT-Grundlagen | digital | ja | – | fertig | `shared/aufgaben-digital.js` |
| Konzentration | Zahlenreihen vergleichen | zahlenreihen | ja | ja | fertig | `shared/aufgaben-basis.js` |
| Konzentration | Koordinaten eingeben | koordinaten | ja | ja | fertig | `shared/aufgaben-basis.js` |
| Logik | Verbale Analogien | verbale | ja | ja | fertig | `shared/aufgaben-logik.js` |
| Logik | Figurale Analogien | figurale | ja | ja | fertig | `shared/aufgaben-logik.js` |
| Logik | Numerische Verarbeitung | numerisch | – | ja | fertig | `shared/aufgaben-basis.js` |
| Wahrnehmung | Fotos zusammensetzen | fotos | – | ja | fertig | `fage/aufgaben-fage.js` |
| Wahrnehmung | Räumliches Sehen | raeumlich | – | ja | fertig | `shared/aufgaben-logik.js` |

## Testformat einzelner Typen (Stand 10. Dezember 2026)

- **Piktogramme merken:** Lernteil 20 Piktogramme, 90 Sekunden. Abfrage 20 Piktogramme einzeln, 7 davon bekannt, 13 neu, je Ja oder Nein. Im Lernmodus optional Pause von 10, 20 oder 30 Minuten.
- **Rechtschreibung:** Ein Text mit 14 Zeilen, Zeilen einzeln, 8 Minuten. Pro Zeile höchstens ein Fehler: falsches Wort antippen und richtig schreiben oder «korrekt». Fehlerarten: Gross/Klein, Doppelkonsonant (komen), tz, ie, ck, Dehnungs-h, das/dass. Kandidaten pro Zeile mit Stufe, Prüfung mit Node-Skript (Wort genau einmal in der Zeile, kein Gross/Klein am Satzanfang).
- **Französisch Grammatik:** Ein Satz mit einer Lücke pro Aufgabe. Gesucht sind vor allem Präpositionen und Konjunktionen (Hinweis auf Deutsch in Klammern), seltener die weibliche Form (-e anhängen).
