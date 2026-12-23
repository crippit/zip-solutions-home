import type { LandingPageData } from './types';

export const vmixData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'vmix-live-captioning-setup',
    seoTitle: 'vMix Live Captioning Setup (Free GT Title Extension, Port 8088) | Zip Captions',
    title: 'vMix Live Captioning Setup',
    description:
      'Send crisp vector live captions straight into vMix GT Title inputs over the Web Controller API (port 8088). Free Chrome extension, localhost or studio LAN support, and zero fuzzy screen scraping.',
    keywords:
      'vMix live captioning setup, free live captions for vMix, vMix GT Title live captions, vMix Web Controller API SetText captions, vMix caption Chrome extension',
    heroNote:
      'Works with vMix HD, 4K, Pro, and Max editions that enable the Web Controller API. Requires Google Chrome or a Chromium-based browser.',
    factsTitle: 'vMix Bridge Technical Facts',
    facts: [
      { label: 'Extension Cost', value: '$0 free forever on the Chrome Web Store (Zip Captions vMix Caption Sender).' },
      { label: 'API Endpoint', value: 'HTTP SetText requests to vMix Web Controller (default port 8088) on localhost or LAN.' },
      { label: 'Output Type', value: 'Native vMix GT Title / XAML open-caption layers with configurable line count and wrapping.' },
      { label: 'Hardware Triggers', value: 'Pair with free Zip Captions Companion on Elgato Stream Deck / Bitfocus Companion.' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vMix Extension vs Screen Capture vs Hardware SDI Encoder',
      columns: ['Zip Captions vMix Extension', 'Window Capture / Chroma Key', 'Hardware SDI Caption Encoder'],
      rows: [
        {
          feature: 'Cost',
          values: [
            { status: 'yes', text: '$0 free forever (optional $5–$30 USD/mo Azure AI)' },
            { status: 'yes', text: '$0 but fragile and blurry' },
            { status: 'no', text: 'Thousands of dollars in broadcast rack hardware' },
          ],
        },
        {
          feature: 'Crisp Vector Typography',
          values: [
            { status: 'yes', text: 'Native vMix GT Title rendering, drop shadows & lower-thirds' },
            { status: 'no', text: 'Fuzzy scaling and green-screen fringe artifacts' },
            { status: 'info', text: 'Standard TV closed-caption font rendering' },
          ],
        },
        {
          feature: 'Multi-PC Studio LAN Offload',
          values: [
            { status: 'yes', text: 'Run Zip Captions on a second laptop pointing to vMix LAN IP:8088' },
            { status: 'partial', text: 'Requires NDI/capture card from second PC' },
            { status: 'yes', text: 'Dedicated external box in rack' },
          ],
        },
        {
          feature: 'Survives Minimized Browser Window',
          values: [
            { status: 'yes', text: 'Direct HTTP API keeps updating (keep tab active)' },
            { status: 'no', text: 'Breaks if window is resized, moved, or covered' },
            { status: 'yes', text: 'Independent hardware feed' },
          ],
        },
        {
          feature: 'FCC / CRTC Hardware SDI CEA-608/708',
          values: [
            { status: 'no', text: 'Drives open-caption GT Titles only (not SDI VANC packets)' },
            { status: 'no', text: 'Open captions burned into program output' },
            { status: 'yes', text: 'Embeds compliant CEA-608/708 ancillary data in SDI' },
          ],
        },
        {
          feature: 'Line-Wrapping Controls',
          values: [
            { status: 'yes', text: 'Set exact characters per line and line count in extension options' },
            { status: 'no', text: 'Requires manual cropping inside vMix' },
            { status: 'yes', text: 'Standard broadcast row/column limits' },
          ],
        },
      ],
      note: 'Tested on vMix Web Controller default port 8088. Check "Allow software on this computer access without login" for localhost setups, or configure LAN firewall rules on port 8088.',
    },
    featuresTitle: 'Clean Digital Text Inside Your Own vMix Graphics',
    featuresSubtitle:
      'Replace fragile browser captures with direct HTTP text updates.',
    features: [
      {
        title: 'Direct Web Controller API (Port 8088)',
        description:
          'The Chrome extension sends live text straight into your named vMix Title input via SetText HTTP calls. No chroma key, no window resize disasters, no cropped borders.',
      },
      {
        title: 'Match Your Brand Lower-Thirds',
        description:
          'Design your subtitle strip or lower-third inside GT Title Designer (.gtzip), name the input LiveCaptions, and apply your own fonts, opacity bars, and overlay transitions.',
      },
      {
        title: 'Keep Your Main Switcher GPU Free',
        description:
          'Multi-camera vMix rigs already push CPU and GPU hard. Run Chrome + Zip Captions on a spare laptop on the same studio LAN and point it to your vMix machine IP on port 8088.',
      },
      {
        title: 'Built-In Line Wrapping Limits',
        description:
          'Set characters-per-line and total line count in extension options so fast speakers never overflow off the edge of your GT Title bounding box.',
      },
      {
        title: 'Stream Deck Macro Integration',
        description:
          'Combine Zip Captions Companion with your vMix Bitfocus Companion page so one key toggles Overlay 1, unmutes the podium mic, and starts live captioning together.',
      },
      {
        title: 'Post-Show SRT, VTT & TXT Export',
        description:
          'Download complete transcripts locally when the show wraps to subtitle your recorded MP4 master.',
      },
    ],
    workflowTitle: 'Configure vMix Live Captions in 3 Steps',
    workflowSubtitle: 'Average setup time is under five minutes once vMix is open.',
    workflowSteps: [
      {
        title: 'Enable vMix Web Controller (Port 8088)',
        description:
          'In vMix, open Settings → Web Controller, check Enable Web Controller, and confirm port 8088. For same-PC setups, allow local access without login. Add a GT Title input named LiveCaptions.',
      },
      {
        title: 'Install & Point the Chrome Extension',
        description:
          'Install Zip Captions vMix Caption Sender from the Chrome Web Store. Open Options, enter 127.0.0.1 (or your vMix PC LAN IP), port 8088, input name LiveCaptions, and your line-wrap limits.',
      },
      {
        title: 'Start Captioning & Assign Overlay Channel',
        description:
          'Open zipcaptions.app in Chrome, select your clean vocal audio input, and click Start. Toggle your LiveCaptions GT Title on Overlay 1–4 inside vMix and verify clean wrapping.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Broadcast engineers should choose a hardware encoder or different workflow in these cases:',
      points: [
        {
          scenario: 'FCC / CRTC TV delivery requiring SDI CEA-608/708',
          detail:
            'The vMix extension populates open-caption GT Titles on screen. It does not inject hardware CEA-608/708 ancillary data packets into SDI or NDI feeds for regulated broadcast television.',
        },
        {
          scenario: 'Control rooms that prohibit Chrome or Chromium',
          detail:
            'The vMix bridge is a Chrome extension. It does not run inside Safari or Firefox.',
        },
        {
          scenario: 'Zero internet in a closed production truck',
          detail:
            'Zip Captions requires internet access for both Web Speech API and optional Azure AI speech recognition.',
        },
        {
          scenario: 'Guaranteed 99.9% hands-off managed broadcast SLA',
          detail:
            'Self-serve browser setups rely on your booth operator, mic feed, and local network. If you need regulated broadcast redundancy, use a hardware encoder and contracted caption agency.',
        },
      ],
    },
    testimonialIds: ['videoeng', 'kevin', 'chicago'],
    testimonialsHeading: 'From Live Video & Broadcast Teams',
    testimonialsSubheading: 'Real feedback from production engineers and livestream operators.',
    relatedTitle: 'vMix Downloads & Related Guides',
    relatedLinks: [
      {
        title: 'Zip Captions for vMix Product Page',
        description: 'Direct Chrome Web Store install link and quick reference checklist.',
        url: '/zipvmix',
      },
      {
        title: 'Zip Captions Companion (Stream Deck)',
        description: 'Trigger start/pause and monitor active status right on your control surface.',
        url: '/zipcaptionscompanion',
      },
      {
        title: 'OBS Studio & Twitch Setup Guide',
        description: 'Compare vMix GT Titles with native OBS 28+ WebSocket CEA-608 closed captions.',
        url: '/zip-captions-for-obs-streaming',
      },
      {
        title: 'Free Live Captions for Churches',
        description: 'Practical Aux-send soundboard setup for Sunday broadcasts.',
        url: '/free-live-captions-for-churches',
      },
    ],
    faqs: [
      {
        question: 'Which vMix editions work with the Zip Captions extension?',
        answer:
          'Any vMix edition that includes the Web Controller API (HD, 4K, Pro, and Max). Basic Free vMix editions without Web Controller access will not receive HTTP SetText updates.',
      },
      {
        question: 'How do I stop text from overflowing my vMix GT Title box?',
        answer:
          'Open the vMix Caption Sender extension Options and adjust your characters-per-line and max-lines settings to match the exact width of your .gtzip text layer.',
      },
      {
        question: 'Can I run Zip Captions on a different PC than vMix?',
        answer:
          'Yes. Put both machines on the same studio LAN, find your vMix PC’s local IP address, allow port 8088 through Windows Firewall on the private network, and enter that IP in the Chrome extension Options.',
      },
      {
        question: 'Does the vMix extension cost extra?',
        answer:
          'No. The extension is 100% free on the Chrome Web Store and pairs with the $0 Regular tier of Zip Captions (or optional $5–$30 USD/mo Azure AI tiers if your studio needs cloud recognition).',
      },
    ],
    ctaTitle: 'Install the Free vMix Caption Bridge',
    ctaDescription:
      'Set up GT Title live captions over port 8088 in under five minutes. No screen scraping, no subscriptions.',
  },

  fr: {
    slug: 'vmix-live-captioning-setup',
    seoTitle: 'Configurer le sous-titrage en direct dans vMix (extension gratuite, port 8088) | Zip Captions',
    title: 'Configurer le sous-titrage en direct dans vMix',
    description:
      'Envoyez des sous-titres vectoriels nets directement dans vos titres GT vMix via l’API Web Controller (port 8088). Extension Chrome gratuite, compatible localhost ou réseau local de régie, sans capture d’écran floue.',
    keywords:
      'sous-titrage en direct vMix, configuration vMix sous-titres, titres GT vMix sous-titres, API Web Controller vMix SetText, extension Chrome vMix gratuite',
    heroNote:
      'Compatible avec les éditions vMix HD, 4K, Pro et Max intégrant le Web Controller. Nécessite Google Chrome ou un navigateur Chromium.',
    factsTitle: 'Fiche technique du pont vMix',
    facts: [
      { label: 'Extension', value: '0 $ gratuit à vie sur le Chrome Web Store (Zip Captions vMix Caption Sender).' },
      { label: 'Protocole API', value: 'Requêtes HTTP SetText vers vMix Web Controller (port 8088 par défaut) en local ou LAN.' },
      { label: 'Type de sortie', value: 'Sous-titres ouverts natifs dans vos titres GT / XAML avec réglage du retour à la ligne.' },
      { label: 'Contrôle matériel', value: 'Compatible avec l’extension gratuite Zip Captions Companion sur Stream Deck.' },
    ],
    comparisonTable: {
      caption: 'Extension vMix Zip Captions vs capture d’écran vs encodeur matériel SDI',
      columns: ['Extension vMix Zip Captions', 'Capture de fenêtre / fond vert', 'Encodeur matériel SDI'],
      rows: [
        {
          feature: 'Coût',
          values: [
            { status: 'yes', text: '0 $ gratuit à vie (Azure AI optionnel 5–30 $ US/mois)' },
            { status: 'yes', text: '0 $ mais fragile et flou' },
            { status: 'no', text: 'Plusieurs milliers de dollars en matériel rack' },
          ],
        },
        {
          feature: 'Typographie vectorielle nette',
          values: [
            { status: 'yes', text: 'Rendu GT Title natif, ombres portées et bandeaux personnalisés' },
            { status: 'no', text: 'Mise à l’échelle floue et franges vertes résiduelles' },
            { status: 'info', text: 'Police standard de sous-titrage télé' },
          ],
        },
        {
          feature: 'Déport sur un second PC (LAN)',
          values: [
            { status: 'yes', text: 'Tourne sur un portable pointant vers l’IP LAN vMix:8088' },
            { status: 'partial', text: 'Nécessite NDI ou carte d’acquisition' },
            { status: 'yes', text: 'Boîtier externe dédié en baie' },
          ],
        },
        {
          feature: 'Résiste à la réduction de fenêtre',
          values: [
            { status: 'yes', text: 'L’API HTTP continue d’alimenter le titre (onglet actif)' },
            { status: 'no', text: 'Casse si la fenêtre est redimensionnée ou masquée' },
            { status: 'yes', text: 'Flux matériel indépendant' },
          ],
        },
        {
          feature: 'SDI CEA-608/708 pour télédiffusion (CRTC/FCC)',
          values: [
            { status: 'no', text: 'Titres GT ouverts uniquement (pas de paquets SDI VANC)' },
            { status: 'no', text: 'Sous-titres ouverts incrustés à l’image' },
            { status: 'yes', text: 'Données auxiliaires CEA-608/708 intégrées au signal SDI' },
          ],
        },
        {
          feature: 'Contrôle du retour à la ligne',
          values: [
            { status: 'yes', text: 'Nombre de caractères/ligne et nombre de lignes réglables' },
            { status: 'no', text: 'Recadrage manuel approximatif dans vMix' },
            { status: 'yes', text: 'Limites broadcast standard' },
          ],
        },
      ],
      note: 'Testé sur le port par défaut 8088 du Web Controller vMix. En réseau local, autorisez le port 8088 dans le pare-feu Windows (profil privé).',
    },
    featuresTitle: 'Des sous-titres nets intégrés à votre habillage vMix',
    featuresSubtitle:
      'Remplacez la capture de fenêtre fragile par des mises à jour texte HTTP directes.',
    features: [
      {
        title: 'API Web Controller directe (port 8088)',
        description:
          'L’extension Chrome envoie le texte en direct dans votre entrée Titre vMix via des appels HTTP SetText. Plus de fond vert ni de bordures coupées.',
      },
      {
        title: 'Respecte votre charte graphique',
        description:
          'Créez votre bandeau dans GT Title Designer (.gtzip), nommez l’entrée LiveCaptions et gardez vos polices, barres d’opacité et transitions.',
      },
      {
        title: 'Soulage le GPU du mélangeur principal',
        description:
          'En production multi-caméras, lancez Chrome et Zip Captions sur un portable dédié sur le même réseau LAN et pointez vers l’IP de la machine vMix (port 8088).',
      },
      {
        title: 'Césure de lignes intégrée',
        description:
          'Définissez le nombre maximal de caractères par ligne et le nombre de lignes pour empêcher tout débordement hors du cadre GT Title.',
      },
      {
        title: 'Macros Stream Deck / Companion',
        description:
          'Associez Zip Captions Companion à votre page vMix dans Bitfocus Companion pour activer Overlay 1, ouvrir le micro et lancer les sous-titres d’une seule touche.',
      },
      {
        title: 'Export SRT, VTT et TXT après le direct',
        description:
          'Téléchargez localement la transcription complète en fin d’émission pour sous-titrer votre enregistrement MP4.',
      },
    ],
    workflowTitle: 'Configurer vMix en 3 étapes',
    workflowSubtitle: 'Mise en route en moins de cinq minutes une fois vMix ouvert.',
    workflowSteps: [
      {
        title: 'Activer Web Controller dans vMix (port 8088)',
        description:
          'Dans vMix : Paramètres → Web Controller, cochez Activer et vérifiez le port 8088. En local, autorisez l’accès sans mot de passe. Ajoutez un titre GT nommé LiveCaptions.',
      },
      {
        title: 'Installer et régler l’extension Chrome',
        description:
          'Installez Zip Captions vMix Caption Sender depuis le Chrome Web Store. Dans Options, indiquez 127.0.0.1 (ou l’IP LAN vMix), le port 8088, le nom LiveCaptions et vos limites de lignes.',
      },
      {
        title: 'Démarrer et affecter une superposition',
        description:
          'Ouvrez zipcaptions.app dans Chrome, sélectionnez votre piste voix et cliquez sur Démarrer. Activez LiveCaptions sur Overlay 1 à 4 dans vMix.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Privilégiez un encodeur matériel ou une autre approche dans ces contextes :',
      points: [
        {
          scenario: 'Diffusion TV réglementée (CRTC / FCC) exigeant SDI CEA-608/708',
          detail:
            'L’extension vMix remplit des titres GT ouverts à l’écran. Elle n’injecte pas de paquets matériels CEA-608/708 dans un signal SDI ou NDI.',
        },
        {
          scenario: 'Régie interdisant Chrome ou Chromium',
          detail:
            'La passerelle vMix est une extension Chrome et ne fonctionne ni sous Safari ni sous Firefox.',
        },
        {
          scenario: 'Car régie fermé sans accès Internet',
          detail:
            'Zip Captions a besoin d’Internet pour Web Speech API et Azure AI optionnel.',
        },
        {
          scenario: 'SLA broadcast géré 99,9 % sans opérateur',
          detail:
            'Un flux navigateur libre-service dépend de votre opérateur, de votre prise de son et de votre réseau local.',
        },
      ],
    },
    testimonialIds: ['videoeng', 'kevin', 'chicago'],
    testimonialsHeading: 'Retours de régies vidéo et diffuseurs',
    testimonialsSubheading: 'Expériences concrètes d’ingénieurs de production en direct.',
    relatedTitle: 'Téléchargement vMix et guides liés',
    relatedLinks: [
      {
        title: 'Page produit Zip Captions pour vMix',
        description: 'Lien Chrome Web Store et aide-mémoire des prérequis.',
        url: '/fr/zipvmix',
      },
      {
        title: 'Zip Captions Companion (Stream Deck)',
        description: 'Démarrer/mettre en pause et suivre l’état depuis vos touches physiques.',
        url: '/fr/zipcaptionscompanion',
      },
      {
        title: 'Guide OBS Studio et Twitch',
        description: 'Comparer les titres GT vMix au CEA-608 natif via WebSockets OBS 28+.',
        url: '/fr/zip-captions-for-obs-streaming',
      },
      {
        title: 'Sous-titrage gratuit pour les églises',
        description: 'Astuces de câblage Aux sur console pour les cultes diffusés en direct.',
        url: '/fr/free-live-captions-for-churches',
      },
    ],
    faqs: [
      {
        question: 'Quelles éditions de vMix sont compatibles ?',
        answer:
          'Toutes les éditions dotées de l’API Web Controller (HD, 4K, Pro et Max). Les éditions gratuites de base sans Web Controller ne reçoivent pas les requêtes HTTP SetText.',
      },
      {
        question: 'Comment éviter que le texte ne déborde de mon titre GT ?',
        answer:
          'Dans les options de l’extension vMix Caption Sender, ajustez le nombre maximal de caractères par ligne et de lignes selon la largeur réelle de votre bloc texte .gtzip.',
      },
      {
        question: 'Puis-je exécuter Zip Captions sur un autre PC que vMix ?',
        answer:
          'Oui. Placez les deux ordinateurs sur le même réseau local privé, autorisez le port 8088 dans le pare-feu Windows du PC vMix et entrez son IP locale dans les options de l’extension.',
      },
      {
        question: 'L’extension vMix est-elle payante ?',
        answer:
          'Non. Elle est entièrement gratuite sur le Chrome Web Store et fonctionne avec le forfait gratuit à 0 $ de Zip Captions (ou Azure AI optionnel de 5 à 30 $ US/mois).',
      },
    ],
    ctaTitle: 'Installez la passerelle gratuite pour vMix',
    ctaDescription:
      'Activez vos sous-titres GT Title sur le port 8088 en moins de cinq minutes, sans abonnement ni capture d’écran.',
  },
};
