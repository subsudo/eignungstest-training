/* Berufsspezifische und Wahrnehmungs-Aufgabentypen für FaGe:
   - Naturwissenschaften: Grundwissen (id: 'naturwissenschaften', 30 eigene Fragen in 3 Stufen)
   - Wahrnehmung: Fotos zusammensetzen (id: 'fotos', 6 eigene SVG-Illustrationen, in 2x2 / 2x3 / 3x3 geschnitten)
   Alle Texte und Illustrationen sind eigenständig erstellt. */
(function () {
  'use strict';
  const { h, pick, shuffle, esc } = ET;

  /* =========================================================================
     1. NATURWISSENSCHAFTEN: GRUNDWISSEN (FAGE-NAH)
     ========================================================================= */
  const NW_BANK = {
    1: [
      { q: 'Welches Organ pumpt das Blut durch den gesamten menschlichen Körper?', r: 'Das Herz', d: ['Die Leber', 'Die Niere', 'Der Magen'], weg: 'Das Herz wirkt wie eine Muskelpumpe und hält den Blutkreislauf in Bewegung.' },
      { q: 'Bei welcher Temperatur gefriert reines Wasser bei normalem Luftdruck?', r: '0 Grad Celsius', d: ['10 Grad Celsius', '37 Grad Celsius', '100 Grad Celsius'], weg: 'Der Gefrierpunkt von Wasser liegt bei 0 °C (der Siedepunkt bei 100 °C).' },
      { q: 'Welches Gas brauchen Menschen beim Einatmen zum Überleben?', r: 'Sauerstoff', d: ['Kohlenstoffdioxid', 'Helium', 'Methan'], weg: 'Über die Lunge nimmt das Blut lebenswichtigen Sauerstoff aus der Luft auf.' },
      { q: 'Was ist das grösste Organ des menschlichen Körpers?', r: 'Die Haut', d: ['Das Herz', 'Die Lunge', 'Die Milz'], weg: 'Die Haut bedeckt den gesamten Körper und ist flächen- und gewichtsmässig das grösste Organ.' },
      { q: 'Wie hoch ist die normale Körpertemperatur eines gesunden Menschen ungefähr?', r: 'Etwa 36.5 bis 37.2 Grad Celsius', d: ['Etwa 32 bis 33 Grad Celsius', 'Etwa 39 bis 40 Grad Celsius', 'Etwa 28 bis 30 Grad Celsius'], weg: 'Die normale Körpertemperatur liegt bei etwa 36.5 bis 37.2 °C; ab etwa 38 °C spricht man von Fieber.' },
      { q: 'Welches Organ nimmt beim Einatmen Sauerstoff aus der Luft auf?', r: 'Die Lunge', d: ['Der Darm', 'Die Blase', 'Die Bauchspeicheldrüse'], weg: 'In den Lungenbläschen gelangt Sauerstoff in das Blut und CO2 wird abgegeben.' },
      { q: 'Welches Material leitet elektrischen Strom besonders gut?', r: 'Kupfer', d: ['Holz', 'Glas', 'Kunststoff'], weg: 'Metalle wie Kupfer sind gute elektrische Leiter; Holz, Glas und Kunststoff sind Isolatoren.' },
      { q: 'Wozu dienen rote Blutkörperchen im menschlichen Körper vor allem?', r: 'Transport von Sauerstoff', d: ['Verdauung von Fett', 'Bildung von Knochen', 'Speicherung von Wasser'], weg: 'Rote Blutkörperchen (Erythrozyten) transportieren Sauerstoff von der Lunge zu den Zellen.' },
      { q: 'Was passiert, wenn Wasser auf 100 Grad Celsius (auf Meereshöhe) erhitzt wird?', r: 'Es verdampft (siedet)', d: ['Es gefriert zu Eis', 'Es wird zu Salz', 'Es zieht sich stark zusammen'], weg: 'Bei 100 °C geht flüssiges Wasser in gasförmigen Wasserdampf über.' },
      { q: 'Welche Flüssigkeit scheiden die Nieren aus dem Körper aus?', r: 'Urin (Harn)', d: ['Magensaft', 'Speichel', 'Gallenflüssigkeit'], weg: 'Die Nieren filtern das Blut und bilden Urin zur Ausscheidung von Abfallstoffen.' },
    ],
    2: [
      { q: 'Wozu dient die hygienische Händedesinfektion im Spital vor allem?', r: 'Abtöten von Krankheitserregern auf der Haut', d: ['Kühlen der Hände im Sommer', 'Erhöhen des Blutdrucks', 'Entfernen von Hornhaut'], weg: 'Alkoholische Händedesinfektionsmittel inaktivieren Bakterien und viele Viren und verhindern Infektionen.' },
      { q: 'Welches Organ entgiftet das Blut und produziert unter anderem Gallenflüssigkeit?', r: 'Die Leber', d: ['Die Lunge', 'Das Herz', 'Die Speiseröhre'], weg: 'Die Leber ist das zentrale Stoffwechsel- und Entgiftungsorgan.' },
      { q: 'Wie nennt man die kleinsten Blutgefässe, in denen der Stoffaustausch mit den Zellen stattfindet?', r: 'Kapillaren', d: ['Bronchien', 'Sehnen', 'Wirbel'], weg: 'Kapillaren sind haarfeine Blutgefässe zwischen Arterien und Venen.' },
      { q: 'Welche Aufgabe haben weisse Blutkörperchen (Leukozyten)?', r: 'Abwehr von Krankheitserregern', d: ['Transport von Sauerstoff', 'Blutgerinnung bei Wunden', 'Steuerung der Muskeln'], weg: 'Weisse Blutkörperchen gehören zum Immunsystem und bekämpfen Erreger.' },
      { q: 'Welches Vitamin bildet die menschliche Haut mithilfe von Sonnenlicht?', r: 'Vitamin D', d: ['Vitamin C', 'Vitamin B12', 'Vitamin K'], weg: 'Durch UV-B-Strahlung der Sonne kann die Haut selbst Vitamin D herstellen.' },
      { q: 'Wofür steht die chemische Formel H2O?', r: 'Wasser', d: ['Sauerstoff', 'Kochsalz', 'Kohlendioxid'], weg: 'Ein Wassermolekül besteht aus zwei Wasserstoffatomen (H) und einem Sauerstoffatom (O).' },
      { q: 'Wie bezeichnet man Blutgefässe, die Blut vom Herzen weg in den Körper führen?', r: 'Arterien (Schlagadern)', d: ['Venen', 'Lymphknoten', 'Nervenbahnen'], weg: 'Arterien führen Blut vom Herzen weg, Venen führen es zum Herzen zurück.' },
      { q: 'Warum wirken Antibiotika nicht gegen eine normale Erkältung durch Rhinoviren?', r: 'Antibiotika wirken nur gegen Bakterien, nicht gegen Viren', d: ['Antibiotika wirken nur im Magen', 'Viren sind grösser als Organe', 'Antibiotika bestehen nur aus Wasser'], weg: 'Antibiotika bekämpfen ausschliesslich Bakterien und sind gegen Viren wirkungslos.' },
      { q: 'Welches Organ bildet das Hormon Insulin zur Regulierung des Blutzuckers?', r: 'Die Bauchspeicheldrüse', d: ['Die Schilddrüse', 'Die Niere', 'Die Lunge'], weg: 'Die Bauchspeicheldrüse (Pankreas) produziert Insulin, das den Blutzuckerspiegel senkt.' },
      { q: 'Welcher pH-Wert gilt chemisch als neutral (wie reines Wasser)?', r: 'pH 7', d: ['pH 1', 'pH 14', 'pH 0'], weg: 'Unter 7 ist eine Lösung sauer, 7 ist neutral und über 7 ist basisch (alkalisch).' },
    ],
    3: [
      { q: 'Was bewirken Blutplättchen (Thrombozyten) bei einer Verletzung?', r: 'Sie helfen bei der Blutgerinnung und verschliessen die Wunde', d: ['Sie liefern Energie an die Muskeln', 'Sie transportieren Sauerstoff ins Gehirn', 'Sie bilden Magensäure'], weg: 'Thrombozyten verkleben an verletzten Gefässwänden und starten die Blutgerinnung.' },
      { q: 'Welches Prinzip liegt einer aktiven Schutzimpfung zugrunde?', r: 'Das Immunsystem lernt abgeschwächte oder Teile von Erregern kennen und bildet Abwehrstoffe', d: ['Der Körper bekommt dauerhaft Antibiotika', 'Alle Bakterien im Darm werden entfernt', 'Die Körpertemperatur wird dauerhaft gesenkt'], weg: 'Durch die Impfung bildet das Immunsystem Gedächtniszellen und Antikörper für den Ernstfall.' },
      { q: 'Was unterscheidet das zentrale vom peripheren Nervensystem?', r: 'Das zentrale Nervensystem besteht aus Gehirn und Rückenmark', d: ['Das zentrale Nervensystem liegt nur in den Armen', 'Das periphere Nervensystem besteht nur aus dem Herzen', 'Es gibt keinen Unterschied zwischen beiden'], weg: 'Gehirn und Rückenmark bilden das zentrale Nervensystem; alle übrigen Nervenbahnen gehören zum peripheren.' },
      { q: 'Warum ist eine vollständige Desinfektion erst nach der vorgeschriebenen Einwirkzeit wirksam?', r: 'Die Wirkstoffe brauchen eine bestimmte Zeit, um die Erreger zuverlässig abzutöten', d: ['Das Mittel färbt die Haut sonst blau', 'Erst nach der Einwirkzeit riecht das Mittel angenehm', 'Die Hände werden sonst kälter als 0 Grad'], weg: 'Wird das Mittel zu früh abgewischt, überleben widerstandsfähige Keime.' },
      { q: 'Welche Aussage über den Blutdruckwert 120 / 80 mmHg stimmt?', r: '120 ist der systolische (obere) Druck beim Pumpen, 80 der diastolische (untere) Druck', d: ['120 ist der Ruhepuls pro Minute', '80 ist die Körpertemperatur in Grad', '120 ist der untere Wert in der Ruhephase'], weg: 'Der obere (systolische) Wert entsteht beim Zusammenziehen des Herzens, der untere (diastolische) in der Entspannungsphase.' },
      { q: 'Wie nennt man den Vorgang, bei dem Pflanzen mithilfe von Licht aus CO2 und Wasser Zucker und Sauerstoff herstellen?', r: 'Fotosynthese', d: ['Gärung', 'Verdunstung', 'Osmose'], weg: 'Grüne Pflanzen betreiben Fotosynthese und setzen dabei Sauerstoff frei.' },
      { q: 'Wo findet der grösste Teil der Nährstoffaufnahme aus der Nahrung ins Blut statt?', r: 'Im Dünndarm', d: ['In der Speiseröhre', 'Im Kehlkopf', 'In der Luftröhre'], weg: 'Die feinen Darmzotten des Dünndarms nehmen die aufgespaltenen Nährstoffe ins Blut auf.' },
      { q: 'Was versteht man in der Physik unter Dichte eines Stoffes?', r: 'Masse pro Volumen (z.B. Gramm pro Kubikzentimeter)', d: ['Länge mal Breite einer Fläche', 'Temperatur geteilt durch Zeit', 'Geschwindigkeit mal Gewicht'], weg: 'Die Dichte gibt an, wie schwer ein bestimmtes Volumen eines Stoffes ist (Masse : Volumen).' },
      { q: 'Welche Aufgabe hat die Bandscheibe zwischen zwei Wirbeln der Wirbelsäule?', r: 'Sie wirkt als elastischer Stossdämpfer und ermöglicht Beweglichkeit', d: ['Sie produziert rote Blutkörperchen', 'Sie leitet Blut in den Kopf', 'Sie ersetzt die Rippen'], weg: 'Bandscheiben federn Stösse ab und halten die Wirbelsäule beweglich.' },
      { q: 'Warum riecht man ein offenes Desinfektionsmittel rasch im ganzen Raum?', r: 'Durch Diffusion verteilen sich Gasteilchen selbstständig in der Luft', d: ['Durch Schwerkraft fallen die Teilchen nach oben', 'Durch Magnetismus werden sie angezogen', 'Weil Luft gar keine Teilchen enthält'], weg: 'Teilchen in Gasen bewegen sich ständig und durchmischen sich durch Diffusion.' },
    ],
  };

  let nwUsed = { 1: [], 2: [], 3: [] };
  function pickNW(lvl) {
    const bank = NW_BANK[lvl] || NW_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !nwUsed[lvl].includes(i));
    if (!avail.length) { nwUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    nwUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'naturwissenschaften',
    bereich: 'Naturwissenschaften',
    name: 'Grundwissen Naturwissenschaften',
    kurz: 'Fragen zu Körper, Gesundheit, Hygiene sowie einfacher Chemie und Physik.',
    info: 'Wähle aus vier Antworten die fachlich richtige Lösung aus.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = pickNW(ctx.level);
      const opts = shuffle([q.r, ...q.d]);
      const ui = h('div', { class: 'ui' }, h('div', { class: 'problem text' }, q.q));
      stage.append(ui);
      const idx = await ET.choose(ui, opts, ctx, 'choices one-col');
      const ok = opts[idx] === q.r;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Richtig: <strong>${esc(q.r)}</strong>${ok ? '' : ` · deine Wahl: ${esc(opts[idx])}`}</p>`,
        weg: q.weg,
      };
    },
  });

  /* =========================================================================
     2. WAHRNEHMUNG: FOTOS ZUSAMMENSETZEN (EIGENE SVG-SZENEN, PIXELGENAU GESCHNITTEN)
     ========================================================================= */
  /* Jede Szene hat 300x300 Koordinaten mit reichen, klaren Formen und Linien über alle Kacheln */
  const SCENES = [
    {
      name: 'Bergsee mit Segelboot',
      svg: `
        <rect width="300" height="300" fill="#dbeafe"/>
        <circle cx="240" cy="58" r="30" fill="#facc15"/>
        <path d="M0 190 L75 78 L152 190 Z" fill="#64748b"/>
        <path d="M52 112 L75 78 L98 112 L84 106 L75 116 L66 106 Z" fill="#ffffff"/>
        <path d="M105 190 L195 62 L292 190 Z" fill="#475569"/>
        <path d="M168 100 L195 62 L222 100 L206 94 L195 106 L184 94 Z" fill="#ffffff"/>
        <rect y="190" width="300" height="110" fill="#2563eb"/>
        <path d="M0 245 Q75 232 150 245 T300 245 L300 300 L0 300 Z" fill="#1d4ed8"/>
        <polygon points="96,225 186,225 170,248 112,248" fill="#b91c1c"/>
        <line x1="140" y1="126" x2="140" y2="225" stroke="#0f172a" stroke-width="5"/>
        <polygon points="143,132 143,218 194,218" fill="#ffffff"/>
        <polygon points="137,146 137,218 100,218" fill="#fef08a"/>
        <polygon points="22,220 44,158 66,220" fill="#065f46"/>
        <polygon points="242,216 268,148 294,216" fill="#047857"/>
      `,
    },
    {
      name: 'Spital-Eingang mit Rettungswagen',
      svg: `
        <rect width="300" height="300" fill="#e0f2fe"/>
        <rect x="0" y="220" width="300" height="80" fill="#cbd5e1"/>
        <line x1="0" y1="262" x2="300" y2="262" stroke="#ffffff" stroke-width="4" stroke-dasharray="22 16"/>
        <rect x="34" y="42" width="166" height="178" fill="#ffffff" stroke="#334155" stroke-width="3"/>
        <rect x="92" y="58" width="50" height="50" rx="6" fill="#dc2626"/>
        <rect x="111" y="66" width="12" height="34" fill="#ffffff"/>
        <rect x="100" y="77" width="34" height="12" fill="#ffffff"/>
        <rect x="52" y="124" width="32" height="34" fill="#93c5fd"/>
        <rect x="150" y="124" width="32" height="34" fill="#93c5fd"/>
        <rect x="98" y="156" width="38" height="64" fill="#0b875b"/>
        <rect x="156" y="176" width="114" height="60" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>
        <rect x="234" y="186" width="28" height="22" rx="3" fill="#38bdf8"/>
        <rect x="156" y="210" width="114" height="10" fill="#ef4444"/>
        <rect x="184" y="186" width="20" height="6" fill="#dc2626"/>
        <rect x="191" y="179" width="6" height="20" fill="#dc2626"/>
        <circle cx="182" cy="238" r="14" fill="#0f172a"/>
        <circle cx="246" cy="238" r="14" fill="#0f172a"/>
        <circle cx="256" cy="112" r="34" fill="#10b981"/>
        <rect x="251" y="144" width="10" height="76" fill="#78350f"/>
      `,
    },
    {
      name: 'Altstadt mit Uhrturm und Brücke',
      svg: `
        <rect width="300" height="300" fill="#fef3c7"/>
        <circle cx="52" cy="52" r="24" fill="#f59e0b"/>
        <rect x="108" y="54" width="84" height="170" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
        <polygon points="100,56 150,12 200,56" fill="#b91c1c"/>
        <circle cx="150" cy="108" r="26" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <line x1="150" y1="108" x2="150" y2="90" stroke="#0f172a" stroke-width="3.5"/>
        <line x1="150" y1="108" x2="166" y2="108" stroke="#dc2626" stroke-width="3"/>
        <rect x="20" y="114" width="88" height="110" fill="#fed7aa" stroke="#1e293b" stroke-width="2.5"/>
        <polygon points="14,114 64,74 114,114" fill="#c2410c"/>
        <rect x="192" y="128" width="90" height="96" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.5"/>
        <polygon points="186,128 237,88 288,128" fill="#991b1b"/>
        <rect y="224" width="300" height="76" fill="#0284c7"/>
        <path d="M0 224 H300 V256 H248 A36 32 0 0 0 176 256 H124 A36 32 0 0 0 52 256 H0 Z" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
      `,
    },
    {
      name: 'Roter Zug am Bahnhof',
      svg: `
        <rect width="300" height="300" fill="#f1f5f9"/>
        <rect y="0" width="300" height="58" fill="#334155"/>
        <line x1="60" y1="58" x2="60" y2="232" stroke="#475569" stroke-width="8"/>
        <line x1="240" y1="58" x2="240" y2="232" stroke="#475569" stroke-width="8"/>
        <circle cx="150" cy="78" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="3.5"/>
        <line x1="150" y1="78" x2="150" y2="62" stroke="#0f172a" stroke-width="3"/>
        <line x1="150" y1="78" x2="164" y2="82" stroke="#0f172a" stroke-width="3"/>
        <circle cx="150" cy="78" r="3" fill="#dc2626"/>
        <rect x="18" y="132" width="264" height="96" rx="14" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
        <rect x="18" y="196" width="264" height="12" fill="#ffffff"/>
        <rect x="38" y="148" width="54" height="36" rx="5" fill="#bae6fd"/>
        <rect x="118" y="148" width="64" height="36" rx="5" fill="#bae6fd"/>
        <rect x="208" y="148" width="54" height="36" rx="5" fill="#bae6fd"/>
        <rect y="228" width="300" height="72" fill="#64748b"/>
        <rect y="236" width="300" height="8" fill="#facc15"/>
      `,
    },
    {
      name: 'Garten mit Gewächshaus und Blume',
      svg: `
        <rect width="300" height="300" fill="#e0f2fe"/>
        <rect y="198" width="300" height="102" fill="#16a34a"/>
        <polygon points="24,198 24,116 96,68 168,116 168,198" fill="#ffffff" fill-opacity=".82" stroke="#0f172a" stroke-width="3"/>
        <line x1="96" y1="68" x2="96" y2="198" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="24" y1="116" x2="168" y2="116" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="24" y1="158" x2="168" y2="158" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="232" y1="116" x2="232" y2="250" stroke="#14532d" stroke-width="8"/>
        <ellipse cx="208" cy="196" rx="22" ry="11" transform="rotate(-24 208 196)" fill="#15803d"/>
        <ellipse cx="256" cy="178" rx="22" ry="11" transform="rotate(24 256 178)" fill="#15803d"/>
        <circle cx="232" cy="108" r="42" fill="#facc15"/>
        <circle cx="232" cy="108" r="20" fill="#78350f"/>
        <path d="M18 258 Q150 228 286 270" fill="none" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
      `,
    },
    {
      name: 'Stillleben am Fenster',
      svg: `
        <rect width="300" height="300" fill="#f8fafc"/>
        <rect x="24" y="24" width="136" height="148" fill="#bae6fd" stroke="#334155" stroke-width="4"/>
        <line x1="92" y1="24" x2="92" y2="172" stroke="#334155" stroke-width="4"/>
        <line x1="24" y1="98" x2="160" y2="98" stroke="#334155" stroke-width="4"/>
        <rect y="198" width="300" height="102" fill="#d97706"/>
        <rect y="198" width="300" height="14" fill="#b45309"/>
        <path d="M196 108 H244 L256 226 H184 Z" fill="#2553d6" stroke="#0f172a" stroke-width="3"/>
        <path d="M244 128 C272 128 272 184 250 184" fill="none" stroke="#2553d6" stroke-width="8"/>
        <circle cx="118" cy="212" r="32" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/>
        <path d="M118 180 Q128 164 142 170" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
        <rect x="26" y="226" width="124" height="32" rx="4" fill="#0b875b" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="36" y1="242" x2="140" y2="242" stroke="#ffffff" stroke-width="3"/>
      `,
    },
  ];

  function tileSvg(scene, row, col, rows, cols) {
    const tw = 300 / cols;
    const th = 300 / rows;
    const x = (col * tw).toFixed(1);
    const y = (row * th).toFixed(1);
    return `<svg viewBox="${x} ${y} ${tw.toFixed(1)} ${th.toFixed(1)}" preserveAspectRatio="none" aria-hidden="true">${scene.svg}</svg>`;
  }

  function fullSvg(scene) {
    return `<svg viewBox="0 0 300 300" aria-label="${esc(scene.name)}">${scene.svg}</svg>`;
  }

  ET.register({
    id: 'fotos',
    bereich: 'Wahrnehmung',
    name: 'Fotos zusammensetzen',
    kurz: 'Zerschnittene Bildteile anhand von Formen und Kanten wieder zusammensetzen.',
    info: 'Ein Bild wurde in mehrere Teile zerschnitten. Ein Teil liegt bereits am richtigen Platz. Tippe unten ein nummeriertes Bildteil an und dann das passende freie Feld im Raster.',
    anzahl: [1, 2, 3],
    maxPoints: (lvl) => [3, 5, 8][lvl - 1],
    async run(stage, ctx) {
      const dims = ctx.level === 1 ? [2, 2] : ctx.level === 2 ? [2, 3] : [3, 3];
      const [rows, cols] = dims;
      const total = rows * cols;
      const scene = pick(SCENES);
      /* Vorgegebenes Startfeld: bei 3x3 die Mitte (4), bei 2x3 unten links (3), bei 2x2 oben links (0) */
      const givenIdx = ctx.level === 3 ? 4 : ctx.level === 2 ? 3 : 0;

      /* Nummerierte Kacheln (1..total) in zufälliger Reihenfolge */
      const perm = shuffle(Array.from({ length: total }, (_, i) => i));
      /* pieceNum (1..total) -> echter Zellen-Index cellIdx (0..total-1) */
      const numToCell = {};
      const cellToNum = {};
      perm.forEach((cellIdx, i) => {
        numToCell[i + 1] = cellIdx;
        cellToNum[cellIdx] = i + 1;
      });

      const placed = Array(total).fill(null); /* placed[cellIdx] = pieceNum */
      placed[givenIdx] = cellToNum[givenIdx];
      let selNum = perm.map((_, i) => i + 1).find((num) => num !== placed[givenIdx]);

      const ar = `${300 / cols} / ${300 / rows}`;
      const gridEl = h('div', { class: 'foto-grid', style: `grid-template-columns: repeat(${cols}, minmax(0, 1fr)); --ar: ${ar}` });
      const poolEl = h('div', { class: 'foto-pool', style: `--ar: ${ar}` });
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');

      function draw() {
        const usedNums = new Set(placed.filter((x) => x != null));
        if (selNum == null || usedNums.has(selNum)) {
          selNum = Array.from({ length: total }, (_, i) => i + 1).find((n) => !usedNums.has(n)) || null;
        }

        gridEl.replaceChildren(...Array.from({ length: total }, (_, ci) => {
          const isFixed = ci === givenIdx;
          const pNum = placed[ci];
          if (pNum != null) {
            const orig = numToCell[pNum];
            const r = Math.floor(orig / cols), c = orig % cols;
            return h('button', {
              type: 'button',
              class: 'foto-cell filled' + (isFixed ? ' fixed' : ''),
              disabled: isFixed,
              title: isFixed ? 'Vorgegeben' : 'Antippen zum Entfernen',
              onclick: () => { if (!isFixed) { placed[ci] = null; selNum = pNum; draw(); } },
            },
              h('div', { class: 'foto-piece', html: tileSvg(scene, r, c, rows, cols) }),
              h('span', { class: 'foto-tag' }, isFixed ? 'Fix' : String(pNum)));
          }
          return h('button', {
            type: 'button',
            class: 'foto-cell empty',
            'aria-label': `Feld ${ci + 1}`,
            onclick: () => {
              if (selNum == null) return;
              placed[ci] = selNum;
              selNum = null;
              draw();
            },
          }, h('span', { class: 'muted small' }, '+'));
        }));

        poolEl.replaceChildren(...Array.from({ length: total }, (_, i) => {
          const num = i + 1;
          if (usedNums.has(num)) return null;
          const orig = numToCell[num];
          const r = Math.floor(orig / cols), c = orig % cols;
          return h('button', {
            type: 'button',
            class: 'foto-tile' + (selNum === num ? ' sel' : ''),
            onclick: () => { selNum = num; draw(); },
          },
            h('div', { class: 'foto-piece', html: tileSvg(scene, r, c, rows, cols) }),
            h('span', { class: 'foto-tag' }, String(num)));
        }).filter(Boolean));

        done.disabled = placed.includes(null);
      }

      draw();
      const topRow = h('div', { class: 'foto-top' },
        h('div', {}, h('p', { class: 'small muted', style: 'margin-bottom:8px' }, 'Zielraster (tippe erst unten ein Teil, dann ein freies Feld an)'), gridEl),
        ctx.level <= 2
          ? h('div', { class: 'foto-ref' }, h('p', { class: 'small muted', style: 'margin-bottom:8px' }, 'Vorlage'), h('div', { class: 'foto-ref-img', html: fullSvg(scene) }))
          : null);

      stage.append(h('div', { class: 'ui foto-ui' },
        topRow,
        h('p', { class: 'small muted', style: 'margin:16px 0 8px' }, 'Verfügbare Bildteile'),
        poolEl,
        h('div', { class: 'btn-row' }, done)));
      await new Promise((res) => (done.onclick = res));

      let pts = 0;
      const max = total - 1;
      for (let ci = 0; ci < total; ci++) {
        if (ci === givenIdx) continue;
        if (placed[ci] === cellToNum[ci]) pts++;
      }

      return {
        points: pts,
        max,
        loesung: `<div class="fig-sol"><div class="foto-ref-img" style="width:110px;flex:none">${fullSvg(scene)}</div><div><strong>${esc(scene.name)}</strong><br>${pts} von ${max} Teilen am richtigen Platz.</div></div>`,
        weg: 'Achte zuerst auf auffällige Linien (Horizont, Dachkanten, Strassen) und starke Farbflächen, die über die Kachelgrenzen hinweg genau aneinander anschliessen.',
      };
    },
  });

  ET._testFage = { NW_BANK, SCENES };
})();
