import type { LandingPageData } from './types';

export const eventsData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'zip-captions-for-events',
    seoTitle: 'Live Event Captioning Quebec / Montreal & Conference Broadcast Rooms | Zip Solutions',
    title: 'Live Event Captioning & Conference Broadcast Rooms',
    description:
      'Start free with browser Broadcast Room Codes for single-room talks, or hire our Montreal, Quebec team for managed multi-room conference captioning, hybrid production, and scripted theatre surtitles.',
    keywords:
      'live event captioning Quebec, live event captioning Montreal, conference surtitles captioning, Broadcast Room Code attendee captions, hybrid event production Quebec',
    heroPrimaryCta: { text: 'Launch Free App', url: 'https://zipcaptions.app', external: true },
    heroSecondaryCta: { text: 'Enterprise Quote Calculator', url: '/enterprise-pricing' },
    heroNote:
      'Based near Montreal, Quebec, Canada. On-site production across Montreal, Quebec, and Canada; remote captioning and virtual events worldwide.',
    factsTitle: 'Event Production & Captioning at a Glance',
    facts: [
      { label: 'Self-Serve Tier', value: '$0 free forever for single-room browser captions, stage displays, and Broadcast Room Codes.' },
      { label: 'Managed Events', value: '$1,000 CAD Day 1 (1 room + dedicated support), +$250 CAD/extra day, +$200 CAD/room/day.' },
      { label: 'Bilingual EN / FR', value: 'English and Canadian French team, signage templates, and live vocabulary prep.' },
      { label: 'Procurement', value: 'Official Purchase Orders (POs), institutional invoices, and CAD or USD quoting.' },
    ],
    serviceBridge: {
      heading: 'Self-Serve Free App or Managed Event Production',
      subheading:
        'Run your own laptop and soundboard feed for free, or bring in our engineers for multi-room summits and scripted stage shows.',
      cards: [
        {
          title: 'Self-Serve Free App',
          priceLabel: '$0 Free Forever',
          description:
            'Built for workshops, community meetups, university panels, and single-room talks using your own laptop and mixer send.',
          points: [
            'Broadcast Room Code & stream URL with zero per-viewer fees',
            'Stage confidence monitor & projector output',
            'Local SRT/VTT/TXT transcript exports after each talk',
            'OBS Studio WebSocket & vMix Title bridges included',
          ],
          ctaText: 'Launch Free App',
          ctaUrl: 'https://zipcaptions.app',
          external: true,
        },
        {
          title: 'Managed Live Event & Hybrid Services',
          priceLabel: 'From $1,000 CAD / Day 1',
          description:
            'Built for multi-room conferences, bilingual Quebec/Montreal summits, municipal assemblies, and scripted theatre surtitles.',
          points: [
            'Dedicated technical engineer & pre-event AV check',
            'Custom agenda/acronym prep & bilingual EN/FR setup',
            'Multi-room Broadcast Room Codes (+$200 CAD/room/day)',
            'Manual live-cued surtitles for plays, musicals & operas',
          ],
          ctaText: 'Build an Enterprise Quote',
          ctaUrl: '/enterprise-pricing',
          dark: true,
        },
      ],
    },
    comparisonTable: {
      caption: 'Self-Serve Zip Captions vs Managed Zip Solutions Events vs Enterprise Cloud (Wordly)',
      columns: ['Self-Serve Free App', 'Managed Zip Events', 'Wordly (Enterprise Cloud)'],
      highlightColumnIndex: 1,
      rows: [
        {
          feature: 'Starting Price',
          values: [
            { status: 'yes', text: '$0 free forever' },
            { status: 'partial', text: '$1,000 CAD Day 1 (+$250/day, +$200/room/day)' },
            { status: 'no', text: 'Approx. $1,000–$1,500 USD per 10-hour annual pack' },
          ],
        },
        {
          feature: 'Built-In QR Code Generation',
          values: [
            { status: 'partial', text: 'Room Code & URL only; generate your own QR code if wanted' },
            { status: 'yes', text: 'Our team prints/supplies QR posters pointing to your room URL' },
            { status: 'yes', text: 'Built-in QR code sharing' },
          ],
        },
        {
          feature: 'Spoken AI Audio Translation (50+ Languages)',
          values: [
            { status: 'no', text: 'Text only (17 languages local Chrome 138+ / Edge 148+)' },
            { status: 'no', text: 'Text-focused EN/FR & local translation' },
            { status: 'yes', text: '50–60+ spoken audio & text languages' },
          ],
        },
        {
          feature: 'Manual Scripted Theatre Surtitles',
          values: [
            { status: 'no', text: 'Automated ASR only' },
            { status: 'yes', text: 'Pre-loaded script manually cued live' },
            { status: 'no', text: 'Automated ASR only' },
          ],
        },
        {
          feature: 'SOC 2 Type II / ISO 27001 / HIPAA',
          values: [
            { status: 'no', text: 'No (minimal local-first architecture)' },
            { status: 'no', text: 'No (see /privacy-and-compliance)' },
            { status: 'yes', text: 'SOC 2 Type II, ISO 27001, HIPAA support' },
          ],
        },
      ],
      note: 'Fact-checked December 2026. For conferences needing 50+ language audio dubbing or SOC 2 Type II audits, Wordly is a better match.',
    },
    featuresTitle: 'Display Modes for Physical Venues',
    featuresSubtitle:
      'Give attendees readable captions without blocking stage sightlines.',
    features: [
      {
        title: 'Broadcast Room Codes on Attendee Phones',
        description:
          'Post your room code on a door sign or opening slide. Attendees open the link in their mobile browser with zero app download. If you want scannable QR posters, create your own QR code pointing to your static room URL.',
      },
      {
        title: 'Stage Monitors & LED Walls',
        description:
          'Drive high-contrast open captions on confidence monitors, side TVs, or auditorium projectors matched to venue lighting.',
      },
      {
        title: 'Scripted Theatre Surtitles',
        description:
          'Unlike automated speech-to-text, scripted stage plays and musicals get pre-loaded, manually cued surtitles timed to actors’ exact pacing.',
      },
      {
        title: 'Hybrid & Multi-Room Switching',
        description:
          'Our production team integrates remote speakers with mix-minus audio, hardwired networking, and vMix/OBS switching across concurrent rooms.',
      },
      {
        title: 'Bilingual Quebec / Montreal Coverage',
        description:
          'On-site English and Canadian French support across Greater Montreal, Quebec City, and Canada, plus remote captioning worldwide.',
      },
      {
        title: 'Zero Per-Attendee Fees',
        description:
          'Broadcast Room Code viewing never adds per-viewer surcharges whether 30 or 300 attendees follow along.',
      },
    ],
    workflowTitle: 'How We Support Your Event',
    workflowSubtitle: 'Three clear steps from inquiry to closing remarks.',
    workflowSteps: [
      {
        title: 'Plan Room Count & Audio Routing',
        description:
          'Share your room count, dates, and display needs (Broadcast Room Codes, stage screens, hybrid streaming, or scripted surtitles).',
      },
      {
        title: 'Pre-Event Tech Check & Lexicon Prep',
        description:
          'We test the podium Aux send, check network stability, and prepare speaker names, acronyms, and bilingual terminology.',
      },
      {
        title: 'Show-Day Execution & Exports',
        description:
          'Attendees read captions smoothly while our team monitors feeds and prepares post-event .SRT/.TXT exports.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Event planners should choose a different vendor in these situations:',
      points: [
        {
          scenario: 'Need 50+ language spoken AI audio dubbing in earbuds',
          detail:
            'Zip Captions is text-only with 17 local translation languages on desktop Chrome 138+ or Edge 148+. Use Wordly for mobile voice dubbing.',
        },
        {
          scenario: 'Strict SOC 2 Type II, ISO 27001, or HIPAA audit mandates',
          detail:
            'Zip Solutions is not SOC 2 Type II or ISO 27001 certified. Read our technical disclosure at /privacy-and-compliance or pick a certified enterprise vendor.',
        },
        {
          scenario: 'Legal accommodation requiring certified human CART',
          detail:
            'When an attendee formally requests a certified stenographer, do not substitute self-serve automated ASR without explicit consent.',
        },
        {
          scenario: 'Unreliable venue Wi-Fi with 500+ phones on one peer-to-peer room',
          detail:
            'PeerJS broadcasts captions peer-to-peer from the host browser. Very large audiences or locked-down hotel Wi-Fi should be stress-tested beforehand or paired with a room projector.',
        },
      ],
    },
    testimonialIds: ['hadley', 'videoeng', 'kevin'],
    testimonialsHeading: 'From Public Forums & Production Engineers',
    testimonialsSubheading:
      'How municipalities, churches, and live video engineers deploy Zip Captions on-site.',
    relatedTitle: 'Event Quotes & Printable Kits',
    relatedLinks: [
      {
        title: 'Enterprise Pricing Calculator (PO Ready)',
        description: 'Estimate multi-day, multi-room pricing in CAD or USD.',
        url: '/enterprise-pricing',
      },
      {
        title: 'Custom Live Event & Surtitle Quotes',
        description: 'Submit venue specs for managed captioning or scripted theatre surtitles.',
        url: '/live-event-quotes',
      },
      {
        title: 'Community Theater & Auditorium Surtitles',
        description: 'Honest split between free talkback captions and manual script cueing.',
        url: '/community-theater-auditorium-surtitles',
      },
      {
        title: 'Printable Event Signs & AV Checklists',
        description: 'Free door posters, tent cards, pre-show slides, and crew checklists.',
        url: '/use-cases/live-events',
      },
    ],
    faqs: [
      {
        question: 'How is managed Enterprise / Live Event pricing calculated?',
        answer:
          'Supported live events are $1,000 CAD for Day 1 (includes 1 primary room and dedicated support), $250 CAD for each additional event day, and $200 CAD per day for each additional concurrent room. Official POs and invoices are supported in CAD or USD.',
      },
      {
        question: 'Does the free app generate QR codes for room doors?',
        answer:
          'No. The self-serve app generates a Broadcast Room Code and direct stream URL (permanent Static Session ID with an optional free login). Create your own QR code from that URL for posters, or book our managed event service and we will prepare the signage.',
      },
      {
        question: 'Do you cover on-site events in Montreal and across Quebec?',
        answer:
          'Yes. Zip Solutions is based near Montreal, Quebec, Canada and provides bilingual EN/FR on-site captioning, hybrid production, and scripted surtitles across Quebec and Canada, plus remote support worldwide.',
      },
      {
        question: 'Do you charge per attendee who opens the Broadcast Room Code?',
        answer:
          'No. There are zero per-viewer fees on Broadcast Room Codes.',
      },
    ],
    ctaTitle: 'Plan Honest, Accessible Captioning for Your Event',
    ctaDescription:
      'Start free in your browser right now, or build a CAD/USD quote with our Montreal team.',
  },

  fr: {
    slug: 'zip-captions-for-events',
    seoTitle: 'Sous-titrage événementiel Montréal / Québec et codes de salle | Solutions Zip',
    title: 'Sous-titrage d’événements en direct et codes de salle',
    description:
      'Démarrez gratuitement avec les codes de salle Broadcast pour une salle unique, ou confiez à notre équipe de Montréal/Québec le sous-titrage multi-salles, la production hybride et les surtitres de théâtre.',
    keywords:
      'sous-titrage événementiel Québec, sous-titrage conférence Montréal, surtitres théâtre conférence, codes de salle sous-titres, production événement hybride Québec',
    heroPrimaryCta: { text: 'Lancer l’appli gratuite', url: 'https://zipcaptions.app', external: true },
    heroSecondaryCta: { text: 'Calculateur devis Entreprise', url: '/fr/enterprise-pricing' },
    heroNote:
      'Basé près de Montréal, Québec, Canada. Sur place au Québec et au Canada ; soutien à distance partout dans le monde.',
    factsTitle: 'L’essentiel pour les événements',
    facts: [
      { label: 'Libre-service', value: '0 $ gratuit à vie pour une salle, affichage scène et codes de salle Broadcast.' },
      { label: 'Événements gérés', value: '1 000 $ CA jour 1 (1 salle + technicien), +250 $ CA/jour add., +200 $ CA/salle/jour.' },
      { label: 'Bilingue FR / EN', value: 'Équipe française et anglaise, gabarits d’affiches et préparation du lexique.' },
      { label: 'Facturation', value: 'Bons de commande (PO) officiels et devis en CAD ou USD.' },
    ],
    serviceBridge: {
      heading: 'Application gratuite ou production événementielle gérée',
      subheading:
        'Utilisez votre propre portable gratuitement, ou faites appel à notre équipe pour vos sommets multi-salles et spectacles écrits.',
      cards: [
        {
          title: 'Application gratuite libre-service',
          priceLabel: '0 $ gratuit à vie',
          description:
            'Idéal pour ateliers, rencontres citoyennes, panels universitaires et conférences d’une salle.',
          points: [
            'Code de salle Broadcast et URL directe sans frais par lecteur',
            'Écran de retour scène et sortie projecteur',
            'Export local SRT/VTT/TXT après chaque intervention',
            'Passerelles OBS Studio WebSocket et titres GT vMix incluses',
          ],
          ctaText: 'Lancer l’appli gratuite',
          ctaUrl: 'https://zipcaptions.app',
          external: true,
        },
        {
          title: 'Services gérés événements et hybrides',
          priceLabel: 'Dès 1 000 $ CA / jour 1',
          description:
            'Conçu pour congrès multi-salles, sommets bilingues Montréal/Québec, assemblées municipales et surtitres de théâtre.',
          points: [
            'Technicien dédié et test AV préalable',
            'Lexique de sigles, noms propres et préparation bilingue FR/EN',
            'Codes de salle multi-salles (+200 $ CA/salle/jour)',
            'Surtitres manuels synchronisés pour pièces, comédies musicales et opéras',
          ],
          ctaText: 'Bâtir un devis Entreprise',
          ctaUrl: '/fr/enterprise-pricing',
          dark: true,
        },
      ],
    },
    comparisonTable: {
      caption: 'Libre-service gratuit vs Événements gérés Solutions Zip vs Wordly',
      columns: ['Libre-service gratuit', 'Événements gérés Zip', 'Wordly (nuage entreprise)'],
      highlightColumnIndex: 1,
      rows: [
        {
          feature: 'Tarif de départ',
          values: [
            { status: 'yes', text: '0 $ gratuit à vie' },
            { status: 'partial', text: '1 000 $ CA jour 1 (+250 $/jour, +200 $/salle/jour)' },
            { status: 'no', text: 'Env. 1 000–1 500 $ US pour 10 h/an' },
          ],
        },
        {
          feature: 'Génération de codes QR intégrée',
          values: [
            { status: 'partial', text: 'Code de salle et URL ; créez votre propre QR au besoin' },
            { status: 'yes', text: 'Notre équipe prépare vos affiches QR vers l’URL fixe' },
            { status: 'yes', text: 'Codes QR intégrés' },
          ],
        },
        {
          feature: 'Traduction audio parlée IA (50+ langues)',
          values: [
            { status: 'no', text: 'Texte uniquement (17 langues locales Chrome 138+ / Edge 148+)' },
            { status: 'no', text: 'Texte FR/EN et traduction locale' },
            { status: 'yes', text: '50–60+ langues audio et texte' },
          ],
        },
        {
          feature: 'Surtitrage manuel au script (théâtre)',
          values: [
            { status: 'no', text: 'ASR automatique seulement' },
            { status: 'yes', text: 'Script préchargé déclenché à la main' },
            { status: 'no', text: 'ASR automatique seulement' },
          ],
        },
        {
          feature: 'SOC 2 Type II / ISO 27001 / HIPAA',
          values: [
            { status: 'no', text: 'Non (architecture locale minimaliste)' },
            { status: 'no', text: 'Non (voir /fr/privacy-and-compliance)' },
            { status: 'yes', text: 'SOC 2 Type II, ISO 27001, HIPAA' },
          ],
        },
      ],
      note: 'Faits vérifiés en décembre 2026. Pour un doublage audio en 50+ langues ou un audit SOC 2 Type II, Wordly convient mieux.',
    },
    featuresTitle: 'Modes d’affichage pour vos salles',
    featuresSubtitle:
      'Offrez un texte lisible sans gêner la vue sur la scène.',
    features: [
      {
        title: 'Codes de salle Broadcast sur téléphone',
        description:
          'Affichez votre code de salle à la porte ou sur la diapositive d’accueil. Aucune application à installer. Pour une affiche QR, générez votre propre code QR vers l’URL fixe.',
      },
      {
        title: 'Moniteurs de scène et murs DEL',
        description:
          'Diffusez des sous-titres contrastés sur moniteurs de rappel, téléviseurs latéraux ou projecteurs adaptés à l’éclairage.',
      },
      {
        title: 'Surtitres manuels de théâtre',
        description:
          'Les pièces et comédies musicales reçoivent des surtitres préchargés et déclenchés en direct selon le rythme exact des acteurs.',
      },
      {
        title: 'Réalisation hybride et multi-salles',
        description:
          'Intégration d’intervenants à distance (mix-minus sans écho), réseau filaire et commutation OBS/vMix.',
      },
      {
        title: 'Couverture bilingue Montréal / Québec',
        description:
          'Équipe sur place dans le Grand Montréal, à Québec et au Canada ; soutien à distance à l’international.',
      },
      {
        title: 'Zéro frais par participant',
        description:
          'Aucun supplément par lecteur sur le code de salle Broadcast, pour 30 comme pour 300 personnes.',
      },
    ],
    workflowTitle: 'Comment nous accompagnons votre événement',
    workflowSubtitle: 'Trois étapes claires de la demande jusqu’au mot de la fin.',
    workflowSteps: [
      {
        title: 'Planifier les salles et le routage audio',
        description:
          'Précisez le nombre de salles, vos dates et vos besoins (codes de salle, écrans, hybride ou surtitres).',
      },
      {
        title: 'Tests techniques et lexique',
        description:
          'Vérification du départ Aux pupitre, du réseau et préparation des noms propres, sigles et termes bilingues.',
      },
      {
        title: 'Exécution le jour J et exports',
        description:
          'Suivi technique en direct et remise des fichiers locaux .SRT/.TXT après la clôture.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Choisissez un autre fournisseur dans ces cas précis :',
      points: [
        {
          scenario: 'Besoin de doublage audio IA dans 50+ langues',
          detail:
            'Zip Captions produit du texte uniquement (17 langues locales sur Chrome 138+ / Edge 148+). Utilisez Wordly pour la traduction vocale mobile.',
        },
        {
          scenario: 'Exigences SOC 2 Type II, ISO 27001 ou HIPAA',
          detail:
            'Solutions Zip ne détient pas ces certifications. Consultez /fr/privacy-and-compliance ou choisissez un fournisseur certifié.',
        },
        {
          scenario: 'Accommodement légal exigeant un sténotypiste CART',
          detail:
            'Ne remplacez jamais un sténotypiste humain exigé formellement par de l’ASR automatique sans accord explicite.',
        },
        {
          scenario: 'Wi-Fi d’hôtel fragile avec 500+ téléphones sur une salle',
          detail:
            'PeerJS diffuse en pair-à-pair depuis l’hôte. Les très grands groupes exigent un test préalable ou un projecteur principal.',
        },
      ],
    },
    testimonialIds: ['hadley', 'videoeng', 'kevin'],
    testimonialsHeading: 'Retours de forums citoyens et techniciens vidéo',
    testimonialsSubheading:
      'Utilisation concrète par des municipalités, églises et équipes de diffusion.',
    relatedTitle: 'Devis et trousses imprimables',
    relatedLinks: [
      {
        title: 'Calculateur de devis Entreprise (PO)',
        description: 'Estimez vos coûts multi-jours et multi-salles en CAD ou USD.',
        url: '/fr/enterprise-pricing',
      },
      {
        title: 'Devis sur mesure événements et surtitres',
        description: 'Décrivez votre salle pour un accompagnement géré ou surtitrage théâtre.',
        url: '/fr/live-event-quotes',
      },
      {
        title: 'Surtitrage théâtre communautaire',
        description: 'Distinction honnête entre causeries automatiques et pièces surtitrées à la main.',
        url: '/fr/community-theater-auditorium-surtitles',
      },
      {
        title: 'Affiches et listes de contrôle PDF',
        description: 'Modèles gratuits pour portes, tables et équipes AV.',
        url: '/fr/use-cases/live-events',
      },
    ],
    faqs: [
      {
        question: 'Comment est calculé le tarif géré Entreprise / Événements ?',
        answer:
          '1 000 $ CA pour le jour 1 (1 salle principale et soutien dédié), 250 $ CA par jour supplémentaire et 200 $ CA par jour par salle concurrente additionnelle. Facturation sur bon de commande en CAD ou USD.',
      },
      {
        question: 'L’appli gratuite génère-t-elle des codes QR ?',
        answer:
          'Non. Le libre-service génère un code de salle et une URL directe (fixe avec compte gratuit optionnel). Générez votre propre QR pour vos affiches, ou demandez notre service géré qui prépare la signalisation.',
      },
      {
        question: 'Intervenez-vous sur place à Montréal et au Québec ?',
        answer:
          'Oui. Solutions Zip est établi près de Montréal et intervient en français et en anglais partout au Québec et au Canada, et à distance ailleurs.',
      },
      {
        question: 'Y a-t-il des frais par participant qui ouvre le code de salle ?',
        answer:
          'Non. Zéro frais par lecteur sur les codes de salle Broadcast.',
      },
    ],
    ctaTitle: 'Planifiez un sous-titrage fiable pour votre événement',
    ctaDescription:
      'Démarrez gratuitement dans votre navigateur ou obtenez un devis instantané en CAD/USD.',
  },
};
