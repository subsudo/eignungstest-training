/* Aufgabentyp: Digitale Kompetenzen (id: 'digital')
   - SVG-Balkendiagramm-Generator (Aussagen im Code geprüft)
   - SVG-Kreisdiagramm-Generator (1 bis 2 richtige Aussagen, im Code geprüft)
   - Grundlagen Computer, Büro-IT, Dateien und Datensicherheit
   Alle Inhalte sind eigenständig erzeugt; jede Lösung wird exakt geprüft. */
(function () {
  'use strict';
  const { h, rnd, pick, shuffle, fmt, esc } = ET;

  const CHART_COLORS = ['#2553d6', '#0b875b', '#d97706', '#64748b', '#0284c7'];

  /* ---------- 1. Balkendiagramm-Generator (SVG) ---------- */
  const BAR_THEMES = [
    { title: 'Kundenanfragen pro Woche', unit: 'Anfragen', cats: ['Telefon', 'E-Mail', 'Schalter', 'Chat'] },
    { title: 'Bestellungen nach Kanal', unit: 'Bestellungen', cats: ['Onlineshop', 'Filiale', 'Telefon', 'App'] },
    { title: 'Verkäufe nach Quartal', unit: 'Stück', cats: ['1. Quartal', '2. Quartal', '3. Quartal', '4. Quartal'] },
    { title: 'Teilnehmende nach Kurs', unit: 'Personen', cats: ['Tabellen', 'Text', 'E-Mail', 'Sicherheit'] },
  ];

  function renderBarSvg(title, items, maxY) {
    const W = 380, H = 240, padL = 46, padR = 16, padT = 34, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const step = maxY <= 100 ? 20 : maxY <= 200 ? 40 : 50;
    const grid = [];
    for (let v = 0; v <= maxY; v += step) {
      const y = padT + plotH - (v / maxY) * plotH;
      grid.push(`<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`);
      grid.push(`<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${v}</text>`);
    }
    const bw = Math.min(46, (plotW / items.length) * 0.56);
    const bars = items.map((it, i) => {
      const cx = padL + ((i + 0.5) * plotW) / items.length;
      const bh = (it.val / maxY) * plotH;
      const y = padT + plotH - bh;
      return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${CHART_COLORS[i % CHART_COLORS.length]}"/>` +
        `<text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${it.val}</text>` +
        `<text x="${cx.toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="11" fill="#334155">${esc(it.label)}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" aria-label="${esc(title)}">` +
      `<text x="${padL}" y="20" font-size="13" font-weight="700" fill="#0f172a">${esc(title)}</text>` +
      `${grid.join('')}<line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#0f172a" stroke-width="1.4"/>${bars}</svg>`;
  }

  function genBarTask(lvl) {
    const theme = pick(BAR_THEMES);
    const n = lvl === 1 ? 3 : 4;
    const vals = shuffle([30, 55, 80, 110, 140, 175, 195]).slice(0, n);
    const items = theme.cats.slice(0, n).map((label, i) => ({ label, val: vals[i] }));
    const maxY = 200;
    const sorted = items.slice().sort((a, b) => b.val - a.val);
    const top = sorted[0], second = sorted[1], low = sorted[sorted.length - 1];
    const sumAll = items.reduce((s, x) => s + x.val, 0);

    const trues = [
      { t: `${top.label} hat den höchsten Wert aller Kategorien.`, w: `${top.label} liegt mit ${top.val} am höchsten.` },
      { t: `Es gibt weniger ${theme.unit} bei «${low.label}» als bei «${top.label}».`, w: `${low.label} (${low.val}) ist klar kleiner als ${top.label} (${top.val}).` },
    ];
    if (top.val > low.val * 2) {
      trues.push({ t: `«${top.label}» hat mehr als doppelt so viele ${theme.unit} wie «${low.label}».`, w: `${top.val} ist grösser als 2 × ${low.val} = ${low.val * 2}.` });
    }
    const falses = [
      `«${low.label}» liegt über dem Wert von «${second.label}».`,
      `Alle Kategorien erreichen mindestens ${top.val} ${theme.unit}.`,
      `«${second.label}» hat den tiefsten Wert im Diagramm.`,
      `Insgesamt sind es weniger als ${Math.max(20, sumAll - 90)} ${theme.unit}.`,
    ];

    const chosenTrue = pick(trues);
    const chosenFalse = shuffle(falses).slice(0, 3);
    const opts = shuffle([{ text: chosenTrue.t, ok: true }, ...chosenFalse.map((t) => ({ text: t, ok: false }))]);
    return {
      multi: false,
      svg: renderBarSvg(theme.title, items, maxY),
      prompt: 'Welche Aussage über das Balkendiagramm stimmt?',
      opts,
      weg: chosenTrue.w,
    };
  }

  /* ---------- 2. Kreisdiagramm-Generator (SVG) ---------- */
  const PIE_THEMES = [
    { title: 'Verteilung der Arbeitszeit', cats: ['Kundenkontakt', 'Administration', 'Sitzungen', 'Projektarbeit'] },
    { title: 'Verkaufsanteile nach Produktgruppe', cats: ['Papierwaren', 'Geräte', 'Möbel', 'Zubehör'] },
    { title: 'Arbeitsweg der Mitarbeitenden', cats: ['ÖV', 'Velo', 'Auto', 'zu Fuss'] },
    { title: 'Anfragen nach Sprache', cats: ['Deutsch', 'Französisch', 'Englisch', 'Italienisch'] },
  ];

  function renderPieSvg(title, items) {
    const W = 380, H = 225, cx = 104, cy = 122, r = 74;
    let ang = -Math.PI / 2;
    const slices = items.map((it, i) => {
      const a0 = ang;
      const a1 = ang + (it.pct / 100) * Math.PI * 2;
      ang = a1;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const large = it.pct > 50 ? 1 : 0;
      const col = CHART_COLORS[i % CHART_COLORS.length];
      return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${col}" stroke="#ffffff" stroke-width="2"/>`;
    }).join('');
    const legend = items.map((it, i) => {
      const y = 66 + i * 32;
      const col = CHART_COLORS[i % CHART_COLORS.length];
      return `<rect x="206" y="${y - 10}" width="12" height="12" rx="3" fill="${col}"/>` +
        `<text x="226" y="${y}" font-size="12" fill="#0f172a">${esc(it.label)}</text>` +
        `<text x="364" y="${y}" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">${it.pct} %</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" aria-label="${esc(title)}">` +
      `<text x="16" y="24" font-size="13" font-weight="700" fill="#0f172a">${esc(title)}</text>${slices}${legend}</svg>`;
  }

  function genPieTask(lvl) {
    const theme = pick(PIE_THEMES);
    /* 4 eindeutige Anteile, Summe exakt 100 % */
    const presets = [
      [45, 30, 15, 10],
      [52, 24, 16, 8],
      [42, 34, 14, 10],
      [48, 28, 15, 9],
      [55, 22, 13, 10],
    ];
    const pcts = pick(presets);
    const cats = shuffle(theme.cats);
    const items = cats.map((label, i) => ({ label, pct: pcts[i] }));
    const big = items[0], second = items[1], third = items[2], small = items[3];
    const bottomTwo = third.pct + small.pct;
    const topTwo = big.pct + second.pct;

    const truePool = [
      { t: `Den grössten Anteil macht «${big.label}» aus.`, w: `${big.label} hat mit ${big.pct} % den grössten Anteil.` },
      { t: `«${third.label}» und «${small.label}» zusammen machen ${bottomTwo < 25 ? 'weniger als ein Viertel' : 'genau ein Viertel oder mehr'} aus.`, w: `${third.pct} % + ${small.pct} % = ${bottomTwo} %.` },
      { t: `«${big.label}» und «${second.label}» zusammen sind mehr als die Hälfte.`, w: `${big.pct} % + ${second.pct} % = ${topTwo} % (> 50 %).` },
    ];
    const falsePool = [
      `«${small.label}» hat einen grösseren Anteil als «${second.label}».`,
      `«${second.label}» allein macht mehr als die Hälfte (50 %) aus.`,
      `Alle vier Bereiche sind ungefähr gleich gross.`,
      `«${third.label}» hat den kleinsten Anteil im Diagramm.`,
    ];

    const nTrue = lvl === 1 ? 1 : pick([1, 2]);
    const pickedT = shuffle(truePool).slice(0, nTrue);
    const pickedF = shuffle(falsePool).slice(0, 4 - nTrue);
    const opts = shuffle([
      ...pickedT.map((x) => ({ text: x.t, ok: true })),
      ...pickedF.map((t) => ({ text: t, ok: false })),
    ]);

    return {
      multi: lvl >= 2,
      svg: renderPieSvg(theme.title, items),
      prompt: lvl >= 2 ? 'Wähle alle zutreffenden Aussagen aus (1 oder 2 sind richtig).' : 'Welche Aussage über das Kreisdiagramm stimmt?',
      opts,
      weg: pickedT.map((x) => x.w).join(' '),
    };
  }

  /* ---------- 3. Grundlagen Computer, Büro-IT & Sicherheit ---------- */
  const IT_BANK = [
    {
      lvl: 1, multi: true,
      prompt: 'Welche zwei Geräte gehören direkt zu einem Computerarbeitsplatz für Eingabe und Anzeige?',
      opts: [
        { text: 'Tastatur', ok: true },
        { text: 'Bildschirm', ok: true },
        { text: 'Kaffeemaschine', ok: false },
        { text: 'Aktenvernichter', ok: false },
      ],
      weg: 'Tastatur (Eingabe) und Bildschirm (Ausgabe/Anzeige) sind zentrale Bestandteile eines Computerarbeitsplatzes.',
    },
    {
      lvl: 1, multi: false,
      prompt: 'Welches Dateiformat eignet sich am besten, um eine Offerte so zu versenden, dass das Layout überall gleich aussieht?',
      opts: [
        { text: 'PDF (.pdf)', ok: true },
        { text: 'Reine Textdatei (.txt)', ok: false },
        { text: 'Audiodatei (.mp3)', ok: false },
        { text: 'Ausführbares Programm (.exe)', ok: false },
      ],
      weg: 'PDF behält Schrift, Seitenumbruch und Layout auf allen Geräten unverändert bei.',
    },
    {
      lvl: 1, multi: false,
      prompt: 'Wofür wird die Tastenkombination Ctrl + Z (oder Cmd + Z) in fast allen Büroprogrammen verwendet?',
      opts: [
        { text: 'Letzten Schritt rückgängig machen', ok: true },
        { text: 'Dokument sofort drucken', ok: false },
        { text: 'Computer herunterfahren', ok: false },
        { text: 'Text fett formatieren', ok: false },
      ],
      weg: 'Ctrl + Z macht die letzte Änderung rückgängig.',
    },
    {
      lvl: 2, multi: false,
      prompt: 'Du sendest eine Einladung per E-Mail an 40 Kundinnen und Kunden. Sie sollen die E-Mail-Adressen der anderen nicht sehen. Welches Feld nutzt du?',
      opts: [
        { text: 'BCC (Blindkopie)', ok: true },
        { text: 'CC (Kopie)', ok: false },
        { text: 'An (Empfänger)', ok: false },
        { text: 'Betreff', ok: false },
      ],
      weg: 'Adressen im Feld BCC (Blindkopie) bleiben für die übrigen Empfängerinnen und Empfänger unsichtbar.',
    },
    {
      lvl: 2, multi: true,
      prompt: 'Welche zwei Merkmale sprechen für ein sicheres Passwort?',
      opts: [
        { text: 'Mindestens 12 Zeichen mit Buchstaben, Zahlen und Sonderzeichen', ok: true },
        { text: 'Für jeden wichtigen Dienst ein eigenes Passwort', ok: true },
        { text: 'Vorname und Geburtsjahr (z.B. Marco2009)', ok: false },
        { text: 'Überall dasselbe kurze Wort, damit man es nicht vergisst', ok: false },
      ],
      weg: 'Länge, gemischte Zeichenarten und unterschiedliche Passwörter pro Dienst schützen am besten.',
    },
    {
      lvl: 2, multi: false,
      prompt: 'Was bedeutet die Abkürzung URL im Zusammenhang mit dem Internet?',
      opts: [
        { text: 'Die eindeutige Adresse einer Webseite (z.B. https://beispiel.ch)', ok: true },
        { text: 'Ein Programm zur Bildbearbeitung', ok: false },
        { text: 'Die Geschwindigkeit einer WLAN-Verbindung', ok: false },
        { text: 'Ein geschützter Ordner auf dem USB-Stick', ok: false },
      ],
      weg: 'URL steht für Uniform Resource Locator und bezeichnet die genaue Internetadresse einer Seite.',
    },
    {
      lvl: 3, multi: true,
      prompt: 'Du erhältst eine unerwartete E-Mail mit der Aufforderung, sofort auf einen Link zu klicken und dein Bank-Passwort einzugeben. Welche zwei Reaktionen sind richtig?',
      opts: [
        { text: 'Nicht auf den Link klicken und keine Daten eingeben', ok: true },
        { text: 'Bei Unsicherheit direkt über die offizielle Webseite oder Telefonnummer nachfragen', ok: true },
        { text: 'Auf die E-Mail antworten und das Passwort zur Prüfung schicken', ok: false },
        { text: 'Den Anhang öffnen, um zu sehen, ob die Rechnung echt ist', ok: false },
      ],
      weg: 'Das ist ein typischer Phishing-Versuch: niemals Links oder Anhänge öffnen und nie Passwörter weitergeben.',
    },
    {
      lvl: 3, multi: false,
      prompt: 'In einer Tabellenkalkulation stehen Zahlen in den Zellen B2 bis B6. Welche Formel berechnet deren Summe?',
      opts: [
        { text: '=SUMME(B2:B6)', ok: true },
        { text: '=ANZAHL(B2:B6)', ok: false },
        { text: '=MAX(B2:B6)', ok: false },
        { text: '=SUCHE(B2:B6)', ok: false },
      ],
      weg: 'Mit =SUMME(B2:B6) werden alle Werte im Bereich von B2 bis B6 addiert.',
    },
    {
      lvl: 3, multi: false,
      prompt: 'Warum sollte man wichtige Geschäftsdaten nach dem Prinzip der Datensicherung (Backup) regelmässig sichern?',
      opts: [
        { text: 'Damit Daten bei einem Gerätefehler, Verlust oder Angriff wiederhergestellt werden können', ok: true },
        { text: 'Damit der Bildschirm eine höhere Auflösung zeigt', ok: false },
        { text: 'Damit E-Mails schneller beim Empfänger ankommen', ok: false },
        { text: 'Damit keine Internetverbindung mehr nötig ist', ok: false },
      ],
      weg: 'Backups schützen vor Datenverlust bei Defekten, versehentlichem Löschen oder Cyberangriffen.',
    },
  ];

  ET.register({
    id: 'digital',
    bereich: 'Digitale Kompetenzen',
    name: 'Diagramme und IT-Grundlagen',
    kurz: 'Balken- und Kreisdiagramme auswerten sowie Computer- und IT-Wissen anwenden.',
    info: 'Werte Diagramme genau aus oder beantworte Fragen zu Computer, Dateien und Sicherheit im Büroalltag. Bei Mehrfachauswahl können 1 oder 2 Antworten richtig sein.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const kind = pick(['bar', 'pie', 'it']);
      let q;
      if (kind === 'bar') q = genBarTask(ctx.level);
      else if (kind === 'pie') q = genPieTask(ctx.level);
      else {
        const pool = IT_BANK.filter((x) => x.lvl <= ctx.level);
        const item = pick(pool.length ? pool : IT_BANK);
        q = { multi: item.multi, svg: null, prompt: item.prompt, opts: shuffle(item.opts), weg: item.weg };
      }

      const ui = h('div', { class: 'ui' });
      const right = h('div', {}, h('p', { style: 'font-weight:500;margin-bottom:14px' }, q.prompt));
      if (q.svg) {
        ui.append(h('div', { class: 'media-split' }, h('div', { class: 'media-frame', html: q.svg }), right));
      } else {
        ui.append(right);
      }
      stage.append(ui);

      let ok;
      const correctTexts = q.opts.filter((o) => o.ok).map((o) => o.text);
      if (q.multi) {
        const picked = await ET.multiChoose(right, q.opts.map((o) => o.text), ctx);
        const expectedIdx = q.opts.map((o, i) => (o.ok ? i : -1)).filter((i) => i >= 0);
        ok = picked.length === expectedIdx.length && picked.every((v, i) => v === expectedIdx[i]);
      } else {
        const idx = await ET.choose(right, q.opts.map((o) => o.text), ctx, 'choices one-col');
        ok = q.opts[idx].ok;
      }

      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Richtig: <strong>${correctTexts.map(esc).join(' · ')}</strong></p>`,
        weg: q.weg,
      };
    },
  });

  ET._testDigital = { genBarTask, genPieTask, IT_BANK };
})();
