/* Aufgabentypen für Logik und Wahrnehmung (Phase 3):
   - Verbale Analogien (id: 'verbale')
   - Figurale Analogien (id: 'figurale', SVG-Generator)
   - Räumliches Sehen (id: 'raeumlich', 3D-zu-2D-SVG-Generator mit Verdeckung)
   Alle Inhalte sind eigenständig erstellt; jede Aufgabe hat genau eine richtige Lösung. */
(function () {
  'use strict';
  const { h, rnd, pick, shuffle, esc } = ET;

  /* =========================================================================
     1. LOGIK: VERBALE ANALOGIEN
     ========================================================================= */
  const VERBAL_BANK = {
    1: [
      { a: 'Tag', b: 'Nacht', c: 'Sommer', r: 'Winter', d: ['Sonne', 'Hitze', 'Frühling', 'Herbst'],
        weg: 'Tag und Nacht sind Gegenteile. Das Gegenteil von Sommer ist Winter.' },
      { a: 'Bäcker', b: 'Brot', c: 'Schneiderin', r: 'Kleid', d: ['Nadel', 'Faden', 'Schere', 'Stoff'],
        weg: 'Der Bäcker stellt Brot her. Die Schneiderin stellt ein Kleid her (Nadel und Stoff sind Werkzeug oder Material).' },
      { a: 'Auge', b: 'sehen', c: 'Ohr', r: 'hören', d: ['Lärm', 'Musik', 'Kopf', 'sprechen'],
        weg: 'Mit dem Auge kann man sehen. Mit dem Ohr kann man hören.' },
      { a: 'Buch', b: 'Seite', c: 'Leiter', r: 'Sprosse', d: ['Holz', 'Höhe', 'Wand', 'steigen'],
        weg: 'Ein Buch besteht aus vielen Seiten. Eine Leiter besteht aus vielen Sprossen.' },
      { a: 'Fisch', b: 'Wasser', c: 'Vogel', r: 'Luft', d: ['Flügel', 'Feder', 'Nest', 'Baum'],
        weg: 'Der Fisch bewegt sich im Wasser fort. Der Vogel bewegt sich in der Luft fort.' },
      { a: 'kalt', b: 'Eis', c: 'heiss', r: 'Feuer', d: ['Ofen', 'Sommer', 'Wasser', 'Dampf'],
        weg: 'Eis ist ein typisches Beispiel für etwas Kaltes. Feuer ist ein typisches Beispiel für etwas Heisses.' },
      { a: 'Lehrerin', b: 'Schule', c: 'Ärztin', r: 'Spital', d: ['Rezept', 'Spritze', 'Krankheit', 'Patient'],
        weg: 'Die Lehrerin arbeitet in der Schule. Die Ärztin arbeitet im Spital.' },
      { a: 'Apfel', b: 'Frucht', c: 'Karotte', r: 'Gemüse', d: ['Garten', 'orange', 'Suppe', 'Wurzel'],
        weg: 'Ein Apfel gehört zur Gruppe Frucht. Eine Karotte gehört zur Gruppe Gemüse.' },
      { a: 'Messer', b: 'schneiden', c: 'Besen', r: 'wischen', d: ['Staub', 'Boden', 'Stiel', 'putzen'],
        weg: 'Die genaue Tätigkeit mit dem Messer ist schneiden. Mit dem Besen tut man wischen.' },
      { a: 'Finger', b: 'Hand', c: 'Zehe', r: 'Fuss', d: ['Schuh', 'Bein', 'Nagel', 'Socken'],
        weg: 'Der Finger ist ein Teil der Hand. Die Zehe ist ein Teil des Fusses.' },
      { a: 'kaufen', b: 'verkaufen', c: 'geben', r: 'nehmen', d: ['schenken', 'behalten', 'tauschen', 'zahlen'],
        weg: 'Kaufen und verkaufen sind gegensätzliche Handlungen. Das Gegenteil von geben ist nehmen.' },
      { a: 'Auto', b: 'Strasse', c: 'Zug', r: 'Schiene', d: ['Bahnhof', 'Wagen', 'Lokomotive', 'Billett'],
        weg: 'Ein Auto fährt auf der Strasse. Ein Zug fährt auf der Schiene.' },
      { a: 'Handschuh', b: 'Hand', c: 'Mütze', r: 'Kopf', d: ['Wolle', 'Winter', 'Haar', 'Ohr'],
        weg: 'Der Handschuh wird an der Hand getragen. Die Mütze wird auf dem Kopf getragen.' },
      { a: 'Biene', b: 'Honig', c: 'Kuh', r: 'Milch', d: ['Wiese', 'Stall', 'Gras', 'Kalb'],
        weg: 'Die Biene liefert Honig. Die Kuh liefert Milch.' },
      { a: 'Hammer', b: 'Nagel', c: 'Schraubenzieher', r: 'Schraube', d: ['Brett', 'Werkzeug', 'Zange', 'Bohrer'],
        weg: 'Mit dem Hammer schlägt man einen Nagel ein. Mit dem Schraubenzieher dreht man eine Schraube.' },
      { a: 'Anfang', b: 'Ende', c: 'Start', r: 'Ziel', d: ['Rennen', 'Weg', 'Pause', 'Sieg'],
        weg: 'Anfang und Ende bilden ein Paar aus Beginn und Abschluss. Zu Start passt Ziel.' },
      { a: 'Baum', b: 'Wald', c: 'Blume', r: 'Wiese', d: ['Blatt', 'Vase', 'Duft', 'Garten'],
        weg: 'Viele Bäume zusammen bilden einen Wald. Viele Blumen zusammen wachsen auf einer Wiese.' },
      { a: 'Durst', b: 'trinken', c: 'Müdigkeit', r: 'schlafen', d: ['Bett', 'Nacht', 'gähnen', 'Kaffee'],
        weg: 'Gegen Durst hilft trinken. Gegen Müdigkeit hilft schlafen.' },
      { a: 'Schlüssel', b: 'Schloss', c: 'Knopf', r: 'Knopfloch', d: ['Jacke', 'Faden', 'Nadel', 'Ärmel'],
        weg: 'Der Schlüssel passt genau ins Schloss. Der Knopf passt genau ins Knopfloch.' },
      { a: 'Stift', b: 'schreiben', c: 'Pinsel', r: 'malen', d: ['Farbe', 'Bild', 'Papier', 'Kunst'],
        weg: 'Mit dem Stift kann man schreiben. Mit dem Pinsel kann man malen.' },
    ],
    2: [
      { a: 'Waage', b: 'Gewicht', c: 'Thermometer', r: 'Temperatur', d: ['Fieber', 'Quecksilber', 'Kälte', 'Wetter'],
        weg: 'Die Waage misst das Gewicht. Das Thermometer misst die Temperatur.' },
      { a: 'Wolle', b: 'Pullover', c: 'Mehl', r: 'Teig', d: ['Mühle', 'Korn', 'Bäcker', 'Ofen'],
        weg: 'Aus Wolle wird ein Pullover gemacht. Aus Mehl wird Teig gemacht.' },
      { a: 'flüstern', b: 'schreien', c: 'kriechen', r: 'rennen', d: ['gehen', 'liegen', 'springen', 'stolpern'],
        weg: 'Flüstern ist sehr leise, schreien sehr laut. Kriechen ist sehr langsam, rennen sehr schnell.' },
      { a: 'Saat', b: 'Ernte', c: 'Frage', r: 'Antwort', d: ['Wissen', 'Prüfung', 'Zweifel', 'Gespräch'],
        weg: 'Auf die Saat folgt am Ende die Ernte. Auf eine Frage folgt die Antwort.' },
      { a: 'Kompass', b: 'Richtung', c: 'Uhr', r: 'Zeit', d: ['Zeiger', 'Stunde', 'Wecker', 'Zifferblatt'],
        weg: 'Der Kompass zeigt die Richtung an. Die Uhr zeigt die Zeit an.' },
      { a: 'Rinde', b: 'Baum', c: 'Schale', r: 'Banane', d: ['Kern', 'gelb', 'Obst', 'schälen'],
        weg: 'Die Rinde ist die äussere Hülle des Baums. Die Schale ist die äussere Hülle der Banane.' },
      { a: 'Regenschirm', b: 'Regen', c: 'Sonnencreme', r: 'Sonnenbrand', d: ['Sommer', 'Strand', 'Haut', 'Hitze'],
        weg: 'Ein Regenschirm schützt vor Regen. Sonnencreme schützt vor Sonnenbrand.' },
      { a: 'Dirigent', b: 'Orchester', c: 'Kapitänin', r: 'Mannschaft', d: ['Schiff', 'Hafen', 'Meer', 'Steuer'],
        weg: 'Der Dirigent leitet das Orchester. Die Kapitänin leitet die Mannschaft.' },
      { a: 'Eiche', b: 'Baum', c: 'Forelle', r: 'Fisch', d: ['Fluss', 'Angler', 'Wasser', 'Flosse'],
        weg: 'Eine Eiche ist eine Art von Baum. Eine Forelle ist eine Art von Fisch.' },
      { a: 'Bibliothek', b: 'Bücher', c: 'Museum', r: 'Kunstwerke', d: ['Eintritt', 'Führung', 'Gebäude', 'Besucher'],
        weg: 'In einer Bibliothek werden Bücher aufbewahrt und gezeigt. In einem Museum sind es Kunstwerke.' },
      { a: 'Funke', b: 'Brand', c: 'Keim', r: 'Pflanze', d: ['Erde', 'Samen', 'Wurzel', 'Wachstum'],
        weg: 'Aus einem kleinen Funken entsteht ein Brand. Aus einem kleinen Keim entsteht eine Pflanze.' },
      { a: 'Dach', b: 'Haus', c: 'Deckel', r: 'Topf', d: ['Küche', 'Suppe', 'Griff', 'Pfanne'],
        weg: 'Das Dach schliesst das Haus nach oben ab. Der Deckel schliesst den Topf nach oben ab.' },
      { a: 'Arzt', b: 'Diagnose', c: 'Richterin', r: 'Urteil', d: ['Gesetz', 'Gericht', 'Anwalt', 'Beweis'],
        weg: 'Der Arzt kommt nach der Prüfung zu einer Diagnose. Die Richterin kommt zu einem Urteil.' },
      { a: 'Stau', b: 'Verspätung', c: 'Training', r: 'Fortschritt', d: ['Sport', 'Schweiss', 'Verein', 'Wettkampf'],
        weg: 'Ein Stau verursacht eine Verspätung (Ursache und Wirkung). Training führt zu Fortschritt.' },
      { a: 'Tinte', b: 'Füllfeder', c: 'Benzin', r: 'Motor', d: ['Tankstelle', 'Auto', 'Strasse', 'Abgas'],
        weg: 'Tinte ist der Betriebsstoff für die Füllfeder. Benzin ist der Betriebsstoff für den Motor.' },
      { a: 'Hafen', b: 'Schiff', c: 'Flughafen', r: 'Flugzeug', d: ['Pilot', 'Wolke', 'Koffer', 'Startbahn'],
        weg: 'Im Hafen legen Schiffe an und ab. Am Flughafen starten und landen Flugzeuge.' },
      { a: 'Skalpell', b: 'Chirurgin', c: 'Kelle', r: 'Maurer', d: ['Mörtel', 'Stein', 'Baustelle', 'Wand'],
        weg: 'Das Skalpell ist das typische Werkzeug der Chirurgin. Die Kelle ist das typische Werkzeug des Maurers.' },
      { a: 'warm', b: 'heiss', c: 'kühl', r: 'eiskalt', d: ['Winter', 'lauwarm', 'mild', 'frisch'],
        weg: 'Heiss ist eine Steigerung von warm. Eiskalt ist die entsprechende Steigerung von kühl.' },
      { a: 'Wurzel', b: 'Pflanze', c: 'Fundament', r: 'Gebäude', d: ['Beton', 'Keller', 'Boden', 'Mauer'],
        weg: 'Die Wurzel gibt der Pflanze Halt im Boden. Das Fundament gibt dem Gebäude Halt im Boden.' },
      { a: 'Apotheke', b: 'Medikament', c: 'Metzgerei', r: 'Wurst', d: ['Messer', 'Kühlraum', 'Tier', 'Laden'],
        weg: 'In der Apotheke kauft man ein Medikament. In der Metzgerei kauft man Wurst.' },
    ],
    3: [
      { a: 'Symptom', b: 'Krankheit', c: 'Rauch', r: 'Feuer', d: ['Asche', 'Geruch', 'Kamin', 'Nebel'],
        weg: 'Ein Symptom ist ein äusseres Anzeichen für eine Krankheit. Rauch ist ein äusseres Anzeichen für Feuer.' },
      { a: 'Vertrag', b: 'Unterschrift', c: 'Brief', r: 'Briefmarke', d: ['Kuvert', 'Post', 'Adresse', 'Absender'],
        weg: 'Erst die Unterschrift macht den Vertrag gültig. Erst die Briefmarke macht den Brief versandbereit.' },
      { a: 'Dürre', b: 'Regen', c: 'Finsternis', r: 'Licht', d: ['Nacht', 'Schatten', 'Stern', 'Angst'],
        weg: 'Dürre entsteht durch das Fehlen von Regen. Finsternis entsteht durch das Fehlen von Licht.' },
      { a: 'Skizze', b: 'Gemälde', c: 'Entwurf', r: 'Bauwerk', d: ['Architektin', 'Plan', 'Stift', 'Baustelle'],
        weg: 'Die Skizze ist die Vorstufe zum fertigen Gemälde. Der Entwurf ist die Vorstufe zum fertigen Bauwerk.' },
      { a: 'Chronik', b: 'Vergangenheit', c: 'Prognose', r: 'Zukunft', d: ['Wetter', 'Wissenschaft', 'Gegenwart', 'Statistik'],
        weg: 'Eine Chronik beschreibt die Vergangenheit. Eine Prognose sagt die Zukunft voraus.' },
      { a: 'Bremse', b: 'Verzögerung', c: 'Gaspedal', r: 'Beschleunigung', d: ['Geschwindigkeit', 'Motor', 'Auto', 'Fuss'],
        weg: 'Die Bremse bewirkt eine Verzögerung. Das Gaspedal bewirkt eine Beschleunigung.' },
      { a: 'Hygiene', b: 'Infektion', c: 'Impfung', r: 'Erkrankung', d: ['Spritze', 'Arzt', 'Abwehr', 'Gesundheit'],
        weg: 'Hygiene beugt einer Infektion vor. Eine Impfung beugt einer Erkrankung vor.' },
      { a: 'Partitur', b: 'Musiker', c: 'Rezept', r: 'Köchin', d: ['Zutat', 'Gericht', 'Küche', 'Gewürz'],
        weg: 'Die Partitur ist die schriftliche Anleitung für den Musiker. Das Rezept ist die schriftliche Anleitung für die Köchin.' },
      { a: 'Monolog', b: 'allein', c: 'Dialog', r: 'zu zweit', d: ['Sprache', 'Streit', 'Bühne', 'laut'],
        weg: 'Ein Monolog wird allein gesprochen. Ein Dialog wird zu zweit geführt.' },
      { a: 'Sparsamkeit', b: 'Geiz', c: 'Mut', r: 'Leichtsinn', d: ['Angst', 'Stärke', 'Gefahr', 'Tapferkeit'],
        weg: 'Geiz ist die übertriebene, negative Form von Sparsamkeit. Leichtsinn ist die übertriebene Form von Mut.' },
      { a: 'Insel', b: 'Wasser', c: 'Oase', r: 'Wüste', d: ['Palme', 'Sand', 'Quelle', 'Hitze'],
        weg: 'Eine Insel ist ringsum von Wasser umgeben. Eine Oase ist ringsum von Wüste umgeben.' },
      { a: 'Lehrling', b: 'Meisterin', c: 'Anfänger', r: 'Expertin', d: ['Kurs', 'Wissen', 'Übung', 'Prüfung'],
        weg: 'Vom Lehrling zur Meisterin zeigt den Weg von wenig zu grosser Erfahrung. Zu Anfänger passt Expertin.' },
      { a: 'Staudamm', b: 'Fluss', c: 'Filter', r: 'Luft', d: ['Staub', 'Maschine', 'Netz', 'Reinigung'],
        weg: 'Ein Staudamm reguliert oder hält den Fluss zurück. Ein Filter hält Stoffe in der Luft zurück.' },
      { a: 'Echo', b: 'Schall', c: 'Spiegelbild', r: 'Licht', d: ['Glas', 'Gesicht', 'Schatten', 'Auge'],
        weg: 'Ein Echo entsteht durch zurückgeworfenen Schall. Ein Spiegelbild entsteht durch zurückgeworfenes Licht.' },
      { a: 'Quittung', b: 'Zahlung', c: 'Zeugnis', r: 'Leistung', d: ['Schule', 'Note', 'Prüfung', 'Abschluss'],
        weg: 'Die Quittung bestätigt eine erfolgte Zahlung. Das Zeugnis bestätigt eine erbrachte Leistung.' },
      { a: 'Kompromiss', b: 'Konflikt', c: 'Verband', r: 'Wunde', d: ['Blut', 'Pflaster', 'Schmerz', 'Pflege'],
        weg: 'Ein Kompromiss hilft, einen Konflikt zu lösen. Ein Verband hilft, eine Wunde zu versorgen.' },
      { a: 'Inhaltsverzeichnis', b: 'Buch', c: 'Speisekarte', r: 'Restaurant', d: ['Gericht', 'Preis', 'Küche', 'Kellner'],
        weg: 'Das Inhaltsverzeichnis listet auf, was es im Buch gibt. Die Speisekarte listet auf, was es im Restaurant gibt.' },
      { a: 'Mikroskop', b: 'Zelle', c: 'Fernrohr', r: 'Stern', d: ['Himmel', 'Linse', 'Nacht', 'Ferne'],
        weg: 'Mit dem Mikroskop macht man sehr kleine Zellen sichtbar. Mit dem Fernrohr macht man ferne Sterne sichtbar.' },
      { a: 'Kaution', b: 'Sicherheit', c: 'Garantie', r: 'Vertrauen', d: ['Vertrag', 'Reparatur', 'Kauf', 'Mangel'],
        weg: 'Eine Kaution dient als Sicherheit. Eine Garantie schafft Vertrauen beim Kauf.' },
      { a: 'Ader', b: 'Blut', c: 'Kabel', r: 'Strom', d: ['Stecker', 'Kupfer', 'Lampe', 'Spannung'],
        weg: 'Durch eine Ader fliesst Blut. Durch ein Kabel fliesst Strom.' },
    ],
  };

  let verbalUsed = { 1: [], 2: [], 3: [] };
  function pickVerbal(lvl) {
    const bank = VERBAL_BANK[lvl] || VERBAL_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !verbalUsed[lvl].includes(i));
    if (!avail.length) {
      verbalUsed[lvl] = [];
      avail = bank.map((_, i) => i);
    }
    const idx = pick(avail);
    verbalUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'verbale',
    bereich: 'Logik',
    name: 'Verbale Analogien',
    kurz: 'Wortbeziehungen erkennen und auf ein neues Wortpaar übertragen.',
    info: 'Die ersten zwei Wörter stehen in einer bestimmten Beziehung zueinander. Finde heraus, welches der fünf Wörter unten genauso zum dritten Wort passt.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = pickVerbal(ctx.level);
      const opts = shuffle([q.r, ...q.d]);
      const ui = h('div', { class: 'ui' },
        h('div', { class: 'verbal-eq' },
          h('div', { class: 've-row' },
            h('span', { class: 've-word' }, q.a),
            h('span', { class: 've-rel' }, 'verhält sich zu'),
            h('span', { class: 've-word' }, q.b)),
          h('div', { class: 've-row' },
            h('span', { class: 've-word' }, q.c),
            h('span', { class: 've-rel' }, 'wie zu'),
            h('span', { class: 've-word ve-q' }, '?'))));
      stage.append(ui);
      const idx = await ET.choose(ui, opts, ctx);
      const ok = opts[idx] === q.r;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">${esc(q.a)} : ${esc(q.b)} = ${esc(q.c)} : <strong>${esc(q.r)}</strong>${ok ? '' : ` · deine Wahl: ${esc(opts[idx])}`}</p>`,
        weg: q.weg,
      };
    },
  });

  /* =========================================================================
     2. LOGIK: FIGURALE ANALOGIEN (SVG-GENERATOR)
     ========================================================================= */
  let svgUid = 1;
  const FILLS = ['white', 'black', 'hatch'];
  const FILL_DE = { white: 'weiss', black: 'schwarz', hatch: 'schraffiert' };
  const SIZE_DE = { small: 'klein', large: 'gross' };
  const DIR_SHAPES = ['triangle', 'semi', 'flag', 'chevron'];
  const SYM_SHAPES = ['circle', 'square', 'diamond', 'hex'];
  const ALL_SHAPES = [...SYM_SHAPES, ...DIR_SHAPES];
  const STRETCH_PAIR = { circle: 'ellipse', ellipse: 'circle', square: 'rect', rect: 'square' };
  const ROUND_PAIR = { circle: 'square', square: 'circle', ellipse: 'rect', rect: 'ellipse' };
  const INNERS = ['none', 'dot', 'ring', 'cross'];

  function normRot(shape, rot) {
    const r = ((rot % 360) + 360) % 360;
    if (shape === 'circle' || shape === 'square' || shape === 'diamond' || shape === 'hex') return 0;
    if (shape === 'ellipse' || shape === 'rect') return r % 180;
    return r;
  }

  function figSig(f) {
    return [f.shape, f.size, f.fill, normRot(f.shape, f.rot), f.inner, f.count].join('|');
  }

  function shapeSvg(shape, r, fillAttr) {
    const sw = 2.6;
    const stroke = '#0a0a0a';
    if (shape === 'circle') {
      return `<circle cx="0" cy="0" r="${r}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    if (shape === 'ellipse') {
      return `<ellipse cx="0" cy="0" rx="${(r * 0.56).toFixed(1)}" ry="${(r * 1.12).toFixed(1)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    if (shape === 'square') {
      const s = (r * 1.72).toFixed(1);
      const o = (-r * 0.86).toFixed(1);
      return `<rect x="${o}" y="${o}" width="${s}" height="${s}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    if (shape === 'rect') {
      const w = (r * 0.96).toFixed(1);
      const ht = (r * 2.08).toFixed(1);
      return `<rect x="${(-w / 2).toFixed(1)}" y="${(-ht / 2).toFixed(1)}" width="${w}" height="${ht}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    if (shape === 'diamond') {
      const pts = `0,${-r} ${r},0 0,${r} ${-r},0`;
      return `<polygon points="${pts}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`;
    }
    if (shape === 'hex') {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const ang = (Math.PI / 3) * i - Math.PI / 2;
        return `${(Math.cos(ang) * r).toFixed(1)},${(Math.sin(ang) * r).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    if (shape === 'triangle') {
      const pts = `0,${(-r * 1.05).toFixed(1)} ${(r * 0.95).toFixed(1)},${(r * 0.82).toFixed(1)} ${(-r * 0.95).toFixed(1)},${(r * 0.82).toFixed(1)}`;
      return `<polygon points="${pts}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`;
    }
    if (shape === 'semi') {
      const rr = (r * 0.98).toFixed(1);
      const y = (r * 0.42).toFixed(1);
      return `<path d="M ${-rr},${y} A ${rr},${rr} 0 0 1 ${rr},${y} Z" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}"/>`;
    }
    if (shape === 'flag') {
      const w = r * 0.85, ht = r * 0.92;
      const pts = `${-w},${-ht} ${w},${-ht * 0.28} ${-w * 0.05},${ht * 0.22} ${-w * 0.05},${ht} ${-w},${ht}`;
      return `<polygon points="${pts}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`;
    }
    /* chevron (Pfeilspitze nach oben) */
    const w = r * 0.92, ht = r * 0.95;
    const pts = `0,${-ht} ${w},${ht * 0.85} 0,${ht * 0.25} ${-w},${ht * 0.85}`;
    return `<polygon points="${pts}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`;
  }

  function innerSvg(inner, fill, r) {
    if (inner === 'none') return '';
    const inv = fill === 'black' ? '#ffffff' : '#0a0a0a';
    const ir = Math.max(4.5, r * 0.24);
    if (inner === 'dot') {
      return `<circle cx="0" cy="0" r="${ir.toFixed(1)}" fill="${inv}"/>`;
    }
    if (inner === 'ring') {
      return `<circle cx="0" cy="0" r="${(ir * 1.15).toFixed(1)}" fill="${fill === 'black' ? '#0a0a0a' : '#ffffff'}" stroke="${inv}" stroke-width="2.4"/>`;
    }
    if (inner === 'cross') {
      const c = (ir * 1.25).toFixed(1);
      return `<g stroke="${inv}" stroke-width="2.6" stroke-linecap="square"><line x1="${-c}" y1="0" x2="${c}" y2="0"/><line x1="0" y1="${-c}" x2="0" y2="${c}"/></g>`;
    }
    return '';
  }

  function renderFigSvg(fig) {
    const id = 'p' + (svgUid++);
    const defs = fig.fill === 'hatch'
      ? `<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#ffffff"/><line x1="0" y1="0" x2="0" y2="7" stroke="#0a0a0a" stroke-width="2.2"/></pattern></defs>`
      : '';
    const fillAttr = fig.fill === 'black' ? '#0a0a0a' : fig.fill === 'hatch' ? `url(#${id})` : '#ffffff';
    const baseR = fig.size === 'large' ? 32 : 19;
    const r = fig.count === 2 ? Math.round(baseR * 0.64) : baseR;
    const rot = normRot(fig.shape, fig.rot);
    const centers = fig.count === 2 ? [[29, 50], [71, 50]] : [[50, 50]];
    const items = centers.map(([cx, cy]) =>
      `<g transform="translate(${cx},${cy}) rotate(${rot})">${shapeSvg(fig.shape, r, fillAttr)}${innerSvg(fig.inner, fig.fill, r)}</g>`
    ).join('');
    return `<svg class="fig-svg" viewBox="0 0 100 100" aria-hidden="true">${defs}${items}</svg>`;
  }

  function genFigurale(lvl) {
    /* Regelfamilien: Jede Aufgabe kombiniert 2 (Stufe 1-2) oder 2-3 (Stufe 3) klar sichtbare Änderungen. */
    const families = lvl === 1
      ? ['size_fill', 'rot_fill', 'inner_fill', 'count_fill', 'size_inner']
      : lvl === 2
        ? ['size_fill', 'rot_fill', 'rot_size', 'inner_fill', 'count_size', 'stretch_fill', 'rot_inner']
        : ['rot_size_fill', 'rot_inner_fill', 'stretch_fill_inner', 'round_size_fill', 'count_rot_fill', 'rot_size_inner'];

    for (let attempt = 0; attempt < 80; attempt++) {
      const fam = pick(families);
      const useDir = fam.includes('rot');
      const useStretch = fam.includes('stretch');
      const useRound = fam.includes('round');

      let sA, sC;
      if (useStretch) {
        const pair = shuffle(['circle', 'square']);
        sA = pair[0]; sC = pair[1];
      } else if (useRound) {
        const pair = shuffle([['circle', 'square'], ['ellipse', 'rect']]);
        sA = pair[0][0]; sC = pair[0][1];
        if (Math.random() < 0.5) [sA, sC] = [sC, sA];
      } else if (useDir) {
        [sA, sC] = shuffle(DIR_SHAPES).slice(0, 2);
      } else {
        [sA, sC] = shuffle(ALL_SHAPES).slice(0, 2);
      }

      const f1 = pick(FILLS);
      const f2 = pick(FILLS.filter((x) => x !== f1));
      const f3 = FILLS.find((x) => x !== f1 && x !== f2);
      const sz1 = pick(['small', 'large']);
      const sz2 = sz1 === 'small' ? 'large' : 'small';
      const r1 = useDir ? pick([0, 90, 180, 270]) : 0;
      const rStep = lvl === 1 ? 180 : pick([90, 180, 270]);
      const rC = useDir ? pick([0, 90, 180, 270]) : 0;
      const in1 = pick(['none', 'dot', 'cross']);
      const in2 = pick(INNERS.filter((x) => x !== in1));
      const cnt1 = pick([1, 2]);
      const cnt2 = cnt1 === 1 ? 2 : 1;

      const A = { shape: sA, size: sz1, fill: f1, rot: r1, inner: fam.includes('inner') ? in1 : 'none', count: fam.includes('count') ? cnt1 : 1 };
      /* C startet mit derselben relevanten Ausgangslage (oder klar tauschbar), damit Regel A->B eindeutig ablesbar ist */
      const C = {
        shape: sC,
        size: fam.includes('size') ? (Math.random() < 0.5 ? sz1 : sz2) : pick(['small', 'large']),
        fill: fam.includes('fill') ? (Math.random() < 0.45 ? f2 : f1) : pick(FILLS),
        rot: useDir ? rC : 0,
        inner: fam.includes('inner') ? in1 : (lvl >= 2 && Math.random() < 0.35 ? pick(['none', 'dot']) : 'none'),
        count: fam.includes('count') ? cnt1 : 1,
      };
      if (fam.includes('stretch')) {
        C.size = 'large'; A.size = 'large';
      }

      const rules = [];
      const applyTo = (src) => {
        const dst = { ...src };
        if (fam.includes('stretch')) dst.shape = STRETCH_PAIR[src.shape] || src.shape;
        if (fam.includes('round')) dst.shape = ROUND_PAIR[src.shape] || src.shape;
        if (fam.includes('size')) dst.size = src.size === 'small' ? 'large' : 'small';
        if (fam.includes('fill')) dst.fill = src.fill === f1 ? f2 : f1;
        if (fam.includes('rot')) dst.rot = (src.rot + rStep) % 360;
        if (fam.includes('inner')) dst.inner = src.inner === in1 ? in2 : in1;
        if (fam.includes('count')) dst.count = src.count === 1 ? 2 : 1;
        return dst;
      };

      const B = applyTo(A);
      const D = applyTo(C);
      if (figSig(A) === figSig(B) || figSig(C) === figSig(D) || figSig(A) === figSig(C)) continue;

      if (fam.includes('stretch')) rules.push('die Form wird schmal und hoch (Quadrat zu Rechteck, Kreis zu Ellipse)');
      if (fam.includes('round')) rules.push('rund wird eckig und eckig wird rund');
      if (fam.includes('size')) rules.push(`die Grösse wechselt (${SIZE_DE[C.size]} wird ${SIZE_DE[D.size]})`);
      if (fam.includes('fill')) rules.push(`die Füllung wechselt (${FILL_DE[C.fill]} wird ${FILL_DE[D.fill]})`);
      if (fam.includes('rot')) {
        const txt = rStep === 90 ? '90° im Uhrzeigersinn' : rStep === 270 ? '90° gegen den Uhrzeigersinn' : 'um 180° (auf den Kopf)';
        rules.push(`die Figur dreht sich ${txt}`);
      }
      if (fam.includes('inner')) {
        const innerName = { none: 'leer', dot: 'Punkt', ring: 'Kreis', cross: 'Kreuz' };
        rules.push(`das Innenzeichen wechselt von ${innerName[C.inner]} zu ${innerName[D.inner]}`);
      }
      if (fam.includes('count')) rules.push(`die Anzahl ändert sich von ${C.count} auf ${D.count}`);

      /* Ablenker erzeugen: jeder Ablenker verletzt gezielt ein Merkmal oder nutzt falsche Form/Füllung */
      const cands = [];
      const add = (x) => cands.push(x);
      if (fam.includes('fill')) {
        add({ ...D, fill: C.fill });
        add({ ...D, fill: f3 });
      }
      if (fam.includes('size')) add({ ...D, size: C.size });
      if (fam.includes('rot')) {
        add({ ...D, rot: C.rot });
        add({ ...D, rot: (C.rot + (rStep === 180 ? 90 : (360 - rStep))) % 360 });
        add({ ...D, rot: (D.rot + 90) % 360 });
      }
      if (fam.includes('inner')) {
        add({ ...D, inner: C.inner });
        add({ ...D, inner: pick(INNERS.filter((x) => x !== D.inner && x !== C.inner)) });
      }
      if (fam.includes('count')) add({ ...D, count: C.count });
      if (fam.includes('stretch')) add({ ...D, shape: C.shape });
      if (fam.includes('round')) add({ ...D, shape: C.shape });

      /* Zusätzliche nahe Ablenker für immer volle 6 verschiedene Optionen */
      add({ ...D, shape: A.shape });
      add({ ...D, shape: B.shape });
      add({ ...D, fill: FILLS.find((x) => x !== D.fill) });
      add({ ...D, size: D.size === 'small' ? 'large' : 'small' });
      add({ ...D, inner: D.inner === 'none' ? 'dot' : 'none' });
      add({ ...C });

      const map = new Map([[figSig(D), D]]);
      for (const cand of shuffle(cands)) {
        if (map.size >= 6) break;
        const s = figSig(cand);
        if (!map.has(s)) map.set(s, cand);
      }
      if (map.size < 6) continue;

      const list = shuffle([...map.values()]);
      const correctIdx = list.findIndex((x) => figSig(x) === figSig(D));
      const weg = `Vergleiche Bild 1 mit Bild 2: ${rules.join('; ')}. Wendet man dieselben Änderungen auf Bild 3 an, ergibt sich genau Option ${correctIdx + 1}.`;
      return { A, B, C, D, list, correctIdx, weg };
    }
    throw new Error('Figurale Analogie konnte nicht erzeugt werden');
  }

  ET.register({
    id: 'figurale',
    bereich: 'Logik',
    name: 'Figurale Analogien',
    kurz: 'Regeln zwischen zwei Figuren erkennen und auf eine dritte anwenden.',
    info: 'Oben siehst du drei Figuren. Die ersten zwei bilden ein Paar. Wähle unten die Figur aus, die genauso zur dritten Figur passt wie die zweite zur ersten.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = genFigurale(ctx.level);
      const eq = h('div', { class: 'fig-eq' },
        h('div', { class: 'fig-box', html: renderFigSvg(q.A) }),
        h('div', { class: 'fig-op' }, ':'),
        h('div', { class: 'fig-box', html: renderFigSvg(q.B) }),
        h('div', { class: 'fig-op' }, '='),
        h('div', { class: 'fig-box', html: renderFigSvg(q.C) }),
        h('div', { class: 'fig-op' }, ':'),
        h('div', { class: 'fig-box fig-q' }, '?'));
      const ui = h('div', { class: 'ui' }, eq);
      stage.append(ui);
      const labels = q.list.map((fig, i) =>
        h('div', { class: 'fig-opt' },
          h('span', { class: 'fig-num' }, String(i + 1)),
          h('div', { html: renderFigSvg(fig) })));
      const idx = await ET.choose(ui, labels, ctx, 'choices fig-choices');
      const ok = idx === q.correctIdx;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<div class="fig-sol"><div class="fig-box small">${renderFigSvg(q.D)}</div><div>Richtig ist <strong>Option ${q.correctIdx + 1}</strong>${ok ? '' : ` (deine Wahl: Option ${idx + 1})`}.</div></div>`,
        weg: q.weg,
      };
    },
  });

  /* =========================================================================
     3. WAHRNEHMUNG: RÄUMLICHES SEHEN (3D -> 2D SEITENANSICHT + 8 PFEILE)
     ========================================================================= */
  /* 8 Blickrichtungen im Uhrzeigersinn, ab oben (Norden = 270 Grad in Screen-Koordinaten) */
  const DIRS = [
    { id: 0, key: 'N',  name: 'oben (Norden)',        angle: 270, grid: [1, 2], arrow: '↓' },
    { id: 1, key: 'NO', name: 'oben rechts',          angle: 315, grid: [1, 3], arrow: '↙' },
    { id: 2, key: 'O',  name: 'rechts (Osten)',       angle: 0,   grid: [2, 3], arrow: '←' },
    { id: 3, key: 'SO', name: 'unten rechts',         angle: 45,  grid: [3, 3], arrow: '↖' },
    { id: 4, key: 'S',  name: 'unten (Süden)',        angle: 90,  grid: [3, 2], arrow: '↑' },
    { id: 5, key: 'SW', name: 'unten links',          angle: 135, grid: [3, 1], arrow: '↗' },
    { id: 6, key: 'W',  name: 'links (Westen)',       angle: 180, grid: [2, 1], arrow: '→' },
    { id: 7, key: 'NW', name: 'oben links',           angle: 225, grid: [1, 1], arrow: '↘' },
  ];

  const BLOCK_COLORS = [
    { id: 'rot',  name: 'rot',  fill: '#e0301e' },
    { id: 'blau', name: 'blau', fill: '#1f4fd6' },
    { id: 'gelb', name: 'gelb', fill: '#eab308' },
    { id: 'gruen', name: 'grün', fill: '#00a86b' },
  ];

  const BLOCK_KINDS = [
    { kind: 'tall', name: 'hoher Quader', h: 86, shape: 'square', r: 0.21 },
    { kind: 'cube', name: 'flacher Quader', h: 46, shape: 'square', r: 0.22 },
    { kind: 'cyl',  name: 'Zylinder', h: 66, shape: 'circle', r: 0.21 },
    { kind: 'pyr',  name: 'Pyramide', h: 74, shape: 'triangle', r: 0.24 },
  ];

  function blockVerts(b) {
    if (b.shape === 'square') {
      const r = b.r;
      return [
        [b.x - r, b.y - r], [b.x + r, b.y - r],
        [b.x + r, b.y + r], [b.x - r, b.y + r],
      ];
    }
    if (b.shape === 'triangle') {
      const r = b.r * 1.1;
      return [
        [b.x, b.y - r],
        [b.x + r * 0.92, b.y + r * 0.78],
        [b.x - r * 0.92, b.y + r * 0.78],
      ];
    }
    return null; /* circle */
  }

  /* Orthogonale Projektion eines Körpers auf Sichtachse u (links->rechts) und depth (nah->fern) */
  function projectBlock(b, angleDeg) {
    const th = (angleDeg * Math.PI) / 180;
    const s = Math.sin(th);
    const c = Math.cos(th);
    const uOf = (x, y) => x * s - y * c;
    const dOf = (x, y) => -x * c - y * s;
    const uc = uOf(b.x, b.y);
    const dc = dOf(b.x, b.y);
    if (b.shape === 'circle') {
      return { b, uc, dc, uMin: uc - b.r, uMax: uc + b.r };
    }
    const vs = blockVerts(b);
    const us = vs.map(([x, y]) => uOf(x, y));
    return { b, uc, dc, uMin: Math.min(...us), uMax: Math.max(...us) };
  }

  /* 1D-Rasterprofil (120 Spalten) für Eindeutigkeitsprüfung aller 8 Richtungen */
  function sideProfile(blocks, angleDeg) {
    const N = 120;
    const col = Array(N).fill(null);
    const ht = Array(N).fill(0);
    const proj = blocks.map((b) => projectBlock(b, angleDeg)).sort((a, d) => d.dc - a.dc); /* fern -> nah */
    const visibleIds = new Set();
    for (const p of proj) {
      const i0 = Math.max(0, Math.floor(((p.uMin + 1.45) / 2.9) * N));
      const i1 = Math.min(N - 1, Math.ceil(((p.uMax + 1.45) / 2.9) * N));
      for (let i = i0; i <= i1; i++) {
        const u = -1.45 + ((i + 0.5) / N) * 2.9;
        let localH = p.b.h;
        if (p.b.kind === 'pyr') {
          const half = Math.max(0.01, (p.uMax - p.uMin) / 2);
          const frac = 1 - Math.min(1, Math.abs(u - p.uc) / half);
          localH = p.b.h * frac;
        }
        if (localH > 6) {
          /* Näheres Objekt überdeckt bis zu seiner eigenen Höhe localH */
          if (localH >= ht[i] - 4) {
            col[i] = p.b.color.id;
            ht[i] = localH;
          } else {
            /* Näheres Objekt ist niedriger als ein dahinter liegendes: wir sehen BEIDE übereinander -> gemischte Signatur */
            col[i] = `${col[i]}+${p.b.color.id}`;
          }
        }
      }
    }
    for (const c of col) {
      if (!c) continue;
      c.split('+').forEach((id) => visibleIds.add(id));
    }
    return { col, ht, proj, visibleIds };
  }

  function profilesDiffer(p1, p2) {
    let diff = 0;
    let active = 0;
    for (let i = 0; i < p1.col.length; i++) {
      if (p1.col[i] || p2.col[i]) active++;
      if (p1.col[i] !== p2.col[i] || Math.abs(p1.ht[i] - p2.ht[i]) > 14) diff++;
    }
    return active > 0 && diff / active >= 0.28;
  }

  function renderSideSvg(blocks, angleDeg) {
    const W = 320, H = 132, baseY = 114;
    const toX = (u) => 160 + u * 96;
    const proj = blocks.map((b) => projectBlock(b, angleDeg)).sort((a, d) => d.dc - a.dc); /* fern -> nah */
    const shapes = proj.map((p) => {
      const x1 = toX(p.uMin);
      const x2 = toX(p.uMax);
      const w = Math.max(8, x2 - x1);
      const hPx = p.b.h;
      const topY = baseY - hPx;
      const fill = p.b.color.fill;
      if (p.b.kind === 'pyr') {
        const xm = toX(p.uc);
        return `<polygon points="${xm.toFixed(1)},${topY.toFixed(1)} ${x2.toFixed(1)},${baseY} ${x1.toFixed(1)},${baseY}" fill="${fill}" stroke="#0a0a0a" stroke-width="2" stroke-linejoin="miter"/>`;
      }
      if (p.b.kind === 'cyl') {
        const xm = ((x1 + x2) / 2).toFixed(1);
        return `<g><rect x="${x1.toFixed(1)}" y="${topY.toFixed(1)}" width="${w.toFixed(1)}" height="${hPx}" fill="${fill}" stroke="#0a0a0a" stroke-width="2"/><line x1="${(x1 + w * 0.25).toFixed(1)}" y1="${(topY + 4).toFixed(1)}" x2="${(x1 + w * 0.25).toFixed(1)}" y2="${baseY - 4}" stroke="rgba(255,255,255,0.45)" stroke-width="2"/></g>`;
      }
      return `<rect x="${x1.toFixed(1)}" y="${topY.toFixed(1)}" width="${w.toFixed(1)}" height="${hPx}" fill="${fill}" stroke="#0a0a0a" stroke-width="2"/>`;
    }).join('');

    const board = `<rect x="20" y="${baseY}" width="${W - 40}" height="10" fill="#e6e6e6" stroke="#0a0a0a" stroke-width="2"/>`;
    return `<svg class="spatial-side" viewBox="0 0 ${W} ${H}" aria-label="Seitenansicht">${shapes}${board}</svg>`;
  }

  function renderTopSvg(blocks) {
    const S = 220;
    const toP = (v) => 110 + v * 84;
    const items = blocks.map((b) => {
      const cx = toP(b.x), cy = toP(b.y), r = b.r * 84;
      const fill = b.color.fill;
      if (b.shape === 'circle') {
        return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" stroke="#0a0a0a" stroke-width="2"/>`;
      }
      if (b.shape === 'triangle') {
        const vs = blockVerts(b).map(([x, y]) => `${toP(x).toFixed(1)},${toP(y).toFixed(1)}`).join(' ');
        return `<polygon points="${vs}" fill="${fill}" stroke="#0a0a0a" stroke-width="2" stroke-linejoin="miter"/>`;
      }
      return `<rect x="${(cx - r).toFixed(1)}" y="${(cy - r).toFixed(1)}" width="${(2 * r).toFixed(1)}" height="${(2 * r).toFixed(1)}" fill="${fill}" stroke="#0a0a0a" stroke-width="2"/>`;
    }).join('');
    return `<svg class="spatial-top" viewBox="0 0 ${S} ${S}" aria-label="Draufsicht auf das Brett"><rect x="12" y="12" width="${S - 24}" height="${S - 24}" fill="#f4f4f2" stroke="#0a0a0a" stroke-width="2"/>${items}</svg>`;
  }

  const GRID_SLOTS = [
    [-0.58, -0.58], [0, -0.58], [0.58, -0.58],
    [-0.58, 0],     [0, 0],     [0.58, 0],
    [-0.58, 0.58],  [0, 0.58],  [0.58, 0.58],
  ];

  function genSpatial(lvl) {
    const count = lvl === 1 ? 3 : 4;
    const allowedDirs = lvl === 1 ? [0, 2, 4, 6] : lvl === 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 5, 6, 7];
    for (let tries = 0; tries < 200; tries++) {
      const slots = shuffle(GRID_SLOTS).slice(0, count);
      const colors = shuffle(BLOCK_COLORS).slice(0, count);
      const kinds = shuffle(BLOCK_KINDS).slice(0, count);
      const blocks = slots.map(([x, y], i) => ({
        x, y,
        color: colors[i],
        ...kinds[i],
      }));
      const targetId = pick(allowedDirs);
      const targetDir = DIRS[targetId];
      const profiles = DIRS.map((d) => sideProfile(blocks, d.angle));
      const tp = profiles[targetId];

      /* Prüfen, ob Verdeckungsgrad zur Stufe passt */
      const hiddenCount = count - tp.visibleIds.size;
      if (lvl === 1 && hiddenCount > 0) continue;
      if (lvl === 3 && hiddenCount === 0) {
        /* Prüfen ob zumindest deutliche Überlappung in Seitenansicht vorhanden ist */
        const sortedU = tp.proj.slice().sort((a, b) => a.uMin - b.uMin);
        const overlaps = sortedU.some((p, i) => i > 0 && p.uMin < sortedU[i - 1].uMax - 0.08);
        if (!overlaps) continue;
      }

      /* Eindeutigkeit: Zielansicht muss sich klar von allen 7 anderen Blickrichtungen unterscheiden */
      const unique = DIRS.every((d) => d.id === targetId || profilesDiffer(tp, profiles[d.id]));
      if (!unique) continue;

      const visOrder = tp.proj
        .filter((p) => tp.visibleIds.has(p.b.color.id))
        .sort((a, b) => a.uc - b.uc)
        .map((p) => `${p.b.color.name} (${p.b.name})`);
      const hiddenNames = blocks
        .filter((b) => !tp.visibleIds.has(b.color.id))
        .map((b) => `${b.color.name} (${b.name})`);

      let weg = `Blick von ${targetDir.name}: Von links nach rechts siehst du ${visOrder.join(', ')}.`;
      if (hiddenNames.length) {
        weg += ` Verdeckt dahinter: ${hiddenNames.join(', ')}.`;
      }
      return { blocks, targetDir, weg };
    }
    throw new Error('Räumliches Sehen konnte nicht erzeugt werden');
  }

  ET.register({
    id: 'raeumlich',
    bereich: 'Wahrnehmung',
    name: 'Räumliches Sehen',
    kurz: 'Blickrichtung bestimmen, aus der eine Seitenansicht entsteht.',
    info: 'Oben siehst du eine Seitenansicht der Formen auf dem Brett. Unten siehst du dasselbe Brett von oben (Vogelperspektive). Klicke auf den Pfeil, aus dessen Richtung die obere Ansicht entsteht.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = genSpatial(ctx.level);
      const ui = h('div', { class: 'ui spatial-ui' },
        h('div', { class: 'spatial-label muted small' }, 'Seitenansicht'),
        h('div', { class: 'spatial-side-wrap', html: renderSideSvg(q.blocks, q.targetDir.angle) }),
        h('div', { class: 'spatial-label muted small', style: 'margin-top:20px' }, 'Draufsicht · Klicke auf den richtigen Pfeil'));

      const compass = h('div', { class: 'compass' });
      const btns = [];
      const ans = await new Promise((res) => {
        DIRS.forEach((d, idx) => {
          const btn = h('button', {
            type: 'button',
            class: 'dir-btn',
            style: `grid-row:${d.grid[0]};grid-column:${d.grid[1]}`,
            'aria-label': `Pfeil ${idx + 1}: Blick von ${d.name}`,
            onclick: () => { btn.classList.add('sel'); res(d.id); },
          }, h('span', { class: 'dir-arr' }, d.arrow), h('span', { class: 'dir-n' }, String(idx + 1)));
          btns.push(btn);
          compass.append(btn);
        });
        compass.append(h('div', { class: 'compass-board', html: renderTopSvg(q.blocks) }));
        ui.append(compass);
        stage.append(ui);

        ctx.keys = (e) => {
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= 8) {
            btns[n - 1].classList.add('sel');
            res(n - 1);
          }
        };
      });

      const ok = ans === q.targetDir.id;
      const chosen = DIRS[ans];
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Richtig: <strong>Pfeil ${q.targetDir.id + 1} (${q.targetDir.arrow} von ${q.targetDir.name})</strong>${ok ? '' : ` · deine Wahl: Pfeil ${chosen.id + 1} (von ${chosen.name})`}</p>`,
        weg: q.weg,
      };
    },
  });

  /* Hilfs-Exports für automatische Generator-Tests */
  ET._testLogik = { genFigurale, genSpatial, VERBAL_BANK };
})();
