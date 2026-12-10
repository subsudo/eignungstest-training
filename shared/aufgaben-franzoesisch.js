/* Aufgabentypen: Französisch (KV · Wirtschaft und Administration)
   - Grammatik (id: 'fr_grammatik')
   - Kommunizieren (id: 'fr_komm')
   - Wortschatz mit eigenen SVG-Bildern (id: 'fr_wortschatz')
   Alle Texte, Dialoge und SVG-Illustrationen sind eigenständig erstellt. */
(function () {
  'use strict';
  const { h, pick, shuffle, esc } = ET;

  /* =========================================================================
     1. FRANZÖSISCH: GRAMMATIK (EIN SATZ MIT EINER LÜCKE PRO AUFGABE)
     Format wie im Test: Gesucht sind vor allem kurze Wörter (Präpositionen, Konjunktionen,
     z.B. «et», «avec»). Das deutsche Wort steht in Klammern, damit die Lösung eindeutig ist.
     Vereinzelt muss eine vorgegebene Form angepasst werden (weiblich: -e anhängen) oder sie
     stimmt schon («korrekt»).
     Schreibweise: s = Satz mit ___, r = Lösung (String, Liste oder null = korrekt),
     de = deutscher Hinweis, pre = vorgegebenes Wort.
     ========================================================================= */
  const FR_GAP_BANK = {
    1: [
      { s: 'J\'aime le thé ___ le café.', de: 'und', r: 'et', weg: '«und» heisst auf Französisch «et».' },
      { s: 'Tu prends le bus ___ le train ?', de: 'oder', r: 'ou', weg: '«oder» heisst «ou» (ohne Akzent). «où» mit Akzent heisst «wo».' },
      { s: 'Il est fatigué, ___ il travaille encore.', de: 'aber', r: 'mais', weg: '«aber» heisst «mais».' },
      { s: 'Je vais au cinéma ___ mon frère.', de: 'mit', r: 'avec', weg: '«mit» heisst «avec».' },
      { s: 'Les clés sont ___ mon sac.', de: 'in', r: 'dans', weg: '«in» (in etwas drin) heisst «dans».' },
      { s: 'Le livre est ___ la table.', de: 'auf', r: 'sur', weg: '«auf» heisst «sur».' },
      { s: 'Le chat dort ___ le lit.', de: 'unter', r: 'sous', weg: '«unter» heisst «sous».' },
      { s: 'Ce cadeau est ___ toi.', de: 'für', r: 'pour', weg: '«für» heisst «pour».' },
      { s: 'Ce soir, nous mangeons ___ nos grands-parents.', de: 'bei', r: 'chez', weg: '«bei jemandem (zu Hause)» heisst «chez».' },
      { s: 'J\'habite ___ Lausanne.', de: 'in', r: 'à', weg: 'Vor Städten steht «à»: à Lausanne.' },
      { s: 'Nous habitons ___ Suisse.', de: 'in', r: 'en', weg: 'Vor weiblichen Ländern steht «en»: en Suisse.' },
      { s: 'Je bois mon café ___ sucre.', de: 'ohne', r: 'sans', weg: '«ohne» heisst «sans».' },
      { s: 'Le bus s\'arrête ___ l\'école.', de: 'vor', r: 'devant', weg: '«vor» (Ort) heisst «devant».' },
      { s: 'C\'est le vélo ___ Marc.', de: 'von', r: 'de', weg: 'Besitz «von» heisst «de»: le vélo de Marc.' },
      { s: 'Le jardin est ___ la maison.', de: 'hinter', r: 'derrière', weg: '«hinter» heisst «derrière».' },
      { s: 'J\'écris la lettre ___ un stylo bleu.', de: 'mit', r: 'avec', weg: '«mit» heisst «avec».' },
      { s: 'Il travaille le lundi ___ le mardi.', de: 'und', r: 'et', weg: '«und» heisst «et».' },
      { s: 'Tu viens ___ nous au parc ?', de: 'mit', r: 'avec', weg: '«mit» heisst «avec».' },
      { s: 'Ma sœur est très ___.', pre: 'petit', r: 'petite', weg: '«ma sœur» ist weiblich, darum hängt man ein -e an: petite.' },
      { s: 'La salle de classe est ___.', pre: 'grand', r: 'grande', weg: '«la salle» ist weiblich: grande.' },
      { s: 'Anna est ___ de son travail.', pre: 'content', r: 'contente', weg: 'Anna ist weiblich: contente.' },
      { s: 'Le magasin est ___ le dimanche.', pre: 'fermé', r: null, weg: '«le magasin» ist männlich, «fermé» stimmt.' },
      { s: 'Mon ami est ___ aujourd\'hui.', pre: 'malade', r: null, weg: '«malade» endet schon auf -e und bleibt gleich. Der Satz ist korrekt.' },
    ],
    2: [
      { s: 'Je reste à la maison ___ je suis malade.', de: 'weil', r: 'parce que', weg: '«weil» heisst «parce que».' },
      { s: 'Il fait froid, ___ je mets un pull.', de: 'also', r: 'donc', weg: '«also / deshalb» heisst «donc».' },
      { s: 'Il pleuvait ___ je suis sorti.', de: 'als', r: ['quand', 'lorsque'], weg: '«als» (zeitlich) heisst «quand» oder «lorsque».' },
      { s: 'Je viendrai ___ j\'ai le temps.', de: 'falls', r: 'si', weg: '«falls / wenn» (Bedingung) heisst «si».' },
      { s: 'J\'ai dormi ___ le film.', de: 'während', r: 'pendant', weg: '«während» heisst «pendant».' },
      { s: 'J\'habite ici ___ trois ans.', de: 'seit', r: 'depuis', weg: '«seit» heisst «depuis».' },
      { s: 'Lave-toi les mains ___ le repas.', de: 'vor', r: 'avant', weg: '«vor» (zeitlich) heisst «avant». «devant» ist nur für Orte.' },
      { s: 'On boit un café ___ la réunion.', de: 'nach', r: 'après', weg: '«nach» (zeitlich) heisst «après».' },
      { s: 'Le bureau est ___ la poste et la banque.', de: 'zwischen', r: 'entre', weg: '«zwischen» heisst «entre».' },
      { s: 'Elle travaille ___ infirmière.', de: 'als', r: 'comme', weg: '«als» (Beruf, Rolle) heisst «comme».' },
      { s: 'Le matin, je vais ___ bureau en tram.', de: 'ins', r: 'au', weg: 'à + le wird zu «au»: au bureau.' },
      { s: 'Nous parlons ___ problèmes du client.', de: 'über die', r: 'des', weg: 'parler de + les wird zu «des».' },
      { s: 'Il revient ___ marché avec des légumes.', de: 'vom', r: 'du', weg: 'de + le wird zu «du»: du marché.' },
      { s: 'Elle donne les documents ___ collègues.', de: 'den', r: 'aux', weg: 'à + les wird zu «aux»: aux collègues.' },
      { s: 'Je téléphone ___ ma cheffe.', de: 'an', r: 'à', weg: 'Man sagt «téléphoner à quelqu\'un».' },
      { s: 'Nous partons ___ vacances demain.', de: 'in die', r: 'en', weg: 'Feste Wendung: partir en vacances.' },
      { s: 'Cet après-midi, je vais ___ le médecin.', de: 'zum', r: 'chez', weg: 'Zu einer Person gehen: «chez» (chez le médecin).' },
      { s: 'Il n\'est pas venu, ___ il était malade.', de: 'denn', r: 'car', weg: '«denn» heisst «car».' },
      { s: 'Je prends un sandwich ___ une salade ?', de: 'oder', r: 'ou', weg: '«oder» heisst «ou».' },
      { s: 'Hier, Léa est ___ à Genève.', pre: 'allé', r: 'allée', weg: 'Mit «être» wird das Partizip an das Subjekt angepasst. Léa ist weiblich: allée.' },
      { s: 'Ma collègue est très ___ ce soir.', pre: 'fatigué', r: 'fatiguée', weg: '«ma collègue» ist weiblich: fatiguée.' },
      { s: 'C\'est une ___ idée.', pre: 'bon', r: 'bonne', weg: '«une idée» ist weiblich: bonne (mit doppeltem n).' },
      { s: 'Paul est ___ ce matin.', pre: 'arrivé', r: null, weg: 'Paul ist männlich, «arrivé» stimmt.' },
    ],
    3: [
      { s: 'Il a réussi l\'examen, ___ il n\'a pas beaucoup étudié.', de: 'dennoch', r: ['pourtant', 'cependant'], weg: '«dennoch / trotzdem» heisst «pourtant» oder «cependant».' },
      { s: 'Nous sommes sortis ___ la pluie.', de: 'trotz', r: 'malgré', weg: '«trotz» heisst «malgré».' },
      { s: '___ il est malade, il reste au lit.', de: 'Da', r: ['puisque', 'comme'], weg: '«da» (Grund) heisst «puisque» oder «comme».' },
      { s: 'Tout le monde est venu ___ Marc.', de: 'ausser', r: 'sauf', weg: '«ausser» heisst «sauf».' },
      { s: 'Elle a trouvé son dossier ___ les autres papiers.', de: 'unter', r: 'parmi', weg: '«unter» im Sinn von «inmitten von» heisst «parmi».' },
      { s: 'C\'est le collègue ___ je t\'ai parlé.', de: 'von dem', r: 'dont', weg: 'Bei «parler de» braucht der Relativsatz «dont».' },
      { s: 'Tu vas à Berne ? Oui, j\'___ vais demain.', de: 'dorthin', r: 'y', weg: '«y» ersetzt einen Ort (à Berne): j\'y vais.' },
      { s: 'Tu as des questions ? Oui, j\'___ ai deux.', de: 'davon', r: 'en', weg: '«en» ersetzt eine Menge (des questions): j\'en ai deux.' },
      { s: 'Ma sœur aime le sport, ___ mon frère préfère lire.', de: 'während', r: ['tandis que', 'alors que'], weg: '«während» (Gegensatz) heisst «tandis que» oder «alors que».' },
      { s: '___ il est arrivé, la réunion avait déjà commencé.', de: 'Als', r: ['lorsque', 'quand'], weg: '«als» (zeitlich) heisst «lorsque» oder «quand».' },
      { s: 'Nous avons fini à temps ___ ton aide.', de: 'dank', r: 'grâce à', weg: '«dank» heisst «grâce à».' },
      { s: 'Je ne sais pas ___ il viendra demain.', de: 'ob', r: 'si', weg: '«ob» heisst «si».' },
      { s: 'Il faut lire le contrat ___ de le signer.', de: 'bevor', r: 'avant', weg: '«bevor» heisst «avant de» + Infinitiv.' },
      { s: 'La lettre ___ tu as écrite est sur le bureau.', de: 'die', r: 'que', weg: 'Objekt im Relativsatz: «que».' },
      { s: 'La personne ___ parle avec le client est ma cheffe.', de: 'die', r: 'qui', weg: 'Subjekt im Relativsatz: «qui».' },
      { s: 'Le train est parti ___ cinq minutes.', de: 'vor', r: 'il y a', weg: '«vor» (Zeit in der Vergangenheit) heisst «il y a».' },
      { s: 'Je travaille dans cette entreprise ___ le mois de mai.', de: 'seit', r: 'depuis', weg: '«seit» heisst «depuis».' },
      { s: 'Elle est restée calme ___ le stress.', de: 'trotz', r: 'malgré', weg: '«trotz» heisst «malgré».' },
      { s: 'Les fenêtres sont ___.', pre: 'ouvert', r: 'ouvertes', weg: '«les fenêtres» ist weiblich und Mehrzahl: ouvertes.' },
      { s: 'La lettre que j\'ai ___ est sur ton bureau.', pre: 'écrit', r: 'écrite', weg: 'Das Objekt (la lettre) steht vor dem Verb, darum wird angepasst: écrite.' },
      { s: 'Cette présentation est très ___.', pre: 'intéressant', r: 'intéressante', weg: '«la présentation» ist weiblich: intéressante.' },
      { s: 'Elles se sont ___ devant la gare.', pre: 'rencontré', r: 'rencontrées', weg: 'Reflexives Verb mit «être», Subjekt weiblich Mehrzahl: rencontrées.' },
      { s: 'Mes collègues sont ___ en retard.', pre: 'arrivés', r: null, weg: '«mes collègues» (männlich oder gemischt) Mehrzahl: arrivés stimmt.' },
    ],
  };

  /* In das Format von ET.grammarSet umwandeln */
  function frGapItem(q) {
    const [before, after] = q.s.split('___');
    return { before, after, prefill: q.pre || '', hint: q.de || null, answer: q.r, exactCase: false, weg: q.weg };
  }

  let frGramUsed = { 1: [], 2: [], 3: [] };
  function pickFrGap(lvl) {
    const bank = FR_GAP_BANK[lvl] || FR_GAP_BANK[2];
    let avail = bank.map((_, i) => i).filter((i) => !frGramUsed[lvl].includes(i));
    if (!avail.length) { frGramUsed[lvl] = []; avail = bank.map((_, i) => i); }
    const idx = pick(avail);
    frGramUsed[lvl].push(idx);
    return bank[idx];
  }

  ET.register({
    id: 'fr_grammatik',
    bereich: 'Französisch',
    name: 'Grammatik (Französisch)',
    kurz: 'Kurze französische Wörter in einen Satz einsetzen.',
    info: 'Du siehst einen französischen Satz mit einer Lücke. Schreibe das passende französische Wort hinein (z.B. «et» für «und»). Das deutsche Wort steht in Klammern. Steht schon ein Wort im Feld, passe es an, falls nötig (z.B. weibliche Form mit -e). Stimmt es schon, klicke auf «korrekt».',
    anzahl: [5, 10, 15],
    maxPoints: () => 1,
    async run(stage, ctx) {
      const q = pickFrGap(ctx.level);
      return ET.grammarSet(stage, [frGapItem(q)], ctx, { accents: ['à', 'â', 'é', 'è', 'ê', 'ç', 'î', 'ô', 'û'], focus: true });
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
      {
        prompt: 'Welche Frage passt zur Antwort?',
        chat: [
          { side: 'right', who: 'Toi', gap: true },
          { side: 'left', who: 'Marc', text: 'J\'ai seize ans.' },
        ],
        r: 'Quel âge as-tu ?',
        d: ['Où habites-tu ?', 'Comment tu t\'appelles ?', 'Quelle heure est-il ?'],
        weg: 'Die Antwort nennt das Alter: «Quel âge as-tu ?».',
      },
      {
        prompt: 'Wähle die passende Antwort im Café.',
        chat: [
          { side: 'left', who: 'Serveur', text: 'Bonjour, qu\'est-ce que vous désirez ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Un café, s\'il vous plaît.',
        d: ['Je m\'appelle Lucie.', 'Il fait chaud aujourd\'hui.', 'Au revoir, à demain !'],
        weg: 'Im Café bestellt man höflich: «Un café, s\'il vous plaît».',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Léo', text: 'Tu as un frère ou une sœur ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Oui, j\'ai une sœur.',
        d: ['Oui, j\'ai faim.', 'Non, je n\'aime pas le sport.', 'Il est huit heures.'],
        weg: 'Gefragt sind Geschwister: «j\'ai une sœur».',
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
      {
        prompt: 'Wähle die passende Antwort im Büro.',
        chat: [
          { side: 'left', who: 'Collègue', text: 'Tu peux venir à la réunion demain à neuf heures ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Oui, pas de problème, je serai là.',
        d: ['Hier, j\'étais malade.', 'Non, la réunion était super.', 'Je suis né à neuf heures.'],
        weg: 'Man sagt zu: «Oui, pas de problème, je serai là».',
      },
      {
        prompt: 'Wähle die passende Antwort im Laden.',
        chat: [
          { side: 'left', who: 'Client', text: 'Est-ce que le magasin est ouvert le samedi ?' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Oui, de neuf heures à seize heures.',
        d: ['Non, je n\'ai pas de voiture.', 'Oui, c\'est trop cher.', 'Le samedi, il pleut souvent.'],
        weg: 'Gefragt sind die Öffnungszeiten am Samstag.',
      },
      {
        prompt: 'Welche Frage passt zur Antwort?',
        chat: [
          { side: 'right', who: 'Toi', gap: true },
          { side: 'left', who: 'Amie', text: 'Bonne idée ! On se retrouve à dix-neuf heures ?' },
        ],
        r: 'Tu veux aller au cinéma ce soir ?',
        d: ['Tu es allée où hier ?', 'Tu habites ici depuis quand ?', 'Tu as aimé le film ?'],
        weg: '«Bonne idée !» antwortet auf einen Vorschlag.',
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
      {
        prompt: 'Wie reagierst du auf den Wunsch einer Kundin?',
        chat: [
          { side: 'left', who: 'Cliente', text: 'Je voudrais annuler ma commande, s\'il vous plaît.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Bien sûr. Pouvez-vous me donner votre numéro de commande ?',
        d: ['Ce n\'est pas possible, au revoir.', 'Merci pour votre commande !', 'Vous devez commander plus.'],
        weg: 'Höflich zusagen und nach der Bestellnummer fragen.',
      },
      {
        prompt: 'Wähle die professionellste Antwort.',
        chat: [
          { side: 'left', who: 'Chef', text: 'Le client a appelé, il est mécontent du retard.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Je le rappelle tout de suite pour m\'excuser et lui donner une nouvelle date.',
        d: ['Ce n\'est pas ma faute.', 'Il peut attendre encore un peu.', 'Super, merci pour l\'information !'],
        weg: 'Sofort zurückrufen, sich entschuldigen und einen neuen Termin nennen.',
      },
      {
        prompt: 'Wähle die passende Antwort.',
        chat: [
          { side: 'left', who: 'Collègue', text: 'Je n\'arrive pas à ouvrir le fichier que tu m\'as envoyé.' },
          { side: 'right', who: 'Toi', gap: true },
        ],
        r: 'Désolé, je te le renvoie dans un autre format.',
        d: ['C\'est normal, il est fermé.', 'Ouvre-le demain alors.', 'Je n\'ai rien envoyé, je crois.'],
        weg: 'Sich entschuldigen und die Datei in einem anderen Format schicken.',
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

  ET._testFranz = { FR_GAP_BANK, frGapItem, FR_KOMM_BANK, FR_WORT_BANK };
})();
