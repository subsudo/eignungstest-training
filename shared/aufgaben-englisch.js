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
      { before: 'I ', prefill: 'has', after: ' two sisters and one brother.', answer: 'have', exactCase: false, weg: 'Mit «I» steht «have» (nicht «has»).' },
      { before: 'She ', prefill: '', after: ' a nurse at the hospital now.', answer: 'is', exactCase: false, weg: 'Present Simple von «be» mit «she»: is.' },
      { before: 'We have lunch ', prefill: '', after: ' twelve o\'clock.', answer: 'at', exactCase: false, weg: 'Vor Uhrzeiten steht «at».' },
      { before: 'My birthday is ', prefill: '', after: ' May.', answer: 'in', exactCase: false, weg: 'Vor Monaten steht «in».' },
      { before: 'Can you help ', prefill: 'he', after: ' with his homework?', answer: 'him', exactCase: false, weg: 'Nach einem Verb steht das Objektpronomen: him.' },
      { before: 'This is ', prefill: 'a', after: ' apple.', answer: 'an', exactCase: false, weg: 'Vor einem Vokal-Laut steht «an»: an apple.' },
      { before: 'They ', prefill: 'is', after: ' at the station.', answer: 'are', exactCase: false, weg: 'Mit «they» steht «are».' },
      { before: 'I ', prefill: 'don\'t', after: ' like coffee.', answer: null, exactCase: false, weg: '«I don\'t like» ist korrekt.' },
      { before: 'The children ', prefill: 'plays', after: ' football after school.', answer: 'play', exactCase: false, weg: '«children» ist Mehrzahl: play (ohne s).' },
      { before: 'He ', prefill: 'don\'t', after: ' work on Sundays.', answer: ['doesn\'t', 'does not', 'doesnt'], exactCase: false, weg: 'Mit «he» heisst die Verneinung «doesn\'t».' },
      { before: 'Yesterday we ', prefill: 'go', after: ' to the lake.', answer: 'went', exactCase: false, weg: 'Mit «yesterday» steht das Past Simple: went.' },
      { before: 'Where ', prefill: 'is', after: ' my keys?', answer: 'are', exactCase: false, weg: '«my keys» ist Mehrzahl: Where are ...?' },
      { before: 'She is the ', prefill: 'good', after: ' student in the class.', answer: 'best', exactCase: false, weg: 'Superlativ von good: the best.' },
      { before: 'We ', prefill: 'are', after: ' happy to see you.', answer: null, exactCase: false, weg: '«We are» ist korrekt.' },
      { before: 'How ', prefill: 'many', after: ' sugar do you want?', answer: 'much', exactCase: false, weg: '«sugar» kann man nicht zählen: how much.' },
      { before: 'There are many ', prefill: 'childs', after: ' in the park.', answer: 'children', exactCase: false, weg: 'Die Mehrzahl von child ist children.' },
      { before: 'I go to school ', prefill: '', after: ' bus.', answer: 'by', exactCase: false, weg: 'Verkehrsmittel: by bus, by train.' },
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
      { before: 'She has lived in Bern ', prefill: 'for', after: ' 2019.', answer: 'since', exactCase: false, weg: 'Für einen Zeitpunkt (2019) steht «since».' },
      { before: 'I ', prefill: 'see', after: ' that film last week.', answer: 'saw', exactCase: false, weg: '«last week» verlangt das Past Simple: saw.' },
      { before: 'Have you ever ', prefill: 'eat', after: ' sushi?', answer: 'eaten', exactCase: false, weg: 'Present Perfect: have + Partizip II (eaten).' },
      { before: 'He is afraid ', prefill: '', after: ' dogs.', answer: 'of', exactCase: false, weg: 'Feste Verbindung: afraid of.' },
      { before: 'We are waiting ', prefill: '', after: ' the bus.', answer: 'for', exactCase: false, weg: 'Feste Verbindung: wait for.' },
      { before: 'The meeting was ', prefill: 'cancel', after: ' because of the storm.', answer: ['cancelled', 'canceled'], exactCase: false, weg: 'Passiv: was + Partizip II (cancelled).' },
      { before: 'This is the ', prefill: 'bad', after: ' day of my week.', answer: 'worst', exactCase: false, weg: 'Superlativ von bad: the worst.' },
      { before: 'I enjoy ', prefill: 'to work', after: ' with people.', answer: 'working', exactCase: false, weg: 'Nach «enjoy» steht das Gerundium (-ing): working.' },
      { before: 'He ', prefill: 'has', after: ' been to London twice.', answer: null, exactCase: false, weg: 'Present Perfect «has been» ist korrekt.' },
      { before: 'She works ', prefill: 'hard', after: ' every day.', answer: null, exactCase: false, weg: '«hard» ist auch als Adverb «hard» (nicht «hardly»). Der Satz stimmt.' },
      { before: 'They have ', prefill: 'went', after: ' home already.', answer: 'gone', exactCase: false, weg: 'Present Perfect: have + gone (Partizip II von go).' },
      { before: 'It is the ', prefill: 'more', after: ' expensive phone in the shop.', answer: 'most', exactCase: false, weg: 'Superlativ bei langen Adjektiven: the most expensive.' },
      { before: 'Who is responsible ', prefill: '', after: ' the schedule?', answer: 'for', exactCase: false, weg: 'Feste Verbindung: responsible for.' },
      { before: 'We arrived ', prefill: '', after: ' the airport at six.', answer: 'at', exactCase: false, weg: 'arrive at (Gebäude, Ort) oder arrive in (Stadt, Land). Hier: at the airport.' },
      { before: 'My sister and ', prefill: 'me', after: ' went to the concert.', answer: 'I', exactCase: false, weg: 'Als Subjekt steht «I»: My sister and I went ...' },
      { before: 'Everybody ', prefill: 'know', after: ' the answer.', answer: 'knows', exactCase: false, weg: '«everybody» steht mit Singular: knows.' },
      { before: 'He drives more ', prefill: 'careful', after: ' than his brother.', answer: 'carefully', exactCase: false, weg: 'Wie fährt er? Adverb: carefully.' },
      { before: 'I would like ', prefill: 'to book', after: ' a table for two.', answer: null, exactCase: false, weg: 'Nach «would like» steht «to» + Infinitiv. Korrekt.' },
      { before: 'The documents ', prefill: 'was', after: ' sent yesterday.', answer: 'were', exactCase: false, weg: '«documents» ist Mehrzahl: were.' },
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
      { before: 'I am not used to ', prefill: 'get', after: ' up so early.', answer: 'getting', exactCase: false, weg: 'Nach «be used to» folgt das Gerundium: getting.' },
      { before: 'We need ', prefill: 'less', after: ' volunteers than last year.', answer: 'fewer', exactCase: false, weg: 'Bei zählbaren Nomen (volunteers) steht «fewer».' },
      { before: 'If she had asked me, I ', prefill: 'will', after: ' have helped her.', answer: 'would', exactCase: false, weg: 'Conditional III: would have + Partizip II.' },
      { before: 'He insisted ', prefill: '', after: ' paying for dinner.', answer: 'on', exactCase: false, weg: 'Feste Verbindung: insist on.' },
      { before: 'She apologised ', prefill: '', after: ' the delay.', answer: 'for', exactCase: false, weg: 'Feste Verbindung: apologise for.' },
      { before: 'This is the hotel ', prefill: 'who', after: ' we stayed in last year.', answer: ['which', 'that'], exactCase: false, weg: 'Für Sachen steht «which» oder «that», nicht «who».' },
      { before: 'By the time we arrived, the film ', prefill: 'has', after: ' already started.', answer: 'had', exactCase: false, weg: 'Vorvergangenheit (Past Perfect): had started.' },
      { before: 'I wish I ', prefill: 'have', after: ' more free time.', answer: 'had', exactCase: false, weg: 'Nach «I wish» steht für die Gegenwart das Past Simple: had.' },
      { before: 'Each of the students ', prefill: 'have', after: ' a laptop.', answer: 'has', exactCase: false, weg: '«each» steht mit Singular: has.' },
      { before: 'He denied ', prefill: 'to take', after: ' the money.', answer: 'taking', exactCase: false, weg: 'Nach «deny» steht das Gerundium: taking.' },
      { before: 'The project, ', prefill: 'that', after: ' started in May, is almost finished.', answer: 'which', exactCase: false, weg: 'Im Relativsatz mit Kommas steht «which», nie «that».' },
      { before: 'The team ', prefill: 'is', after: ' working on the new system.', answer: null, exactCase: false, weg: '«The team is working» ist korrekt.' },
      { before: 'It was ', prefill: 'such', after: ' a long meeting that everyone was tired.', answer: null, exactCase: false, weg: '«such a» + Adjektiv + Nomen ist korrekt.' },
      { before: 'He speaks English very ', prefill: 'good', after: '.', answer: 'well', exactCase: false, weg: 'Adverb von good ist well.' },
      { before: 'She is used to ', prefill: 'working', after: ' night shifts.', answer: null, exactCase: false, weg: '«be used to» + -ing ist korrekt.' },
      { before: 'The information ', prefill: 'are', after: ' on the website.', answer: 'is', exactCase: false, weg: '«information» ist im Englischen unzählbar und steht im Singular: is.' },
      { before: 'I have never ', prefill: 'saw', after: ' such a big ship.', answer: 'seen', exactCase: false, weg: 'Present Perfect: have + seen.' },
      { before: 'He is one of the ', prefill: 'most', after: ' reliable employees.', answer: null, exactCase: false, weg: '«one of the most reliable» ist korrekt.' },
      { before: 'They succeeded ', prefill: '', after: ' finishing the project on time.', answer: 'in', exactCase: false, weg: 'Feste Verbindung: succeed in + -ing.' },
      { before: 'Let me know as soon as you ', prefill: 'will arrive', after: '.', answer: 'arrive', exactCase: false, weg: 'Nach «as soon as» steht für die Zukunft das Present Simple: arrive.' },
      { before: 'The more you practise, the ', prefill: 'good', after: ' you get.', answer: 'better', exactCase: false, weg: '«the more ..., the better»: Komparativ better.' },
      { before: 'She was too tired ', prefill: 'for', after: ' finish the report.', answer: 'to', exactCase: false, weg: '«too» + Adjektiv + «to» + Infinitiv.' },
      { before: 'He would rather ', prefill: 'to stay', after: ' at home tonight.', answer: 'stay', exactCase: false, weg: 'Nach «would rather» steht der Infinitiv ohne «to»: stay.' },
      { before: 'I prefer tea ', prefill: '', after: ' coffee.', answer: ['to', 'over'], exactCase: false, weg: 'prefer A to B: I prefer tea to coffee.' },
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
      {
        prompt: 'Wähle die passende Antwort am Telefon.',
        chat: [
          { side: 'left', who: 'Caller', text: 'Hello, can I speak to Mrs Brown, please?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'One moment, please. I will put you through.',
        d: ['Yes, she is very tall.', 'I am fine, thanks.', 'Brown is a nice colour.'],
        weg: 'Am Telefon verbindet man höflich weiter: «I will put you through».',
      },
      {
        prompt: 'Wähle die passende Antwort im Laden.',
        chat: [
          { side: 'left', who: 'Shop assistant', text: 'Hi there! Can I help you?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Yes, I\'m looking for a black jacket.',
        d: ['No, I can\'t swim.', 'It\'s half past three.', 'I\'m from Switzerland, and you?'],
        weg: 'Im Laden nennt man, was man sucht.',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Friend', text: 'What time is it?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'It\'s ten past four.',
        d: ['It\'s Monday today.', 'I have two cats.', 'Yes, it\'s very cold.'],
        weg: 'Nach der Uhrzeit gefragt, nennt man die Uhrzeit.',
      },
      {
        prompt: 'Welche Frage passt zur Antwort?',
        chat: [
          { side: 'right', who: 'You', gap: true },
          { side: 'left', who: 'Classmate', text: 'I\'m sixteen.' },
        ],
        r: 'How old are you?',
        d: ['Where are you from?', 'What\'s your name?', 'How are you?'],
        weg: 'Die Antwort nennt das Alter: «How old are you?».',
      },
      {
        prompt: 'Wähle die höfliche Antwort.',
        chat: [
          { side: 'left', who: 'Host', text: 'Would you like something to drink?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Yes, a glass of water, please.',
        d: ['No, I don\'t like dogs.', 'I drink at home yesterday.', 'It costs five francs.'],
        weg: 'Ein Angebot nimmt man höflich mit «Yes, ..., please» an.',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Visitor', text: 'Excuse me, where is the toilet, please?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'It\'s at the end of the hallway, on the left.',
        d: ['It\'s at three o\'clock.', 'Yes, I\'m sure.', 'I don\'t have time.'],
        weg: 'Nach dem Weg gefragt, beschreibt man den Ort.',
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
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Teacher', text: 'Why were you late this morning?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'I\'m sorry, my train was delayed.',
        d: ['Because I\'m never late.', 'Yes, I was.', 'I\'m going to be late tomorrow.'],
        weg: 'Man entschuldigt sich und nennt den Grund.',
      },
      {
        prompt: 'Wähle die passende Antwort im Büro.',
        chat: [
          { side: 'left', who: 'Colleague', text: 'Have you finished the report yet?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Not yet, but I\'ll send it to you this afternoon.',
        d: ['Yes, I\'ll finish it last week.', 'The report is very blue.', 'No, I\'ve never been there.'],
        weg: 'Ehrlich antworten und einen Zeitpunkt nennen.',
      },
      {
        prompt: 'Wähle die passende Reaktion im Laden.',
        chat: [
          { side: 'left', who: 'Customer', text: 'Excuse me, do you have this shirt in a bigger size?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Let me check in the stockroom for you.',
        d: ['This shirt is too small for me.', 'Yes, it was on sale yesterday.', 'No, we don\'t sell shoes.'],
        weg: 'Hilfsbereit nachsehen, ob es die grössere Grösse gibt.',
      },
      {
        prompt: 'Welche Frage passt zur Antwort?',
        chat: [
          { side: 'right', who: 'You', gap: true },
          { side: 'left', who: 'Friend', text: 'Sure! Let\'s meet at the station at six.' },
        ],
        r: 'Shall we go to the cinema tonight?',
        d: ['Did you like the film?', 'Where were you yesterday?', 'How long have you lived here?'],
        weg: 'Die Antwort ist eine Zusage mit Treffpunkt. Davor steht ein Vorschlag.',
      },
      {
        prompt: 'Wähle die passende Reaktion.',
        chat: [
          { side: 'left', who: 'Patient', text: 'I feel dizzy and I have a headache.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Please sit down. I\'ll get the nurse right away.',
        d: ['That\'s great, have fun!', 'You should go jogging now.', 'I have a headache too, sorry.'],
        weg: 'Bei Beschwerden: die Person absichern und sofort Hilfe holen.',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Manager', text: 'Can you work an extra shift on Saturday?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'I\'m afraid I can\'t, but I could work on Sunday.',
        d: ['Saturday comes after Friday.', 'I worked there last year.', 'Yes, I can\'t.'],
        weg: 'Höflich absagen («I\'m afraid ...») und eine Alternative anbieten.',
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
      {
        prompt: 'Wie reagierst du auf eine Beschwerde?',
        chat: [
          { side: 'left', who: 'Client', text: 'We are not satisfied with the quality of the last delivery.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'We apologise for the inconvenience. Could you send us photos of the damaged items?',
        d: ['That is not our problem.', 'We are glad you liked it.', 'Please order somewhere else next time.'],
        weg: 'Entschuldigen und nach Informationen fragen, um das Problem zu lösen.',
      },
      {
        prompt: 'Wähle die hilfsbereiteste Antwort.',
        chat: [
          { side: 'left', who: 'Colleague', text: 'I don\'t understand the new software at all.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Would it help if I showed you the main functions after lunch?',
        d: ['That\'s because you never listen.', 'The software is new.', 'I don\'t understand it either, so forget it.'],
        weg: 'Konkrete Hilfe anbieten ist kollegial und lösungsorientiert.',
      },
      {
        prompt: 'Welche Antwort passt im Bewerbungsgespräch?',
        chat: [
          { side: 'left', who: 'Interviewer', text: 'What would you say is your biggest weakness?' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Sometimes I\'m too self-critical, but I\'m learning to accept feedback calmly.',
        d: ['I don\'t have any weaknesses at all.', 'My weakness is that I hate working.', 'Can we skip this question?'],
        weg: 'Ehrlich eine Schwäche nennen und zeigen, dass man daran arbeitet.',
      },
      {
        prompt: 'Wie reagierst du an der Rezeption?',
        chat: [
          { side: 'left', who: 'Guest', text: 'My room is too noisy. I can\'t sleep.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'I\'m sorry to hear that. Let me see if we can move you to a quieter room.',
        d: ['All our rooms are noisy.', 'Have you tried going to bed earlier?', 'Thank you, enjoy your stay!'],
        weg: 'Verständnis zeigen und eine Lösung anbieten.',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Team leader', text: 'The deadline has been moved forward by two days.' },
          { side: 'right', who: 'You', gap: true },
        ],
        r: 'Understood. I\'ll adjust my plan and let you know if I need support.',
        d: ['That\'s not fair, I won\'t do it.', 'Great, then we have more time.', 'Which deadline did you mean last month?'],
        weg: '«moved forward» heisst: früher. Man passt den Plan an. «more time» ist darum falsch.',
      },
      {
        prompt: 'Welche Bitte passt zur Antwort?',
        chat: [
          { side: 'right', who: 'You', gap: true },
          { side: 'left', who: 'Colleague', text: 'No problem, I\'ll cover for you on Thursday.' },
        ],
        r: 'Could you take over my shift on Thursday? I have a doctor\'s appointment.',
        d: ['Did you enjoy your shift on Thursday?', 'Why are you always late on Thursdays?', 'I can cover for you on Thursday.'],
        weg: 'Die Antwort sagt zu, eine Schicht zu übernehmen. Davor steht eine Bitte.',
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
      { q: 'Which word is the opposite of «early»?', r: 'late', d: ['soon', 'fast', 'first', 'young', 'near'], weg: 'Das Gegenteil von early (früh) ist late (spät).' },
      { q: 'You use a ... to open a door.', r: 'key', d: ['spoon', 'towel', 'pencil', 'plate', 'shoe'], weg: 'Mit einem «key» (Schlüssel) öffnet man eine Türe.' },
      { q: 'Which word means the same as «big»?', r: 'large', d: ['tiny', 'short', 'thin', 'weak', 'light'], weg: '«big» und «large» bedeuten beide gross.' },
      { q: 'The day after Monday is ...', r: 'Tuesday', d: ['Sunday', 'Thursday', 'Saturday', 'Friday', 'Wednesday'], weg: 'Nach Monday (Montag) kommt Tuesday (Dienstag).' },
      { q: 'Which word is the opposite of «open»?', r: 'closed', d: ['empty', 'free', 'broken', 'full', 'clean'], weg: 'Das Gegenteil von open (offen) ist closed (geschlossen).' },
      { q: 'A doctor works in a ...', r: 'hospital', d: ['bakery', 'garage', 'library', 'stadium', 'airport'], weg: 'Ärztinnen und Ärzte arbeiten im «hospital» (Spital).' },
      { q: 'Which word means the same as «happy»?', r: 'glad', d: ['angry', 'tired', 'hungry', 'bored', 'sad'], weg: '«happy» und «glad» bedeuten froh.' },
      { q: 'You write with a ...', r: 'pen', d: ['plate', 'cup', 'chair', 'bag', 'fork'], weg: 'Mit einem «pen» (Stift) schreibt man.' },
      { q: 'Which word does NOT belong to the group «fruit»?', r: 'carrot', d: ['apple', 'banana', 'pear', 'cherry', 'plum'], weg: '«carrot» (Rüebli) ist ein Gemüse, keine Frucht.' },
    ],
    2: [
      { q: 'Which word means the same as «salary» (monthly payment for work)?', r: 'income', d: ['holiday', 'receipt', 'schedule', 'contract', 'discount'], weg: '«salary» (Lohn) passt am nächsten zu «income» (Einkommen).' },
      { q: 'Which word does NOT mean the same as «reliable»?', r: 'careless', d: ['dependable', 'trustworthy', 'consistent', 'responsible', 'punctual'], weg: '«careless» bedeutet unvorsichtig/nachlässig, also das Gegenteil von reliable.' },
      { q: 'A written list of items to pay for is called an ...', r: 'invoice', d: ['envelope', 'appointment', 'opinion', 'entrance', 'umbrella'], weg: '«invoice» bedeutet Rechnung.' },
      { q: 'Which word means the same as «postpone»?', r: 'delay', d: ['accept', 'complete', 'invent', 'borrow', 'repair'], weg: '«postpone» und «delay» bedeuten verschieben/verzögern.' },
      { q: 'Someone who is learning a profession in a company is an ...', r: 'apprentice', d: ['architect', 'audience', 'author', 'account', 'agency'], weg: '«apprentice» bedeutet Lernende oder Lehrling.' },
      { q: 'Which word does NOT mean the same as «help»?', r: 'harm', d: ['support', 'assistance', 'aid', 'backing', 'guidance'], weg: '«harm» bedeutet Schaden, das Gegenteil von Hilfe.' },
      { q: 'A meeting with a doctor at a fixed time is an ...', r: 'appointment', d: ['apartment', 'achievement', 'advertisement', 'agreement', 'announcement'], weg: '«appointment» bedeutet Termin.' },
      { q: 'Which word means the same as «purchase»?', r: 'buy', d: ['sell', 'borrow', 'lend', 'return', 'rent'], weg: '«purchase» bedeutet kaufen (buy).' },
      { q: 'Which word is the opposite of «increase»?', r: 'decrease', d: ['raise', 'grow', 'extend', 'expand', 'improve'], weg: 'Das Gegenteil von increase (steigen) ist decrease (sinken).' },
      { q: 'The person who leads a team at work is the ...', r: 'supervisor', d: ['customer', 'visitor', 'supplier', 'candidate', 'passenger'], weg: '«supervisor» bedeutet Vorgesetzte oder Vorgesetzter.' },
      { q: 'Which word means the same as «permit»?', r: 'allow', d: ['forbid', 'refuse', 'prevent', 'deny', 'cancel'], weg: '«permit» und «allow» bedeuten erlauben.' },
      { q: 'Which word does NOT mean the same as «mistake»?', r: 'success', d: ['error', 'fault', 'slip', 'blunder', 'inaccuracy'], weg: '«success» bedeutet Erfolg, die anderen Wörter bedeuten Fehler.' },
      { q: 'You need a ... to travel to many other countries.', r: 'passport', d: ['receipt', 'envelope', 'calendar', 'brochure', 'umbrella'], weg: 'Für Reisen ins Ausland braucht man oft einen «passport» (Pass).' },
      { q: 'Which word means the same as «assist»?', r: 'help', d: ['ignore', 'refuse', 'hinder', 'delay', 'order'], weg: '«assist» bedeutet helfen.' },
    ],
    3: [
      { q: 'Which word does NOT mean the same as «brief»?', r: 'lengthy', d: ['short', 'concise', 'compact', 'quick', 'summarised'], weg: '«lengthy» bedeutet langwierig, also das Gegenteil von brief (kurz).' },
      { q: 'What does «deadline» mean in a project?', r: 'final due date', d: ['lunch break', 'phone line', 'starting point', 'backup copy', 'meeting room'], weg: 'Eine «deadline» ist der verbindliche Abgabetermin (final due date).' },
      { q: 'Which word means the same as «confirm»?', r: 'verify', d: ['refuse', 'ignore', 'hesitate', 'postpone', 'remove'], weg: '«confirm» (bestätigen) und «verify» (prüfen/bestätigen) sind sinnverwandt.' },
      { q: 'What is a «refund»?', r: 'money paid back', d: ['extra fee', 'delivery note', 'job offer', 'bank loan', 'tax form'], weg: '«refund» bedeutet Rückerstattung (money paid back).' },
      { q: 'Which word means the opposite of «mandatory»?', r: 'optional', d: ['urgent', 'strict', 'official', 'regular', 'private'], weg: 'Das Gegenteil von mandatory (verpflichtend) ist optional (freiwillig).' },
      { q: 'Which word means the same as «essential»?', r: 'crucial', d: ['optional', 'minor', 'useless', 'casual', 'temporary'], weg: '«essential» und «crucial» bedeuten unbedingt nötig, entscheidend.' },
      { q: 'Which word does NOT mean the same as «improve»?', r: 'deteriorate', d: ['enhance', 'upgrade', 'refine', 'advance', 'boost'], weg: '«deteriorate» bedeutet sich verschlechtern.' },
      { q: 'What is a «shift» in a hospital?', r: 'a period of work', d: ['a type of bed', 'a kind of medicine', 'a hospital room', 'a written report', 'a short break'], weg: 'Eine «shift» ist eine Schicht, also eine Arbeitszeit.' },
      { q: 'Which word is the opposite of «temporary»?', r: 'permanent', d: ['brief', 'short-term', 'provisional', 'passing', 'interim'], weg: 'Das Gegenteil von temporary (vorübergehend) ist permanent (dauerhaft).' },
      { q: 'Which word means the same as «obtain»?', r: 'acquire', d: ['lose', 'offer', 'reject', 'waste', 'return'], weg: '«obtain» und «acquire» bedeuten erhalten, erwerben.' },
      { q: 'Which word does NOT mean the same as «complaint»?', r: 'compliment', d: ['objection', 'criticism', 'protest', 'grievance', 'reproach'], weg: '«compliment» ist ein Lob. Die anderen Wörter bedeuten Beschwerde oder Kritik.' },
      { q: 'A paper that proves you paid for something is a ...', r: 'receipt', d: ['recipe', 'reception', 'request', 'reminder', 'résumé'], weg: '«receipt» bedeutet Quittung. «recipe» ist ein Kochrezept.' },
      { q: 'Which word means the same as «approximately»?', r: 'roughly', d: ['exactly', 'precisely', 'strictly', 'finally', 'barely'], weg: '«approximately» und «roughly» bedeuten ungefähr.' },
      { q: 'Which word is the opposite of «accept» (an offer)?', r: 'decline', d: ['agree', 'approve', 'receive', 'welcome', 'consent'], weg: 'Ein Angebot nicht annehmen: decline (ablehnen).' },
      { q: 'What does it mean to «reschedule» a meeting?', r: 'to set a new date', d: ['to cancel it forever', 'to lead it', 'to record it', 'to prepare it', 'to attend it'], weg: '«reschedule» heisst, einen neuen Termin festlegen.' },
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
