import type { ComparisonPageData } from './types';

export const avaData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'zip-captions-vs-ava',
    seoTitle: 'Zip Captions vs Ava — Free Session Limits, Diarization & Scribe | Zip Solutions',
    title: 'Zip Captions vs Ava',
    description:
      'Ava shines for multi-speaker group conversations with color-coded speaker names and human-corrected Ava Scribe captions. Zip Captions is completely free with no 40-minute cap, built-in OBS/vMix bridges, and zero student accounts.',
    keywords:
      'Zip Captions vs Ava, Ava app alternative free, Ava live captions 40 minute limit, Ava Scribe vs free captions, deaf captioning app comparison',
    tableCaption: 'Zip Captions vs Ava (ava.me): Limits, Diarization & Broadcast Features',
    columns: ['Zip Captions', 'Ava (ava.me)'],
    rows: [
      {
        feature: 'Free Session Length',
        values: [
          { status: 'yes', text: 'Unlimited session length at $0' },
          { status: 'partial', text: 'Unlimited sessions, capped at 40 minutes each on Free plan' },
        ],
      },
      {
        feature: 'Paid Individual Pricing',
        values: [
          { status: 'yes', text: 'Optional $5, $15, or $30 USD/mo Patreon Azure AI (5, 10, or 25 hrs)' },
          { status: 'partial', text: 'Community plan ~$9.99–$14.99/mo; Pro/Org custom quoted' },
        ],
      },
      {
        feature: 'Multi-Speaker Diarization (Color-Coded Names)',
        values: [
          { status: 'no', text: 'Single continuous text stream (no named speaker labels)' },
          { status: 'yes', text: 'Color-coded captions naming each connected participant' },
        ],
      },
      {
        feature: 'Human-in-the-Loop Captions',
        values: [
          { status: 'no', text: 'Self-serve automated ASR only (managed live events quoted separately)' },
          { status: 'yes', text: 'Ava Scribe pairs AI + human transcribers (~99% accuracy, scheduled ahead)' },
        ],
      },
      {
        feature: 'Native Desktop Overlay (Mac/Windows)',
        values: [
          { status: 'partial', text: 'Browser Picture-in-Picture on desktop Chromium (not Safari/Firefox)' },
          { status: 'yes', text: 'Dedicated Ava CC desktop app and mobile apps (iOS/Android)' },
        ],
      },
      {
        feature: 'Built-In QR Room Sharing',
        values: [
          {
            status: 'partial',
            text: 'Broadcast Room Code & URL included. Generate your own QR code from that URL if needed.',
          },
          { status: 'yes', text: 'Built-in QR code and link sharing to join an Ava Room' },
        ],
      },
      {
        feature: 'OBS Studio & vMix Integration',
        values: [
          { status: 'yes', text: 'Native OBS 28+ WebSockets (CEA-608), Browser Source, vMix GT Titles & Stream Deck' },
          { status: 'no', text: 'No native OBS WebSocket CEA-608 or vMix GT Title bridge' },
        ],
      },
      {
        feature: 'Zero-Account Chromebook Classrooms',
        values: [
          { status: 'yes', text: 'No logins, installs, or email accounts required for teachers or students' },
          { status: 'partial', text: 'Joining a room is easy; hosting/settings require an Ava account' },
        ],
      },
      {
        feature: 'On-Device Live Translation',
        values: [
          { status: 'yes', text: 'Free 17 languages via Browser Translator API (desktop Chrome 138+ / Edge 148+)' },
          { status: 'partial', text: 'Multi-language translation available on paid Community/Pro plans' },
        ],
      },
      {
        feature: 'Open Source & Local Storage',
        values: [
          { status: 'yes', text: 'GNU GPL-3.0 open source; saved transcripts stay encrypted in browser storage' },
          { status: 'no', text: 'Proprietary cloud service' },
        ],
      },
    ],
    chooseZipTitle: 'Choose Zip Captions When…',
    chooseZipPoints: [
      'Your lecture, sermon, or meeting runs longer than 40 minutes and you cannot afford a session cutoff.',
      'You only need to caption one main speaker (a teacher, pastor, or presenter) rather than tracking five people around a dinner table.',
      'You need native OBS Studio CEA-608 closed captions, vMix GT Titles, or Twitch chat captions.',
      'Your school IT department wants zero student logins, zero software installs, and open-source transparency.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'You are in a round-table meeting, family dinner, or group discussion where seeing color-coded speaker names is critical to following the conversation.',
      'You need Ava Scribe (scheduled human-corrected ~99% accuracy) for formal ADA workplace or university accommodations.',
      'You want a dedicated native iOS, Android, Mac, or Windows desktop overlay app for personal Zoom/Teams calls without keeping a Chromium tab open.',
      'You want built-in QR code generation directly inside the mobile app.',
    ],
    relatedSlugs: ['zip-captions-vs-otter', 'zip-captions-vs-cart-captioning', 'zip-captions-vs-google-live-caption', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Chromebook Classroom Captioning' },
      { slug: 'free-live-captions-for-churches', title: 'Free Live Captions for Churches' },
    ],
    testimonialIds: ['tracey', 'katie', 'mia'],
    testimonialsHeading: 'From Educators & Accessibility Advocates',
    faqs: [
      {
        question: 'Does Ava have a 40-minute limit on the free plan?',
        answer:
          'Yes. Ava’s Free plan supports unlimited sessions, but each session is capped at 40 minutes. Zip Captions has no session duration cap on its $0 Regular tier.',
      },
      {
        question: 'Can Zip Captions identify which person is speaking in a group?',
        answer:
          'No. Zip Captions produces a single continuous caption stream without speaker diarization. If you are sitting at a table with multiple people and need color-coded speaker names, Ava is designed specifically for that use case.',
      },
      {
        question: 'Does Zip Captions offer human-in-the-loop captions like Ava Scribe?',
        answer:
          'Not as a self-serve in-app toggle. Ava Scribe schedules human transcribers alongside AI (usually with 6 to 24 hours advance notice) to reach roughly 99% accuracy. For scripted theatre or managed multi-room events, Zip Solutions offers custom human-supported services via /live-event-quotes.',
      },
      {
        question: 'Which works better for a projector or livestream?',
        answer:
          'Zip Captions is built for single-speaker projection, Lexend classroom font sizing, OBS Studio 28+ WebSockets (CEA-608), and vMix GT Titles. Ava is better suited for mobile group conversations and personal desk captioning.',
      },
    ],
  },

  fr: {
    slug: 'zip-captions-vs-ava',
    seoTitle: 'Zip Captions vs Ava — Limite de 40 min, diarisation et Scribe | Solutions Zip',
    title: 'Zip Captions vs Ava',
    description:
      'Ava excelle pour les discussions de groupe avec noms de locuteurs en couleur et son service humain Ava Scribe. Zip Captions est entièrement gratuit sans limite de 40 minutes, conçu pour OBS/vMix et les classes sans compte élève.',
    keywords:
      'Zip Captions vs Ava, alternative Ava gratuite, limite 40 minutes Ava, Ava Scribe vs sous-titres gratuits, application sous-titrage sourds',
    tableCaption: 'Zip Captions vs Ava (ava.me) : limites, diarisation et diffusion',
    columns: ['Zip Captions', 'Ava (ava.me)'],
    rows: [
      {
        feature: 'Durée gratuite par session',
        values: [
          { status: 'yes', text: 'Durée illimitée à 0 $' },
          { status: 'partial', text: 'Sessions illimitées, mais plafonnées à 40 minutes chacune en gratuit' },
        ],
      },
      {
        feature: 'Tarifs individuels payants',
        values: [
          { status: 'yes', text: 'Optionnel : 5, 15 ou 30 $ US/mois sur Patreon (5, 10 ou 25 h Azure AI)' },
          { status: 'partial', text: 'Forfait Community ~9,99–14,99 $/mois ; Pro/Org sur devis' },
        ],
      },
      {
        feature: 'Diarisation multi-locuteurs (noms en couleur)',
        values: [
          { status: 'no', text: 'Flux texte continu unique (pas d’étiquettes nominatives)' },
          { status: 'yes', text: 'Sous-titres en couleur indiquant le nom de chaque participant connecté' },
        ],
      },
      {
        feature: 'Correction humaine (Scribe)',
        values: [
          { status: 'no', text: 'ASR automatique uniquement en libre-service (services événementiels sur devis)' },
          { status: 'yes', text: 'Ava Scribe combine IA et sténotypistes (~99 % de précision, sur réservation)' },
        ],
      },
      {
        feature: 'Fenêtre flottante native (Mac/Windows)',
        values: [
          { status: 'partial', text: 'Picture-in-Picture sur Chromium de bureau (non dispo sur Safari/Firefox)' },
          { status: 'yes', text: 'Application bureau Ava CC et applications mobiles natives iOS/Android' },
        ],
      },
      {
        feature: 'Partage de salle par code QR intégré',
        values: [
          {
            status: 'partial',
            text: 'Code de salle Broadcast et lien inclus. Créez votre propre code QR à partir du lien au besoin.',
          },
          { status: 'yes', text: 'Partage par code QR et lien intégré dans Ava' },
        ],
      },
      {
        feature: 'Intégration OBS Studio et vMix',
        values: [
          { status: 'yes', text: 'WebSockets OBS 28+ natifs (CEA-608), source navigateur, vMix et Stream Deck' },
          { status: 'no', text: 'Aucune passerelle native OBS CEA-608 ni titres GT vMix' },
        ],
      },
      {
        feature: 'Classe Chromebook sans compte',
        values: [
          { status: 'yes', text: 'Aucun compte, installation ni courriel requis pour enseignants ou élèves' },
          { status: 'partial', text: 'Rejoindre une salle est simple ; héberger exige un compte Ava' },
        ],
      },
      {
        feature: 'Traduction en direct sur appareil',
        values: [
          { status: 'yes', text: '17 langues gratuites via Browser Translator API (Chrome 138+ / Edge 148+)' },
          { status: 'partial', text: 'Traduction multilingue réservée aux forfaits Community/Pro payants' },
        ],
      },
      {
        feature: 'Open source et stockage local',
        values: [
          { status: 'yes', text: 'Open source GNU GPL-3.0 ; transcriptions chiffrées en local dans le navigateur' },
          { status: 'no', text: 'Service infonuagique propriétaire' },
        ],
      },
    ],
    chooseZipTitle: 'Choisissez Zip Captions si…',
    chooseZipPoints: [
      'Votre cours, sermon ou assemblée dépasse 40 minutes sans vouloir de coupure.',
      'Vous sous-titrez un orateur principal (enseignant, pasteur, conférencier) plutôt que cinq personnes autour d’une table.',
      'Vous avez besoin des sous-titres codés CEA-608 dans OBS Studio, des titres GT vMix ou du relais Twitch.',
      'Votre service TI scolaire exige zéro compte élève, zéro installation et un code source ouvert.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Vous participez à une table ronde, un repas familial ou un atelier de groupe où voir le nom en couleur de chaque intervenant est indispensable.',
      'Vous avez besoin d’Ava Scribe (correction humaine planifiée à ~99 %) pour un accommodement formel en entreprise ou à l’université.',
      'Vous préférez une application native iOS, Android, Mac ou Windows dédiée aux appels personnels sans onglet Chromium.',
      'Vous voulez générer un code QR directement depuis l’interface mobile de l’application.',
    ],
    relatedSlugs: ['zip-captions-vs-otter', 'zip-captions-vs-cart-captioning', 'zip-captions-vs-google-live-caption', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Sous-titrage Chromebook en classe' },
      { slug: 'free-live-captions-for-churches', title: 'Sous-titrage en direct gratuit pour les églises' },
    ],
    testimonialIds: ['tracey', 'katie', 'mia'],
    testimonialsHeading: 'Ce qu’en disent les pédagogues et spécialistes',
    faqs: [
      {
        question: 'Le forfait gratuit d’Ava est-il vraiment limité à 40 minutes ?',
        answer:
          'Oui. Le forfait gratuit d’Ava permet des sessions illimitées en nombre, mais chacune s’arrête au bout de 40 minutes. Zip Captions n’impose aucune limite de durée par session sur son forfait gratuit à 0 $.',
      },
      {
        question: 'Zip Captions identifie-t-il qui parle dans un groupe ?',
        answer:
          'Non. Zip Captions affiche un flux texte continu unique sans diarisation. Si vous suivez une discussion à plusieurs autour d’une table et avez besoin du nom de chaque locuteur en couleur, Ava est conçu pour cet usage.',
      },
      {
        question: 'Zip Captions propose-t-il des sous-titres corrigés par un humain comme Ava Scribe ?',
        answer:
          'Pas sous forme d’option libre-service dans l’application. Ava Scribe mobilise des transcripteurs humains avec préavis (environ 6 à 24 heures) pour viser ~99 % d’exactitude. Pour le théâtre ou les événements gérés, Solutions Zip propose un accompagnement humain sur devis via /fr/live-event-quotes.',
      },
      {
        question: 'Quel outil est préférable pour un projecteur ou une webdiffusion ?',
        answer:
          'Zip Captions est pensé pour la projection en salle, la police Lexend, les WebSockets OBS 28+ (CEA-608) et les titres GT vMix. Ava convient mieux aux discussions mobiles de groupe.',
      },
    ],
  },
};
