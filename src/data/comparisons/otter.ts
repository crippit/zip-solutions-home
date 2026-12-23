import type { ComparisonPageData } from './types';

export const otterData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'zip-captions-vs-otter',
    seoTitle: 'Zip Captions vs Otter.ai — 30-Min Limit, Cloud Privacy & Live Rooms | Zip Solutions',
    title: 'Zip Captions vs Otter.ai',
    description:
      'Otter.ai is built for automated meeting notes, AI summaries, and searchable cloud archives. Zip Captions is built for live in-person rooms, unlimited free captioning without a 30-minute cap, OBS/vMix streams, and zero-account privacy.',
    keywords:
      'Zip Captions vs Otter.ai, Otter.ai free alternative unlimited, Otter.ai 30 minute limit alternative, classroom captions without Otter bot, live captions vs meeting notes',
    tableCaption: 'Zip Captions vs Otter.ai: Free Limits, Meeting Bots & Privacy',
    columns: ['Zip Captions', 'Otter.ai (otter.ai)'],
    rows: [
      {
        feature: 'Free Monthly Limit',
        values: [
          { status: 'yes', text: 'Unlimited minutes at $0' },
          { status: 'partial', text: '300 minutes/month on Basic Free plan' },
        ],
      },
      {
        feature: 'Free Per-Conversation Cap',
        values: [
          { status: 'yes', text: 'No session cutoff' },
          { status: 'partial', text: '30 minutes max per conversation on Free (90 min Pro, 4 hrs Business)' },
        ],
      },
      {
        feature: 'Paid Pricing',
        values: [
          { status: 'yes', text: 'Optional $5–$30 USD/mo Patreon Azure AI (5–25 hrs/mo)' },
          { status: 'no', text: 'Pro $8.33/user/mo annual ($16.99 monthly); Business $19.99/user/mo annual ($30 monthly)' },
        ],
      },
      {
        feature: 'Auto-Join Meeting Bot (Zoom/Teams/Meet)',
        values: [
          { status: 'no', text: 'Does not send a bot to join calendar calls' },
          { status: 'yes', text: 'Otter Assistant joins Zoom, Teams, and Google Meet automatically' },
        ],
      },
      {
        feature: 'Speaker Diarization & AI Summaries',
        values: [
          { status: 'no', text: 'No speaker labels, AI summaries, or action items inside the app' },
          { status: 'yes', text: 'Identifies speakers, writes AI summaries and action items' },
        ],
      },
      {
        feature: 'Searchable Cloud Archive & File Imports',
        values: [
          { status: 'no', text: 'No cloud transcript archive; live audio input only (local TXT/SRT/VTT export)' },
          { status: 'yes', text: 'Searchable cloud workspace plus MP3/MP4 imports (3 lifetime free; 10/mo Pro)' },
        ],
      },
      {
        feature: 'Live Room Broadcast & Projector View',
        values: [
          { status: 'yes', text: 'Full-screen projector mode, Lexend font, and Broadcast Room Code for any viewer' },
          { status: 'no', text: 'Designed as a note-taking feed, not an auditorium display or live caption board' },
        ],
      },
      {
        feature: 'OBS Studio & vMix Integration',
        values: [
          { status: 'yes', text: 'Native OBS 28+ WebSockets (CEA-608), Browser Source, vMix GT Titles & Stream Deck' },
          { status: 'no', text: 'No OBS WebSocket or vMix live title output' },
        ],
      },
      {
        feature: 'On-Device Translation',
        values: [
          { status: 'yes', text: 'Free 17 target languages via Browser Translator API (Chrome 138+ / Edge 148+)' },
          { status: 'no', text: 'Focused primarily on English/limited languages without free local 17-language captioning' },
        ],
      },
      {
        feature: 'Student Privacy & Zero Accounts',
        values: [
          { status: 'yes', text: 'No mandatory accounts; zero audio recording; transcripts stay local on-device' },
          { status: 'no', text: 'Requires user accounts; audio and transcripts stored in Otter cloud' },
        ],
      },
    ],
    chooseZipTitle: 'Choose Zip Captions When…',
    chooseZipPoints: [
      'Your class, church service, or town hall runs past 30 minutes or exceeds 300 minutes a month.',
      'You need readable live captions on a projector, student Chromebook, or livestream instead of post-meeting notes.',
      'Your school IT department forbids cloud recording bots and third-party accounts holding student audio.',
      'You export .SRT, .VTT, or .TXT files locally and never want transcripts stored on someone else’s servers.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'You want an automated bot to join your scheduled Zoom, Google Meet, or Microsoft Teams calls and email you a summary afterward.',
      'You need speaker-labeled meeting archives searchable across a sales, HR, or corporate team.',
      'You need to upload pre-recorded MP3, WAV, or MP4 podcast and interview files for offline batch transcription.',
      'You require SSO, SCIM provisioning, CRM integrations (Salesforce/HubSpot), or a HIPAA Enterprise add-on.',
    ],
    relatedSlugs: ['zip-captions-vs-ava', 'zip-captions-vs-zoom-teams-captions', 'zip-captions-vs-wordly', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Chromebook Classroom Captioning' },
      { slug: 'free-live-captions-for-municipalities', title: 'Free Captions for Municipalities' },
    ],
    testimonialIds: ['brian', 'katie', 'mia'],
    testimonialsHeading: 'From Schools & Users Who Need Live Access Over Cloud Bots',
    faqs: [
      {
        question: 'What are Otter.ai’s free plan limits compared to Zip Captions?',
        answer:
          'Otter.ai’s Basic Free plan limits you to 300 minutes per month, 30 minutes per conversation, 3 lifetime file imports, and access to your 25 most recent conversations. Zip Captions has no monthly minute limit and no per-session cutoff on its $0 Regular tier.',
      },
      {
        question: 'Can I upload an MP3 or MP4 file into Zip Captions like Otter.ai?',
        answer:
          'No. Zip Captions is a live captioning app for active microphones and audio interfaces. It does not accept uploaded audio or video files for batch transcription.',
      },
      {
        question: 'Can I summarize my Zip Captions transcript with AI afterward?',
        answer:
          'Yes, manually. When your session finishes, download the plain text (.txt) transcript straight from your browser memory and paste it into whichever approved summary tool your school or organization uses. Nothing is uploaded automatically.',
      },
      {
        question: 'Does Otter.ai support OBS Studio CEA-608 closed captions?',
        answer:
          'No. Otter.ai is designed for virtual meetings and cloud note-taking. For live streaming closed captions into OBS Studio (port 4455) or titles into vMix (port 8088), Zip Captions is built directly for that workflow.',
      },
    ],
  },

  fr: {
    slug: 'zip-captions-vs-otter',
    seoTitle: 'Zip Captions vs Otter.ai — Limite 30 min, confidentialité et direct | Solutions Zip',
    title: 'Zip Captions vs Otter.ai',
    description:
      'Otter.ai est conçu pour les comptes rendus de réunion automatisés, les résumés IA et l’archivage infonuagique. Zip Captions est conçu pour les salles en direct, le gratuit illimité sans coupure à 30 minutes, OBS/vMix et la confidentialité sans compte.',
    keywords:
      'Zip Captions vs Otter.ai, alternative Otter.ai gratuite illimitée, limite 30 minutes Otter, sous-titres classe sans bot, sous-titrage en direct gratuit',
    tableCaption: 'Zip Captions vs Otter.ai : limites gratuites, bots et confidentialité',
    columns: ['Zip Captions', 'Otter.ai (otter.ai)'],
    rows: [
      {
        feature: 'Quota mensuel gratuit',
        values: [
          { status: 'yes', text: 'Minutes illimitées à 0 $' },
          { status: 'partial', text: '300 minutes/mois sur le forfait Basic gratuit' },
        ],
      },
      {
        feature: 'Limite gratuite par session',
        values: [
          { status: 'yes', text: 'Aucune coupure automatique' },
          { status: 'partial', text: '30 min max en gratuit (90 min Pro, 4 h Business)' },
        ],
      },
      {
        feature: 'Tarifs payants',
        values: [
          { status: 'yes', text: 'Optionnel : 5 à 30 $ US/mois via Patreon (5 à 25 h Azure AI/mois)' },
          { status: 'no', text: 'Pro 8,33 $/util./mois annuel (16,99 $ mensuel) ; Business 19,99 $/util./mois annuel (30 $ mensuel)' },
        ],
      },
      {
        feature: 'Bot auto-rejoignant Zoom/Teams/Meet',
        values: [
          { status: 'no', text: 'Aucun bot qui se connecte automatiquement aux appels' },
          { status: 'yes', text: 'Otter Assistant rejoint vos réunions Zoom, Teams et Meet' },
        ],
      },
      {
        feature: 'Diarisation et résumés IA',
        values: [
          { status: 'no', text: 'Pas d’étiquettes locuteurs, résumés IA ni tâches dans l’appli' },
          { status: 'yes', text: 'Identifie les locuteurs et génère résumés et actions' },
        ],
      },
      {
        feature: 'Archives infonuagiques et import audio',
        values: [
          { status: 'no', text: 'Aucune archive nuage ; flux direct uniquement (export local TXT/SRT/VTT)' },
          { status: 'yes', text: 'Espace nuage interrogeable et import MP3/MP4 (3 gratuits à vie ; 10/mois Pro)' },
        ],
      },
      {
        feature: 'Diffusion en salle et mode projecteur',
        values: [
          { status: 'yes', text: 'Mode plein écran projecteur, police Lexend et code de salle Broadcast' },
          { status: 'no', text: 'Interface de prise de notes, pas un affichage d’auditorium' },
        ],
      },
      {
        feature: 'Intégration OBS Studio et vMix',
        values: [
          { status: 'yes', text: 'WebSockets OBS 28+ natifs (CEA-608), source navigateur, vMix et Stream Deck' },
          { status: 'no', text: 'Aucune sortie OBS WebSocket ni titre vMix' },
        ],
      },
      {
        feature: 'Traduction sur appareil',
        values: [
          { status: 'yes', text: '17 langues gratuites via Browser Translator API (Chrome 138+ / Edge 148+)' },
          { status: 'no', text: 'Orienté principalement anglais sans traduction locale gratuite en 17 langues' },
        ],
      },
      {
        feature: 'Confidentialité élèves et zéro compte',
        values: [
          { status: 'yes', text: 'Sans compte obligatoire ; aucun audio enregistré ; transcriptions locales' },
          { status: 'no', text: 'Comptes requis ; audio et transcriptions stockés dans le nuage Otter' },
        ],
      },
    ],
    chooseZipTitle: 'Choisissez Zip Captions si…',
    chooseZipPoints: [
      'Vos cours, sermons ou séances durent plus de 30 minutes ou dépassent 300 minutes par mois.',
      'Vous devez projeter des sous-titres lisibles en direct (ou sur Chromebook) plutôt que produire un compte rendu après coup.',
      'Votre service TI scolaire refuse les bots d’enregistrement infonuagiques et la création de comptes élèves.',
      'Vous souhaitez exporter localement en .SRT, .VTT ou .TXT sans héberger vos données chez un tiers.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Vous voulez qu’un bot rejoigne automatiquement vos réunions Zoom, Meet ou Teams pour envoyer un résumé par courriel.',
      'Vous avez besoin d’une bibliothèque d’équipe interrogeable avec identification des locuteurs et suivis IA.',
      'Vous devez transcrire des fichiers MP3, WAV ou MP4 préenregistrés (balados, entrevues).',
      'Votre entreprise exige SSO, SCIM, connecteurs CRM (Salesforce/HubSpot) ou une option HIPAA.',
    ],
    relatedSlugs: ['zip-captions-vs-ava', 'zip-captions-vs-zoom-teams-captions', 'zip-captions-vs-wordly', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Sous-titrage Chromebook en classe' },
      { slug: 'free-live-captions-for-municipalities', title: 'Sous-titrage pour conseils municipaux' },
    ],
    testimonialIds: ['brian', 'katie', 'mia'],
    testimonialsHeading: 'Des écoles et utilisateurs qui privilégient le direct sans bot',
    faqs: [
      {
        question: 'Quelles sont les limites gratuites d’Otter.ai face à Zip Captions ?',
        answer:
          'Le forfait gratuit Basic d’Otter.ai est limité à 300 minutes par mois, 30 minutes maximum par conversation, 3 imports de fichiers à vie et l’accès aux 25 dernières conversations. Zip Captions n’a aucune limite mensuelle ni coupure de durée sur son palier gratuit à 0 $.',
      },
      {
        question: 'Puis-je importer un fichier MP3 ou MP4 dans Zip Captions ?',
        answer:
          'Non. Zip Captions est un outil de sous-titrage en direct à partir d’un microphone ou d’une interface audio. Il ne traite pas les fichiers audio ou vidéo préenregistrés.',
      },
      {
        question: 'Puis-je résumer ma transcription Zip Captions avec une IA après le cours ?',
        answer:
          'Oui, manuellement. À la fin de la séance, téléchargez le fichier texte (.txt) depuis la mémoire locale du navigateur et copiez-le dans l’outil de synthèse approuvé par votre organisation. Rien n’est téléversé automatiquement.',
      },
      {
        question: 'Otter.ai envoie-t-il des sous-titres CEA-608 vers OBS Studio ?',
        answer:
          'Non. Otter.ai vise la prise de notes en visioconférence. Pour alimenter OBS Studio (port 4455) ou les titres GT de vMix (port 8088), Zip Captions est directement conçu pour ce flux.',
      },
    ],
  },
};
