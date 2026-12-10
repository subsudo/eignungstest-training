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
     1. DEUTSCH: RECHTSCHREIBUNG (ZUSAMMENHÄNGENDER TEXT, 14 ZEILEN)
     Format wie im Test: Ein Text mit 14 Zeilen, die Zeilen kommen einzeln nacheinander.
     Pro Zeile höchstens ein Fehler. Jede Zeile hat mehrere mögliche Fehler
     ('richtig>falsch:stufe' oder 'richtig>falsch:stufe:Erklärung'). Der Generator wählt
     bei jedem Durchgang neu, welche Zeilen einen Fehler bekommen und welchen.
     Stufe 1: Gross/Klein bei klaren Nomen, einfache Doppelkonsonanten.
     Stufe 2: zusätzlich tz, ie, ck, Dehnungs-h, das/dass.
     Stufe 3: knifflige Fälle (seit/seid, wieder/wider, Nominalisierungen, «am besten»).
     ========================================================================= */
  const RS_TEXTS = [
    {
      title: 'Die erste Woche im Lehrbetrieb',
      lines: [
        ['Am Montag beginnt für Selin die Lehre in einem kleinen', 'Montag>montag:1', 'beginnt>begint:1', 'Lehre>lehre:1'],
        ['Treuhandbüro in Luzern. Sie ist etwas nervös, denn sie kennt', 'Treuhandbüro>treuhandbüro:1', 'kennt>kent:1', 'denn>den:2'],
        ['noch niemanden im Team. Ihre Berufsbildnerin heisst Frau Keller', 'Team>team:1', 'niemanden>nimanden:2', 'Berufsbildnerin>berufsbildnerin:1'],
        ['und zeigt ihr zuerst den Arbeitsplatz. Dort stehen ein Computer,', 'Arbeitsplatz>Arbeitsplaz:2', 'Computer>computer:1', 'stehen>steen:2'],
        ['ein Telefon und ein grosser Stapel mit Briefen. Selin soll die', 'Telefon>telefon:1', 'Briefen>Brifen:2', 'soll>sol:1'],
        ['Post öffnen, sortieren und an die richtigen Personen verteilen.', 'öffnen>öfnen:1', 'sortieren>sortiren:2', 'Personen>personen:1'],
        ['Am Nachmittag darf sie bereits ein paar einfache Rechnungen', 'Nachmittag>Nachmitag:1', 'Rechnungen>rechnungen:1', 'paar>Paar:3:«ein paar» bedeutet «einige» und wird klein geschrieben.'],
        ['erfassen. Dabei hilft ihr Herr Brunner, der schon seit zwei', 'erfassen>erfasen:1', 'seit>seid:3:Bei Zeitangaben schreibt man «seit». «seid» ist eine Form von «sein» (ihr seid).', 'schon>schohn:2'],
        ['Jahren im Betrieb arbeitet. Er erklärt ihr geduldig, wie das', 'Jahren>Jaren:2', 'Betrieb>Betrib:2', 'geduldig>Geduldig:1', 'das>dass:3'],
        ['Programm funktioniert. Zum Schluss des Tages räumt Selin ihren', 'Programm>Program:2', 'Schluss>Schlus:1', 'Tages>tages:1'],
        ['Schreibtisch auf und verabschiedet sich freundlich. Sie merkt,', 'Schreibtisch>schreibtisch:1', 'verabschiedet>verabschidet:2', 'freundlich>Freundlich:1'],
        ['dass ihr die Arbeit im Büro gefällt. Am nächsten Morgen kommt', 'dass>das:2', 'Arbeit>arbeit:1', 'gefällt>gefält:1', 'kommt>komt:1'],
        ['sie pünktlich um halb acht und freut sich schon auf die neuen', 'halb>Halb:3:Bei Uhrzeiten wie «halb acht» schreibt man «halb» klein.', 'neuen>Neuen:2'],
        ['Aufgaben, die in den nächsten Wochen auf sie warten.', 'Aufgaben>aufgaben:1', 'Wochen>wochen:1', 'warten>wahrten:3'],
      ],
    },
    {
      title: 'Ein Tag auf der Pflegestation',
      lines: [
        ['Um sieben Uhr beginnt der Frühdienst auf der Station. Zuerst', 'Frühdienst>frühdienst:1', 'Station>station:1', 'beginnt>beginnd:2:Von «beginnen»: beginnt mit t am Ende.'],
        ['bespricht das Team bei der Übergabe, wie die Nacht verlaufen', 'bespricht>besprich:2:Von «besprechen»: er bespricht.', 'Übergabe>übergabe:1', 'Nacht>nacht:1'],
        ['ist. Luca ist im zweiten Lehrjahr und betreut heute drei', 'Lehrjahr>lehrjahr:1', 'betreut>betreud:2:Von «betreuen»: betreut mit t am Ende.', 'zweiten>Zweiten:2'],
        ['Patientinnen. Er misst den Blutdruck, den Puls und die', 'Patientinnen>Patientinen:1', 'misst>mist:1', 'Blutdruck>Blutdruk:2'],
        ['Temperatur und trägt alle Werte sorgfältig in die Akte ein.', 'Temperatur>temperatur:1', 'Werte>werte:1', 'sorgfältig>Sorgfältig:1'],
        ['Frau Meier hat in der Nacht schlecht geschlafen. Luca fragt sie,', 'geschlafen>geschlaffen:2', 'schlecht>schlächt:3', 'fragt>Fragt:1'],
        ['ob sie Schmerzen hat, und informiert sofort die Pflegefachfrau.', 'Schmerzen>schmerzen:1', 'Pflegefachfrau>pflegefachfrau:1', 'sofort>soffort:2'],
        ['Danach hilft er Herrn Steiner beim Waschen und beim Anziehen.', 'Waschen>waschen:3:Nach «beim» wird das Verb zum Nomen: beim Waschen.', 'Anziehen>Anzihen:2', 'hilft>hielft:2'],
        ['Um zehn Uhr verteilt er frisches Wasser und kontrolliert, dass', 'Wasser>Waser:1', 'kontrolliert>kontroliert:2', 'dass>das:2', 'frisches>Frisches:1'],
        ['jede Person genug trinkt. Das ist besonders im Sommer wichtig,', 'Person>person:1', 'Sommer>Somer:1', 'trinkt>trinckt:2'],
        ['weil ältere Menschen oft zu wenig Durst spüren. Am Mittag', 'Menschen>menschen:1', 'Durst>durst:1', 'wenig>Wenig:1', 'spüren>spühren:2'],
        ['bringt Luca das Essen in die Zimmer und schneidet bei Bedarf', 'Essen>essen:3:Hier ist «das Essen» ein Nomen und wird gross geschrieben.', 'Zimmer>Zimer:1', 'schneidet>schneided:2'],
        ['das Fleisch klein. Am Nachmittag schreibt er seinen Bericht', 'Fleisch>fleisch:1', 'Bericht>bericht:1', 'schreibt>schreipt:2'],
        ['und gibt die wichtigsten Informationen an den Spätdienst weiter.', 'Informationen>informationen:1', 'wichtigsten>Wichtigsten:2', 'Spätdienst>Spätdinst:2'],
      ],
    },
    {
      title: 'Mit dem Velo zur Arbeit',
      lines: [
        ['Seit dem Frühling fährt Noah jeden Morgen mit dem Velo zur', 'Frühling>frühling:1', 'fährt>fährd:2:Von «fahren»: er fährt mit t am Ende.', 'Velo>velo:1'],
        ['Arbeit. Der Weg ist zwölf Kilometer lang und führt am See', 'Weg>weg:3:«der Weg» ist ein Nomen. «weg» (klein) heisst «fort».', 'Kilometer>kilometer:1', 'führt>fürt:2', 'lang>Lang:1'],
        ['entlang. Am Anfang war das ziemlich anstrengend, doch nach', 'Anfang>anfang:1', 'ziemlich>zimlich:2', 'anstrengend>Anstrengend:1'],
        ['ein paar Wochen ging es schon viel besser. Noah merkt, dass er', 'Wochen>wochen:1', 'besser>beser:1', 'dass>das:2', 'viel>vil:2'],
        ['jetzt mehr Energie hat und sich im Büro besser konzentrieren', 'Energie>energie:1', 'konzentrieren>konzentriren:2', 'Büro>büro:1'],
        ['kann. Bei Regen zieht er eine wasserdichte Jacke und eine Hose', 'Regen>regen:1', 'zieht>zit:2:Von «ziehen»: er zieht, mit ie und h.', 'Jacke>Jake:2', 'Hose>hose:1'],
        ['an. In der Garage der Firma gibt es einen sicheren Platz für', 'Garage>garage:1', 'Firma>firma:1', 'Platz>Plaz:2', 'sicheren>sichern:3:«einen sicheren Platz»: Das Adjektiv braucht die Endung -en. «sichern» ist ein Verb.'],
        ['alle Velos. Einmal hatte Noah unterwegs einen platten Reifen.', 'platten>platen:1', 'Reifen>reifen:1', 'unterwegs>Unterwegs:1'],
        ['Zum Glück hatte er Werkzeug dabei und konnte den Schlauch', 'Glück>glück:1', 'Werkzeug>Werckzeug:2', 'Schlauch>schlauch:1', 'konnte>konte:1'],
        ['selbst flicken. Trotzdem kam er an diesem Tag zehn Minuten', 'flicken>fliken:2', 'Trotzdem>Trozdem:2', 'Minuten>minuten:1', 'Tag>tag:1'],
        ['zu spät. Er rief seine Chefin an und erklärte ihr, was passiert', 'rief>rif:2', 'Chefin>chefin:1', 'passiert>pasiert:1'],
        ['war. Sie lachte und meinte, das könne jedem einmal passieren.', 'lachte>lachde:2', 'das>dass:3', 'passieren>pasieren:1'],
        ['Im Winter nimmt Noah manchmal den Bus, wenn die Strassen', 'Winter>winter:1', 'nimmt>nimt:1', 'Strassen>strassen:1', 'manchmal>manchmahl:2'],
        ['glatt sind. Am liebsten fährt er aber auch dann mit dem Velo.', 'glatt>glat:1', 'liebsten>Liebsten:3:In «am liebsten» schreibt man das Adjektiv klein.', 'Velo>velo:1'],
      ],
    },
    {
      title: 'Ein Bewerbungsgespräch',
      lines: [
        ['Letzte Woche hatte Amina ihr erstes Bewerbungsgespräch für eine', 'Woche>woche:1', 'Bewerbungsgespräch>bewerbungsgespräch:1', 'erstes>Erstes:2'],
        ['Lehrstelle als Fachfrau Gesundheit. Schon am Abend davor legte', 'Lehrstelle>lehrstelle:1', 'Abend>abend:1', 'legte>lechte:2'],
        ['sie ihre Kleider bereit und las noch einmal ihren Lebenslauf.', 'Kleider>kleider:1', 'Lebenslauf>lebenslauf:1', 'bereit>bereid:2', 'einmal>Einmal:1'],
        ['Am Morgen nahm sie den Zug und war zwanzig Minuten zu früh', 'Morgen>morgen:1', 'nahm>nam:2', 'Zug>zug:1', 'zwanzig>zwanzich:2:Zahlwörter wie zwanzig, dreissig enden auf -ig.'],
        ['beim Empfang. Die Leiterin der Abteilung begrüsste sie freundlich', 'Empfang>empfang:1', 'begrüsste>begrüste:2:Von «begrüssen» mit ss (in der Schweiz statt ß): begrüsste.', 'Leiterin>leiterin:1', 'freundlich>freundtlich:2'],
        ['und führte sie in ein helles Sitzungszimmer. Zuerst wollte sie', 'helles>heles:1', 'Sitzungszimmer>Sitzungszimer:1', 'führte>fürte:2'],
        ['wissen, warum Amina diesen Beruf lernen möchte. Amina erzählte,', 'wissen>wisen:1', 'Beruf>beruf:1', 'lernen>Lernen:1'],
        ['dass sie schon als Kind ihrer Grossmutter oft geholfen hat.', 'dass>das:2', 'Kind>kind:1', 'geholfen>geholffen:2', 'oft>Oft:1'],
        ['Danach stellte die Leiterin Fragen zu den Schulnoten und zu', 'stellte>stelte:1', 'Fragen>fragen:1', 'Schulnoten>schulnoten:1'],
        ['den Hobbys. Amina spielt seit fünf Jahren in einem Volleyballclub.', 'Hobbys>hobbys:1', 'seit>seid:3:Bei Zeitangaben schreibt man «seit». «seid» ist eine Form von «sein».', 'spielt>spilt:2'],
        ['Am Ende durfte sie selbst Fragen stellen. Sie wollte zum Beispiel', 'Ende>ende:1', 'Beispiel>Beispil:2', 'durfte>dürfte:3:Gemeint ist die Vergangenheit von «dürfen»: sie durfte.'],
        ['wissen, wie viele Lernende im Betrieb arbeiten. Nach einer Stunde', 'Lernende>lernende:3:Hier ist «die Lernenden» ein Nomen: viele Lernende.', 'Stunde>stunde:1', 'Betrieb>Betrib:2'],
        ['war das Gespräch vorbei. Zwei Tage später kam ein Anruf: Amina', 'Gespräch>gespräch:1', 'später>Später:1', 'Anruf>anruf:1', 'Tage>tage:1'],
        ['darf eine Schnupperwoche machen. Darüber freute sie sich riesig.', 'Schnupperwoche>Schnuperwoche:1', 'riesig>risig:2', 'freute>froite:2'],
      ],
    },
    {
      title: 'Ordnung im Lager',
      lines: [
        ['Jeden Freitag kontrolliert Jonas zusammen mit seiner Kollegin', 'Freitag>freitag:1', 'kontrolliert>kontroliert:2', 'Kollegin>Kolegin:1'],
        ['das Lager der Firma. Sie zählen, wie viele Kartons mit Papier,', 'Lager>lager:1', 'Kartons>kartons:1', 'Papier>Papir:2', 'zählen>zälen:2'],
        ['Druckerpatronen und Ordnern noch vorhanden sind. Wenn etwas', 'Druckerpatronen>Druckerpatronnen:2', 'Ordnern>ordnern:1', 'vorhanden>forhanden:2'],
        ['fehlt, schreibt Jonas es auf eine Liste. Am Montag bestellt', 'fehlt>felt:2', 'Liste>liste:1', 'Montag>montag:1', 'bestellt>bestelt:1'],
        ['die Kollegin dann alles beim Lieferanten. Letzten Monat ist', 'Lieferanten>Liferanten:2', 'Monat>monat:1', 'alles>Alles:1'],
        ['etwas Ärgerliches passiert: Niemand hatte gemerkt, dass unser', 'Ärgerliches>ärgerliches:3:Nach «etwas» wird das Adjektiv zum Nomen: etwas Ärgerliches.', 'gemerkt>gemerckt:2', 'dass>das:2'],
        ['Kopierpapier fast leer war. Deshalb musste die Abteilung zwei', 'Kopierpapier>Kopirpapier:2', 'leer>lehr:3:«leer» (nichts drin) schreibt man mit doppeltem e. «lehr» gibt es so nicht.', 'musste>muste:1'],
        ['Tage lang ohne Ausdrucke arbeiten. Seitdem achten alle genauer', 'Ausdrucke>ausdrucke:1', 'achten>Achten:1', 'genauer>Genauer:1'],
        ['auf die Bestände. Jonas hat zudem eine Tabelle am Computer', 'Bestände>bestände:1', 'Tabelle>Tabele:1', 'Computer>computer:1'],
        ['erstellt, in der man den Verbrauch jeder Woche sehen kann.', 'erstellt>erstelt:1', 'Verbrauch>verbrauch:1', 'sehen>sehn:3:Die Grundform heisst «sehen» (mit e vor dem n).'],
        ['So erkennt das Team früh, wann etwas knapp wird. Die Chefin', 'erkennt>erkent:1', 'früh>frü:2', 'knapp>knap:1', 'Chefin>chefin:1'],
        ['hat ihn für diese Idee gelobt. Für Jonas war das ein schöner', 'Idee>idee:1', 'gelobt>gelopt:2', 'schöner>Schöner:1'],
        ['Erfolg, denn er macht diese Arbeit erst seit einem halben Jahr.', 'Erfolg>erfolg:1', 'denn>den:2', 'seit>seid:3:Bei Zeitangaben schreibt man «seit».'],
        ['Nächste Woche zeigt er die Tabelle auch den anderen Lernenden.', 'zeigt>zeicht:2', 'Tabelle>Tabele:1', 'Lernenden>lernenden:3:Hier ist «den Lernenden» ein Nomen.'],
      ],
    },
    {
      title: 'Der Umzug in die erste Wohnung',
      lines: [
        ['Nach dem Lehrabschluss zieht Sara in ihre erste eigene Wohnung.', 'Lehrabschluss>Lehrabschlus:1', 'zieht>zit:2:Von «ziehen»: er zieht, mit ie und h.', 'Wohnung>wohnung:1'],
        ['Sie hat lange gesucht, denn die Mieten in der Stadt sind hoch.', 'gesucht>gesuht:2', 'Mieten>Miten:2', 'Stadt>stadt:1', 'hoch>Hoch:1'],
        ['Schliesslich fand sie eine kleine Wohnung mit zwei Zimmern und', 'Schliesslich>Schlieslich:2:In der Schweiz steht ss statt ß: Schliesslich.', 'Zimmern>Zimern:1', 'kleine>Kleine:1'],
        ['einem Balkon. Ihr Bruder und zwei Freunde helfen ihr beim', 'Balkon>balkon:1', 'Bruder>bruder:1', 'Freunde>freunde:1', 'helfen>helffen:2'],
        ['Tragen der schweren Kisten. Zuerst bringen sie das Bett und', 'Tragen>tragen:3:Nach «beim» wird das Verb zum Nomen: beim Tragen.', 'schweren>Schweren:1', 'Kisten>kisten:1', 'Bett>Bet:1'],
        ['den Schrank nach oben, danach die vielen Bücher. Der Lift ist', 'Schrank>schrank:1', 'Bücher>bücher:1', 'vielen>fielen:3:«viel» schreibt man mit v. «fielen» kommt von «fallen».'],
        ['leider zu klein für die Möbel. Am Abend sind alle müde, aber', 'Möbel>möbel:1', 'Abend>abend:1', 'müde>mühde:2'],
        ['zufrieden. Sara bestellt für alle Pizza und bedankt sich für die', 'zufrieden>zufriden:2', 'Pizza>Piza:1', 'bestellt>bestelt:1'],
        ['Hilfe. In den nächsten Tagen packt sie die restlichen Kartons', 'Hilfe>hilfe:1', 'packt>pakt:2', 'Kartons>kartons:1', 'restlichen>Restlichen:1'],
        ['aus und hängt Bilder an die Wände. Sie merkt schnell, dass ein', 'Bilder>bilder:1', 'Wände>wände:1', 'dass>das:2', 'schnell>schnel:1'],
        ['eigener Haushalt viel Arbeit macht. Sie muss putzen, waschen,', 'Haushalt>haushalt:1', 'Arbeit>arbeit:1', 'putzen>puzen:2', 'muss>mus:1'],
        ['einkaufen und die Rechnungen pünktlich bezahlen. Darum hat sie', 'Rechnungen>rechnungen:1', 'bezahlen>bezalen:2', 'einkaufen>Einkaufen:1'],
        ['ein Budget gemacht und notiert alle Ausgaben in einem Heft.', 'Budget>budget:1', 'Ausgaben>ausgaben:1', 'Heft>heft:1', 'notiert>notirt:2'],
        ['Trotz der vielen Arbeit geniesst sie das Leben in der Wohnung.', 'Trotz>Troz:2', 'geniesst>genisst:2', 'Leben>leben:3:«das Leben» ist hier ein Nomen und wird gross geschrieben.'],
      ],
    },
  ];

  /* Erklärung zu einem Fehler automatisch ableiten (falls keine eigene angegeben ist) */
  function rsExplain(right, wrong) {
    const R = `«${right}»`;
    if (right === 'dass' && wrong === 'das') return '«dass» leitet hier einen Nebensatz ein. Man kann es nicht durch «dieses» oder «welches» ersetzen.';
    if (right === 'das' && wrong === 'dass') return 'Hier ist «das» Artikel oder Pronomen. Man könnte es durch «dieses» oder «welches» ersetzen, darum nur ein s.';
    if (right.toLowerCase() === wrong.toLowerCase()) {
      return right[0] === right[0].toUpperCase()
        ? `${R} ist hier ein Nomen und wird gross geschrieben.`
        : `${R} ist hier kein Nomen und wird klein geschrieben.`;
    }
    const removeOne = (s, ch) => { for (let i = 0; i < s.length; i++) if (s[i] === ch && s.slice(0, i) + s.slice(i + 1) === wrong) return i; return -1; };
    if (right.includes('tz') && right.replace('tz', 'z') === wrong) return `Nach einem kurzen Vokal schreibt man «tz»: ${R}.`;
    if (right.includes('ck') && right.replace('ck', 'k') === wrong) return `Nach einem kurzen Vokal schreibt man «ck»: ${R}.`;
    if (wrong.includes('ck') && wrong.replace('ck', 'k') === right) return `Nach einem Konsonanten oder langen Vokal steht nur «k»: ${R}.`;
    if (right.includes('ie') && right.replace('ie', 'i') === wrong) return `Das lange i schreibt man hier mit «ie»: ${R}.`;
    if (wrong.includes('ie') && wrong.replace('ie', 'i') === right) return `Hier schreibt man nur «i»: ${R}.`;
    for (let i = 1; i < right.length; i++) {
      if (right[i] === right[i - 1] && right.slice(0, i) + right.slice(i + 1) === wrong && /[bdfgklmnprst]/.test(right[i])) {
        return `Nach einem kurzen Vokal folgt ein doppelter Konsonant: ${R}.`;
      }
    }
    for (let i = 1; i < wrong.length; i++) {
      if (wrong[i] === wrong[i - 1] && wrong.slice(0, i) + wrong.slice(i + 1) === right) return `Hier steht nur ein einzelner Konsonant: ${R}.`;
    }
    if (removeOne(right, 'h') >= 0) return `Hier gehört ein Dehnungs-h dazu: ${R}.`;
    for (let i = 0; i < wrong.length; i++) {
      if (wrong[i] === 'h' && wrong.slice(0, i) + wrong.slice(i + 1) === right) return `Hier gibt es kein Dehnungs-h: ${R}.`;
    }
    return `Richtig geschrieben: ${R}.`;
  }

  function rsParse(c) {
    const [pair, lvl, ...rest] = c.split(':');
    const [right, wrong] = pair.split('>');
    return { right, wrong, lvl: Number(lvl), hint: rest.length ? rest.join(':') : null };
  }

  const RS_ALLOWED = { 1: [1], 2: [1, 2], 3: [2, 3] };
  const RS_ERRLINES = { 1: [8, 9], 2: [9, 10], 3: [10, 11] };
  const cleanTok = (t) => t.replace(/[.,!?;:«»]/g, '');

  /* Erzeugt einen Durchgang: 14 Zeilen, ein Teil davon mit genau einem Fehler */
  function buildRsSet(lvl, textIdx) {
    const text = textIdx != null ? RS_TEXTS[textIdx] : pick(RS_TEXTS);
    const allowed = RS_ALLOWED[lvl] || RS_ALLOWED[2];
    const lines = text.lines.map(([line, ...cands]) => ({ line, cands: cands.map(rsParse).filter((c) => allowed.includes(c.lvl)) }));
    const candidates = shuffle(lines.map((l, i) => i).filter((i) => lines[i].cands.length));
    const [lo, hi] = RS_ERRLINES[lvl] || RS_ERRLINES[2];
    const errSet = new Set(candidates.slice(0, Math.min(candidates.length, ET.rnd(lo, hi))));
    const items = lines.map((l, i) => {
      if (!errSet.has(i)) return { shown: l.line, wrong: null, right: null, weg: 'Diese Zeile ist korrekt.' };
      const c = pick(l.cands);
      const toks = l.line.split(' ');
      const ti = toks.findIndex((t) => cleanTok(t) === c.right);
      toks[ti] = toks[ti].replace(c.right, c.wrong);
      return { shown: toks.join(' '), wrong: c.wrong, right: c.right, weg: c.hint || rsExplain(c.right, c.wrong) };
    });
    return { title: text.title, items };
  }

  ET.register({
    id: 'de_rechtschreibung',
    bereich: 'Deutsch',
    name: 'Rechtschreibung',
    kurz: 'Einen Text Zeile für Zeile prüfen und Fehler verbessern.',
    info: 'Du bekommst einen Text mit 14 Zeilen. Die Zeilen kommen einzeln nacheinander. In jeder Zeile gibt es höchstens einen Fehler. Tippe auf das falsche Wort und schreibe es richtig in das Feld. Stimmt die Zeile, klicke auf «korrekt». Im Test hast du für den ganzen Text 8 Minuten Zeit.',
    anzahl: [1, 2, 3],
    maxPoints: () => 14,
    async run(stage, ctx) {
      const set = buildRsSet(ctx.level);
      const n = set.items.length;
      const answers = [];
      ctx.partial = { points: 0 };

      for (let idx = 0; idx < n; idx++) {
        const it = set.items[idx];
        const ans = await new Promise((res) => {
          const st = { val: '', ok: false };
          const inp = h('input', {
            type: 'text', class: 'lang-in', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
            placeholder: 'Korrektur ...', 'aria-label': `Korrektur Zeile ${idx + 1}`,
          });
          const okBtn = h('button', { type: 'button', class: 'ok-toggle' }, 'korrekt');
          const next = h('button', { type: 'button', class: 'btn primary', disabled: true }, idx === n - 1 ? 'Fertig' : 'Weiter');
          const ready = () => { next.disabled = !(st.ok || st.val.trim() !== ''); };
          const wordBtns = [];
          const tokens = it.shown.split(' ').map((tok, ti) => {
            const clean = cleanTok(tok);
            const wb = h('button', {
              type: 'button', class: 'lang-word',
              onclick: () => {
                wordBtns.forEach((b) => b.classList.remove('picked'));
                wb.classList.add('picked');
                st.ok = false; okBtn.classList.remove('sel'); inp.disabled = false;
                inp.value = clean; st.val = clean;
                inp.focus(); inp.select();
                ready();
              },
            }, tok);
            wordBtns.push(wb);
            return [ti > 0 ? ' ' : '', wb];
          });
          inp.addEventListener('input', () => {
            st.val = inp.value;
            if (st.ok) { st.ok = false; okBtn.classList.remove('sel'); }
            ready();
          });
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !next.disabled) { e.preventDefault(); next.click(); } });
          okBtn.addEventListener('click', () => {
            st.ok = !st.ok;
            okBtn.classList.toggle('sel', st.ok);
            inp.disabled = st.ok;
            if (st.ok) { wordBtns.forEach((b) => b.classList.remove('picked')); inp.value = ''; st.val = ''; }
            ready();
          });
          next.onclick = () => res({ ok: st.ok, val: st.val.trim() });
          ctx.keys = (e) => { if (e.key === 'Enter' && !next.disabled) { e.preventDefault(); next.click(); } };

          const prev = set.items.slice(Math.max(0, idx - 3), idx).map((p) => h('span', {}, p.shown));
          stage.replaceChildren(h('div', { class: 'ui' },
            h('div', { class: 'rs-step muted num' }, h('strong', { style: 'color:var(--ink)' }, set.title), h('span', {}, `Zeile ${idx + 1} von ${n}`)),
            prev.length ? h('div', { class: 'rs-context', 'aria-hidden': 'true' }, prev) : null,
            h('div', { class: 'lang-row' },
              h('div', { class: 'lang-sent rs-current' }, tokens),
              h('div', { class: 'lang-controls' }, inp, okBtn)),
            h('div', { class: 'btn-row' }, next)));
        });
        ctx.keys = null;
        answers.push(ans);
        const right = it.right === null ? ans.ok : (!ans.ok && ans.val === it.right);
        if (right) ctx.partial.points++;
      }

      let pts = 0;
      const tr = set.items.map((it, i) => {
        const a = answers[i];
        const ok = it.right === null ? a.ok : (!a.ok && a.val === it.right);
        if (ok) pts++;
        const sol = it.right === null ? 'korrekt' : `${it.wrong} → ${it.right}`;
        const given = a.ok ? 'korrekt' : a.val;
        const why = it.right === null ? '' : `<br><span class="small muted">${esc(it.weg)}</span>`;
        return `<tr class="${ok ? '' : 'bad'}"><td>Zeile ${i + 1}</td><td><strong>${esc(sol)}</strong>${ok ? '' : ` (deine Eingabe: ${esc(given)})`}${why}</td><td>${ok ? '✓' : '✗'}</td></tr>`;
      });

      return {
        points: pts, max: n,
        loesung: `<table class="sol">${tr.join('')}</table>`,
        weg: 'Lies jede Zeile langsam Wort für Wort. Achte besonders auf Gross- und Kleinschreibung, doppelte Konsonanten (kommen), tz und ck nach kurzem Vokal sowie ie beim langen i.',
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
      { before: 'Wir fahren morgen ', prefill: '', after: ' Bern.', answer: 'nach', exactCase: false, weg: 'Bei Städten ohne Artikel sagt man «nach»: nach Bern.' },
      { before: 'Das Buch gehört ', prefill: 'ich', after: '.', answer: 'mir', exactCase: false, weg: '«gehören» verlangt den Dativ: mir.' },
      { before: 'Gestern ', prefill: 'gehe', after: ' ich früh ins Bett.', answer: 'ging', exactCase: false, weg: '«gestern» verlangt die Vergangenheit: ging.' },
      { before: 'Die Kinder ', prefill: 'spielen', after: ' im Garten.', answer: null, exactCase: false, weg: '«Die Kinder spielen» ist korrekt.' },
      { before: 'Ich gebe ', prefill: 'die', after: ' Kundin die Quittung.', answer: 'der', exactCase: false, weg: 'Wem gebe ich etwas? Dativ weiblich: der Kundin.' },
      { before: 'Er wartet ', prefill: '', after: ' den Bus.', answer: 'auf', exactCase: false, weg: 'Feste Verbindung: warten auf.' },
      { before: 'Hast du ', prefill: 'dein', after: ' Hausaufgaben gemacht?', answer: 'deine', exactCase: false, weg: '«die Hausaufgaben» ist Mehrzahl: deine.' },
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
      { before: 'Ich freue mich ', prefill: '', after: ' die Ferien nächste Woche.', answer: 'auf', exactCase: false, weg: 'Auf etwas in der Zukunft freut man sich: sich freuen auf.' },
      { before: 'Der Kunde, ', prefill: 'die', after: ' angerufen hat, wartet noch.', answer: 'der', exactCase: false, weg: '«der Kunde» ist männlich: der Kunde, der ...' },
      { before: 'Kannst du mir sagen, wann der Zug ', prefill: 'fährt', after: '?', answer: null, exactCase: false, weg: 'Im Nebensatz steht das Verb am Ende: wann der Zug fährt. Korrekt.' },
      { before: 'Ohne ', prefill: 'dem', after: ' Ausweis darfst du nicht hinein.', answer: 'den', exactCase: false, weg: 'Nach «ohne» steht der Akkusativ: ohne den Ausweis.' },
      { before: 'Sie hat das Buch schon ', prefill: 'gelest', after: '.', answer: 'gelesen', exactCase: false, weg: 'Partizip II von lesen: gelesen.' },
      { before: 'Wir sind gestern nach Hause ', prefill: 'gegeht', after: '.', answer: 'gegangen', exactCase: false, weg: 'Partizip II von gehen: gegangen.' },
      { before: 'Er ist ', prefill: 'älter', after: ' als seine Schwester.', answer: null, exactCase: false, weg: 'Komparativ mit «als» ist korrekt.' },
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
      { before: 'Er tat so, als ob er nichts gehört ', prefill: 'hat', after: '.', answer: 'hätte', exactCase: false, weg: 'Nach «als ob» steht der Konjunktiv II: hätte.' },
      { before: 'Die Unterlagen, ', prefill: 'die', after: ' du brauchst, liegen im Schrank.', answer: null, exactCase: false, weg: 'Relativpronomen im Akkusativ Plural: die. Korrekt.' },
      { before: 'Aufgrund ', prefill: 'dem', after: ' Streiks fiel der Unterricht aus.', answer: 'des', exactCase: false, weg: 'Nach «aufgrund» steht der Genitiv: aufgrund des Streiks.' },
      { before: 'Die Frau, ', prefill: 'deren', after: ' ich geholfen habe, bedankte sich.', answer: 'der', exactCase: false, weg: '«helfen» verlangt den Dativ: die Frau, der ich geholfen habe.' },
      { before: 'Sie hat ihm geraten, früher ', prefill: 'aufstehen', after: '.', answer: 'aufzustehen', exactCase: false, weg: 'Infinitiv mit «zu» bei trennbaren Verben: aufzustehen.' },
      { before: 'Innerhalb ', prefill: 'einem', after: ' Monats muss die Rechnung bezahlt sein.', answer: 'eines', exactCase: false, weg: 'Nach «innerhalb» steht der Genitiv: innerhalb eines Monats.' },
      { before: 'Wenn ich du ', prefill: 'bin', after: ', würde ich mich bewerben.', answer: 'wäre', exactCase: false, weg: 'Unwirklicher Bedingungssatz: Wenn ich du wäre, ...' },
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
      {
        title: 'Der neue Velostand',
        text: 'Ab dem 1. April gibt es beim Bahnhof einen neuen Velostand mit 120 Plätzen. Er ist überdacht und wird mit Kameras überwacht. Ein Platz kostet 10 Franken pro Monat. Wer ein Jahresabo kauft, bezahlt nur 100 Franken.',
        opts: [
          { t: 'Der Velostand hat ein Dach.', ok: true },
          { t: 'Ein Platz kostet 12 Franken pro Monat.', ok: false },
          { t: 'Das Jahresabo ist günstiger als zwölf einzelne Monate.', ok: true },
          { t: 'Der Velostand öffnet im Mai.', ok: false },
        ],
        weg: 'Der Stand ist überdacht. Zwölf Monate kosten 120 Franken, das Jahresabo nur 100 Franken. Er öffnet im April und ein Monat kostet 10 Franken.',
      },
      {
        title: 'Ferien im Team',
        text: 'Im Team von Frau Huber dürfen höchstens zwei Personen gleichzeitig Ferien machen. Wer im Sommer Ferien möchte, muss den Antrag bis Ende Februar abgeben. Lernende haben fünf Wochen Ferien pro Jahr.',
        opts: [
          { t: 'Drei Personen dürfen gleichzeitig Ferien machen.', ok: false },
          { t: 'Der Antrag für Sommerferien muss bis Ende Februar abgegeben werden.', ok: true },
          { t: 'Lernende haben vier Wochen Ferien.', ok: false },
          { t: 'Für den Sommer braucht es keinen Antrag.', ok: false },
        ],
        weg: 'Nur die Aussage zum Antrag bis Ende Februar stimmt. Es sind höchstens zwei Personen, und Lernende haben fünf Wochen Ferien.',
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
      {
        title: 'Händehygiene im Spital',
        text: 'Viele Infektionen im Spital werden über die Hände übertragen. Darum desinfizieren Pflegefachpersonen ihre Hände vor und nach jedem Kontakt mit Patientinnen und Patienten. Das Desinfektionsmittel muss mindestens 30 Sekunden einwirken. Ringe und Uhren sind während der Arbeit nicht erlaubt, weil sich darunter Keime sammeln.',
        opts: [
          { t: 'Die Hände werden nur nach dem Kontakt mit Patienten desinfiziert.', ok: false },
          { t: 'Das Mittel soll mindestens eine halbe Minute einwirken.', ok: true },
          { t: 'Ringe sind nicht erlaubt, weil sich darunter Keime sammeln.', ok: true },
          { t: 'Handschuhe ersetzen die Desinfektion vollständig.', ok: false },
        ],
        weg: '30 Sekunden sind eine halbe Minute, und Ringe sind wegen der Keime verboten. Desinfiziert wird vor und nach dem Kontakt. Von Handschuhen steht nichts im Text.',
      },
      {
        title: 'Rechnungen per E-Mail',
        text: 'Seit Januar verschickt die Firma Rechnungen nur noch per E-Mail. Kundinnen und Kunden, die eine Papierrechnung wünschen, bezahlen dafür eine Gebühr von 2 Franken. Die Zahlungsfrist bleibt bei 30 Tagen. Laut Geschäftsleitung spart die Umstellung pro Jahr rund 40\'000 Blatt Papier.',
        opts: [
          { t: 'Papierrechnungen gibt es gar nicht mehr.', ok: false },
          { t: 'Die Zahlungsfrist wurde auf 20 Tage verkürzt.', ok: false },
          { t: 'Für eine Papierrechnung muss man etwas bezahlen.', ok: true },
          { t: 'Die Firma spart jährlich etwa 40\'000 Blatt Papier.', ok: true },
        ],
        weg: 'Papierrechnungen gibt es noch, aber sie kosten 2 Franken. Die Frist bleibt bei 30 Tagen, und die Firma spart rund 40\'000 Blatt pro Jahr.',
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
      {
        title: 'Lärm im Grossraumbüro',
        text: 'Eine Untersuchung in Grossraumbüros zeigte, dass Gespräche von Kolleginnen und Kollegen stärker ablenken als gleichmässiger Strassenlärm. Besonders schwierig sind Aufgaben, bei denen man Texte liest oder schreibt. Kopfhörer mit Musik helfen nur bedingt, weil Musik mit Gesang ebenfalls die Sprachverarbeitung stört. Ruhezonen und klare Regeln für Telefonate wirkten in der Untersuchung am besten.',
        opts: [
          { t: 'Gleichmässiger Strassenlärm stört stärker als Gespräche.', ok: false },
          { t: 'Musik mit Gesang kann beim Lesen ebenfalls stören.', ok: true },
          { t: 'Ruhezonen und Regeln für Telefonate halfen am meisten.', ok: true },
          { t: 'Kopfhörer lösen das Problem in allen Fällen.', ok: false },
        ],
        weg: 'Gespräche stören stärker als Strassenlärm. Musik mit Gesang stört die Sprachverarbeitung, Kopfhörer helfen also nur bedingt. Am besten wirkten Ruhezonen und Regeln für Telefonate.',
      },
      {
        title: 'Pflege zu Hause',
        text: 'Immer mehr ältere Menschen in der Schweiz möchten möglichst lange in ihrer eigenen Wohnung leben. Die Spitex unterstützt sie dabei mit Pflege, Hilfe im Haushalt und Beratung. Die Pflegeleistungen werden auf ärztliche Verordnung von der Krankenkasse übernommen, die Hilfe im Haushalt muss man meistens selbst bezahlen.',
        opts: [
          { t: 'Mit ärztlicher Verordnung bezahlt die Krankenkasse die Pflege der Spitex.', ok: true },
          { t: 'Die Hilfe im Haushalt bezahlt immer die Krankenkasse.', ok: false },
          { t: 'Die Spitex bietet auch Beratung an.', ok: true },
          { t: 'Die Spitex betreut nur Menschen im Altersheim.', ok: false },
        ],
        weg: 'Die Krankenkasse übernimmt die Pflege mit ärztlicher Verordnung, und die Spitex berät auch. Haushaltshilfe zahlt man meistens selbst, und die Spitex hilft Menschen in der eigenen Wohnung.',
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
      { q: 'Welches Wort ist das Gegenteil von «laut»?', r: 'leise', d: ['schnell', 'hell', 'klein', 'langsam', 'schwer'], weg: 'Das Gegenteil von laut ist leise.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «beginnen»?', r: 'anfangen', d: ['aufhören', 'warten', 'beenden', 'bleiben', 'vergessen'], weg: 'beginnen und anfangen bedeuten dasselbe.' },
      { q: 'Ein Ort, an dem kranke Menschen behandelt werden, ist ein ...', r: 'Spital', d: ['Bahnhof', 'Museum', 'Stadion', 'Kino', 'Hotel'], weg: 'Kranke Menschen werden im Spital behandelt.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «Geschenk»?', r: 'Rechnung', d: ['Präsent', 'Gabe', 'Mitbringsel', 'Aufmerksamkeit', 'Gastgeschenk'], weg: 'Eine Rechnung muss man bezahlen, sie ist kein Geschenk.' },
      { q: 'Welches Wort ist das Gegenteil von «gefährlich»?', r: 'sicher', d: ['dunkel', 'schwierig', 'teuer', 'neu', 'fremd'], weg: 'Was nicht gefährlich ist, ist sicher.' },
      { q: 'Welches Wort bedeutet ähnlich viel wie «schnell»?', r: 'rasch', d: ['träge', 'sanft', 'spät', 'müde', 'still'], weg: 'schnell und rasch bedeuten dasselbe.' },
    ],
    2: [
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «Vereinbarung»?', r: 'Abmachung', d: ['Streit', 'Vermutung', 'Ausrede', 'Widerspruch', 'Frage'], weg: 'Eine Vereinbarung ist eine gemeinsame Abmachung.' },
      { q: 'Wie nennt man eine kleinere Gruppe innerhalb einer Gesamtheit?', r: 'Minderheit', d: ['Mehrheit', 'Durchschnitt', 'Hälfte', 'Summe', 'Auswahl'], weg: 'Weniger als die Hälfte bildet die Minderheit.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «verlässlich»?', r: 'wankelmütig', d: ['zuverlässig', 'vertrauenswürdig', 'beständig', 'treu', 'pflichtbewusst'], weg: 'Wankelmütig bedeutet unsicher und wechselhaft, also das Gegenteil.' },
      { q: 'Eine schriftliche Übersicht über Einnahmen und Ausgaben nennt man ...', r: 'Budget', d: ['Protokoll', 'Inserat', 'Lebenslauf', 'Quittung', 'Zeugnis'], weg: 'Ein Budget plant und zeigt Einnahmen und Ausgaben.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «vorübergehend»?', r: 'zeitweise', d: ['dauerhaft', 'endgültig', 'häufig', 'plötzlich', 'ständig'], weg: 'Vorübergehend bedeutet nur für eine begrenzte Zeit (zeitweise).' },
      { q: 'Welches Wort passt in die Lücke? «Die Firma möchte ihren Kundenservice weiter ...»', r: 'optimieren', d: ['verzögern', 'stornieren', 'ignorieren', 'kürzen', 'Keine der Antworten ist richtig'], weg: 'Optimieren heisst bestmöglich verbessern.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «Mitarbeiter»?', r: 'Angestellter', d: ['Kunde', 'Lieferant', 'Besucher', 'Gast', 'Konkurrent'], weg: 'Mitarbeiter und Angestellter bedeuten fast dasselbe.' },
      { q: 'Welches Wort ist das Gegenteil von «Zunahme»?', r: 'Abnahme', d: ['Annahme', 'Zugabe', 'Ausnahme', 'Aufnahme', 'Übernahme'], weg: 'Das Gegenteil von Zunahme ist Abnahme.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «Ziel»?', r: 'Ursprung', d: ['Zweck', 'Absicht', 'Vorhaben', 'Plan', 'Vorsatz'], weg: 'Der Ursprung ist der Anfang, nicht das Ziel.' },
      { q: 'Wie nennt man ein schriftliches Gesuch um eine Stelle?', r: 'Bewerbung', d: ['Kündigung', 'Mahnung', 'Quittung', 'Offerte', 'Reklamation'], weg: 'Mit einer Bewerbung bittet man um eine Stelle.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «erklären»?', r: 'erläutern', d: ['verschweigen', 'vermuten', 'verwechseln', 'verbergen', 'bezweifeln'], weg: 'erklären und erläutern bedeuten dasselbe.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «Gehalt» (Geld für die Arbeit)?', r: 'Keine der Antworten ist richtig', d: ['Rabatt', 'Gebühr', 'Spende', 'Steuer', 'Miete'], weg: 'Gehalt bedeutet Lohn. Keines der Wörter hat diese Bedeutung.' },
    ],
    3: [
      { q: 'Welches Wort bedeutet ähnlich viel wie «verbindlich»?', r: 'verpflichtend', d: ['freiwillig', 'unverbindlich', 'spontan', 'fraglich', 'nebensächlich'], weg: 'Eine verbindliche Zusage ist rechtlich oder sachlich verpflichtend.' },
      { q: 'Welches Wort ist das Gegenteil von «knapp» (bei Vorräten)?', r: 'reichlich', d: ['eng', 'gering', 'spärlich', 'kurz', 'teuer'], weg: 'Wenn Vorräte nicht knapp sind, sind sie reichlich vorhanden.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «effizient»?', r: 'umständlich', d: ['wirksam', 'wirtschaftlich', 'zielgerichtet', 'rationell', 'sparsam'], weg: 'Umständlich bedeutet unnötig kompliziert und zeitraubend.' },
      { q: 'Was bedeutet das Wort «stornieren» im Geschäftsalltag?', r: 'rückgängig machen', d: ['bestätigen', 'verlängern', 'ausliefern', 'mahnen', 'speichern'], weg: 'Eine Bestellung oder Buchung stornieren heisst, sie rückgängig zu machen.' },
      { q: 'Welches Wort passt? «Die beiden Abteilungen arbeiten bei diesem Projekt ... zusammen.»', r: 'kooperativ', d: ['feindselig', 'isoliert', 'passiv', 'getrennt', 'Keine der Antworten ist richtig'], weg: 'Kooperativ heisst konstruktiv und gemeinschaftlich zusammenarbeitend.' },
      { q: 'Welches Wort bedeutet ähnlich viel wie «Aktennotiz»?', r: 'Keine der Antworten ist richtig', d: ['Werbeprospekt', 'Lieferschein', 'Mietvertrag', 'Kündigung', 'Rechnung'], weg: 'Keines der fünf Wörter beschreibt eine kurze Gesprächs- oder Gesprächsnotiz (Aktennotiz).' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «sachlich»?', r: 'objektiv', d: ['emotional', 'persönlich', 'parteiisch', 'subjektiv', 'launisch'], weg: 'Sachlich heisst objektiv, ohne Gefühle.' },
      { q: 'Welches Wort ist das Gegenteil von «Mangel»?', r: 'Überfluss', d: ['Fehler', 'Defizit', 'Knappheit', 'Lücke', 'Not'], weg: 'Mangel heisst zu wenig, Überfluss heisst mehr als genug.' },
      { q: 'Welches Wort bedeutet NICHT dasselbe wie «beurteilen»?', r: 'verschweigen', d: ['bewerten', 'einschätzen', 'benoten', 'begutachten', 'prüfen'], weg: 'Verschweigen heisst etwas nicht sagen. Die anderen Wörter bedeuten beurteilen.' },
      { q: 'Was bedeutet «delegieren» im Arbeitsalltag?', r: 'Aufgaben an andere übertragen', d: ['Aufgaben selbst erledigen', 'Aufgaben verschieben', 'Aufgaben streichen', 'Aufgaben kontrollieren', 'Aufgaben sammeln'], weg: 'Delegieren heisst Aufgaben an andere Personen abgeben.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «flexibel»?', r: 'anpassungsfähig', d: ['starr', 'unbeweglich', 'stur', 'träge', 'pünktlich'], weg: 'Flexibel heisst anpassungsfähig.' },
      { q: 'Welches Wort hat eine ähnliche Bedeutung wie «Diskretion»?', r: 'Verschwiegenheit', d: ['Neugier', 'Offenheit', 'Lautstärke', 'Eile', 'Klatsch'], weg: 'Diskretion heisst Verschwiegenheit: Man erzählt nichts weiter.' },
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

  ET._testDeutsch = { RS_TEXTS, buildRsSet, rsExplain, DE_GRAM_BANK, DE_TEXT_BANK, DE_WORT_BANK, DE_FORM_SENTS, DE_FORM_TEXTS };
})();
