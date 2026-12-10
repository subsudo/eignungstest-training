/* Aufgabentypen: Merkfähigkeit (gemeinsam für KV und FaGe)
   - Piktogramme merken (id: 'merk_piktogramme', 46 eigene SVG-Piktogramme)
   - Text merken (id: 'merk_text', eigene Sachtexte mit Verständnisabfrage)
   Im Lernmodus: Einprägen -> kurze Zwischenaufgabe oder Pause (10/20/30 Min.) -> Abfrage.
   In der Testsimulation: phase='learn' am Anfang, phase='recall' am Ende. */
(function () {
  'use strict';
  const { h, rnd, pick, shuffle, esc } = ET;

  /* ---------- Kurze Ablenkungsaufgabe für den Lernmodus ---------- */
  async function distract(stage, ctx) {
    const a = rnd(14, 48), b = rnd(12, 39);
    const ans = a + b;
    const opts = shuffle([ans, ans + 10, ans - 2, ans + 3]);
    const ui = h('div', { class: 'ui' },
      h('p', { class: 'kicker' }, 'Kurze Zwischenaufgabe'),
      h('p', { class: 'muted', style: 'margin-bottom:14px' }, 'Löse kurz diese kleine Rechnung, bevor die Abfrage startet.'),
      h('div', { class: 'problem' }, `${a} + ${b} =`));
    stage.replaceChildren(ui);
    await ET.choose(ui, opts.map(String), ctx);
    await ctx.wait(180);
  }

  /* =========================================================================
     1. MERKFÄHIGKEIT: PIKTOGRAMME MERKEN (24 EIGENE SVG-PIKTOGRAMME)
     ========================================================================= */
  const PICS = [
    { id: 'haus', name: 'Haus', d: '<path d="M10 30L32 11l22 19v23H10z"/><rect x="26" y="36" width="12" height="17" fill="#fff"/>' },
    { id: 'sonne', name: 'Sonne', d: '<circle cx="32" cy="32" r="11"/><path d="M32 7v8M32 49v8M7 32h8M49 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' },
    { id: 'mond', name: 'Mond', d: '<path d="M40 12a20 20 0 1 0 12 36 16 16 0 1 1-12-36z"/>' },
    { id: 'stern', name: 'Stern', d: '<polygon points="32,8 39,24 56,25 43,36 47,53 32,44 17,53 21,36 8,25 25,24"/>' },
    { id: 'baum', name: 'Tanne', d: '<polygon points="32,8 14,32 22,32 11,46 53,46 42,32 50,32"/><rect x="28" y="46" width="8" height="10"/>' },
    { id: 'berg', name: 'Berge', d: '<polygon points="8,52 26,18 44,52"/><polygon points="28,52 44,24 58,52"/>' },
    { id: 'auto', name: 'Auto', d: '<path d="M12 34l6-14h28l6 14v12H12z"/><circle cx="22" cy="48" r="6"/><circle cx="42" cy="48" r="6"/><rect x="20" y="24" width="24" height="8" fill="#fff"/>' },
    { id: 'flugzeug', name: 'Flugzeug', d: '<path d="M32 8l6 18 18 8v6l-18-4-2 12 7 5v4l-11-3-11 3v-4l7-5-2-12-18 4v-6l18-8z"/>' },
    { id: 'uhr', name: 'Uhr', d: '<circle cx="32" cy="32" r="22" fill="none" stroke="#0f172a" stroke-width="4.5"/><path d="M32 18v14l11 6" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>' },
    { id: 'brief', name: 'Brief', d: '<rect x="8" y="16" width="48" height="32" rx="3" fill="none" stroke="#0f172a" stroke-width="4"/><polyline points="10,18 32,35 54,18" fill="none" stroke="#0f172a" stroke-width="4"/>' },
    { id: 'schluessel', name: 'Schlüssel', d: '<circle cx="20" cy="32" r="10" fill="none" stroke="#0f172a" stroke-width="4.5"/><path d="M30 32h26M44 32v9M52 32v7" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>' },
    { id: 'tasse', name: 'Tasse', d: '<path d="M14 22h30v18c0 9-7 14-15 14s-15-5-15-14z"/><path d="M44 26h6c5 0 5 14 0 14h-6" fill="none" stroke="#0f172a" stroke-width="4"/>' },
    { id: 'buch', name: 'Buch', d: '<path d="M32 16c-7-4-17-3-22 0v32c5-3 15-4 22 0 7-4 17-3 22 0V16c-5-3-15-4-22 0z" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="32" y1="16" x2="32" y2="48" stroke="#0f172a" stroke-width="3.5"/>' },
    { id: 'brille', name: 'Brille', d: '<circle cx="19" cy="34" r="10" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="45" cy="34" r="10" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="29" y1="34" x2="35" y2="34" stroke="#0f172a" stroke-width="4"/>' },
    { id: 'herz', name: 'Herz', d: '<path d="M32 52S10 38 10 23a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 15-22 29-22 29z"/>' },
    { id: 'krone', name: 'Krone', d: '<polygon points="10,48 14,20 26,32 32,14 38,32 50,20 54,48"/>' },
    { id: 'hammer', name: 'Hammer', d: '<rect x="16" y="12" width="32" height="12" rx="2"/><rect x="28" y="24" width="8" height="30" rx="2"/>' },
    { id: 'kamera', name: 'Kamera', d: '<path d="M10 22h10l4-6h16l4 6h10v28H10z"/><circle cx="32" cy="36" r="9" fill="#fff"/><circle cx="32" cy="36" r="4"/>' },
    { id: 'anker', name: 'Anker', d: '<circle cx="32" cy="14" r="5" fill="none" stroke="#0f172a" stroke-width="4"/><path d="M32 19v33M20 26h24M14 38c0 10 8 15 18 15s18-5 18-15" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' },
    { id: 'glocke', name: 'Glocke', d: '<path d="M32 10c-10 0-16 8-16 18v12l-5 5h42l-5-5V28c0-10-6-18-16-18z"/><circle cx="32" cy="51" r="4.5"/>' },
    { id: 'blitz', name: 'Blitz', d: '<polygon points="36,8 14,35 29,35 24,56 50,28 34,28"/>' },
    { id: 'fahne', name: 'Fahne', d: '<line x1="16" y1="10" x2="16" y2="54" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/><polygon points="18,12 52,20 18,32"/>' },
    { id: 'blatt', name: 'Blatt', d: '<path d="M14 50C14 22 32 12 52 12c0 20-10 38-38 38z"/><path d="M14 50L40 24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' },
    { id: 'musik', name: 'Note', d: '<path d="M24 46V16l24-4v28" fill="none" stroke="#0f172a" stroke-width="4.5"/><circle cx="19" cy="46" r="6"/><circle cx="43" cy="40" r="6"/>' },
    { id: 'wolke', name: 'Wolke', d: '<path d="M18 46h30a10 10 0 0 0 2-19.8A14 14 0 0 0 23 22a11 11 0 0 0-5 24z"/>' },
    { id: 'koffer', name: 'Koffer', d: '<rect x="10" y="22" width="44" height="30" rx="4"/><path d="M24 22v-6h16v6" fill="none" stroke="#0f172a" stroke-width="4"/><line x1="10" y1="34" x2="54" y2="34" stroke="#fff" stroke-width="3"/>' },
    { id: 'velo', name: 'Velo', d: '<circle cx="17" cy="42" r="9" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="47" cy="42" r="9" fill="none" stroke="#0f172a" stroke-width="4"/><path d="M17 42l12-16h12l6 16M29 26l6 16H17M24 20h10" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'schirm', name: 'Schirm', d: '<path d="M10 34a22 22 0 0 1 44 0z"/><path d="M32 34v16a5 5 0 0 1-10 0" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' },
    { id: 'schere', name: 'Schere', d: '<circle cx="18" cy="46" r="7" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="18" cy="18" r="7" fill="none" stroke="#0f172a" stroke-width="4"/><path d="M24 22l28 20M24 42l28-20" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' },
    { id: 'waage', name: 'Waage', d: '<path d="M32 12v40M18 52h28M14 22h36" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><path d="M14 22l-6 14h12zM50 22l-6 14h12z"/>' },
    { id: 'fisch', name: 'Fisch', d: '<path d="M6 32C14 20 34 18 46 32C34 46 14 44 6 32z"/><polygon points="44,32 58,20 58,44"/><circle cx="16" cy="30" r="2.6" fill="#fff"/>' },
    { id: 'pilz', name: 'Pilz', d: '<path d="M8 34a24 22 0 0 1 48 0z"/><rect x="25" y="34" width="14" height="20" rx="4"/><circle cx="22" cy="24" r="3.5" fill="#fff"/><circle cx="38" cy="20" r="3" fill="#fff"/><circle cx="44" cy="29" r="2.5" fill="#fff"/>' },
    { id: 'birne', name: 'Glühbirne', d: '<circle cx="32" cy="25" r="16"/><rect x="25" y="38" width="14" height="8"/><rect x="26" y="48" width="12" height="5" rx="2"/>' },
    { id: 'zelt', name: 'Zelt', d: '<polygon points="32,10 6,54 58,54"/><polygon points="32,30 23,54 41,54" fill="#fff"/>' },
    { id: 'kerze', name: 'Kerze', d: '<rect x="24" y="28" width="16" height="28" rx="2"/><path d="M32 8c6 7 6 12 0 15-6-3-6-8 0-15z"/>' },
    { id: 'boot', name: 'Segelboot', d: '<polygon points="30,8 30,40 12,40"/><polygon points="34,14 34,40 50,40"/><path d="M8 44h48l-8 10H16z"/>' },
    { id: 'apfel', name: 'Apfel', d: '<path d="M32 22c-6-5-20-4-20 12 0 12 8 22 14 22 3 0 4-2 6-2s3 2 6 2c6 0 14-10 14-22 0-16-14-17-20-12z"/><path d="M32 22c0-6 2-10 6-13" stroke="#0f172a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' },
    { id: 'flocke', name: 'Schneeflocke', d: '<path d="M32 8v48M11 20l42 24M53 20L11 44M27 11l5 5 5-5M27 53l5-5 5 5" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'tropfen', name: 'Tropfen', d: '<path d="M32 8C24 22 16 30 16 40a16 16 0 0 0 32 0c0-10-8-18-16-32z"/>' },
    { id: 'sanduhr', name: 'Sanduhr', d: '<path d="M16 8h32v4c0 10-10 14-10 20s10 10 10 20v4H16v-4c0-10 10-14 10-20s-10-10-10-20z" fill="none" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/><path d="M23 51l9-9 9 9z"/>' },
    { id: 'lupe', name: 'Lupe', d: '<circle cx="27" cy="27" r="15" fill="none" stroke="#0f172a" stroke-width="5"/><path d="M38 38l15 15" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>' },
    { id: 'stuhl', name: 'Stuhl', d: '<path d="M20 8v48M44 34v22" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><rect x="18" y="30" width="30" height="6" rx="2"/>' },
    { id: 'hut', name: 'Hut', d: '<path d="M20 42V20c0-4 4-6 12-6s12 2 12 6v22z"/><ellipse cx="32" cy="44" rx="26" ry="6"/><rect x="20" y="32" width="24" height="4" fill="#fff"/>' },
    { id: 'rakete', name: 'Rakete', d: '<path d="M32 6c9 8 12 20 10 34H22C20 26 23 14 32 6z"/><circle cx="32" cy="24" r="5" fill="#fff"/><path d="M22 32l-8 14h9zM42 32l8 14h-9zM27 43h10l-5 13z"/>' },
    { id: 'kaktus', name: 'Kaktus', d: '<rect x="27" y="10" width="10" height="44" rx="5"/><path d="M27 34h-8a4 4 0 0 1-4-4V21M37 28h8a4 4 0 0 0 4-4v-8" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><rect x="18" y="52" width="28" height="6" rx="2"/>' },
    { id: 'wuerfel', name: 'Würfel', d: '<rect x="10" y="10" width="44" height="44" rx="8"/><circle cx="22" cy="22" r="4.5" fill="#fff"/><circle cx="32" cy="32" r="4.5" fill="#fff"/><circle cx="42" cy="42" r="4.5" fill="#fff"/>' },
  ];

  const picSvg = (p) => `<svg viewBox="0 0 64 64" fill="#0f172a" aria-label="${esc(p.name)}">${p.d}</svg>`;

  /* Stufe 2 entspricht dem Testformat: 20 Piktogramme während 90 Sekunden einprägen,
     danach 20 Piktogramme einzeln abfragen (7 bekannte, 13 neue). */
  const PIC_LEVELS = {
    1: { learn: 12, old: 5, neu: 7, sek: 90 },
    2: { learn: 20, old: 7, neu: 13, sek: 90 },
    3: { learn: 24, old: 8, neu: 16, sek: 90 },
  };

  function buildPicSet(lvl) {
    const cfg = PIC_LEVELS[lvl] || PIC_LEVELS[2];
    const pool = shuffle(PICS);
    const learned = pool.slice(0, cfg.learn);
    const unseen = pool.slice(cfg.learn, cfg.learn + cfg.neu);
    const quiz = shuffle([...shuffle(learned).slice(0, cfg.old), ...unseen]);
    const learnedIds = new Set(learned.map((x) => x.id));
    return { learned, quiz, learnedIds, sek: cfg.sek };
  }

  /* Einprägen: Raster mit allen Piktogrammen. Im Lernmodus mit eigener Uhr (läuft automatisch ab),
     in der Testsimulation übernimmt die Uhr der Engine. */
  async function showLearnGrid(stage, ctx, set, intro) {
    const btn = h('button', { type: 'button', class: 'btn primary' }, 'Fertig eingeprägt');
    const clock = h('span', { class: 'clock num' });
    const grid = h('div', { class: 'pic-grid dense' }, set.learned.map((p) => h('div', { class: 'pic-card', html: picSvg(p) })));
    stage.replaceChildren(h('div', { class: 'ui' },
      h('div', { class: 'learn-bar' }, h('p', { class: 'muted', style: 'margin:0' }, intro), ctx.mode === 'test' ? null : clock),
      grid,
      h('div', { class: 'btn-row' }, btn)));
    let done = false;
    btn.onclick = () => { done = true; };
    if (ctx.mode === 'test') {
      await new Promise((res) => (btn.onclick = res));
      return;
    }
    const end = Date.now() + set.sek * 1000;
    for (;;) {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      if (!left || done) break;
      await ctx.wait(250);
    }
  }

  /* Zwischen Einprägen und Abfrage: kurze Zwischenaufgabe oder eingestellte Wartezeit */
  async function afterLearn(stage, ctx) {
    const min = (ctx.opt && ctx.opt.pause) || 0;
    if (min > 0) await ET.pause(stage, ctx, min, `Die Abfrage startet nach ${min} Minuten automatisch. Du kannst in der Zwischenzeit etwas anderes machen.`);
    else await distract(stage, ctx);
  }

  const PAUSE_OPTION = {
    key: 'pause',
    titel: 'Pause vor der Abfrage',
    werte: [
      { v: 0, l: 'Keine', d: 'kurze Zwischenaufgabe' },
      { v: 10, l: '10 Min.', d: 'mit Countdown' },
      { v: 20, l: '20 Min.', d: 'mit Countdown' },
      { v: 30, l: '30 Min.', d: 'mit Countdown' },
    ],
  };

  ET.register({
    id: 'merk_piktogramme',
    bereich: 'Merkfähigkeit',
    name: 'Piktogramme merken',
    kurz: 'Bildsymbole einprägen und später einzeln wiedererkennen.',
    info: 'Du siehst viele Piktogramme während 1 Minute 30 Sekunden (im Test sind es 20). Präge sie dir gut ein. Danach kommen Piktogramme einzeln nacheinander. Entscheide bei jedem: War es vorher dabei (Ja) oder ist es neu (Nein)? Stufe 1: 12 Piktogramme, Stufe 2: 20 wie im Test, Stufe 3: 24.',
    learnInfo: 'Präge dir diese Piktogramme gut ein. Du hast 1 Minute 30 Sekunden Zeit. Am Ende der Testsimulation wirst du dazu abgefragt.',
    recallInfo: 'Du siehst Piktogramme einzeln nacheinander. Entscheide bei jedem, ob es am Anfang der Simulation gezeigt wurde (Ja) oder neu ist (Nein).',
    anzahl: [1],
    optionen: [PAUSE_OPTION],
    maxPoints: (lvl) => { const c = PIC_LEVELS[lvl] || PIC_LEVELS[2]; return c.old + c.neu; },
    async run(stage, ctx) {
      const phase = ctx.phase || 'normal';
      const mem = ctx.session && ctx.session.mem;

      if (phase === 'learn') {
        const set = buildPicSet(ctx.level);
        if (mem) mem.merk_piktogramme = set;
        await showLearnGrid(stage, ctx, set, `Präge dir diese ${set.learned.length} Piktogramme ein.`);
        return { points: 0, max: 0 };
      }

      let set;
      if (phase === 'recall' && mem && mem.merk_piktogramme) {
        set = mem.merk_piktogramme;
      } else {
        set = buildPicSet(ctx.level);
        await showLearnGrid(stage, ctx, set, `Präge dir diese ${set.learned.length} Piktogramme ein.`);
        await afterLearn(stage, ctx);
      }

      /* Abfrage: ein Piktogramm nach dem anderen */
      const ans = [];
      ctx.partial = { points: 0 };
      for (let i = 0; i < set.quiz.length; i++) {
        const p = set.quiz[i];
        const v = await new Promise((res) => {
          const yBtn = h('button', { type: 'button', onclick: () => res(true) }, 'Ja');
          const nBtn = h('button', { type: 'button', onclick: () => res(false) }, 'Nein');
          stage.replaceChildren(h('div', { class: 'ui' },
            h('div', { class: 'rs-step muted num' }, h('span', {}, `Piktogramm ${i + 1} von ${set.quiz.length}`), h('span', {}, 'Tasten: J = Ja, N = Nein')),
            h('div', { class: 'pic-single' },
              h('div', { class: 'pic-card', html: picSvg(p) }),
              h('p', { style: 'margin:0;font-weight:500' }, 'War dieses Piktogramm vorher dabei?'),
              h('div', { class: 'pic-yn' }, yBtn, nBtn))));
          ctx.keys = (e) => {
            const k = e.key.toLowerCase();
            if (k === 'j' || k === '1') res(true);
            if (k === 'n' || k === '2') res(false);
          };
        });
        ctx.keys = null;
        ans.push(v);
        if (v === set.learnedIds.has(p.id)) ctx.partial.points++;
        await ctx.wait(120);
      }

      let pts = 0;
      const tr = set.quiz.map((p, i) => {
        const should = set.learnedIds.has(p.id);
        const ok = ans[i] === should;
        if (ok) pts++;
        return `<tr class="${ok ? '' : 'bad'}"><td>${esc(p.name)}</td><td><strong>${should ? 'Ja (gezeigt)' : 'Nein (neu)'}</strong></td><td>${ok ? '✓' : '✗'}</td></tr>`;
      });

      return {
        points: pts, max: set.quiz.length,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: 'Verbinde beim Einprägen mehrere Symbole innerlich zu einer kleinen Geschichte (z.B. «Mit dem Schlüssel öffne ich das Haus und trinke eine Tasse»). Nur ein Teil der gezeigten Piktogramme kommt in der Abfrage wieder vor, die meisten sind neu.',
      };
    },
  });

  /* =========================================================================
     2. MERKFÄHIGKEIT: TEXT MERKEN (6 EIGENE SACHTEXTE)
     ========================================================================= */
  const MERK_TEXTS = {
    1: [
      {
        title: 'Der neue Pausenraum',
        text: 'Die Firma Bergland in Aarau hat am 14. Mai einen neuen Pausenraum im dritten Stock eröffnet. Zwölf Mitarbeitende halfen beim Einrichten mit. Es gibt nun eine grosse Holztafel, zwei Kaffeemaschinen und einen Balkon mit Blick auf die Aare.',
        qs: [
          { q: 'In welcher Stadt befindet sich die Firma Bergland?', r: 'Aarau', d: ['Basel', 'Baden', 'Olten'] },
          { q: 'In welchem Stock liegt der neue Pausenraum?', r: 'Im dritten Stock', d: ['Im Erdgeschoss', 'Im ersten Stock', 'Im fünften Stock'] },
          { q: 'Wie viele Mitarbeitende halfen beim Einrichten?', r: 'Zwölf', d: ['Sechs', 'Acht', 'Zwanzig'] },
          { q: 'Auf welchen Fluss blickt man vom Balkon?', r: 'Auf die Aare', d: ['Auf die Limmat', 'Auf die Reuss', 'Auf den Rhein'] },
        ],
      },
      {
        title: 'Die Dorfbäckerei Moser',
        text: 'Seit dem Jahr 1984 backt die Familie Moser jeden Morgen ab 04:00 Uhr frisches Brot. Besonders beliebt ist das dunkle Bauernbrot mit Walnüssen. Am Samstag liefert der Lieferwagen die Brötchen zusätzlich in drei Nachbardörfer aus.',
        qs: [
          { q: 'Seit welchem Jahr gibt es die Bäckerei Moser?', r: '1984', d: ['1974', '1994', '2004'] },
          { q: 'Ab welcher Uhrzeit wird morgens gebacken?', r: '04:00 Uhr', d: ['03:00 Uhr', '05:00 Uhr', '06:00 Uhr'] },
          { q: 'Welche Zutat steckt im beliebten Bauernbrot?', r: 'Walnüsse', d: ['Kürbiskerne', 'Sonnenblumenkerne', 'Oliven'] },
          { q: 'Wie viele Nachbardörfer werden am Samstag beliefert?', r: 'Drei', d: ['Zwei', 'Vier', 'Fünf'] },
        ],
      },
      {
        title: 'Ausflug an den Vierwaldstättersee',
        text: 'Am 8. September fuhr die Klasse 3b mit dem Dampfschiff von Luzern nach Vitznau. Die Fahrt dauerte genau fünfzig Minuten. Bei der Ankunft besichtigte die Gruppe das alte Depot der Rigibahn und ass danach am Seeufer gemeinsam zu Mittag.',
        qs: [
          { q: 'Wohin fuhr das Dampfschiff von Luzern aus?', r: 'Nach Vitznau', d: ['Nach Weggis', 'Nach Brunnen', 'Nach Flüelen'] },
          { q: 'Wie lange dauerte die Schifffahrt?', r: 'Fünfzig Minuten', d: ['Dreissig Minuten', 'Vierzig Minuten', 'Siebzig Minuten'] },
          { q: 'Welche Klasse machte den Ausflug?', r: 'Klasse 3b', d: ['Klasse 2a', 'Klasse 3a', 'Klasse 4b'] },
          { q: 'Was besichtigte die Gruppe nach der Ankunft?', r: 'Das alte Depot der Rigibahn', d: ['Eine Käserei', 'Ein Kunstmuseum', 'Eine Burg'] },
        ],
      },
    ],
    2: [
      {
        title: 'Der Gotthard-Basistunnel',
        text: 'Der Gotthard-Basistunnel ist mit 57 Kilometern der längste Eisenbahntunnel der Welt. Er verbindet Erstfeld im Kanton Uri mit Bodio im Tessin. Nach siebzehn Jahren Bauzeit wurde er im Juni 2016 feierlich eröffnet. Reisezüge durchqueren den Berg seither in rund zwanzig Minuten.',
        qs: [
          { q: 'Wie lang ist der Gotthard-Basistunnel?', r: '57 Kilometer', d: ['35 Kilometer', '48 Kilometer', '68 Kilometer'] },
          { q: 'Welche beiden Orte verbindet der Tunnel?', r: 'Erstfeld und Bodio', d: ['Altdorf und Lugano', 'Göschenen und Airolo', 'Luzern und Bellinzona'] },
          { q: 'Wie lange dauerte die Bauzeit?', r: 'Siebzehn Jahre', d: ['Zehn Jahre', 'Zwölf Jahre', 'Fünfundzwanzig Jahre'] },
          { q: 'In welchem Jahr wurde der Tunnel eröffnet?', r: '2016', d: ['2010', '2014', '2019'] },
          { q: 'Wie lange brauchen Reisezüge für die Durchfahrt?', r: 'Rund zwanzig Minuten', d: ['Rund zehn Minuten', 'Rund vierzig Minuten', 'Eine Stunde'] },
        ],
      },
      {
        title: 'Vom Holz zum Papier',
        text: 'Vor fast 2\'000 Jahren entwickelten Handwerker in China das erste echte Papier aus Pflanzenfasern. Über Handelswege gelangte das Wissen später in den arabischen Raum und im 12. Jahrhundert nach Europa. Heute wird ein grosser Teil des Papiers in der Schweiz aus Altpapier wiederverwertet, was rund 60 Prozent Energie spart.',
        qs: [
          { q: 'Wo wurde das erste echte Papier entwickelt?', r: 'In China', d: ['In Ägypten', 'In Griechenland', 'In Italien'] },
          { q: 'Vor ungefähr wie vielen Jahren entstand es?', r: 'Vor fast 2\'000 Jahren', d: ['Vor 500 Jahren', 'Vor 5\'000 Jahren', 'Vor 10\'000 Jahren'] },
          { q: 'In welchem Jahrhundert erreichte das Wissen Europa?', r: 'Im 12. Jahrhundert', d: ['Im 8. Jahrhundert', 'Im 15. Jahrhundert', 'Im 18. Jahrhundert'] },
          { q: 'Woraus besteht heute ein grosser Teil des Schweizer Papiers?', r: 'Aus Altpapier', d: ['Aus Baumwolle', 'Aus Stroh', 'Aus Kunststoff'] },
          { q: 'Wie viel Energie spart das Recycling laut Text etwa?', r: 'Rund 60 Prozent', d: ['Rund 20 Prozent', 'Rund 35 Prozent', 'Rund 90 Prozent'] },
        ],
      },
      {
        title: 'Strom aus Wasserkraft',
        text: 'Die Wasserkraft ist die wichtigste einheimische Stromquelle der Schweiz und deckt fast 60 Prozent des Strombedarfs. Besonders wertvoll sind Speicherseen in den Alpen, weil sie Wasser im Sommer sammeln und im Winter bei Bedarf Strom liefern. Die grösste Staumauer der Schweiz ist die Grande Dixence im Kanton Wallis mit 285 Metern Höhe.',
        qs: [
          { q: 'Welchen Anteil am Schweizer Strombedarf deckt die Wasserkraft etwa?', r: 'Fast 60 Prozent', d: ['Etwa 20 Prozent', 'Etwa 35 Prozent', 'Über 90 Prozent'] },
          { q: 'Wann sammeln die Speicherseen vor allem das Wasser?', r: 'Im Sommer', d: ['Im Winter', 'Im Herbst', 'Nur im Januar'] },
          { q: 'Wie heisst die grösste Staumauer der Schweiz?', r: 'Grande Dixence', d: ['Grimsel', 'Mauvoisin', 'Contra'] },
          { q: 'In welchem Kanton liegt sie?', r: 'Im Wallis', d: ['In Graubünden', 'Im Tessin', 'In Bern'] },
          { q: 'Wie hoch ist diese Staumauer?', r: '285 Meter', d: ['140 Meter', '210 Meter', '360 Meter'] },
        ],
      },
    ],
    3: [
      {
        title: 'Geschichte der Schweizer Uhren',
        text: 'Im 16. Jahrhundert brachten Glaubensflüchtlinge aus Frankreich das Uhrmacherhandwerk nach Genf. Als dort der Platz knapp wurde, verbreitete sich die Fertigung entlang des Jurabogens bis nach Biel und Schaffhausen. Im Winter arbeiteten viele Bauern in ihren Stuben als Heimwerker an winzigen Zahnrädern. 1969 stellten Entwickler in Neuenburg die erste Schweizer Quarzuhr vor.',
        qs: [
          { q: 'In welchem Jahrhundert kam das Uhrmacherhandwerk nach Genf?', r: 'Im 16. Jahrhundert', d: ['Im 14. Jahrhundert', 'Im 18. Jahrhundert', 'Im 19. Jahrhundert'] },
          { q: 'Woher stammten die Glaubensflüchtlinge?', r: 'Aus Frankreich', d: ['Aus Italien', 'Aus Deutschland', 'Aus England'] },
          { q: 'Entlang welcher Region verbreitete sich die Fertigung?', r: 'Entlang des Jurabogens', d: ['Im Engadin', 'Im Wallis', 'Am Bodensee'] },
          { q: 'Wann arbeiteten viele Bauern an den Zahnrädern?', r: 'Im Winter', d: ['Im Frühling', 'Im Sommer', 'Im Herbst'] },
          { q: 'In welcher Stadt wurde 1969 die erste Schweizer Quarzuhr vorgestellt?', r: 'In Neuenburg', d: ['In Genf', 'In Zürich', 'In Basel'] },
        ],
      },
      {
        title: 'Der Weg des Kaffees',
        text: 'Die Kaffeepflanze stammt ursprünglich aus dem Hochland von Äthiopien und wächst heute im sogenannten Kaffeegürtel rund um den Äquator. Nach der Ernte werden die reifen roten Kirschen getrocknet und von ihrer Schale befreit. Erst durch das Rösten bei etwa 200 Grad Celsius entstehen über 800 verschiedene Aromastoffe. In der Schweiz liegt der Verbrauch bei rund drei Tassen pro Tag.',
        qs: [
          { q: 'Aus welchem Land stammt die Kaffeepflanze ursprünglich?', r: 'Aus Äthiopien', d: ['Aus Brasilien', 'Aus Kolumbien', 'Aus Indien'] },
          { q: 'Welche Farbe haben die reifen Kaffeekirschen?', r: 'Rot', d: ['Grün', 'Blau', 'Braun'] },
          { q: 'Bei welcher Temperatur wird Kaffee etwa geröstet?', r: 'Bei etwa 200 Grad Celsius', d: ['Bei etwa 80 Grad Celsius', 'Bei etwa 120 Grad Celsius', 'Bei etwa 400 Grad Celsius'] },
          { q: 'Wie viele Aromastoffe entstehen beim Rösten?', r: 'Über 800', d: ['Rund 50', 'Rund 200', 'Über 5\'000'] },
          { q: 'Wie hoch ist der tägliche Verbrauch in der Schweiz laut Text?', r: 'Rund drei Tassen', d: ['Eine Tasse', 'Rund fünf Tassen', 'Rund acht Tassen'] },
        ],
      },
      {
        title: 'Das gelbe Postauto',
        text: 'Im Jahr 1906 fuhr in der Schweiz das erste motorisierte Postauto zwischen Bern und Detligen. Zuvor hatten jahrhundertelang Pferdekutschen Briefe und Reisende über die Alpenpässe befördert. Auf engen Bergstrassen ertönt bis heute das berühmte Dreiklanghorn mit den Tönen Cis, E und A. Heute legen die gelben Busse jährlich über 130 Millionen Kilometer zurück.',
        qs: [
          { q: 'In welchem Jahr fuhr das erste motorisierte Postauto?', r: '1906', d: ['1886', '1918', '1932'] },
          { q: 'Welche beiden Orte verband die erste Linie?', r: 'Bern und Detligen', d: ['Zürich und Baden', 'Luzern und Stans', 'Chur und Arosa'] },
          { q: 'Womit wurden zuvor Post und Reisende über Pässe befördert?', r: 'Mit Pferdekutschen', d: ['Mit Dampfbooten', 'Mit Seilbahnen', 'Mit Velos'] },
          { q: 'Welche Töne erklingen beim Dreiklanghorn?', r: 'Cis, E und A', d: ['C, F und G', 'D, G und H', 'A, C und F'] },
          { q: 'Wie viele Kilometer legen die Postautos heute jährlich etwa zurück?', r: 'Über 130 Millionen', d: ['Rund 15 Millionen', 'Rund 50 Millionen', 'Über 500 Millionen'] },
        ],
      },
    ],
  };

  ET.register({
    id: 'merk_text',
    bereich: 'Merkfähigkeit',
    name: 'Text merken',
    kurz: 'Einen kurzen Sachtext einprägen und Fakten aus dem Gedächtnis beantworten.',
    info: 'Lies den kurzen Sachtext aufmerksam und präge dir Zahlen, Orte und Zusammenhänge ein. Nach einer kurzen Pause beantwortest du Fragen ohne den Text.',
    learnInfo: 'Lies den Text aufmerksam und präge dir alle wichtigen Angaben ein. Am Ende der Testsimulation folgen Fragen dazu.',
    recallInfo: 'Beantworte die Fragen zu dem Text, den du am Anfang der Testsimulation gelesen hast.',
    anzahl: [1],
    optionen: [PAUSE_OPTION],
    maxPoints: (lvl) => (lvl === 1 ? 4 : 5),
    async run(stage, ctx) {
      const phase = ctx.phase || 'normal';
      const mem = ctx.session && ctx.session.mem;
      const bank = MERK_TEXTS[ctx.level] || MERK_TEXTS[2];

      if (phase === 'learn') {
        const item = pick(bank);
        if (mem) mem.merk_text = item;
        const done = h('button', { type: 'button', class: 'btn primary' }, 'Weiter');
        stage.replaceChildren(
          h('div', { class: 'ui' },
            h('p', { class: 'muted', style: 'margin-bottom:10px' }, 'Präge dir diesen Text gut ein. Die Fragen dazu kommen am Ende der Simulation.'),
            h('div', { class: 'reading-box' }, h('h3', {}, item.title), h('p', {}, item.text)),
            h('div', { class: 'btn-row' }, done)));
        await new Promise((res) => (done.onclick = res));
        return { points: 0, max: 0 };
      }

      let item;
      if (phase === 'recall' && mem && mem.merk_text) {
        item = mem.merk_text;
      } else {
        item = pick(bank);
        const goBtn = h('button', { type: 'button', class: 'btn primary' }, 'Ich habe mir den Text gemerkt');
        stage.replaceChildren(
          h('div', { class: 'ui' },
            h('p', { class: 'kicker' }, 'Schritt 1 · Text einprägen'),
            h('div', { class: 'reading-box', style: 'margin-top:10px' }, h('h3', {}, item.title), h('p', {}, item.text)),
            h('div', { class: 'btn-row' }, goBtn)));
        await new Promise((res) => (goBtn.onclick = res));
        await afterLearn(stage, ctx);
      }

      /* Abfrage aller Fragen auf einer übersichtlichen Seite */
      const qAns = Array(item.qs.length).fill(null);
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');
      const prepared = item.qs.map((q) => ({ ...q, opts: shuffle([q.r, ...q.d]) }));

      const blocks = prepared.map((q, qi) => {
        const btns = q.opts.map((opt, oi) =>
          h('button', {
            type: 'button',
            class: 'choice',
            onclick: () => {
              qAns[qi] = opt;
              btns.forEach((b, bi) => b.classList.toggle('sel', bi === oi));
              done.disabled = qAns.includes(null);
            },
          }, opt));
        return h('div', { class: 'vd-q' },
          h('p', { class: 'vd-q-title' }, `${qi + 1}. ${q.q}`),
          h('div', { class: 'choices vd-choices' }, btns));
      });

      stage.replaceChildren(
        h('div', { class: 'ui' },
          h('p', { class: 'kicker' }, `Abfrage · ${item.title}`),
          blocks,
          h('div', { class: 'btn-row' }, done)));
      await new Promise((res) => (done.onclick = res));

      let pts = 0;
      const tr = prepared.map((q, i) => {
        const ok = qAns[i] === q.r;
        if (ok) pts++;
        return `<tr class="${ok ? '' : 'bad'}"><td>Frage ${i + 1}</td><td><strong>${esc(q.r)}</strong>${ok ? '' : ` (deine Wahl: ${esc(qAns[i])})`}</td><td>${ok ? '✓' : '✗'}</td></tr>`;
      });

      return {
        points: pts, max: prepared.length,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: 'Achte beim Lesen gezielt auf die W-Fragen: Wer, Was, Wo, Wann und Wie viele? Wiederhole Zahlen kurz innerlich.',
      };
    },
  });

  ET._testMerk = { PICS, MERK_TEXTS, buildPicSet };
})();
