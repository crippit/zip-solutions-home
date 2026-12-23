import type { LandingPageData } from './types';

export const municipalitiesData: Record<'en' | 'fr', LandingPageData> = {
  en: {
    slug: 'free-live-captions-for-municipalities',
    seoTitle: 'Free Live Captions for Town Halls, Libraries & Municipalities | Zip Captions',
    title: 'Free Live Captions for Town Halls, Libraries & Municipalities',
    description:
      'Make public council meetings, senior center talks, and library events accessible at $0. Pull a feed from your room mixer, show large-print captions on screen, share a Static Room Code, and export local SRT/TXT transcripts.',
    keywords:
      'free live captions for municipalities, town hall live captioning free, city council captions, public library accessibility captions, senior center live captions',
    heroNote:
      'Used in municipal public forums like the Hadley Senior Center (MA) and bilingual Quebec community spaces.',
    factsTitle: 'Public Sector Essentials',
    facts: [
      { label: 'Cost', value: '$0 free forever for town halls, public libraries, and senior centers.' },
      { label: 'Bilingual Option', value: 'Optional Azure AI tiers ($5–$30 USD/mo) handle en-US + fr-CA bilingual recognition.' },
      { label: 'Citizen Access', value: 'Static Room Code (optional free login) works in any phone or tablet browser with zero app install.' },
      { label: 'Compliance Packet', value: 'Named Quebec Law 25 Privacy Officer, 11-flow data disclosure (/privacy-and-compliance), US hosting note.' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vs Municipal Hardware Encoders vs Paid Cloud / CART',
      columns: ['Zip Captions ($0)', 'Hardware SDI Encoder', 'Paid Cloud / CART Agency'],
      rows: [
        {
          feature: 'Budget Cost',
          values: [
            { status: 'yes', text: '$0 free forever (optional $5–$30 USD/mo Azure AI)' },
            { status: 'no', text: 'Thousands in upfront rack hardware & maintenance' },
            { status: 'no', text: 'Approx. $120–$200+/hr (CART) or annual SaaS license' },
          ],
        },
        {
          feature: 'Large-Print Projector & Room Code',
          values: [
            { status: 'yes', text: 'Full-screen projector mode + Broadcast Room Code on phones/tablets' },
            { status: 'partial', text: 'Room screen/SDI output only (no phone viewing)' },
            { status: 'yes', text: 'Often includes web viewing link (StreamText/Wordly)' },
          ],
        },
        {
          feature: 'Automatic Speaker Diarization (Councillors)',
          values: [
            { status: 'no', text: 'Single continuous text stream (no per-councillor labels)' },
            { status: 'no', text: 'Single caption stream' },
            { status: 'yes', text: 'CART stenographers mark speaker changes (>>); SaaS varies' },
          ],
        },
        {
          feature: 'Official Verbatim Legal Minutes',
          values: [
            { status: 'no', text: 'Draft notes only; review before publishing official minutes' },
            { status: 'no', text: 'Depends on caption source' },
            { status: 'yes', text: 'Certified CART / court reporter provides official record' },
          ],
        },
        {
          feature: 'Canadian Data-Residency Hosting',
          values: [
            { status: 'no', text: 'Free speech uses browser vendor cloud; optional accounts/Azure hosted in US' },
            { status: 'yes', text: 'On-premises SDI processing' },
            { status: 'partial', text: 'Check vendor contract and region' },
          ],
        },
        {
          feature: 'Local SRT / VTT / TXT Export',
          values: [
            { status: 'yes', text: 'One-click download to clerk laptop for meeting replay VODs' },
            { status: 'partial', text: 'Depends on recorder/encoder model' },
            { status: 'yes', text: 'Provided after session' },
          ],
        },
      ],
      note: 'Fact-checked December 2026. Clerks and Privacy Officers can inspect every data flow and retention TTL at /privacy-and-compliance.',
    },
    featuresTitle: 'Practical Setup for Councils, Libraries & Senior Centers',
    featuresSubtitle:
      'Designed so a town clerk or AV volunteer can run captions in two minutes without procurement delays.',
    features: [
      {
        title: 'Clean Boardroom Mixer Feed',
        description:
          'Connect a dedicated Aux or line-out feed from your gooseneck council microphones into a USB audio interface on the clerk laptop. Mute ambient room mics so paper rustling does not trigger errors.',
      },
      {
        title: 'Extra-Large Print & High Contrast',
        description:
          'Older residents benefit from high-contrast dark or light themes, oversized text, and the Lexend font on a side TV, projector, or library tablet.',
      },
      {
        title: 'Static Room Code for Agenda Sheets',
        description:
          'With an optional free login, keep one permanent Broadcast Room Code for your council chamber. Add the short code to printed agendas (or generate your own QR code pointing to that static URL).',
      },
      {
        title: 'Bilingual Quebec Councils (EN + FR)',
        description:
          'Run $0 Regular captions in either English or French, or add an optional Patreon Azure AI tier for simultaneous en-US + fr-CA switching in bilingual municipal meetings.',
      },
      {
        title: 'Zero Ads, Zero Citizen Accounts',
        description:
          'Residents opening your room link on their phones never see ads, tracking cookies, or account creation prompts.',
      },
      {
        title: 'Fast Subtitle Files for Local Cable / YouTube',
        description:
          'Export .SRT or .VTT locally after adjournment to add subtitles to public-access cable replays and council YouTube recordings.',
      },
    ],
    workflowTitle: 'Deploy in Your Council Chamber in 3 Steps',
    workflowSubtitle: 'Works alongside your existing public-access stream or in-room projector.',
    workflowSteps: [
      {
        title: 'Connect Council Mics via USB',
        description:
          'Take a clean spoken-mic line output from the dais mixer into a USB audio interface plugged into your clerk laptop (Chrome, Edge, or Safari).',
      },
      {
        title: 'Set Font Size & Room Code',
        description:
          'Pick large readable sizing, high contrast, and your Static Session ID. Connect OBS Studio (port 4455) or vMix (port 8088) if you stream council meetings.',
      },
      {
        title: 'Export Draft Transcripts After Adjournment',
        description:
          'Download .SRT/.VTT for video replays and .TXT as a working draft alongside official clerk minutes.',
      },
    ],
    notRightFit: {
      title: 'When Zip Captions is NOT the right fit',
      intro:
        'Public-sector IT teams and municipal clerks should choose an alternative in these situations:',
      points: [
        {
          scenario: 'Legally binding official council minutes or hearings',
          detail:
            'Automated ASR mishears proper names, parcel numbers, and dollar figures. Always hire a certified stenographer or review audio manually for official legal records.',
        },
        {
          scenario: 'Strict Canadian-only data residency mandates',
          detail:
            'Free Web Speech API uses browser-vendor speech clouds (Google, Apple, Microsoft), and Zip Solutions’ optional backend, database, and Azure region are hosted in the United States. Record this cross-border transfer in your PIA/EFVP.',
        },
        {
          scenario: 'Council debates needing automatic per-councillor labels',
          detail:
            'Zip Captions outputs one continuous text stream with no speaker diarization. It cannot label which councillor spoke each remark.',
        },
        {
          scenario: 'Buildings with no internet connection',
          detail:
            'Zip Captions requires live internet for speech recognition and Broadcast Room viewing.',
        },
      ],
    },
    testimonialIds: ['hadley', 'kevin', 'doris'],
    testimonialsHeading: 'From Public Forums & Community Venues',
    testimonialsSubheading: 'Real feedback from municipal staff and community members.',
    relatedTitle: 'Public Sector Resources & Compliance Docs',
    relatedLinks: [
      {
        title: 'Public Sector & Seniors Printable Kit',
        description: 'Free extra-large-print handouts, entrance signs, and council booth checklists.',
        url: '/use-cases/public-sector',
      },
      {
        title: 'Privacy & Compliance Guide (Law 25 / FIPPA)',
        description: 'Complete 11-flow technical disclosure, named Privacy Officer, and US hosting note.',
        url: '/privacy-and-compliance',
      },
      {
        title: 'Zip Captions vs Human CART',
        description: 'Budget guide comparing free everyday captions against certified stenographers.',
        url: '/zip-captions-vs-cart-captioning',
      },
      {
        title: 'Free Live Captions for Churches & Venues',
        description: 'Soundboard Aux-send wiring tips shared by volunteer AV teams.',
        url: '/free-live-captions-for-churches',
      },
    ],
    faqs: [
      {
        question: 'Can citizens read captions without downloading an app or creating an account?',
        answer:
          'Yes. Residents open your Broadcast Room Code URL in any mobile or tablet browser with zero sign-up and zero ads.',
      },
      {
        question: 'Does Zip Captions replace official municipal minutes?',
        answer:
          'No. Treat exported .TXT transcripts as a helpful working draft only. Always verify names, motions, bylaws, and dollar amounts against audio or clerk notes before publishing official records.',
      },
      {
        question: 'Where is data processed for Quebec Law 25 and Canadian FIPPA reviews?',
        answer:
          'Zip Solutions never records voice audio or stores transcripts on its servers. However, free speech recognition uses browser-vendor Web Speech API clouds, and optional signed-in backend/Azure services run in the United States. Full details are listed at /privacy-and-compliance.',
      },
      {
        question: 'Can our town print a QR code on the monthly meeting agenda?',
        answer:
          'Yes, by creating your own QR code pointing to your Static Session URL (saved with an optional free login) and placing it into your agenda document or our free printable templates.',
      },
    ],
    ctaTitle: 'Make Your Next Public Meeting Accessible at $0',
    ctaDescription:
      'Test Zip Captions on your clerk laptop with a room mixer feed before your next council or library event.',
  },

  fr: {
    slug: 'free-live-captions-for-municipalities',
    seoTitle: 'Sous-titrage en direct gratuit pour conseils municipaux et bibliothèques | Zip Captions',
    title: 'Sous-titrage en direct gratuit pour conseils municipaux et bibliothèques',
    description:
      'Rendez les assemblées municipales, conférences en bibliothèque et activités des aînés accessibles à 0 $. Reliez votre console audio, projetez en gros caractères, partagez un code de salle fixe et exportez en SRT/TXT localement.',
    keywords:
      'sous-titrage conseil municipal gratuit, sous-titres assemblée municipale Québec, accessibilité bibliothèque publique, sous-titres centre aînés, Loi 25 municipalité',
    heroNote:
      'Utilisé dans des forums municipaux publics comme le centre des aînés de Hadley (MA) et des milieux communautaires bilingues au Québec.',
    factsTitle: 'L’essentiel pour le secteur public',
    facts: [
      { label: 'Coût', value: '0 $ gratuit à vie pour mairies, bibliothèques publiques et centres des aînés.' },
      { label: 'Option bilingue', value: 'Paliers Azure AI optionnels (5–30 $ US/mois) pour fr-CA + en-US simultané.' },
      { label: 'Accès citoyen', value: 'Code de salle fixe (compte gratuit optionnel) dans tout navigateur sans appli.' },
      { label: 'Conformité Loi 25', value: 'Responsable nommé, 11 flux documentés (/fr/privacy-and-compliance), hébergement US indiqué.' },
    ],
    comparisonTable: {
      caption: 'Zip Captions vs encodeur matériel SDI vs agence SaaS / CART',
      columns: ['Zip Captions (0 $)', 'Encodeur matériel SDI', 'Agence cloud / CART'],
      rows: [
        {
          feature: 'Impact budgétaire',
          values: [
            { status: 'yes', text: '0 $ gratuit à vie (Azure AI optionnel 5–30 $ US/mois)' },
            { status: 'no', text: 'Milliers de dollars en matériel rack et entretien' },
            { status: 'no', text: 'Env. 120–200 $+/h (CART) ou licence annuelle' },
          ],
        },
        {
          feature: 'Gros caractères + code de salle',
          values: [
            { status: 'yes', text: 'Mode projecteur plein écran et code de salle mobile/tablette' },
            { status: 'partial', text: 'Écran de salle / SDI uniquement (pas de lecture mobile)' },
            { status: 'yes', text: 'Inclut souvent un lien web (StreamText/Wordly)' },
          ],
        },
        {
          feature: 'Identification auto des élus',
          values: [
            { status: 'no', text: 'Flux texte continu unique (pas d’étiquette par élu)' },
            { status: 'no', text: 'Flux continu unique' },
            { status: 'yes', text: 'Les sténotypistes CART marquent les changements (>>)' },
          ],
        },
        {
          feature: 'Procès-verbal officiel mot à mot',
          values: [
            { status: 'no', text: 'Brouillon de travail seulement ; vérifier avant adoption' },
            { status: 'no', text: 'Dépend de la source de saisie' },
            { status: 'yes', text: 'Le CART / sténographe fournit un document officiel' },
          ],
        },
        {
          feature: 'Résidence des données au Canada',
          values: [
            { status: 'no', text: 'Web Speech API navigateur ; comptes/Azure optionnels hébergés aux États-Unis' },
            { status: 'yes', text: 'Traitement SDI sur site' },
            { status: 'partial', text: 'Vérifier la région contractuelle du fournisseur' },
          ],
        },
        {
          feature: 'Export local SRT / VTT / TXT',
          values: [
            { status: 'yes', text: 'Téléchargement en un clic sur le poste du greffier' },
            { status: 'partial', text: 'Selon le modèle d’encodeur' },
            { status: 'yes', text: 'Remis après la séance' },
          ],
        },
      ],
      note: 'Faits vérifiés en décembre 2026. Les greffiers et responsables de la protection des renseignements peuvent consulter les 11 flux sur /fr/privacy-and-compliance.',
    },
    featuresTitle: 'Installation pratique en mairie, bibliothèque et centre des aînés',
    featuresSubtitle:
      'Pensé pour qu’un greffier ou technicien municipal lance les sous-titres en deux minutes.',
    features: [
      {
        title: 'Flux propre depuis la console des micros',
        description:
          'Branchez la sortie Aux ou ligne des micros col-de-cygne vers une interface audio USB. Coupez les micros d’ambiance pour éviter le bruit des feuilles.',
      },
      {
        title: 'Très gros caractères et fort contraste',
        description:
          'Idéal pour les personnes aînées grâce aux thèmes contrastés, grandes polices et police Lexend sur écran latéral ou tablette.',
      },
      {
        title: 'Code de salle fixe pour les ordres du jour',
        description:
          'Avec un compte gratuit optionnel, conservez un seul code de salle permanent pour la salle du conseil. Ajoutez-le à vos ordres du jour imprimés (ou créez votre propre code QR vers l’URL fixe).',
      },
      {
        title: 'Séances bilingues au Québec (FR + EN)',
        description:
          'Utilisez le gratuit en français ou en anglais, ou activez un palier Azure AI optionnel pour la reconnaissance simultanée fr-CA + en-US.',
      },
      {
        title: 'Zéro publicité, zéro compte citoyen',
        description:
          'Les citoyens ouvrent le lien sans publicité, sans traceurs et sans création de compte.',
      },
      {
        title: 'Sous-titres rapides pour YouTube et câble local',
        description:
          'Exportez en .SRT ou .VTT dès la levée de séance pour sous-titrer vos rediffusions vidéo.',
      },
    ],
    workflowTitle: 'Déployer dans la salle du conseil en 3 étapes',
    workflowSubtitle: 'Fonctionne avec votre diffusion câblée/web existante ou un simple projecteur.',
    workflowSteps: [
      {
        title: 'Relier les micros de table en USB',
        description:
          'Branchez la sortie voix propre de la console sur le portable du greffier (Chrome, Edge ou Safari).',
      },
      {
        title: 'Régler la taille et le code de salle',
        description:
          'Choisissez gros caractères, fort contraste et votre identifiant fixe. Reliez OBS (port 4455) ou vMix (port 8088) au besoin.',
      },
      {
        title: 'Exporter les brouillons après la séance',
        description:
          'Téléchargez .SRT/.VTT pour la vidéo et .TXT comme brouillon de soutien au greffe.',
      },
    ],
    notRightFit: {
      title: "Quand Zip Captions n'est PAS le bon choix",
      intro:
        'Les municipalités et organismes publics doivent choisir une autre solution dans ces cas :',
      points: [
        {
          scenario: 'Procès-verbaux officiels ou audiences juridiques',
          detail:
            'La reconnaissance automatique peut déformer un nom propre, un numéro de lot ou un montant. Engagez un sténotypiste certifié ou révisez manuellement l’audio.',
        },
        {
          scenario: 'Exigence stricte d’hébergement exclusivement canadien',
          detail:
            'Web Speech API passe par le fournisseur du navigateur (Google, Apple, Microsoft) et les services optionnels avec compte/Azure sont hébergés aux États-Unis. Documentez ce transfert dans votre EFVP.',
        },
        {
          scenario: 'Débats nécessitant le nom automatique de chaque élu',
          detail:
            'Zip Captions produit un flux texte continu unique sans diarisation par conseiller.',
        },
        {
          scenario: 'Locaux sans accès Internet',
          detail:
            'Internet est requis pour la reconnaissance vocale et la diffusion de salle.',
        },
      ],
    },
    testimonialIds: ['hadley', 'kevin', 'doris'],
    testimonialsHeading: 'Retours de forums publics et communautés',
    testimonialsSubheading: 'Expériences concrètes d’équipes municipales et de citoyens.',
    relatedTitle: 'Ressources secteur public et conformité',
    relatedLinks: [
      {
        title: 'Trousse imprimable Secteur public et aînés',
        description: 'Fiches en très gros caractères, affiches d’entrée et listes de contrôle PDF.',
        url: '/fr/use-cases/public-sector',
      },
      {
        title: 'Confidentialité et conformité (Loi 25 / FIPPA)',
        description: '11 flux de données, responsable Loi 25 nommé et mention d’hébergement US.',
        url: '/fr/privacy-and-compliance',
      },
      {
        title: 'Zip Captions vs sténotypie CART',
        description: 'Comparer le gratuit quotidien aux sténotypistes certifiés.',
        url: '/fr/zip-captions-vs-cart-captioning',
      },
      {
        title: 'Sous-titrage gratuit pour les églises',
        description: 'Conseils de câblage Aux sur console audio pour bénévoles.',
        url: '/fr/free-live-captions-for-churches',
      },
    ],
    faqs: [
      {
        question: 'Les citoyens doivent-ils télécharger une application ou créer un compte ?',
        answer:
          'Non. Ils ouvrent l’URL de votre code de salle dans n’importe quel navigateur mobile ou tablette sans compte ni publicité.',
      },
      {
        question: 'Zip Captions remplace-t-il le procès-verbal officiel ?',
        answer:
          'Non. Le fichier .TXT sert uniquement de brouillon de travail. Vérifiez toujours les noms, règlements, résolutions et montants avant publication officielle.',
      },
      {
        question: 'Où transitent les données selon la Loi 25 et FIPPA ?',
        answer:
          'Solutions Zip n’enregistre jamais l’audio et ne stocke pas les transcriptions sur ses serveurs. La reconnaissance gratuite passe par le navigateur et les services optionnels (compte/Azure) sont hébergés aux États-Unis. Détails sur /fr/privacy-and-compliance.',
      },
      {
        question: 'Peut-on imprimer un code QR sur l’ordre du jour mensuel ?',
        answer:
          'Oui, en générant votre propre code QR vers votre URL fixe (enregistrée via un compte gratuit optionnel) puis en l’insérant dans votre document ou nos gabarits PDF.',
      },
    ],
    ctaTitle: 'Rendez votre prochaine séance publique accessible à 0 $',
    ctaDescription:
      'Testez Zip Captions sur le portable du greffe avec la sortie de votre console avant votre prochaine assemblée.',
  },
};
