/* Konfiguration: Kauffrau / Kaufmann EFZ (KV)
   Nutzt die berufsunabhängigen Aufgabentypen aus shared/ gemeinsam mit FaGe.
   Berufsspezifische KV-Typen und genaue Reihenfolge werden nach Auswertung von referenz/kv/ ergänzt. */
ET.app({
  id: 'kv',
  titel: 'KV Training',
  beruf: 'Kauffrau / Kaufmann EFZ',
  akzent: '#1f4fd6',
  einleitung: 'Übe für den Eignungstest als Kauffrau oder Kaufmann EFZ. Du kannst einzelne Aufgabentypen gezielt trainieren oder einen ganzen Test unter Zeitdruck simulieren.',
  bereiche: [
    { name: 'Merkfähigkeit', geplant: ['Piktogramme merken', 'Text merken'] },
    { name: 'Deutsch', geplant: ['Formulieren', 'Rechtschreibung', 'Grammatik', 'Textverständnis', 'Wortschatz'] },
    { name: 'Organisationsfähigkeit', typen: ['terminplanung'] },
    { name: 'Englisch', geplant: ['Grammatik', 'Kommunizieren', 'Wortschatz'] },
    { name: 'Vernetztes Denken', typen: ['unternehmen'] },
    { name: 'Kurzzeitgedächtnis', typen: ['farben', 'zeichen'] },
    { name: 'Mathematik', typen: ['schaetzen', 'rechnen'] },
    { name: 'Konzentration', typen: ['zahlenreihen', 'koordinaten'] },
    { name: 'Logik', typen: ['verbale', 'figurale', 'numerisch'] },
    { name: 'Wahrnehmung', typen: ['raeumlich'], geplant: ['Fotos zusammensetzen'] },
  ],
  test: [
    { typ: 'terminplanung', aufgaben: 1, sekunden: 300, stufe: 2 },
    { typ: 'unternehmen', aufgaben: 1, sekunden: 240, stufe: 2 },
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
  testHinweis: 'Die Zeitlimits sind Schätzwerte. Weitere kaufmännische Bereiche werden laufend ergänzt.',
});
