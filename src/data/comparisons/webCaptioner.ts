import type { ComparisonPageData } from './types';

export const webCaptionerData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'web-captioner-alternative',
    seoTitle: 'Best Free Web Captioner Alternative (No Account, OBS & Broadcast) | Zip Captions',
    title: 'Best Free Web Captioner Alternative',
    description:
      'Web Captioner shut down permanently on October 31, 2023. Zip Captions is a free, GPL-3.0 open-source browser replacement for classrooms, churches, OBS Studio, vMix, and public events.',
    keywords:
      'best free Web Captioner alternative, Web Captioner replacement, WebCaptioner alternative OBS, browser live captioning free, church live captioning Web Captioner',
    tableCaption: 'Zip Captions vs Web Captioner (Retired Oct 2023) vs Paid Cloud Captioning',
    columns: ['Zip Captions', 'Web Captioner (Retired Oct 2023)', 'Paid Cloud Captioning SaaS'],
    rows: [
      {
        feature: 'Core Cost',
        values: [
          { status: 'yes', text: '$0 free forever for core live captioning; optional $5 to $30 USD/mo Azure AI tiers' },
          { status: 'no', text: 'Was free (shut down October 31, 2023)' },
          { status: 'no', text: 'Per-minute fees or monthly/annual subscriptions' },
        ],
      },
      {
        feature: 'Actively Maintained',
        values: [
          { status: 'yes', text: 'Actively updated, GPL-3.0 open source on GitHub' },
          { status: 'no', text: 'Offline and retired; no security updates' },
          { status: 'yes', text: 'Maintained by vendor' },
        ],
      },
      {
        feature: 'Account Required',
        values: [
          { status: 'yes', text: 'No mandatory account to caption or view a Broadcast room' },
          { status: 'partial', text: 'Previously optional (service offline)' },
          { status: 'no', text: 'Account registration and billing required' },
        ],
      },
      {
        feature: 'Browser Support',
        values: [
          { status: 'yes', text: 'Free captioning: Chrome, Edge, Safari. Paid AI and viewing: any modern browser' },
          { status: 'no', text: 'Was Chrome-only' },
          { status: 'partial', text: 'Varies (often Chrome or desktop agent)' },
        ],
      },
      {
        feature: 'OBS Studio Integration',
        values: [
          { status: 'yes', text: 'Native OBS 28+ WebSockets (port 4455, CEA-608) plus Browser Source open captions' },
          { status: 'partial', text: 'Used webhook or window capture workarounds' },
          { status: 'partial', text: 'Often requires paid API keys or extra plugins' },
        ],
      },
      {
        feature: 'vMix & Stream Deck',
        values: [
          { status: 'yes', text: 'Free Chrome extensions for vMix GT Titles and Bitfocus Companion' },
          { status: 'no', text: 'No native vMix or Companion bridge' },
          { status: 'partial', text: 'Usually enterprise-only or paid add-on' },
        ],
      },
      {
        feature: 'Room Sharing & QR Codes',
        values: [
          {
            status: 'partial',
            text: 'Broadcast Room Code & stream URL included (optional free sign-in saves Static IDs). Create your own QR code if you want scannable posters.',
          },
          { status: 'no', text: 'Had share links (no longer active)' },
          { status: 'yes', text: 'Often includes built-in QR sharing on paid tiers' },
        ],
      },
      {
        feature: 'On-Device Translation',
        values: [
          { status: 'yes', text: 'Free 17-language translation via Browser Translator API (desktop Chrome 138+ / Edge 148+)' },
          { status: 'no', text: 'Not available' },
          { status: 'partial', text: 'Usually billed as a paid add-on' },
        ],
      },
      {
        feature: 'Local Transcript Export',
        values: [
          { status: 'yes', text: 'One-click SRT, VTT, and TXT download from local browser memory' },
          { status: 'partial', text: 'Previously offered TXT/DOCX export' },
          { status: 'yes', text: 'Available, usually stored in vendor cloud' },
        ],
      },
      {
        feature: 'Custom Webhooks & Regex Word Replacements',
        values: [
          { status: 'no', text: 'Not supported out of the box (open source if you want to fork)' },
          { status: 'yes', text: 'Previously supported custom webhooks and word replacement lists' },
          { status: 'partial', text: 'Custom glossaries common on paid plans; webhooks vary' },
        ],
      },
      {
        feature: 'Ads & Server Storage',
        values: [
          { status: 'yes', text: 'Zero ads, zero audio recording, zero server-side transcript uploads' },
          { status: 'no', text: 'Service terminated' },
          { status: 'no', text: 'Audio or transcripts typically retained in vendor cloud' },
        ],
      },
    ],
    chooseZipTitle: 'Why Former Web Captioner Users Move to Zip Captions',
    chooseZipPoints: [
      'Free core captioning with no ads and no mandatory sign-up, running directly in Chrome, Edge, or Safari.',
      'Open-source code under GNU GPL-3.0, actively maintained by educators and AV engineers.',
      'Native OBS Studio 28+ WebSocket CEA-608 closed captions, a free vMix GT Title extension, Twitch chat relay (Zip Connect), and Bitfocus Companion control.',
      'Optional free account gives you a Static Session ID for recurring Sunday services or classes, plus an optional $5 to $30 USD/mo Azure AI tier for echoey rooms.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'You depended on custom HTTP webhooks or regex word-replacement rules from legacy Web Captioner. Zip Captions does not ship a webhook builder or regex replacement engine.',
      'You need a guaranteed 99.9% self-serve enterprise SLA contract with 24/7 phone support and SOC 2 Type II or ISO 27001 certification.',
      'You are legally required to hire a certified human CART stenographer or court reporter.',
      'You want automated speaker diarization and searchable transcripts archived in a shared corporate cloud.',
    ],
    migrationTitle: 'Switch from Web Captioner in 3 Steps',
    migrationSteps: [
      {
        title: 'Open Zip Captions in Your Browser',
        description:
          'Keep the same USB microphone or soundboard interface you used with Web Captioner and visit zipcaptions.app in Chrome, Edge, or Safari.',
      },
      {
        title: 'Reconnect OBS Studio, vMix, or Room Posters',
        description:
          'Enable OBS Studio WebSockets (port 4455) and connect from Settings, install the free vMix extension, or save a Static Session ID with an optional free login. If you need QR posters, generate your own QR code from that static room URL.',
      },
      {
        title: 'Set Your Font and Export Format',
        description:
          'Pick your spoken dialect, contrast theme, or Lexend font, and export .SRT, .VTT, or .TXT transcripts locally when your session ends.',
      },
    ],
    relatedSlugs: ['zip-captions-vs-google-live-caption', 'zip-captions-vs-ava', 'zip-captions-vs-wordly', 'zip-captions-vs-otter'],
    relatedUseCases: [
      { slug: 'zip-captions-for-obs-streaming', title: 'Live Captions for OBS Studio & Twitch' },
      { slug: 'free-live-captions-for-churches', title: 'Free Live Captions for Churches' },
    ],
    testimonialIds: ['surdophobe', 'kevin', 'chicago'],
    testimonialsHeading: 'From Communities Who Replaced Web Captioner',
    faqs: [
      {
        question: 'When did Web Captioner shut down, and does anything replace it for free?',
        answer:
          'Web Captioner shut down permanently on October 31, 2023. Zip Captions replaces core browser-based live captioning at $0 with no ads, no mandatory account, and active GPL-3.0 open-source maintenance.',
      },
      {
        question: 'Does Zip Captions generate a permanent QR code for Sunday services or classrooms?',
        answer:
          'Zip Captions provides a permanent Static Session ID (Broadcast Room Code) and direct stream URL when you sign in with an optional free account. It does not generate QR codes built into the app, so if you want scannable pew cards or posters, paste your static room URL into your own QR generator and drop it onto our free printable PDF templates.',
      },
      {
        question: 'Does Zip Captions support custom webhooks like Web Captioner did?',
        answer:
          'No. Zip Captions does not currently offer arbitrary webhook POST endpoints or regex word-replacement lists. For live production, it instead provides native OBS Studio 28+ WebSockets (port 4455), an OBS Browser Source feed, a Chrome extension for vMix GT Titles, Zip Connect for Twitch chat, and Bitfocus Companion control.',
      },
      {
        question: 'Can I still use a paid speech engine if my room is echoey?',
        answer:
          'Yes. Optional Patreon Azure AI tiers ($5/mo for 5 hrs, $15/mo for 10 hrs, or $30/mo for 25 hrs in USD) provide cloud speech recognition for tough acoustics or specialized terms, and you can switch back to unlimited $0 Regular captioning at any time without dropping your room code.',
      },
    ],
  },

  fr: {
    slug: 'web-captioner-alternative',
    seoTitle: 'Meilleure alternative gratuite à Web Captioner (sans compte, OBS) | Zip Captions',
    title: 'Meilleure alternative gratuite à Web Captioner',
    description:
      'Web Captioner a fermé définitivement le 31 octobre 2023. Zip Captions est son remplaçant gratuit, open source (GPL-3.0) et sans publicité sur navigateur pour les classes, églises, OBS Studio, vMix et événements.',
    keywords:
      'alternative Web Captioner, meilleure alternative gratuite Web Captioner, remplaçant Web Captioner OBS, sous-titrage en direct gratuit navigateur, sous-titres église Web Captioner',
    tableCaption: 'Zip Captions vs Web Captioner (fermé en oct. 2023) vs SaaS payant',
    columns: ['Zip Captions', 'Web Captioner (fermé oct. 2023)', 'Sous-titrage SaaS payant'],
    rows: [
      {
        feature: 'Coût de base',
        values: [
          { status: 'yes', text: '0 $ gratuit à vie pour le sous-titrage de base ; paliers Azure AI optionnels de 5 à 30 $ US/mois' },
          { status: 'no', text: 'Était gratuit (arrêté le 31 octobre 2023)' },
          { status: 'no', text: 'Tarification à la minute ou abonnements mensuels/annuels' },
        ],
      },
      {
        feature: 'Maintenance active',
        values: [
          { status: 'yes', text: 'Activement maintenu, code source GPL-3.0 sur GitHub' },
          { status: 'no', text: 'Hors ligne et abandonné ; aucune mise à jour de sécurité' },
          { status: 'yes', text: 'Maintenu par le fournisseur' },
        ],
      },
      {
        feature: 'Compte obligatoire',
        values: [
          { status: 'yes', text: 'Aucun compte requis pour sous-titrer ou lire une salle Broadcast' },
          { status: 'partial', text: 'Autrefois optionnel (service arrêté)' },
          { status: 'no', text: 'Inscription et facturation obligatoires' },
        ],
      },
      {
        feature: 'Navigateurs compatibles',
        values: [
          { status: 'yes', text: 'Gratuit : Chrome, Edge, Safari. IA payante et lecture : tout navigateur moderne' },
          { status: 'no', text: 'Était réservé à Chrome' },
          { status: 'partial', text: 'Variable (souvent Chrome ou agent logiciel)' },
        ],
      },
      {
        feature: 'Intégration OBS Studio',
        values: [
          { status: 'yes', text: 'WebSockets OBS 28+ natifs (port 4455, CEA-608) et source navigateur' },
          { status: 'partial', text: 'Solutions de contournement par webhook ou capture de fenêtre' },
          { status: 'partial', text: 'Exige souvent des clés API ou modules payants' },
        ],
      },
      {
        feature: 'vMix et Stream Deck',
        values: [
          { status: 'yes', text: 'Extensions Chrome gratuites pour titres GT vMix et Bitfocus Companion' },
          { status: 'no', text: 'Aucune passerelle native vMix ou Companion' },
          { status: 'partial', text: 'Souvent réservé aux forfaits entreprise ou en option' },
        ],
      },
      {
        feature: 'Partage de salle et codes QR',
        values: [
          {
            status: 'partial',
            text: 'Code de salle Broadcast et lien direct inclus (connexion gratuite optionnelle pour un identifiant fixe). Créez votre propre code QR au besoin.',
          },
          { status: 'no', text: 'Avait des liens de partage (désactivés)' },
          { status: 'yes', text: 'Intègre souvent la génération de codes QR sur les forfaits payants' },
        ],
      },
      {
        feature: 'Traduction sur appareil',
        values: [
          { status: 'yes', text: 'Traduction gratuite en 17 langues via Browser Translator API (Chrome 138+ / Edge 148+)' },
          { status: 'no', text: 'Non disponible' },
          { status: 'partial', text: 'Généralement facturée en option payante' },
        ],
      },
      {
        feature: 'Export local des transcriptions',
        values: [
          { status: 'yes', text: 'Export en un clic SRT, VTT et TXT depuis la mémoire locale du navigateur' },
          { status: 'partial', text: 'Proposait l’export TXT/DOCX' },
          { status: 'yes', text: 'Disponible, généralement stocké dans le nuage tiers' },
        ],
      },
      {
        feature: 'Webhooks personnalisés et regex',
        values: [
          { status: 'no', text: 'Non inclus d’origine (code ouvert si vous souhaitez adapter le dépôt)' },
          { status: 'yes', text: 'Prenait en charge les webhooks et remplacements de mots' },
          { status: 'partial', text: 'Glossaires fréquents en payant ; webhooks variables' },
        ],
      },
      {
        feature: 'Publicités et stockage serveur',
        values: [
          { status: 'yes', text: 'Zéro publicité, aucun enregistrement audio, aucun téléversement des transcriptions' },
          { status: 'no', text: 'Service fermé' },
          { status: 'no', text: 'Audio ou transcriptions souvent conservés chez le fournisseur' },
        ],
      },
    ],
    chooseZipTitle: 'Pourquoi les anciens utilisateurs de Web Captioner choisissent Zip Captions',
    chooseZipPoints: [
      'Sous-titrage de base à 0 $, sans publicité ni inscription obligatoire, directement dans Chrome, Edge ou Safari.',
      'Code source ouvert (GNU GPL-3.0) maintenu activement par des enseignants et des techniciens audiovisuels.',
      'WebSockets OBS Studio 28+ natifs (CEA-608), extension gratuite pour titres GT vMix, relais Twitch (Zip Connect) et pont Bitfocus Companion.',
      'Un compte gratuit optionnel permet de conserver un identifiant de salle fixe (Static Session ID) d’une semaine à l’autre, avec des paliers Azure AI optionnels (5 à 30 $ US/mois) pour les salles difficiles.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Vous utilisiez des webhooks HTTP personnalisés ou des règles regex de remplacement de mots dans Web Captioner. Zip Captions n’inclut pas de constructeur de webhooks ni de moteur regex.',
      'Vous exigez un contrat SLA libre-service garanti à 99,9 % avec soutien téléphonique 24/7 et certifications SOC 2 Type II ou ISO 27001.',
      'La loi ou une entente d’accessibilité exige un sténotypiste humain certifié (CART) ou un sténographe judiciaire.',
      'Vous avez besoin de diarisation automatique (qui a parlé) et d’archives consultables dans un nuage d’entreprise partagé.',
    ],
    migrationTitle: 'Migrer depuis Web Captioner en 3 étapes',
    migrationSteps: [
      {
        title: 'Ouvrir Zip Captions dans votre navigateur',
        description:
          'Gardez exactement le même microphone USB ou la même interface de console de son et ouvrez zipcaptions.app dans Chrome, Edge ou Safari.',
      },
      {
        title: 'Reconnecter OBS Studio, vMix ou vos affiches',
        description:
          'Activez les WebSockets dans OBS Studio (port 4455), installez l’extension vMix gratuite ou enregistrez un identifiant de salle fixe avec une connexion gratuite optionnelle. Pour une affiche QR, générez votre propre code QR à partir de ce lien fixe.',
      },
      {
        title: 'Régler la police et le format d’export',
        description:
          'Choisissez votre variante linguistique (ex. fr-CA ou fr-FR), le contraste ou la police Lexend, puis exportez en .SRT, .VTT ou .TXT en fin de séance.',
      },
    ],
    relatedSlugs: ['zip-captions-vs-google-live-caption', 'zip-captions-vs-ava', 'zip-captions-vs-wordly', 'zip-captions-vs-otter'],
    relatedUseCases: [
      { slug: 'zip-captions-for-obs-streaming', title: 'Sous-titres en direct OBS Studio et Twitch' },
      { slug: 'free-live-captions-for-churches', title: 'Sous-titrage en direct gratuit pour les églises' },
    ],
    testimonialIds: ['surdophobe', 'kevin', 'chicago'],
    testimonialsHeading: 'Des communautés qui ont remplacé Web Captioner',
    faqs: [
      {
        question: 'Quand Web Captioner a-t-il fermé et existe-t-il une alternative gratuite ?',
        answer:
          'Web Captioner a fermé définitivement le 31 octobre 2023. Zip Captions remplace le sous-titrage en direct sur navigateur à 0 $, sans publicité, sans compte obligatoire et sous licence open source GPL-3.0.',
      },
      {
        question: 'Zip Captions génère-t-il un code QR permanent pour la messe ou la classe ?',
        answer:
          'Un compte gratuit optionnel vous donne un identifiant de salle fixe (Static Session ID) et un lien direct permanent. L’application ne génère pas de code QR intégré : si vous voulez des cartes de bancs ou affiches à balayer, créez votre propre code QR vers ce lien fixe et insérez-le dans nos gabarits PDF gratuits.',
      },
      {
        question: 'Zip Captions prend-il en charge les webhooks personnalisés comme Web Captioner ?',
        answer:
          'Non. Zip Captions n’offre pas d’endpoints webhooks personnalisés ni de liste de remplacement par regex. En revanche, il intègre nativement les WebSockets OBS 28+ (port 4455), la source navigateur OBS, l’extension vMix GT Titles, Zip Connect pour Twitch et Bitfocus Companion.',
      },
      {
        question: 'Peut-on utiliser un moteur infonuagique payant si l’acoustique est mauvaise ?',
        answer:
          'Oui. Les paliers Patreon Azure AI optionnels (5 $ US/mois pour 5 h, 15 $ pour 10 h ou 30 $ pour 25 h) améliorent la reconnaissance dans les salles réverbérantes. Vous pouvez revenir à tout moment au mode gratuit illimité sans perdre votre code de salle.',
      },
    ],
  },
};
