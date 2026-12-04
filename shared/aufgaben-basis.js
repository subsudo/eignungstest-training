/* Allgemeine Aufgabentypen, die für viele Berufe gleich sind.
   Jede Aufgabe wird zufällig erzeugt, Lösung und Lösungsweg werden mitberechnet. */
(function () {
  'use strict';
  const { h, rnd, pick, shuffle, fmt, esc } = ET;

  /* ================= Konzentration: Zahlenreihen vergleichen ================= */
  const LOOK = { 0: '869', 1: '74', 2: '73', 3: '85', 4: '91', 5: '63', 6: '850', 7: '12', 8: '9630', 9: '840' };

  function zrPair(len, lvl) {
    let a = String(rnd(1, 9));
    while (a.length < len) a += rnd(0, 9);
    if (Math.random() < 0.45) return { a, b: a, same: true };
    const b = a.split('');
    let swapped = false;
    if (lvl >= 2 && Math.random() < 0.3) {
      for (let tries = 0; tries < 30; tries++) {
        const p = rnd(1, len - 2);
        if (b[p] !== b[p + 1]) { [b[p], b[p + 1]] = [b[p + 1], b[p]]; swapped = true; break; }
      }
    }
    if (!swapped) {
      const p = rnd(1, len - 1);
      b[p] = pick(LOOK[b[p]].split(''));
    }
    return { a, b: b.join(''), same: false };
  }
  const markDiff = (a, b) => b.split('').map((c, i) => (c !== a[i] ? `<mark>${c}</mark>` : c)).join('');

  ET.register({
    id: 'zahlenreihen',
    bereich: 'Konzentration',
    name: 'Zahlenreihen vergleichen',
    kurz: 'Gleich oder nicht gleich? Schnell und genau vergleichen.',
    info: 'Du siehst jeweils zwei Zahlenreihen nebeneinander. Klicke «Gleich», wenn beide genau gleich sind, sonst «Nicht gleich». Arbeite so schnell wie möglich, ohne Fehler zu machen.',
    anzahl: [3, 5, 10],
    maxPoints: () => 6,
    async run(stage, ctx) {
      const len = [7, 9, 11][ctx.level - 1];
      const pairs = Array.from({ length: 6 }, () => zrPair(len, ctx.level));
      const answers = Array(6).fill(null);
      const done = h('button', { class: 'btn primary', disabled: true }, 'Fertig');
      const rows = pairs.map((p, i) => {
        const g = h('button', { type: 'button', class: 'choice small' }, 'Gleich');
        const n = h('button', { type: 'button', class: 'choice small' }, 'Nicht gleich');
        const set = (v) => {
          answers[i] = v;
          g.classList.toggle('sel', v === true);
          n.classList.toggle('sel', v === false);
          done.disabled = answers.includes(null);
        };
        g.onclick = () => set(true);
        n.onclick = () => set(false);
        return h('div', { class: 'zr-row' }, h('span', { class: 'mono' }, p.a), h('span', { class: 'mono' }, p.b), h('div', { class: 'pair-btns' }, g, n));
      });
      stage.append(h('div', { class: 'ui' }, h('div', { class: 'zr' }, rows), done));
      await new Promise((res) => (done.onclick = res));
      let pts = 0;
      const tr = pairs.map((p, i) => {
        const ok = answers[i] === p.same;
        if (ok) pts++;
        return `<tr class="${ok ? '' : 'bad'}"><td class="mono">${p.a}</td><td class="mono">${markDiff(p.a, p.b)}</td><td>${p.same ? 'gleich' : 'nicht gleich'}</td><td>${ok ? '✓' : '✗'}</td></tr>`;
      });
      return {
        points: pts, max: 6,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: 'Vergleiche in Dreiergruppen von links nach rechts. Unterschiede liegen oft bei ähnlich aussehenden Ziffern (8 und 9, 6 und 8) oder bei zwei vertauschten Nachbarziffern.',
      };
    },
  });

  /* ================= Konzentration: Koordinaten ================= */
  ET.register({
    id: 'koordinaten',
    bereich: 'Konzentration',
    name: 'Koordinaten eingeben',
    kurz: 'Rotes Feld erkennen und die Koordinaten eingeben.',
    info: 'Ein Feld im Raster wird rot. Gib seine Koordinaten ein: zuerst die Zahl auf der X-Achse (waagrecht), dann die Zahl auf der Y-Achse (senkrecht). Danach erscheint sofort das nächste Feld.',
    anzahl: [3, 5, 10],
    maxPoints: () => 8,
    async run(stage, ctx) {
      const n = [3, 4, 5][ctx.level - 1];
      const N = 8;
      const seq = [];
      let prev = null;
      for (let i = 0; i < N; i++) {
        let c;
        do { c = [rnd(1, n), rnd(1, n)]; } while (prev && c[0] === prev[0] && c[1] === prev[1]);
        seq.push(c); prev = c;
      }
      const ui = h('div', { class: 'ui' });
      stage.append(ui);
      const given = [];
      for (let i = 0; i < N; i++) {
        const [x, y] = seq[i];
        const grid = h('div', { class: 'grid9', style: `grid-template-columns: 28px repeat(${n}, min(64px, 12.5vw))` });
        for (let row = n; row >= 1; row--) {
          grid.append(h('div', { class: 'lab' }, String(row)));
          for (let col = 1; col <= n; col++) grid.append(h('div', { class: 'cell white' + (col === x && row === y ? ' red' : '') }));
        }
        grid.append(h('div', { class: 'lab' }, ''));
        for (let col = 1; col <= n; col++) grid.append(h('div', { class: 'lab x' }, String(col)));
        let typed = '';
        const disp = h('div', { class: 'koord-input' }, '__');
        const val = await new Promise((res) => {
          const press = (d) => {
            if (typed.length >= 2) return;
            typed += d;
            disp.textContent = typed.padEnd(2, '_');
            if (typed.length === 2) res(typed);
          };
          const back = () => { typed = typed.slice(0, -1); disp.textContent = typed.padEnd(2, '_'); };
          ui.replaceChildren(
            h('p', { class: 'muted', style: 'text-align:center;margin:0' }, `Feld ${i + 1} von ${N} · Y senkrecht, X waagrecht`),
            grid, disp, ET.numpad(n, press, back));
          ctx.keys = (e) => {
            if (/^[1-9]$/.test(e.key) && +e.key <= n) press(e.key);
            else if (e.key === 'Backspace') back();
          };
        });
        given.push(val);
        await ctx.wait(180);
      }
      let pts = 0;
      const tr = seq.map(([x, y], i) => {
        const ok = given[i] === `${x}${y}`;
        if (ok) pts++;
        return `<tr class="${ok ? '' : 'bad'}"><td>Feld ${i + 1}</td><td>richtig: <strong>${x}${y}</strong></td><td>deine Eingabe: ${esc(given[i])}</td></tr>`;
      });
      return {
        points: pts, max: N,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: 'X ist die waagrechte Achse (von links gezählt), Y die senkrechte Achse (von unten gezählt). Immer zuerst X, dann Y.',
      };
    },
  });

  /* ================= Kurzzeitgedächtnis: Farbkombination ================= */
  const rowStyle = (n, max) => `grid-template-columns: repeat(${n}, minmax(0, ${max}px))`;
  const dotsHtml = (arr) => `<div class="dots row mini" style="${rowStyle(arr.length, 30)}">${arr.map((c) => `<span class="dot c${c}"></span>`).join('')}</div>`;

  ET.register({
    id: 'farben',
    bereich: 'Kurzzeitgedächtnis',
    name: 'Farbkombination',
    kurz: 'Farbige Kreise kurz ansehen und nachklicken.',
    info: 'Nach einem Countdown siehst du kurz eine Reihe farbiger Kreise (rot, blau, schwarz). Danach verschwinden sie. Klicke die Reihe nach: 1 Klick = rot, 2 Klicks = blau, 3 Klicks = schwarz.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const n = [6, 8, 10][ctx.level - 1];
      const ms = [2200, 1600, 1100][ctx.level - 1];
      const target = Array.from({ length: n }, () => rnd(1, 3));
      const ui = h('div', { class: 'ui' });
      stage.append(ui);
      await ET.countdown(ui, ctx);
      ui.replaceChildren(h('div', { class: 'dots row', style: rowStyle(n, 52) }, target.map((c) => h('span', { class: 'dot c' + c }))));
      await ctx.wait(ms);
      const state = Array(n).fill(0);
      const dots = state.map((_, i) => {
        const d = h('button', { type: 'button', class: 'dot c0', 'aria-label': `Kreis ${i + 1}` });
        d.onclick = () => { state[i] = (state[i] + 1) % 4; d.className = 'dot c' + state[i]; };
        return d;
      });
      const done = h('button', { class: 'btn primary' }, 'Fertig');
      ui.replaceChildren(
        h('div', { class: 'dots row', style: rowStyle(n, 52) }, dots),
        h('p', { class: 'hint' }, '1 Klick = rot · 2 Klicks = blau · 3 Klicks = schwarz · 4 Klicks = leer'),
        h('div', { style: 'text-align:center' }, done));
      await new Promise((res) => {
        done.onclick = res;
        ctx.keys = (e) => { if (e.key === 'Enter') res(); };
      });
      const ok = state.every((s, i) => s === target[i]);
      const wrong = state.filter((s, i) => s !== target[i]).length;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Gezeigt:</p>${dotsHtml(target)}<p style="margin:0">Deine Eingabe${ok ? '' : ` (${wrong} falsch)`}:</p>${dotsHtml(state)}`,
        weg: 'Präge dir Gruppen ein statt einzelne Kreise, zum Beispiel «drei rot, zwei blau, eins schwarz». Sprich die Gruppen innerlich nach.',
      };
    },
  });

  /* ================= Kurzzeitgedächtnis: Zeichenkombination ================= */
  function mutate(s, distinct) {
    const a = s.split('');
    const L = a.length;
    const op = rnd(0, 3);
    if (op === 0) { const i = rnd(0, L - 2); [a[i], a[i + 1]] = [a[i + 1], a[i]]; }
    else if (op === 1) { const i = rnd(0, L - 1), j = rnd(0, L - 1); [a[i], a[j]] = [a[j], a[i]]; }
    else if (op === 2) { const i = rnd(0, L - 1); const c = a.splice(i, 1)[0]; a.splice(rnd(0, L - 1), 0, c); }
    else if (distinct || L < 5) { const i = rnd(0, L - 3); const seg = a.splice(i, 3).reverse(); a.splice(i, 0, ...seg); }
    else { const i = rnd(0, L - 1); const j = rnd(0, L - 1); [a[i], a[j]] = [a[j], a[i]]; const k = rnd(0, L - 2); [a[k], a[k + 1]] = [a[k + 1], a[k]]; }
    return a.join('');
  }

  ET.register({
    id: 'zeichen',
    bereich: 'Kurzzeitgedächtnis',
    name: 'Zeichenkombination',
    kurz: 'Eine Buchstaben- oder Zahlenfolge merken und wiedererkennen.',
    info: 'Dir wird ganz kurz eine Kombination aus Buchstaben oder Ziffern gezeigt. Wähle danach aus acht Möglichkeiten genau diese Kombination aus.',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const lvl = ctx.level;
      let target, distinct;
      if (lvl === 3 && Math.random() < 0.6) {
        const set = pick(['027', '149', '358', '016']);
        do { target = Array.from({ length: 7 }, () => pick(set.split(''))).join(''); } while (new Set(target).size < 3);
        distinct = false;
      } else {
        const len = [4, 6, 7][lvl - 1];
        target = shuffle('ABDEFGHKLMNOPQRSTUVZ'.split('')).slice(0, len).join('');
        distinct = true;
      }
      const opts = new Set([target]);
      for (let tries = 0; opts.size < 8 && tries < 2000; tries++) {
        let m = mutate(target, distinct);
        if (lvl >= 2 && Math.random() < 0.4) m = mutate(m, distinct);
        opts.add(m);
      }
      const list = shuffle([...opts]);
      const ms = [1500, 1100, 900][lvl - 1];
      const ui = h('div', { class: 'ui' });
      stage.append(ui);
      await ET.countdown(ui, ctx);
      ui.replaceChildren(h('div', { class: 'flash' }, target));
      await ctx.wait(ms);
      ui.replaceChildren(h('div', { class: 'flash muted' }, '· · ·'));
      await ctx.wait(400);
      ui.replaceChildren(h('p', { style: 'text-align:center' }, 'Welche Kombination wurde gezeigt?'));
      const idx = await ET.choose(ui, list.map((s) => h('span', { class: 'mono' }, s)), ctx);
      const ok = list[idx] === target;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Gezeigt: <strong class="mono">${target}</strong>${ok ? '' : `<br>Deine Wahl: <span class="mono">${markDiff(target, list[idx])}</span>`}</p>`,
        weg: 'Lies die Kombination in Silben oder Gruppen (zum Beispiel «MO PA» oder «727 0207»). Vergleiche danach zuerst Anfang und Ende, dann die Mitte.',
      };
    },
  });

  /* ================= Mathematik: Schätzen ================= */
  const stripZeros = (n) => { let z = 0; while (n % 10 === 0 && n !== 0) { n /= 10; z++; } return [n, z]; };

  function genSchaetz(lvl) {
    const op = pick(['×', '+', '−', ':']);
    let a, b, r, weg;
    if (op === '×') {
      a = rnd(11, 99) * 10 ** rnd(0, lvl - 1);
      b = rnd(2, 9) * 10 ** rnd(1, lvl);
      r = a * b;
      const [am, az] = stripZeros(a), [bm, bz] = stripZeros(b);
      weg = `Rechne nur mit den Ziffern ohne Nullen: ${am} × ${bm} = ${fmt(am * bm)}. Dann die Nullen zählen: ${az + bz} Nullen anhängen. Ergebnis: ${fmt(r)}.`;
    } else if (op === ':') {
      b = rnd(2, 9) * 10 ** rnd(1, lvl);
      r = rnd(2, 9) * 10 ** rnd(1, lvl + 1);
      a = b * r;
      const [am, az] = stripZeros(a), [bm, bz] = stripZeros(b);
      weg = `Ohne Nullen: ${am} : ${bm} = ${am / bm}. Nullen: ${az} − ${bz} = ${az - bz} Nullen anhängen. Ergebnis: ${fmt(r)}. Kontrolle: ${fmt(r)} × ${fmt(b)} = ${fmt(a)}.`;
    } else if (op === '+') {
      a = rnd(10 ** (lvl + 2), 10 ** (lvl + 3) - 1);
      b = rnd(10 ** (lvl + 1), 10 ** (lvl + 2) - 1);
      r = a + b;
      weg = `Endziffer: ${a % 10} + ${b % 10} endet auf ${r % 10}. Grössenordnung: etwa ${fmt(Math.round(a / 1000) * 1000)} + ${fmt(Math.round(b / 1000) * 1000)}. Nur ${fmt(r)} passt zu beidem.`;
    } else {
      a = rnd(10 ** (lvl + 2), 10 ** (lvl + 3) - 1);
      b = rnd(100, Math.min(a - 1, 10 ** (lvl + 2) - 1));
      r = a - b;
      weg = `Endziffer: ${a % 10} − ${b % 10} ergibt die Endziffer ${r % 10}. Grössenordnung: etwa ${fmt(Math.round(a / 1000) * 1000)} − ${fmt(Math.round(b / 1000) * 1000)}. Nur ${fmt(r)} passt zu beidem.`;
    }
    const d = String(r).length;
    const cands = [];
    if (op === '×' || op === ':') {
      const step = 10 ** Math.max(0, d - 2);
      cands.push(r * 10, r / 10, r * 100, r + 2 * step, r - 2 * step, (r + 2 * step) * 10, (r - 2 * step) / 10, r + step);
    } else {
      cands.push(r - 998, r + 1002, r - 5000 + 1, r + 3 * 10 ** (d - 1), r - 10 ** (d - 1) - 351, r + 2 * 10 ** (d - 2) + 4, r * 2 + 2);
    }
    const opts = new Set([r]);
    for (const c of shuffle(cands)) {
      if (opts.size >= 6) break;
      if (c > 0 && Number.isInteger(c) && c !== r) opts.add(c);
    }
    while (opts.size < 6) opts.add(r + rnd(1, 9) * 10 ** rnd(1, Math.max(1, d - 2)) + rnd(1, 9));
    return { text: `${fmt(a)} ${op} ${fmt(b)} =`, r, opts: [...opts].sort((x, y) => x - y), weg };
  }

  ET.register({
    id: 'schaetzen',
    bereich: 'Mathematik',
    name: 'Schätzaufgaben',
    kurz: 'Das richtige Resultat ohne genaues Rechnen finden.',
    info: 'Schätze die Lösung durch mathematische Überlegungen, ohne Taschenrechner. Achte auf die Anzahl Stellen, die letzte Ziffer und ob das Resultat gerade oder ungerade ist.',
    anzahl: [5, 10, 20],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = genSchaetz(ctx.level);
      const ui = h('div', { class: 'ui' }, h('div', { class: 'problem' }, q.text));
      stage.append(ui);
      const idx = await ET.choose(ui, q.opts.map(fmt), ctx);
      const ok = q.opts[idx] === q.r;
      return { points: ok ? 1 : 0, max: 1, loesung: `<p style="margin:0">${esc(q.text)} <strong>${fmt(q.r)}</strong></p>`, weg: q.weg };
    },
  });

  /* ================= Mathematik: Rechnen ================= */
  const norm = (s) => s.replace(/chf/i, '').replace(/[\s']/g, '').replace(',', '.').replace(/[−–]/g, '-').replace(/\.-$/, '').toLowerCase();

  function genGrund(lvl) {
    if (lvl === 1) {
      const a = rnd(20, 99), b = rnd(11, a - 1);
      return Math.random() < 0.5 ? { t: `${a} + ${b} =`, r: a + b, weg: `${a} + ${b} = ${a + b}` } : { t: `${a} − ${b} =`, r: a - b, weg: `${a} − ${b} = ${a - b}` };
    }
    if (lvl === 2) {
      const a = rnd(12, 49), b = rnd(3, 9);
      return Math.random() < 0.5 ? { t: `${a} × ${b} =`, r: a * b, weg: `${a} × ${b} = ${a * b}` } : { t: `${a * b} : ${b} =`, r: a, weg: `${a * b} : ${b} = ${a}, denn ${a} × ${b} = ${a * b}` };
    }
    const a = rnd(3, 15), b = rnd(2, 12), c = rnd(2, 9);
    return Math.random() < 0.5
      ? { t: `(${a} + ${b}) × ${c} =`, r: (a + b) * c, weg: `Zuerst die Klammer: ${a} + ${b} = ${a + b}. Dann ${a + b} × ${c} = ${(a + b) * c}.` }
      : { t: `${a} × ${b} − ${c} =`, r: a * b - c, weg: `Punkt vor Strich: ${a} × ${b} = ${a * b}, dann ${a * b} − ${c} = ${a * b - c}.` };
  }
  function genTerm() {
    const v = pick(['a', 'x', 'y']);
    const c1 = rnd(1, 7), c2 = rnd(1, 6);
    const plus = Math.random() < 0.6 || c1 <= c2;
    const res = plus ? c1 + c2 : c1 - c2;
    const show = (c) => (c === 1 ? v : c + v);
    return { t: `${show(c1)} ${plus ? '+' : '−'} ${show(c2)} =`, r: show(res), text: true, weg: `Gleiche Variablen zusammenzählen: ${c1}${v} ${plus ? '+' : '−'} ${c2}${v} = ${res}${v}, geschrieben ${show(res)}.` };
  }
  function genProzent(lvl) {
    const p = lvl === 1 ? pick([10, 20, 25, 50]) : pick([5, 15, 12, 8, 30, 35]);
    const price = rnd(4, 90) * 10;
    const rab = (price * p) / 100;
    const r = price - rab;
    return {
      t: `Du gibst einer Kundin ${p} % Rabatt auf den Preis von CHF ${fmt(price)}. Berechne den neuen Preis.`,
      r, prefix: 'CHF', long: true,
      weg: `Rabatt: ${fmt(price)} × ${p} : 100 = ${fmt(rab)}. Neuer Preis: ${fmt(price)} − ${fmt(rab)} = ${fmt(r)}.`,
    };
  }

  async function ordnen(ui, ctx, n) {
    const nums = new Set();
    while (nums.size < n) {
      const base = rnd(-60, 60) / 10;
      nums.add(base);
      if (Math.random() < 0.4 && nums.size < n) nums.add(Math.round((base + (base < 0 ? -0.05 : 0.05)) * 100) / 100);
    }
    const list = shuffle([...nums]);
    const sorted = [...nums].sort((a, b) => a - b);
    const picked = [];
    const pool = h('div', { class: 'order-pool' });
    const zone = h('div', { class: 'order-picked' });
    const done = h('button', { class: 'btn primary', disabled: true }, 'Fertig');
    const draw = () => {
      pool.replaceChildren(...list.filter((x) => !picked.includes(x)).map((x) =>
        h('button', { type: 'button', class: 'choice', onclick: () => { picked.push(x); draw(); } }, fmt(x))));
      zone.replaceChildren(...(picked.length ? picked.map((x) => h('button', { type: 'button', class: 'choice sel', onclick: () => { picked.splice(picked.indexOf(x), 1); draw(); } }, fmt(x))) : [h('span', { class: 'muted' }, 'Klicke die Zahlen der Reihe nach an')]));
      done.disabled = picked.length !== n;
    };
    draw();
    ui.append(h('p', {}, 'Ordne die Zahlen vom kleinsten zum grössten Wert. Klicke sie der Reihe nach an. Ein Klick auf eine gewählte Zahl nimmt sie zurück.'),
      pool, zone, h('div', { style: 'text-align:center' }, done));
    await new Promise((res) => (done.onclick = res));
    const ok = picked.every((x, i) => x === sorted[i]);
    return {
      points: ok ? 1 : 0, max: 1,
      loesung: `<p style="margin:0">Richtig: <strong>${sorted.map(fmt).join(' · ')}</strong></p>`,
      weg: 'Zuerst die negativen Zahlen: Je grösser die Zahl nach dem Minus, desto kleiner ist sie (−3.45 ist kleiner als −3.4). Dann 0, dann die positiven Zahlen.',
    };
  }

  ET.register({
    id: 'rechnen',
    bereich: 'Mathematik',
    name: 'Rechnen',
    kurz: 'Grundrechnen, Terme, Prozent und Zahlen ordnen.',
    info: 'Löse die Aufgabe und gib das Resultat ohne Leerschläge ein. Dezimalzahlen kannst du mit Punkt oder Komma schreiben.',
    anzahl: [5, 10, 20],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const lvl = ctx.level;
      const kinds = lvl === 1 ? ['grund', 'grund', 'term', 'prozent'] : ['grund', 'grund', 'prozent', 'ordnen', lvl === 2 ? 'term' : 'grund'];
      const kind = pick(kinds);
      const ui = h('div', { class: 'ui' });
      stage.append(ui);
      if (kind === 'ordnen') return ordnen(ui, ctx, lvl === 2 ? 6 : 8);
      const q = kind === 'grund' ? genGrund(lvl) : kind === 'term' ? genTerm() : genProzent(lvl);
      ui.append(h('div', { class: q.long ? 'problem text' : 'problem' }, q.t));
      const ans = await ET.input(ui, ctx, { prefix: q.prefix, inputmode: q.text ? 'text' : 'decimal' });
      let ok;
      if (q.text) ok = norm(ans) === String(q.r);
      else ok = Math.abs(parseFloat(norm(ans)) - q.r) < 0.005;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Lösung: <strong>${q.prefix ? q.prefix + ' ' : ''}${esc(typeof q.r === 'number' ? fmt(q.r) : q.r)}</strong>${ok ? '' : ` · deine Antwort: ${esc(ans)}`}</p>`,
        weg: q.weg,
      };
    },
  });

  /* ================= Logik: Numerische Verarbeitungskapazität ================= */
  const POS = ['oben links', 'oben Mitte', 'oben rechts', 'Mitte links', 'Mitte', 'Mitte rechts', 'unten links', 'unten Mitte', 'unten rechts'];

  ET.register({
    id: 'numerisch',
    bereich: 'Logik',
    name: 'Numerische Verarbeitung',
    kurz: 'Zwei Rechnungen gleichzeitig im Kopf behalten.',
    info: 'In zwei weissen Feldern erscheinen kurz nacheinander zwei Startzahlen. Danach blinken abwechselnd Zahlen mit Plus oder Minus. Rechne sie jeweils zur Zahl im gleichen Feld. Am Schluss steht in einem Feld ein Fragezeichen: Gib das Resultat dieses Feldes ein (immer 1 bis 9).',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const lvl = ctx.level;
      const k = [2, 4, 6][lvl - 1];
      const ms = [1500, 1150, 900][lvl - 1];
      const cells = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 2);
      const val = [rnd(1, 9), rnd(1, 9)];
      const steps = [{ f: 0, t: String(val[0]) }, { f: 1, t: String(val[1]) }];
      const log = [[String(val[0])], [String(val[1])]];
      let f = rnd(0, 1);
      for (let i = 0; i < k; i++) {
        let d;
        do { d = rnd(-8, 8); } while (d === 0 || val[f] + d < 1 || val[f] + d > 9);
        val[f] += d;
        const t = (d > 0 ? '+' : '−') + Math.abs(d);
        steps.push({ f, t });
        log[f].push(`${t} = ${val[f]}`);
        f = 1 - f;
      }
      const ask = rnd(0, 1);
      const ui = h('div', { class: 'ui' });
      stage.append(ui);
      const cellEls = Array.from({ length: 9 }, (_, i) => h('div', { class: 'cell' + (cells.includes(i) ? ' white' : '') }));
      const grid = h('div', { class: 'grid9', style: 'grid-template-columns: repeat(3, min(64px, 12.5vw))' }, cellEls);
      await ET.countdown(ui, ctx);
      ui.replaceChildren(grid);
      await ctx.wait(500);
      for (const s of steps) {
        const el = cellEls[cells[s.f]];
        el.textContent = s.t;
        await ctx.wait(ms);
        el.textContent = '';
        await ctx.wait(350);
      }
      cellEls[cells[ask]].textContent = '?';
      const ans = await new Promise((res) => {
        ui.append(h('p', { style: 'text-align:center;margin-top:1rem' }, 'Welche Zahl gehört ins Feld mit dem Fragezeichen?'), ET.numpad(9, res));
        ctx.keys = (e) => { if (/^[1-9]$/.test(e.key)) res(e.key); };
      });
      const ok = +ans === val[ask];
      const line = (i) => `<p style="margin:.2rem 0">Feld ${POS[cells[i]]}: ${log[i].join(', ')}${i === ask ? ' <strong>← gefragt</strong>' : ''}</p>`;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0 0 .4rem">Lösung: <strong>${val[ask]}</strong>${ok ? '' : ` · deine Antwort: ${ans}`}</p>${line(0)}${line(1)}`,
        weg: 'Gib den beiden Feldern im Kopf einen Namen (zum Beispiel «oben» und «unten») und sprich das Zwischenresultat leise nach: «oben 5, unten 3». Rechne jede neue Zahl nur mit dem Feld, in dem sie erscheint.',
      };
    },
  });
})();
