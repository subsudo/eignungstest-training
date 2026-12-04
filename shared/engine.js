/* Eignungstest-Training: Engine (Lernmodus, Testsimulation, Auswertung)
   Läuft komplett im Browser, ohne Server. Gestaltung: «Schweizer Raster». */
(function () {
  'use strict';

  const ET = (window.ET = {});
  const types = (ET.types = {});
  ET.register = (t) => { types[t.id] = t; };

  /* ---------- Hilfsfunktionen ---------- */
  const h = (ET.h = function (tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat()) {
      if (k == null || k === false) continue;
      e.append(k.nodeType ? k : document.createTextNode(String(k)));
    }
    return e;
  });
  ET.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  ET.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  ET.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  ET.fmt = (n) => {
    const neg = n < 0;
    const [i, d] = String(Math.abs(n)).split('.');
    const s = i.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
    return (neg ? '−' : '') + s + (d ? '.' + d : '');
  };
  ET.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = (ET.store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* Speicher nicht verfügbar */ } },
  });

  const ABORT = (ET.ABORT = Symbol('abort'));

  /* Kontext einer laufenden Aufgabe: kann abgebrochen werden (Zeit abgelaufen, Abbruch) */
  function makeCtx(level, mode) {
    let alive = true;
    const timers = new Set();
    return {
      level, mode, keys: null,
      get alive() { return alive; },
      kill() { alive = false; timers.forEach(clearTimeout); timers.clear(); this.keys = null; },
      wait(ms) {
        return new Promise((res, rej) => {
          if (!alive) return rej(ABORT);
          const t = setTimeout(() => { timers.delete(t); alive ? res() : rej(ABORT); }, ms);
          timers.add(t);
        });
      },
    };
  }

  /* Bausteine, die mehrere Aufgabentypen nutzen */
  ET.countdown = async (el, ctx) => {
    for (const n of [3, 2, 1]) {
      el.replaceChildren(h('div', { class: 'countdown' }, String(n)));
      await ctx.wait(700);
    }
    el.replaceChildren();
  };

  ET.numpad = (max, onDigit, onBack) =>
    h('div', { class: 'numpad' },
      Array.from({ length: max }, (_, i) => h('button', { type: 'button', onclick: () => onDigit(String(i + 1)) }, String(i + 1))),
      onBack ? h('button', { type: 'button', onclick: onBack, 'aria-label': 'Löschen' }, '⌫') : null);

  /* Einfachauswahl: liefert Promise mit gewähltem Index */
  ET.choose = (container, labels, ctx, cls = 'choices') =>
    new Promise((res) => {
      const btns = labels.map((l, i) => h('button', { type: 'button', class: 'choice', onclick: () => { btns[i].classList.add('sel'); res(i); } }, l));
      container.append(h('div', { class: cls }, btns));
      ctx.keys = (e) => {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= labels.length) { btns[n - 1].classList.add('sel'); res(n - 1); }
      };
    });

  /* Texteingabe mit Prüfen-Knopf */
  ET.input = (container, ctx, opts = {}) =>
    new Promise((res) => {
      const inp = h('input', { type: 'text', inputmode: opts.inputmode || 'decimal', autocomplete: 'off', 'aria-label': 'Antwort' });
      const go = () => { if (inp.value.trim()) res(inp.value.trim()); };
      const btn = h('button', { type: 'button', class: 'btn primary', onclick: go }, 'Prüfen');
      container.append(h('div', { class: 'answer-line' }, opts.prefix ? h('span', {}, opts.prefix) : null, inp, btn));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      setTimeout(() => inp.focus(), 50);
    });

  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const pct = (p, m) => (m ? Math.round((100 * p) / m) : 0);
  const LEVELS = [
    { n: 1, t: 'Stufe 1', d: 'Einstieg' },
    { n: 2, t: 'Stufe 2', d: 'wie im Test' },
    { n: 3, t: 'Stufe 3', d: 'schwieriger' },
  ];

  const scoreBlock = (val, pts, max) =>
    h('div', { class: 'score' },
      h('span', { class: 'n' }, String(val)),
      h('span', { class: 'u' }, '%', h('br'), `${pts} / ${max} P.`));

  const progressDots = (done, total) =>
    h('div', { class: 'dots-progress', 'aria-hidden': 'true' },
      Array.from({ length: total }, (_, idx) => h('i', { class: idx < done ? 'on' : '' })));

  const actionRow = (title, sub, onClick, cls = '') =>
    h('button', { type: 'button', class: 'row' + (cls ? ' ' + cls : ''), onclick: onClick },
      h('span', {}, h('span', { class: 't' }, title), sub ? h('span', { class: 'sub' }, sub) : null),
      h('span', { class: 'arr', 'aria-hidden': 'true' }, '↗'));

  const barRow = (label, p, m, extra) => {
    const val = pct(p, m);
    return h('div', { class: 'b' + (val < 50 ? ' low' : '') },
      h('div', { class: 't' }, label, extra ? h('small', {}, extra) : null),
      h('div', { class: 'track' }, h('div', { style: `width:${val}%` })),
      h('div', { class: 'v' }, val + ' %'));
  };

  const installHintNode = () => (window.ET_PWA && typeof window.ET_PWA.createHint === 'function' ? window.ET_PWA.createHint() : null);

  /* ---------- App ---------- */
  ET.app = function (cfg) {
    const root = document.getElementById('app');
    const histKey = 'et-' + cfg.id + '-verlauf';
    let current = null;

    if (cfg.akzent) document.documentElement.style.setProperty('--accent', cfg.akzent);
    if (cfg.akzentText) document.documentElement.style.setProperty('--on-accent', cfg.akzentText);

    document.addEventListener('keydown', (e) => {
      if (current && current.keys && !(e.target && e.target.tagName === 'INPUT')) current.keys(e);
    });

    function stop() { if (current) { current.kill(); current = null; } }
    function view(...nodes) {
      stop();
      root.replaceChildren(...nodes.flat(Infinity).filter((n) => n != null && n !== false));
      window.scrollTo(0, 0);
    }

    const navHome = document.getElementById('nav-home');
    if (navHome) navHome.addEventListener('click', (e) => { e.preventDefault(); home(); });
    const navPractice = document.getElementById('nav-practice');
    if (navPractice) navPractice.addEventListener('click', (e) => { e.preventDefault(); practiceMenu(); });

    /* Startseite des Berufs */
    function home() {
      const hist = store.get(histKey, []);
      const blocks = cfg.test.filter((b) => types[b.typ]);
      const testMin = Math.max(1, Math.round(blocks.reduce((s, b) => s + b.sekunden, 0) / 60));

      let heroLeft;
      let cellsSection;

      if (hist.length) {
        const last = hist[0];
        const v = pct(last.punkte, last.max);
        const datum = new Date(last.datum).toLocaleString('de-CH', { dateStyle: 'medium', timeStyle: 'short' });
        heroLeft = h('div', {},
          h('p', { class: 'kicker' }, `Letzte Testsimulation · ${datum}`),
          scoreBlock(v, last.punkte, last.max));

        const byBereich = new Map();
        last.teile.forEach((x) => {
          const entry = byBereich.get(x.bereich) || { name: x.bereich, p: 0, m: 0, teile: [] };
          entry.p += x.punkte;
          entry.m += x.max;
          entry.teile.push(x);
          byBereich.set(x.bereich, entry);
        });
        const list = [...byBereich.values()].map((b) => {
          const weakest = b.teile.slice().sort((a, c) => pct(a.punkte, a.max) - pct(c.punkte, c.max))[0];
          return { ...b, val: pct(b.p, b.m), weakTyp: weakest && types[weakest.typ] ? weakest.typ : null };
        });
        let hotIdx = -1;
        let minVal = Infinity;
        list.forEach((b, idx) => {
          if (b.val < minVal) { minVal = b.val; hotIdx = idx; }
        });

        cellsSection = h('section', { class: 'section' },
          h('h2', {}, 'Bereiche der letzten Simulation'),
          h('div', { class: 'cells' }, list.map((b, idx) => {
            const isHot = idx === hotIdx;
            const target = b.weakTyp ? () => setup(types[b.weakTyp]) : practiceMenu;
            return h('button', { type: 'button', class: isHot ? 'hot' : '', onclick: target },
              b.name,
              h('b', {}, b.val + ' %'),
              isHot ? h('span', { class: 'meta' }, 'jetzt üben ↗') : null);
          })));
      } else {
        heroLeft = h('div', {},
          h('p', { class: 'kicker' }, cfg.beruf || cfg.titel),
          h('h1', { style: 'margin-top:8px' }, cfg.titel),
          h('p', { class: 'lead', style: 'margin-top:16px' }, cfg.einleitung));

        const activeBereiche = cfg.bereiche
          .map((b) => ({ name: b.name, ready: (b.typen || []).filter((id) => types[id]) }))
          .filter((b) => b.ready.length > 0);

        cellsSection = activeBereiche.length
          ? h('section', { class: 'section' },
              h('h2', {}, 'Bereiche zum Üben'),
              h('div', { class: 'cells' }, activeBereiche.map((b) =>
                h('button', { type: 'button', onclick: () => (b.ready.length === 1 ? setup(types[b.ready[0]]) : practiceMenu()) },
                  b.name,
                  h('b', {}, String(b.ready.length)),
                  h('span', { class: 'meta' }, b.ready.length === 1 ? 'Aufgabentyp bereit' : 'Aufgabentypen bereit')))))
          : null;
      }

      const heroActions = h('div', { class: 'rows' },
        actionRow('Gezielt üben', 'Aufgabentyp wählen, mit Lösung und Lösungsweg', practiceMenu, 'fill'),
        actionRow('Test simulieren', `${blocks.length} Teile, ca. ${testMin} Min. mit Zeitlimit`, testIntro),
        hist.length ? actionRow('Letzte Auswertung ansehen', null, () => results(hist[0], false), 'small') : null);

      const historySection = hist.length
        ? h('section', { class: 'section history' },
            h('h2', {}, 'Letzte Testsimulationen'),
            h('div', { class: 'rows' }, hist.slice(0, 5).map((r) => {
              const d = new Date(r.datum).toLocaleString('de-CH', { dateStyle: 'medium', timeStyle: 'short' });
              const v = pct(r.punkte, r.max);
              return h('button', { type: 'button', class: 'row small', onclick: () => results(r, false) },
                h('span', {}, d),
                h('span', { class: 'arr' }, `${v} % `, h('span', { class: 'muted small' }, `(${r.punkte}/${r.max})`), ' ↗'));
            })),
            h('p', { class: 'small muted', style: 'margin-top:12px' }, 'Resultate bleiben nur in diesem Browser gespeichert.'))
        : null;

      view(
        h('section', { class: 'hero' }, heroLeft, heroActions),
        cellsSection,
        historySection,
        installHintNode());
    }

    /* Übersicht aller Aufgabentypen */
    function practiceMenu() {
      const groups = cfg.bereiche.map((b) => {
        const ready = (b.typen || []).filter((id) => types[id]);
        const planned = b.geplant || [];
        return h('div', { class: 'group' },
          h('div', { class: 'name' }, b.name),
          h('div', { class: 'rows' },
            ready.map((id) => {
              const t = types[id];
              return actionRow(t.name, t.kurz, () => setup(t));
            }),
            planned.map((n) =>
              h('div', { class: 'row off' },
                h('span', {}, n),
                h('span', { class: 'arr note' }, 'folgt')))));
      });
      view(
        h('section', { class: 'hero single' },
          h('div', {},
            h('p', { class: 'kicker' }, cfg.titel),
            h('h1', { style: 'margin-top:8px' }, 'Gezielt üben'),
            h('p', { class: 'lead', style: 'margin-top:14px' }, 'Wähle einen Aufgabentyp. Nach jeder Aufgabe siehst du die Lösung und den Lösungsweg.'))),
        h('div', { class: 'catalog' }, groups));
    }

    /* Einstellungen vor dem Üben */
    function setup(t) {
      let level = 2;
      const counts = t.anzahl || [5, 10, 20];
      let count = counts[0];
      const seg = (items, get, set) => {
        const el = h('div', { class: 'seg' });
        const draw = () => el.replaceChildren(...items.map((it) =>
          h('button', { type: 'button', class: get() === it.v ? 'sel' : '', onclick: () => { set(it.v); draw(); } },
            it.l, it.d ? h('small', {}, it.d) : null)));
        draw();
        return el;
      };
      view(
        h('section', { class: 'hero single' },
          h('div', {},
            h('p', { class: 'kicker' },
              h('button', { type: 'button', class: 'link', onclick: practiceMenu }, '← Alle Aufgabentypen'),
              ' · ', t.bereich),
            h('h1', { class: 'title-m', style: 'margin-top:12px' }, t.name),
            h('p', { class: 'info', style: 'margin-top:18px' }, t.info))),
        h('section', { class: 'section' },
          h('div', { class: 'setup-grid' },
            h('div', {},
              h('h2', {}, 'Schwierigkeit'),
              seg(LEVELS.map((l) => ({ v: l.n, l: l.t, d: l.d })), () => level, (v) => (level = v))),
            h('div', {},
              h('h2', {}, 'Anzahl Aufgaben'),
              seg(counts.map((c) => ({ v: c, l: String(c), d: c === 1 ? 'Aufgabe' : 'Aufgaben' })), () => count, (v) => (count = v)))),
          h('div', { class: 'btn-row' },
            h('button', { type: 'button', class: 'btn primary', onclick: () => practice(t, level, count) }, 'Los geht\'s'))));
    }

    /* Rückmeldung im Lernmodus */
    function feedback(stage, r, ctx) {
      return new Promise((res) => {
        const ok = r.points === r.max;
        const cls = ok ? 'ok' : r.points > 0 ? 'part' : 'bad';
        const verdict = ok ? 'Richtig.' : r.points > 0 ? `${r.points} von ${r.max}.` : 'Falsch.';
        const go = () => { ctx.keys = null; res(); };
        const btn = h('button', { type: 'button', class: 'btn primary', onclick: go }, 'Weiter');
        const box = h('div', { class: 'feedback ' + cls },
          h('div', { class: 'verdict' }, verdict),
          r.loesung ? h('div', { html: r.loesung }) : null,
          r.weg ? h('p', { class: 'weg' }, h('strong', {}, 'Lösungsweg: '), r.weg) : null,
          btn);
        stage.classList.add('done');
        stage.append(box);
        setTimeout(() => { btn.focus(); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 30);
        ctx.keys = (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
      });
    }

    /* Lernmodus */
    async function practice(t, level, count) {
      stop();
      let pts = 0, max = 0;
      const token = {};
      practice.token = token;
      for (let i = 0; i < count; i++) {
        const ctx = makeCtx(level, 'lernen');
        current = ctx;
        const stage = h('div', { class: 'stage' });
        root.replaceChildren(
          h('div', { class: 'taskbar' },
            h('span', { class: 'meta' }, `${t.name} · Aufgabe ${i + 1} von ${count}`),
            progressDots(i + 1, count),
            h('div', { class: 'right' },
              h('button', { type: 'button', class: 'link', onclick: () => setup(t) }, 'Abbrechen'))),
          stage);
        window.scrollTo(0, 0);
        let r;
        try { r = await t.run(stage, ctx); } catch (e) { if (e === ABORT) return; throw e; }
        if (current !== ctx || practice.token !== token) return;
        ctx.keys = null;
        pts += r.points; max += r.max;
        await feedback(stage, r, ctx);
        if (current !== ctx || practice.token !== token) return;
      }
      const v = pct(pts, max);
      view(
        h('section', { class: 'hero' },
          h('div', {},
            h('p', { class: 'kicker' }, `Geschafft · ${t.name} · Stufe ${level}`),
            scoreBlock(v, pts, max)),
          h('div', { class: 'rows' },
            actionRow('Nochmals üben', `Stufe ${level}, ${count} Aufgaben`, () => practice(t, level, count), 'fill'),
            level < 3 ? actionRow('Eine Stufe schwieriger', `Weiter auf Stufe ${level + 1}`, () => practice(t, level + 1, count)) : null,
            actionRow('Anderer Aufgabentyp', 'Zurück zur Übersicht', practiceMenu))));
    }

    /* Testsimulation */
    function testIntro() {
      const blocks = cfg.test.filter((b) => types[b.typ]);
      const total = blocks.reduce((s, b) => s + b.sekunden, 0);
      view(
        h('section', { class: 'hero' },
          h('div', {},
            h('p', { class: 'kicker' }, cfg.titel),
            h('h1', { style: 'margin-top:8px' }, 'Test simulieren'),
            h('p', { class: 'lead', style: 'margin-top:16px' }, `${blocks.length} Teile, total etwa ${Math.max(1, Math.round(total / 60))} Minuten reine Bearbeitungszeit.`)),
          h('div', {},
            h('div', { class: 'info' },
              h('p', {}, 'Jeder Teil hat ein eigenes Zeitlimit. Wenn die Zeit abläuft, geht es automatisch zum nächsten Teil.'),
              h('p', { style: 'margin:0' }, 'Es gibt keine Lösungen während des Tests. Am Schluss siehst du die Auswertung pro Bereich. Plane eine ruhige Umgebung ein.')),
            h('div', { class: 'btn-row' },
              h('button', { type: 'button', class: 'btn primary', onclick: runTest }, 'Test starten')))),
        h('section', { class: 'section' },
          h('h2', {}, 'Ablauf'),
          h('ol', { class: 'plan' }, blocks.map((b, idx) =>
            h('li', {},
              h('span', { class: 'nr' }, String(idx + 1).padStart(2, '0')),
              h('span', {}, types[b.typ].name),
              h('span', { class: 'meta' }, `${b.aufgaben} Aufgaben · ${mmss(b.sekunden)}`)))),
          cfg.testHinweis ? h('p', { class: 'small muted', style: 'margin-top:14px' }, cfg.testHinweis) : null));
    }

    async function runTest() {
      stop();
      const blocks = cfg.test.filter((b) => types[b.typ]);
      const token = {};
      runTest.token = token;
      let aborted = false;
      const out = [];
      const abortBtn = () => h('button', { type: 'button', class: 'link', onclick: () => { aborted = true; home(); } }, 'Test abbrechen');

      for (const [bi, b] of blocks.entries()) {
        const t = types[b.typ];
        await new Promise((res) => {
          const startBtn = h('button', { type: 'button', class: 'btn primary', onclick: res }, 'Start');
          view(
            h('div', { class: 'taskbar' },
              h('span', { class: 'meta' }, `Teil ${bi + 1} von ${blocks.length}`),
              progressDots(bi + 1, blocks.length),
              h('div', { class: 'right' }, abortBtn())),
            h('section', { class: 'hero single' },
              h('div', {},
                h('p', { class: 'kicker' }, t.bereich),
                h('h1', { class: 'title-m', style: 'margin-top:8px' }, t.name),
                h('p', { class: 'info', style: 'margin-top:18px' }, t.info),
                h('p', { class: 'muted num', style: 'margin-top:14px' }, `${b.aufgaben} Aufgaben · Zeitlimit ${mmss(b.sekunden)}`),
                h('div', { class: 'btn-row' }, startBtn))));
          setTimeout(() => startBtn.focus(), 30);
        });
        if (aborted || runTest.token !== token) return;

        const maxPts = b.aufgaben * t.maxPoints(b.stufe);
        let pts = 0, done = 0, timeUp = false;
        const end = Date.now() + b.sekunden * 1000;
        const fill = h('div', { style: 'width:100%' });
        const bar = h('div', { class: 'timer' }, fill);
        const clock = h('span', { class: 'clock' }, mmss(b.sekunden));
        let tick, tmr;
        const timeout = new Promise((res) => {
          tmr = setTimeout(() => { timeUp = true; res(null); }, b.sekunden * 1000);
          tick = setInterval(() => {
            const left = Math.max(0, (end - Date.now()) / 1000);
            fill.style.width = (100 * left) / b.sekunden + '%';
            clock.textContent = mmss(Math.ceil(left));
            bar.classList.toggle('low', left < 15);
          }, 250);
        });

        let ctx;
        for (let i = 0; i < b.aufgaben && !timeUp && !aborted; i++) {
          ctx = makeCtx(b.stufe, 'test');
          current = ctx;
          const stage = h('div', { class: 'stage' });
          root.replaceChildren(
            h('div', { class: 'taskbar' },
              h('span', { class: 'meta' }, `${t.name} · ${i + 1} von ${b.aufgaben}`),
              h('div', { class: 'right' }, clock, abortBtn())),
            bar, stage);
          const r = await Promise.race([
            t.run(stage, ctx).catch((e) => { if (e === ABORT) return null; throw e; }),
            timeout,
          ]);
          if (aborted || runTest.token !== token) { clearTimeout(tmr); clearInterval(tick); return; }
          if (!r) break;
          pts += r.points;
          done++;
        }
        clearTimeout(tmr);
        clearInterval(tick);
        if (ctx) ctx.kill();
        if (aborted || runTest.token !== token) return;
        out.push({ typ: b.typ, name: t.name, bereich: t.bereich, punkte: pts, max: maxPts, bearbeitet: done, aufgaben: b.aufgaben, zeitAbgelaufen: timeUp });
      }

      const rec = { datum: Date.now(), punkte: out.reduce((s, x) => s + x.punkte, 0), max: out.reduce((s, x) => s + x.max, 0), teile: out };
      const hist = store.get(histKey, []);
      hist.unshift(rec);
      store.set(histKey, hist.slice(0, 20));
      results(rec, true);
    }

    /* Auswertung */
    function results(rec, fresh) {
      const v = pct(rec.punkte, rec.max);
      const datum = new Date(rec.datum).toLocaleString('de-CH', { dateStyle: 'long', timeStyle: 'short' });
      const byBereich = {};
      rec.teile.forEach((x) => {
        const b = (byBereich[x.bereich] = byBereich[x.bereich] || { p: 0, m: 0 });
        b.p += x.punkte; b.m += x.max;
      });
      const weak = rec.teile.filter((x) => pct(x.punkte, x.max) < 75).sort((a, b) => pct(a.punkte, a.max) - pct(b.punkte, b.max));

      view(
        h('section', { class: 'hero' },
          h('div', {},
            h('p', { class: 'kicker' }, `${fresh ? 'Auswertung deiner Testsimulation' : 'Auswertung'} · ${datum}`),
            scoreBlock(v, rec.punkte, rec.max)),
          h('div', { class: 'no-print' },
            h('p', { class: 'muted small' }, 'Speichere die Auswertung als PDF oder drucke sie aus, wenn du sie mitnehmen möchtest.'),
            h('div', { class: 'btn-row', style: 'margin-top:14px' },
              h('button', { type: 'button', class: 'btn primary', onclick: () => window.print() }, 'Auswertung drucken'),
              h('button', { type: 'button', class: 'btn', onclick: home }, 'Zur Übersicht')))),
        h('section', { class: 'section' },
          h('h2', {}, 'Nach Bereich'),
          h('div', { class: 'bars' }, Object.entries(byBereich).map(([n, b]) => barRow(n, b.p, b.m)))),
        h('section', { class: 'section' },
          h('h2', {}, 'Nach Aufgabentyp'),
          h('div', { class: 'bars' }, rec.teile.map((x) =>
            barRow(x.name, x.punkte, x.max, `${x.bearbeitet} von ${x.aufgaben} Aufgaben bearbeitet${x.zeitAbgelaufen ? ', Zeit abgelaufen' : ''}`)))),
        h('section', { class: 'section no-print' },
          h('h2', {}, 'Empfehlung'),
          weak.length
            ? [h('p', { class: 'muted' }, 'Diese Aufgabentypen solltest du gezielt üben:'),
               h('div', { class: 'rows' }, weak.slice(0, 4).map((x) =>
                 actionRow(x.name, `${pct(x.punkte, x.max)} % erreicht · jetzt üben`, () => setup(types[x.typ]), 'small')))]
            : h('p', {}, 'Sehr gut. Alle Bereiche liegen bei 75 % oder mehr. Übe auf Stufe 3, um noch sicherer zu werden.')),
        installHintNode());
    }

    home();
    return { home, practiceMenu, setup, testIntro, types };
  };
})();
