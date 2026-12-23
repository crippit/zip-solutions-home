import type { LandingPageData } from './types';

export const churchesData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'free-live-captions-for-churches',
    seoTitle: 'Free Live Captions for Churches & Sanctuaries (OBS, vMix, Pew Codes) | Zip Captions',
    title: 'Free Live Captions for Churches & Worship Services',
    description:
      'Add free real-time sermon captions to sanctuary screens, OBS Studio or vMix livestreams, cable TV feeds, and attendees’ phones using a Static Room Code. Zero per-viewer fees, zero ads, and built for rotating Sunday volunteers.',
    keywords:
      'free live captions for churches, church live captioning software free, sermon captions OBS, sanctuary live captions hard of hearing, church accessibility captions',
    heroNote:
      'Tested every week by church AV coordinators running livestreams, leased cable TV channels, and sanctuary side screens.',
    factsTitle: 'Church AV Essentials',
    facts: [
      { label: 'Cost', value: '$0 free forever for core live captioning, room viewing, OBS/vMix bridges, and SRT/VTT/TXT exports.' },
      { label: 'Static Room Code', value: 'Optional free login saves a permanent Session ID so pew cards and posters never change weekly.' },
      { label: 'Soundboard Input', value: 'Send one spoken-mic Aux or Mix-Minus feed via USB interface so band music does not scramble sermons.' },
      { label: 'Optional AI Tier', value: 'Add $5 to $30 USD/mo Patreon Azure AI if your sanctuary has heavy reverb or liturgical terms.' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vs Hardware Encoders vs Paid Cloud Church Captioning',
      columns: ['Zip Captions', 'Hardware Caption Encoder', 'Paid Cloud Captioning SaaS'],
      rows: [
        {
          feature: 'Upfront Cost',
          values: [
            { status: 'yes', text: '$0 (runs on an existing booth laptop or PC)' },
            { status: 'no', text: 'Typically thousands of dollars in SDI/HDMI rack hardware' },
            { status: 'no', text: 'Monthly subscription or per-minute billing' },
          ],
        },
        {
          feature: 'Per-Viewer Fees',
          values: [
            { status: 'yes', text: 'None. Unlimited viewers on the Broadcast Room Code' },
            { status: 'info', text: 'Screen/SDI output only (no viewer phone room built in)' },
            { status: 'partial', text: 'Often tiered by viewer count or hour packs' },
          ],
        },
        {
          feature: 'Sanctuary Screen + Stream Together',
          values: [
            { status: 'yes', text: 'Drive side TVs, OBS CEA-608, vMix GT Titles, and cable feeds' },
            { status: 'yes', text: 'Standard broadcast SDI/HDMI closed caption insertion' },
            { status: 'partial', text: 'Usually requires API bridges or extra Browser Sources' },
          ],
        },
        {
          feature: 'Permanent Room Link & QR Posters',
          values: [
            {
              status: 'partial',
              text: 'Static Session ID included with optional free login. Make your own QR code from that URL for pew cards.',
            },
            { status: 'no', text: 'No web room link for congregant phones' },
            { status: 'yes', text: 'Often includes built-in QR code generation' },
          ],
        },
        {
          feature: 'Offline / Zero-Internet Operation',
          values: [
            { status: 'no', text: 'Needs reliable internet in the sound booth' },
            { status: 'yes', text: 'Hardware encoders operate on local SDI without internet (if fed manually or local ASR)' },
            { status: 'no', text: 'Requires internet upload' },
          ],
        },
        {
          feature: 'SRT / VTT Export for Sermon VODs',
          values: [
            { status: 'yes', text: 'One-click local download after service ends' },
            { status: 'partial', text: 'Varies by encoder and recording setup' },
            { status: 'yes', text: 'Available in vendor dashboard' },
          ],
        },
      ],
      note: 'Fact-checked December 2026. If your booth has strict WebRTC firewall rules, test a Broadcast Room Code from a phone on guest Wi-Fi before Sunday.',
    },
    featuresTitle: 'Built for Sunday Morning Volunteers',
    featuresSubtitle:
      'Keep captions running cleanly without asking volunteers to learn new software or rebuild links every week.',
    features: [
      {
        title: 'Clean Vocal-Only Aux Send Workflow',
        description:
          'Pull a dedicated pre-fader Aux or Mix-Minus feed from your console carrying only pulpit and handheld speaking mics into a simple USB audio interface. Mute the music bus from that feed.',
      },
      {
        title: 'Static Session ID for Pew Cards',
        description:
          'Create an optional free account once to keep a permanent Broadcast Room Code and URL. If you want laminated QR pew cards, generate your own QR code pointing to that static link and paste it into our free church PDF templates.',
      },
      {
        title: 'OBS Studio, vMix & Cable TV Ready',
        description:
          'Push native CEA-608 closed captions to YouTube Live and Twitch via OBS 28+ WebSockets (port 4455), feed open captions into vMix GT Titles (port 8088), or output high-contrast text to a side projector and leased cable feed.',
      },
      {
        title: 'Tactile Pause During Worship Songs',
        description:
          'Use the free Zip Captions Companion extension with Elgato Stream Deck or Bitfocus Companion so volunteers can pause live captions with one physical button during hymns and restart cleanly for announcements.',
      },
      {
        title: 'No Ads, Zero Tracking in the Sanctuary',
        description:
          'Congregants never see pop-up ads or signup prompts when opening your Broadcast Room Code on their phones.',
      },
      {
        title: 'Instant Sermon Transcript Downloads',
        description:
          'Export .SRT, .VTT, or .TXT right after the benediction to upload cleaner subtitles to YouTube archives or print sermon notes for members who read better on paper.',
      },
    ],
    workflowTitle: 'Set Up Church Captions in 3 Steps',
    workflowSubtitle: 'Configure once on a Saturday, then let volunteers click Start on Sunday morning.',
    workflowSteps: [
      {
        title: 'Route Only Speaking Mics to USB Audio',
        description:
          'Assign pulpit, lapel, and announcement mics to a dedicated Aux send (excluding drums, keys, choir, and room ambient mics) and plug it into your booth laptop.',
      },
      {
        title: 'Pick Your Output Screens',
        description:
          'Open zipcaptions.app in Chrome, Edge, or Safari. Connect OBS WebSockets (port 4455), the free vMix Title extension (port 8088), or drag a second window onto your sanctuary display.',
      },
      {
        title: 'Share One Static Room Code',
        description:
          'With an optional free login, keep the same Broadcast URL every week. Put the code on your welcome slide (or create your own QR code for pew cards) and test from a phone on church Wi-Fi.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Automated browser captions save budgets for sermons and announcements, but they are the wrong tool in these church setups:',
      points: [
        {
          scenario: 'Live singing, choir, and worship lyrics',
          detail:
            'Automatic speech recognition scrambles lyrics sung over guitars, organs, and drums. Always display song lyrics from ProPresenter, EasyWorship, or FreeShow, and pause Zip Captions during music sets.',
        },
        {
          scenario: 'Open room mic in a reverberant stone sanctuary',
          detail:
            'Placing a laptop mic on a wooden pew or balcony picks up echo and coughing instead of the preacher. Without a direct lapel mic or soundboard Aux feed, accuracy will be poor.',
        },
        {
          scenario: 'Sound booth with no internet connection',
          detail:
            'Both free Web Speech API and optional Azure AI require live internet. A booth completely offline needs a local hardware or offline ASR pipeline.',
        },
        {
          scenario: 'Congregations needing 50+ languages with audio dubbing',
          detail:
            'Zip Captions translates text on-device in 17 languages on desktop Chrome 138+ or Edge 148+ only. It does not output spoken AI audio translation into earbuds on mobile phones; use Wordly if you need that.',
        },
      ],
    },
    video: {
      youtubeId: 'QYz4Brh66YA',
      title: 'Live Streaming with OBS Studio and Zip Captions',
      description:
        'Walkthrough showing how to pair Zip Captions with OBS Studio over WebSockets for real-time closed and open captions.',
      uploadDate: '2024-06-01',
    },
    testimonialIds: ['kevin', 'doris', 'surdophobe'],
    testimonialsHeading: 'From Church AV Coordinators & Congregation Members',
    testimonialsSubheading: 'Real feedback from weekly sanctuary, livestream, and cable TV deployments.',
    relatedTitle: 'Related Worship & Broadcast Guides',
    relatedLinks: [
      {
        title: 'Places of Worship Printable Kit',
        description: 'Download free PDF pew cards, sanctuary entrance posters, and Sunday booth checklists.',
        url: '/use-cases/places-of-worship',
      },
      {
        title: 'OBS Studio & Twitch Setup Guide',
        description: 'Configure port 4455 WebSockets (CEA-608), Browser Source overlays, and multi-PC LAN audio.',
        url: '/zip-captions-for-obs-streaming',
      },
      {
        title: 'vMix Live Captioning Setup',
        description: 'Feed clean live sermon captions straight into vMix GT Titles over port 8088.',
        url: '/vmix-live-captioning-setup',
      },
      {
        title: 'Zip Captions vs Human CART',
        description: 'When free automated sermon captions fit vs when to book a certified stenographer.',
        url: '/zip-captions-vs-cart-captioning',
      },
    ],
    faqs: [
      {
        question: 'How do churches keep worship music from garbling sermon captions?',
        answer:
          'Send a dedicated Aux or Mix-Minus feed from your soundboard that includes only spoken microphone channels (pulpit, wireless lapel, handheld announcements). Leave guitars, drums, choir, and playback tracks out of that send, and pause captioning during music sets.',
      },
      {
        question: 'Does Zip Captions create pew QR codes automatically?',
        answer:
          'No. An optional free login saves a Static Session ID and permanent stream URL. If you want scannable QR cards for pews or bulletins, paste that URL into any standard QR generator and drop the image into our free PDF templates at /use-cases/places-of-worship.',
      },
      {
        question: 'Do church volunteers pay extra when 150 members open the room code?',
        answer:
          'No. Broadcast Room Code viewing is free with no per-viewer fees. Note that PeerJS broadcasts captions peer-to-peer from the host browser, so if you expect several hundred simultaneous phones on one room, test connection behavior in advance.',
      },
      {
        question: 'When should a church consider an optional $5 to $30/mo Patreon AI tier?',
        answer:
          'Try the $0 Regular tier first with a clean soundboard Aux feed in Chrome, Edge, or Safari. Consider Azure AI ($5/mo for 5 hrs, $15/mo for 10 hrs, or $30/mo for 25 hrs in USD) if you have heavy room reverb, liturgical vocabulary, strong regional accents, or need Firefox/Brave capture.',
      },
    ],
    ctaTitle: 'Test Free Sermon Captions Before Next Sunday',
    ctaDescription:
      'Open Zip Captions on your booth laptop, connect your vocal-only USB interface, and check accuracy during rehearsal.',
  },

  fr: {
    slug: 'free-live-captions-for-churches',
    seoTitle: 'Sous-titrage en direct gratuit pour églises et lieux de culte | Zip Captions',
    title: 'Sous-titrage en direct gratuit pour les églises et lieux de culte',
    description:
      'Ajoutez des sous-titres gratuits en temps réel sur les écrans de sanctuaire, directs OBS Studio ou vMix, chaînes câblées et téléphones des fidèles via un code de salle fixe. Zéro frais par lecteur, zéro publicité.',
    keywords:
      'sous-titrage en direct gratuit église, sous-titres culte gratuit, sous-titres sermon OBS, accessibilité lieu de culte sourds, sous-titrage église vMix',
    heroNote:
      'Utilisé chaque semaine par des équipes audiovisuelles d’église en direct web, sur câble communautaire et sur écrans en salle.',
    factsTitle: 'L’essentiel pour la régie d’église',
    facts: [
      { label: 'Coût', value: '0 $ gratuit à vie pour le sous-titrage de base, la diffusion, OBS/vMix et les exports SRT/VTT/TXT.' },
      { label: 'Code de salle fixe', value: 'Un compte gratuit optionnel conserve un identifiant permanent pour vos affiches et feuillets.' },
      { label: 'Sortie de console', value: 'Envoyez uniquement les micros parlés (Aux / Mix-Minus) via USB pour éviter la musique.' },
      { label: 'Option IA', value: 'Ajoutez Azure AI (5 à 30 $ US/mois via Patreon) si votre sanctuaire réverbère beaucoup.' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vs encodeur matériel vs sous-titrage SaaS payant',
      columns: ['Zip Captions', 'Encodeur matériel SDI', 'SaaS infonuagique payant'],
      rows: [
        {
          feature: 'Coût initial',
          values: [
            { status: 'yes', text: '0 $ (tourne sur un portable ou PC existant en régie)' },
            { status: 'no', text: 'Plusieurs milliers de dollars en matériel rack SDI/HDMI' },
            { status: 'no', text: 'Abonnement mensuel ou facturation à la minute' },
          ],
        },
        {
          feature: 'Frais par spectateur',
          values: [
            { status: 'yes', text: 'Aucun frais par lecteur sur le code de salle' },
            { status: 'info', text: 'Sortie écran/SDI uniquement (pas de lecture mobile intégrée)' },
            { status: 'partial', text: 'Souvent plafonné selon le nombre de lecteurs ou d’heures' },
          ],
        },
        {
          feature: 'Écran en salle + webdiffusion',
          values: [
            { status: 'yes', text: 'Téléviseurs latéraux, OBS CEA-608, titres GT vMix et canal câblé' },
            { status: 'yes', text: 'Insertion SDI/HDMI standard pour télédiffusion' },
            { status: 'partial', text: 'Demande souvent des ponts API ou sources navigateur supplémentaires' },
          ],
        },
        {
          feature: 'Lien fixe et codes QR',
          values: [
            {
              status: 'partial',
              text: 'Identifiant fixe inclus avec compte gratuit optionnel. Créez votre propre code QR vers ce lien pour les bancs.',
            },
            { status: 'no', text: 'Aucun lien web pour téléphones' },
            { status: 'yes', text: 'Génération de code QR souvent intégrée' },
          ],
        },
        {
          feature: 'Fonctionnement hors ligne',
          values: [
            { status: 'no', text: 'Nécessite une connexion Internet fiable en régie' },
            { status: 'yes', text: 'Fonctionne sur SDI local sans Internet (avec saisie ou ASR local)' },
            { status: 'no', text: 'Exige une connexion Internet' },
          ],
        },
        {
          feature: 'Export SRT / VTT pour rediffusions',
          values: [
            { status: 'yes', text: 'Téléchargement local en un clic après l’office' },
            { status: 'partial', text: 'Variable selon l’encodeur' },
            { status: 'yes', text: 'Disponible dans le tableau de bord fournisseur' },
          ],
        },
      ],
      note: 'Faits vérifiés en décembre 2026. Si votre Wi-Fi invité bloque WebRTC, testez le code de salle sur un téléphone avant dimanche.',
    },
    featuresTitle: 'Pensé pour des bénévoles en rotation',
    featuresSubtitle:
      'Gardez des sous-titres fiables sans obliger les équipes du dimanche à reconfigurer leurs liens chaque semaine.',
    features: [
      {
        title: 'Flux Aux réservé à la voix',
        description:
          'Prélevez un départ Aux pré-fader ou Mix-Minus contenant uniquement les micros de chaire et micros parlés vers une interface audio USB. Excluez la musique et la batterie.',
      },
      {
        title: 'Identifiant de salle fixe pour les bancs',
        description:
          'Ouvrez un compte gratuit optionnel une seule fois pour obtenir un code de salle permanent. Si vous souhaitez des cartes QR laminées, générez votre propre code QR vers ce lien fixe et placez-le dans nos gabarits PDF gratuits.',
      },
      {
        title: 'OBS Studio, vMix et câble communautaire',
        description:
          'Envoyez des sous-titres codés CEA-608 vers YouTube Live et Twitch via WebSockets OBS 28+ (port 4455), alimentez des titres GT vMix (port 8088) ou affichez sur écran latéral.',
      },
      {
        title: 'Pause rapide pendant les chants',
        description:
          'Associez l’extension gratuite Zip Captions Companion à un Elgato Stream Deck ou Bitfocus Companion pour mettre en pause d’une pression pendant les cantiques.',
      },
      {
        title: 'Aucune publicité dans le sanctuaire',
        description:
          'Les fidèles qui ouvrent le code de salle sur leur téléphone ne voient aucune publicité ni écran de connexion forcée.',
      },
      {
        title: 'Exports immédiats pour les rediffusions',
        description:
          'Téléchargez le fichier .SRT, .VTT ou .TXT dès la fin du culte pour ajouter des sous-titres propres sur YouTube ou imprimer un résumé écrit.',
      },
    ],
    workflowTitle: 'Installer le sous-titrage en 3 étapes',
    workflowSubtitle: 'Configurez une fois le samedi : le dimanche, le bénévole clique simplement sur Démarrer.',
    workflowSteps: [
      {
        title: 'Isoler les micros parlés vers l’USB',
        description:
          'Assignez uniquement les micros de chaire, cravate et annonces à un départ Aux (sans orgue, batterie, chorale ni micros d’ambiance) relié au portable de régie.',
      },
      {
        title: 'Choisir vos écrans de sortie',
        description:
          'Ouvrez zipcaptions.app dans Chrome, Edge ou Safari. Connectez WebSockets OBS (port 4455), l’extension vMix (port 8088) ou un second moniteur.',
      },
      {
        title: 'Partager un seul code de salle fixe',
        description:
          'Avec une connexion gratuite optionnelle, gardez la même URL chaque semaine. Affichez le code à l’écran (ou créez votre propre code QR) et testez sur le Wi-Fi invité.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Le sous-titrage automatique sur navigateur aide pour les prédications et annonces, mais ne convient pas dans ces situations :',
      points: [
        {
          scenario: 'Chants de louange, chorale et paroles musicales',
          detail:
            'La reconnaissance vocale se brouille lorsqu’on chante sur de la musique. Affichez plutôt les paroles via ProPresenter, EasyWorship ou FreeShow et mettez Zip Captions en pause.',
        },
        {
          scenario: 'Micro d’ambiance dans un sanctuaire très réverbérant',
          detail:
            'Poser un portable sur un banc capte surtout l’écho et la toux. Sans micro-cravate direct ou sortie Aux de console, la précision sera mauvaise.',
        },
        {
          scenario: 'Régie sans aucun accès Internet',
          detail:
            'Web Speech API et Azure AI exigent tous deux Internet. Une régie totalement hors ligne demande une solution matérielle ou ASR locale.',
        },
        {
          scenario: 'Traduction audio vocale dans 50+ langues',
          detail:
            'Zip Captions traduit le texte en local dans 17 langues sur Chrome 138+ ou Edge 148+ (ordinateur) uniquement. Il ne diffuse pas de voix traduite dans des écouteurs mobiles : tournez-vous vers Wordly pour cet usage.',
        },
      ],
    },
    video: {
      youtubeId: 'QYz4Brh66YA',
      title: 'Diffusion en direct avec OBS Studio et Zip Captions',
      description:
        'Démonstration complète de la connexion WebSockets OBS Studio pour sous-titres codés et ouverts en temps réel.',
      uploadDate: '2024-06-01',
    },
    testimonialIds: ['kevin', 'doris', 'surdophobe'],
    testimonialsHeading: 'Retours d’équipes audiovisuelles et de fidèles',
    testimonialsSubheading: 'Expériences concrètes en sanctuaire, webdiffusion et télévision câblée.',
    relatedTitle: 'Autres guides utiles pour les lieux de culte',
    relatedLinks: [
      {
        title: 'Trousse imprimable Lieux de culte',
        description: 'Cartes de bancs, affiches d’entrée et listes de contrôle régie en PDF gratuit.',
        url: '/fr/use-cases/places-of-worship',
      },
      {
        title: 'Guide OBS Studio et Twitch',
        description: 'Configurer WebSockets port 4455 (CEA-608), source navigateur et audio multi-PC.',
        url: '/fr/zip-captions-for-obs-streaming',
      },
      {
        title: 'Configuration vMix en direct',
        description: 'Envoyer des sous-titres propres vers les titres GT vMix sur le port 8088.',
        url: '/fr/vmix-live-captioning-setup',
      },
      {
        title: 'Zip Captions vs sténotypie CART',
        description: 'Quand l’automatique gratuit suffit vs quand réserver un sténotypiste.',
        url: '/fr/zip-captions-vs-cart-captioning',
      },
    ],
    faqs: [
      {
        question: 'Comment éviter que la musique ne brouille les sous-titres du sermon ?',
        answer:
          'Créez un départ Aux ou Mix-Minus sur votre console de son ne contenant que les micros parlés (chaire, micro-cravate, annonces). Excluez les instruments et la chorale, et mettez en pause pendant les chants.',
      },
      {
        question: 'Zip Captions crée-t-il automatiquement des codes QR pour les bancs ?',
        answer:
          'Non. Un compte gratuit optionnel enregistre un identifiant fixe (Static Session ID) et une URL permanente. Pour imprimer des cartes QR, collez cette URL dans votre générateur QR habituel puis placez l’image dans nos gabarits PDF sur /fr/use-cases/places-of-worship.',
      },
      {
        question: 'Faut-il payer si 150 fidèles ouvrent le code de salle ?',
        answer:
          'Non. Aucun frais par lecteur n’est facturé. Comme PeerJS diffuse en pair-à-pair depuis le navigateur hôte, testez le réseau si vous attendez plusieurs centaines d’appareils simultanés.',
      },
      {
        question: 'Quand envisager un palier Patreon Azure AI (5 à 30 $ US/mois) ?',
        answer:
          'Testez d’abord le mode gratuit à 0 $ avec un flux Aux propre sur Chrome, Edge ou Safari. Envisagez Azure AI (5 $/mois pour 5 h, 15 $ pour 10 h ou 30 $ pour 25 h US) en cas de forte réverbération, de lexique liturgique spécialisé ou de besoin sur Firefox/Brave.',
      },
    ],
    ctaTitle: 'Testez les sous-titres gratuits avant dimanche',
    ctaDescription:
      'Ouvrez Zip Captions sur votre portable de régie, branchez votre sortie Aux voix et vérifiez la précision en répétition.',
  },
};
