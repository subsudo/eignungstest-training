/* Aufgabentypen: Französisch (KV · Wirtschaft und Administration)
   - Grammatik (id: 'fr_grammatik')
   - Kommunizieren (id: 'fr_komm')
   - Wortschatz mit eigenen SVG-Bildern (id: 'fr_wortschatz')
   Alle Texte, Dialoge und SVG-Illustrationen sind eigenständig erstellt. */
(function () {
  'use strict';
  const { h, pick, shuffle, esc } = ET;

  /* =========================================================================
     1. FRANZÖSISCH: GRAMMATIK
     ========================================================================= */
  const FR_GRAM_BANK = {
    1: [
      { before: 'Je bois un verre ', prefill: 'du', after: ' lait chaque matin.', answer: 'de', exactCase: false, weg: 'Nach Mengenangaben (un verre) steht immer «de» ohne Artikel.' },
      { before: 'Nous ', prefill: 'avons', after: ' une réunion à dix heures.', answer: null, exactCase: false, weg: '«Nous avons» (wir haben) ist korrekt.' },
      { before: 'C\'est une ', prefill: 'grand', after: ' entreprise à Genève.', answer: 'grande', exactCase: false, weg: '«entreprise» ist weiblich, also braucht das Adjektiv ein -e: grande.' },
      { before: 'Il ', prefill: 'habitent', after: ' près de la gare.', answer: 'habite', exactCase: false, weg: '3. Person Singular (il): habite.' },
      { before: 'Tu ', prefill: '', after: ' très bien français.', answer: 'parles', exactCase: false, weg: '2. Person Singular von parler: tu parles.' },
      { before: 'J\'ai ', prefill: 'mangé', after: ' une pomme à midi.', answer: null, exactCase: false, weg: 'Passé composé mit avoir: j\'ai mangé stimmt.' },
      { before: 'Elle va ', prefill: 'au', after: ' banque après le travail.', answer: ['à la', 'a la'], exactCase: false, weg: '«la banque» ist weiblich: à la banque.' },
      { before: 'Les clients ', prefill: 'est', after: ' très satisfaits.', answer: 'sont', exactCase: false, weg: 'Plural (les clients): sont.' },
      { before: 'Nous ', prefill: 'allons', after: ' au bureau en train.', answer: null, exactCase: false, weg: '«Nous allons» ist korrekt.' },
      { before: 'Il a beaucoup ', prefill: 'des', after: ' travail cette semaine.', answer: 'de', exactCase: false, weg: 'Nach «beaucoup» steht immer «de» (nie «des»).' },
    ],
    2: [
      { before: 'Hier, Marie est ', prefill: 'allé', after: ' chez le médecin.', answer: 'allée', exactCase: false, weg: 'Im Passé composé mit «être» wird das Partizip an das weibliche Subjekt (Marie) angeglichen: allée.' },
      { before: 'Nous ', prefill: 'avons', after: ' partis tôt ce matin.', answer: 'sommes', exactCase: false, weg: '«partir» bildet das Passé composé mit «être»: Nous sommes partis.' },
      { before: 'Mes collègues s\'', prefill: 'appelle', after: ' Léa et Marc.', answer: 'appellent', exactCase: false, weg: '3. Person Plural (ils/elles): s\'appellent.' },
      { before: 'Hier soir, je me ', prefill: 'ai', after: ' couché à vingt-deux heures.', answer: 'suis', exactCase: false, weg: 'Reflexive Verben (se coucher) bilden das Passé composé immer mit «être»: je me suis couché.' },
      { before: 'Elle a ', prefill: 'envoyé', after: ' le message ce matin.', answer: null, exactCase: false, weg: 'Mit «avoir» und nachgestelltem Objekt bleibt «envoyé» unverändert.' },
      { before: 'Quelle est ta saison ', prefill: 'préféré', after: ' ?', answer: 'préférée', exactCase: false, weg: '«la saison» ist weiblich: préférée.' },
      { before: 'Il n\'a pas ', prefill: 'un', after: ' ordinateur portable.', answer: 'd\'', exactCase: false, weg: 'Nach der Verneinung «ne ... pas» wird «un» zu «de» bzw. vor Vokal zu «d\'».' },
      { before: 'Nous avons ', prefill: 'travaillé', after: ' ensemble sur ce projet.', answer: null, exactCase: false, weg: '«Nous avons travaillé» ist korrekt.' },
      { before: 'Ils ', prefill: 'faisons', after: ' une pause café.', answer: 'font', exactCase: false, weg: '3. Person Plural von faire: ils font.' },
      { before: 'Vous ', prefill: 'êtes', after: ' arrivés à l\'heure.', answer: null, exactCase: false, weg: '«Vous êtes arrivés» stimmt.' },
    ],
    3: [
      { before: 'La lettre que j\'ai ', prefill: 'écrit', after: ' est sur ton bureau.', answer: 'écrite', exactCase: false, weg: 'Vorangestelltes direktes Objekt (la lettre, weiblich): Partizip wird angeglichen -> écrite.' },
      { before: 'Je cherche une personne ', prefill: 'que', after: ' parle bien allemand.', answer: 'qui', exactCase: false, weg: 'Als Subjekt im Relativsatz verwendet man immer «qui».' },
      { before: 'Si j\'', prefill: 'ai', after: ' le temps, je viendrais avec vous.', answer: 'avais', exactCase: false, weg: 'Si + Imparfait (avais) passt zum Conditionnel (viendrais).' },
      { before: 'Il faut que tu ', prefill: 'fais', after: ' attention aux chiffres.', answer: 'fasses', exactCase: false, weg: 'Nach «il faut que» steht der Subjonctif: fasses.' },
      { before: 'Nous nous sommes ', prefill: 'rencontrés', after: ' devant la gare.', answer: null, exactCase: false, weg: 'Passé composé von se rencontrer im Plural: rencontrés ist korrekt.' },
      { before: 'Ce dossier est plus important ', prefill: 'de', after: ' l\'autre.', answer: 'que', exactCase: false, weg: 'Vergleich mit «plus ... que»: que.' },
      { before: 'Elles sont ', prefill: 'revenu', after: ' de vacances lundi.', answer: 'revenues', exactCase: false, weg: 'Mit «être» an «elles» (weiblich Plural) angleichen: revenues.' },
      { before: 'Je lui ', prefill: 'ai', after: ' téléphoné hier après-midi.', answer: null, exactCase: false, weg: '«téléphoner à quelqu\'un» -> lui, mit avoir: ai ist korrekt.' },
      { before: 'Il s\'intéresse ', prefill: 'de', after: ' l\'économie suisse.', answer: 'à', exactCase: false, weg: 'Feste Verbindung: s\'intéresser à.' },
      { before: 'Avant de ', prefill: 'partir', after: ', vérifie la porte.', answer: null, exactCase: false, weg: 'Nach «avant de» steht der Infinitiv: partir ist korrekt.' },
    ],
  };

  /* Satz mit d' durch klare 1-Wort-Lücke ersetzen, damit keine Apostroph-Tippfehler entstehen */
  FR_GRAM_BANK[2][6] = {
    before: 'Il n\'a pas ', prefill: 'des', after: ' questions pour le moment.',
    answer: 'de', exactCase: false,
    weg: 'Nach der Verneinung «ne ... pas» steht «de» statt «des».',
  };

  ET.register({
    id: 'fr_grammatik',
    bereich: 'Französisch',
    name: 'Grammatik (Französisch)',
    kurz: 'Französische Lücken ergänzen, Fehler berichtigen oder «korrekt» wählen.',
    info: 'Schreibe das fehlende oder verbesserte französische Wort in das Feld (mit Akzenten wie é oder à). Stimmt der Satz bereits, klicke auf «korrekt».',
    anzahl: [2, 3, 5],
    maxPoints: (lvl) => (lvl === 1 ? 4 : 5),
    async run(stage, ctx) {
      const bank = FR_GRAM_BANK[ctx.level] || FR_GRAM_BANK[2];
      const n = ctx.level === 1 ? 4 : 5;
      const errPool = shuffle(bank.filter((x) => x.answer !== null));
      const okPool = shuffle(bank.filter((x) => x.answer === null));
      const items = shuffle([...errPool.slice(0, n - 1), okPool[0]]);
      return ET.grammarSet(stage, items, ctx);
    },
  });

  /* =========================================================================
     2. FRANZÖSISCH: KOMMUNIZIEREN (CHAT-DIALOG)
     ========================================================================= */
  const FR_KOMM_BANK = {
    1: [
      {
        prompt: 'Wähle die passende Antwort im Dialog.',
        chat: [
          { side: 'left', who: 'Julie', text: 'Salut ! Comment ça va aujourd\'hui ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Très bien, merci ! Et toi ?',
        d: ['J\'habite à Berne.', 'Il est dix heures.', 'Non, c\'est un stylo.'],
        weg: 'Auf «Comment ça va ?» antwortet man höflich mit «Très bien, merci ! Et toi ?».',
      },
      {
        prompt: 'Welche Frage passt zur Antwort?',
        chat: [
          { side: 'right', who: 'Toi', gap: true },
          { side: 'left', who: 'Paul', text: 'La réunion commence à quatorze heures.' },
        ],
        r: 'À quelle heure commence la réunion ?',
        d: ['Où est la gare ?', 'Quel âge as-tu ?', 'Combien coûte ce livre ?'],
        weg: 'Die Antwort nennt die Uhrzeit (14 Uhr), also passt «À quelle heure commence la réunion ?».',
      },
      {
        prompt: 'Wähle die höfliche Reaktion.',
        chat: [
          { side: 'left', who: 'Collègue', text: 'Merci beaucoup pour ton aide !' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'De rien, avec plaisir !',
        d: ['Bonne nuit !', 'Je ne sais pas où tu vas.', 'C\'est trop cher.'],
        weg: 'Auf «Merci beaucoup» antwortet man mit «De rien, avec plaisir !».',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Réception', text: 'Bonjour, vous avez rendez-vous avec qui ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Bonjour, j\'ai rendez-vous avec Madame Blanc.',
        d: ['Oui, il fait beau dehors.', 'J\'aime le chocolat noir.', 'Au revoir, à l\'année prochaine.'],
        weg: 'Man nennt höflich die Person, mit der man verabredet ist.',
      },
    ],
    2: [
      {
        prompt: 'Wähle die passende Reaktion im Chat.',
        chat: [
          { side: 'left', who: 'Claire', text: 'Je suis malade aujourd\'hui, je reste à la maison.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Oh non, bon rétablissement ! Repose-toi bien.',
        d: ['Bon appétit !', 'Félicitations pour ton voyage !', 'À tout de suite au bureau !'],
        weg: 'Auf eine Krankmeldung wünscht man gute Besserung («Bon rétablissement !»).',
      },
      {
        prompt: 'Wähle die passende Antwort im Büro.',
        chat: [
          { side: 'left', who: 'Luc', text: 'Est-ce que tu peux m\'envoyer le dossier par e-mail ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Oui, bien sûr, je te l\'envoie tout de suite.',
        d: ['Non, le train est déjà parti.', 'J\'ai deux frères et une sœur.', 'Le soleil brille beaucoup.'],
        weg: '«Oui, bien sûr, je te l\'envoie tout de suite» bestätigt den Versand sofort.',
      },
      {
        prompt: 'Wie reagierst du auf eine Einladung zum Mittagessen?',
        chat: [
          { side: 'left', who: 'Nina', text: 'On va manger ensemble à midi ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Volontiers ! On se retrouve devant l\'entrée ?',
        d: ['Hier, j\'ai lu un roman.', 'Le bureau ferme à minuit.', 'Je suis né en mai.'],
        weg: '«Volontiers !» bedeutet «Gerne!» und schlägt einen Treffpunkt vor.',
      },
      {
        prompt: 'Welche Nachfrage passt?',
        chat: [
          { side: 'left', who: 'Client', text: 'Je ne trouve pas votre adresse sur le site.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Pas de problème, je vous la note ici : Rue du Lac 12.',
        d: ['Vous devez chercher mieux.', 'Je n\'ai pas de site.', 'Bonne chance alors !'],
        weg: 'Hilfsbereit sofort die Adresse nennen passt im Kundenkontakt.',
      },
    ],
    3: [
      {
        prompt: 'Wähle die professionellste Antwort.',
        chat: [
          { side: 'left', who: 'Chef', text: 'Pourriez-vous préparer le résumé avant seize heures ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Certainement, je m\'en occupe tout de suite et vous l\'envoie vers quinze heures trente.',
        d: ['Je n\'ai pas envie aujourd\'hui.', 'Pourquoi moi ?', 'J\'ai déjà fini demain.'],
        weg: 'Verlässlich zusagen und eine klare Zeitangabe nennen ist höflich und professionell.',
      },
      {
        prompt: 'Wie verschiebst du einen Termin höflich?',
        chat: [
          { side: 'left', who: 'Partenaire', text: 'Est-ce que jeudi matin à neuf heures vous convient ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Je suis malheureusement déjà pris à neuf heures. Serait-il possible à onze heures ?',
        d: ['Non, jamais le jeudi.', 'Jeudi est un jour de la semaine.', 'Oui, mais je ne viendrai pas.'],
        weg: 'Höflich absagen («malheureusement déjà pris») und direkt eine Alternative anbieten.',
      },
      {
        prompt: 'Wie reagierst du auf eine Reklamation?',
        chat: [
          { side: 'left', who: 'Cliente', text: 'Il manque deux articles dans ma commande.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Je suis vraiment désolé pour cette erreur. Je vérifie votre commande et nous vous envoyons les articles manquants.',
        d: ['C\'est impossible chez nous.', 'Vous avez peut-être mal compté.', 'Merci pour votre commande, au revoir !'],
        weg: 'Sich entschuldigen, prüfen und sofort Nachlieferung zusagen ist die richtige Reaktion.',
      },
      {
        prompt: 'Welche Aussage beendet eine formelle Nachricht passend?',
        chat: [
          { side: 'left', who: 'Contexte', text: 'Du hast eine Bewerbungs-E-Mail auf Französisch geschrieben und suchst die passende Schlussformel.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Dans l\'attente de votre réponse, je vous prie d\'agréer mes salutations distinguées.',
        d: ['Salut, à plus tard !', 'Bisous et bonne journée !', 'Réponds vite s\'il te plaît.'],
        weg: 'Im formellen Geschäftsfranzösisch verwendet man eine höfliche Grussformel mit «vous».',
      },
    ],
  };

  let frKommUsed = { 1: [], 2: [], 3: [] };
  function pickFrKomm(lvl) {
    const bank = FR_KOMM_BANK[lvl] || FR_KOMM_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !frKommUsed[lvl].includes(i));
    if (!avail.length) { frKommUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    frKommUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'fr_komm',
    bereich: 'Französisch',
    name: 'Kommunizieren (Französisch)',
    kurz: 'In französischen Dialogen die passende Antwort finden.',
    info: 'Lies den kurzen Chat-Verlauf auf Französisch und wähle die Antwort, die inhaltlich und im Ton am besten passt.',
    anzahl: [4, 8, 12],
    maxPoints: () => 1,
    async run(stage, ctx) {
      return ET.chatTask(stage, pickFrKomm(ctx.level), ctx);
    },
  });

  /* =========================================================================
     3. FRANZÖSISCH: WORTSCHATZ (EIGENE SVG-SZENEN + 6 SÄTZE)
     ========================================================================= */
  const FR_SVG = {
    brief: `<svg viewBox="0 0 220 160" aria-label="Illustration"><rect x="26" y="34" width="168" height="102" rx="8" fill="#fff" stroke="#0f172a" stroke-width="3"/><polyline points="28,38 110,96 192,38" fill="none" stroke="#0f172a" stroke-width="3"/><rect x="150" y="48" width="26" height="22" rx="2" fill="#2553d6" opacity=".2" stroke="#2553d6" stroke-width="2"/></svg>`,
    uhr: `<svg viewBox="0 0 220 160" aria-label="Illustration"><circle cx="110" cy="80" r="56" fill="#fff" stroke="#0f172a" stroke-width="3"/><line x1="110" y1="80" x2="110" y2="42" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/><line x1="110" y1="80" x2="144" y2="80" stroke="#2553d6" stroke-width="3" stroke-linecap="round"/><circle cx="110" cy="80" r="4.5" fill="#0f172a"/></svg>`,
    kalender: `<svg viewBox="0 0 220 160" aria-label="Illustration"><rect x="40" y="28" width="140" height="110" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3"/><rect x="40" y="28" width="140" height="32" rx="10" fill="#2553d6"/><line x1="76" y1="18" x2="76" y2="38" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="144" y1="18" x2="144" y2="38" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><text x="110" y="114" text-anchor="middle" font-size="40" font-weight="800" fill="#0f172a">15</text></svg>`,
    zug: `<svg viewBox="0 0 220 160" aria-label="Illustration"><rect x="34" y="42" width="152" height="72" rx="12" fill="#fff" stroke="#0f172a" stroke-width="3"/><rect x="50" y="56" width="34" height="24" rx="4" fill="#2553d6" opacity=".2" stroke="#2553d6" stroke-width="2"/><rect x="94" y="56" width="34" height="24" rx="4" fill="#2553d6" opacity=".2" stroke="#2553d6" stroke-width="2"/><rect x="138" y="56" width="34" height="24" rx="4" fill="#2553d6" opacity=".2" stroke="#2553d6" stroke-width="2"/><circle cx="68" cy="118" r="10" fill="#0f172a"/><circle cx="152" cy="118" r="10" fill="#0f172a"/><line x1="18" y1="132" x2="202" y2="132" stroke="#64748b" stroke-width="3"/></svg>`,
    buch: `<svg viewBox="0 0 220 160" aria-label="Illustration"><path d="M110 38 C86 28 50 30 34 38 L34 126 C52 118 86 118 110 128 C134 118 168 118 186 126 L186 38 C170 30 134 28 110 38 Z" fill="#fff" stroke="#0f172a" stroke-width="3"/><line x1="110" y1="38" x2="110" y2="128" stroke="#0f172a" stroke-width="2.5"/><line x1="50" y1="62" x2="94" y2="62" stroke="#64748b" stroke-width="2.5"/><line x1="50" y1="78" x2="94" y2="78" stroke="#64748b" stroke-width="2.5"/><line x1="126" y1="62" x2="170" y2="62" stroke="#64748b" stroke-width="2.5"/><line x1="126" y1="78" x2="170" y2="78" stroke="#64748b" stroke-width="2.5"/></svg>`,
    kaffee: `<svg viewBox="0 0 220 160" aria-label="Illustration"><path d="M56 58 H144 V104 C144 122 128 134 100 134 C72 134 56 122 56 104 Z" fill="#fff" stroke="#0f172a" stroke-width="3"/><path d="M144 68 H160 C172 68 172 102 160 102 H144" fill="none" stroke="#0f172a" stroke-width="3"/><path d="M84 44 C84 32 94 32 94 22 M112 44 C112 32 122 32 122 22" fill="none" stroke="#2553d6" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    telefon: `<svg viewBox="0 0 220 160" aria-label="Illustration"><rect x="74" y="18" width="72" height="124" rx="12" fill="#fff" stroke="#0f172a" stroke-width="3"/><rect x="84" y="34" width="52" height="82" rx="4" fill="#2553d6" opacity=".14" stroke="#2553d6" stroke-width="1.8"/><circle cx="110" cy="129" r="4.5" fill="#0f172a"/></svg>`,
    paket: `<svg viewBox="0 0 220 160" aria-label="Illustration"><polygon points="110,22 178,54 110,86 42,54" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/><polygon points="42,54 110,86 110,138 42,106" fill="#fff" stroke="#0f172a" stroke-width="3"/><polygon points="178,54 110,86 110,138 178,106" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/><line x1="76" y1="38" x2="144" y2="70" stroke="#2553d6" stroke-width="4"/></svg>`,
    schluessel: `<svg viewBox="0 0 220 160" aria-label="Illustration"><circle cx="72" cy="80" r="28" fill="#fff" stroke="#0f172a" stroke-width="3.5"/><circle cx="72" cy="80" r="10" fill="none" stroke="#2553d6" stroke-width="2.5"/><line x1="100" y1="80" x2="180" y2="80" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="150" y1="80" x2="150" y2="100" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="170" y1="80" x2="170" y2="96" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/></svg>`,
  };

  const FR_WORT_BANK = {
    1: [
      { svg: 'brief', r: 'On envoie une lettre par la poste.', d: ['On prépare une soupe dans la cuisine.', 'On achète des chaussures au magasin.', 'On écoute de la musique au concert.', 'On répare une voiture au garage.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt einen Briefumschlag («une lettre» für die Post).' },
      { svg: 'uhr', r: 'Il est trois heures sur l\'horloge.', d: ['Il pleut très fort dehors.', 'Le magasin est fermé le dimanche.', 'L\'enfant dessine un arbre.', 'Le livre est sur la table.', 'Aucune réponse n\'est correcte'], weg: 'Die Uhr («l\'horloge») zeigt genau 3 Uhr («trois heures»).' },
      { svg: 'kaffee', r: 'Une tasse de boisson chaude est prête.', d: ['Un avion décolle à l\'aéroport.', 'Deux personnes jouent au tennis.', 'Le chien dort devant la porte.', 'La neige couvre la montagne.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt eine dampfende Tasse («une tasse de boisson chaude»).' },
    ],
    2: [
      { svg: 'kalender', r: 'On note un rendez-vous dans le calendrier.', d: ['On range des vêtements dans l\'armoire.', 'On coupe du pain avec un couteau.', 'On achète des fruits au marché.', 'On traverse la rue au feu vert.', 'Aucune réponse n\'est correcte'], weg: 'Ein Kalender («le calendrier») dient zum Notieren von Terminen («un rendez-vous»).' },
      { svg: 'zug', r: 'Le train circule sur les rails.', d: ['Le bateau navigue sur le lac.', 'Le vélo roule dans la forêt.', 'L\'avion vole au-dessus des nuages.', 'Le camion transporte du bois.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt einen Zug («le train») auf Schienen («les rails»).' },
      { svg: 'buch', r: 'Un livre ouvert permet de lire un texte.', d: ['Une lampe éclaire le salon.', 'Une fenêtre donne sur le jardin.', 'Un stylo écrit sur le tableau.', 'Une chaise se trouve dans le couloir.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt ein aufgeschlagenes Buch («un livre ouvert»).' },
    ],
    3: [
      { svg: 'paket', r: 'Le colis est prêt pour la livraison.', d: ['La facture a été annulée hier.', 'Le client signe un nouveau contrat.', 'L\'employé imprime une présentation.', 'La salle de réunion est complète.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt ein verschnürtes Paket («le colis») für die Lieferung («la livraison»).' },
      { svg: 'telefon', r: 'On utilise un téléphone portable pour communiquer.', d: ['On calcule le budget sur un cahier.', 'On classe les archives dans une armoire.', 'On commande un repas au restaurant.', 'On réserve une chambre à la gare.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt ein Mobiltelefon («un téléphone portable»).' },
      { svg: 'schluessel', r: 'La clé sert à ouvrir ou fermer une porte.', d: ['Le timbre coûte deux francs.', 'Le dossier contient trois rapports.', 'L\'écran affiche un graphique.', 'Le bureau ouvre à neuf heures.', 'Aucune réponse n\'est correcte'], weg: 'Das Bild zeigt einen Schlüssel («la clé») zum Öffnen oder Schliessen einer Türe.' },
    ],
  };

  let frWortUsed = { 1: [], 2: [], 3: [] };
  function pickFrWort(lvl) {
    const bank = FR_WORT_BANK[lvl] || FR_WORT_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !frWortUsed[lvl].includes(i));
    if (!avail.length) { frWortUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    frWortUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'fr_wortschatz',
    bereich: 'Französisch',
    name: 'Wortschatz (Französisch)',
    kurz: 'Den passenden französischen Satz zu einer Abbildung erkennen.',
    info: 'Schau dir die Abbildung links an und wähle rechts den französischen Satz, der das Bild am besten beschreibt.',
    anzahl: [3, 6, 9],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = pickFrWort(ctx.level);
      const noneOpt = 'Aucune réponse n\'est correcte';
      const raw = [q.r, ...q.d];
      const opts = [...shuffle(raw.filter((x) => x !== noneOpt)), noneOpt];
      const right = h('div', {}, h('p', { style: 'font-weight:500;margin-bottom:12px' }, 'Welcher Satz beschreibt das Bild am besten?'));
      const ui = h('div', { class: 'ui' },
        h('div', { class: 'media-split' },
          h('div', { class: 'media-frame', html: FR_SVG[q.svg] }),
          right));
      stage.append(ui);
      const idx = await ET.choose(right, opts, ctx, 'choices one-col');
      const ok = opts[idx] === q.r;
      return {
        points: ok ? 1 : 0, max: 1,
        loesung: `<p style="margin:0">Richtig: <strong>${esc(q.r)}</strong>${ok ? '' : ` · deine Wahl: ${esc(opts[idx])}`}</p>`,
        weg: q.weg,
      };
    },
  });

  ET._testFranz = { FR_GRAM_BANK, FR_KOMM_BANK, FR_WORT_BANK };
})();
