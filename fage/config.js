/* Konfiguration: Fachfrau / Fachmann Gesundheit EFZ (FaGe)
   bereiche: Reihenfolge wie im Eignungstest. typen = fertige Aufgabentypen, geplant = folgen später.
   test: Ablauf der Testsimulation. Zeiten sind Schätzwerte. */
ET.app({
  id: 'fage',
  titel: 'FaGe Training',
  beruf: 'Fachfrau / Fachmann Gesundheit EFZ',
  akzent: '#00a86b',
  einleitung: 'Übe für den Eignungstest als Fachfrau oder Fachmann Gesundheit EFZ. Du kannst einzelne Aufgabentypen gezielt trainieren oder einen ganzen Test unter Zeitdruck simulieren.',
  bereiche: [
    { name: 'Merkfähigkeit', geplant: ['Piktogramme merken', 'Text merken'] },
    { name: 'Deutsch', geplant: ['Formulieren', 'Rechtschreibung', 'Grammatik', 'Textverständnis', 'Wortschatz'] },
    { name: 'Organisationsfähigkeit', geplant: ['Terminplanung'] },
    { name: 'Englisch', geplant: ['Grammatik', 'Kommunizieren', 'Wortschatz'] },
    { name: 'Vernetztes Denken', geplant: ['Unternehmensgeschichte'] },
    { name: 'Kurzzeitgedächtnis', typen: ['farben', 'zeichen'] },
    { name: 'Mathematik', typen: ['schaetzen', 'rechnen'] },
    { name: 'Naturwissenschaften', geplant: ['Grundwissen Biologie, Chemie, Physik'] },
    { name: 'Konzentration', typen: ['zahlenreihen', 'koordinaten'] },
    { name: 'Logik', typen: ['verbale', 'figurale', 'numerisch'] },
    { name: 'Wahrnehmung', typen: ['raeumlich'], geplant: ['Fotos zusammensetzen'] },
  ],
  test: [
    { typ: 'farben', aufgaben: 4, sekunden: 120, stufe: 2 },
    { typ: 'zeichen', aufgaben: 5, sekunden: 90, stufe: 2 },
    { typ: 'schaetzen', aufgaben: 6, sekunden: 180, stufe: 2 },
    { typ: 'rechnen', aufgaben: 5, sekunden: 300, stufe: 2 },
    { typ: 'zahlenreihen', aufgaben: 4, sekunden: 150, stufe: 2 },
    { typ: 'koordinaten', aufgaben: 2, sekunden: 60, stufe: 2 },
    { typ: 'verbale', aufgaben: 5, sekunden: 150, stufe: 2 },
    { typ: 'figurale', aufgaben: 5, sekunden: 180, stufe: 2 },
    { typ: 'numerisch', aufgaben: 4, sekunden: 180, stufe: 2 },
    { typ: 'raeumlich', aufgaben: 5, sekunden: 180, stufe: 2 },
  ],
  testHinweis: 'Die Zeitlimits sind Schätzwerte. Der echte Test enthält weitere Bereiche, die hier nach und nach ergänzt werden.',
});
