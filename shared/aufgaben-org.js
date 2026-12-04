/* Aufgabentypen für Organisation und Vernetztes Denken (Phase 4):
   - Organisationsfähigkeit: Terminplanung (id: 'terminplanung', Generator mit exaktem Solver)
   - Vernetztes Denken: Unternehmensgeschichte (id: 'unternehmen', Generator mit Organigramm und 3 Fragen)
   Alle Inhalte sind eigenständig erzeugt; jede Aufgabe hat eine im Code berechnete Lösung. */
(function () {
  'use strict';
  const { h, rnd, pick, shuffle, fmt, esc } = ET;

  /* =========================================================================
     1. ORGANISATIONSFÄHIGKEIT: TERMINPLANUNG (WOCHENPLAN + SOLVER)
     ========================================================================= */
  const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
  const DAY_FULL = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
  const SLOTS = 18; /* 08:00 bis 17:00 in 30-Minuten-Schritten: 0=08:00, 8=12:00, 10=13:00, 18=17:00 */
  const LUNCH = [8, 9];

  const slotTime = (s) => {
    const mins = 8 * 60 + s * 30;
    return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${mins % 60 === 0 ? '00' : '30'}`;
  };
  const durLabel = (slots) => {
    const hrs = slots / 2;
    return Number.isInteger(hrs) ? `${hrs} h` : `${hrs.toFixed(1)} h`;
  };

  const FIXED_TITLES = [
    'E-Mails bearbeiten', 'Teamsitzung', 'Post sortieren', 'Lager prüfen',
    'Bericht schreiben', 'Telefonkonferenz', 'Schulung Hygiene', 'Kundengespräch',
    'Protokoll erstellen', 'Lieferung annehmen', 'Kurzbesprechung', 'Praxisbesuch',
    'Zahnarzt', 'Planung nächste Woche', 'Dossier abgeben', 'Apéro im Team',
  ];
  const TASK_TITLES_SHORT = [
    'Gespräch mit Frau Keller', 'Gespräch mit Herrn Meier', 'Projektbesprechung',
    'Bestellungen vorbereiten', 'Qualitätsprüfung', 'Hausrundgang mit Gästen',
    'Einführung neue Lernende', 'Monatsplanung', 'Teamworkshop', 'Dossier abschliessen',
  ];
  const TASK_TITLES_LONG = [
    'Klausur mit Übernachtung', 'Weiterbildung auswärts', 'Fachtagung (2 Halbtage)',
  ];

  /* Prüft, ob ein Termin an (day, startSlot) physikalisch ins Raster passt (ohne Überschneidung/Mittagspause) */
  function occupiedCells(task, day, start) {
    if (start % 2 !== 0) return null; /* Beginn immer zur vollen Stunde */
    if (task.twoDay) {
      /* 8 h über 2 aufeinanderfolgende Tage: Tag d 13:00-17:00 (10..17) + Tag d+1 08:00-12:00 (0..7) */
      if (start !== 10 || day < 0 || day > 3) return null;
      const cells = [];
      for (let s = 10; s < 18; s++) cells.push([day, s]);
      for (let s = 0; s < 8; s++) cells.push([day + 1, s]);
      return cells;
    }
    if (day < 0 || day > 4 || start < 0 || start + task.dur > SLOTS) return null;
    if (start < 8 && start + task.dur > 8) return null; /* darf nicht über Mittagspause 12-13 gehen */
    if (start === 8 || start === 9) return null;
    const cells = [];
    for (let s = start; s < start + task.dur; s++) cells.push([day, s]);
    return cells;
  }

  function matchesRule(rule, day, start) {
    if (!rule || rule.type === 'any') return true;
    if (rule.type === 'am') return start < 8;
    if (rule.type === 'pm') return start >= 10;
    if (rule.type === 'day') return day === rule.day;
    if (rule.type === 'after') return day > rule.day;
    if (rule.type === 'before') return day < rule.day;
    if (rule.type === 'after_am') return day > rule.day && start < 8;
    if (rule.type === 'before_pm') return day < rule.day && start >= 10;
    return true;
  }

  function ruleText(rule) {
    if (!rule || rule.type === 'any') return '';
    if (rule.type === 'am') return 'vormittags';
    if (rule.type === 'pm') return 'nachmittags';
    if (rule.type === 'day') return `zwingend ${DAY_FULL[rule.day]}`;
    if (rule.type === 'after') return `erst nach ${DAY_FULL[rule.day]}`;
    if (rule.type === 'before') return `vor ${DAY_FULL[rule.day]}`;
    if (rule.type === 'after_am') return `nach ${DAY_FULL[rule.day]} und vormittags`;
    if (rule.type === 'before_pm') return `vor ${DAY_FULL[rule.day]} und nachmittags`;
    return '';
  }

  function placementText(task, p) {
    if (task.twoDay) {
      return `${DAYS[p.day]} 13:00 bis 17:00 und ${DAYS[p.day + 1]} 08:00 bis 12:00`;
    }
    return `${DAYS[p.day]} ${slotTime(p.start)} bis ${slotTime(p.start + task.dur)}`;
  }

  function makeGrid() {
    return Array.from({ length: 5 }, () => {
      const col = Array(SLOTS).fill(false);
      col[LUNCH[0]] = true;
      col[LUNCH[1]] = true;
      return col;
    });
  }

  function canPlace(grid, cells) {
    return cells && cells.every(([d, s]) => !grid[d][s]);
  }
  function setCells(grid, cells, val) {
    for (const [d, s] of cells) grid[d][s] = val;
  }

  /* Exakter Backtracking-Solver: sucht bis zu `limit` gültige Komplettlösungen */
  function solveSchedule(fixedGrid, tasks, limit = 2) {
    const grid = fixedGrid.map((c) => c.slice());
    const domains = tasks.map((t, idx) => {
      const opts = [];
      for (let d = 0; d < 5; d++) {
        for (let s = 0; s < SLOTS; s += 2) {
          if (!matchesRule(t.rule, d, s)) continue;
          const cells = occupiedCells(t, d, s);
          if (canPlace(grid, cells)) opts.push({ day: d, start: s, cells });
        }
      }
      return { idx, opts };
    });
    /* Engste Domäne zuerst -> sehr schnelles Backtracking */
    domains.sort((a, b) => a.opts.length - b.opts.length);
    const sols = [];
    const cur = Array(tasks.length);

    function dfs(pos) {
      if (sols.length >= limit) return;
      if (pos === domains.length) {
        sols.push(cur.map((x) => ({ day: x.day, start: x.start })));
        return;
      }
      const { idx, opts } = domains[pos];
      for (const opt of opts) {
        if (!canPlace(grid, opt.cells)) continue;
        setCells(grid, opt.cells, true);
        cur[idx] = opt;
        dfs(pos + 1);
        setCells(grid, opt.cells, false);
        if (sols.length >= limit) return;
      }
    }
    dfs(0);
    return sols;
  }

  /* Baut einen garantiert eindeutig lösbaren Wochenplan */
  function genTerminplanung(lvl) {
    const specs = lvl === 1
      ? [{ dur: 8, twoDay: false }, { dur: 6, twoDay: false }, { dur: 4, twoDay: false }]
      : lvl === 2
        ? [{ dur: 16, twoDay: true }, { dur: 8, twoDay: false }, { dur: 6, twoDay: false }, { dur: 3, twoDay: false }]
        : [{ dur: 16, twoDay: true }, { dur: 8, twoDay: false }, { dur: 6, twoDay: false }, { dur: 5, twoDay: false }, { dur: 4, twoDay: false }];

    for (let attempt = 0; attempt < 250; attempt++) {
      const grid = makeGrid();
      const shortNames = shuffle(TASK_TITLES_SHORT);
      const longNames = shuffle(TASK_TITLES_LONG);
      let si = 0, li = 0;

      const tasks = specs.map((sp, id) => ({
        id,
        title: sp.twoDay ? longNames[li++] : shortNames[si++],
        dur: sp.dur,
        twoDay: sp.twoDay,
        rule: { type: 'any' },
      }));

      /* 1. Geplante Termine zufällig, aber gültig als Ziel-Lösung setzen */
      const solution = [];
      let placedOk = true;
      for (const t of tasks) {
        const cands = [];
        for (let d = 0; d < 5; d++) {
          for (let s = 0; s < SLOTS; s += 2) {
            const cells = occupiedCells(t, d, s);
            if (canPlace(grid, cells)) cands.push({ day: d, start: s, cells });
          }
        }
        if (!cands.length) { placedOk = false; break; }
        const chosen = pick(cands);
        setCells(grid, chosen.cells, true);
        solution.push({ day: chosen.day, start: chosen.start });
      }
      if (!placedOk) continue;

      /* 2. Restliche freie Halbtage mit realistischen fixen Terminen füllen */
      const fixedGrid = makeGrid();
      const fixed = [];
      const fixedNames = shuffle(FIXED_TITLES);
      let fi = 0;

      /* Maximal freie Abschnitte finden, die nicht von der Lösung belegt sind */
      for (let d = 0; d < 5; d++) {
        for (const [hStart, hEnd] of [[0, 8], [10, 18]]) {
          let s = hStart;
          while (s < hEnd) {
            if (grid[d][s]) { s++; continue; }
            let e = s;
            while (e < hEnd && !grid[d][e]) e++;
            const span = e - s;
            /* Wenn ein ganzer Halbtag frei ist, oft einen 3- bis 5-Slot-Block hineinlegen, teils mit :30-Ende */
            if (span >= 2) {
              const len = span >= 6 ? pick([3, 4, 5]) : span >= 4 ? pick([2, 3, 4]) : span;
              const offset = span > len ? rnd(0, Math.min(2, span - len)) : 0;
              const fs = s + offset;
              const fe = fs + len;
              fixed.push({ day: d, start: fs, dur: len, title: fixedNames[fi++ % fixedNames.length] });
              for (let k = fs; k < fe; k++) fixedGrid[d][k] = true;
            }
            s = e;
          }
        }
      }

      /* 3. Optionale sinnvolle Regeln vergeben (passend zur Ziel-Lösung), bis Lösung eindeutig ist */
      let sols = solveSchedule(fixedGrid, tasks, 2);
      const maxRules = lvl === 1 ? 1 : lvl === 2 ? 2 : 3;
      let rulesAdded = 0;

      /* Wenn noch mehrdeutig: zuerst versuchen, 1-2 zusätzliche kleine fixe Blöcke in freie Nischen zu setzen */
      for (let extra = 0; extra < 4 && sols.length > 1; extra++) {
        const alt = sols[1];
        /* Einen freien Slot finden, den Lösung 2 nutzt, Lösung 1 aber nicht */
        const diffCells = [];
        tasks.forEach((t, i) => {
          const c2 = occupiedCells(t, alt[i].day, alt[i].start);
          for (const [d, s] of c2) {
            if (!grid[d][s] && !fixedGrid[d][s]) diffCells.push([d, s]);
          }
        });
        if (!diffCells.length) break;
        const [bd, bs] = pick(diffCells);
        const startSlot = bs % 2 === 0 ? bs : Math.max(bs < 8 ? 0 : 10, bs - 1);
        const halfEnd = bs < 8 ? 8 : 18;
        let len = 0;
        while (startSlot + len < halfEnd && len < 3 && !grid[bd][startSlot + len] && !fixedGrid[bd][startSlot + len]) len++;
        if (len >= 2) {
          fixed.push({ day: bd, start: startSlot, dur: len, title: fixedNames[fi++ % fixedNames.length] });
          for (let k = startSlot; k < startSlot + len; k++) fixedGrid[bd][k] = true;
          sols = solveSchedule(fixedGrid, tasks, 2);
        } else {
          break;
        }
      }

      /* Wenn weiterhin mehrdeutig: passende Regel auf einen noch ungebundenen Termin setzen */
      while (sols.length > 1 && rulesAdded < maxRules) {
        const alt = sols[1];
        const diffIdx = tasks.map((_, i) => i).filter((i) => !tasks[i].twoDay && tasks[i].rule.type === 'any' &&
          (solution[i].day !== alt[i].day || solution[i].start !== alt[i].start));
        if (!diffIdx.length) break;
        const i = pick(diffIdx);
        const sol = solution[i];
        const cands = [];
        if (sol.start < 8 && alt[i].start >= 10) cands.push({ type: 'am' });
        if (sol.start >= 10 && alt[i].start < 8) cands.push({ type: 'pm' });
        if (sol.day > 1 && alt[i].day <= sol.day - 1) cands.push({ type: 'after', day: sol.day - 1 });
        if (sol.day < 3 && alt[i].day >= sol.day + 1) cands.push({ type: 'before', day: sol.day + 1 });
        if (sol.day > 1 && sol.start < 8 && (alt[i].day <= sol.day - 1 || alt[i].start >= 10)) cands.push({ type: 'after_am', day: sol.day - 1 });
        cands.push({ type: 'day', day: sol.day });

        const chosenRule = cands[0];
        tasks[i].rule = chosenRule;
        rulesAdded++;
        sols = solveSchedule(fixedGrid, tasks, 2);
      }

      if (sols.length !== 1) continue;
      /* Sicherstellen, dass auf Stufe 2 und 3 mindestens 1 echte Regel vorhanden ist */
      if (lvl >= 2 && rulesAdded === 0) {
        const idx = tasks.findIndex((t) => !t.twoDay);
        if (idx >= 0) {
          const sol = solution[idx];
          tasks[idx].rule = sol.start < 8 ? { type: 'am' } : { type: 'day', day: sol.day };
          sols = solveSchedule(fixedGrid, tasks, 2);
          if (sols.length !== 1) continue;
        }
      }

      const exactSol = sols[0];
      const wegParts = tasks.map((t, i) => {
        const r = ruleText(t.rule);
        return `${t.title} (${durLabel(t.dur)}${r ? ', ' + r : ''}) passt eindeutig auf ${placementText(t, exactSol[i])}`;
      });

      return {
        fixed,
        fixedGrid,
        tasks,
        solution: exactSol,
        weg: 'Suche zuerst die engsten Termine (8-Stunden-Termin über 2 Tage und Termine mit Bedingung). ' + wegParts.join('. ') + '.',
      };
    }
    throw new Error('Terminplanung konnte nicht erzeugt werden');
  }

  ET.register({
    id: 'terminplanung',
    bereich: 'Organisationsfähigkeit',
    name: 'Terminplanung',
    kurz: 'Termine nach Regeln eindeutig in einen Wochenplan eintragen.',
    info: 'Trage alle offenen Termine in den Wochenplan ein. Regeln: Beginn immer zur vollen Stunde, keine Überschneidungen, Mittagspause von 12:00 bis 13:00 bleibt frei. Nur Termine über 4 Stunden (8 h) gehen über zwei Tage (Nachmittag + nächster Vormittag). Tippe erst einen Termin an, dann die gewünschte Startstunde im Plan.',
    anzahl: [1, 2, 3],
    maxPoints: (lvl) => [3, 4, 5][lvl - 1],
    async run(stage, ctx) {
      const q = genTerminplanung(ctx.level);
      const placed = Array(q.tasks.length).fill(null);
      let sel = 0;
      let msg = '';

      const listEl = h('div', { class: 'tp-list' });
      const msgEl = h('div', { class: 'tp-msg small muted' });
      const calEl = h('div', { class: 'tp-cal' });
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');

      function currentGrid(ignoreIdx) {
        const g = q.fixedGrid.map((c) => c.slice());
        placed.forEach((p, idx) => {
          if (!p || idx === ignoreIdx) return;
          const cells = occupiedCells(q.tasks[idx], p.day, p.start);
          if (cells) setCells(g, cells, true);
        });
        return g;
      }

      function nextOpen() {
        const idx = placed.findIndex((p) => !p);
        return idx >= 0 ? idx : sel;
      }

      function tryPlace(day, start) {
        if (sel == null) return;
        const t = q.tasks[sel];
        const cells = occupiedCells(t, day, start);
        if (!cells) {
          msg = t.twoDay
            ? `${t.title} dauert 8 h und muss um 13:00 (Mo bis Do) starten.`
            : `${t.title} passt an dieser Startzeit nicht (Mittagspause oder Feierabend).`;
          draw();
          return;
        }
        const g = currentGrid(sel);
        if (!canPlace(g, cells)) {
          msg = `${t.title} überschneidet sich hier mit einem anderen Termin.`;
          draw();
          return;
        }
        placed[sel] = { day, start };
        msg = '';
        sel = nextOpen();
        draw();
      }

      function draw() {
        /* Aufgabenliste */
        listEl.replaceChildren(...q.tasks.map((t, idx) => {
          const p = placed[idx];
          const rule = ruleText(t.rule);
          const isSel = idx === sel;
          const row = h('div', { class: 'tp-item' + (isSel ? ' sel' : '') + (p ? ' set' : '') },
            h('button', {
              type: 'button',
              class: 'tp-pick',
              onclick: () => { sel = idx; msg = ''; draw(); },
            },
              h('span', { class: 'tp-title' }, t.title),
              h('span', { class: 'tp-meta' },
                durLabel(t.dur),
                t.twoDay ? ' · 2 Tage' : '',
                rule ? ` · ${rule}` : '',
                p ? ` · eingetragen: ${placementText(t, p)}` : '')),
            p ? h('button', {
              type: 'button',
              class: 'tp-clear',
              'aria-label': `${t.title} entfernen`,
              onclick: () => { placed[idx] = null; sel = idx; msg = ''; draw(); },
            }, '×') : null);
          return row;
        }));

        const active = q.tasks[sel];
        msgEl.textContent = msg || (placed.includes(null) && active
          ? `Gewählt: ${active.title} (${durLabel(active.dur)}). Tippe unten auf eine freie volle Stunde.`
          : 'Alle Termine sind eingetragen. Prüfe den Plan oder klicke auf «Fertig».');
        msgEl.classList.toggle('err', Boolean(msg));

        /* Wochenplan-Raster: 1 Kopfzeile + 18 Halbstunden-Zeilen */
        const nodes = [];
        nodes.push(h('div', { class: 'tp-head', style: 'grid-row:1;grid-column:1' }, ''));
        DAYS.forEach((d, di) => {
          nodes.push(h('div', { class: 'tp-head', style: `grid-row:1;grid-column:${di + 2}` }, d));
        });

        /* Stundenbeschriftung links (08..16) */
        for (let hr = 0; hr < 9; hr++) {
          const r = 2 + hr * 2;
          nodes.push(h('div', { class: 'tp-time' + (hr === 4 ? ' lunch' : ''), style: `grid-row:${r} / span 2;grid-column:1` }, `${String(8 + hr).padStart(2, '0')}:00`));
        }

        /* Klickbare Vollstunden-Zellen (Hintergrund) */
        for (let d = 0; d < 5; d++) {
          for (let hr = 0; hr < 9; hr++) {
            const s = hr * 2;
            const r = 2 + s;
            if (hr === 4) {
              nodes.push(h('div', { class: 'tp-slot lunch', style: `grid-row:${r} / span 2;grid-column:${d + 2}` }, d === 2 ? 'Mittag' : ''));
            } else {
              nodes.push(h('button', {
                type: 'button',
                class: 'tp-slot',
                style: `grid-row:${r} / span 2;grid-column:${d + 2}`,
                'aria-label': `${DAY_FULL[d]} ${slotTime(s)}`,
                onclick: () => tryPlace(d, s),
              }));
            }
          }
        }

        /* Fixe Termine */
        for (const f of q.fixed) {
          nodes.push(h('div', {
            class: 'tp-block fixed',
            style: `grid-row:${2 + f.start} / span ${f.dur};grid-column:${f.day + 2}`,
            title: `${f.title} (${slotTime(f.start)} bis ${slotTime(f.start + f.dur)})`,
          }, h('span', {}, f.title), h('small', {}, `${slotTime(f.start)} bis ${slotTime(f.start + f.dur)}`)));
        }

        /* Geplante (vom Lernenden gesetzte) Termine */
        placed.forEach((p, idx) => {
          if (!p) return;
          const t = q.tasks[idx];
          const mkBlock = (day, start, dur, part) => h('button', {
            type: 'button',
            class: 'tp-block user' + (idx === sel ? ' sel' : ''),
            style: `grid-row:${2 + start} / span ${dur};grid-column:${day + 2}`,
            title: 'Antippen zum Entfernen',
            onclick: () => { placed[idx] = null; sel = idx; msg = ''; draw(); },
          }, h('span', {}, t.title + (part ? ` (${part})` : '')), h('small', {}, `${slotTime(start)} bis ${slotTime(start + dur)}`));
          if (t.twoDay) {
            nodes.push(mkBlock(p.day, 10, 8, '1/2'));
            nodes.push(mkBlock(p.day + 1, 0, 8, '2/2'));
          } else {
            nodes.push(mkBlock(p.day, p.start, t.dur, ''));
          }
        });

        calEl.replaceChildren(...nodes);
        done.disabled = placed.includes(null);
      }

      draw();
      stage.append(h('div', { class: 'ui tp-ui' }, listEl, msgEl, calEl, h('div', { class: 'btn-row' }, done)));
      await new Promise((res) => (done.onclick = res));

      let pts = 0;
      const tr = q.tasks.map((t, i) => {
        const ok = placed[i].day === q.solution[i].day && placed[i].start === q.solution[i].start;
        if (ok) pts++;
        return `<tr class="${ok ? '' : 'bad'}"><td>${esc(t.title)}</td><td><strong>${esc(placementText(t, q.solution[i]))}</strong></td><td>${ok ? '✓' : 'deine Wahl: ' + esc(placementText(t, placed[i]))}</td></tr>`;
      });

      return {
        points: pts,
        max: q.tasks.length,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: q.weg,
      };
    },
  });

  /* =========================================================================
     2. VERNETZTES DENKEN: UNTERNEHMENSGESCHICHTE (GENERATOR)
     ========================================================================= */
  const FIRMS = [
    { name: 'ALPENBLICK GmbH', alt: ['ALPENBERG AG', 'BERGBLICK GmbH'] },
    { name: 'NORDSTERN AG', alt: ['NORDLICHT GmbH', 'STERNWERK AG'] },
    { name: 'LINDENHOF GmbH', alt: ['LINDENPARK AG', 'HOFWERK GmbH'] },
    { name: 'SEEPARK AG', alt: ['SEEFELD GmbH', 'PARKWERK AG'] },
    { name: 'RHEINWERK GmbH', alt: ['RHEINBLICK AG', 'WERKSTATT GmbH'] },
    { name: 'SONNENFELD AG', alt: ['SONNENBERG GmbH', 'FELDPARK AG'] },
    { name: 'KRONENHOF GmbH', alt: ['KRONENBERG AG', 'HOFMANN GmbH'] },
    { name: 'TANNENBACH AG', alt: ['TANNENWALD GmbH', 'BACHWERK AG'] },
  ];
  const FIRST_F = ['Anna', 'Nina', 'Lara', 'Sarah', 'Elena', 'Mirjam', 'Celine', 'Nadia', 'Lea', 'Rahel'];
  const FIRST_M = ['Lukas', 'Marco', 'Jonas', 'David', 'Simon', 'Tobias', 'Fabian', 'Sandro', 'Reto', 'Pascal'];
  const LAST_NAMES = ['Brunner', 'Keller', 'Steiner', 'Baumann', 'Frei', 'Moser', 'Graf', 'Widmer', 'Hofer', 'Wyss', 'Roth', 'Gerber', 'Schmid', 'Bucher'];
  const BRANCHEN = ['ein Gesundheitszentrum', 'eine Holzbau-Firma', 'eine Bäckerei-Kette', 'einen Pflegedienst', 'ein Elektrogeschäft', 'eine Gärtnerei', 'ein Treuhandbüro'];

  function genPeople(n) {
    const lasts = shuffle(LAST_NAMES).slice(0, n);
    const fNames = shuffle(FIRST_F);
    const mNames = shuffle(FIRST_M);
    let fi = 0, mi = 0;
    return lasts.map((last, i) => {
      const fem = i % 2 === 0 ? Math.random() < 0.55 : Math.random() < 0.45;
      return {
        name: `${fem ? fNames[fi++] : mNames[mi++]} ${last}`,
        fem,
      };
    });
  }

  function genUnternehmen(lvl) {
    const firm = pick(FIRMS);
    const branche = pick(BRANCHEN);
    const year = rnd(2014, 2021);
    const count = lvl === 1 ? 3 : 4;
    const people = genPeople(count);

    /* Eindeutige Umsätze, Pensen und Eintrittsjahre vergeben */
    const umsaetze = shuffle([110, 135, 160, 185, 210, 240, 275]).slice(0, count).map((x) => x * 1000);
    const pensen = shuffle([60, 70, 80, 90, 100]).slice(0, count);
    const years = [year];
    while (years.length < count) {
      const y = year + rnd(1, 5);
      if (!years.includes(y)) years.push(y);
    }
    years.sort((a, b) => a - b);

    const ceo = people[0];
    const staff = people.slice(1);
    let story, roles, orgSlots, tableRows;

    if (lvl === 1) {
      story = `Im Jahr ${year} gründet ${ceo.name} die Firma ${firm.name} (${branche}). Neben der eigenen Arbeit in der Geschäftsführung beschäftigt ${ceo.fem ? 'sie' : 'er'} zwei Mitarbeitende.`;
      roles = { [ceo.name]: 'Geschäftsführung', [staff[0].name]: 'Mitarbeitende', [staff[1].name]: 'Mitarbeitende' };
      orgSlots = [
        { key: 'ceo', label: 'Geschäftsführung', group: 'ceo', valid: [ceo.name] },
        { key: 's1', label: 'Mitarbeitende', group: 'staff', valid: staff.map((p) => p.name) },
        { key: 's2', label: 'Mitarbeitende', group: 'staff', valid: staff.map((p) => p.name) },
      ];
      tableRows = people.map((p, i) => ({ name: p.name, umsatz: umsaetze[i], pensum: pensen[i], eintritt: years[i] }));
    } else if (lvl === 2) {
      const deputy = staff[0];
      const others = staff.slice(1);
      story = `Im Jahr ${year} gründet ${ceo.name} die Firma ${firm.name} (${branche}) und übernimmt die Geschäftsführung. ${deputy.name} unterstützt als Teamleitung. Zwei weitere Personen arbeiten als Mitarbeitende im Betrieb.`;
      roles = { [ceo.name]: 'Geschäftsführung', [deputy.name]: 'Teamleitung', [others[0].name]: 'Mitarbeitende', [others[1].name]: 'Mitarbeitende' };
      orgSlots = [
        { key: 'ceo', label: 'Geschäftsführung', group: 'ceo', valid: [ceo.name] },
        { key: 'dep', label: 'Teamleitung', group: 'dep', valid: [deputy.name] },
        { key: 's1', label: 'Mitarbeitende', group: 'staff', valid: others.map((p) => p.name) },
        { key: 's2', label: 'Mitarbeitende', group: 'staff', valid: others.map((p) => p.name) },
      ];
      tableRows = people.map((p, i) => ({ name: p.name, umsatz: umsaetze[i], pensum: pensen[i], eintritt: years[i] }));
    } else {
      /* Stufe 3: Übergabe der Geschäftsführung (Gründer != aktuelle Geschäftsführung!) */
      const founder = staff[0];
      const deputy = staff[1];
      const member = staff[2];
      const switchYear = Math.min(2025, year + 3);
      story = `Im Jahr ${year} gründet ${founder.name} die Firma ${firm.name} (${branche}). Im Jahr ${switchYear} übergibt ${founder.fem ? 'sie' : 'er'} die Geschäftsführung an ${ceo.name} und arbeitet seither im Bereich Beratung mit. ${deputy.name} übernimmt die Stellvertretung, während ${member.name} in der Administration tätig ist.`;
      roles = { [ceo.name]: 'Geschäftsführung', [deputy.name]: 'Stellvertretung', [founder.name]: 'Beratung', [member.name]: 'Administration' };
      orgSlots = [
        { key: 'ceo', label: 'Geschäftsführung', group: 'ceo', valid: [ceo.name] },
        { key: 'dep', label: 'Stellvertretung', group: 'dep', valid: [deputy.name] },
        { key: 'ber', label: 'Beratung', group: 'ber', valid: [founder.name] },
        { key: 'adm', label: 'Administration', group: 'adm', valid: [member.name] },
      ];
      /* Gründer hat sicher das früheste Eintrittsjahr */
      const otherYears = years.slice(1);
      tableRows = [
        { name: founder.name, umsatz: umsaetze[0], pensum: pensen[0], eintritt: year },
        { name: ceo.name, umsatz: umsaetze[1], pensum: pensen[1], eintritt: otherYears[0] },
        { name: deputy.name, umsatz: umsaetze[2], pensum: pensen[2], eintritt: otherYears[1] },
        { name: member.name, umsatz: umsaetze[3], pensum: pensen[3], eintritt: otherYears[2] },
      ];
    }

    const rows = shuffle(tableRows);
    const names = rows.map((r) => r.name);
    const maxRev = rows.slice().sort((a, b) => b.umsatz - a.umsatz)[0];
    const minRev = rows.slice().sort((a, b) => a.umsatz - b.umsatz)[0];
    const minPen = rows.slice().sort((a, b) => a.pensum - b.pensum)[0];
    const maxPen = rows.slice().sort((a, b) => b.pensum - a.pensum)[0];
    const ceoRow = rows.find((r) => r.name === ceo.name);
    const totalRev = rows.reduce((s, r) => s + r.umsatz, 0);

    /* 3 Fragen aus Text + Tabelle berechnen */
    const questions = [];

    /* Frage 1: Tabelle direkt auswerten */
    if (Math.random() < 0.5) {
      questions.push({
        q: 'Welche Person hat am meisten Umsatz erzielt?',
        opts: shuffle(names),
        r: maxRev.name,
        weg: `${maxRev.name} hat mit CHF ${fmt(maxRev.umsatz)} den höchsten Umsatz.`,
      });
    } else {
      questions.push({
        q: 'Welche Person hat das kleinste Arbeitspensum?',
        opts: shuffle(names),
        r: minPen.name,
        weg: `${minPen.name} arbeitet mit ${minPen.pensum} % im tiefsten Pensum.`,
      });
    }

    /* Frage 2: Text und Tabelle kombinieren */
    if (lvl === 1) {
      const otherPen = shuffle(rows.map((r) => `${r.pensum} %`));
      questions.push({
        q: 'Welches Arbeitspensum hat die Person in der Geschäftsführung?',
        opts: otherPen,
        r: `${ceoRow.pensum} %`,
        weg: `Laut Text führt ${ceo.name} die Firma. In der Tabelle steht ein Pensum von ${ceoRow.pensum} %.`,
      });
    } else if (lvl === 2) {
      questions.push({
        q: 'Wie hoch ist der Umsatz der Person in der Geschäftsführung?',
        opts: shuffle(rows.map((r) => `CHF ${fmt(r.umsatz)}`)),
        r: `CHF ${fmt(ceoRow.umsatz)}`,
        weg: `Die Geschäftsführung liegt bei ${ceo.name}. In der Tabelle steht ein Umsatz von CHF ${fmt(ceoRow.umsatz)}.`,
      });
    } else {
      /* Stufe 3: Kombination aus Rolle/Eintritt/Umsatz */
      questions.push({
        q: 'Welche Funktion hat die Person mit dem tiefsten Umsatz?',
        opts: shuffle(['Geschäftsführung', 'Stellvertretung', 'Beratung', 'Administration']),
        r: roles[minRev.name],
        weg: `Den tiefsten Umsatz hat ${minRev.name} (CHF ${fmt(minRev.umsatz)}). Laut Text arbeitet diese Person in der Funktion ${roles[minRev.name]}.`,
      });
    }

    /* Frage 3: Firmenname (Stufe 1) oder Gesamtumsatz / Detail aus Text + Tabelle (Stufe 2-3) */
    if (lvl === 1) {
      questions.push({
        q: 'Wie lautet der genaue Name der Firma?',
        opts: shuffle([firm.name, ...firm.alt]),
        r: firm.name,
        weg: `Im Text steht genau: ${firm.name}.`,
      });
    } else if (lvl === 2) {
      const altTotals = new Set([totalRev]);
      for (const delta of [20000, -20000, 35000, -15000, 50000]) {
        if (altTotals.size >= 4) break;
        if (totalRev + delta > 0) altTotals.add(totalRev + delta);
      }
      questions.push({
        q: 'Wie hoch ist der gesamte Umsatz aller Personen zusammen?',
        opts: shuffle([...altTotals].map((x) => `CHF ${fmt(x)}`)),
        r: `CHF ${fmt(totalRev)}`,
        weg: `Summe aus der Tabelle: ${rows.map((r) => fmt(r.umsatz)).join(' + ')} = CHF ${fmt(totalRev)}.`,
      });
    } else {
      questions.push({
        q: 'In welchem Jahr trat die Person mit dem höchsten Pensum in die Firma ein?',
        opts: shuffle(rows.map((r) => String(r.eintritt))),
        r: String(maxPen.eintritt),
        weg: `Das höchste Pensum hat ${maxPen.name} (${maxPen.pensum} %). Der Eintritt erfolgte im Jahr ${maxPen.eintritt}.`,
      });
    }

    return { lvl, firm, story, rows, names, orgSlots, roles, questions };
  }

  ET.register({
    id: 'unternehmen',
    bereich: 'Vernetztes Denken',
    name: 'Unternehmensgeschichte',
    kurz: 'Text und Tabelle kombinieren, Organigramm füllen und Fragen lösen.',
    info: 'Lies zuerst den kurzen Firmentext und schau dir die Tabelle an. Ordne danach im Organigramm jeder Funktion die richtige Person zu und beantworte die drei Fragen.',
    anzahl: [1, 2, 3],
    maxPoints: () => 4,
    async run(stage, ctx) {
      const q = genUnternehmen(ctx.level);
      const orgAns = Array(q.orgSlots.length).fill('');
      const qAns = Array(q.questions.length).fill(null);
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');

      function checkReady() {
        const orgFilled = orgAns.every((v) => v !== '');
        const qFilled = qAns.every((v) => v !== null);
        done.disabled = !(orgFilled && qFilled);
      }

      /* 1. Text und Tabelle */
      const showYear = q.lvl >= 2;
      const tbl = h('table', { class: 'vd-table' },
        h('thead', {},
          h('tr', {},
            h('th', {}, 'Person'),
            h('th', { class: 'num' }, 'Umsatz'),
            h('th', { class: 'num' }, 'Pensum'),
            showYear ? h('th', { class: 'num' }, 'Eintritt') : null)),
        h('tbody', {}, q.rows.map((r) =>
          h('tr', {},
            h('td', {}, r.name),
            h('td', { class: 'num' }, `CHF ${fmt(r.umsatz)}`),
            h('td', { class: 'num' }, `${r.pensum} %`),
            showYear ? h('td', { class: 'num' }, String(r.eintritt)) : null))));

      /* 2. Organigramm */
      const mkSlot = (slot, idx) => {
        const sel = h('select', { class: 'vd-select', 'aria-label': slot.label },
          h('option', { value: '' }, 'Person wählen ...'),
          q.names.map((n) => h('option', { value: n }, n)));
        sel.addEventListener('change', () => {
          orgAns[idx] = sel.value;
          checkReady();
        });
        return h('div', { class: 'org-node' },
          h('div', { class: 'org-role' }, slot.label),
          sel);
      };

      const orgChart = h('div', { class: 'org-chart' },
        h('div', { class: 'org-top' }, mkSlot(q.orgSlots[0], 0)),
        h('div', { class: 'org-stem', 'aria-hidden': 'true' }),
        h('div', { class: 'org-sub' }, q.orgSlots.slice(1).map((sl, i) => mkSlot(sl, i + 1))));

      /* 3. Drei Kombinationsfragen */
      const qBlocks = q.questions.map((item, qi) => {
        const btns = item.opts.map((opt, oi) => {
          const b = h('button', {
            type: 'button',
            class: 'choice',
            onclick: () => {
              qAns[qi] = opt;
              btns.forEach((x, xi) => x.classList.toggle('sel', xi === oi));
              checkReady();
            },
          }, opt);
          return b;
        });
        return h('div', { class: 'vd-q' },
          h('p', { class: 'vd-q-title' }, `${qi + 1}. ${item.q}`),
          h('div', { class: 'choices vd-choices' }, btns));
      });

      const ui = h('div', { class: 'ui vd-ui' },
        h('div', { class: 'vd-ref' },
          h('div', { class: 'vd-story' },
            h('h2', {}, 'Firmentext'),
            h('p', {}, q.story)),
          h('div', { class: 'vd-data' },
            h('h2', {}, 'Kennzahlen'),
            tbl)),
        h('div', { class: 'vd-part' },
          h('h2', {}, 'Organigramm'),
          orgChart),
        h('div', { class: 'vd-part' },
          h('h2', {}, 'Fragen'),
          qBlocks),
        h('div', { class: 'btn-row' }, done));

      stage.append(ui);
      await new Promise((res) => (done.onclick = res));

      /* Auswertung Organigramm: jede Person darf nur einmal gewählt sein und muss zur Gruppe passen */
      const distinctNames = new Set(orgAns).size === orgAns.length;
      const orgOk = distinctNames && q.orgSlots.every((sl, i) => sl.valid.includes(orgAns[i]));
      let pts = orgOk ? 1 : 0;

      const solRows = [
        `<tr class="${orgOk ? '' : 'bad'}"><td>Organigramm</td><td><strong>${q.orgSlots.map((sl) => `${esc(sl.label)}: ${esc(sl.valid.length === 1 ? sl.valid[0] : sl.valid.join(' / '))}`).join(' · ')}</strong></td><td>${orgOk ? '✓' : '✗'}</td></tr>`,
      ];
      const wegLines = [];

      q.questions.forEach((item, qi) => {
        const ok = qAns[qi] === item.r;
        if (ok) pts++;
        solRows.push(`<tr class="${ok ? '' : 'bad'}"><td>Frage ${qi + 1}</td><td><strong>${esc(item.r)}</strong>${ok ? '' : ` (deine Wahl: ${esc(qAns[qi])})`}</td><td>${ok ? '✓' : '✗'}</td></tr>`);
        wegLines.push(item.weg);
      });

      return {
        points: pts,
        max: 4,
        loesung: `<table class="sol">${solRows.join('')}</table>`,
        weg: wegLines.join(' '),
      };
    },
  });

  ET._testOrg = { genTerminplanung, genUnternehmen, solveSchedule };
})();
