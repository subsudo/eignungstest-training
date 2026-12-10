/* Eignungstest-Training: Engine (Lernmodus, Testsimulation, Auswertung)
   Läuft komplett im Browser, ohne Server. Gestaltung: «Atelier». */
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
    for (const k of kids.flat(Infinity)) {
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

  /* Schlichte 1.75px Strich-Icons pro Bereich */
  const ICONS = {
    'Merkfähigkeit': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-6 6c0 2.5 1.5 4.2 3 5.5V17h6v-2.5c1.5-1.3 3-3 3-5.5a6 6 0 0 0-6-6z"/><line x1="9" y1="21" x2="15" y2="21"/></svg>',
    'Deutsch': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    'Englisch': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    'Französisch': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    'Organisationsfähigkeit': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    'Vernetztes Denken': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m0 0H6v4m6-4h6v4"/></svg>',
    'Kurzzeitgedächtnis': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="12" r="3"/><circle cx="17" cy="12" r="3"/><circle cx="12" cy="12" r="1.2"/></svg>',
    'Mathematik': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="7" x2="16" y2="7"/><path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
    'Naturwissenschaften': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>',
    'Digitale Kompetenzen': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/></svg>',
    'Konzentration': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
    'Logik': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 21 19 3 19"/><circle cx="12" cy="14" r="2.2"/></svg>',
    'Wahrnehmung': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
  };
  const iconFor = (bereich) => ICONS[bereich] || ICONS['Logik'];

  /* Kontext einer laufenden Aufgabe */
  function makeCtx(level, mode, extra = {}) {
    let alive = true;
    const timers = new Set();
    return {
      level, mode, keys: null, ...extra,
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

  /* ---------- Gemeinsame Aufgaben-Bausteine ---------- */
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

  ET.choose = (container, labels, ctx, cls = 'choices') =>
    new Promise((res) => {
      const btns = labels.map((l, i) => h('button', { type: 'button', class: 'choice', onclick: () => { btns[i].classList.add('sel'); res(i); } }, l));
      container.append(h('div', { class: cls }, btns));
      ctx.keys = (e) => {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= labels.length) { btns[n - 1].classList.add('sel'); res(n - 1); }
      };
    });

  /* Wartezeit mit sichtbarem Countdown (z.B. Pause zwischen Einprägen und Abfrage).
     Läuft nach der Uhr, nicht nach Timer-Ticks, damit sie auch im Hintergrund stimmt. */
  ET.pause = async (stage, ctx, minutes, text) => {
    const end = Date.now() + minutes * 60000;
    const clock = h('div', { class: 'pause-clock num' }, `${minutes}:00`);
    let skip = false;
    const skipBtn = h('button', { type: 'button', class: 'btn', onclick: () => { skip = true; } }, 'Pause überspringen');
    stage.replaceChildren(h('div', { class: 'ui pause-ui' },
      h('p', { class: 'kicker' }, 'Pause'),
      h('p', { class: 'muted' }, text || 'Die Abfrage startet automatisch, wenn die Zeit abgelaufen ist.'),
      clock,
      h('div', { class: 'btn-row' }, skipBtn)));
    for (;;) {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      if (!left || skip) break;
      await ctx.wait(250);
    }
  };

  /* Mehrfachauswahl (1 bis 2 richtige Aussagen, z.B. Textverständnis, Digitale Kompetenzen) */
  ET.multiChoose = (container, labels, ctx) =>
    new Promise((res) => {
      const picked = new Set();
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Prüfen');
      const btns = labels.map((l, i) => {
        const box = h('span', { class: 'multi-box', 'aria-hidden': 'true' }, '');
        const b = h('button', {
          type: 'button',
          class: 'choice',
          onclick: () => {
            if (picked.has(i)) picked.delete(i); else picked.add(i);
            const on = picked.has(i);
            b.classList.toggle('sel', on);
            box.textContent = on ? '✓' : '';
            done.disabled = picked.size === 0;
          },
        }, h('span', { class: 'multi-opt' }, box, h('span', {}, l)));
        return b;
      });
      done.onclick = () => res([...picked].sort((a, b) => a - b));
      container.append(h('div', { class: 'choices one-col' }, btns), h('div', { class: 'btn-row' }, done));
    });

  ET.input = (container, ctx, opts = {}) =>
    new Promise((res) => {
      const inp = h('input', { type: 'text', inputmode: opts.inputmode || 'decimal', autocomplete: 'off', 'aria-label': 'Antwort' });
      const go = () => { if (inp.value.trim()) res(inp.value.trim()); };
      const btn = h('button', { type: 'button', class: 'btn primary', onclick: go }, 'Prüfen');
      container.append(h('div', { class: 'answer-line' }, opts.prefix ? h('span', {}, opts.prefix) : null, inp, btn));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      setTimeout(() => inp.focus(), 50);
    });

  /* Wiederverwendbarer Grammatik-Block (Deutsch, Englisch, Französisch):
     items = [{ before, prefill, after, answer (string oder null für korrekt), exactCase, weg }] */
  ET.grammarSet = async (stage, items, ctx, opts = {}) => {
    const state = items.map((it) => ({ val: it.prefill || '', ok: false }));
    const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');
    const checkReady = () => {
      done.disabled = !state.every((s, i) => s.ok || (s.val.trim() !== '' && s.val.trim() !== (items[i].prefill || '')));
    };
    let lastInp = null;

    const rows = items.map((it, idx) => {
      const inp = h('input', {
        type: 'text', class: 'gram-inline', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
        value: it.prefill || '', 'aria-label': `Lücke ${idx + 1}`,
      });
      lastInp = lastInp || inp;
      inp.addEventListener('focus', () => { lastInp = inp; });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !done.disabled) { e.preventDefault(); done.click(); } });
      const okBtn = h('button', { type: 'button', class: 'ok-toggle' }, 'korrekt');
      inp.addEventListener('input', () => {
        state[idx].val = inp.value;
        if (state[idx].ok) { state[idx].ok = false; okBtn.classList.remove('sel'); }
        checkReady();
      });
      okBtn.addEventListener('click', () => {
        state[idx].ok = !state[idx].ok;
        okBtn.classList.toggle('sel', state[idx].ok);
        inp.disabled = state[idx].ok;
        if (state[idx].ok) { inp.value = it.prefill || ''; state[idx].val = inp.value; }
        checkReady();
      });
      return h('div', { class: 'lang-row' },
        h('div', { class: 'lang-sent' }, it.before, inp, it.hint ? h('span', { class: 'gram-hint' }, `(${it.hint})`) : null, it.after),
        h('div', { class: 'lang-controls' }, okBtn));
    });

    /* Tasten für Akzente (Französisch), fügen das Zeichen ins zuletzt benutzte Feld ein */
    const accents = opts.accents
      ? h('div', { class: 'accent-keys', 'aria-label': 'Sonderzeichen' }, opts.accents.map((ch) =>
          h('button', {
            type: 'button',
            onmousedown: (e) => e.preventDefault(),
            onclick: () => {
              if (!lastInp || lastInp.disabled) return;
              const a = lastInp.selectionStart ?? lastInp.value.length, b = lastInp.selectionEnd ?? a;
              lastInp.value = lastInp.value.slice(0, a) + ch + lastInp.value.slice(b);
              lastInp.focus();
              lastInp.setSelectionRange(a + ch.length, a + ch.length);
              lastInp.dispatchEvent(new Event('input'));
            },
          }, ch)))
      : null;

    stage.append(h('div', { class: 'ui' }, h('div', { class: 'lang-list' }, rows), accents, h('div', { class: 'btn-row' }, done)));
    if (opts.focus && lastInp) setTimeout(() => lastInp.focus(), 50);
    await new Promise((res) => (done.onclick = res));

    let pts = 0;
    const normStr = (s, exact) => (exact ? s.trim() : s.trim().toLowerCase());
    const tr = items.map((it, i) => {
      const s = state[i];
      let ok;
      if (it.answer === null) {
        ok = s.ok;
      } else {
        const accepted = Array.isArray(it.answer) ? it.answer : [it.answer];
        ok = !s.ok && accepted.some((a) => normStr(s.val, it.exactCase) === normStr(a, it.exactCase));
      }
      if (ok) pts++;
      const expected = it.answer === null ? 'korrekt' : (Array.isArray(it.answer) ? it.answer[0] : it.answer);
      const given = s.ok ? 'korrekt' : s.val.trim();
      return `<tr class="${ok ? '' : 'bad'}"><td>Satz ${i + 1}</td><td><strong>${ET.esc(expected)}</strong>${ok ? '' : ` (deine Eingabe: ${ET.esc(given)})`}</td><td>${ok ? '✓' : '✗'}</td></tr>`;
    });

    return {
      points: pts,
      max: items.length,
      loesung: `<table class="sol">${tr.join('')}</table>`,
      weg: items.map((it, i) => `Satz ${i + 1}: ${it.weg}`).join(' '),
    };
  };

  /* Chat-Dialog für Englisch / Französisch Kommunizieren */
  ET.chatTask = async (stage, item, ctx) => {
    const msgs = item.chat.map((m) =>
      h('div', { class: 'chat-msg ' + (m.side === 'right' ? 'right' : 'left') },
        h('span', { class: 'chat-who' }, m.who),
        m.gap ? h('span', { class: 'chat-gap' }, '...') : m.text));
    const ui = h('div', { class: 'ui' },
      item.prompt ? h('p', { class: 'muted', style: 'margin-bottom:12px' }, item.prompt) : null,
      h('div', { class: 'chat-box' }, msgs));
    stage.append(ui);
    const opts = ET.shuffle([item.r, ...item.d]);
    const idx = await ET.choose(ui, opts, ctx, 'choices one-col');
    const ok = opts[idx] === item.r;
    return {
      points: ok ? 1 : 0, max: 1,
      loesung: `<p style="margin:0">Passende Antwort: <strong>${ET.esc(item.r)}</strong>${ok ? '' : ` · deine Wahl: ${ET.esc(opts[idx])}`}</p>`,
      weg: item.weg,
    };
  };

  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const pct = (p, m) => (m ? Math.round((100 * p) / m) : 0);
  const LEVELS = [
    { n: 1, t: 'Stufe 1', d: 'Einstieg' },
    { n: 2, t: 'Stufe 2', d: 'Testniveau' },
    { n: 3, t: 'Stufe 3', d: 'schwieriger' },
  ];

  const installHintNode = () => (window.ET_PWA && typeof window.ET_PWA.createHint === 'function' ? window.ET_PWA.createHint() : null);

  /* Setzt Berufsfarbe + passende helle Verlaufs-Tokens für Atelier */
  function applyAccent(hex) {
    if (!hex) return;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--accent', hex);
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!m) return;
    const r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16);
    const hi = `rgb(${Math.min(255, r + 18)}, ${Math.min(255, g + 18)}, ${Math.min(255, b + 18)})`;
    rootStyle.setProperty('--accent-hi', hi);
    rootStyle.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, 0.09)`);
    rootStyle.setProperty('--accent-ring', `rgba(${r}, ${g}, ${b}, 0.34)`);
    rootStyle.setProperty('--accent-shadow', `rgba(${r}, ${g}, ${b}, 0.22)`);
    rootStyle.setProperty('--glow-1', `rgba(${r}, ${g}, ${b}, 0.12)`);
  }

  /* ---------- App ---------- */
  ET.app = function (cfg) {
    const root = document.getElementById('app');
    const histKey = 'et-' + cfg.id + '-verlauf';
    const scoreKey = 'et-' + cfg.id + '-scores';
    let current = null;
    let activeCat = 'Alle';
    let activeLevel = 2;

    applyAccent(cfg.akzent);
    if (cfg.akzentText) document.documentElement.style.setProperty('--on-accent', cfg.akzentText);

    document.addEventListener('keydown', (e) => {
      if (current && current.keys && !(e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT'))) current.keys(e);
    });

    function stop() { if (current) { current.kill(); current = null; } }
    function setNavActive(id) {
      ['nav-home', 'nav-sim'].forEach((n) => {
        const el = document.getElementById(n);
        if (el) el.classList.toggle('active', n === id);
      });
    }
    function view(...nodes) {
      stop();
      root.replaceChildren(...nodes.flat(Infinity).filter((n) => n != null && n !== false));
      window.scrollTo(0, 0);
    }

    const navHome = document.getElementById('nav-home');
    if (navHome) navHome.addEventListener('click', (e) => { e.preventDefault(); home(); });
    const navSim = document.getElementById('nav-sim');
    if (navSim) navSim.addEventListener('click', (e) => { e.preventDefault(); testIntro(); });
    const navPractice = document.getElementById('nav-practice');
    if (navPractice) navPractice.addEventListener('click', (e) => { e.preventDefault(); home(); });

    function saveTaskScore(id, val) {
      const sc = store.get(scoreKey, {});
      sc[id] = val;
      store.set(scoreKey, sc);
    }

    /* Hauptansicht des Berufs: direkt übersichtliche Aufgaben + Testsimulation */
    function home() {
      setNavActive('nav-home');
      const hist = store.get(histKey, []);
      const scores = store.get(scoreKey, {});
      const simBlocks = cfg.test.filter((b) => types[b.typ]);
      const testMin = Math.max(1, Math.round(simBlocks.reduce((s, b) => s + b.sekunden, 0) / 60));

      const readyTasks = [];
      const plannedNames = [];
      cfg.bereiche.forEach((b) => {
        (b.typen || []).forEach((id) => {
          if (types[id]) readyTasks.push({ cat: b.name, t: types[id] });
        });
        (b.geplant || []).forEach((n) => plannedNames.push(`${b.name}: ${n}`));
      });

      const cats = ['Alle', ...new Set(readyTasks.map((x) => x.cat))];
      if (!cats.includes(activeCat)) activeCat = 'Alle';
      const filtered = activeCat === 'Alle' ? readyTasks : readyTasks.filter((x) => x.cat === activeCat);

      const heroRight = hist.length
        ? h('div', { class: 'hub-actions' },
            h('button', { type: 'button', class: 'hub-score', onclick: () => results(hist[0], false) },
              h('span', { class: 'big' }, pct(hist[0].punkte, hist[0].max) + ' %'),
              h('span', { class: 'sub' }, 'Letzte Simulation', h('br'), `${hist[0].punkte} / ${hist[0].max} Punkte`)),
            h('button', { type: 'button', class: 'btn primary', onclick: testIntro }, 'Neue Simulation'))
        : h('div', { class: 'hub-actions' },
            h('button', { type: 'button', class: 'btn primary', onclick: testIntro }, `Test simulieren (${simBlocks.length} Teile, ca. ${testMin} Min.)`));

      const hero = h('section', { class: 'card hub-hero' },
        h('div', {},
          h('p', { class: 'kicker' }, cfg.beruf || cfg.titel),
          h('h1', { class: 'title-m' }, cfg.titel),
          h('p', { class: 'lead', style: 'margin-top:6px' }, 'Wähle unten einen Aufgabentyp zum Üben oder starte eine Simulation mit Zeitlimit.')),
        heroRight);

      const toolbar = h('div', { class: 'toolbar' },
        h('div', { class: 'filters' }, cats.map((c) =>
          h('button', {
            type: 'button',
            class: 'filter-btn' + (activeCat === c ? ' active' : ''),
            onclick: () => { activeCat = c; home(); },
          }, c))),
        h('div', { class: 'lvl-switch', role: 'group', 'aria-label': 'Schwierigkeit' }, [1, 2, 3].map((l) =>
          h('button', {
            type: 'button',
            class: activeLevel === l ? 'sel' : '',
            onclick: () => { activeLevel = l; home(); },
          }, `Stufe ${l}`))));

      const grid = h('div', { class: 'task-grid' }, filtered.map(({ cat, t }) => {
        const last = scores[t.id];
        const badgeCls = last == null ? 'new' : last >= 75 ? 'good' : 'mid';
        const badgeTxt = last == null ? 'Neu' : `${last} %`;
        return h('button', {
          type: 'button',
          class: 'card click task-card',
          onclick: () => setup(t, activeLevel),
        },
          h('div', {},
            h('div', { class: 'task-head' },
              h('span', { class: 'ico-box', html: iconFor(cat), 'aria-hidden': 'true' }),
              h('span', { class: 'task-badge ' + badgeCls }, badgeTxt)),
            h('div', { class: 'task-title', style: 'margin-top:12px' }, t.name),
            h('p', { class: 'task-desc' }, t.kurz)),
          h('div', { class: 'task-foot' },
            h('span', {}, cat),
            h('span', { class: 'task-go' }, `Stufe ${activeLevel} →`)));
      }));

      const plannedBar = plannedNames.length
        ? h('div', { class: 'planned-bar' }, h('strong', {}, 'In Vorbereitung: '), plannedNames.join(' · '))
        : null;

      const histCard = hist.length
        ? h('section', { class: 'card section-card' },
            h('h2', {}, 'Letzte Testsimulationen'),
            h('div', { class: 'hist-list' }, hist.slice(0, 5).map((r) => {
              const d = new Date(r.datum).toLocaleString('de-CH', { dateStyle: 'medium', timeStyle: 'short' });
              return h('button', { type: 'button', class: 'hist-row', onclick: () => results(r, false) },
                h('span', {}, d),
                h('span', { class: 'num' }, h('strong', {}, pct(r.punkte, r.max) + ' % '), h('span', { class: 'muted small' }, `(${r.punkte}/${r.max}) →`)));
            })))
        : null;

      view(hero, toolbar, grid, plannedBar, histCard, installHintNode());
    }

    /* Einstellungen vor dem Üben */
    function setup(t, initialLevel = activeLevel) {
      setNavActive('nav-home');
      let level = initialLevel;
      const counts = t.anzahl || [5, 10, 20];
      let count = counts[0];
      /* Zusätzliche Einstellungen eines Aufgabentyps, z.B. Pause bei Merkfähigkeit:
         t.optionen = [{ key, titel, werte: [{ v, l, d }] }], erster Wert ist Standard */
      const opt = {};
      (t.optionen || []).forEach((o) => { opt[o.key] = o.werte[0].v; });
      const seg = (items, get, set) => {
        const el = h('div', { class: 'seg' });
        const draw = () => el.replaceChildren(...items.map((it) =>
          h('button', { type: 'button', class: get() === it.v ? 'sel' : '', onclick: () => { set(it.v); draw(); } },
            it.l, it.d ? h('small', {}, it.d) : null)));
        draw();
        return el;
      };
      view(
        h('div', { class: 'focus-wrap' },
          h('p', { style: 'margin-bottom:12px' },
            h('button', { type: 'button', class: 'link', onclick: home }, '← Zurück zur Übersicht')),
          h('section', { class: 'card setup-card' },
            h('p', { class: 'kicker' }, t.bereich),
            h('h1', { class: 'title-m' }, t.name),
            h('p', { class: 'info', style: 'margin-top:12px' }, t.info),
            h('div', { class: 'setup-grid' },
              h('div', {},
                h('h2', {}, 'Schwierigkeit'),
                seg(LEVELS.map((l) => ({ v: l.n, l: l.t, d: l.d })), () => level, (v) => { level = v; activeLevel = v; })),
              counts.length > 1
                ? h('div', {},
                    h('h2', {}, 'Anzahl Aufgaben'),
                    seg(counts.map((c) => ({ v: c, l: String(c), d: c === 1 ? 'Aufgabe' : 'Aufgaben' })), () => count, (v) => (count = v)))
                : null,
              (t.optionen || []).map((o) =>
                h('div', { class: 'setup-wide' },
                  h('h2', {}, o.titel),
                  seg(o.werte, () => opt[o.key], (v) => (opt[o.key] = v))))),
            h('div', { class: 'btn-row' },
              h('button', { type: 'button', class: 'btn primary', onclick: () => practice(t, level, count, opt) }, 'Los geht\'s')))));
    }

    /* Rückmeldung im Lernmodus */
    function feedback(stage, r, ctx) {
      return new Promise((res) => {
        const ok = r.points === r.max;
        const cls = ok ? 'ok' : r.points > 0 ? 'part' : 'bad';
        const verdict = ok ? 'Richtig gelöst.' : r.points > 0 ? `${r.points} von ${r.max} Punkten.` : 'Nicht richtig.';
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
    async function practice(t, level, count, opt = {}) {
      setNavActive('nav-home');
      stop();
      let pts = 0, max = 0;
      const token = {};
      practice.token = token;
      for (let i = 0; i < count; i++) {
        const ctx = makeCtx(level, 'lernen', { opt });
        current = ctx;
        const stage = h('div', { class: 'card stage' });
        const pctProg = Math.round(((i + 1) / count) * 100);
        root.replaceChildren(
          h('div', { class: 'focus-wrap' },
            h('div', { class: 'stage-top' },
              h('button', { type: 'button', class: 'link', onclick: () => setup(t, level) }, '← Abbrechen'),
              h('span', { class: 'muted num' }, `${t.name} · Aufgabe ${i + 1} von ${count} · Stufe ${level}`)),
            h('div', { class: 'prog-track' }, h('div', { style: `width:${pctProg}%` })),
            stage));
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
      saveTaskScore(t.id, v);
      view(
        h('div', { class: 'focus-wrap' },
          h('section', { class: 'card setup-card' },
            h('p', { class: 'kicker' }, `Geschafft · ${t.name} · Stufe ${level}`),
            h('div', { class: 'score-hero' },
              h('span', { class: 'n' }, v + ' %'),
              h('span', { class: 'u' }, `${pts} von ${max} Punkten`)),
            h('div', { class: 'btn-row' },
              h('button', { type: 'button', class: 'btn primary', onclick: () => practice(t, level, count, opt) }, 'Nochmals üben'),
              level < 3 ? h('button', { type: 'button', class: 'btn', onclick: () => practice(t, level + 1, count, opt) }, `Stufe ${level + 1} probieren`) : null,
              h('button', { type: 'button', class: 'btn', onclick: home }, 'Zur Übersicht')))));
    }

    /* Testsimulation */
    function testIntro() {
      setNavActive('nav-sim');
      const blocks = cfg.test.filter((b) => types[b.typ]);
      const total = blocks.reduce((s, b) => s + b.sekunden, 0);
      view(
        h('div', { class: 'focus-wrap' },
          h('section', { class: 'card setup-card' },
            h('p', { class: 'kicker' }, cfg.titel),
            h('h1', { class: 'title-m' }, 'Test simulieren'),
            h('p', { class: 'lead' }, `${blocks.length} Teile, etwa ${Math.max(1, Math.round(total / 60))} Minuten reine Bearbeitungszeit. Jeder Teil hat ein eigenes Zeitlimit, während des Tests gibt es keine Lösungen.`),
            h('div', { class: 'btn-row', style: 'margin-bottom:24px' },
              h('button', { type: 'button', class: 'btn primary', onclick: runTest }, 'Test starten'),
              h('button', { type: 'button', class: 'btn', onclick: home }, 'Zurück')),
            h('h2', {}, 'Ablauf'),
            h('ol', { class: 'plan' }, blocks.map((b, idx) => {
              const t = types[b.typ];
              const suffix = b.phase === 'learn' ? ' (Lernteil)' : b.phase === 'recall' ? ' (Abfrage)' : '';
              return h('li', {},
                h('span', { class: 'nr' }, String(idx + 1).padStart(2, '0')),
                h('span', {}, h('strong', {}, t.name + suffix), ' ', h('span', { class: 'muted small' }, t.bereich)),
                h('span', { class: 'meta' }, `${b.phase === 'learn' ? 'Einprägen' : b.aufgaben + (b.aufgaben === 1 ? ' Aufgabe' : ' Aufgaben')} · ${mmss(b.sekunden)}`));
            })),
            cfg.testHinweis ? h('p', { class: 'small muted', style: 'margin-top:14px;margin-bottom:0' }, cfg.testHinweis) : null)));
    }

    async function runTest() {
      setNavActive('nav-sim');
      stop();
      const blocks = cfg.test.filter((b) => types[b.typ]);
      const token = {};
      runTest.token = token;
      let aborted = false;
      const out = [];
      const session = { mem: {} };
      const abortBtn = () => h('button', { type: 'button', class: 'link', onclick: () => { aborted = true; home(); } }, 'Test abbrechen');

      for (const [bi, b] of blocks.entries()) {
        const t = types[b.typ];
        const phaseLabel = b.phase === 'learn' ? ' (Lernteil)' : b.phase === 'recall' ? ' (Abfrage)' : '';
        await new Promise((res) => {
          const startBtn = h('button', { type: 'button', class: 'btn primary', onclick: res }, 'Start');
          view(
            h('div', { class: 'focus-wrap' },
              h('div', { class: 'stage-top' },
                h('span', { class: 'muted num' }, `Teil ${bi + 1} von ${blocks.length}`),
                abortBtn()),
              h('div', { class: 'prog-track' }, h('div', { style: `width:${Math.round(((bi + 1) / blocks.length) * 100)}%` })),
              h('section', { class: 'card setup-card' },
                h('p', { class: 'kicker' }, t.bereich),
                h('h1', { class: 'title-m' }, t.name + phaseLabel),
                h('p', { class: 'info', style: 'margin-top:12px' }, b.phase === 'learn' && t.learnInfo ? t.learnInfo : b.phase === 'recall' && t.recallInfo ? t.recallInfo : t.info),
                h('p', { class: 'muted small num', style: 'margin-top:12px' }, `${b.phase === 'learn' ? 'Lernteil' : b.aufgaben + (b.aufgaben === 1 ? ' Aufgabe' : ' Aufgaben')} · Zeitlimit ${mmss(b.sekunden)}`),
                h('div', { class: 'btn-row' }, startBtn))));
          setTimeout(() => startBtn.focus(), 30);
        });
        if (aborted || runTest.token !== token) return;

        const isLearn = b.phase === 'learn';
        const maxPts = isLearn ? 0 : b.aufgaben * t.maxPoints(b.stufe);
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
        const nRuns = isLearn ? 1 : b.aufgaben;
        for (let i = 0; i < nRuns && !timeUp && !aborted; i++) {
          ctx = makeCtx(b.stufe, 'test', { phase: b.phase || 'normal', session });
          current = ctx;
          const stage = h('div', { class: 'card stage' });
          root.replaceChildren(
            h('div', { class: 'focus-wrap' },
              h('div', { class: 'stage-top' },
                h('span', { class: 'muted num' }, `${t.name + phaseLabel}${isLearn ? '' : ` · ${i + 1} von ${b.aufgaben}`}`),
                h('div', { class: 'right' }, clock, abortBtn())),
              bar,
              stage));
          const r = await Promise.race([
            t.run(stage, ctx).catch((e) => { if (e === ABORT) return null; throw e; }),
            timeout,
          ]);
          if (aborted || runTest.token !== token) { clearTimeout(tmr); clearInterval(tick); return; }
          /* Lange Aufgaben (z.B. 14 Zeilen Rechtschreibung) melden ihren Zwischenstand über ctx.partial,
             damit bei Zeitablauf die schon gelösten Teile zählen. */
          if (!r) { pts += (ctx.partial && ctx.partial.points) || 0; break; }
          pts += r.points || 0;
          done++;
        }
        clearTimeout(tmr);
        clearInterval(tick);
        if (ctx) ctx.kill();
        if (aborted || runTest.token !== token) return;
        if (!isLearn) {
          out.push({ typ: b.typ, name: t.name, bereich: t.bereich, punkte: pts, max: maxPts, bearbeitet: done, aufgaben: b.aufgaben, zeitAbgelaufen: timeUp });
        }
      }

      const rec = { datum: Date.now(), punkte: out.reduce((s, x) => s + x.punkte, 0), max: out.reduce((s, x) => s + x.max, 0), teile: out };
      const hist = store.get(histKey, []);
      hist.unshift(rec);
      store.set(histKey, hist.slice(0, 20));
      results(rec, true);
    }

    /* Auswertung */
    function results(rec, fresh) {
      setNavActive('nav-sim');
      const v = pct(rec.punkte, rec.max);
      const datum = new Date(rec.datum).toLocaleString('de-CH', { dateStyle: 'long', timeStyle: 'short' });
      const byBereich = {};
      rec.teile.forEach((x) => {
        const b = (byBereich[x.bereich] = byBereich[x.bereich] || { p: 0, m: 0 });
        b.p += x.punkte; b.m += x.max;
      });
      const weak = rec.teile.filter((x) => pct(x.punkte, x.max) < 75).sort((a, b) => pct(a.punkte, a.max) - pct(b.punkte, b.max));
      const barRow = (label, p, m, extra) => {
        const val = pct(p, m);
        return h('div', { class: 'b' + (val < 50 ? ' low' : '') },
          h('div', { class: 't' }, label, extra ? h('small', {}, extra) : null),
          h('div', { class: 'track' }, h('div', { style: `width:${val}%` })),
          h('div', { class: 'v' }, val + ' %'));
      };

      view(
        h('div', { class: 'focus-wrap' },
          h('section', { class: 'card setup-card' },
            h('p', { class: 'kicker' }, `${fresh ? 'Auswertung deiner Testsimulation' : 'Auswertung'} · ${datum}`),
            h('div', { class: 'score-hero' },
              h('span', { class: 'n' }, v + ' %'),
              h('span', { class: 'u' }, `${rec.punkte} von ${rec.max} Punkten`)),
            h('div', { class: 'btn-row no-print' },
              h('button', { type: 'button', class: 'btn primary', onclick: () => window.print() }, 'Auswertung drucken / PDF'),
              h('button', { type: 'button', class: 'btn', onclick: home }, 'Zur Übersicht'))),
          h('section', { class: 'card section-card' },
            h('h2', {}, 'Nach Bereich'),
            h('div', { class: 'bars' }, Object.entries(byBereich).map(([n, b]) => barRow(n, b.p, b.m)))),
          h('section', { class: 'card section-card' },
            h('h2', {}, 'Nach Aufgabentyp'),
            h('div', { class: 'bars' }, rec.teile.map((x) =>
              barRow(x.name, x.punkte, x.max, `${x.bearbeitet} von ${x.aufgaben} Aufgaben bearbeitet${x.zeitAbgelaufen ? ', Zeit abgelaufen' : ''}`)))),
          h('section', { class: 'card section-card no-print' },
            h('h2', {}, 'Empfehlung'),
            weak.length
              ? [h('p', { class: 'muted small', style: 'margin-bottom:12px' }, 'Diese Aufgabentypen solltest du gezielt weiter üben:'),
                 h('div', { class: 'rec-list' }, weak.slice(0, 6).map((x) =>
                   h('button', { type: 'button', class: 'rec-btn', onclick: () => setup(types[x.typ], 2) },
                     h('strong', {}, x.name),
                     h('span', {}, `${pct(x.punkte, x.max)} % erreicht · jetzt üben →`))))]
              : h('p', { style: 'margin:0' }, 'Sehr gut. Alle Bereiche liegen bei 75 % oder mehr. Übe auf Stufe 3, um noch sicherer zu werden.')),
          installHintNode()));
    }

    home();
    return { home, practiceMenu: home, setup, testIntro, types };
  };
})();
