import type { ComparisonPageData } from './types';

export const zoomTeamsData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'zip-captions-vs-zoom-teams-captions',
    seoTitle: 'Zip Captions vs Zoom & Microsoft Teams Captions | Zip Solutions',
    title: 'Zip Captions vs Zoom & Microsoft Teams Captions',
    description:
      'Zoom and Teams work well when everyone is already on a remote video call. Zip Captions is built for physical rooms, classrooms without logins, churches, and OBS/vMix livestreams.',
    keywords:
      'Zip Captions vs Zoom captions, Zip Captions vs Microsoft Teams captions, live captioning without Zoom meeting, Teams Premium translation pricing, in-person event captions',
    tableCaption: 'Zip Captions vs Zoom Automated Captions vs Microsoft Teams Live Captions',
    columns: ['Zip Captions', 'Zoom Captions', 'Microsoft Teams Captions'],
    rows: [
      {
        feature: 'Same-Language Captions Cost',
        values: [
          { status: 'yes', text: '$0 free forever, no session time cap' },
          { status: 'partial', text: 'Included; Basic Free plan caps 3+ participant calls at 40 min' },
          { status: 'yes', text: 'Included on standard Teams and M365 plans' },
        ],
      },
      {
        feature: 'In-Person Room Without Video Call',
        values: [
          { status: 'yes', text: 'Runs standalone for classrooms, churches, and stages with no call lobby' },
          { status: 'no', text: 'Requires starting a video meeting and rotating meeting links' },
          { status: 'no', text: 'Requires starting a Teams meeting and lobby' },
        ],
      },
      {
        feature: 'Viewer Account Required',
        values: [
          { status: 'yes', text: 'No account needed for viewers (enter Broadcast Room Code)' },
          { status: 'partial', text: 'Host account required; viewers must join the video call' },
          { status: 'no', text: 'Microsoft account or guest meeting join required' },
        ],
      },
      {
        feature: 'Translated Live Captions Cost',
        values: [
          { status: 'yes', text: '$0 on-device (17 languages, desktop Chrome 138+ / Edge 148+)' },
          { status: 'partial', text: 'Paid add-on (~$4.17–$5/user/mo annual) or Business Plus / Enterprise tier' },
          { status: 'partial', text: 'Organizer needs Teams Premium (~$10/user/mo annual) or Copilot' },
        ],
      },
      {
        feature: 'Automatic Speaker Name Attribution',
        values: [
          { status: 'no', text: 'Single continuous text stream (no account-based speaker labels)' },
          { status: 'yes', text: 'Shows participant names from signed-in call audio' },
          { status: 'yes', text: 'Shows participant names from signed-in Teams accounts' },
        ],
      },
      {
        feature: 'Centralized Cloud Archives & IT Retention',
        values: [
          { status: 'no', text: 'Zero server-side transcript uploads; local exports only' },
          { status: 'yes', text: 'IT-managed cloud recordings and transcripts inside Zoom' },
          { status: 'yes', text: 'IT-managed cloud transcripts and retention inside Microsoft 365' },
        ],
      },
      {
        feature: 'OBS Studio & vMix Integration',
        values: [
          { status: 'yes', text: 'Native OBS 28+ WebSockets (CEA-608), Browser Source, vMix GT Titles & Stream Deck' },
          { status: 'no', text: 'No native OBS WebSocket CEA-608 output' },
          { status: 'no', text: 'No native OBS WebSocket CEA-608 output' },
        ],
      },
      {
        feature: 'Local SRT / VTT / TXT Export',
        values: [
          { status: 'yes', text: 'One-click download from local browser memory, no cloud recording needed' },
          { status: 'partial', text: 'Depends on host plan and admin recording permissions' },
          { status: 'partial', text: 'Requires organizer to turn on transcription; stored in M365' },
        ],
      },
      {
        feature: 'PSTN Phone Dial-In',
        values: [
          { status: 'no', text: 'Not a phone or video conferencing app' },
          { status: 'yes', text: 'Supported on paid phone/audio plans' },
          { status: 'yes', text: 'Supported on audio conferencing licenses' },
        ],
      },
    ],
    chooseZipTitle: 'Choose Zip Captions When…',
    chooseZipPoints: [
      'You are captioning a physical classroom, church service, council meeting, or conference talk and do not want to launch a video call just for text.',
      'Students or attendees need zero-login access using a Broadcast Room Code, with Lexend font and high-contrast display controls.',
      'You want free on-device translation (17 languages in desktop Chrome 138+ / Edge 148+) without buying Zoom add-ons or Teams Premium.',
      'You route captions directly into OBS Studio (CEA-608), vMix GT Titles, or Elgato Stream Deck.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'Everyone is already joining a remote video call with screen sharing, breakout rooms, and chat.',
      'You need automatic speaker name attribution linked to each participant’s account.',
      'Your IT department requires centralized cloud recordings, eDiscovery, and retention policies inside Microsoft 365 or Zoom.',
      'Participants dial in over standard PSTN telephone lines.',
    ],
    relatedSlugs: ['zip-captions-vs-otter', 'zip-captions-vs-ava', 'zip-captions-vs-google-live-caption', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Chromebook Classroom Captioning' },
      { slug: 'esl-multilingual-classroom-translation', title: 'ESL & Multilingual Classroom Translation' },
    ],
    testimonialIds: ['tracey', 'kevin', 'hadley'],
    testimonialsHeading: 'For In-Person Rooms Beyond Video Calls',
    faqs: [
      {
        question: 'Why not just start a solo Zoom meeting in my classroom or sanctuary for captions?',
        answer:
          'Starting a video call wastes bandwidth, hits the 40-minute cap on free Zoom accounts when 3+ devices join, sends viewers through a meeting lobby, lacks full-screen projector styling and Lexend font, and cannot push native CEA-608 captions into OBS Studio.',
      },
      {
        question: 'Are translated live captions free in Zoom or Microsoft Teams?',
        answer:
          'No. Zoom generally requires a Business Plus/Enterprise plan or a Translated Captions add-on (~$4.17 to $5/user/mo billed annually). Microsoft Teams requires the meeting organizer to hold Teams Premium (~$10/user/mo billed annually) or Microsoft 365 Copilot, though attendees get translated captions free when the organizer is licensed.',
      },
      {
        question: 'Does Zip Captions replace Zoom or Teams for video calls?',
        answer:
          'No. Keep using Zoom or Teams for remote meetings. Use Zip Captions when you need captions in an in-person room, over slides via Picture-in-Picture, or inside an OBS/vMix livestream.',
      },
    ],
  },

  fr: {
    slug: 'zip-captions-vs-zoom-teams-captions',
    seoTitle: 'Zip Captions vs sous-titres Zoom et Microsoft Teams | Solutions Zip',
    title: 'Zip Captions vs sous-titres Zoom et Microsoft Teams',
    description:
      'Zoom et Teams sont idéaux quand tout le monde participe déjà à un appel vidéo. Zip Captions est conçu pour les salles en présentiel, les classes sans compte, les églises et les directs OBS/vMix.',
    keywords:
      'Zip Captions vs Zoom sous-titres, Zip Captions vs Teams sous-titres, sous-titrage sans réunion Zoom, tarif traduction Teams Premium, sous-titres présentiel',
    tableCaption: 'Zip Captions vs sous-titres automatiques Zoom vs Microsoft Teams',
    columns: ['Zip Captions', 'Zoom (sous-titres)', 'Microsoft Teams'],
    rows: [
      {
        feature: 'Coût sous-titres même langue',
        values: [
          { status: 'yes', text: '0 $ gratuit à vie, sans limite de durée' },
          { status: 'partial', text: 'Inclus ; limite de 40 min en gratuit à 3+ participants' },
          { status: 'yes', text: 'Inclus dans les forfaits Teams et M365 standards' },
        ],
      },
      {
        feature: 'Salle en présentiel sans appel vidéo',
        values: [
          { status: 'yes', text: 'Autonome pour classes, églises et scènes sans salle d’attente' },
          { status: 'no', text: 'Exige de démarrer une réunion vidéo avec un lien tournant' },
          { status: 'no', text: 'Exige de créer une réunion Teams et une salle d’attente' },
        ],
      },
      {
        feature: 'Compte requis pour les lecteurs',
        values: [
          { status: 'yes', text: 'Aucun compte requis (saisir le code de salle Broadcast)' },
          { status: 'partial', text: 'Compte hôte requis ; les lecteurs doivent rejoindre l’appel' },
          { status: 'no', text: 'Compte Microsoft ou accès invité à la réunion requis' },
        ],
      },
      {
        feature: 'Coût des sous-titres traduits',
        values: [
          { status: 'yes', text: '0 $ en local (17 langues, Chrome 138+ / Edge 148+ ordinateur)' },
          { status: 'partial', text: 'Option payante (~4,17–5 $/util./mois annuel) ou Business Plus / Enterprise' },
          { status: 'partial', text: 'L’organisateur doit avoir Teams Premium (~10 $/util./mois annuel) ou Copilot' },
        ],
      },
      {
        feature: 'Nom automatique des locuteurs',
        values: [
          { status: 'no', text: 'Flux continu unique sans étiquette nominative liée au compte' },
          { status: 'yes', text: 'Affiche le nom du participant connecté' },
          { status: 'yes', text: 'Affiche le nom du participant Teams' },
        ],
      },
      {
        feature: 'Archives infonuagiques et rétention TI',
        values: [
          { status: 'no', text: 'Aucun téléversement serveur ; exports locaux uniquement' },
          { status: 'yes', text: 'Enregistrements et transcriptions gérés dans Zoom' },
          { status: 'yes', text: 'Transcriptions et règles de rétention gérées dans Microsoft 365' },
        ],
      },
      {
        feature: 'Intégration OBS Studio et vMix',
        values: [
          { status: 'yes', text: 'WebSockets OBS 28+ natifs (CEA-608), source navigateur, vMix et Stream Deck' },
          { status: 'no', text: 'Pas de sortie CEA-608 native vers OBS' },
          { status: 'no', text: 'Pas de sortie CEA-608 native vers OBS' },
        ],
      },
      {
        feature: 'Export local SRT / VTT / TXT',
        values: [
          { status: 'yes', text: 'Export en un clic depuis la mémoire locale sans enregistrement vidéo' },
          { status: 'partial', text: 'Dépend du forfait hôte et des permissions d’administration' },
          { status: 'partial', text: 'Doit être activé par l’organisateur ; stocké dans M365' },
        ],
      },
      {
        feature: 'Appel téléphonique RTC (PSTN)',
        values: [
          { status: 'no', text: 'N’est pas un outil de visioconférence ni de téléphonie' },
          { status: 'yes', text: 'Disponible avec les forfaits audio payants' },
          { status: 'yes', text: 'Disponible avec les licences audioconférence' },
        ],
      },
    ],
    chooseZipTitle: 'Choisissez Zip Captions si…',
    chooseZipPoints: [
      'Vous sous-titrez une salle de classe, un lieu de culte, un conseil municipal ou une scène sans lancer d’appel vidéo inutile.',
      'Les élèves ou participants ont besoin d’un accès sans connexion par code de salle, avec la police Lexend et le mode contraste.',
      'Vous voulez la traduction en direct gratuite (17 langues en local sur Chrome 138+ / Edge 148+) sans payer d’option Zoom ni Teams Premium.',
      'Vous envoyez les sous-titres vers OBS Studio (CEA-608), vMix ou Elgato Stream Deck.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Tous les participants sont déjà connectés à une visioconférence avec partage d’écran et salles de sous-groupes.',
      'Vous avez besoin d’attribuer automatiquement chaque réplique au nom du compte de l’intervenant.',
      'Votre service TI exige des enregistrements infonuagiques centralisés, l’eDiscovery et des politiques de rétention Microsoft 365 ou Zoom.',
      'Des participants se joignent par ligne téléphonique classique (RTC/PSTN).',
    ],
    relatedSlugs: ['zip-captions-vs-otter', 'zip-captions-vs-ava', 'zip-captions-vs-google-live-caption', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Sous-titrage Chromebook en classe' },
      { slug: 'esl-multilingual-classroom-translation', title: 'Traduction en direct classes d’accueil et FLS' },
    ],
    testimonialIds: ['tracey', 'kevin', 'hadley'],
    testimonialsHeading: 'Pensé pour les salles en présentiel au-delà des appels vidéo',
    faqs: [
      {
        question: 'Pourquoi ne pas simplement ouvrir une réunion Zoom en solo pour afficher des sous-titres ?',
        answer:
          'Un appel vidéo gaspille de la bande passante, coupe à 40 minutes en gratuit dès 3 appareils, impose une salle d’attente, n’offre ni mode projection ni police Lexend et n’envoie pas de sous-titres CEA-608 vers OBS Studio.',
      },
      {
        question: 'Les sous-titres traduits sont-ils gratuits dans Zoom ou Microsoft Teams ?',
        answer:
          'Non. Zoom demande généralement un forfait Business Plus / Enterprise ou un module payant (~4,17 à 5 $/util./mois facturé annuellement). Sur Teams, l’organisateur doit détenir Teams Premium (~10 $/util./mois annuel) ou Microsoft 365 Copilot (les participants en profitent ensuite gratuitement dans sa réunion).',
      },
      {
        question: 'Zip Captions remplace-t-il Zoom ou Teams pour les réunions à distance ?',
        answer:
          'Non. Gardez Zoom ou Teams pour vos appels vidéo. Utilisez Zip Captions pour les salles en présentiel, le mode flottant au-dessus des diaporamas ou vos directs OBS/vMix.',
      },
    ],
  },
};
