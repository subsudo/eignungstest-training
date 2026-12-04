# Aufgabentypen

Reihenfolge wie im Originaltest (Gesundheit und Soziales). Beispiele, Originaltexte und Lösungen stehen im lokalen Protokoll `referenz/Multicheck_Kontext_fuer_KI.md` und in den Screenshots `referenz/<Nr>_<Typ>/`. Inhalte nie übernehmen, nur Format und Schwierigkeit.

Stufen: 1 = Einstieg, 2 = wie im Test, 3 = schwieriger. Der Bereich Textschreiben wird bewusst weggelassen.

## Status

| Nr | Bereich | Aufgabentyp | id | Status | Art |
| --- | --- | --- | --- | --- | --- |
| 1 | Merkfähigkeit | Piktogramme merken (Lernteil am Anfang, Abfrage am Ende) | – | offen | Bilder (eigene SVG-Piktogramme) |
| 1 | Merkfähigkeit | Text merken (Lernteil am Anfang, Abfrage am Ende) | – | offen | Textbank |
| 2 | Deutsch | Formulieren | – | offen | Textbank |
| 2 | Deutsch | Rechtschreibung | – | offen | Textbank, Prüfung per Code |
| 2 | Deutsch | Grammatik | – | offen | Textbank |
| 2 | Deutsch | Textverständnis | – | offen | Textbank |
| 2 | Deutsch | Wortschatz | – | offen | Textbank |
| 3 | Organisationsfähigkeit | Terminplanung | terminplanung | fertig | Generator mit Solver |
| 4 | Englisch | Grammatik | – | offen | Textbank |
| 4 | Englisch | Kommunizieren | – | offen | Textbank |
| 4 | Englisch | Wortschatz | – | offen | Textbank |
| 5 | Vernetztes Denken | Unternehmensgeschichte | unternehmen | fertig | Generator |
| 6 | Kurzzeitgedächtnis | Farbkombination | farben | fertig | Generator |
| 6 | Kurzzeitgedächtnis | Zeichenkombination | zeichen | fertig | Generator |
| 7 | Mathematik | Schätzen | schaetzen | fertig | Generator |
| 7 | Mathematik | Rechnen | rechnen | fertig | Generator |
| 8 | Naturwissenschaften | Grundwissen | – | offen | Textbank (FaGe-nah: Biologie, Körper, Chemie) |
| 9 | Konzentration | Zahlenreihen vergleichen | zahlenreihen | fertig | Generator |
| 9 | Konzentration | Koordinaten | koordinaten | fertig | Generator |
| 10 | Logik | Verbale Analogien | verbale | fertig | Textbank (60 eigene Aufgaben) |
| 10 | Logik | Figurale Analogien | figurale | fertig | Generator mit SVG |
| 10 | Logik | Numerische Verarbeitung | numerisch | fertig | Generator |
| 11 | Wahrnehmung | Fotos zusammensetzen | – | offen | eigene Bilder/Illustrationen zerschneiden |
| 11 | Wahrnehmung | Räumliches Sehen | raeumlich | fertig | Generator mit SVG |

## Bauregeln (fertige Typen)

- **Farbkombination:** 6/8/10 Kreise (Stufe 1/2/3) aus rot, blau, schwarz, Anzeige 2.2/1.6/1.1 s nach Countdown 3-2-1. Nachklicken: 1 Klick rot, 2 blau, 3 schwarz, 4 leer. Immer eine Zeile, nie umbrechen. 1 Punkt, nur wenn alles stimmt.
- **Zeichenkombination:** Stufe 1: 4 verschiedene Buchstaben, Stufe 2: 6, Stufe 3: 7 Zeichen (oft Ziffern aus kleinem Satz wie 0/2/7). Anzeige 1.5/1.1/0.9 s. 8 Optionen: Ziel plus 7 Varianten durch Vertauschen, Verschieben oder Umkehren von Teilen.
- **Schätzen:** Rechnung mit ×, :, +, −. 6 Optionen aufsteigend: richtige Lösung plus Fehler in Grössenordnung (×10, :10) oder Endziffer. Lösungsweg: Ziffern ohne Nullen rechnen und Nullen zählen bzw. Endziffer und Grössenordnung prüfen.
- **Rechnen:** Grundrechnen (Stufe 1 + und −, Stufe 2 × und :, Stufe 3 Klammern, Punkt vor Strich), Terme (3x + 2x), Prozent (Rabatt, neuer Preis), Dezimalzahlen inkl. negativer ordnen (anklicken in Reihenfolge).
- **Zahlenreihen:** 6 Paare mit 7/9/11 Ziffern. Etwa 45 % gleich, sonst eine Ziffer durch ähnliche ersetzt (8/9, 6/8 …) oder ab Stufe 2 zwei Nachbarn vertauscht. 6 Punkte.
- **Koordinaten:** Raster 3×3/4×4/5×5, 8 Felder nacheinander, Eingabe X dann Y per Ziffernblock oder Tastatur. 8 Punkte.
- **Numerische Verarbeitung:** 3×3-Raster, 2 weisse Felder (zufällig), 2 Startzahlen 1 bis 9, danach 2/4/6 Operationen abwechselnd, Zwischenresultate immer 1 bis 9. Anzeige 1.5/1.15/0.9 s pro Zahl. Am Ende «?» in einem Feld, Antwort 1 bis 9.

