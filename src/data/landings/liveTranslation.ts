import type { LandingPageData } from './types';

export const liveTranslationData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'live-translation',
    seoTitle: 'Free On-Device Live Caption Translation (Chrome 138+ / Edge 148+) | Zip Captions',
    title: 'Free Real-Time Live Caption Translation — On-Device & Private',
    description:
      'Translate live captions into 17 target languages right inside your browser using the Browser Translator API (desktop Chrome 138+ / Edge 148+). Clear separation between audio recognition and local text translation.',
    keywords:
      'Browser Translator API live captions, on-device live caption translation, Chrome 138 live translation, Edge 148 Translator API, free real-time caption translation',
    heroNote:
      'Desktop Google Chrome 138+ and Microsoft Edge 148+ only. 17 target languages. One-time local model download. $0 per-minute translation fees.',
    factsTitle: 'On-Device Translation Facts',
    facts: [
      { label: 'Translation Engine', value: 'Built-in Browser Translator API running locally on your computer, not a third-party translation cloud.' },
      { label: 'Supported Browsers', value: 'Desktop Chrome 138+ and Edge 148+ after one-click local language pack download.' },
      { label: 'Target Languages', value: '17 target languages at $0 with no minute caps.' },
      { label: 'Audio vs Text', value: 'Audio uses Web Speech API (or optional Azure AI). Text translation stays 100% on-device.' },
    ],
    privacyStages: {
      heading: 'How Privacy Works: Audio Recognition vs On-Device Translation',
      subheading:
        'We keep the two processing stages distinct so IT reviewers know exactly where data travels.',
      stages: [
        {
          label: 'Stage 1 · Audio → Text',
          badgeText: 'Transient Speech Recognition',
          title: 'Browser Web Speech API (or Optional Azure AI)',
          body:
            'Spoken audio turns into live text via your browser’s Web Speech API (Chrome, Edge, Safari) or, if you opt into a paid tier, US-hosted Microsoft Azure AI. Zip Solutions never records or stores voice audio, and saved transcripts stay encrypted locally in the browser.',
        },
        {
          label: 'Stage 2 · Text → Translated Text',
          badgeText: '100% On-Device · Zero Cloud',
          title: 'Browser Translator API (Chrome 138+ / Edge 148+)',
          body:
            'Once caption text appears, translation runs locally inside desktop Chrome 138+ or Edge 148+ using downloaded on-device language packs. Translated text never goes to a third-party server and is not written into exported transcripts.',
        },
      ],
    },
    featuresTitle: 'Why On-Device Translation Cuts Barriers',
    featuresSubtitle:
      'Many platforms charge per-seat add-ons for translated captions. Running the model in Chrome/Edge keeps it free.',
    features: [
      {
        title: 'Zero Paywalls or Minute Caps',
        description:
          'Available on the $0 Regular tier with no credit card, no subscription, and no per-language surcharges.',
      },
      {
        title: 'Classrooms & Parent-Teacher Nights',
        description:
          'Newcomer students and visiting families read live speech in their own language on a Chromebook or desktop laptop.',
      },
      {
        title: 'Broadcast Room Code Friendly',
        description:
          'Pair one shared Broadcast Room Code with each viewer’s local Browser Translator API so everyone reads their chosen language independently.',
      },
      {
        title: 'Fast After One-Time Download',
        description:
          'Download the language pack once in Chrome/Edge. Translated text updates locally without extra API round-trips.',
      },
      {
        title: 'Zero Third-Party Translation Retention',
        description:
          'Useful for sensitive parent meetings, clinic intake, or municipal sessions where translated text should stay on the local machine.',
      },
      {
        title: 'Pairs with Bilingual Azure AI',
        description:
          'If a speaker alternates between en-US + fr-CA or en-US + es-US, optional Azure AI tiers handle simultaneous bilingual recognition before local translation runs.',
      },
    ],
    workflowTitle: 'Turn On Live Translation in 3 Steps',
    workflowSubtitle: 'No browser flags or admin installs needed on supported desktop browsers.',
    workflowSteps: [
      {
        title: 'Open Chrome 138+ or Edge 148+ (Desktop)',
        description:
          'Visit zipcaptions.app on a PC, Mac, or supported Chromebook running desktop Chrome 138+ or Edge 148+.',
      },
      {
        title: 'Pick Source & Target Languages',
        description:
          'Select the spoken language and pick one of the 17 target languages inside Settings → Translation.',
      },
      {
        title: 'Download the Local Pack Once',
        description:
          'Approve the one-time browser language download. From then on, text translates locally with zero cloud fees.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Check these technical boundaries before choosing on-device translation:',
      points: [
        {
          scenario: 'Mobile Safari, iOS devices, or Firefox viewers',
          detail:
            'The Browser Translator API only runs on desktop Chrome 138+ and Edge 148+. Other browsers can still view original-language captions but cannot translate on-device.',
        },
        {
          scenario: 'More than 17 languages or spoken audio dubbing',
          detail:
            'If attendees need 50+ languages or synthesized voice translation through earbuds, Wordly is built for that job.',
        },
        {
          scenario: 'Exporting translated transcripts',
          detail:
            'Translated text is ephemeral on screen and is not saved into exported .TXT, .SRT, or .VTT files.',
        },
        {
          scenario: 'Fully offline room with no internet',
          detail:
            'Stage 1 speech recognition (audio to text) still requires internet. Only Stage 2 (text translation) runs locally.',
        },
      ],
    },
    video: {
      youtubeId: 'WVt2UjV5LFk',
      title: 'Zip Captions Real-Time Translation Walkthrough',
      description:
        'Watch how to turn on free, on-device live caption translation inside Google Chrome.',
      uploadDate: '2026-10-21',
    },
    media: {
      src: '/images/Translate Feature.gif',
      alt: 'Animated demonstration of real-time live caption translation inside Zip Captions',
      caption: 'Live translated captions running locally in the browser inside Zip Captions.',
    },
    founderQuotes: [
      {
        quote:
          'True accessibility means removing both communication barriers and financial barriers. By harnessing Chrome’s On-Device AI, we can give teachers, students, and organizations unlimited real-time translation without charging them a dime, while keeping their data private and right on their own device.',
        author: 'Chris Webb',
        role: 'CEO & Co-Founder, Zip Solutions',
        avatar: '/images/Chris_Circle.png',
      },
      {
        quote: "We're building equity for our community, not for shareholders.",
        author: 'James Petersen',
        role: 'CTO & Co-Founder, Zip Solutions',
        avatar: '/images/James_Circle.png',
      },
    ],
    testimonialIds: ['tracey', 'katie', 'mia'],
    testimonialsHeading: 'Accessibility Advocates on Inclusive Communication',
    testimonialsSubheading: 'Feedback from educators and everyday accessibility users.',
    relatedTitle: 'Related Guides & Comparisons',
    relatedLinks: [
      {
        title: 'ESL & Multilingual Classroom Translation',
        description: 'Practical Chromebook setup for ELL students and parent-teacher nights.',
        url: '/esl-multilingual-classroom-translation',
      },
      {
        title: 'Zip Captions vs Wordly',
        description: 'Compare $0 local 17-language text translation against paid 50+ language voice dubbing.',
        url: '/zip-captions-vs-wordly',
      },
      {
        title: 'Zip Captions vs Google Live Caption',
        description: 'Compare shared room translation with built-in solo media captions.',
        url: '/zip-captions-vs-google-live-caption',
      },
      {
        title: 'Pricing & Optional AI Tiers',
        description: 'Review $0 free translation vs optional Azure AI transcription for bilingual pairs.',
        url: '/pricing',
      },
    ],
    faqs: [
      {
        question: 'Which browsers support on-device live translation in Zip Captions?',
        answer:
          'Desktop Google Chrome 138+ and Microsoft Edge 148+. Other browsers and mobile devices can still view standard same-language captions.',
      },
      {
        question: 'Is speech recognition also 100% offline/on-device?',
        answer:
          'No. Stage 1 (audio to text) runs through your browser’s Web Speech API or optional US-hosted Azure AI. Stage 2 (text to translated text) executes locally on-device using the Browser Translator API.',
      },
      {
        question: 'Does live translation cost extra or burn Patreon AI hours?',
        answer:
          'No. It is $0 on every tier, including the Regular free tier.',
      },
      {
        question: 'How many target languages are supported?',
        answer:
          '17 target languages after a one-time local language model download.',
      },
    ],
    ctaTitle: 'Try Free On-Device Live Translation Now',
    ctaDescription:
      'Open zipcaptions.app in desktop Chrome 138+ or Edge 148+, pick a language pair, and test it privately.',
  },

  fr: {
    slug: 'live-translation',
    seoTitle: 'Traduction de sous-titres en direct sur appareil (Chrome 138+ / Edge 148+) | Zip Captions',
    title: 'Traduction de sous-titres en direct — locale et gratuite',
    description:
      'Traduisez les sous-titres en direct dans 17 langues cibles directement dans votre navigateur grâce à Browser Translator API (Chrome 138+ / Edge 148+ ordinateur). Séparation claire entre reconnaissance vocale et traduction locale.',
    keywords:
      'Browser Translator API sous-titres, traduction sous-titres locale, Chrome 138 traduction en direct, Edge 148 Translator API, traduction temps réel gratuite',
    heroNote:
      'Chrome 138+ et Edge 148+ sur ordinateur uniquement. 17 langues cibles. Téléchargement unique local. 0 $ de frais à la minute.',
    factsTitle: 'Faits clés sur la traduction locale',
    facts: [
      { label: 'Moteur', value: 'Browser Translator API intégré, exécuté localement sur votre ordinateur.' },
      { label: 'Navigateurs', value: 'Chrome 138+ et Edge 148+ (ordinateur) après téléchargement local unique.' },
      { label: 'Langues cibles', value: '17 langues cibles gratuites sans plafond de minutes.' },
      { label: 'Audio vs texte', value: 'Audio via Web Speech API (ou Azure AI optionnel). Traduction texte 100 % locale.' },
    ],
    privacyStages: {
      heading: 'Confidentialité : reconnaissance vocale vs traduction locale',
      subheading:
        'Deux étapes distinctes pour permettre aux équipes TI de savoir exactement où circulent les données.',
      stages: [
        {
          label: 'Étape 1 · Audio → Texte',
          badgeText: 'Reconnaissance vocale transitoire',
          title: 'Web Speech API du navigateur (ou Azure AI optionnel)',
          body:
            'La parole devient texte via Web Speech API (Chrome, Edge, Safari) ou, sur option payante, Microsoft Azure AI (région États-Unis). Solutions Zip n’enregistre jamais la voix et les transcriptions sauvegardées restent chiffrées en local.',
        },
        {
          label: 'Étape 2 · Texte → Texte traduit',
          badgeText: '100 % local · Zéro nuage',
          title: 'Browser Translator API (Chrome 138+ / Edge 148+)',
          body:
            'Une fois affiché, le texte est traduit localement dans Chrome 138+ ou Edge 148+ via les modules téléchargés sur l’appareil. Le texte traduit ne part pas vers un serveur tiers et n’est pas enregistré dans les exports.',
        },
      ],
    },
    featuresTitle: 'Pourquoi la traduction locale lève les freins',
    featuresSubtitle:
      'Beaucoup de plateformes facturent des options par utilisateur. Exécuter le modèle dans Chrome/Edge garde l’outil gratuit.',
    features: [
      {
        title: 'Zéro mur payant ni quota de minutes',
        description:
          'Inclus sur le forfait gratuit à 0 $, sans carte de crédit ni supplément par langue.',
      },
      {
        title: 'Classes et soirées parents-enseignants',
        description:
          'Les élèves allophones et familles en visite suivent dans leur langue sur un Chromebook ou portable.',
      },
      {
        title: 'Compatible avec les codes de salle',
        description:
          'Un seul code de salle Broadcast permet à chaque spectateur de choisir sa langue localement.',
      },
      {
        title: 'Rapide après le téléchargement unique',
        description:
          'Téléchargez le module une seule fois dans Chrome/Edge : la traduction se fait ensuite sans aller-retour API externe.',
      },
      {
        title: 'Aucune rétention chez un tiers',
        description:
          'Utile pour les réunions de parents, l’accueil clinique ou les séances municipales sensibles.',
      },
      {
        title: 'Compatible avec Azure AI bilingue',
        description:
          'Si l’orateur alterne fr-CA + en-US ou en-US + es-US, les paliers Azure AI optionnels assurent la reconnaissance bilingue avant la traduction locale.',
      },
    ],
    workflowTitle: 'Activer la traduction en 3 étapes',
    workflowSubtitle: 'Aucun drapeau expérimental ni droit administrateur requis.',
    workflowSteps: [
      {
        title: 'Ouvrir Chrome 138+ ou Edge 148+ (ordinateur)',
        description:
          'Rendez-vous sur zipcaptions.app depuis un PC, Mac ou Chromebook compatible.',
      },
      {
        title: 'Choisir les langues source et cible',
        description:
          'Sélectionnez la langue parlée et l’une des 17 langues cibles dans Réglages → Traduction.',
      },
      {
        title: 'Télécharger le module local une fois',
        description:
          'Acceptez le téléchargement unique du module de langue. La traduction tourne ensuite localement à 0 $.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Vérifiez ces limites techniques avant de déployer la traduction locale :',
      points: [
        {
          scenario: 'Lecteurs sur Safari mobile, iOS ou Firefox',
          detail:
            'Browser Translator API est réservé à Chrome 138+ et Edge 148+ sur ordinateur. Les autres navigateurs affichent les sous-titres dans la langue d’origine.',
        },
        {
          scenario: 'Plus de 17 langues ou doublage audio vocal',
          detail:
            'Pour 50+ langues ou une voix IA traduite dans des écouteurs, Wordly est l’outil adapté.',
        },
        {
          scenario: 'Besoin d’exporter le texte traduit',
          detail:
            'La traduction reste affichée temporairement à l’écran et n’est pas écrite dans les fichiers .TXT, .SRT ou .VTT.',
        },
        {
          scenario: 'Salle sans aucun accès Internet',
          detail:
            'L’étape 1 (audio vers texte) demande Internet. Seule l’étape 2 (traduction texte) tourne en local.',
        },
      ],
    },
    video: {
      youtubeId: 'WVt2UjV5LFk',
      title: 'Démonstration de traduction en direct Zip Captions',
      description:
        'Comment activer gratuitement la traduction locale des sous-titres dans Google Chrome.',
      uploadDate: '2026-10-21',
    },
    media: {
      src: '/images/Translate Feature.gif',
      alt: 'Démonstration animée de la traduction en direct dans Zip Captions',
      caption: 'Sous-titres traduits en direct localement dans le navigateur.',
    },
    founderQuotes: [
      {
        quote:
          'True accessibility means removing both communication barriers and financial barriers. By harnessing Chrome’s On-Device AI, we can give teachers, students, and organizations unlimited real-time translation without charging them a dime, while keeping their data private and right on their own device.',
        author: 'Chris Webb',
        role: 'PDG et cofondateur, Solutions Zip',
        avatar: '/images/Chris_Circle.png',
      },
      {
        quote: "We're building equity for our community, not for shareholders.",
        author: 'James Petersen',
        role: 'CTO et cofondateur, Solutions Zip',
        avatar: '/images/James_Circle.png',
      },
    ],
    testimonialIds: ['tracey', 'katie', 'mia'],
    testimonialsHeading: 'Défenseurs de l’accessibilité sur la communication inclusive',
    testimonialsSubheading: 'Retours d’éducateurs et d’utilisateurs quotidiens.',
    relatedTitle: 'Guides et comparatifs liés',
    relatedLinks: [
      {
        title: 'Traduction classes d’accueil et FLS',
        description: 'Déploiement Chromebook concret pour élèves allophones et soirées parents.',
        url: '/fr/esl-multilingual-classroom-translation',
      },
      {
        title: 'Zip Captions vs Wordly',
        description: 'Traduction texte locale gratuite (17 langues) vs voix payante (50+ langues).',
        url: '/fr/zip-captions-vs-wordly',
      },
      {
        title: 'Zip Captions vs Google Live Caption',
        description: 'Traduction de salle partagée vs sous-titres médias personnels.',
        url: '/fr/zip-captions-vs-google-live-caption',
      },
      {
        title: 'Tarifs et paliers IA optionnels',
        description: 'Détails du gratuit à 0 $ vs Azure AI bilingue optionnel.',
        url: '/fr/pricing',
      },
    ],
    faqs: [
      {
        question: 'Quels navigateurs gèrent la traduction locale gratuite ?',
        answer:
          'Google Chrome 138+ et Microsoft Edge 148+ sur ordinateur. Les autres navigateurs et mobiles lisent toujours les sous-titres dans la langue d’origine.',
      },
      {
        question: 'La reconnaissance vocale est-elle aussi hors ligne ?',
        answer:
          'Non. L’étape 1 (audio vers texte) utilise Web Speech API ou Azure AI optionnel (États-Unis). L’étape 2 (texte vers texte traduit) reste entièrement locale via Browser Translator API.',
      },
      {
        question: 'La traduction consomme-t-elle des heures Patreon AI ?',
        answer:
          'Non. Elle est gratuite à 0 $ sur tous les paliers.',
      },
      {
        question: 'Combien de langues cibles sont disponibles ?',
        answer:
          '17 langues cibles après téléchargement local unique du module de langue.',
      },
    ],
    ctaTitle: 'Essayez la traduction locale gratuite maintenant',
    ctaDescription:
      'Ouvrez zipcaptions.app dans Chrome 138+ ou Edge 148+ (ordinateur) et testez une paire de langues.',
  },
};
