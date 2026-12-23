import type { LandingPageData } from './types';

export const eslTranslationData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'esl-multilingual-classroom-translation',
    seoTitle: 'ESL & Multilingual Classroom Live Translation (Free, On-Device) | Zip Captions',
    title: 'ESL & Multilingual Classroom Live Translation',
    description:
      'Let newcomer students and visiting families translate live classroom captions into 17 target languages right on their Chromebook or laptop. Runs locally via Browser Translator API (desktop Chrome 138+ / Edge 148+) at $0.',
    keywords:
      'ESL live translation classroom free, ELL Chromebook translation, multilingual parent teacher night captions, Browser Translator API classroom, on-device school translation',
    heroNote:
      'Requires desktop Google Chrome 138+ or Microsoft Edge 148+ with a one-time local language model download. Not supported on mobile Safari or Firefox.',
    factsTitle: 'Multilingual Classroom Facts',
    facts: [
      { label: 'Translation Cost', value: '$0 free forever. Never consumes optional Patreon Azure AI hours.' },
      { label: 'Supported Browsers', value: 'Desktop Chrome 138+ and Edge 148+ (including modern Chromebooks). One-time local download.' },
      { label: 'Target Languages', value: '17 target languages translated locally on-device with zero third-party translation cloud.' },
      { label: 'Privacy Separation', value: 'Stage 1 audio uses Web Speech API (or optional Azure AI); Stage 2 text translation stays local.' },
    ],
    comparisonTable: {
      caption: 'Zip Captions On-Device Translation vs Wordly vs Zoom/Teams Translated Captions',
      columns: ['Zip Captions ($0)', 'Wordly (wordly.ai)', 'Zoom / Teams Paid Translation'],
      rows: [
        {
          feature: 'Cost for Schools & Families',
          values: [
            { status: 'yes', text: '$0 free forever (no per-student or per-minute fee)' },
            { status: 'no', text: 'Approx. $1,000–$1,500 USD per 10-hour annual pack' },
            { status: 'no', text: 'Zoom add-on (~$4.17–$5/user/mo); Teams Premium (~$10/user/mo) for organizer' },
          ],
        },
        {
          feature: 'Translation Runs On-Device',
          values: [
            { status: 'yes', text: '100% local inside desktop Chrome 138+ / Edge 148+' },
            { status: 'no', text: 'Cloud neural machine translation' },
            { status: 'no', text: 'Cloud translation in Zoom / Microsoft 365' },
          ],
        },
        {
          feature: 'Works on iPhone / iPad Safari',
          values: [
            { status: 'no', text: 'Browser Translator API unavailable on mobile Safari/iOS or Firefox' },
            { status: 'yes', text: 'Works in any mobile browser' },
            { status: 'yes', text: 'Works inside native iOS/Android meeting apps' },
          ],
        },
        {
          feature: 'Number of Target Languages',
          values: [
            { status: 'partial', text: '17 target languages' },
            { status: 'yes', text: '50–60+ attendee languages' },
            { status: 'yes', text: 'Dozens of cloud languages' },
          ],
        },
        {
          feature: 'Spoken Audio Translation (Voice)',
          values: [
            { status: 'no', text: 'Text captions only' },
            { status: 'yes', text: 'AI spoken audio output plus text' },
            { status: 'no', text: 'Text subtitles (human interpreter channels separate)' },
          ],
        },
        {
          feature: 'Saves Translated Text to Transcript',
          values: [
            { status: 'no', text: 'Only original-language transcript exports (.txt/.srt/.vtt)' },
            { status: 'yes', text: 'Multilingual post-session transcripts and summaries' },
            { status: 'partial', text: 'Depends on host plan and recording settings' },
          ],
        },
      ],
      note: 'Fact-checked December 2026. Check exact Chrome/Edge version on your school Chromebooks before rolling out to a newcomer cohort.',
    },
    featuresTitle: 'Practical Setup for ESL Teachers & Parent Nights',
    featuresSubtitle:
      'One teacher broadcasts the lesson; each student picks their own reading language locally.',
    features: [
      {
        title: 'One Broadcast Room, Multiple Languages',
        description:
          'Teacher shares one Broadcast Room Code. Student A reads English, Student B reads Spanish, and Student C reads Ukrainian or Arabic locally on their own desktop Chrome 138+ or Edge 148+ Chromebook.',
      },
      {
        title: 'Zero Student Accounts Needed',
        description:
          'Newcomer students and visiting parents during open house open the room URL directly without creating accounts or entering emails.',
      },
      {
        title: 'Keep Original Text Visible Alongside Translation',
        description:
          'Side-by-side or dual-language display helps ELL students connect spoken English vocabulary with their home language.',
      },
      {
        title: 'No Translation Cloud Retention',
        description:
          'Translated text never leaves the student’s computer, lowering exposure during sensitive parent-teacher conferences.',
      },
      {
        title: 'Works with Bilingual Azure AI Source Pairs',
        description:
          'If your teacher switches between two languages mid-sentence (en-US + es-US or en-US + fr-CA), optional paid Azure AI tiers handle concurrent recognition before local translation runs.',
      },
      {
        title: 'Pair with Lexend Font & Dark Mode',
        description:
          'Each student independently adjusts text size, line spacing, contrast, and Lexend font for easier reading.',
      },
    ],
    workflowTitle: 'Set Up Multilingual Classroom Translation in 3 Steps',
    workflowSubtitle: 'Verify Chrome 138+ or Edge 148+ on classroom devices first.',
    workflowSteps: [
      {
        title: 'Open the Classroom Room Code on Desktop Chrome/Edge',
        description:
          'Have students open your Broadcast Room Code URL on a desktop PC, Mac, or supported Chromebook running Chrome 138+ or Edge 148+.',
      },
      {
        title: 'Select Source & Target Language',
        description:
          'In Settings → Translation, turn on Live Translation, confirm the teacher’s spoken language, and pick the student’s target language from the 17 options.',
      },
      {
        title: 'Approve One-Time Local Model Download',
        description:
          'Wait a moment for the browser to download its local language pack once. After that, live captions translate directly on the device with zero fees.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Be honest about hardware and legal limits before promising translation at parent night:',
      points: [
        {
          scenario: 'Parents or students using iPhones, iPads, or Firefox',
          detail:
            'The Browser Translator API only runs on desktop Google Chrome 138+ and Microsoft Edge 148+. Mobile Safari, iOS devices, and Firefox can read original-language captions but cannot use on-device translation.',
        },
        {
          scenario: 'Languages outside the 17 target options or voice dubbing',
          detail:
            'If your school needs 50+ languages or spoken audio translation through earbuds, Wordly is built for that requirement.',
        },
        {
          scenario: 'Legal IEP meetings requiring a certified interpreter',
          detail:
            'Machine translation makes mistakes with idioms, legal terms, and tone. Never replace a qualified human interpreter during legally binding special-education, medical, or disciplinary meetings.',
        },
        {
          scenario: 'Needing exported translated transcripts',
          detail:
            'Zip Captions saves and exports original-language transcripts (.txt/.srt/.vtt) only; translated text is not written into the exported file.',
        },
      ],
    },
    video: {
      youtubeId: 'WVt2UjV5LFk',
      title: 'Zip Captions Real-Time Translation Walkthrough',
      description:
        'Step-by-step demonstration of turning on free on-device live caption translation in Google Chrome.',
      uploadDate: '2026-10-21',
    },
    media: {
      src: '/images/Translate Feature.gif',
      alt: 'Animated demonstration of live translated captions inside Zip Captions',
      caption: 'Live translated captions running locally via Browser Translator API inside Zip Captions.',
    },
    testimonialIds: ['katie', 'tracey', 'brian'],
    testimonialsHeading: 'From Educators & Assistive Technology Specialists',
    testimonialsSubheading: 'Why pairing live captions with accessible typography helps multilingual learners.',
    relatedTitle: 'Related Education & Translation Guides',
    relatedLinks: [
      {
        title: 'Chromebook Classroom Captioning',
        description: 'Zero-student-data privacy facts, PiP over Google Slides, and School DPA template.',
        url: '/zip-captions-for-classrooms',
      },
      {
        title: 'On-Device Live Translation Overview',
        description: 'Full two-stage privacy diagram explaining audio recognition vs local translation.',
        url: '/live-translation',
      },
      {
        title: 'Zip Captions vs Wordly',
        description: 'Honest comparison of $0 local text translation vs paid 50+ language voice translation.',
        url: '/zip-captions-vs-wordly',
      },
      {
        title: 'Zip Captions vs Zoom & Teams',
        description: 'Compare $0 local translation against Zoom add-ons and Teams Premium licensing.',
        url: '/zip-captions-vs-zoom-teams-captions',
      },
    ],
    faqs: [
      {
        question: 'Which devices support free on-device translation in Zip Captions?',
        answer:
          'Desktop laptops, PCs, Macs, and Chromebooks running Google Chrome 138+ or Microsoft Edge 148+. Mobile Safari/iOS and Firefox do not support the Browser Translator API yet, though they can still view standard same-language Broadcast captions.',
      },
      {
        question: 'Does live translation use up paid Azure AI hours?',
        answer:
          'No. On-device translation runs locally inside the browser at $0 on every tier, including the Regular free tier.',
      },
      {
        question: 'Are translated captions exported when I download the transcript?',
        answer:
          'No. Only the original spoken-language transcript is saved locally and exported to .TXT, .SRT, or .VTT. Translated text stays ephemeral on screen.',
      },
      {
        question: 'Is speech recognition also offline?',
        answer:
          'No. Stage 1 (audio to text) still needs internet via your browser’s Web Speech API or optional Azure AI. Only Stage 2 (text to translated text) executes locally on-device once the language pack is downloaded.',
      },
    ],
    ctaTitle: 'Test On-Device Translation on One Classroom Laptop',
    ctaDescription:
      'Open zipcaptions.app in desktop Chrome 138+ or Edge 148+, pick a target language, and check accuracy before parent night.',
  },

  fr: {
    slug: 'esl-multilingual-classroom-translation',
    seoTitle: 'Traduction en direct pour classes d’accueil, FLS et multilingues | Zip Captions',
    title: 'Traduction en direct pour classes d’accueil, FLS et classes multilingues',
    description:
      'Permettez aux élèves allophones et aux familles en visite de traduire les sous-titres de cours dans 17 langues directement sur leur Chromebook ou portable. Exécution locale via Browser Translator API (Chrome 138+ / Edge 148+) à 0 $.',
    keywords:
      'traduction en direct classe accueil, accessibilité classe Chromebook allophones, sous-titres FLS FLE gratuit, traduction rencontre parents gratuit, Browser Translator API éducation',
    heroNote:
      'Nécessite Google Chrome 138+ ou Microsoft Edge 148+ sur ordinateur avec un téléchargement unique du module local. Non pris en charge sur Safari mobile ni Firefox.',
    factsTitle: 'Faits clés pour les classes multilingues',
    facts: [
      { label: 'Coût traduction', value: '0 $ gratuit à vie. Ne consomme jamais d’heures Azure AI optionnelles.' },
      { label: 'Navigateurs', value: 'Chrome 138+ et Edge 148+ sur ordinateur (incluant Chromebooks compatibles).' },
      { label: 'Langues cibles', value: '17 langues traduites localement sans serveur de traduction tiers.' },
      { label: 'Confidentialité', value: 'Étape 1 audio : Web Speech API (ou Azure AI optionnel). Étape 2 texte : 100 % local.' },
    ],
    comparisonTable: {
      caption: 'Traduction locale Zip Captions vs Wordly vs Zoom / Teams',
      columns: ['Zip Captions (0 $)', 'Wordly (wordly.ai)', 'Zoom / Teams (payant)'],
      rows: [
        {
          feature: 'Coût pour écoles et familles',
          values: [
            { status: 'yes', text: '0 $ gratuit à vie (sans frais par élève ni par minute)' },
            { status: 'no', text: 'Env. 1 000–1 500 $ US pour 10 heures par an' },
            { status: 'no', text: 'Option Zoom (~4,17–5 $/util./mois) ; Teams Premium (~10 $/util./mois)' },
          ],
        },
        {
          feature: 'Traduction exécutée en local',
          values: [
            { status: 'yes', text: '100 % locale dans Chrome 138+ / Edge 148+ (ordinateur)' },
            { status: 'no', text: 'Traduction automatique infonuagique' },
            { status: 'no', text: 'Traduction infonuagique Zoom / Microsoft 365' },
          ],
        },
        {
          feature: 'Compatible iPhone / iPad Safari',
          values: [
            { status: 'no', text: 'Browser Translator API indisponible sur Safari mobile/iOS et Firefox' },
            { status: 'yes', text: 'Fonctionne sur tout navigateur mobile' },
            { status: 'yes', text: 'Fonctionne dans les applis iOS/Android' },
          ],
        },
        {
          feature: 'Nombre de langues cibles',
          values: [
            { status: 'partial', text: '17 langues cibles' },
            { status: 'yes', text: '50 à 60+ langues' },
            { status: 'yes', text: 'Plusieurs dizaines de langues' },
          ],
        },
        {
          feature: 'Traduction audio vocale (voix)',
          values: [
            { status: 'no', text: 'Sous-titres texte uniquement' },
            { status: 'yes', text: 'Audio synthétisé IA et texte' },
            { status: 'no', text: 'Sous-titres texte (interprètes humains séparés)' },
          ],
        },
        {
          feature: 'Export du texte traduit',
          values: [
            { status: 'no', text: 'Seule la langue originale s’exporte (.txt/.srt/.vtt)' },
            { status: 'yes', text: 'Transcriptions et résumés multilingues' },
            { status: 'partial', text: 'Selon le forfait et les réglages hôte' },
          ],
        },
      ],
      note: 'Faits vérifiés en décembre 2026. Vérifiez la version de Chrome/Edge sur vos Chromebooks avant une soirée parents ou un atelier.',
    },
    featuresTitle: 'Mise en place concrète en classe d’accueil et FLS',
    featuresSubtitle:
      'L’enseignant diffuse un seul flux ; chaque élève choisit sa langue localement.',
    features: [
      {
        title: 'Un code de salle, plusieurs langues',
        description:
          'L’élève A lit en français, l’élève B en espagnol et l’élève C en ukrainien ou en arabe sur son propre Chromebook Chrome 138+ ou Edge 148+.',
      },
      {
        title: 'Aucun compte élève ou parent requis',
        description:
          'Les nouveaux arrivants et les parents invités ouvrent directement l’URL du code de salle sans créer de profil.',
      },
      {
        title: 'Langue originale et traduction côte à côte',
        description:
          'L’affichage bilingue aide les élèves FLS/FLE à relier le vocabulaire parlé en classe à leur langue d’origine.',
      },
      {
        title: 'Aucune rétention infonuagique de traduction',
        description:
          'Le texte traduit ne quitte pas l’ordinateur de l’utilisateur, limitant l’exposition lors des rencontres parents-enseignants.',
      },
      {
        title: 'Compatible avec Azure AI bilingue (fr-CA + en-US)',
        description:
          'Pour un enseignant qui alterne entre le français et l’anglais dans la même phrase, les paliers Azure AI optionnels gèrent la reconnaissance bilingue avant la traduction locale.',
      },
      {
        title: 'Police Lexend et contraste personnel',
        description:
          'Chaque élève ajuste la taille, l’interligne, le contraste et la police Lexend sans changer l’écran principal.',
      },
    ],
    workflowTitle: 'Activer la traduction en classe en 3 étapes',
    workflowSubtitle: 'Vérifiez d’abord que les ordinateurs exécutent Chrome 138+ ou Edge 148+.',
    workflowSteps: [
      {
        title: 'Ouvrir le code de salle sur Chrome/Edge ordinateur',
        description:
          'Les élèves accèdent à l’URL de diffusion sur un PC, Mac ou Chromebook équipé de Chrome 138+ ou Edge 148+.',
      },
      {
        title: 'Choisir la langue parlée et la langue cible',
        description:
          'Dans Réglages → Traduction, activez la traduction en direct et sélectionnez l’une des 17 langues cibles.',
      },
      {
        title: 'Télécharger le modèle local une seule fois',
        description:
          'Acceptez le téléchargement unique du module de langue dans le navigateur. Les sous-titres se traduisent ensuite localement à 0 $.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Vérifiez ces limites matérielles et légales avant d’annoncer la traduction à une réunion de parents :',
      points: [
        {
          scenario: 'Parents ou élèves sur iPhone, iPad ou Firefox',
          detail:
            'L’API Browser Translator fonctionne uniquement sur Chrome 138+ et Edge 148+ pour ordinateur. Safari mobile, iOS et Firefox affichent la langue originale mais pas la traduction locale.',
        },
        {
          scenario: 'Langues hors des 17 options ou doublage vocal',
          detail:
            'Si votre école exige plus de 50 langues ou une voix traduite dans des écouteurs, Wordly répond mieux à ce besoin.',
        },
        {
          scenario: 'Rencontres légales de plan d’intervention avec interprète',
          detail:
            'La traduction automatique commet des erreurs sur les expressions et termes officiels. Ne remplacez jamais un interprète certifié lors d’une rencontre formelle ou médicale.',
        },
        {
          scenario: 'Besoin d’exporter une transcription traduite',
          detail:
            'Zip Captions sauvegarde et exporte uniquement le texte dans la langue parlée d’origine (.txt/.srt/.vtt).',
        },
      ],
    },
    video: {
      youtubeId: 'WVt2UjV5LFk',
      title: 'Démonstration de traduction en direct Zip Captions',
      description:
        'Activation étape par étape de la traduction locale gratuite dans Google Chrome.',
      uploadDate: '2026-10-21',
    },
    media: {
      src: '/images/Translate Feature.gif',
      alt: 'Démonstration animée de la traduction en direct dans Zip Captions',
      caption: 'Sous-titres traduits en direct localement via Browser Translator API.',
    },
    testimonialIds: ['katie', 'tracey', 'brian'],
    testimonialsHeading: 'Retours d’éducateurs et spécialistes en technologies d’assistance',
    testimonialsSubheading: 'Pourquoi combiner sous-titres et lisibilité soutient les apprenants multilingues.',
    relatedTitle: 'Guides éducation et traduction associés',
    relatedLinks: [
      {
        title: 'Accessibilité classe Chromebook',
        description: 'Faits de confidentialité zéro donnée élève, PiP et modèle DPA scolaire.',
        url: '/fr/zip-captions-for-classrooms',
      },
      {
        title: 'Traduction en direct sur appareil',
        description: 'Schéma détaillé en deux étapes séparant reconnaissance audio et traduction locale.',
        url: '/fr/live-translation',
      },
      {
        title: 'Zip Captions vs Wordly',
        description: 'Traduction texte locale gratuite vs traduction vocale payante en 50+ langues.',
        url: '/fr/zip-captions-vs-wordly',
      },
      {
        title: 'Zip Captions vs Zoom et Teams',
        description: 'Comparer 0 $ local aux options payantes Zoom et Teams Premium.',
        url: '/fr/zip-captions-vs-zoom-teams-captions',
      },
    ],
    faqs: [
      {
        question: 'Quels appareils prennent en charge la traduction locale gratuite ?',
        answer:
          'Les ordinateurs PC, Mac et Chromebooks exécutant Google Chrome 138+ ou Microsoft Edge 148+. Safari mobile/iOS et Firefox ne gèrent pas encore l’API Browser Translator, mais permettent de lire les sous-titres dans la langue d’origine.',
      },
      {
        question: 'La traduction consomme-t-elle mes heures Azure AI payantes ?',
        answer:
          'Non. Elle s’exécute localement dans le navigateur à 0 $ sur tous les forfaits, y compris le mode gratuit.',
      },
      {
        question: 'Le texte traduit est-il inclus dans l’export TXT/SRT/VTT ?',
        answer:
          'Non. Seule la transcription dans la langue parlée d’origine est enregistrée localement et exportable.',
      },
      {
        question: 'La reconnaissance vocale fonctionne-t-elle aussi hors ligne ?',
        answer:
          'Non. L’étape 1 (audio vers texte) requiert toujours Internet via Web Speech API ou Azure AI optionnel. Seule l’étape 2 (texte vers texte traduit) reste entièrement locale après téléchargement du module.',
      },
    ],
    ctaTitle: 'Testez la traduction locale sur un portable de classe',
    ctaDescription:
      'Ouvrez zipcaptions.app dans Chrome 138+ ou Edge 148+ (ordinateur), choisissez une langue cible et vérifiez le rendu.',
  },
};
