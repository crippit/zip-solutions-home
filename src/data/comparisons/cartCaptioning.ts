import type { ComparisonPageData } from './types';

export const cartCaptioningData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'zip-captions-vs-cart-captioning',
    seoTitle: 'Zip Captions vs Human CART Captioning — Honest Accuracy & Cost Guide | Zip Solutions',
    title: 'Zip Captions vs Human CART Captioners',
    description:
      'Automated captions are free and instant, but they are not equivalent to a certified human CART stenographer. Here is when automated speech-to-text works well and when you must hire human CART.',
    keywords:
      'Zip Captions vs CART captioning, automated captions vs human CART, CART stenographer cost, ADA live captioning requirements, AI vs human captioning accuracy',
    tableCaption: 'Zip Captions (Automated ASR) vs Certified Human CART Stenographer',
    columns: ['Zip Captions ($0 / Optional AI)', 'Certified Human CART'],
    rows: [
      {
        feature: 'Hourly Cost',
        values: [
          { status: 'yes', text: '$0 free forever core; optional $5–$30 USD/mo Azure AI packs (5–25 hrs)' },
          { status: 'no', text: 'Typically $120–$200+ USD/hr (often with 1-hour minimums)' },
        ],
      },
      {
        feature: 'Booking Lead Time',
        values: [
          { status: 'yes', text: 'Instant. Open browser and click Start.' },
          { status: 'no', text: 'Days or weeks of advance scheduling required' },
        ],
      },
      {
        feature: 'Verbatim Accuracy',
        values: [
          { status: 'partial', text: 'Strong in clean single-speaker mic audio; drops with echo, accents, or cross-talk' },
          { status: 'yes', text: 'Typically 98–99%+ human-verified verbatim accuracy' },
        ],
      },
      {
        feature: 'Legal / Court / High-Stakes ADA Compliance',
        values: [
          { status: 'no', text: 'Not certified for courtrooms, depositions, or legal mandates requiring CART' },
          { status: 'yes', text: 'Meets formal court, legislative, and ADA/AODA verbatim standards' },
        ],
      },
      {
        feature: 'Overlapping Speakers & Panel Cross-Talk',
        values: [
          { status: 'no', text: 'Struggles when multiple voices overlap without separate close mics' },
          { status: 'yes', text: 'Human stenographers filter cross-talk and add speaker change markers (>>)' },
        ],
      },
      {
        feature: 'Unfamiliar Acronyms & Medical/Legal Terms',
        values: [
          { status: 'partial', text: 'No custom dictionary upload on free tier; Azure AI helps with technical speech' },
          { status: 'yes', text: 'Stenographer preps custom agenda, names, and jargon before showtime' },
        ],
      },
      {
        feature: 'Broadcast Sharing & OBS / vMix',
        values: [
          { status: 'yes', text: 'Built-in Broadcast Room Code, OBS 28+ WebSockets (CEA-608), vMix GT Titles' },
          { status: 'partial', text: 'Available via StreamText or hardware/encoder feeds depending on provider' },
        ],
      },
      {
        feature: 'Privacy & Local Transcript Control',
        values: [
          { status: 'yes', text: 'Zero audio recording on Zip servers; transcripts stay local on-device' },
          { status: 'partial', text: 'Governed by signed vendor NDA and agency retention policy' },
        ],
      },
    ],
    chooseZipTitle: 'Choose Zip Captions When…',
    chooseZipPoints: [
      'The alternative is zero captions because there is no budget or lead time to book a stenographer.',
      'You have a clean close-range microphone on one primary speaker (classroom teacher, preacher, panel host, streamer).',
      'You run spontaneous daily meetings, office hours, or small community events that do not carry legal verbatim mandates.',
      'You want to combine free everyday access now while reserving CART budget for flagship annual conferences or formal hearings.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'A deaf student, employee, or attendee formally requests certified human CART as a legal accommodation (ADA, AODA, Quebec Charter, or IEP). Do not substitute automated ASR without consent.',
      'The setting is a courtroom, deposition, medical diagnosis consultation, or high-stakes examination where a misheard word carries real harm.',
      'Multiple speakers regularly talk over each other around a large table with only one room microphone.',
      'You are captioning a scripted play, musical, or opera with singing over live music (use manual live-cued surtitles instead).',
    ],
    relatedSlugs: ['zip-captions-vs-ava', 'zip-captions-vs-wordly', 'web-captioner-alternative', 'zip-captions-vs-zoom-teams-captions'],
    relatedUseCases: [
      { slug: 'community-theater-auditorium-surtitles', title: 'Community Theater & Auditorium Surtitles' },
      { slug: 'free-live-captions-for-municipalities', title: 'Free Captions for Municipalities' },
    ],
    testimonialIds: ['tracey', 'brian', 'hadley'],
    testimonialsHeading: 'Honest Perspectives on Everyday Access vs Formal Accommodations',
    faqs: [
      {
        question: 'Can automated captions legally replace a requested CART provider?',
        answer:
          'No. When a deaf or hard-of-hearing participant has a formal accommodation requiring certified human CART under the ADA, AODA, or an IEP, automated speech-to-text is not an equivalent legal substitute unless the participant explicitly agrees to it.',
      },
      {
        question: 'Why do automatic captions struggle with panel discussions?',
        answer:
          'Speech recognition models process audio as a single combined stream. When two panelists talk at once, cough into a mic, or speak far from a tabletop mic, word errors spike and there are no ">>" speaker-change markers. A trained human stenographer handles those shifts far better.',
      },
      {
        question: 'How should a school or nonprofit budget between Zip Captions and CART?',
        answer:
          'Use free Zip Captions for everyday access where no captions existed before (lectures with clear lapel mics, casual workshops, church livestreams). Save your CART budget for formal legal accommodations, noisy multi-speaker boards, and high-stakes medical or academic events.',
      },
      {
        question: 'Does Zip Solutions offer managed human-supported captioning or surtitles?',
        answer:
          'Yes. For conferences needing dedicated engineering support, bilingual vocabulary preparation, or manually cued scripted theatre surtitles, request a quote at /live-event-quotes.',
      },
    ],
  },

  fr: {
    slug: 'zip-captions-vs-cart-captioning',
    seoTitle: 'Zip Captions vs sténotypie CART humaine — Guide honnête | Solutions Zip',
    title: 'Zip Captions vs sténotypie CART humaine',
    description:
      'Le sous-titrage automatique est gratuit et immédiat, mais il ne remplace pas un sténotypiste humain certifié CART. Voici dans quels cas l’automatique suffit et quand il faut absolument engager un humain.',
    keywords:
      'Zip Captions vs CART, sous-titrage automatique vs sténotypie humaine, tarif sténotypiste CART, précision sous-titres IA vs humain, accommodement sourds',
    tableCaption: 'Zip Captions (ASR automatique) vs sténotypiste humain certifié CART',
    columns: ['Zip Captions (0 $ / IA optionnelle)', 'Sténotypie humaine CART'],
    rows: [
      {
        feature: 'Tarif horaire',
        values: [
          { status: 'yes', text: '0 $ gratuit à vie ; paliers Azure AI optionnels 5–30 $ US/mois (5–25 h)' },
          { status: 'no', text: 'Généralement 120–200 $+ US/h (souvent avec facturation minimale de 1 h)' },
        ],
      },
      {
        feature: 'Délai de réservation',
        values: [
          { status: 'yes', text: 'Immédiat. Ouvrez le navigateur et cliquez sur Démarrer.' },
          { status: 'no', text: 'Réservation plusieurs jours ou semaines à l’avance' },
        ],
      },
      {
        feature: 'Exactitude mot à mot',
        values: [
          { status: 'partial', text: 'Bonne avec un micro proche et un seul orateur ; chute avec écho ou chevauchements' },
          { status: 'yes', text: 'Typiquement 98–99 %+ vérifiée par un humain en direct' },
        ],
      },
      {
        feature: 'Tribunaux / conformité juridique stricte',
        values: [
          { status: 'no', text: 'Non certifié pour les audiences judiciaires ni les mandats exigeant le CART' },
          { status: 'yes', text: 'Répond aux normes judiciaires, législatives et ADA/AODA' },
        ],
      },
      {
        feature: 'Voix superposées et débats animés',
        values: [
          { status: 'no', text: 'Peine lorsque plusieurs voix se chevauchent sans micros distincts' },
          { status: 'yes', text: 'Le sténotypiste filtre les échanges croisés et indique les changements (>>)' },
        ],
      },
      {
        feature: 'Sigles rares et termes médicaux/juridiques',
        values: [
          { status: 'partial', text: 'Pas d’import de dictionnaire en gratuit ; Azure AI aide sur le jargon technique' },
          { status: 'yes', text: 'Préparation préalable du lexique, des noms propres et de l’ordre du jour' },
        ],
      },
      {
        feature: 'Diffusion en salle et OBS / vMix',
        values: [
          { status: 'yes', text: 'Code de salle Broadcast, WebSockets OBS 28+ (CEA-608), titres GT vMix' },
          { status: 'partial', text: 'Disponible via StreamText ou encodeur selon le prestataire' },
        ],
      },
      {
        feature: 'Confidentialité et contrôle local',
        values: [
          { status: 'yes', text: 'Aucun enregistrement audio sur nos serveurs ; transcriptions locales' },
          { status: 'partial', text: 'Encadré par une entente de confidentialité signée avec l’agence' },
        ],
      },
    ],
    chooseZipTitle: 'Choisissez Zip Captions si…',
    chooseZipPoints: [
      'L’alternative serait zéro sous-titre par manque de budget ou de délai pour réserver un sténotypiste.',
      'Vous captez un orateur principal avec un micro de proximité (enseignant, pasteur, conférencier, streamer).',
      'Il s’agit de rencontres quotidiennes spontanées ou d’activités communautaires sans obligation de procès-verbal mot à mot.',
      'Vous offrez un accès quotidien gratuit tout en réservant le budget CART aux événements majeurs ou audiences formelles.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Une personne sourde ou malentendante a officiellement demandé un service humain CART à titre d’accommodement formel. Ne remplacez pas le CART par de l’automatique sans son accord.',
      'Il s’agit d’un tribunal, d’une déposition, d’un diagnostic médical critique ou d’un examen officiel où une erreur de transcription entraîne un préjudice réel.',
      'Plusieurs intervenants parlent en même temps autour d’une grande table avec un seul micro d’ambiance.',
      'Vous sous-titrez une pièce de théâtre, une comédie musicale ou un opéra chanté sur musique (utilisez plutôt des surtitres manuels synchronisés au texte).',
    ],
    relatedSlugs: ['zip-captions-vs-ava', 'zip-captions-vs-wordly', 'web-captioner-alternative', 'zip-captions-vs-zoom-teams-captions'],
    relatedUseCases: [
      { slug: 'community-theater-auditorium-surtitles', title: 'Surtitrage théâtre communautaire et auditorium' },
      { slug: 'free-live-captions-for-municipalities', title: 'Sous-titrage pour conseils municipaux' },
    ],
    testimonialIds: ['tracey', 'brian', 'hadley'],
    testimonialsHeading: 'Regards honnêtes sur l’accès quotidien vs les accommodements formels',
    faqs: [
      {
        question: 'Le sous-titrage automatique peut-il remplacer légalement un sténotypiste CART ?',
        answer:
          'Non. Lorsqu’un accommodement officiel exige un service humain CART certifié (loi, plan d’intervention scolaire ou décision d’accessibilité), la reconnaissance vocale automatique ne constitue pas un substitut équivalent sans l’accord explicite de la personne concernée.',
      },
      {
        question: 'Pourquoi les sous-titres automatiques peinent-ils lors d’une table ronde ?',
        answer:
          'Les moteurs automatiques traitent l’audio comme un flux unique. Si deux personnes parlent simultanément ou loin du micro, le taux d’erreur grimpe et il n’y a pas de marqueur « >> » de changement de locuteur.',
      },
      {
        question: 'Comment répartir son budget entre Zip Captions et le CART ?',
        answer:
          'Déployez Zip Captions gratuitement là où aucun sous-titrage n’existait (cours magistraux au micro-cravate, ateliers courants, cultes filmés). Réservez votre budget CART aux accommodements obligatoires, débats multi-intervenants et contextes médicaux ou juridiques critiques.',
      },
      {
        question: 'Solutions Zip propose-t-il des services humains ou des surtitres de théâtre ?',
        answer:
          'Oui. Pour les colloques exigeant un technicien dédié ou le surtitrage manuel de pièces de théâtre selon le script, demandez une soumission sur /fr/live-event-quotes.',
      },
    ],
  },
};
