import type { LandingPageData } from './types';

export const classroomsData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'zip-captions-for-classrooms',
    seoTitle: 'Chromebook Classroom Captioning — Zero Student Data | Zip Captions',
    title: 'Chromebook Classroom Captioning with Zero Student Data',
    description:
      'Run free live captions directly on school Chromebooks with no MSI install, no student accounts, encrypted local transcripts, Lexend reading font, and Picture-in-Picture over Google Slides.',
    keywords:
      'Chromebook classroom captioning, zero student data live captions, free live captions for classrooms, browser live captioning for students, Lexend classroom captions, FERPA Law 25 captions',
    heroNote:
      'Free captioning runs in Chrome, Edge, and Safari. Broadcast viewing works in any browser on school-managed Chromebooks, iPads, laptops, and smartboards.',
    factsTitle: 'Classroom & IT Review Facts',
    facts: [
      { label: 'Cost', value: '$0 free forever for classrooms, students, and Broadcast desk viewing. No ads or seat caps.' },
      { label: 'Student Logins', value: 'Zero student accounts, zero passwords, and zero student email addresses required.' },
      { label: 'Data Storage', value: 'Zero audio recording and zero server-side transcript uploads. Saved transcripts live encrypted on-device.' },
      { label: 'Privacy Paperwork', value: 'Full 11-flow data disclosure (/privacy-and-compliance) and ready School DPA template (/school-dpa).' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vs Paid EdTech Captioning vs Google Live Caption in Classrooms',
      columns: ['Zip Captions', 'Paid EdTech Captioning Tools', 'Google Live Caption'],
      rows: [
        {
          feature: 'Cost per Student',
          values: [
            { status: 'yes', text: '$0 free forever with no seat limits' },
            { status: 'no', text: 'Per-student, per-seat, or per-minute district contracts' },
            { status: 'yes', text: '$0 built into Chrome / ChromeOS' },
          ],
        },
        {
          feature: 'Zero Student Accounts',
          values: [
            { status: 'yes', text: 'Open link or enter Room Code; no login screen' },
            { status: 'no', text: 'Usually requires SSO roster sync or student emails' },
            { status: 'yes', text: 'No separate login' },
          ],
        },
        {
          feature: 'Live Teacher Microphone Support',
          values: [
            { status: 'yes', text: 'Works with lapel mics, USB headsets, and Phonak Roger feeds' },
            { status: 'yes', text: 'Built for classroom microphones' },
            { status: 'no', text: 'Captions browser/device media playback only, not a live mic' },
          ],
        },
        {
          feature: 'Student Desk Viewing (Broadcast)',
          values: [
            { status: 'yes', text: 'Peer-to-peer Room Code on student Chromebooks from any desk' },
            { status: 'yes', text: 'Usually included on paid tiers' },
            { status: 'no', text: 'Single local screen only' },
          ],
        },
        {
          feature: 'Lexend Font & Dark Mode per Student',
          values: [
            { status: 'yes', text: 'Each student adjusts font, size, and contrast independently' },
            { status: 'partial', text: 'Styling options vary by vendor' },
            { status: 'no', text: 'Fixed small floating overlay' },
          ],
        },
        {
          feature: 'No Server-Side Transcript Storage',
          values: [
            { status: 'yes', text: 'Encrypted in local browser storage; never uploaded to Zip servers' },
            { status: 'no', text: 'Transcripts usually retained in vendor cloud' },
            { status: 'yes', text: 'No transcripts saved at all' },
          ],
        },
        {
          feature: 'Works 100% Offline',
          values: [
            { status: 'no', text: 'Requires internet for Web Speech API / optional Azure AI' },
            { status: 'no', text: 'Usually cloud-based' },
            { status: 'yes', text: 'On-device offline media captions' },
          ],
        },
      ],
      note: 'Important IT disclosure: free speech recognition uses the browser vendor’s Web Speech API (Google in Chrome, Apple in Safari, Microsoft in Edge). Zip Solutions does not record or store audio or transcripts.',
    },
    featuresTitle: 'Built by Working Educators for School IT & Students',
    featuresSubtitle:
      'Remove the friction of vendor rostering while giving students dignified access at their own desk.',
    features: [
      {
        title: 'Zero-Install Chromebook Workflow',
        description:
          'No MSI installer, ChromeOS kiosk policy, or admin ticket required. Free captioning opens in Chrome, Edge, and Safari; Broadcast viewing opens in any browser.',
      },
      {
        title: 'Discreet Desk Viewing with Room Codes',
        description:
          'Share a Broadcast Room Code on the whiteboard so students read live captions quietly on their own Chromebook from any seat, not just the front row. If you want a QR poster, generate your own QR code from your Static Session URL.',
      },
      {
        title: 'Lexend Font & Individual Contrast',
        description:
          'Each student independently changes font size, line height, dark mode, and the Lexend font without touching the classroom projector.',
      },
      {
        title: 'Float Over Google Slides & PDFs',
        description:
          'Toggle Document Picture-in-Picture (desktop Chrome/Edge) or install the free ZipPanel Chrome extension to keep live captions hovering above full-screen slides.',
      },
      {
        title: 'Local On-Device Translation',
        description:
          'On desktop Chrome 138+ and Edge 148+, students can translate incoming captions locally on their device into 17 target languages at zero cost.',
      },
      {
        title: 'Honest Privacy Documentation for IT',
        description:
          'Zero ad tech, zero Google Analytics, zero student PII. Give reviewers our verified 11-flow architecture (/privacy-and-compliance) and School DPA template (/school-dpa). Note: optional signed-in backend/Azure services run in the United States.',
      },
    ],
    workflowTitle: 'Start Captioning Before the Bell Rings',
    workflowSubtitle: 'Three quick steps for K-12 classrooms and lecture halls.',
    workflowSteps: [
      {
        title: 'Connect a Close-Range Teacher Mic',
        description:
          'Plug in a simple wireless lapel mic or route your classroom Phonak Roger / amplification receiver into your laptop so speech stays clear while you walk the room.',
      },
      {
        title: 'Start Zip Captions & Toggle PiP',
        description:
          'Open zipcaptions.app, click Start, and pop out Picture-in-Picture over Google Slides, PowerPoint, or lab demos on desktop Chrome or Edge.',
      },
      {
        title: 'Post Your Broadcast Room Code',
        description:
          'Write the Room Code on the board (or paste your own QR code onto our free classroom poster PDF). Students open the URL on their Chromebook with no login.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'School IT directors and special education leads should choose a different option in these cases:',
      points: [
        {
          scenario: 'District policy blocks browser Web Speech API audio',
          detail:
            'Free captioning streams microphone audio transiently to the browser vendor (Google in Chrome, Apple in Safari, Microsoft in Edge). If policy bans any cloud speech processing, Zip Captions will not pass review.',
        },
        {
          scenario: 'IEP legally requires a certified human CART stenographer',
          detail:
            'Automated ASR is not a legal substitute when a deaf student’s formal accommodation specifies human CART. Use Zip Captions only with explicit agreement or as an extra tool.',
        },
        {
          scenario: 'Classrooms without internet access',
          detail:
            'Speech recognition requires an active internet connection. Offline-only labs cannot run Zip Captions.',
        },
        {
          scenario: 'Need speaker-labeled archives of student discussions',
          detail:
            'Zip Captions has no speaker diarization and does not store transcripts in a central school cloud. Use Ava or Microsoft Teams/Zoom if you need speaker-tagged cloud records.',
        },
      ],
    },
    video: {
      youtubeId: 'OXpaiEtECmI',
      title: 'Broadcast Live Captions to Student Devices',
      description:
        'See how teachers share a Broadcast Room Code so students follow live captions on their own Chromebooks, tablets, or phones.',
      uploadDate: '2024-06-01',
    },
    testimonialIds: ['tracey', 'katie', 'brian'],
    testimonialsHeading: 'What Educators & Specialists Say',
    testimonialsSubheading:
      'Feedback from a teacher of the deaf, an assistive technology professor, and the VSTE Accessibility Demo Slam winner.',
    relatedTitle: 'Classroom Privacy Docs & Next Steps',
    relatedLinks: [
      {
        title: 'Privacy & Compliance Guide (11 Data Flows)',
        description: 'Share our verified technical disclosure covering Law 25, GDPR, FERPA, and FIPPA with IT.',
        url: '/privacy-and-compliance',
      },
      {
        title: 'School DPA / SDPA Template',
        description: 'Downloadable, printable Data Privacy Agreement template ready for school board review.',
        url: '/school-dpa',
      },
      {
        title: 'ESL & Multilingual Classroom Translation',
        description: 'How newcomer students translate live captions locally on Chrome 138+ and Edge 148+.',
        url: '/esl-multilingual-classroom-translation',
      },
      {
        title: 'Printable Classroom Posters & Desk Cards',
        description: 'Free PDF signs where you can add your room code or your own QR code.',
        url: '/use-cases/education',
      },
    ],
    faqs: [
      {
        question: 'Do students need an account, email, or password on their Chromebook?',
        answer:
          'No. Students open zipcaptions.app in any browser, enter your Broadcast Room Code (or open the direct URL), and read immediately with zero login and zero personal data entered.',
      },
      {
        question: 'Does Zip Captions store student audio or classroom transcripts on its servers?',
        answer:
          'No. Zip Solutions never records voice audio, never runs ad or analytics trackers, and never uploads transcripts. Saved transcripts live encrypted locally inside the browser (LocalDbService). For transparency, transient speech recognition uses your browser vendor’s Web Speech API (or optional US-hosted Azure AI if enabled).',
      },
      {
        question: 'Can strict school firewalls block Broadcast Room viewing?',
        answer:
          'Yes, occasionally. Broadcast captions travel peer-to-peer over WebRTC (PeerJS). Test one student Chromebook on school Wi-Fi before class; if WebRTC is blocked, share the projector or ask IT to inspect PeerJS/WebRTC rules.',
      },
      {
        question: 'How do teachers keep captions on top of full-screen Google Slides?',
        answer:
          'Click the Picture-in-Picture icon in Zip Captions on desktop Chrome or Edge to float captions above full-screen slides, or install the free ZipPanel Chrome extension.',
      },
    ],
    ctaTitle: 'Try Free Classroom Captions on Your Chromebook Today',
    ctaDescription:
      'Open zipcaptions.app before your next lesson. No installs, no student accounts, no cost.',
  },

  fr: {
    slug: 'zip-captions-for-classrooms',
    seoTitle: 'Accessibilité classe Chromebook (zéro donnée élève) | Zip Captions',
    title: 'Sous-titrage en direct sur Chromebook en classe — zéro donnée élève',
    description:
      'Lancez un sous-titrage en direct gratuit sur les Chromebooks scolaires sans installation TI, sans compte élève, avec transcriptions chiffrées en local, police Lexend et mode Picture-in-Picture sur Google Slides.',
    keywords:
      'accessibilité classe Chromebook, sous-titrage en direct gratuit classe, zéro donnée élève, sous-titres cours Chromebooks, police Lexend classe, Loi 25 éducation',
    heroNote:
      'Le sous-titrage gratuit tourne dans Chrome, Edge et Safari. La lecture Broadcast fonctionne dans tout navigateur sur Chromebooks, iPad, portables et TNI.',
    factsTitle: 'Faits clés pour la classe et le service TI',
    facts: [
      { label: 'Coût', value: '0 $ gratuit à vie pour les classes, les élèves et la lecture par code de salle. Sans publicité.' },
      { label: 'Comptes élèves', value: 'Aucun compte élève, mot de passe ni courriel personnel demandé.' },
      { label: 'Stockage des données', value: 'Aucun enregistrement audio ni téléversement serveur. Transcriptions chiffrées en local.' },
      { label: 'Dossier confidentialité', value: '11 flux de données documentés (/fr/privacy-and-compliance) et modèle DPA scolaire (/fr/school-dpa).' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vs outils EdTech payants vs Google Live Caption en classe',
      columns: ['Zip Captions', 'Outils EdTech payants', 'Google Live Caption'],
      rows: [
        {
          feature: 'Coût par élève',
          values: [
            { status: 'yes', text: '0 $ gratuit à vie sans limite de places' },
            { status: 'no', text: 'Contrats par élève, par poste ou à la minute' },
            { status: 'yes', text: '0 $ intégré à Chrome / ChromeOS' },
          ],
        },
        {
          feature: 'Zéro compte élève',
          values: [
            { status: 'yes', text: 'Ouvrir le lien ou saisir le code de salle sans connexion' },
            { status: 'no', text: 'Exige souvent une synchronisation SSO ou des courriels élèves' },
            { status: 'yes', text: 'Aucune connexion distincte' },
          ],
        },
        {
          feature: 'Micro enseignant en direct',
          values: [
            { status: 'yes', text: 'Compatible micro-cravate, casque USB et récepteur Phonak Roger' },
            { status: 'yes', text: 'Conçu pour micros de classe' },
            { status: 'no', text: 'Sous-titre uniquement les médias lus sur l’appareil, pas un micro' },
          ],
        },
        {
          feature: 'Lecture au pupitre (Broadcast)',
          values: [
            { status: 'yes', text: 'Code de salle pair-à-pair sur le Chromebook de chaque élève' },
            { status: 'yes', text: 'Généralement inclus sur les forfaits payants' },
            { status: 'no', text: 'Écran local unique' },
          ],
        },
        {
          feature: 'Police Lexend et contraste par élève',
          values: [
            { status: 'yes', text: 'Chaque élève règle taille, police et contraste de son côté' },
            { status: 'partial', text: 'Options variables selon le fournisseur' },
            { status: 'no', text: 'Petite fenêtre fixe peu personnalisable' },
          ],
        },
        {
          feature: 'Aucun stockage serveur des textes',
          values: [
            { status: 'yes', text: 'Chiffré dans le navigateur local ; jamais téléversé sur nos serveurs' },
            { status: 'no', text: 'Généralement conservé dans le nuage tiers' },
            { status: 'yes', text: 'Aucune sauvegarde' },
          ],
        },
        {
          feature: 'Fonctionne 100 % hors ligne',
          values: [
            { status: 'no', text: 'Internet requis pour Web Speech API / Azure AI optionnel' },
            { status: 'no', text: 'Généralement infonuagique' },
            { status: 'yes', text: 'Sous-titres médias locaux hors ligne' },
          ],
        },
      ],
      note: 'Transparence TI : la reconnaissance vocale gratuite passe par Web Speech API du navigateur (Google dans Chrome, Apple dans Safari, Microsoft dans Edge). Solutions Zip n’enregistre ni l’audio ni les transcriptions.',
    },
    featuresTitle: 'Conçu par des enseignants pour de vraies écoles',
    featuresSubtitle:
      'Éliminez les lourdeurs d’approvisionnement tout en offrant une lecture discrète à chaque pupitre.',
    features: [
      {
        title: 'Aucun installateur sur Chromebook',
        description:
          'Pas de paquet MSI, pas de politique kiosque ni de billet TI. Le sous-titrage gratuit tourne dans Chrome, Edge et Safari ; la lecture Broadcast dans tout navigateur.',
      },
      {
        title: 'Lecture discrète par code de salle',
        description:
          'Inscrivez un code de salle Broadcast au tableau pour que les élèves lisent tranquillement sur leur Chromebook depuis n’importe quel rang. Pour une affiche QR, créez votre propre code QR vers l’URL fixe.',
      },
      {
        title: 'Police Lexend et contraste individuel',
        description:
          'Chaque élève ajuste la taille du texte, l’interligne, le mode sombre et la police Lexend sans modifier l’écran projeté.',
      },
      {
        title: 'Flottant au-dessus de Google Slides et PDF',
        description:
          'Activez Document Picture-in-Picture (Chrome/Edge ordinateur) ou l’extension gratuite ZipPanel pour garder les sous-titres visibles sur vos présentations.',
      },
      {
        title: 'Traduction locale sur appareil',
        description:
          'Sur Chrome 138+ et Edge 148+ (ordinateur), les élèves traduisent les sous-titres localement dans 17 langues sans aucun frais.',
      },
      {
        title: 'Documentation transparente pour les TI',
        description:
          'Zéro publicité, zéro Google Analytics, zéro donnée élève. Transmettez nos 11 flux vérifiés (/fr/privacy-and-compliance) et le modèle DPA (/fr/school-dpa). Remarque : les services optionnels avec compte et Azure AI sont hébergés aux États-Unis.',
      },
    ],
    workflowTitle: 'Prêt avant la sonnerie en 3 étapes',
    workflowSubtitle: 'Une mise en place rapide pour le primaire, le secondaire et le collégial/universitaire.',
    workflowSteps: [
      {
        title: 'Brancher un micro de proximité',
        description:
          'Utilisez un micro-cravate sans fil ou votre récepteur Phonak Roger relié à l’ordinateur pour garder une voix nette en vous déplaçant.',
      },
      {
        title: 'Lancer Zip Captions et détacher en PiP',
        description:
          'Ouvrez zipcaptions.app, cliquez sur Démarrer et activez Picture-in-Picture par-dessus Google Slides, PowerPoint ou un PDF.',
      },
      {
        title: 'Afficher votre code de salle Broadcast',
        description:
          'Écrivez le code au tableau (ou collez votre propre code QR sur notre affiche PDF gratuite). Les élèves ouvrent le lien sans compte.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Les responsables TI et l’adaptation scolaire doivent choisir un autre outil dans ces cas précis :',
      points: [
        {
          scenario: 'Politique bloquant Web Speech API du navigateur',
          detail:
            'La reconnaissance gratuite transite temporairement par le fournisseur du navigateur (Google, Apple ou Microsoft). Si la politique interdit tout traitement vocal infonuagique, Zip Captions ne passera pas l’évaluation.',
        },
        {
          scenario: 'Plan d’intervention exigeant un sténotypiste CART humain',
          detail:
            'La reconnaissance automatique ne remplace pas légalement un sténotypiste humain certifié inscrit au plan d’accommodement sans accord explicite.',
        },
        {
          scenario: 'Salles sans connexion Internet',
          detail:
            'La reconnaissance vocale demande un accès Internet actif. Une salle totalement hors ligne ne peut pas utiliser Zip Captions.',
        },
        {
          scenario: 'Besoin d’archives nuage avec nom des élèves qui parlent',
          detail:
            'Zip Captions ne fait pas de diarisation ni d’archivage centralisé dans le nuage. Utilisez Ava ou Microsoft Teams/Zoom si ce besoin est obligatoire.',
        },
      ],
    },
    video: {
      youtubeId: 'OXpaiEtECmI',
      title: 'Diffuser les sous-titres en direct vers les appareils élèves',
      description:
        'Voyez comment partager un code de salle fixe pour que les élèves lisent sur leurs Chromebooks, tablettes ou téléphones.',
      uploadDate: '2024-06-01',
    },
    testimonialIds: ['tracey', 'katie', 'brian'],
    testimonialsHeading: 'Ce qu’en disent les pédagogues et spécialistes',
    testimonialsSubheading:
      'Retours d’une enseignante pour élèves sourds, d’un professeur en technologies d’assistance et de la gagnante VSTE.',
    relatedTitle: 'Dossier confidentialité scolaire et suites utiles',
    relatedLinks: [
      {
        title: 'Confidentialité et conformité (11 flux)',
        description: 'Fiche technique vérifiée Loi 25, RGPD, FERPA et FIPPA pour votre EFVP.',
        url: '/fr/privacy-and-compliance',
      },
      {
        title: 'Modèle d’entente DPA scolaire',
        description: 'Gabarit imprimable et téléchargeable prêt pour votre centre de services scolaire.',
        url: '/fr/school-dpa',
      },
      {
        title: 'Traduction classes d’accueil et FLS',
        description: 'Comment les élèves allophones traduisent en local sur Chrome 138+ et Edge 148+.',
        url: '/fr/esl-multilingual-classroom-translation',
      },
      {
        title: 'Affiches de classe imprimables gratuites',
        description: 'Modèles PDF gratuits pour inscrire votre code de salle ou votre propre code QR.',
        url: '/fr/use-cases/education',
      },
    ],
    faqs: [
      {
        question: 'Les élèves doivent-ils créer un compte ou entrer un courriel ?',
        answer:
          'Non. Ils ouvrent zipcaptions.app dans n’importe quel navigateur, saisissent le code de salle Broadcast et lisent immédiatement sans connexion ni donnée personnelle.',
      },
      {
        question: 'Solutions Zip conserve-t-elle la voix ou les transcriptions sur ses serveurs ?',
        answer:
          'Non. Solutions Zip n’enregistre jamais l’audio, n’utilise aucun traceur publicitaire ou analytique et ne téléverse pas les transcriptions. Les textes sauvegardés restent chiffrés localement dans le navigateur (LocalDbService).',
      },
      {
        question: 'Un pare-feu scolaire strict peut-il bloquer la diffusion de salle ?',
        answer:
          'Oui, parfois. Les sous-titres transitent en pair-à-pair via WebRTC (PeerJS). Faites un test sur un Chromebook élève avant le cours ; si WebRTC est bloqué, projetez au tableau ou demandez à l’équipe TI de vérifier les règles WebRTC.',
      },
      {
        question: 'Comment garder les sous-titres au-dessus de Google Slides en plein écran ?',
        answer:
          'Cliquez sur l’icône Picture-in-Picture dans Chrome ou Edge (ordinateur) ou installez l’extension gratuite ZipPanel.',
      },
    ],
    ctaTitle: 'Essayez le sous-titrage gratuit sur Chromebook dès aujourd’hui',
    ctaDescription:
      'Ouvrez zipcaptions.app avant votre prochain cours. Aucune installation, aucun compte élève, zéro frais.',
  },
};
