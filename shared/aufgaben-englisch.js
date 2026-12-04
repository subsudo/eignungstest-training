/* Aufgabentypen: Englisch (gemeinsam für KV und FaGe)
   - Grammatik (id: 'en_grammatik')
   - Kommunizieren (id: 'en_komm')
   - Wortschatz (id: 'en_wortschatz')
   Alle Sätze, Dialoge und Aufgaben sind eigenständig erstellt. */
(function () {
  'use strict';
  const { h, pick, shuffle, esc } = ET;

  /* =========================================================================
     1. ENGLISCH: GRAMMATIK
     ========================================================================= */
  const EN_GRAM_BANK = {
    1: [
      { before: 'Please send ', prefill: 'I', after: ' the file before lunch.', answer: 'me', exactCase: false, weg: 'Nach einem Verb steht das Objektpronomen: me.' },
      { before: 'She speaks English very ', prefill: 'clear', after: '.', answer: 'clearly', exactCase: false, weg: 'Adverb (wie spricht sie?): clearly.' },
      { before: 'We want to ', prefill: 'visit', after: ' London next summer.', answer: null, exactCase: false, weg: 'Nach «want to» steht der Infinitiv: visit ist korrekt.' },
      { before: 'Tom ', prefill: 'go', after: ' to work by train every morning.', answer: 'goes', exactCase: false, weg: '3. Person Singular im Present Simple: goes.' },
      { before: 'Are you interested ', prefill: '', after: ' graphic design?', answer: 'in', exactCase: false, weg: 'Feste Verbindung: interested in.' },
      { before: 'There ', prefill: 'is', after: ' three chairs in the meeting room.', answer: 'are', exactCase: false, weg: 'Mehrzahl (three chairs): There are.' },
      { before: 'They ', prefill: 'finished', after: ' the report yesterday afternoon.', answer: null, exactCase: false, weg: 'Past Simple mit «yesterday»: finished ist korrekt.' },
      { before: 'My brother is taller ', prefill: 'then', after: ' me.', answer: 'than', exactCase: false, weg: 'Für Vergleiche verwendet man «than» (nicht «then»).' },
      { before: 'She does not ', prefill: 'likes', after: ' cold weather.', answer: 'like', exactCase: false, weg: 'Nach «does not» steht immer die Grundform: like.' },
      { before: 'Let us meet ', prefill: '', after: ' Monday morning.', answer: 'on', exactCase: false, weg: 'Vor Wochentagen steht die Präposition «on».' },
    ],
    2: [
      { before: 'I look forward to ', prefill: 'hear', after: ' from you soon.', answer: 'hearing', exactCase: false, weg: 'Nach «look forward to» folgt das Gerundium (-ing): hearing.' },
      { before: 'The manager thanked us ', prefill: '', after: ' our quick reply.', answer: 'for', exactCase: false, weg: 'Feste Verbindung: thank someone for something.' },
      { before: 'That is the colleague ', prefill: 'which', after: ' helped me yesterday.', answer: 'who', exactCase: false, weg: 'Für Personen verwendet man «who» (oder «that»).' },
      { before: 'He fixed the printer by ', prefill: 'him', after: '.', answer: 'himself', exactCase: false, weg: 'Reflexivpronomen (allein / selbst): by himself.' },
      { before: 'This laptop is much ', prefill: 'fast', after: ' than the old one.', answer: 'faster', exactCase: false, weg: 'Komparativ vor «than»: faster.' },
      { before: 'The customer ', prefill: 'asked', after: ' a very helpful question.', answer: null, exactCase: false, weg: 'Past Simple «asked» ist korrekt.' },
      { before: 'We ', prefill: 'use', after: ' to live in a small village when I was a child.', answer: 'used', exactCase: false, weg: 'Frühere Gewohnheit in der Vergangenheit: used to.' },
      { before: 'She is very good ', prefill: '', after: ' explaining complex rules.', answer: 'at', exactCase: false, weg: 'Feste Verbindung: good at (+ -ing).' },
      { before: 'I have worked here ', prefill: 'since', after: ' three years.', answer: 'for', exactCase: false, weg: 'Für eine Zeitdauer (three years) steht «for» (nicht «since»).' },
      { before: 'The invoice was ', prefill: 'paid', after: ' on time.', answer: null, exactCase: false, weg: 'Passiv mit Partizip II («was paid») stimmt.' },
    ],
    3: [
      { before: 'The apprentice ', prefill: 'who', after: ' bicycle was stolen took the bus.', answer: 'whose', exactCase: false, weg: 'Besitzanzeigendes Relativpronomen (dessen/deren): whose.' },
      { before: 'They discussed the plan among ', prefill: 'them', after: '.', answer: 'themselves', exactCase: false, weg: 'Reflexivpronomen im Plural: among themselves.' },
      { before: 'If I ', prefill: 'have', after: ' more time, I would learn Italian.', answer: 'had', exactCase: false, weg: 'Conditional II (would + Infinitiv) verlangt Past Simple im if-Satz: had.' },
      { before: 'She suggested ', prefill: 'to start', after: ' the meeting ten minutes earlier.', answer: 'starting', exactCase: false, weg: 'Nach «suggest» folgt das Gerundium (-ing): starting.' },
      { before: 'Neither Anna nor Ben ', prefill: 'were', after: ' late for the interview.', answer: 'was', exactCase: false, weg: 'Nach «neither ... nor» mit Singular-Subjekten steht standardsprachlich «was».' },
      { before: 'He avoided ', prefill: 'making', after: ' the same mistake twice.', answer: null, exactCase: false, weg: 'Nach «avoid» steht das Gerundium: making ist korrekt.' },
      { before: 'Could you tell me where the station ', prefill: 'is', after: '?', answer: null, exactCase: false, weg: 'Indirekte Frage ohne Inversion («where the station is») ist korrekt.' },
      { before: 'She arrived much ', prefill: 'late', after: ' than expected.', answer: 'later', exactCase: false, weg: 'Steigerung vor «than»: later.' },
      { before: 'We depend ', prefill: '', after: ' reliable internet at the office.', answer: 'on', exactCase: false, weg: 'Feste Verbindung: depend on.' },
      { before: 'Despite ', prefill: 'be', after: ' tired, he finished the task carefully.', answer: 'being', exactCase: false, weg: 'Nach «despite» folgt ein Nomen oder Gerundium (-ing): being.' },
    ],
  };

  ET.register({
    id: 'en_grammatik',
    bereich: 'Englisch',
    name: 'Grammatik (Englisch)',
    kurz: 'Englische Sätze ergänzen, Fehler korrigieren oder «korrekt» wählen.',
    info: 'Schreibe das fehlende oder richtige englische Wort in die Lücke (höchstens ein Wort). Stimmt der Satz bereits, klicke auf «korrekt».',
    anzahl: [2, 3, 5],
    maxPoints: (lvl) => (lvl === 1 ? 4 : 5),
    async run(stage, ctx) {
      const bank = EN_GRAM_BANK[ctx.level] || EN_GRAM_BANK[2];
      const n = ctx.level === 1 ? 4 : 5;
      const errPool = shuffle(bank.filter((x) => x.answer !== null));
      const okPool = shuffle(bank.filter((x) => x.answer === null));
      const items = shuffle([...errPool.slice(0, n - 1), okPool[0]]);
      return ET.grammarSet(stage, items, ctx);
    },
  });

  /* =========================================================================
     2. ENGLISCH: KOMMUNIZIEREN (CHAT-DIALOG)
     ========================================================================= */
  const EN_KOMM_BANK = {
    1: [
      {
        prompt: 'Wähle die passende Antwort im Chat.',
        chat: [
          { side: 'left', who: 'Reception', text: 'Good morning! How can I help you today?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Good morning! I have an appointment at ten o\'clock.',
        d: ['Good night, see you last week.', 'My desk is blue and big.', 'Yes, it rained yesterday.'],
        weg: 'Auf eine Begrüssung am Empfang nennt man höflich sein Anliegen (Termin um 10 Uhr).',
      },
      {
        prompt: 'Welche Frage passt zur Antwort?',
        chat: [
          { side: 'right', who: 'You', gap: true },
          { side: 'left', who: 'Sam', text: 'I live in Winterthur, near the station.' },
        ],
        r: 'Where do you live?',
        d: ['When is your birthday?', 'How much does it cost?', 'What did you eat?'],
        weg: 'Die Antwort nennt den Wohnort, daher passt «Where do you live?».',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Mia', text: 'Do you enjoy working in a team?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Yes, I really enjoy collaborating with others.',
        d: ['No, the bus leaves at seven.', 'I am sixteen years old.', 'Yesterday I bought a jacket.'],
        weg: 'Die Frage beginnt mit «Do you enjoy ...?» und verlangt eine passende Antwort zur Teamarbeit.',
      },
      {
        prompt: 'Wähle die höfliche Reaktion.',
        chat: [
          { side: 'left', who: 'Colleague', text: 'Thanks a lot for helping me with the printer!' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'You are welcome! Happy to help.',
        d: ['Excuse me, where is the exit?', 'I am sorry, I forgot my key.', 'Nice to meet you too.'],
        weg: 'Auf «Thanks a lot» antwortet man höflich mit «You are welcome!».',
      },
    ],
    2: [
      {
        prompt: 'Wähle die passende Antwort im Arbeitsalltag.',
        chat: [
          { side: 'left', who: 'Alex', text: 'Hi! Are you free for a quick call at 2 pm?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'I have a meeting at 2 pm, could we talk at 3 pm instead?',
        d: ['Yes, I was free last Tuesday.', 'The weather is sunny today.', 'No, I never use a phone.'],
        weg: 'Ein konkreter, höflicher Gegenvorschlag passt perfekt in die geschäftliche Kommunikation.',
      },
      {
        prompt: 'Welche Antwort passt zur Einladung?',
        chat: [
          { side: 'left', who: 'Hannah', text: 'We are having a small welcome lunch on Friday. Would you like to join us?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'I would love to! Should I bring anything?',
        d: ['I already ate breakfast on Monday.', 'Friday is after Thursday.', 'You should close the window.'],
        weg: '«I would love to! Should I bring anything?» nimmt die Einladung freundlich an.',
      },
      {
        prompt: 'Wähle die passende Rückfrage.',
        chat: [
          { side: 'left', who: 'Client', text: 'I still have not received the confirmation email.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'I am sorry about that. Could you please check your spam folder while I send it again?',
        d: ['Congratulations on your new job!', 'Maybe you do not need a computer.', 'I sent it, so it is not my problem.'],
        weg: 'Im Kundenkontakt entschuldigt man sich kurz und bietet sofort eine Lösung an.',
      },
      {
        prompt: 'Wähle die passende Reaktion.',
        chat: [
          { side: 'left', who: 'Ben', text: 'I caught a bad cold and have to stay in bed today.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Oh no, get well soon! Let me know if you need anything.',
        d: ['Have a great holiday at the beach!', 'That sounds delicious.', 'See you at the gym in ten minutes!'],
        weg: 'Auf eine Krankmeldung wünscht man gute Besserung («get well soon»).',
      },
    ],
    3: [
      {
        prompt: 'Wähle die professionellste Antwort.',
        chat: [
          { side: 'left', who: 'Supervisor', text: 'Could you finish the summary before 4 pm? The client asked for an early update.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Sure, I will prioritise it and send you a draft by 3:30 pm.',
        d: ['I do not really feel like writing today.', 'Why did the client not call earlier?', 'I finished it next week.'],
        weg: 'Klar zusagen, Priorität setzen und einen verlässlichen Zeitpunkt nennen ist professionell.',
      },
      {
        prompt: 'Wie klärst du ein Missverständnis höflich?',
        chat: [
          { side: 'left', who: 'Partner', text: 'I thought we agreed on 50 units, not 15.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Thank you for pointing that out. Let me check my notes and update the order right away.',
        d: ['You clearly heard it wrong.', 'Fifteen and fifty are almost the same.', 'I do not remember any order.'],
        weg: 'Dankbar für den Hinweis sein, prüfen und sofort korrigieren löst das Problem sachlich.',
      },
      {
        prompt: 'Wähle die passende Antwort auf eine Verzögerung.',
        chat: [
          { side: 'left', who: 'Supplier', text: 'Unfortunately, our delivery truck is stuck in traffic and will arrive one hour late.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Thanks for letting us know in advance. We will inform the warehouse team.',
        d: ['Please drive faster next time.', 'We do not accept deliveries on weekdays.', 'That is wonderful news!'],
        weg: 'Man bedankt sich für die Vorab-Information und organisiert die interne Weitergabe.',
      },
      {
        prompt: 'Welche Aussage schliesst ein Bewerbungsgespräch passend ab?',
        chat: [
          { side: 'left', who: 'Interviewer', text: 'Thank you for your time today. Do you have any final questions for us?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Thank you as well! When can I expect to hear about the next steps?',
        d: ['No, I just want to leave quickly.', 'How many holidays do I get on day one?', 'What does your company actually do?'],
        weg: 'Dank aussprechen und interessiert nach dem weiteren Ablauf fragen wirkt motiviert und höflich.',
      },
    ],
  };

  let enKommUsed = { 1: [], 2: [], 3: [] };
  function pickEnKomm(lvl) {
    const bank = EN_KOMM_BANK[lvl] || EN_KOMM_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !enKommUsed[lvl].includes(i));
    if (!avail.length) { enKommUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    enKommUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'en_komm',
    bereich: 'Englisch',
    name: 'Kommunizieren (Englisch)',
    kurz: 'In englischen Chat-Situationen passend und höflich antworten.',
    info: 'Lies den kurzen Chat-Verlauf und wähle aus vier Möglichkeiten die Antwort, die inhaltlich und vom Ton her am besten passt.',
    anzahl: [4, 8, 12],
    maxPoints: () => 1,
    async run(stage, ctx) {
      return ET.chatTask(stage, pickEnKomm(ctx.level), ctx);
    },
  });

  /* =========================================================================
     3. ENGLISCH: WORTSCHATZ (6 Optionen)
     ========================================================================= */
  const EN_WORT_BANK = {
    1: [
      { q: 'Which word means the same as «quick»?', r: 'fast', d: ['slow', 'heavy', 'quiet', 'cold', 'late'], weg: '«quick» und «fast» bedeuten beide schnell.' },
      { q: 'Which word is the opposite of «expensive»?', r: 'cheap', d: ['rich', 'modern', 'large', 'broken', 'empty'], weg: 'Das Gegenteil von expensive (teuer) ist cheap (günstig).' },
      { q: 'Where do you keep paper documents organized in an office?', r: 'folder', d: ['kitchen', 'window', 'ticket', 'mirror', 'pillow'], weg: 'Ein «folder» ist ein Ordner für Dokumente.' },
      { q: 'Which word means the same as «begin»?', r: 'start', d: ['finish', 'close', 'forget', 'wait', 'cancel'], weg: '«begin» und «start» bedeuten beginnen.' },
      { q: 'A person who buys something in a shop is a ...', r: 'customer', d: ['driver', 'teacher', 'neighbour', 'patient', 'pilot'], weg: '«customer» bedeutet Kundin oder Kunde.' },
    ],
    2: [
      { q: 'Which word means the same as «salary» (monthly payment for work)?', r: 'income', d: ['holiday', 'receipt', 'schedule', 'contract', 'discount'], weg: '«salary» (Lohn) passt am nächsten zu «income» (Einkommen).' },
      { q: 'Which word does NOT mean the same as «reliable»?', r: 'careless', d: ['dependable', 'trustworthy', 'consistent', 'responsible', 'punctual'], weg: '«careless» bedeutet unvorsichtig/nachlässig, also das Gegenteil von reliable.' },
      { q: 'A written list of items to pay for is called an ...', r: 'invoice', d: ['envelope', 'appointment', 'opinion', 'entrance', 'umbrella'], weg: '«invoice» bedeutet Rechnung.' },
      { q: 'Which word means the same as «postpone»?', r: 'delay', d: ['accept', 'complete', 'invent', 'borrow', 'repair'], weg: '«postpone» und «delay» bedeuten verschieben/verzögern.' },
      { q: 'Someone who is learning a profession in a company is an ...', r: 'apprentice', d: ['architect', 'audience', 'author', 'account', 'agency'], weg: '«apprentice» bedeutet Lernende oder Lehrling.' },
    ],
    3: [
      { q: 'Which word does NOT mean the same as «brief»?', r: 'lengthy', d: ['short', 'concise', 'compact', 'quick', 'summarised'], weg: '«lengthy» bedeutet langwierig, also das Gegenteil von brief (kurz).' },
      { q: 'What does «deadline» mean in a project?', r: 'final due date', d: ['lunch break', 'phone line', 'starting point', 'backup copy', 'meeting room'], weg: 'Eine «deadline» ist der verbindliche Abgabetermin (final due date).' },
      { q: 'Which word means the same as «confirm»?', r: 'verify', d: ['refuse', 'ignore', 'hesitate', 'postpone', 'remove'], weg: '«confirm» (bestätigen) und «verify» (prüfen/bestätigen) sind sinnverwandt.' },
      { q: 'What is a «refund»?', r: 'money paid back', d: ['extra fee', 'delivery note', 'job offer', 'bank loan', 'tax form'], weg: '«refund» bedeutet Rückerstattung (money paid back).' },
      { q: 'Which word means the opposite of «mandatory»?', r: 'optional', d: ['urgent', 'strict', 'official', 'regular', 'private'], weg: 'Das Gegenteil von mandatory (verpflichtend) ist optional (freiwillig).' },
    ],
  };

  let enWortUsed = { 1: [], 2: [], 3: [] };
  function pickEnWort(lvl) {
    const bank = EN_WORT_BANK[lvl] || EN_WORT_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !enWortUsed[lvl].includes(i));
    if (!avail.length) { enWortUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    enWortUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'en_wortschatz',
    bereich: 'Englisch',
    name: 'Wortschatz (Englisch)',
    kurz: 'Englische Begriffe, Synonyme und Gegenteile sicher zuordnen.',
    info: 'Lies die englische Frage genau und wähle aus sechs Begriffen die passende Antwort aus. Achte besonders auf «NOT» oder «opposite».',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = pickEnWort(ctx.level);
      const opts = shuffle([q.r, ...q.d]);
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

  ET._testEnglisch = { EN_GRAM_BANK, EN_KOMM_BANK, EN_WORT_BANK };
})();
