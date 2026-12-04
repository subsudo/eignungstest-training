/* Aufgabentypen: Deutsch (gemeinsam für KV und FaGe)
   - Rechtschreibung (id: 'de_rechtschreibung')
   - Grammatik (id: 'de_grammatik')
   - Textverständnis (id: 'de_text')
   - Wortschatz (id: 'de_wortschatz')
   Alle Inhalte sind eigenständig in Schweizer Hochdeutsch («ss») verfasst. */
(function () {
  'use strict';
  const { h, pick, shuffle, esc } = ET;

  /* =========================================================================
     1. DEUTSCH: RECHTSCHREIBUNG
     ========================================================================= */
  const RS_BANK = {
    1: [
      { line: 'Am Morgen fart der Bus pünktlich ab.', wrong: 'fart', right: 'fährt', weg: 'Von «fahren» mit Umlaut und Dehnungs-h: fährt.' },
      { line: 'Die Lernende schreibt eine kurze E-Mail.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Im Büro ist es heute sehr ruhich.', wrong: 'ruhich', right: 'ruhig', weg: 'Adjektive auf -ig schreibt man mit g am Ende: ruhig.' },
      { line: 'Wir treffen uns am Dienstag im Sitzungszimer.', wrong: 'Sitzungszimer', right: 'Sitzungszimmer', weg: 'Nach kurzem i folgt Doppel-m: Sitzungszimmer.' },
      { line: 'Der Brief liegt bereits auf dem Tisch.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Sie hat das paket rechtzeitig zur Post gebracht.', wrong: 'paket', right: 'Paket', weg: 'Nomen werden grossgeschrieben: Paket.' },
      { line: 'Zum Glück war der Weg nicht weit.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Er nimt sich viel Zeit für die Vorbereitung.', wrong: 'nimt', right: 'nimmt', weg: 'Nach kurzem i folgt Doppel-m: nimmt.' },
      { line: 'Bitte schliesse die Türe am abend ab.', wrong: 'abend', right: 'Abend', weg: 'Nach «am» steht das Nomen gross: Abend.' },
      { line: 'Das neue Team arbeitet gut zusammen.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Ich freue mich auf den langen Sommertag.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Die Rechnung muss bis Freitag bezalt werden.', wrong: 'bezalt', right: 'bezahlt', weg: 'Von «zahlen» mit Dehnungs-h: bezahlt.' },
    ],
    2: [
      { line: 'Sie hofft, das der Zug keine Verspätung hat.', wrong: 'das', right: 'dass', weg: 'Hier leitet das Wort einen Nebensatz ein (nicht ersetzbar durch «welches»): dass.' },
      { line: 'Der Termin wurde nähmlich auf Donnerstag verschoben.', wrong: 'nähmlich', right: 'nämlich', weg: 'Merkspruch: Wer nämlich mit h schreibt, macht einen Fehler. Richtig: nämlich.' },
      { line: 'Nach der Besprechung räumten alle den Tisch auf.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Die neue Software ist eigendlich sehr einfach.', wrong: 'eigendlich', right: 'eigentlich', weg: 'Richtig schreibt man es mit t: eigentlich.' },
      { line: 'Am Besten prüfst du alle Zahlen noch einmal.', wrong: 'Besten', right: 'besten', weg: 'Nach «am» wird der Superlativ kleingeschrieben: am besten.' },
      { line: 'Viele Kunden schätzen eine freundliche Beratung.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Er hat den Fehler sofort endeckt und korrigiert.', wrong: 'endeckt', right: 'entdeckt', weg: 'Die Vorsilbe heisst ent- (ent + decken): entdeckt.' },
      { line: 'Fileicht können wir morgen gemeinsam lernen.', wrong: 'Fileicht', right: 'Vielleicht', weg: 'Richtig mit V, ie und Doppel-l: Vielleicht.' },
      { line: 'Das Gespräch dauerte ungefähr eine halbe Stunde.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Sie hat Recht behalten mit ihrer Schätzung.', wrong: 'Recht', right: 'recht', weg: 'In der festen Wendung «recht behalten» schreibt man «recht» meist klein (oder gross; hier prüfen wir die Kleinschreibung).' },
      { line: 'Wir benötigen ein bischen mehr Geduld.', wrong: 'bischen', right: 'bisschen', weg: 'Nach kurzem i steht Doppel-s: bisschen.' },
      { line: 'Die Unterlagen liegen geordnet im blauen Ordner.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
    ],
    3: [
      { line: 'Trozdem blieb die Stimmung im Team entspannt.', wrong: 'Trozdem', right: 'Trotzdem', weg: 'Nach kurzem o steht tz: Trotzdem.' },
      { line: 'Das Lesen fachlicher Texte erweitert den Wortschatz.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler (substantiviertes Verb gross).' },
      { line: 'Sie überprüfte sämmtliche Belege vor dem Abschluss.', wrong: 'sämmtliche', right: 'sämtliche', weg: '«sämtliche» schreibt man nur mit einem m.' },
      { line: 'Es ist wichtig, regelmässig Pausen einzulegen.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Die Firma garantiert eine schnellen Rückmeldung.', wrong: 'schnellen', right: 'schnelle', weg: 'Nach «eine» (weiblich) lautet die Endung -e: schnelle.' },
      { line: 'Im Grossen und ganzen lief die Woche sehr gut.', wrong: 'ganzen', right: 'Ganzen', weg: 'In «im Grossen und Ganzen» werden beide Wörter grossgeschrieben: Ganzen.' },
      { line: 'Der Vorschlag sties bei allen auf Zustimmung.', wrong: 'sties', right: 'stiess', weg: 'In der Schweiz schreibt man «stiess» mit Doppel-s (nach langem ie).' },
      { line: 'Sie hat das Dokument sorgfältig abgespeichert.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Eine genaue Kontrolle verhindert unnötige Missverständnisse.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
      { line: 'Der Versand erfolgt erst nach vollständiger bezahlung.', wrong: 'bezahlung', right: 'Bezahlung', weg: 'Nomen auf -ung werden immer grossgeschrieben: Bezahlung.' },
      { line: 'Er entschuldigte sich höfflich für die Verzögerung.', wrong: 'höfflich', right: 'höflich', weg: 'Nach langem ö steht nur ein f: höflich.' },
      { line: 'Der Bericht enthält alle wichtigen Kennzahlen.', wrong: null, right: null, weg: 'Diese Zeile enthält keinen Fehler.' },
    ],
  };

  /* Korrektur zu Satz «Recht behalten»: eindeutig auf klares Fehlerwort tauschen, damit keine Duden-Variante streitbar ist */
  RS_BANK[2][9] = {
    line: 'Die Antwort stet bereits in der Anleitung.',
    wrong: 'stet',
    right: 'steht',
    weg: 'Von «stehen» mit Dehnungs-h: steht.',
  };

  ET.register({
    id: 'de_rechtschreibung',
    bereich: 'Deutsch',
    name: 'Rechtschreibung',
    kurz: 'Rechtschreibfehler in Sätzen finden und richtig schreiben.',
    info: 'In jeder Zeile gibt es höchstens einen Fehler. Tippe auf das falsche Wort und gib es richtig ein (achte auf Gross- und Kleinschreibung). Wenn die Zeile stimmt, klicke auf «korrekt».',
    anzahl: [2, 3, 5],
    maxPoints: (lvl) => (lvl === 1 ? 4 : 6),
    async run(stage, ctx) {
      const bank = RS_BANK[ctx.level] || RS_BANK[2];
      const n = ctx.level === 1 ? 4 : 6;
      const errPool = shuffle(bank.filter((x) => x.wrong));
      const okPool = shuffle(bank.filter((x) => !x.wrong));
      const nOk = ctx.level === 1 ? 1 : 2;
      const items = shuffle([...errPool.slice(0, n - nOk), ...okPool.slice(0, nOk)]);

      const state = items.map(() => ({ val: '', ok: false }));
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');
      const checkReady = () => {
        done.disabled = !state.every((s) => s.ok || s.val.trim() !== '');
      };

      const rows = items.map((it, idx) => {
        const inp = h('input', {
          type: 'text', class: 'lang-in', autocomplete: 'off', spellcheck: 'false',
          placeholder: 'Korrektur ...', 'aria-label': `Korrektur Zeile ${idx + 1}`,
        });
        const okBtn = h('button', { type: 'button', class: 'ok-toggle' }, 'korrekt');
        const wordBtns = [];
        const tokens = it.line.split(' ').map((tok, ti) => {
          const clean = tok.replace(/[.,!?;:«»]/g, '');
          const wb = h('button', {
            type: 'button',
            class: 'lang-word',
            onclick: () => {
              wordBtns.forEach((b) => b.classList.remove('picked'));
              wb.classList.add('picked');
              state[idx].ok = false;
              okBtn.classList.remove('sel');
              inp.disabled = false;
              inp.value = clean;
              state[idx].val = clean;
              inp.focus();
              inp.select();
              checkReady();
            },
          }, tok);
          wordBtns.push(wb);
          return [ti > 0 ? ' ' : '', wb];
        });

        inp.addEventListener('input', () => {
          state[idx].val = inp.value;
          if (state[idx].ok) { state[idx].ok = false; okBtn.classList.remove('sel'); }
          checkReady();
        });
        okBtn.addEventListener('click', () => {
          state[idx].ok = !state[idx].ok;
          okBtn.classList.toggle('sel', state[idx].ok);
          inp.disabled = state[idx].ok;
          if (state[idx].ok) {
            wordBtns.forEach((b) => b.classList.remove('picked'));
            inp.value = '';
            state[idx].val = '';
          }
          checkReady();
        });

        return h('div', { class: 'lang-row' },
          h('div', { class: 'lang-sent' }, tokens),
          h('div', { class: 'lang-controls' }, inp, okBtn));
      });

      stage.append(h('div', { class: 'ui' }, h('div', { class: 'lang-list' }, rows), h('div', { class: 'btn-row' }, done)));
      await new Promise((res) => (done.onclick = res));

      let pts = 0;
      const tr = items.map((it, i) => {
        const s = state[i];
        const ok = it.right === null ? s.ok : (!s.ok && s.val.trim() === it.right);
        if (ok) pts++;
        const sol = it.right === null ? 'korrekt' : `${it.wrong} → ${it.right}`;
        const given = s.ok ? 'korrekt' : s.val.trim();
        return `<tr class="${ok ? '' : 'bad'}"><td>Zeile ${i + 1}</td><td><strong>${esc(sol)}</strong>${ok ? '' : ` (deine Eingabe: ${esc(given)})`}</td><td>${ok ? '✓' : '✗'}</td></tr>`;
      });

      return {
        points: pts, max: items.length,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: items.map((it, i) => `Zeile ${i + 1}: ${it.weg}`).join(' '),
      };
    },
  });

  /* =========================================================================
     2. DEUTSCH: GRAMMATIK
     ========================================================================= */
  const DE_GRAM_BANK = {
    1: [
      { before: 'Ich interessiere ', prefill: '', after: ' sehr für eine kaufmännische Lehre.', answer: 'mich', exactCase: false, weg: '«sich interessieren» steht mit Akkusativ: mich.' },
      { before: 'Lukas hat ', prefill: 'sein', after: ' Schlüssel im Büro vergessen.', answer: 'seinen', exactCase: false, weg: '«der Schlüssel» im Akkusativ männlich: seinen.' },
      { before: 'Wir ', prefill: 'gehen', after: ' am Nachmittag gemeinsam in die Bibliothek.', answer: null, exactCase: false, weg: '«Wir gehen» stimmt bereits.' },
      { before: 'Die Kundin ', prefill: 'haben', after: ' eine Frage zur Rechnung.', answer: 'hat', exactCase: false, weg: '3. Person Singular von haben: hat.' },
      { before: 'Kannst du ', prefill: '', after: ' bitte kurz das Dokument reichen?', answer: 'mir', exactCase: false, weg: '«jemandem etwas reichen» verlangt den Dativ: mir.' },
      { before: 'Das neue Programm ', prefill: 'funktioniert', after: ' ohne Probleme.', answer: null, exactCase: false, weg: '«funktioniert» ist korrekt konjugiert.' },
      { before: 'Anna fährt jeden Tag mit ', prefill: 'der', after: ' Zug nach Luzern.', answer: 'dem', exactCase: false, weg: 'Nach «mit» steht immer der Dativ: mit dem Zug.' },
      { before: 'Ich ', prefill: 'heisst', after: ' Nora und bin sechzehn Jahre alt.', answer: 'heisse', exactCase: false, weg: '1. Person Singular: ich heisse.' },
      { before: 'Sie trinkt am Morgen gerne ', prefill: 'ein', after: ' Tasse Tee.', answer: 'eine', exactCase: false, weg: '«die Tasse» ist weiblich: eine Tasse.' },
      { before: 'Die Besprechung beginnt ', prefill: '', after: ' neun Uhr.', answer: 'um', exactCase: false, weg: 'Bei Uhrzeiten verwendet man die Präposition «um».' },
    ],
    2: [
      { before: 'Wegen ', prefill: 'dem', after: ' starken Regens blieb der Platz leer.', answer: 'des', exactCase: false, weg: 'Standardsprachlich steht nach «wegen» der Genitiv: wegen des starken Regens.' },
      { before: 'Sie hat sich über ', prefill: 'das', after: ' schnelle Antwort sehr gefreut.', answer: 'die', exactCase: false, weg: '«die Antwort» ist weiblich: über die schnelle Antwort.' },
      { before: 'Wir danken Ihnen herzlich für Ihre ', prefill: 'Geduld', after: '.', answer: null, exactCase: true, weg: 'Der Satz ist grammatikalisch korrekt.' },
      { before: 'Trotz ', prefill: '', after: ' knappen Zeit schaffte er alle Aufgaben.', answer: 'der', exactCase: false, weg: '«die Zeit» im Genitiv nach «trotz»: trotz der knappen Zeit.' },
      { before: 'Der Mitarbeiter hilft ', prefill: 'den', after: ' neuen Lernenden bei der Einrichtung.', answer: null, exactCase: false, weg: 'Plural Dativ («den neuen Lernenden») stimmt.' },
      { before: 'Seit einem ', prefill: 'Jahre', after: ' wohnt sie in der Nähe des Bahnhofs.', answer: 'Jahr', exactCase: true, weg: 'Nach «einem» steht der Dativ Singular: Jahr.' },
      { before: 'Das Ergebnis ist besser ', prefill: 'wie', after: ' beim letzten Versuch.', answer: 'als', exactCase: false, weg: 'Nach einem Komparativ («besser») steht immer «als».' },
      { before: 'Er legte den Ordner auf ', prefill: 'dem', after: ' Schreibtisch.', answer: 'den', exactCase: false, weg: 'Wohin? «legen» verlangt Akkusativ: auf den Schreibtisch.' },
      { before: 'Der Ordner liegt bereits auf ', prefill: 'den', after: ' Schreibtisch.', answer: 'dem', exactCase: false, weg: 'Wo? «liegen» verlangt Dativ: auf dem Schreibtisch.' },
      { before: 'Ich erinnere ', prefill: '', after: ' gut an unser letztes Gespräch.', answer: 'mich', exactCase: false, weg: '«sich erinnern an» braucht das Reflexivpronomen: mich.' },
    ],
    3: [
      { before: 'Während ', prefill: 'dem', after: ' ganzen Vortrags hörten alle aufmerksam zu.', answer: 'des', exactCase: false, weg: 'Nach «während» steht der Genitiv: während des ganzen Vortrags.' },
      { before: 'Die Firma, ', prefill: 'dessen', after: ' Sitz in Basel ist, sucht Lernende.', answer: 'deren', exactCase: false, weg: '«die Firma» ist weiblich, darum lautet das Relativpronomen im Genitiv «deren».' },
      { before: 'Hätte ich mehr Zeit gehabt, ', prefill: '', after: ' ich alles nochmals geprüft.', answer: 'hätte', exactCase: false, weg: 'Irrealer Bedingungssatz der Vergangenheit: hätte ... geprüft.' },
      { before: 'Sie bat ihn, das Protokoll bis Mittag zu ', prefill: 'versenden', after: '.', answer: null, exactCase: false, weg: 'Infinitiv mit «zu» («zu versenden») ist korrekt.' },
      { before: 'Anstatt ', prefill: 'einem', after: ' Briefes schickte sie eine E-Mail.', answer: 'eines', exactCase: false, weg: 'Nach «anstatt» steht der Genitiv: eines Briefes.' },
      { before: 'Das Team ist stolz ', prefill: '', after: ' das gute Ergebnis.', answer: 'auf', exactCase: false, weg: 'Feste Verbindung: stolz sein auf (+ Akkusativ).' },
      { before: 'Je früher wir beginnen, ', prefill: '', after: ' ruhiger können wir arbeiten.', answer: 'desto', exactCase: false, weg: 'Die zweiteilige Konjunktion heisst «je ..., desto ...» (oder «umso»).' },
      { before: 'Der Vertrag wurde von beiden Seiten ', prefill: 'unterschreiben', after: '.', answer: 'unterschrieben', exactCase: false, weg: 'Passiv mit «wurde» verlangt das Partizip II: unterschrieben.' },
      { before: 'Er verzichtete ', prefill: '', after: ' eine lange Pause.', answer: 'auf', exactCase: false, weg: 'Feste Verbindung: verzichten auf.' },
      { before: 'Alle Teilnehmenden erhielten eine ', prefill: 'schriftliche', after: ' Bestätigung.', answer: null, exactCase: false, weg: 'Adjektivendung nach «eine» weiblich Akkusativ stimmt.' },
    ],
  };

  ET.register({
    id: 'de_grammatik',
    bereich: 'Deutsch',
    name: 'Grammatik',
    kurz: 'Lücken ergänzen, Grammatikfehler berichtigen oder «korrekt» wählen.',
    info: 'Schreibe in jedes Feld das passende Wort (höchstens ein Wort). Steht schon ein Wort im Feld, verbessere es nur bei Bedarf. Stimmt der Satz bereits, klicke auf «korrekt».',
    anzahl: [2, 3, 5],
    maxPoints: (lvl) => (lvl === 1 ? 4 : 5),
    async run(stage, ctx) {
      const bank = DE_GRAM_BANK[ctx.level] || DE_GRAM_BANK[2];
      const n = ctx.level === 1 ? 4 : 5;
      const errPool = shuffle(bank.filter((x) => x.answer !== null));
      const okPool = shuffle(bank.filter((x) => x.answer === null));
      const items = shuffle([...errPool.slice(0, n - 1), okPool[0]]);
      return ET.grammarSet(stage, items, ctx);
    },
  });

  /* =========================================================================
     3. DEUTSCH: TEXTVERSTÄNDNIS (1 bis 2 richtige Aussagen)
     ========================================================================= */
  const DE_TEXT_BANK = {
    1: [
      {
        title: 'Öffnungszeiten der Gemeindebibliothek',
        text: 'Die Gemeindebibliothek ist von Dienstag bis Freitag jeweils von 14:00 bis 18:00 Uhr geöffnet. Am Samstag öffnet sie bereits um 09:00 Uhr und schliesst um 13:00 Uhr. Montags bleibt die Bibliothek geschlossen. Jugendliche unter 18 Jahren erhalten den Ausweis kostenlos.',
        opts: [
          { t: 'Am Montag ist die Bibliothek geschlossen.', ok: true },
          { t: 'Am Samstag ist die Bibliothek bis 18:00 Uhr offen.', ok: false },
          { t: 'Jugendliche unter 18 Jahren zahlen nichts für den Ausweis.', ok: true },
          { t: 'Von Dienstag bis Freitag öffnet die Bibliothek am Morgen.', ok: false },
        ],
        weg: 'Montags ist geschlossen, und unter 18 Jahren ist der Ausweis kostenlos. Samstags schliesst sie schon um 13:00 Uhr, werktags öffnet sie erst um 14:00 Uhr.',
      },
      {
        title: 'Schnuppertag im Betrieb',
        text: 'Am Mittwoch besucht Remo ein Treuhandbüro in Zug. Der Schnuppertag beginnt um 08:30 Uhr am Empfang. Dort begrüsst ihn die Berufsbildnerin Frau Gerber. Am Vormittag schaut Remo bei der Buchhaltung zu, am Nachmittag darf er selbst einfache Briefe sortieren.',
        opts: [
          { t: 'Der Schnuppertag findet an einem Mittwoch statt.', ok: true },
          { t: 'Remo beginnt seinen Tag um 08:00 Uhr.', ok: false },
          { t: 'Am Nachmittag sortiert Remo einfache Briefe.', ok: true },
          { t: 'Das Treuhandbüro liegt in Bern.', ok: false },
        ],
        weg: 'Der Tag ist am Mittwoch und am Nachmittag sortiert Remo Briefe. Beginn ist 08:30 Uhr (nicht 08:00) und der Ort ist Zug (nicht Bern).',
      },
      {
        title: 'Glas richtig entsorgen',
        text: 'Leere Glasflaschen gehören in den Altglascontainer und nicht in den normalen Kehricht. Dabei trennt man Weiss-, Braun- und Grünglas nach Farben. Deckel aus Metall oder Kunststoff müssen vorher entfernt werden. Trinkgläser und Spiegel gehören hingegen nicht ins Altglas.',
        opts: [
          { t: 'Spiegel dürfen zusammen mit Weissglas entsorgt werden.', ok: false },
          { t: 'Metalldeckel sollen vor dem Einwerfen entfernt werden.', ok: true },
          { t: 'Altglas wird nach drei Farben getrennt.', ok: true },
          { t: 'Flaschen müssen vor dem Entsorgen mit Seife gewaschen werden.', ok: false },
        ],
        weg: 'Metalldeckel werden entfernt und Altglas wird nach Weiss-, Braun- und Grünglas getrennt. Spiegel gehören nicht ins Altglas, von Seife steht nichts im Text.',
      },
    ],
    2: [
      {
        title: 'Schlaf und Gedächtnis',
        text: 'In einer Studie mit 60 jungen Erwachsenen lernten alle Teilnehmenden am Abend eine Liste mit 30 Begriffen. Eine Hälfte durfte acht Stunden schlafen, die andere Hälfte blieb bis zum nächsten Morgen wach. Bei der Abfrage am Mittag erinnerten sich die ausgeschlafenen Personen im Schnitt an 24 Begriffe, die wache Gruppe nur an 15.',
        opts: [
          { t: 'Alle Teilnehmenden lernten am Abend 30 Begriffe.', ok: true },
          { t: 'Die wache Gruppe schnitt bei der Abfrage besser ab.', ok: false },
          { t: 'Die Abfrage fand am folgenden Mittag statt.', ok: true },
          { t: 'An der Studie nahmen 80 Erwachsene teil.', ok: false },
        ],
        weg: '30 Begriffe am Abend und Abfrage am Mittag stehen genau so im Text. Es waren 60 Teilnehmende (nicht 80), und die ausgeschlafene Gruppe schnitt besser ab.',
      },
      {
        title: 'Photovoltaik auf Firmendächern',
        text: 'Immer mehr Schweizer KMU installieren Solarmodule auf ihren Lagerhallen. Da Büros und Betriebe den meisten Strom tagsüber verbrauchen, lässt sich ein grosser Teil der erzeugten Energie direkt vor Ort nutzen. Überschüssiger Strom wird ins lokale Netz eingespeist und vom Energieversorger vergütet.',
        opts: [
          { t: 'Betriebe können einen grossen Teil ihres Solarstroms direkt selbst nutzen.', ok: true },
          { t: 'Überschüssiger Strom geht verloren und wird nicht vergütet.', ok: false },
          { t: 'Firmen verbrauchen den meisten Strom in der Nacht.', ok: false },
          { t: 'Nicht verbrauchter Strom kann ins lokale Netz eingespeist werden.', ok: true },
        ],
        weg: 'Eigenverbrauch tagsüber und Einspeisung von Überschuss ins lokale Netz stimmen laut Text.',
      },
      {
        title: 'Ergonomie am Bildschirm',
        text: 'Wer lange am Computer arbeitet, sollte den Bildschirm etwa eine Armlänge entfernt aufstellen. Die oberste Textzeile liegt idealerweise leicht unterhalb der Augenhöhe, damit der Nacken entspannt bleibt. Kurze Bewegungspausen jede Stunde helfen zusätzlich gegen Verspannungen.',
        opts: [
          { t: 'Der Bildschirm sollte möglichst nah am Gesicht stehen.', ok: false },
          { t: 'Die oberste Textzeile liegt am besten leicht unter Augenhöhe.', ok: true },
          { t: 'Stündliche kurze Bewegungspausen wirken Verspannungen entgegen.', ok: true },
          { t: 'Nur ein Stehpult verhindert Nackenschmerzen vollständig.', ok: false },
        ],
        weg: 'Leicht unter Augenhöhe und stündliche Bewegungspausen werden im Text genannt. Der Abstand soll eine Armlänge sein; ein Stehpult wird nicht erwähnt.',
      },
    ],
    3: [
      {
        title: 'Duale Berufsbildung in der Schweiz',
        text: 'Rund zwei Drittel der Jugendlichen in der Schweiz entscheiden sich nach der obligatorischen Schule für eine berufliche Grundbildung. Dabei verbringen Lernende meist drei bis vier Tage pro Woche im Lehrbetrieb und ein bis zwei Tage an der Berufsfachschule. Überbetriebliche Kurse ergänzen die Ausbildung in praktischen Spezialgebieten.',
        opts: [
          { t: 'Etwa zwei Drittel der Jugendlichen wählen eine berufliche Grundbildung.', ok: true },
          { t: 'Lernende sind die ganze Woche ausschliesslich in der Schule.', ok: false },
          { t: 'Überbetriebliche Kurse ergänzen Betrieb und Berufsfachschule.', ok: true },
          { t: 'Die Ausbildung findet ohne Beteiligung von Lehrbetrieben statt.', ok: false },
        ],
        weg: 'Rund zwei Drittel wählen die Berufslehre, und überbetriebliche Kurse ergänzen Betrieb (3 bis 4 Tage) und Schule (1 bis 2 Tage).',
      },
      {
        title: 'Papierloses Büro',
        text: 'Viele Verwaltungen digitalisieren Rechnungen und Verträge, um Suchzeiten zu verkürzen und Lagerplatz zu sparen. Allerdings erfordert die Umstellung klare Regeln für Dateinamen, Zugriffsrechte und Datensicherung. Ohne gemeinsame Ordnung finden Teams digitale Dokumente nicht schneller als Papierakten.',
        opts: [
          { t: 'Digitalisierung spart automatisch Zeit, auch ohne Ordnungssystem.', ok: false },
          { t: 'Klare Regeln für Dateinamen und Zugriffsrechte sind notwendig.', ok: true },
          { t: 'Weniger Papier kann Lagerplatz einsparen.', ok: true },
          { t: 'Verträge dürfen gesetzlich nicht digital gespeichert werden.', ok: false },
        ],
        weg: 'Der Text nennt Platzersparnis und betont, dass ohne klare Regeln (Dateinamen, Rechte, Backup) kein Zeitgewinn entsteht.',
      },
      {
        title: 'Trinkwasser aus den Alpen',
        text: 'In der Schweiz stammt rund 80 Prozent des Trinkwassers aus Grund- und Quellwasser, der Rest überwiegend aus Seen. Etwa ein Drittel des Trinkwassers benötigt gar keine Aufbereitung, weil natürliche Gesteinsschichten es ausreichend filtern. Nur Seewasser wird in jedem Fall mehrstufig gereinigt.',
        opts: [
          { t: 'Der grösste Teil des Schweizer Trinkwassers kommt aus Grund- und Quellwasser.', ok: true },
          { t: 'Seewasser wird direkt und ohne Reinigung in die Leitungen geleitet.', ok: false },
          { t: 'Rund ein Drittel des Trinkwassers kommt ohne Aufbereitung aus.', ok: true },
          { t: 'Mehr als die Hälfte des Trinkwassers stammt aus Seen.', ok: false },
        ],
        weg: '80 % stammen aus Grund- und Quellwasser, rund ein Drittel braucht keine Aufbereitung. Seewasser macht nur den Rest aus und wird immer mehrstufig gereinigt.',
      },
    ],
  };

  let deTextUsed = { 1: [], 2: [], 3: [] };
  function pickDeText(lvl) {
    const bank = DE_TEXT_BANK[lvl] || DE_TEXT_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !deTextUsed[lvl].includes(i));
    if (!avail.length) { deTextUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    deTextUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'de_text',
    bereich: 'Deutsch',
    name: 'Textverständnis',
    kurz: 'Kurze Sachtexte genau lesen und alle passenden Aussagen wählen.',
    info: 'Lies den Text sorgfältig durch. Wähle danach alle Aussagen aus, die genau zum Text passen (1 oder 2 Aussagen sind richtig).',
    anzahl: [2, 3, 5],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const item = pickDeText(ctx.level);
      const opts = shuffle(item.opts);
      const ui = h('div', { class: 'ui' },
        h('div', { class: 'reading-box' }, h('h3', {}, item.title), h('p', {}, item.text)),
        h('p', { class: 'small muted', style: 'margin-bottom:10px' }, 'Wähle alle richtigen Aussagen aus (1 oder 2 sind zutreffend):'));
      stage.append(ui);
      const picked = await ET.multiChoose(ui, opts.map((o) => o.t), ctx);
      const expected = opts.map((o, i) => (o.ok ? i : -1)).filter((i) => i >= 0);
      const ok = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
      const rightTexts = opts.filter((o) => o.ok).map((o) => o.t);
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Richtig: <strong>${rightTexts.map(esc).join(' · ')}</strong></p>`,
        weg: item.weg,
      };
    },
  });

  /* =========================================================================
     4. DEUTSCH: WORTSCHATZ (6 Optionen)
     ========================================================================= */
  const DE_WORT_BANK = {
    1: [
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «Ergebnis»?', r: 'Resultat', d: ['Anfang', 'Aufgabe', 'Werkzeug', 'Zufall', 'Pause'], weg: 'Ergebnis und Resultat sind Synonyme.' },
      { q: 'Welches Wort ist das Gegenteil von «pünktlich»?', r: 'verspätet', d: ['schnell', 'genau', 'ruhig', 'früh', 'ordnungsgemäss'], weg: 'Wer nicht pünktlich erscheint, ist verspätet.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «Vorschlag»?', r: 'Befehl', d: ['Idee', 'Anregung', 'Empfehlung', 'Hinweis', 'Tipp'], weg: 'Ein Befehl ist eine zwingende Anordnung, kein freiwilliger Vorschlag.' },
      { q: 'Ein Heft, in dem Termine nach Tagen geordnet sind, heisst ...', r: 'Agenda', d: ['Wörterbuch', 'Katalog', 'Rechnung', 'Zeugnis', 'Ordner'], weg: 'In einer Agenda trägt man Termine nach Datum und Uhrzeit ein.' },
      { q: 'Welches Wort bedeutet ähnlich viel wie «sorgfältig»?', r: 'genau', d: ['eilig', 'laut', 'teuer', 'zufällig', 'selten'], weg: 'Sorgfältig arbeiten heisst genau und gewissenhaft arbeiten.' },
      { q: 'Welches Wort ist das Gegenteil von «erlauben»?', r: 'verbieten', d: ['befehlen', 'fragen', 'vergeben', 'versprechen', 'erklären'], weg: 'Das genaue Gegenteil von erlauben ist verbieten.' },
    ],
    2: [
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «Vereinbarung»?', r: 'Abmachung', d: ['Streit', 'Vermutung', 'Ausrede', 'Widerspruch', 'Frage'], weg: 'Eine Vereinbarung ist eine gemeinsame Abmachung.' },
      { q: 'Wie nennt man eine kleinere Gruppe innerhalb einer Gesamtheit?', r: 'Minderheit', d: ['Mehrheit', 'Durchschnitt', 'Hälfte', 'Summe', 'Auswahl'], weg: 'Weniger als die Hälfte bildet die Minderheit.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «verlässlich»?', r: 'wankelmütig', d: ['zuverlässig', 'vertrauenswürdig', 'beständig', 'treu', 'pflichtbewusst'], weg: 'Wankelmütig bedeutet unsicher und wechselhaft, also das Gegenteil.' },
      { q: 'Eine schriftliche Übersicht über Einnahmen und Ausgaben nennt man ...', r: 'Budget', d: ['Protokoll', 'Inserat', 'Lebenslauf', 'Quittung', 'Zeugnis'], weg: 'Ein Budget plant und zeigt Einnahmen und Ausgaben.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «vorübergehend»?', r: 'zeitweise', d: ['dauerhaft', 'endgültig', 'häufig', 'plötzlich', 'ständig'], weg: 'Vorübergehend bedeutet nur für eine begrenzte Zeit (zeitweise).' },
      { q: 'Welches Wort passt in die Lücke? «Die Firma möchte ihren Kundenservice weiter ...»', r: 'optimieren', d: ['verzögern', 'stornieren', 'ignorieren', 'kürzen', 'Keine der Antworten ist richtig'], weg: 'Optimieren heisst bestmöglich verbessern.' },
    ],
    3: [
      { q: 'Welches Wort bedeutet ähnlich viel wie «verbindlich»?', r: 'verpflichtend', d: ['freiwillig', 'unverbindlich', 'spontan', 'fraglich', 'nebensächlich'], weg: 'Eine verbindliche Zusage ist rechtlich oder sachlich verpflichtend.' },
      { q: 'Welches Wort ist das Gegenteil von «knapp» (bei Vorräten)?', r: 'reichlich', d: ['eng', 'gering', 'spärlich', 'kurz', 'teuer'], weg: 'Wenn Vorräte nicht knapp sind, sind sie reichlich vorhanden.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «effizient»?', r: 'umständlich', d: ['wirksam', 'wirtschaftlich', 'zielgerichtet', 'rationell', 'sparsam'], weg: 'Umständlich bedeutet unnötig kompliziert und zeitraubend.' },
      { q: 'Was bedeutet das Wort «stornieren» im Geschäftsalltag?', r: 'rückgängig machen', d: ['bestätigen', 'verlängern', 'ausliefern', 'mahnen', 'speichern'], weg: 'Eine Bestellung oder Buchung stornieren heisst, sie rückgängig zu machen.' },
      { q: 'Welches Wort passt? «Die beiden Abteilungen arbeiten bei diesem Projekt ... zusammen.»', r: 'kooperativ', d: ['feindselig', 'isoliert', 'passiv', 'getrennt', 'Keine der Antworten ist richtig'], weg: 'Kooperativ heisst konstruktiv und gemeinschaftlich zusammenarbeitend.' },
      { q: 'Welches Wort bedeutet ähnlich viel wie «Aktennotiz»?', r: 'Keine der Antworten ist richtig', d: ['Werbeprospekt', 'Lieferschein', 'Mietvertrag', 'Kündigung', 'Rechnung'], weg: 'Keines der fünf Wörter beschreibt eine kurze Gesprächs- oder Gesprächsnotiz (Aktennotiz).' },
    ],
  };

  let deWortUsed = { 1: [], 2: [], 3: [] };
  function pickDeWort(lvl) {
    const bank = DE_WORT_BANK[lvl] || DE_WORT_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !deWortUsed[lvl].includes(i));
    if (!avail.length) { deWortUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    deWortUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'de_wortschatz',
    bereich: 'Deutsch',
    name: 'Wortschatz',
    kurz: 'Bedeutungen, Synonyme und Gegenteile sicher erkennen.',
    info: 'Lies die Frage genau und wähle aus sechs Möglichkeiten das passende Wort aus. Achte besonders auf Wörter wie «NICHT» oder «Keine der Antworten ist richtig».',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = pickDeWort(ctx.level);
      const noneOpt = 'Keine der Antworten ist richtig';
      const raw = [q.r, ...q.d];
      const hasNone = raw.includes(noneOpt);
      const opts = hasNone ? [...shuffle(raw.filter((x) => x !== noneOpt)), noneOpt] : shuffle(raw);
      const ui = h('div', { class: 'ui' }, h('div', { class: 'problem text' }, q.q));
      stage.append(ui);
      const idx = await ET.choose(ui, opts, ctx);
      const ok = opts[idx] === q.r;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Richtig: <strong>${esc(q.r)}</strong>${ok ? '' : ` · deine Wahl: ${esc(opts[idx])}`}</p>`,
        weg: q.weg,
      };
    },
  });

  /* =========================================================================
     5. DEUTSCH: FORMULIEREN (SATZENDEN & KURZTEXT MIT LÜCKEN)
     ========================================================================= */
  const DE_FORM_SENTS = {
    1: [
      { before: 'Weil es draussen stark regnet, ', after: '.', r: 'nehme ich einen Regenschirm mit', d: ['scheint die heisse Mittagssonne', 'ziehe ich meine Badehose an', 'trocknet die Wäsche sofort draussen'], weg: 'Nach «Weil es stark regnet» folgt eine sinnvolle Folge: einen Regenschirm mitnehmen.' },
      { before: 'Der Artikel in der Zeitung ', after: '.', r: 'berichtet über neue Lehrstellen', d: ['schwimmt über hohe Berge', 'verhandelt gegen Holztische', 'flüstert durch das Telefonkabel'], weg: 'Ein Zeitungsartikel berichtet inhaltlich über ein Thema.' },
      { before: '', after: ', gehen wir pünktlich zur Arbeit.', r: 'Nachdem wir gefrühstückt haben', d: ['Obwohl wir noch tief schlafen', 'Weil wir gar keine Stelle haben', 'Trotzdem der Wecker nicht klingelte'], weg: '«Nachdem wir gefrühstückt haben» passt zeitlich und grammatikalisch.' },
      { before: 'Sie übt jeden Abend zwanzig Minuten, ', after: '.', r: 'damit sie beim Test sicherer wird', d: ['obwohl sie das Ergebnis schon kennt', 'weil sie gar nicht teilnehmen will', 'sondern sie vergisst sofort alles'], weg: '«damit» drückt das sinnvolle Ziel des Übens aus.' },
    ],
    2: [
      { before: '', after: ', habe ich mich gut auf das Gespräch vorbereitet.', r: 'Obwohl ich etwas nervös war', d: ['Weil ich überhaupt keine Lust hatte', 'Trotzdem ich zu spät aufstand', 'Damit ich nichts wissen muss'], weg: '«Obwohl» leitet einen passenden Gegensatz ein (und «trotzdem» ist keine Nebensatz-Konjunktion).' },
      { before: 'Die Patientin bedankte sich herzlich, ', after: '.', r: 'weil die Pflegefachfrau ihr ruhig alles erklärte', d: ['damit niemand im Zimmer war', 'obwohl sie gar nicht im Spital war', 'bevor das Gespräch jemals stattfand'], weg: 'Nur die Begründung mit «weil» erklärt den Dank sinnvoll.' },
      { before: 'Da der Zug zehn Minuten Verspätung hatte, ', after: '.', r: 'informierte er den Betrieb sofort telefonisch', d: ['kam er eine halbe Stunde zu früh an', 'blieb der Bahnhof den ganzen Tag leer', 'vergass er den Weg nach Hause'], weg: 'Bei Verspätung ruft man rechtzeitig im Betrieb an.' },
      { before: 'Die Dokumentation ', after: '.', r: 'fasst die wichtigsten Beobachtungen kurz zusammen', d: ['diskutiert über bunte Vorhänge', 'erfindet beliebige Uhrzeiten', 'verzichtet bewusst auf jeden Inhalt'], weg: 'Eine Dokumentation fasst Beobachtungen knapp und sachlich zusammen.' },
    ],
    3: [
      { before: 'Anstatt sofort eine voreilige Antwort zu geben, ', after: '.', r: 'prüfte sie die Angaben zuerst in aller Ruhe', d: ['entschied sie sich ohne nachzudenken', 'ignorierte sie die gesamte Rückfrage', 'rief sie laut in den leeren Gang'], weg: '«Anstatt» verlangt einen sinnvollen Gegensatz zum voreiligen Handeln.' },
      { before: '', after: ', konnte das Team den Schichtplan rechtzeitig anpassen.', r: 'Da sich eine Kollegin frühzeitig abmeldete', d: ['Obwohl niemand Bescheid wusste', 'Trotzdem der Plan erst nächste Woche gilt', 'Nachdem alle schon nach Hause gegangen waren'], weg: 'Frühzeitiges Abmelden ist die logische Ursache für eine rechtzeitige Anpassung.' },
      { before: 'Das neue Hygienekonzept sieht vor, ', after: '.', r: 'dass alle Arbeitsflächen nach jeder Behandlung desinfiziert werden', d: ['weil saubere Hände völlig unwichtig sind', 'obwohl keine Geräte verwendet werden', 'damit möglichst viele Keime entstehen'], weg: 'Nach «sieht vor» folgt ein passender «dass»-Satz mit dem Ziel des Konzepts.' },
      { before: 'Je genauer man eine Anleitung liest, ', after: '.', r: 'desto seltener unterlaufen einem vermeidbare Fehler', d: ['weil man danach gar nichts mehr versteht', 'obwohl die Zeit schneller vergeht', 'trotzdem bleiben alle Fragen offen'], weg: 'Die zweiteilige Satzform «Je ..., desto ...» verlangt eine passende Folge.' },
    ],
  };

  const DE_FORM_TEXTS = {
    1: {
      title: 'Ein unerwarteter freier Nachmittag',
      parts: [
        { text: 'Am Mittwoch fiel der Kurs wegen einer Reparatur im Schulhaus aus. ' },
        { gap: 0, r: 'Deshalb', d: ['Obwohl', 'Trotzdem', 'Leider nicht'], weg: '«Deshalb» verbindet Ursache (Kursausfall) und Folge.' },
        { text: ' hatte ich unerwartet den ganzen Nachmittag frei. Zuerst ' },
        { gap: 1, r: 'erledigte ich in Ruhe meine Hausaufgaben', d: ['ging ich um Mitternacht ins Bett', 'verpasste ich den ersten Kurs', 'kaufte ich ein Flugzeug'], weg: 'Hausaufgaben erledigen passt sinnvoll zum freien Nachmittag.' },
        { text: '. Danach rief ich meinen Freund an. ' },
        { gap: 2, r: 'Gemeinsam fuhren wir mit dem Velo an den See', d: ['Allein blieb ich ohne Fahrrad im Keller', 'Gestern trafen wir uns nächste Woche', 'Deshalb vergassen wir unsere Namen'], weg: 'Nach dem Anruf passt ein gemeinsamer Ausflug an den See.' },
        { text: '. ' },
        { gap: 3, r: 'Am Abend', d: ['Am frühen Morgen', 'Letztes Jahr', 'Vor dem Aufstehen'], weg: 'Nach einem Nachmittag am See kehrt man am Abend heim.' },
        { text: ' kam ich erholt nach Hause.' },
      ],
    },
    2: {
      title: 'Erster Schnuppertag auf der Abteilung',
      parts: [
        { text: 'Am Montagmorgen betrat Lea zum ersten Mal das Alterszentrum. ' },
        { gap: 0, r: 'Obwohl sie etwas aufgeregt war', d: ['Weil sie den Beruf nicht kennt', 'Trotzdem sie sehr müde blieb', 'Nachdem der Tag vorbei war'], weg: '«Obwohl» zeigt den Gegensatz zur folgenden freundlichen Begrüssung.' },
        { text: ', fühlte sie sich dank der herzlichen Begrüssung schnell wohl. Zuerst ' },
        { gap: 1, r: 'zeigte ihr die Berufsbildnerin die wichtigsten Räume', d: ['unterschrieb sie sofort den Rentenvertrag', 'schloss sie alle Türen ab', 'ging sie direkt wieder nach Hause'], weg: 'Am ersten Schnuppertag wird man zuerst durch die Räume geführt.' },
        { text: '. Am Mittag ass Lea zusammen mit dem Team. ' },
        { gap: 2, r: 'Dabei konnte sie viele Fragen zur Ausbildung stellen', d: ['Deshalb sprach niemand ein einziges Wort', 'Ohne Hunger kochte sie für hundert Gäste', 'Zuvor vergass sie ihren Rucksack im Zug'], weg: 'Beim gemeinsamen Mittagessen kann man gut Fragen zur Lehre stellen.' },
        { text: '. ' },
        { gap: 3, r: 'Am Ende des Tages', d: ['Vor der Begrüssung', 'Mitten in der Nacht', 'Noch vor dem Frühstück'], weg: 'Das positive Fazit folgt am Ende des Tages.' },
        { text: ' wusste sie, dass ihr dieser Beruf sehr gut gefällt.' },
      ],
    },
    3: {
      title: 'Zusammenarbeit im Spitalalltag',
      parts: [
        { text: 'Auf einer lebhaften Spitalstation ändert sich der Tagesablauf manchmal sehr rasch. ' },
        { gap: 0, r: 'Aus diesem Grund', d: ['Im Gegensatz dazu', 'Ohne jeden Anlass', 'Trotzdem nicht'], weg: '«Aus diesem Grund» begründet die Wichtigkeit guter Absprachen.' },
        { text: ' sind klare Absprachen beim Schichtwechsel unverzichtbar. Jede Fachperson ' },
        { gap: 1, r: 'gibt wichtige Beobachtungen genau an das nächste Team weiter', d: ['behält alle Änderungen vorsichtshalber für sich', 'notiert nur das Wetter vom Vormittag', 'verlässt die Station ohne Übergabe'], weg: 'Eine saubere Übergabe sichert die Betreuung der Patientinnen und Patienten.' },
        { text: '. ' },
        { gap: 2, r: 'Dadurch bleiben keine wichtigen Aufgaben liegen', d: ['Obwohl niemand mehr den Überblick hat', 'Weil alle Unterlagen verloren gehen', 'Sondern jede Schicht beginnt bei null'], weg: '«Dadurch» nennt das positive Ergebnis der guten Übergabe.' },
        { text: '. Wer aufmerksam zuhört und rechtzeitig nachfragt, ' },
        { gap: 3, r: 'trägt direkt zur Sicherheit der Patientinnen und Patienten bei', d: ['verlängert unnötig jede einzelne Pause', 'vermeidet jede Zusammenarbeit im Team', 'braucht überhaupt keinen Dienstplan mehr'], weg: 'Aufmerksame Kommunikation stärkt direkt die Patientensicherheit.' },
        { text: '.' },
      ],
    },
  };

  let deFormUsed = { 1: [], 2: [], 3: [] };
  function pickDeFormSent(lvl) {
    const bank = DE_FORM_SENTS[lvl] || DE_FORM_SENTS[2];
    let avail = bank.map((_, i) => i).filter((i) => !deFormUsed[lvl].includes(i));
    if (!avail.length) { deFormUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    deFormUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'de_formulieren',
    bereich: 'Deutsch',
    name: 'Formulieren',
    kurz: 'Passende Satzteile nach Sinn und Grammatik auswählen.',
    info: 'Ergänze den Satz oder Kurztext so, dass Grammatik und Inhalt genau zusammenpassen.',
    anzahl: [3, 5, 8],
    maxPoints: () => 1,
    async run(stage, ctx) {
      /* Etwa jede dritte Aufgabe ist ein 4-Lücken-Kurztext, sonst ein gezielter Satz */
      const useText = Math.random() < 0.35;
      if (!useText) {
        const q = pickDeFormSent(ctx.level);
        const opts = shuffle([q.r, ...q.d]);
        const ui = h('div', { class: 'ui' },
          h('div', { class: 'reading-box' },
            h('p', { style: 'font-size:18px;font-weight:500;margin:0' },
              q.before, h('span', { class: 'chat-gap' }, ' [...] '), q.after)));
        stage.append(ui);
        const idx = await ET.choose(ui, opts, ctx, 'choices one-col');
        const ok = opts[idx] === q.r;
        return {
          points: ok ? 1 : 0, max: 1,
          loesung: `<p style="margin:0">Richtig: <strong>${esc(q.before + q.r + q.after)}</strong></p>`,
          weg: q.weg,
        };
      }

      const item = DE_FORM_TEXTS[ctx.level] || DE_FORM_TEXTS[2];
      const gaps = item.parts.filter((p) => p.gap != null);
      const ans = Array(gaps.length).fill('');
      const done = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Fertig');

      const nodes = item.parts.map((p) => {
        if (p.text != null) return p.text;
        const opts = shuffle([p.r, ...p.d]);
        const sel = h('select', { class: 'form-select', 'aria-label': `Lücke ${p.gap + 1}` },
          h('option', { value: '' }, 'Auswählen ...'),
          opts.map((o) => h('option', { value: o }, o)));
        sel.addEventListener('change', () => {
          ans[p.gap] = sel.value;
          done.disabled = ans.includes('');
        });
        return sel;
      });

      stage.append(h('div', { class: 'ui' },
        h('div', { class: 'reading-box' }, h('h3', {}, item.title), h('p', { class: 'form-para' }, nodes)),
        h('div', { class: 'btn-row' }, done)));
      await new Promise((res) => (done.onclick = res));

      let rightCount = 0;
      const tr = gaps.map((g, i) => {
        const ok = ans[i] === g.r;
        if (ok) rightCount++;
        return `<tr class="${ok ? '' : 'bad'}"><td>Lücke ${i + 1}</td><td><strong>${esc(g.r)}</strong>${ok ? '' : ` (deine Wahl: ${esc(ans[i])})`}</td><td>${ok ? '✓' : '✗'}</td></tr>`;
      });

      return {
        points: rightCount === gaps.length ? 1 : 0, max: 1,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: gaps.map((g, i) => `Lücke ${i + 1}: ${g.weg}`).join(' '),
      };
    },
  });

  ET._testDeutsch = { RS_BANK, DE_GRAM_BANK, DE_TEXT_BANK, DE_WORT_BANK, DE_FORM_SENTS, DE_FORM_TEXTS };
})();