## Bauregeln (offene Typen)

- **Formulieren:** Satzanfang plus 4 Satzenden im Dropdown, nur eines passt zu Grammatik (Konjunktion) und Sinn. Dazu Kurztexte mit 4 Lücken. Ablenker: falsche Konjunktion, falscher Sinn, gehobenes Unsinnwort.
- **Rechtschreibung:** Text mit 8 Zeilen, in 5 bis 6 Zeilen genau ein Fehler. Falsches Wort antippen und korrigieren oder «korrekt». Fehlerarten: Dehnung, Doppelkonsonant, das/dass, Gross-/Kleinschreibung, häufige Fehlerwörter (nämlich, eigentlich).
- **Grammatik:** Sätze mit Lücke: Wort fehlt, Wort falsch (Kasus, Verbform) oder «korrekt». Ein Wort pro Lücke.
- **Textverständnis:** kurzer Sachtext, je 4 Aussagen, 1 bis 2 richtig. Ablenker ändern genau ein Detail (Zahl, Ort, Begriff).
- **Wortschatz:** Lückensatz mit 6 Optionen (Synonym, Gegenteil, «bedeutet nicht»), teils «Keine der Antworten ist richtig».
- **Terminplanung:** Wochenplan Mo bis Fr, 8 bis 17 Uhr. Regeln: Beginn zur vollen Stunde, keine Überschneidung, Mittagspause 12 bis 13 frei, nur Termine über 4 h dürfen über 2 Tage gehen. 7 bis 8 fixe Termine, 4 bis 5 zu planende mit Einschränkungen («erst nach Mittwoch», «zwingend Mittwoch», «vormittags»). Solver garantiert genau eine Lösung. Bedienung auf dem Handy ohne Drag and Drop möglich (Termin antippen, dann Startfeld antippen).
- **Englisch:** Grammatik wie Deutsch (Präpositionen, Relativpronomen, Reflexivpronomen, Gerundium, Komparativ, used to). Kommunizieren: Chat-Situation mit 4 Antworten. Wortschatz: 6 Optionen.
- **Unternehmensgeschichte:** Kurztext (Gründung, Funktionen) plus Tabelle (Umsatz, Pensum). Organigramm füllen, dazu 3 Fragen, die Text und Tabelle kombinieren.
- **Naturwissenschaften:** Faktenfrage mit 4 Optionen, Ablenker aus derselben Kategorie. Für FaGe passend: Körper, Blut, Organe, Hygiene, einfache Chemie und Physik.
- **Verbale Analogien:** A verhält sich zu B wie C zu ?, 5 Optionen. Ablenker passen zu C, aber nicht zur Beziehung.
- **Figurale Analogien:** A : B = C : ?, 6 Bilder. Zwei Merkmale ändern sich (Grösse, Füllung, Form, Spiegelung, Innenfigur). Jede falsche Option verletzt genau ein Merkmal. Als SVG generieren.
- **Fotos zusammensetzen:** Bild in 2×3 oder 3×3 Teile, ein Teil vorgegeben, Teilnummern eintragen. Eigene oder freie Bilder bzw. generierte Illustrationen.
- **Räumliches Sehen:** 3 bis 4 farbige Formen auf einem Brett, oben Seitenansicht, unten Draufsicht mit 8 Pfeilen. Richtige Blickrichtung wählen; Verdeckung beachten. Als SVG generieren.
- **Merkfähigkeit:** Lernteil ganz am Anfang der Testsimulation (12 Piktogramme, ein kurzer Sachtext), Abfrage ganz am Ende (Ja/Nein für Piktogramme, Einfachauswahl für Textfragen). Im Lernmodus: Lernteil, dann eine kurze Ablenkungsaufgabe, dann Abfrage.
