import type { ComparisonPageData } from './types';

export const wordlyData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'zip-captions-vs-wordly',
    seoTitle: 'Zip Captions vs Wordly — Honest Pricing, Translation & SLA Comparison | Zip Solutions',
    title: 'Zip Captions vs Wordly',
    description:
      'Wordly is built for enterprises needing 50+ languages, AI voice dubbing, SOC 2 Type II, and 24/7 support starting around $1,000–$1,500 per 10 hours. Zip Captions gives you free live captions and local translation with zero account barriers.',
    keywords:
      'Zip Captions vs Wordly, Wordly alternative free, Wordly pricing vs free live captions, conference live translation alternative, Wordly OBS captions',
    tableCaption: 'Zip Captions vs Wordly: Feature, Pricing & Compliance Breakdown',
    columns: ['Zip Captions', 'Wordly (wordly.ai)'],
    rows: [
      {
        feature: 'Starting Price',
        values: [
          { status: 'yes', text: '$0 free forever for core live captioning; optional $5 to $30 USD/mo personal AI; $1,000 CAD Day 1 managed events' },
          { status: 'no', text: 'Approx. $1,000–$1,500 USD for a 10-hour annual starter package (~$100–$150/hr)' },
        ],
      },
      {
        feature: 'Permanent Free Tier',
        values: [
          { status: 'yes', text: 'Unlimited Regular captioning and room viewing at $0' },
          { status: 'no', text: 'No permanent free tier (demo/trial via sales only)' },
        ],
      },
      {
        feature: 'Spoken AI Audio Translation (Voice)',
        values: [
          { status: 'no', text: 'Text captions only (no synthesized voice audio output)' },
          { status: 'yes', text: 'Simultaneous AI spoken audio translation plus text subtitles' },
        ],
      },
      {
        feature: 'Live Text Translation Languages',
        values: [
          { status: 'partial', text: '17 target languages on-device (desktop Chrome 138+ / Edge 148+ only)' },
          { status: 'yes', text: '50–60+ attendee languages on any device at one flat hourly rate' },
        ],
      },
      {
        feature: 'Built-In QR Code Sharing',
        values: [
          {
            status: 'partial',
            text: 'Broadcast Room Code & stream URL included. Generate your own QR code from that link if desired.',
          },
          { status: 'yes', text: 'Built-in QR code session sharing inside Wordly' },
        ],
      },
      {
        feature: 'Custom Glossaries & AI Summaries',
        values: [
          { status: 'no', text: 'No built-in AI meeting summaries or custom glossary uploader (export TXT for your own tools)' },
          { status: 'yes', text: 'Uploadable terminology glossaries and post-session AI summaries' },
        ],
      },
      {
        feature: 'OBS Studio Integration',
        values: [
          { status: 'yes', text: 'Native OBS 28+ WebSockets (CEA-608 closed captions) plus Browser Source overlay' },
          { status: 'yes', text: 'Browser Source subtitle display (display.wordly.ai/subtitle)' },
        ],
      },
      {
        feature: 'vMix & Stream Deck Bridges',
        values: [
          { status: 'yes', text: 'Free Chrome extensions for vMix GT Titles and Bitfocus Companion' },
          { status: 'partial', text: 'Browser Source / NDI workflows rather than dedicated Zip vMix extension' },
        ],
      },
      {
        feature: 'Enterprise Meeting Connectors',
        values: [
          { status: 'no', text: 'No native Zoom, Webex, or Cvent marketplace bot' },
          { status: 'yes', text: 'Integrates with Zoom, Microsoft Teams, Google Meet, Webex, and Cvent' },
        ],
      },
      {
        feature: 'SOC 2 Type II / ISO 27001 / HIPAA',
        values: [
          { status: 'no', text: 'Not SOC 2 Type II, ISO 27001, or HIPAA certified (see /privacy-and-compliance)' },
          { status: 'yes', text: 'SOC 2 Type II compliant, ISO 27001 certified, supports HIPAA/GDPR/DPF' },
        ],
      },
      {
        feature: 'Open Source & Local Transcript Storage',
        values: [
          { status: 'yes', text: 'GNU GPL-3.0 open source; zero server-side transcript uploads; no mandatory login' },
          { status: 'no', text: 'Proprietary cloud platform; vendor hosts session transcripts and summaries' },
        ],
      },
    ],
    chooseZipTitle: 'Choose Zip Captions When…',
    chooseZipPoints: [
      'You need reliable live same-language captions for a church, classroom, municipality, or stream with a $0 budget.',
      'Your audience brings desktop laptops (Chrome 138+ or Edge 148+) and 17 on-device text translation languages cover your room.',
      'You run OBS Studio with native CEA-608 closed captions, vMix GT Titles, Twitch chat captions, or Elgato Stream Deck triggers.',
      'You do not want transcripts uploaded to a third-party cloud database or locked behind annual hour packages.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'Your attendees want synthesized AI voice audio translation through earbuds in 50+ languages on iOS and Android phones.',
      'Procurement requires SOC 2 Type II, ISO 27001, HIPAA compliance documentation, SSO, or 24/7 enterprise support SLAs.',
      'You want built-in QR code generation, pre-uploaded custom acronym glossaries, and automated post-event AI summaries inside one platform.',
      'You need native plug-ins for Zoom, Webex, Microsoft Teams, or Cvent conference agendas.',
    ],
    relatedSlugs: ['zip-captions-vs-ava', 'zip-captions-vs-otter', 'zip-captions-vs-cart-captioning', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-events', title: 'Live Event Captioning & Conferences' },
      { slug: 'live-translation', title: 'On-Device Live Translation (Chrome 138+)' },
    ],
    testimonialIds: ['hadley', 'kevin', 'videoeng'],
    testimonialsHeading: 'From Teams Running Live Events Without Enterprise Budgets',
    faqs: [
      {
        question: 'How much does Wordly cost compared to Zip Captions?',
        answer:
          'Wordly uses annual hour packages starting around $1,000–$1,500 USD for 10 hours (roughly $100–$150/hr), with no permanent free tier. Zip Captions is $0 forever for Regular live captioning, Broadcast viewing, and on-device translation, with optional $5 to $30 USD/mo personal Azure AI tiers. For managed multi-room live event support, Zip Solutions starts at $1,000 CAD for Day 1 plus $250 CAD per additional day and $200 CAD per extra room per day.',
      },
      {
        question: 'Does Zip Captions offer spoken audio translation like Wordly?',
        answer:
          'No. Zip Captions provides live text captions and on-device text translation (17 target languages on desktop Chrome 138+ and Edge 148+). If your conference needs synthesized spoken audio translation in headphones across 50+ languages, Wordly is built for that job.',
      },
      {
        question: 'Is Zip Captions SOC 2 Type II or HIPAA certified?',
        answer:
          'No. Zip Captions minimizes risk by avoiding ads, analytics, audio recording, and server-side transcript storage, and publishes its full 11-flow architecture at /privacy-and-compliance. If your contract legally requires SOC 2 Type II, ISO 27001, or a HIPAA BAA, choose Wordly or another certified enterprise vendor.',
      },
      {
        question: 'Can both tools send captions into OBS Studio?',
        answer:
          'Yes. Wordly provides a Browser Source subtitle link (display.wordly.ai/subtitle). Zip Captions supports both OBS Browser Source open captions and native OBS 28+ WebSocket CEA-608 closed captions (port 4455), plus a free vMix GT Title extension.',
      },
    ],
  },

  fr: {
    slug: 'zip-captions-vs-wordly',
    seoTitle: 'Zip Captions vs Wordly — Comparatif honnête prix, traduction et SLA | Solutions Zip',
    title: 'Zip Captions vs Wordly',
    description:
      'Wordly cible les entreprises exigeant plus de 50 langues, le doublage audio IA, SOC 2 Type II et un soutien 24/7 (dès ~1 000–1 500 $ US pour 10 heures). Zip Captions offre le sous-titrage en direct gratuit et la traduction locale sans compte obligatoire.',
    keywords:
      'Zip Captions vs Wordly, alternative Wordly gratuite, prix Wordly sous-titrage, traduction conférence en direct gratuite, sous-titres événementiel Québec',
    tableCaption: 'Zip Captions vs Wordly : fonctionnalités, tarifs et conformité',
    columns: ['Zip Captions', 'Wordly (wordly.ai)'],
    rows: [
      {
        feature: 'Tarif de départ',
        values: [
          { status: 'yes', text: '0 $ gratuit à vie ; IA personnelle optionnelle de 5 à 30 $ US/mois ; événements gérés dès 1 000 $ CA jour 1' },
          { status: 'no', text: 'Env. 1 000–1 500 $ US pour un forfait annuel de 10 heures (~100–150 $/h)' },
        ],
      },
      {
        feature: 'Forfait gratuit permanent',
        values: [
          { status: 'yes', text: 'Sous-titrage standard et diffusion de salle illimités à 0 $' },
          { status: 'no', text: 'Aucun forfait gratuit permanent (démo sur demande commerciale)' },
        ],
      },
      {
        feature: 'Traduction audio parlée IA (voix)',
        values: [
          { status: 'no', text: 'Sous-titres texte uniquement (pas de voix synthétisée)' },
          { status: 'yes', text: 'Traduction audio IA simultanée dans les écouteurs et sous-titres texte' },
        ],
      },
      {
        feature: 'Langues de traduction texte',
        values: [
          { status: 'partial', text: '17 langues cibles en local (Chrome 138+ / Edge 148+ ordinateur uniquement)' },
          { status: 'yes', text: '50 à 60+ langues sur tout appareil, tarif horaire forfaitaire' },
        ],
      },
      {
        feature: 'Codes QR intégrés',
        values: [
          {
            status: 'partial',
            text: 'Code de salle Broadcast et lien direct inclus. Créez votre propre code QR à partir de ce lien au besoin.',
          },
          { status: 'yes', text: 'Génération de code QR de session intégrée à Wordly' },
        ],
      },
      {
        feature: 'Glossaires et résumés IA',
        values: [
          { status: 'no', text: 'Pas de résumés IA intégrés ni d’import de glossaire (export TXT disponible)' },
          { status: 'yes', text: 'Glossaires terminologiques importables et résumés IA après session' },
        ],
      },
      {
        feature: 'Intégration OBS Studio',
        values: [
          { status: 'yes', text: 'WebSockets OBS 28+ natifs (CEA-608) et source navigateur' },
          { status: 'yes', text: 'Affichage sous-titres par source navigateur (display.wordly.ai/subtitle)' },
        ],
      },
      {
        feature: 'vMix et Stream Deck',
        values: [
          { status: 'yes', text: 'Extensions Chrome gratuites pour titres GT vMix et Bitfocus Companion' },
          { status: 'partial', text: 'Source navigateur plutôt qu’extension dédiée aux titres GT vMix' },
        ],
      },
      {
        feature: 'Connecteurs de visioconférence',
        values: [
          { status: 'no', text: 'Aucun bot natif Zoom, Webex ou Cvent' },
          { status: 'yes', text: 'Intégrations Zoom, Microsoft Teams, Google Meet, Webex et Cvent' },
        ],
      },
      {
        feature: 'SOC 2 Type II / ISO 27001 / HIPAA',
        values: [
          { status: 'no', text: 'Non certifié SOC 2 Type II, ISO 27001 ni HIPAA (voir /fr/privacy-and-compliance)' },
          { status: 'yes', text: 'Conforme SOC 2 Type II, certifié ISO 27001, compatible HIPAA/RGPD/DPF' },
        ],
      },
      {
        feature: 'Open source et stockage local',
        values: [
          { status: 'yes', text: 'Open source GNU GPL-3.0 ; aucun stockage serveur des transcriptions ; sans compte requis' },
          { status: 'no', text: 'Plateforme infonuagique propriétaire ; transcriptions hébergées chez Wordly' },
        ],
      },
    ],
    chooseZipTitle: 'Choisissez Zip Captions si…',
    chooseZipPoints: [
      'Vous cherchez un sous-titrage en direct gratuit et fiable pour une église, une classe, une municipalité ou un stream.',
      'Vos participants utilisent des ordinateurs (Chrome 138+ ou Edge 148+) et 17 langues de traduction texte suffisent.',
      'Vous utilisez OBS Studio (CEA-608), les titres GT vMix, le clavardage Twitch ou un Elgato Stream Deck.',
      'Vous refusez de téléverser vos transcriptions dans le nuage d’un fournisseur ou d’acheter des banques d’heures annuelles.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Votre public a besoin d’une traduction audio parlée par IA dans ses écouteurs dans plus de 50 langues sur iOS et Android.',
      'Votre service d’approvisionnement exige SOC 2 Type II, ISO 27001, HIPAA, SSO ou un soutien technique 24/7 sous SLA.',
      'Vous voulez la génération de codes QR intégrée, des glossaires d’entreprise et des résumés IA automatisés dans un seul outil.',
      'Vous avez besoin d’intégrations natives pour Zoom, Webex, Microsoft Teams ou Cvent.',
    ],
    relatedSlugs: ['zip-captions-vs-ava', 'zip-captions-vs-otter', 'zip-captions-vs-cart-captioning', 'web-captioner-alternative'],
    relatedUseCases: [
      { slug: 'zip-captions-for-events', title: 'Sous-titrage d’événements et conférences' },
      { slug: 'live-translation', title: 'Traduction locale sur appareil (Chrome 138+)' },
    ],
    testimonialIds: ['hadley', 'kevin', 'videoeng'],
    testimonialsHeading: 'Des équipes qui organisent des événements sans budget entreprise',
    faqs: [
      {
        question: 'Combien coûte Wordly par rapport à Zip Captions ?',
        answer:
          'Wordly fonctionne par banques d’heures annuelles dès environ 1 000 à 1 500 $ US pour 10 heures (~100 à 150 $/h), sans forfait gratuit permanent. Zip Captions reste gratuit à 0 $ pour le sous-titrage de base, la diffusion de salle et la traduction locale, avec des paliers Patreon Azure AI optionnels (5 à 30 $ US/mois). Pour un événement géré par Solutions Zip, le tarif démarre à 1 000 $ CA pour le jour 1 (+250 $ CA/jour supplémentaire, +200 $ CA/salle supplémentaire/jour).',
      },
      {
        question: 'Zip Captions propose-t-il la traduction audio vocale comme Wordly ?',
        answer:
          'Non. Zip Captions génère des sous-titres texte et de la traduction texte locale (17 langues sur Chrome 138+ et Edge 148+ ordinateur). Pour une traduction audio vocale dans des écouteurs dans plus de 50 langues, Wordly est l’outil adapté.',
      },
      {
        question: 'Zip Captions est-il certifié SOC 2 Type II ou ISO 27001 ?',
        answer:
          'Non. Zip Captions limite l’exposition des données grâce à l’absence de publicité, de suivi analytique, d’enregistrement audio et de stockage serveur des transcriptions (détails sur /fr/privacy-and-compliance). Si un appel d’offres exige SOC 2 Type II, ISO 27001 ou HIPAA, choisissez Wordly ou un fournisseur certifié.',
      },
      {
        question: 'Les deux outils fonctionnent-ils avec OBS Studio ?',
        answer:
          'Oui. Wordly offre une URL de source navigateur (display.wordly.ai/subtitle). Zip Captions gère la source navigateur OBS et les sous-titres codés CEA-608 natifs via WebSockets OBS 28+ (port 4455), plus une extension gratuite pour titres GT vMix.',
      },
    ],
  },
};
