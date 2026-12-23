import type { LandingPageData } from './types';

export const theaterSurtitlesData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'community-theater-auditorium-surtitles',
    seoTitle: 'Community Theater & Auditorium Surtitles (Honest Guide) | Zip Solutions',
    title: 'Community Theater & Auditorium Surtitles',
    description:
      'Know which caption tool fits each night on stage: free automated Zip Captions works well for unscripted talkbacks, Q&As, and lectures. Scripted plays and musicals need manual live-cued surtitles.',
    keywords:
      'community theater surtitles, auditorium live captions free, theater captioning software, live-cued surtitles plays musicals, post-show talkback captions',
    heroPrimaryCta: { text: 'Launch Free App (Talkbacks)', url: 'https://zipcaptions.app', external: true },
    heroSecondaryCta: { text: 'Request Surtitle Quote', url: '/live-event-quotes' },
    heroNote:
      'Honest venue rule: use automated captions for unscripted talks. Use manual script cueing for plays, musicals, and operas.',
    factsTitle: 'Theater & Auditorium Quick Facts',
    facts: [
      { label: 'Unscripted Events', value: '$0 free Zip Captions for Q&As, director talkbacks, panels, and lobby announcements.' },
      { label: 'Scripted Shows', value: 'Pre-loaded manual live-cued surtitles via QLab/cue software or our managed service.' },
      { label: 'Side Screens & Phones', value: 'Display high-contrast dark mode above/beside the stage, or share a Broadcast Room Code.' },
      { label: 'Managed Support', value: 'Montreal/Quebec on-site surtitling and remote events quoted via /live-event-quotes.' },
    ],
    comparisonTable: {
      caption: 'Automated Captions vs Manual Live-Cued Surtitles vs Human CART',
      columns: ['Zip Captions (Automated)', 'Manual Live-Cued Surtitles', 'Certified Human CART'],
      rows: [
        {
          feature: 'Cost',
          values: [
            { status: 'yes', text: '$0 free forever self-serve' },
            { status: 'partial', text: 'Free if run by a volunteer in QLab/PowerPoint; custom quote if managed' },
            { status: 'no', text: 'Typically $120–$200+ USD/hr plus scheduling' },
          ],
        },
        {
          feature: 'Unscripted Q&As & Talkbacks',
          values: [
            { status: 'yes', text: 'Strong fit with a handheld or lapel mic feed' },
            { status: 'no', text: 'Cannot type spontaneous answers fast enough' },
            { status: 'yes', text: '98–99%+ verbatim accuracy for unscripted dialogue' },
          ],
        },
        {
          feature: 'Scripted Plays & Comedic Timing',
          values: [
            { status: 'no', text: '1–3 second ASR lag ruins punchlines and misses stage whispers' },
            { status: 'yes', text: 'Operator cues exact lines in sync with actors' },
            { status: 'partial', text: 'Accurate, though slight lag behind rapid scripted delivery' },
          ],
        },
        {
          feature: 'Musicals & Opera (Singing Over Music)',
          values: [
            { status: 'no', text: 'ASR fails badly on sung lyrics over orchestra/band' },
            { status: 'yes', text: 'Shows exact lyrics on cue with zero audio errors' },
            { status: 'partial', text: 'Prepped scripts help, but manual cueing is cleaner and cheaper' },
          ],
        },
        {
          feature: 'Pre-Show Prep Required',
          values: [
            { status: 'yes', text: 'Minutes (just plug in your soundboard Aux feed)' },
            { status: 'no', text: 'Hours to format script slides and attend dress rehearsal' },
            { status: 'no', text: 'Days/weeks to book and send script/glossary' },
          ],
        },
        {
          feature: 'Side Projector & Dark Mode',
          values: [
            { status: 'yes', text: 'Pure black background, high-contrast amber/white text, custom size' },
            { status: 'yes', text: 'Controlled via projector/QLab/HDMI output' },
            { status: 'partial', text: 'Depends on provider display feed' },
          ],
        },
      ],
      note: 'Dark-room theater tip: on a side TV or projector, always select a black background with dimmed white or pale amber text so you do not spill light across the stage.',
    },
    featuresTitle: 'Two Practical Ways Venues Add Stage Access',
    featuresSubtitle:
      'Match the tool to the performance instead of forcing speech-to-text where it breaks.',
    features: [
      {
        title: 'Free Automated Captions for Talkbacks & Lectures',
        description:
          'When the director walks out with a handheld mic for a post-show Q&A, guest lecture, or community town hall, open Zip Captions on a booth laptop fed from your mixer Aux send.',
      },
      {
        title: 'Dark-Stage Friendly Display Controls',
        description:
          'Switch to pure black background with large readable text and Lexend font on a side monitor or LED strip above the proscenium so captions stay clear without blinding the audience.',
      },
      {
        title: 'Optional Audience Phone Viewing',
        description:
          'Share a Broadcast Room Code on a pre-show slide so audience members who prefer personal seating can read along silently on low brightness. If you want lobby QR posters, generate your own QR code from your Static Session URL.',
      },
      {
        title: 'Managed Manual Surtitling for Scripted Shows',
        description:
          'For plays, musicals, and bilingual productions near Montreal, Quebec, or across Canada, our team pre-loads your script, attends rehearsal cues, and manually advances surtitles live on stage screens or Broadcast links.',
      },
      {
        title: 'Local Transcripts for Grants & Archives',
        description:
          'Export unscripted talkback transcripts as .TXT or .SRT straight from local browser memory for accessibility reporting or video clips.',
      },
      {
        title: 'Zero Per-Seat Venue Fees',
        description:
          'Whether your community auditorium seats 60 or 600, Zip Captions charges nothing per seat or viewer.',
      },
    ],
    workflowTitle: 'Plan Your Accessible Performance Night',
    workflowSubtitle: 'Three quick decisions before tech week.',
    workflowSteps: [
      {
        title: 'Separate Scripted vs Unscripted Segments',
        description:
          'Assign manual cueing (your stage manager on QLab/slides, or our managed team) to the scripted play or musical, and reserve Zip Captions for pre-show announcements and post-show talkbacks.',
      },
      {
        title: 'Pull a Clean Soundboard Feed',
        description:
          'For talkback captions, feed only the stage/roving handheld mics from your mixing console into a USB audio interface in the tech booth. Mute room ambient mics and house music.',
      },
      {
        title: 'Test Sightlines & Brightness',
        description:
          'Check your side projector or monitor from the back row during rehearsal with house lights down. Dim screen brightness so dark scenes stay dark.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Please do not ruin opening night by using automated speech-to-text where it reliably fails:',
      points: [
        {
          scenario: 'Scripted plays, rapid banter, or comedic timing',
          detail:
            'Automatic captions lag 1–3 seconds behind stage delivery and drop whispered or projected lines. Use pre-loaded manual surtitles cued by a human operator (or book /live-event-quotes).',
        },
        {
          scenario: 'Musicals, opera, and live orchestra cues',
          detail:
            'Speech recognition breaks badly on sung vocals layered over instruments. Format the lyrics ahead of time and advance slides manually.',
        },
        {
          scenario: 'Auditoriums with dead Wi-Fi and no cell signal',
          detail:
            'Both Zip Captions ASR and phone-based Broadcast Room viewing require internet/network connectivity. Thick concrete or historic theaters often block cellular signals.',
        },
        {
          scenario: 'Expecting built-in lobby QR code generation',
          detail:
            'Zip Captions provides a Static Session ID and direct URL with an optional free login. You must generate your own QR code image if printing lobby posters or playbills.',
        },
      ],
    },
    testimonialIds: ['hadley', 'doris', 'videoeng'],
    testimonialsHeading: 'From Community Spaces & Production Teams',
    testimonialsSubheading: 'Feedback from public forums, sanctuary screens, and live video engineers.',
    relatedTitle: 'Theater, Event & Comparison Guides',
    relatedLinks: [
      {
        title: 'Custom Live Event & Surtitle Quotes',
        description: 'Request a proposal for scripted theatre surtitles, bilingual Quebec shows, or multi-room events.',
        url: '/live-event-quotes',
      },
      {
        title: 'Zip Captions vs Human CART',
        description: 'Honest comparison of automated ASR vs certified stenographers for high-stakes nights.',
        url: '/zip-captions-vs-cart-captioning',
      },
      {
        title: 'Live Events & Conference Guide',
        description: 'Self-serve $0 room codes vs managed production starting at $1,000 CAD Day 1.',
        url: '/zip-captions-for-events',
      },
      {
        title: 'Live Events Printable PDF Kit',
        description: 'Free door posters, pre-show slide templates, and crew checklists.',
        url: '/use-cases/live-events',
      },
    ],
    faqs: [
      {
        question: 'Should we run automatic Zip Captions during a scripted community theater play?',
        answer:
          'No. Automated speech-to-text lags behind comedic timing, misses whispered lines, and scrambles overlapping actors or singing. Run pre-loaded manual surtitles for the scripted show (using QLab, slides, or our managed surtitling service), and turn on free Zip Captions only for unscripted pre-show talks and post-show Q&As.',
      },
      {
        question: 'How do we prevent the caption screen from lighting up a dark auditorium?',
        answer:
          'Select dark mode (pure black background) inside Zip Captions, adjust text color to dimmed white or soft amber, and lower the projector or TV brightness during dress rehearsal.',
      },
      {
        question: 'Can audience members read captions on their phones during a talkback?',
        answer:
          'Yes, if your auditorium has working Wi-Fi or cell signal. Share your Broadcast Room Code (or a QR code you generate from your static room URL) on a pre-show slide, and ask viewers to lower phone screen brightness so they do not distract neighbors.',
      },
      {
        question: 'Do you provide bilingual EN/FR theater surtitles in Montreal and Quebec?',
        answer:
          'Yes. Zip Solutions is based near Montreal, Quebec and provides pre-loaded, manually cued English and Canadian French surtitles on-site across Quebec and Canada, plus remote consulting worldwide. Request details at /live-event-quotes.',
      },
    ],
    ctaTitle: 'Plan Honest, Reliable Access for Your Next Show',
    ctaDescription:
      'Use free Zip Captions for unscripted talkbacks and Q&As, or request a quote for manually cued scripted surtitles.',
  },

  fr: {
    slug: 'community-theater-auditorium-surtitles',
    seoTitle: 'Surtitrage théâtre communautaire et auditorium (guide honnête) | Solutions Zip',
    title: 'Surtitrage pour théâtre communautaire et auditorium',
    description:
      'Choisissez le bon outil selon le moment de la soirée : Zip Captions gratuit convient aux discussions après-spectacle, conférences et périodes de questions. Les pièces écrites et comédies musicales exigent des surtitres manuels synchronisés.',
    keywords:
      'surtitrage théâtre communautaire, sous-titrage auditorium gratuit, surtitres théâtre Québec Montréal, surtitrage manuel pièces comédies musicales, accessibilité théâtre sourds',
    heroPrimaryCta: { text: 'Lancer l’appli gratuite (Q&R)', url: 'https://zipcaptions.app', external: true },
    heroSecondaryCta: { text: 'Devis surtitrage théâtre', url: '/fr/live-event-quotes' },
    heroNote:
      'Règle honnête de scène : sous-titrage automatique pour l’improvisé, surtitrage manuel au script pour les pièces et opéras.',
    factsTitle: 'L’essentiel pour les salles et troupes',
    facts: [
      { label: 'Improvisé / Q&R', value: '0 $ gratuit avec Zip Captions pour causeries, tables rondes et annonces.' },
      { label: 'Pièces écrites', value: 'Surtitres manuels préchargés (QLab / logiciel de régie) ou notre service géré.' },
      { label: 'Écrans et téléphones', value: 'Mode sombre contrasté en bord de scène ou code de salle Broadcast.' },
      { label: 'Service géré', value: 'Surtitrage sur place à Montréal/Québec et à distance via /fr/live-event-quotes.' },
    ],
    comparisonTable: {
      caption: 'Sous-titres automatiques vs surtitres manuels au script vs sténotypie CART',
      columns: ['Zip Captions (automatique)', 'Surtitres manuels au script', 'Sténotypie humaine CART'],
      rows: [
        {
          feature: 'Coût',
          values: [
            { status: 'yes', text: '0 $ gratuit à vie en libre-service' },
            { status: 'partial', text: 'Gratuit avec un bénévole (QLab/diapos) ; sur devis si géré' },
            { status: 'no', text: 'Généralement 120–200 $+ US/h sur réservation' },
          ],
        },
        {
          feature: 'Causeries et questions spontanées',
          values: [
            { status: 'yes', text: 'Très adapté avec micro-main ou cravate branché à la console' },
            { status: 'no', text: 'Impossible de taper des réponses improvisées assez vite' },
            { status: 'yes', text: '98–99 %+ mot à mot sur dialogue spontané' },
          ],
        },
        {
          feature: 'Pièces écrites et rythme comique',
          values: [
            { status: 'no', text: 'Décalage ASR de 1 à 3 s qui casse les chutes et rate les apartés' },
            { status: 'yes', text: 'Le régisseur déclenche la réplique exacte avec les acteurs' },
            { status: 'partial', text: 'Exact, mais léger retard sur un jeu très rapide' },
          ],
        },
        {
          feature: 'Comédies musicales et opéras',
          values: [
            { status: 'no', text: 'Échec sur le chant superposé à l’orchestre' },
            { status: 'yes', text: 'Paroles exactes déclenchées au bon temps' },
            { status: 'partial', text: 'Le texte préparé aide, mais la régie manuelle reste plus propre' },
          ],
        },
        {
          feature: 'Préparation préalable',
          values: [
            { status: 'yes', text: 'Quelques minutes (brancher la sortie Aux de console)' },
            { status: 'no', text: 'Plusieurs heures de mise en page et filage général' },
            { status: 'no', text: 'Jours ou semaines de réservation et envoi du texte' },
          ],
        },
        {
          feature: 'Projecteur latéral et mode sombre',
          values: [
            { status: 'yes', text: 'Fond noir pur, texte blanc ou ambre réglable' },
            { status: 'yes', text: 'Sortie HDMI/QLab totalement maîtrisée' },
            { status: 'partial', text: 'Dépend de l’affichage fourni par l’agence' },
          ],
        },
      ],
      note: 'Conseil salle sombre : sur un téléviseur ou projecteur latéral, utilisez toujours un fond noir et baissez la luminosité pour éviter toute fuite de lumière sur la scène.',
    },
    featuresTitle: 'Deux approches complémentaires pour votre scène',
    featuresSubtitle:
      'Utilisez chaque outil là où il excelle plutôt que de forcer la reconnaissance vocale à contre-emploi.',
    features: [
      {
        title: 'Gratuit pour causeries et discussions',
        description:
          'Lorsqu’un metteur en scène ou un invité répond aux questions du public au micro, lancez Zip Captions sur un portable relié à votre départ Aux de console.',
      },
      {
        title: 'Affichage adapté aux salles obscures',
        description:
          'Activez le mode sombre fond noir, une grande taille et la police Lexend sur un écran latéral ou un bandeau au-dessus du cadre de scène.',
      },
      {
        title: 'Lecture optionnelle sur téléphone',
        description:
          'Partagez un code de salle Broadcast avant le début afin que les spectateurs puissent lire à faible luminosité sur leur appareil. Pour une affiche QR dans le hall, générez votre propre code QR vers l’URL fixe.',
      },
      {
        title: 'Surtitrage manuel géré pour pièces écrites',
        description:
          'Pour les pièces, comédies musicales et spectacles bilingues à Montréal, au Québec et au Canada, notre équipe prépare le script, suit les répétitions et envoie les surtitres à la main.',
      },
      {
        title: 'Exports locaux pour bilans et subventions',
        description:
          'Exportez les transcriptions de causeries en .TXT ou .SRT localement pour vos dossiers d’accessibilité ou extraits vidéo.',
      },
      {
        title: 'Zéro frais par siège',
        description:
          'Que votre auditorium compte 60 ou 600 places, Zip Captions ne facture rien par spectateur.',
      },
    ],
    workflowTitle: 'Préparer une représentation accessible',
    workflowSubtitle: 'Trois décisions simples avant la semaine de technique.',
    workflowSteps: [
      {
        title: 'Séparer le texte écrit de l’improvisé',
        description:
          'Réservez l’envoi manuel (bénévole sur QLab/diapos ou notre équipe) à la pièce, et utilisez Zip Captions pour les annonces et la période de questions.',
      },
      {
        title: 'Prélever une sortie audio propre',
        description:
          'Pour les Q&R, envoyez uniquement les micros scène et baladeurs depuis la table de mixage vers une interface USB en régie.',
      },
      {
        title: 'Tester la visibilité et la luminosité',
        description:
          'Vérifiez le projecteur latéral depuis le dernier rang en répétition dans le noir et réduisez la luminosité pour préserver l’ambiance.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Ne risquez pas une soirée de première avec du sous-titrage automatique là où il échoue :',
      points: [
        {
          scenario: 'Pièces écrites, répliques rapides ou rythme comique',
          detail:
            'La reconnaissance automatique accuse 1 à 3 secondes de retard et rate les chuchotements. Utilisez des surtitres manuels déclenchés par un humain (ou /fr/live-event-quotes).',
        },
        {
          scenario: 'Comédies musicales, opéra et chant sur orchestre',
          detail:
            'La reconnaissance vocale se brouille sur la voix chantée avec instruments. Préparez les paroles à l’avance et avancez manuellement.',
        },
        {
          scenario: 'Auditoriums sans Wi-Fi ni réseau cellulaire',
          detail:
            'La reconnaissance vocale et la lecture mobile exigent une connexion réseau fonctionnelle. Les salles en béton épais bloquent souvent le signal.',
        },
        {
          scenario: 'Attente de génération QR intégrée pour le hall',
          detail:
            'Zip Captions fournit un identifiant fixe (Static Session ID) et une URL directe avec compte gratuit optionnel. Créez votre propre code QR pour vos affiches et programmes.',
        },
      ],
    },
    testimonialIds: ['hadley', 'doris', 'videoeng'],
    testimonialsHeading: 'Retours d’espaces publics et équipes techniques',
    testimonialsSubheading: 'Expériences concrètes en forums citoyens, salles et régies vidéo.',
    relatedTitle: 'Guides théâtre, événements et comparatifs',
    relatedLinks: [
      {
        title: 'Devis événements et surtitrage théâtre',
        description: 'Soumission pour surtitres manuels, productions bilingues au Québec ou congrès.',
        url: '/fr/live-event-quotes',
      },
      {
        title: 'Zip Captions vs sténotypie CART',
        description: 'Comparaison honnête entre ASR automatique et sténotypiste certifié.',
        url: '/fr/zip-captions-vs-cart-captioning',
      },
      {
        title: 'Guide événements et conférences',
        description: 'Codes de salle gratuits ou production gérée dès 1 000 $ CA jour 1.',
        url: '/fr/zip-captions-for-events',
      },
      {
        title: 'Trousse imprimable Événements',
        description: 'Affiches de porte, diapositives d’accueil et listes de contrôle PDF.',
        url: '/fr/use-cases/live-events',
      },
    ],
    faqs: [
      {
        question: 'Faut-il lancer Zip Captions automatique pendant une pièce de théâtre ?',
        answer:
          'Non. Le sous-titrage automatique retarde le jeu comique, rate les voix basses et mélange les chevauchements ou chansons. Privilégiez les surtitres manuels pour la pièce (QLab, diapos ou notre service géré) et réservez Zip Captions aux causeries et périodes de questions.',
      },
      {
        question: 'Comment éviter d’éclairer une salle de spectacle plongée dans le noir ?',
        answer:
          'Activez le mode sombre fond noir, choisissez un texte blanc atténué ou ambre doux et baissez la luminosité du projecteur ou du téléviseur en répétition.',
      },
      {
        question: 'Le public peut-il lire les sous-titres sur son téléphone lors d’une causerie ?',
        answer:
          'Oui, si la salle capte le Wi-Fi ou le cellulaire. Partagez votre code de salle Broadcast (ou votre propre code QR vers l’URL fixe) avant la discussion et rappelez de baisser la luminosité des téléphones.',
      },
      {
        question: 'Offrez-vous le surtitrage bilingue français/anglais au Québec ?',
        answer:
          'Oui. Solutions Zip est établi près de Montréal et propose des surtitres manuels en français et en anglais partout au Québec et au Canada, plus un accompagnement à distance. Demande sur /fr/live-event-quotes.',
      },
    ],
    ctaTitle: 'Prévoyez une accessibilité honnête pour votre prochaine scène',
    ctaDescription:
      'Utilisez Zip Captions gratuitement pour les discussions improvisées, ou demandez un devis pour le surtitrage manuel de votre pièce.',
  },
};
