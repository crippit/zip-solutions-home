import type { LandingPageData } from './types';

export const obsTwitchData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'zip-captions-for-obs-streaming',
    seoTitle: 'Free Live Captions for OBS Studio & Twitch (CEA-608, Chat Relay) | Zip Captions',
    title: 'Free Live Captions for OBS Studio & Twitch',
    description:
      'Send free live captions to OBS Studio over built-in WebSockets (port 4455, CEA-608), styled Browser Source overlays, or straight into Twitch chat with Zip Connect (no OAuth bot tokens).',
    keywords:
      'live captions for OBS Studio, Twitch live captions free, OBS WebSocket CEA-608, Zip Connect Twitch chat captions, OBS Browser Source subtitles',
    heroNote:
      'Official OBS Project community resource plus free Chrome extensions for Twitch chat (Zip Connect) and Elgato Stream Deck (Bitfocus Companion).',
    factsTitle: 'OBS & Twitch Specs at a Glance',
    facts: [
      { label: 'OBS WebSockets', value: 'OBS Studio 28+ built-in server (default port 4455) pushes native CEA-608 closed captions.' },
      { label: 'Open Captions', value: 'OBS Browser Source accepts your Broadcast URL for styled overlays and non-Latin scripts.' },
      { label: 'Twitch Chat Relay', value: 'Free Zip Connect Chrome extension posts live dialogue to chat locally with zero OAuth bots.' },
      { label: 'Hardware Control', value: 'Free Zip Captions Companion bridges to Bitfocus Companion and Elgato Stream Deck over localhost.' },
    ],
    comparisonTable: {
      caption: 'Which OBS Studio & Twitch Caption Method Should You Use?',
      columns: ['OBS WebSocket (CEA-608)', 'OBS Browser Source', 'Zip Connect (Twitch Chat)'],
      highlightColumnIndex: 0,
      rows: [
        {
          feature: 'Viewers Can Toggle CC On/Off',
          values: [
            { status: 'yes', text: 'Yes, native player CC toggle on Twitch and YouTube Live' },
            { status: 'no', text: 'Burned into video frame (always visible)' },
            { status: 'info', text: 'Appears in Twitch chat stream (works on mobile/TV apps)' },
          ],
        },
        {
          feature: 'Non-Latin Scripts (JP, KR, ZH, AR, Cyrillic)',
          values: [
            { status: 'no', text: 'CEA-608 standard supports Western European / Latin scripts only' },
            { status: 'yes', text: 'Full Unicode & translated dual-language layouts' },
            { status: 'yes', text: 'Full Unicode chat text' },
          ],
        },
        {
          feature: 'Custom Fonts & Colors',
          values: [
            { status: 'partial', text: 'Controlled by viewer’s video player settings' },
            { status: 'yes', text: 'Match your scene layout, background, and font sizing' },
            { status: 'no', text: 'Standard Twitch chat appearance' },
          ],
        },
        {
          feature: 'Zero External OAuth Bot Tokens',
          values: [
            { status: 'yes', text: 'Runs locally via OBS WebSocket password' },
            { status: 'yes', text: 'Paste Broadcast URL directly into OBS' },
            { status: 'yes', text: 'Posts locally via your open Chrome tab' },
          ],
        },
        {
          feature: 'Works on Stream VODs & Replays',
          values: [
            { status: 'partial', text: 'Player support varies on mobile VOD apps' },
            { status: 'yes', text: 'Visible on every replay, clip, and mobile screen' },
            { status: 'yes', text: 'Replayable in Twitch VOD chat log' },
          ],
        },
        {
          feature: 'GPU / Encoder Load',
          values: [
            { status: 'yes', text: 'Near zero (lightweight metadata packets)' },
            { status: 'yes', text: 'Minimal browser layer' },
            { status: 'yes', text: 'Near zero (background Chrome tab)' },
          ],
        },
      ],
      note: 'Tip: You can combine OBS WebSockets (CEA-608) for desktop toggleable CC with Zip Connect if your viewers watch Twitch from mobile or TV apps.',
    },
    featuresTitle: 'Built for Solo Streamers & Multi-PC Studios',
    featuresSubtitle:
      'Skip blurry window captures and chroma-key green boxes.',
    features: [
      {
        title: 'Native OBS 28+ CEA-608 Closed Captions',
        description:
          'Turn on OBS WebSocket Server (port 4455) and paste your password into Zip Captions Settings. Twitch and YouTube receive real toggleable closed captions (original or translated text).',
      },
      {
        title: 'Browser Source for Custom or Multilingual Overlays',
        description:
          'Need Japanese, Korean, Arabic, Ukrainian, or dual-language overlays? Paste your Broadcast stream URL into an OBS Browser Source instead of CEA-608.',
      },
      {
        title: 'Twitch Chat Relay with Zip Connect',
        description:
          'Mobile and smart TV Twitch apps often drop native player CC. Zip Connect batches spoken phrases into readable Twitch chat messages locally in Chrome with no external bot permissions.',
      },
      {
        title: 'Two-PC LAN Audio Isolation',
        description:
          'Keep gaming rigs clean by running Zip Captions on a lightweight laptop fed only your mic or voice Aux send, pointing it across your LAN to your streaming PC’s OBS WebSocket IP.',
      },
      {
        title: 'Elgato Stream Deck / Bitfocus Companion',
        description:
          'Start, pause, stop, and see the last captioned word on a physical LCD key using the free Zip Captions Companion Chrome extension on the same PC as Companion.',
      },
      {
        title: 'SRT & VTT Export for YouTube VODs',
        description:
          'Export time-coded .SRT or .VTT files the moment you end stream so YouTube chapters and edited clips get subtitles fast.',
      },
    ],
    workflowTitle: 'Connect OBS Studio in 3 Steps',
    workflowSubtitle: 'Works on OBS Studio 28 and newer without installing C++ plugins.',
    workflowSteps: [
      {
        title: 'Isolate Your Voice Input',
        description:
          'Select your headset/broadcast mic (or a voice-only mixer Aux send) inside Zip Captions so game explosions, Discord SFX, and music do not confuse speech recognition.',
      },
      {
        title: 'Enable OBS WebSocket Server (Port 4455)',
        description:
          'In OBS Studio, open Tools → WebSocket Server Settings, turn on the server, copy the port (default 4455) and password, then enter them inside Zip Captions Settings → OBS Studio.',
      },
      {
        title: 'Test & Go Live',
        description:
          'Speak a quick test line, confirm closed caption status on Twitch/YouTube Live settings, and keep Zip Captions open while streaming. Download .SRT/.VTT when you raid out.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Pick a different OBS captioning setup in these scenarios:',
      points: [
        {
          scenario: '100% offline local Whisper plugin inside OBS',
          detail:
            'Zip Captions runs in a web browser and needs internet for speech recognition. If you want zero browser tabs and local GPU Whisper inference, use an OBS LocalVocal/Whisper plugin.',
        },
        {
          scenario: 'Non-Latin scripts sent as toggleable CEA-608',
          detail:
            'The CEA-608 broadcast spec only carries Western European / Latin characters. For Mandarin, Japanese, Korean, Arabic, or Cyrillic, use an OBS Browser Source open-caption overlay instead.',
        },
        {
          scenario: 'Automatic Discord voice chat speaker tags',
          detail:
            'Zip Captions transcribes a single audio track without per-user speaker diarization. It cannot label which Discord guest said each sentence.',
        },
        {
          scenario: 'Streamers running only Firefox or Brave on the free tier',
          detail:
            'Free Web Speech API captioning requires Chrome, Edge, or Safari. Firefox/Brave/Opera require either an optional Azure AI tier ($5–$30 USD/mo) or keeping a small Chrome tab open.',
        },
      ],
    },
    video: {
      youtubeId: 'QYz4Brh66YA',
      title: 'Live Streaming with OBS Studio and Zip Captions',
      description:
        'Full setup walkthrough connecting Zip Captions to OBS Studio via WebSockets for closed and open captions.',
      uploadDate: '2024-06-01',
    },
    testimonialIds: ['chicago', 'kevin', 'videoeng'],
    testimonialsHeading: 'From Streamers & Live Broadcast Producers',
    testimonialsSubheading: 'Real feedback from sports streams, worship broadcasts, and video engineers.',
    relatedTitle: 'Broadcast Extensions & Setup Guides',
    relatedLinks: [
      {
        title: 'vMix Live Captioning Setup',
        description: 'Send live text into vMix GT Titles over the Web Controller API (port 8088).',
        url: '/vmix-live-captioning-setup',
      },
      {
        title: 'Zip Connect (Twitch Chat Extension)',
        description: 'Install details and rate-limit safety notes for posting live captions into Twitch chat.',
        url: '/zipconnect',
      },
      {
        title: 'Zip Captions Companion (Stream Deck)',
        description: 'Control start/pause and preview your last captioned word on LCD hardware keys.',
        url: '/zipcaptionscompanion',
      },
      {
        title: 'Best Free Web Captioner Alternative',
        description: 'Migrating legacy OBS webhooks and browser captures from retired Web Captioner.',
        url: '/web-captioner-alternative',
      },
    ],
    faqs: [
      {
        question: 'Do I need an OBS plugin to send CEA-608 closed captions from Zip Captions?',
        answer:
          'No. OBS Studio 28 and newer ships with a built-in WebSocket server (default port 4455). Enable it under Tools → WebSocket Server Settings, paste the password into Zip Captions, and connect.',
      },
      {
        question: 'Can I send live translated captions straight to OBS Studio?',
        answer:
          'Yes. When on-device translation is active (desktop Chrome 138+ or Edge 148+), Settings → OBS Studio lets you choose whether to send the original or translated text. Remember that CEA-608 only handles Latin scripts; use an OBS Browser Source for non-Latin scripts.',
      },
      {
        question: 'Why does Twitch chat need Zip Connect if I already send CEA-608?',
        answer:
          'Viewer-toggleable CEA-608 captions work well on desktop browsers, but some mobile Twitch apps, smart TVs, and replays miss or hide them. Zip Connect mirrors phrased captions into Twitch chat locally in Chrome so everyone sees them, with zero OAuth bot tokens.',
      },
      {
        question: 'Does running Zip Captions hurt FPS or encoder load while gaming?',
        answer:
          'Minimal impact. It runs inside a lightweight browser tab sending short text packets over localhost or LAN. If your PC is completely GPU-bound, run Zip Captions on a second laptop pointing to your streaming PC’s IP on port 4455.',
      },
    ],
    ctaTitle: 'Connect Live Captions to OBS Studio or Twitch Free',
    ctaDescription:
      'Open zipcaptions.app, enable OBS WebSockets on port 4455, and run a 30-second unlisted test stream.',
  },

  fr: {
    slug: 'zip-captions-for-obs-streaming',
    seoTitle: 'Sous-titrage en direct gratuit pour OBS Studio et Twitch (CEA-608) | Zip Captions',
    title: 'Sous-titrage en direct gratuit pour OBS Studio et Twitch',
    description:
      'Envoyez gratuitement des sous-titres en direct vers OBS Studio via WebSockets natifs (port 4455, CEA-608), par source navigateur ou directement dans le clavardage Twitch avec Zip Connect (sans bot OAuth).',
    keywords:
      'sous-titres OBS Studio gratuit, sous-titres Twitch gratuit, OBS WebSocket CEA-608, Zip Connect clavardage Twitch, source navigateur OBS sous-titres',
    heroNote:
      'Ressource communautaire OBS Project, accompagnée d’extensions Chrome gratuites pour Twitch (Zip Connect) et Elgato Stream Deck (Bitfocus Companion).',
    factsTitle: 'Caractéristiques OBS et Twitch',
    facts: [
      { label: 'WebSockets OBS', value: 'Serveur intégré OBS 28+ (port 4455 par défaut) pour sous-titres codés CEA-608 natifs.' },
      { label: 'Sous-titres ouverts', value: 'Source navigateur OBS avec votre URL Broadcast pour styles libres et alphabets non latins.' },
      { label: 'Relais Twitch', value: 'Extension gratuite Zip Connect pour publier dans le clavardage localement sans jeton OAuth.' },
      { label: 'Contrôle matériel', value: 'Zip Captions Companion gratuit relie Bitfocus Companion et Stream Deck en local.' },
    ],
    comparisonTable: {
      caption: 'Quelle méthode choisir pour OBS Studio et Twitch ?',
      columns: ['OBS WebSocket (CEA-608)', 'Source navigateur OBS', 'Zip Connect (clavardage Twitch)'],
      highlightColumnIndex: 0,
      rows: [
        {
          feature: 'Activation CC par le spectateur',
          values: [
            { status: 'yes', text: 'Oui, bouton CC natif sur Twitch et YouTube Live' },
            { status: 'no', text: 'Incrusté à l’image (toujours visible)' },
            { status: 'info', text: 'Affiché dans le clavardage Twitch (mobile/TV)' },
          ],
        },
        {
          feature: 'Alphabets non latins (JP, KR, ZH, AR, cyrillique)',
          values: [
            { status: 'no', text: 'La norme CEA-608 couvre uniquement les caractères latins/occidentaux' },
            { status: 'yes', text: 'Unicode complet et affichage bilingue' },
            { status: 'yes', text: 'Texte Unicode complet' },
          ],
        },
        {
          feature: 'Polices et couleurs sur mesure',
          values: [
            { status: 'partial', text: 'Réglé par le lecteur vidéo du spectateur' },
            { status: 'yes', text: 'Style libre adapté à votre habillage vidéo' },
            { status: 'no', text: 'Apparence standard du clavardage Twitch' },
          ],
        },
        {
          feature: 'Zéro jeton bot OAuth tiers',
          values: [
            { status: 'yes', text: 'Connexion locale par mot de passe WebSocket' },
            { status: 'yes', text: 'Simple URL Broadcast collée dans OBS' },
            { status: 'yes', text: 'Publie localement depuis votre onglet Chrome ouvert' },
          ],
        },
        {
          feature: 'Présent sur les rediffusions VOD',
          values: [
            { status: 'partial', text: 'Variable selon les applications mobiles' },
            { status: 'yes', text: 'Visible sur chaque rediffusion, extrait et téléphone' },
            { status: 'yes', text: 'Conservé dans l’historique du clavardage VOD' },
          ],
        },
        {
          feature: 'Charge GPU / encodeur',
          values: [
            { status: 'yes', text: 'Quasi nulle (paquets de métadonnées légers)' },
            { status: 'yes', text: 'Couche navigateur légère' },
            { status: 'yes', text: 'Quasi nulle (onglet en arrière-plan)' },
          ],
        },
      ],
      note: 'Astuce : combinez WebSockets OBS (CEA-608) pour le bouton CC sur ordinateur avec Zip Connect pour les spectateurs Twitch sur mobile ou téléviseur.',
    },
    featuresTitle: 'Pensé pour les créateurs solo et régies multi-PC',
    featuresSubtitle:
      'Oubliez les captures de fenêtre floues et l’incrustation sur fond vert.',
    features: [
      {
        title: 'CEA-608 natif via WebSockets OBS 28+',
        description:
          'Activez le serveur WebSocket d’OBS (port 4455) et saisissez le mot de passe dans Zip Captions. Twitch et YouTube reçoivent de vrais sous-titres codés activables (texte original ou traduit).',
      },
      {
        title: 'Source navigateur pour habillages multilingues',
        description:
          'Besoin de japonais, coréen, arabe, ukrainien ou d’un affichage bilingue ? Collez votre URL Broadcast dans une source navigateur OBS.',
      },
      {
        title: 'Relais clavardage Twitch avec Zip Connect',
        description:
          'Les applis mobiles et téléviseurs affichent mal le CC natif. Zip Connect regroupe vos phrases en messages lisibles dans le clavardage Twitch directement depuis Chrome, sans jeton de bot externe.',
      },
      {
        title: 'Isolation audio sur deuxième PC',
        description:
          'Gardez votre PC de jeu libre en faisant tourner Zip Captions sur un portable secondaire relié à votre micro, pointant vers l’IP de votre PC OBS sur le réseau local.',
      },
      {
        title: 'Elgato Stream Deck et Bitfocus Companion',
        description:
          'Démarrez, mettez en pause, arrêtez et lisez le dernier mot transcrit sur une touche LCD via l’extension gratuite Zip Captions Companion (en local uniquement).',
      },
      {
        title: 'Exports SRT et VTT pour YouTube',
        description:
          'Téléchargez vos fichiers .SRT ou .VTT horodatés dès la fin du direct pour sous-titrer rapidement vos rediffusions.',
      },
    ],
    workflowTitle: 'Connecter OBS Studio en 3 étapes',
    workflowSubtitle: 'Compatible OBS Studio 28 et versions ultérieures sans plugin C++ à installer.',
    workflowSteps: [
      {
        title: 'Isoler votre entrée voix',
        description:
          'Sélectionnez votre micro-casque ou départ Aux voix seul dans Zip Captions afin que la musique ou les effets de jeu ne perturbent pas la reconnaissance.',
      },
      {
        title: 'Activer WebSocket OBS (port 4455)',
        description:
          'Dans OBS Studio : Outils → Paramètres du serveur WebSocket. Activez le serveur, copiez le port (4455) et le mot de passe, puis saisissez-les dans Zip Captions.',
      },
      {
        title: 'Tester et passer en direct',
        description:
          'Prononcez une phrase test, vérifiez l’état des sous-titres sur Twitch/YouTube et laissez l’onglet ouvert. Exportez en .SRT/.VTT après le direct.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Choisissez une autre solution OBS si vous êtes dans l’un de ces cas :',
      points: [
        {
          scenario: 'Plugin Whisper 100 % local hors ligne dans OBS',
          detail:
            'Zip Captions fonctionne dans un navigateur avec Internet. Pour zéro onglet navigateur et un traitement Whisper sur GPU local, utilisez un plugin OBS comme LocalVocal.',
        },
        {
          scenario: 'Alphabets non latins en CEA-608 activable',
          detail:
            'La norme CEA-608 ne transporte que les caractères occidentaux/latins. Pour le chinois, japonais, coréen, arabe ou cyrillique, utilisez une source navigateur OBS.',
        },
        {
          scenario: 'Étiquettes de locuteurs automatiques sur Discord',
          detail:
            'Zip Captions transcrit une seule piste audio sans diarisation par participant. Il ne peut pas identifier qui parle sur un vocal Discord.',
        },
        {
          scenario: 'Navigateur Firefox ou Brave seul en gratuit',
          detail:
            'La reconnaissance gratuite Web Speech API exige Chrome, Edge ou Safari. Sur Firefox, Brave ou Opera, il faut un palier Azure AI optionnel (5–30 $ US/mois) ou un onglet Chrome.',
        },
      ],
    },
    video: {
      youtubeId: 'QYz4Brh66YA',
      title: 'Diffusion en direct avec OBS Studio et Zip Captions',
      description:
        'Guide vidéo complet reliant Zip Captions à OBS Studio via WebSockets pour sous-titres codés et ouverts.',
      uploadDate: '2024-06-01',
    },
    testimonialIds: ['chicago', 'kevin', 'videoeng'],
    testimonialsHeading: 'Retours de streamers et techniciens vidéo',
    testimonialsSubheading: 'Expériences en sports en direct, églises et régies vidéo.',
    relatedTitle: 'Extensions broadcast et guides associés',
    relatedLinks: [
      {
        title: 'Configuration vMix en direct',
        description: 'Injecter des sous-titres texte dans les titres GT vMix via le port 8088.',
        url: '/fr/vmix-live-captioning-setup',
      },
      {
        title: 'Zip Connect (clavardage Twitch)',
        description: 'Installation et fonctionnement du relais local sans jeton OAuth.',
        url: '/fr/zipconnect',
      },
      {
        title: 'Zip Captions Companion (Stream Deck)',
        description: 'Commandes tactiles et aperçu du dernier mot sur touches LCD.',
        url: '/fr/zipcaptionscompanion',
      },
      {
        title: 'Meilleure alternative Web Captioner',
        description: 'Remplacer vos anciens webhooks OBS depuis la fermeture de Web Captioner.',
        url: '/fr/web-captioner-alternative',
      },
    ],
    faqs: [
      {
        question: 'Faut-il un plugin OBS pour envoyer des sous-titres CEA-608 ?',
        answer:
          'Non. OBS Studio 28+ intègre déjà un serveur WebSocket (port 4455 par défaut). Activez-le dans Outils → Paramètres du serveur WebSocket, copiez le mot de passe dans Zip Captions et connectez-vous.',
      },
      {
        question: 'Peut-on envoyer des sous-titres traduits directement dans OBS ?',
        answer:
          'Oui. Lorsque la traduction locale est active (Chrome 138+ ou Edge 148+ ordinateur), choisissez entre texte original ou traduit dans les réglages OBS. Pour les alphabets non latins, passez par une source navigateur OBS.',
      },
      {
        question: 'Pourquoi utiliser Zip Connect si j’envoie déjà du CEA-608 sur Twitch ?',
        answer:
          'Certaines applications Twitch mobiles, téléviseurs connectés et rediffusions n’affichent pas toujours le CC natif. Zip Connect publie les phrases dans le clavardage Twitch depuis Chrome sans jeton bot externe.',
      },
      {
        question: 'Zip Captions ralentit-il mon PC de jeu ou mon encodeur ?',
        answer:
          'Impact minime : l’outil tourne dans un onglet léger qui envoie du texte brut en local. Si votre GPU est saturé, lancez Zip Captions sur un second portable relié à l’IP du PC OBS (port 4455).',
      },
    ],
    ctaTitle: 'Connectez vos sous-titres à OBS Studio ou Twitch gratuitement',
    ctaDescription:
      'Ouvrez zipcaptions.app, activez WebSockets OBS sur le port 4455 et faites un test non répertorié.',
  },
};
