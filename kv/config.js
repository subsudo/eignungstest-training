/* Konfiguration: Kauffrau / Kaufmann EFZ (KV · Wirtschaft und Administration)
   Reihenfolge gemäss Eignungstest Wirtschaft und Administration.
   Allgemeine Typen kommen aus shared/ und werden mit FaGe geteilt. */
ET.app({
  id: 'kv',
  titel: 'KV Training',
  beruf: 'Kauffrau / Kaufmann EFZ',
  akzent: '#1f4fd6',
  einleitung: 'Übe für den Eignungstest als Kauffrau oder Kaufmann EFZ (Wirtschaft und Administration). Du kannst einzelne Aufgabentypen gezielt trainieren oder einen ganzen Test unter Zeitdruck simulieren.',
  bereiche: [
    { name: 'Merkfähigkeit', geplant: ['Piktogramme merken', 'Text merken'] },
    { name: 'Deutsch', geplant: ['Rechtschreibung', 'Grammatik', 'Textverständnis', 'Wortschatz'] },
    { name: 'Englisch', geplant: ['Grammatik', 'Kommunizieren', 'Wortschatz'] },
    { name: 'Organisationsfähigkeit', typen: ['terminplanung'] },
    { name: 'Französisch', geplant: ['Grammatik', 'Kommunizieren', 'Wortschatz'] },
    { name: 'Vernetztes Denken', typen: ['unternehmen'] },
    { name: 'Mathematik', typen: ['schaetzen', 'rechnen'] },
    { name: 'Logik', typen: ['verbale', 'figurale'] },
    { name: 'Digitale Kompetenzen', geplant: ['Diagramme und Grundlagen'] },
    { name: 'Konzentration', typen: ['zahlenreihen', 'koordinaten'] },
  ],
  test: [
    { typ: 'terminplanung', aufgaben: 1, sekunden: 300, stufe: 2 },
    { typ: 'unternehmen', aufgaben: 1, sekunden: 240, stufe: 2 },
    { typ: 'schaetzen', aufgaben: 6, sekunden: 180, stufe: 2 },
    { typ: 'rechnen', aufgaben: 5, sekunden: 300, stufe: 2 },
    { typ: 'verbale', aufgaben: 5, sekunden: 150, stufe: 2 },
    { typ: 'figurale', aufgaben: 5, sekunden: 180, stufe: 2 },
    { typ: 'zahlenreihen', aufgaben: 4, sekunden: 150, stufe: 2 },
    { typ: 'koordinaten', aufgaben: 2, sekunden: 60, stufe: 2 },
  ],
  testHinweis: 'Die Zeitlimits sind Schätzwerte. Weitere Bereiche für Wirtschaft und Administration (Sprachen, Merkfähigkeit, Digitale Kompetenzen) folgen laufend.',
});
