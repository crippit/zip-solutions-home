import type { ComparisonRow } from '../components/ComparisonTable.astro';
import type { TestimonialId } from './testimonialsData';

export type ComparisonSlug =
  | 'web-captioner-alternative'
  | 'zip-captions-vs-google-live-caption'
  | 'zip-captions-vs-zoom-teams-captions';

export interface ComparisonPageData {
  slug: ComparisonSlug;
  seoTitle: string;
  title: string;
  description: string;
  keywords: string;
  tableCaption: string;
  columns: string[];
  rows: ComparisonRow[];
  chooseZipTitle: string;
  chooseZipPoints: string[];
  chooseOtherTitle: string;
  chooseOtherPoints: string[];
  migrationTitle?: string;
  migrationSteps?: Array<{ title: string; description: string }>;
  testimonialIds: TestimonialId[];
  testimonialsHeading: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const comparisonsData: Record<'en' | 'fr', Record<ComparisonSlug, ComparisonPageData>> = {
  en: {
    'web-captioner-alternative': {
      slug: 'web-captioner-alternative',
      seoTitle: 'Free Alternative to Web Captioner (No Account, OBS & Broadcast) | Zip Captions',
      title: 'Free Alternative to Web Captioner',
      description:
        'Web Captioner shut down in October 2023. Zip Captions is a free, open-source, ad-free browser replacement built for classrooms, churches, OBS Studio, vMix, and live events.',
      keywords:
        'free alternative to Web Captioner, Web Captioner replacement, WebCaptioner alternative OBS, browser live captioning free, church live captioning Web Captioner',
      tableCaption: 'Zip Captions vs Legacy Web Captioner vs Paid Cloud Captioning Tools',
      columns: ['Zip Captions', 'Web Captioner (Retired Oct 2023)', 'Paid Cloud Captioning SaaS'],
      rows: [
        {
          feature: 'Cost',
          values: [
            '$0 free forever for core live captioning; optional $5–$30 USD/mo Azure AI tiers',
            'Was free (service permanently retired October 31, 2023)',
            'Typically per-minute fees or monthly subscriptions',
          ],
        },
        {
          feature: 'Account Required',
          values: [
            'No mandatory account for captioning or Broadcast viewing',
            'No longer active (previously optional for settings sync)',
            'Yes — account registration and billing required',
          ],
        },
        {
          feature: 'Browser Support',
          values: [
            'Free captioning: Chrome, Edge & Safari. Paid AI & viewing: any browser',
            'Was Chrome-only',
            'Varies (often Chrome or desktop agent)',
          ],
        },
        {
          feature: 'OBS Support',
          values: [
            'Built-in OBS WebSockets (v28+) with CEA-608 closed captions & open text, plus vMix & Stream Deck',
            'Had basic webhook/window capture workarounds',
            'Often requires paid API keys or plugins',
          ],
        },
        {
          feature: 'On-Device Translation',
          values: [
            'Yes — free 17-language translation via Browser Translator API (Chrome 138+ / Edge 148+)',
            'No',
            'Usually billed as a paid add-on',
          ],
        },
        {
          feature: 'Transcript Export',
          values: [
            'One-click SRT, VTT, and plain text (.txt) export from local browser memory',
            'Previously supported TXT/DOCX export',
            'Available, typically stored in vendor cloud',
          ],
        },
        {
          feature: 'Broadcast / Room Code',
          values: [
            'Yes — permanent Broadcast Room Code for unlimited viewers',
            'Previously had share links (no longer active)',
            'Often limited to enterprise tiers or viewer caps',
          ],
        },
        {
          feature: 'Privacy / Ads',
          values: [
            'Zero ads, zero PII/telemetry, zero server-side transcript storage, GPL-3.0 open source',
            'Shut down; no longer maintained or receiving security updates',
            'Audio/transcripts typically retained on third-party servers',
          ],
        },
      ],
      chooseZipTitle: 'Why Former Web Captioner Users Switch to Zip Captions',
      chooseZipPoints: [
        'Actively maintained, open-source (GPL-3.0), and backed by educators and broadcast engineers.',
        'Adds modern workflows Web Captioner never had: permanent QR room codes, native OBS CEA-608 WebSockets, vMix GT Titles, Bitfocus Companion, and free on-device translation.',
        'Graceful upgrade path: stay $0 forever for everyday speech recognition, or optionally add Azure AI hours for reverberant sanctuaries and noisy rooms.',
      ],
      chooseOtherTitle: 'When a Paid Cloud Captioning Service May Fit Better',
      chooseOtherPoints: [
        'You are legally required to hire a certified human CART stenographer or court reporter.',
        'You need guaranteed 99.9% SLA uptime contracts with dedicated multi-region cloud redundancy beyond standard browser speech recognition (note: Zip Solutions also offers managed Enterprise Event SLAs).',
        'You require automated speaker diarization and searchable cloud archives stored across a large corporate team.',
      ],
      migrationTitle: 'Switch from Web Captioner in 3 Minutes',
      migrationSteps: [
        {
          title: 'Open Zip Captions in Your Browser',
          description:
            'Keep the exact same microphone or soundboard USB audio interface you used with Web Captioner and visit zipcaptions.app in Chrome, Edge, or Safari.',
        },
        {
          title: 'Reconnect OBS Studio, vMix, or Pew QR Cards',
          description:
            'Point OBS Studio WebSockets (v28+) directly at Zip Captions, install the free vMix bridge extension, or print a permanent QR room code poster once.',
        },
        {
          title: 'Customize Font & Export Format',
          description:
            'Pick your preferred dialect, contrast theme, or Lexend font, and export .SRT, .VTT, or .TXT transcripts when your session finishes.',
        },
      ],
      testimonialIds: ['surdophobe', 'kevin', 'chicago'],
      testimonialsHeading: 'From Communities Who Replaced Web Captioner',
      faqs: [
        {
          question: 'Is Zip Captions really free like Web Captioner was?',
          answer:
            'Yes. Core browser-based live captioning, Broadcast QR viewing, transcript exports (SRT/VTT/TXT), OBS/vMix bridges, and on-device translation are 100% free forever with no ads and no mandatory account.',
        },
        {
          question: 'Does Zip Captions keep a permanent room link like I need for Sunday services?',
          answer:
            'Yes. Your Broadcast Room Code is static and permanent, so you can laminate QR pew cards or classroom signs once and reuse them every week.',
        },
        {
          question: 'Can I still use a paid engine if my sanctuary or auditorium is noisy?',
          answer:
            'Yes. Optional Patreon Azure AI tiers ($5–$30 USD/mo) provide cloud speech recognition for tough acoustics, strong accents, and specialized terminology—and you can fall back to unlimited $0 captioning anytime.',
        },
      ],
    },

    'zip-captions-vs-google-live-caption': {
      slug: 'zip-captions-vs-google-live-caption',
      seoTitle: 'Zip Captions vs Google Live Caption — Honest Comparison | Zip Solutions',
      title: 'Zip Captions vs Google Live Caption',
      description:
        'Google Live Caption is great for solo media playback on your own device. Zip Captions is built for live microphones, classrooms, Broadcast QR rooms, OBS/vMix, and transcript exports.',
      keywords:
        'Zip Captions vs Google Live Caption, Google Live Caption alternative, live captions for microphone Chrome, live captioning broadcast room code, Chrome Live Caption OBS',
      tableCaption: 'Zip Captions vs Google Live Caption (Chrome / Android / Pixel)',
      columns: ['Zip Captions', 'Google Live Caption'],
      rows: [
        {
          feature: 'Cost',
          values: [
            '$0 free forever for core live captioning; optional $5–$30 USD/mo Azure AI tiers',
            '$0 built into Google Chrome, Android, and Pixel devices',
          ],
        },
        {
          feature: 'Account Required',
          values: [
            'No mandatory account required',
            'No separate account required (uses device/browser OS)',
          ],
        },
        {
          feature: 'Browser Support',
          values: [
            'Free captioning: Chrome, Edge & Safari. Paid AI & viewing: any browser',
            'Google Chrome browser (plus Android / ChromeOS system level); not available in Safari or Firefox',
          ],
        },
        {
          feature: 'OBS Support',
          values: [
            'Yes — built-in OBS WebSockets (CEA-608 & text), vMix GT Titles & Stream Deck Companion',
            'No native OBS WebSocket or CEA-608 integration',
          ],
        },
        {
          feature: 'On-Device Translation',
          values: [
            'Yes — 17 target languages via Browser Translator API (Chrome 138+ / Edge 148+)',
            'Available on select Pixel/Android and Chrome versions with fewer customization options',
          ],
        },
        {
          feature: 'Transcript Export',
          values: [
            'Yes — one-click SRT, VTT, and plain text (.txt) downloads',
            'No built-in transcript saving or SRT/VTT export',
          ],
        },
        {
          feature: 'Broadcast / Room Code',
          values: [
            'Yes — permanent Broadcast Room Code for unlimited student/audience devices',
            'No — private single-screen overlay only',
          ],
        },
        {
          feature: 'Privacy / Ads',
          values: [
            'Zero ads, zero PII/telemetry, zero server-side transcript storage, GPL-3.0 open source',
            'No ads; speech runs on-device in Chrome/Android; proprietary Google component',
          ],
        },
      ],
      chooseZipTitle: 'Choose Zip Captions When You Need…',
      chooseZipPoints: [
        'To caption a live microphone, classroom teacher, sermon, or conference stage instead of just recorded videos playing in a browser tab.',
        'To share live captions with students, congregation members, or attendees on their own phones and Chromebooks using a QR code.',
        'To send CEA-608 closed captions into OBS Studio, vMix titles, or Twitch chat.',
        'To export SRT, VTT, or TXT transcripts, resize text full-screen on a projector, or switch on the Lexend dyslexia-friendly font.',
      ],
      chooseOtherTitle: 'Choose Google Live Caption When You Need…',
      chooseOtherPoints: [
        'Quick captions for YouTube videos, podcasts, or uncaptioned audio playing directly out of your own Chrome tab or Android phone.',
        '100% offline, on-device speech recognition for personal media playback with zero microphone input.',
        'A tiny floating box on your personal screen that nobody else in the room needs to see.',
      ],
      testimonialIds: ['katie', 'mia'],
      testimonialsHeading: 'What Educators & Everyday Users Notice',
      faqs: [
        {
          question: 'Can Google Live Caption caption a live speaker in a classroom or church?',
          answer:
            'No — Google Live Caption is designed to caption audio media playing inside your device or browser, not a live speaker talking into a microphone or soundboard for an audience.',
        },
        {
          question: 'Can I use both tools together?',
          answer:
            'Yes. Many accessibility users keep Google Live Caption turned on for personal videos and podcasts, and open Zip Captions whenever they need live microphone capture, shared rooms, OBS/vMix, or downloadable transcripts.',
        },
        {
          question: 'How does translation privacy compare?',
          answer:
            'On desktop Chrome 138+ and Edge 148+, Zip Captions translates live caption text 100% on-device via the Browser Translator API—so translated text never leaves your computer.',
        },
      ],
    },

    'zip-captions-vs-zoom-teams-captions': {
      slug: 'zip-captions-vs-zoom-teams-captions',
      seoTitle: 'Zip Captions vs Zoom & Microsoft Teams Captions | Zip Solutions',
      title: 'Zip Captions vs Zoom & Microsoft Teams Captions',
      description:
        'Zoom and Teams shine for remote video meetings where everyone joins a call. Zip Captions is purpose-built for in-person rooms, classrooms without logins, churches, OBS/vMix streams, and live events.',
      keywords:
        'Zip Captions vs Zoom captions, Zip Captions vs Microsoft Teams captions, live captioning without Zoom meeting, classroom live captions no account, in-person event captions',
      tableCaption: 'Zip Captions vs Zoom Automated Captions vs Microsoft Teams Live Captions',
      columns: ['Zip Captions', 'Zoom Automated Captions', 'Microsoft Teams Captions'],
      rows: [
        {
          feature: 'Cost',
          values: [
            '$0 free forever for core live captioning; optional $5–$30 USD/mo Azure AI tiers',
            'Included in Zoom Workplace (free tier has 40-min meeting cap for 3+ participants)',
            'Included in Teams (enterprise/education license needed for full duration & archives)',
          ],
        },
        {
          feature: 'Account Required',
          values: [
            'No mandatory account for hosts or viewers',
            'Host account required; viewers must join the video meeting link',
            'Microsoft account or tenant invite required for hosts and full access',
          ],
        },
        {
          feature: 'Browser Support',
          values: [
            'Free captioning: Chrome, Edge & Safari. Paid AI & viewing: any browser',
            'Desktop/mobile app or modern browser (fuller experience in native app)',
            'Desktop/mobile app, Chrome, or Edge (limited in other browsers)',
          ],
        },
        {
          feature: 'OBS Support',
          values: [
            'Yes — built-in OBS WebSockets (CEA-608 & text), vMix GT Titles & Stream Deck Companion',
            'No direct OBS WebSocket CEA-608 caption feed (requires virtual camera/capture workarounds)',
            'No native OBS WebSocket caption output',
          ],
        },
        {
          feature: 'On-Device Translation',
          values: [
            'Yes — free 17-language translation via Browser Translator API (Chrome 138+ / Edge 148+)',
            'Cloud-based; translated captions require paid add-on / Workplace tier',
            'Cloud-based; live translation requires Teams Premium / Copilot license',
          ],
        },
        {
          feature: 'Transcript Export',
          values: [
            'Yes — instant local SRT, VTT, and plain text (.txt) export',
            'Available in cloud/local recordings depending on host plan and org permissions',
            'Requires organizer enabling transcription; stored in Microsoft 365 cloud',
          ],
        },
        {
          feature: 'Broadcast / Room Code',
          values: [
            'Yes — permanent Broadcast Room Code with zero call join screen',
            'No — rotating meeting IDs/links; requires joining a full video call',
            'No — requires joining a Teams meeting lobby',
          ],
        },
        {
          feature: 'Privacy / Ads',
          values: [
            'Zero ads, zero PII/telemetry, zero server-side transcript storage, GPL-3.0 open source',
            'No ads; cloud-processed audio/transcripts governed by Zoom & org admin policies',
            'No ads; cloud-processed inside Microsoft 365 tenant subject to IT admin policies',
          ],
        },
      ],
      chooseZipTitle: 'Choose Zip Captions When You Need…',
      chooseZipPoints: [
        'In-person rooms (classrooms, churches, town halls, conferences) where starting a full video call just to read captions creates friction and audio feedback.',
        'Zero-login access on student Chromebooks or attendee phones—scan a QR code and read immediately, with Lexend font and high-contrast themes.',
        'Free real-time translation (17 languages on-device in Chrome 138+ / Edge 148+) without upgrading to Zoom Workplace add-ons or Teams Premium.',
        'Direct broadcast integration with OBS Studio (CEA-608), vMix GT Titles, or Elgato Stream Deck.',
      ],
      chooseOtherTitle: 'Choose Zoom or Microsoft Teams Captions When You Need…',
      chooseOtherPoints: [
        'Everyone is already joining a remote video call with screensharing, breakout rooms, and built-in speaker attribution by account name.',
        'Centralized IT-managed cloud recordings, meeting recaps, and compliance retention inside your existing Zoom or Microsoft 365 tenant.',
        'Participants are dialing in by PSTN telephone inside a scheduled corporate call.',
      ],
      testimonialIds: ['tracey', 'kevin', 'hadley'],
      testimonialsHeading: 'Built for In-Person & Hybrid Spaces Beyond Video Calls',
      faqs: [
        {
          question: 'Why not just start a solo Zoom meeting in my classroom or church to get captions?',
          answer:
            'Running a video call just for captions wastes bandwidth, hits 40-minute limits on free plans, forces attendees through a meeting join screen, lacks full-screen projector typography/Lexend font, and cannot send native CEA-608 captions into OBS Studio.',
        },
        {
          question: 'Are translated captions free in Zoom or Teams?',
          answer:
            'No — both Zoom and Microsoft Teams generally require paid add-ons or higher-tier licenses for translated live captions. Zip Captions provides free 17-language on-device translation in desktop Chrome 138+ and Edge 148+.',
        },
        {
          question: 'Does Zip Captions replace Zoom or Teams for video conferencing?',
          answer:
            'No. Keep using Zoom or Teams for remote video calls. Use Zip Captions when you need live captions in physical rooms, on attendee phones via QR code, over slides with Picture-in-Picture, or in OBS/vMix livestreams.',
        },
      ],
    },
  },

  fr: {
    'web-captioner-alternative': {
      slug: 'web-captioner-alternative',
      seoTitle: 'Alternative gratuite à Web Captioner (sans compte, OBS et Broadcast) | Zip Captions',
      title: 'Alternative gratuite à Web Captioner',
      description:
        'Web Captioner a fermé en octobre 2023. Zip Captions est son remplaçant gratuit, open source et sans publicité sur navigateur, conçu pour les classes, églises, OBS Studio, vMix et événements.',
      keywords:
        'alternative gratuite Web Captioner, remplaçant Web Captioner, alternative WebCaptioner OBS, sous-titrage navigateur gratuit, sous-titres église Web Captioner',
      tableCaption: 'Zip Captions vs Web Captioner (fermé en oct. 2023) vs Outils SaaS payants',
      columns: ['Zip Captions', 'Web Captioner (fermé oct. 2023)', 'Outils SaaS payants'],
      rows: [
        {
          feature: 'Coût',
          values: [
            '0 $ gratuit à vie pour le sous-titrage de base ; paliers Azure AI optionnels de 5 à 30 $ US/mois',
            'Était gratuit (service arrêté définitivement le 31 octobre 2023)',
            'Facturation à la minute ou abonnements mensuels',
          ],
        },
        {
          feature: 'Compte requis',
          values: [
            'Aucun compte obligatoire pour sous-titrer ou lire en mode Broadcast',
            'N’est plus actif (synchronisation optionnelle autrefois)',
            'Oui — inscription et facturation obligatoires',
          ],
        },
        {
          feature: 'Navigateurs pris en charge',
          values: [
            'Gratuit : Chrome, Edge et Safari. IA payante et lecture : tout navigateur',
            'Était limité à Chrome',
            'Variable (souvent Chrome ou agent logiciel)',
          ],
        },
        {
          feature: 'Prise en charge OBS',
          values: [
            'WebSockets OBS intégrés (v28+) avec CEA-608 et texte ouvert, plus vMix et Stream Deck',
            'Solutions partielles par webhook ou capture de fenêtre',
            'Exige souvent des clés API ou extensions payantes',
          ],
        },
        {
          feature: 'Traduction sur appareil',
          values: [
            'Oui — traduction gratuite en 17 langues via API Browser Translator (Chrome 138+ / Edge 148+)',
            'Non',
            'Généralement facturée en option payante',
          ],
        },
        {
          feature: 'Export de transcription',
          values: [
            'Export en un clic SRT, VTT et texte brut (.txt) depuis la mémoire locale',
            'Prenait en charge l’export TXT/DOCX',
            'Disponible, souvent conservé dans le nuage tiers',
          ],
        },
        {
          feature: 'Code de salle / Diffusion',
          values: [
            'Oui — code de salle Broadcast permanent pour un nombre illimité de lecteurs',
            'Avait des liens de partage (désactivés)',
            'Souvent réservé aux forfaits entreprise',
          ],
        },
        {
          feature: 'Confidentialité / Publicités',
          values: [
            'Zéro publicité, zéro télémétrie/PII, aucun stockage serveur, open source GPL-3.0',
            'Service fermé ; plus maintenu ni mis à jour',
            'Audio et transcriptions souvent conservés sur serveurs tiers',
          ],
        },
      ],
      chooseZipTitle: 'Pourquoi les anciens utilisateurs de Web Captioner choisissent Zip Captions',
      chooseZipPoints: [
        'Activement maintenu, open source (GPL-3.0) et conçu avec des enseignants et régisseurs audiovisuels.',
        'Ajoute ce que Web Captioner n’offrait pas : codes QR permanents, CEA-608 natif via WebSockets OBS, titres GT vMix, Bitfocus Companion et traduction locale gratuite.',
        'Évolution en douceur : restez à 0 $ à vie, ou ajoutez des heures Azure AI optionnelles pour les sanctuaires très réverbérants.',
      ],
      chooseOtherTitle: 'Quand un service commercial payant peut convenir davantage',
      chooseOtherPoints: [
        'Lorsque la loi exige un sténotypiste humain certifié CART ou un sténographe officiel.',
        'Lorsque vous exigez un contrat SLA d’infrastructure multi-régions avec archivage infonuagique centralisé (note : Solutions Zip propose aussi des forfaits Entreprise gérés).',
        'Lorsque vous avez besoin de diarisation automatique avancée et d’archives partagées pour une grande entreprise.',
      ],
      migrationTitle: 'Migrer depuis Web Captioner en 3 minutes',
      migrationSteps: [
        {
          title: 'Ouvrir Zip Captions dans votre navigateur',
          description:
            'Conservez exactement le même micro ou interface audio USB que sous Web Captioner et ouvrez zipcaptions.app dans Chrome, Edge ou Safari.',
        },
        {
          title: 'Reconnecter OBS Studio, vMix ou vos cartes QR',
          description:
            'Reliez WebSockets OBS (v28+) directement à Zip Captions, installez l’extension vMix gratuite ou imprimez votre affiche QR permanente une seule fois.',
        },
        {
          title: 'Ajuster la police et l’export',
          description:
            'Choisissez votre dialecte, le thème de contraste ou la police Lexend, puis exportez en .SRT, .VTT ou .TXT à la fin de la séance.',
        },
      ],
      testimonialIds: ['surdophobe', 'kevin', 'chicago'],
      testimonialsHeading: 'Des communautés qui ont remplacé Web Captioner',
      faqs: [
        {
          question: 'Zip Captions est-il vraiment gratuit comme l’était Web Captioner ?',
          answer:
            'Oui. Le sous-titrage en direct de base, la lecture par code de salle Broadcast, les exports SRT/VTT/TXT, les passerelles OBS/vMix et la traduction locale sont 100 % gratuits à vie, sans publicité ni compte obligatoire.',
        },
        {
          question: 'Le lien de salle reste-t-il identique chaque dimanche ?',
          answer:
            'Oui. Votre code de salle Broadcast est fixe et permanent : imprimez vos cartes QR pour bancs ou affiches de classe une seule fois.',
        },
        {
          question: 'Peut-on activer un moteur payant pour une salle très réverbérante ?',
          answer:
            'Oui. Les paliers optionnels Patreon Azure AI (5–30 $ US/mois) offrent une reconnaissance infonuagique robuste, avec retour possible à tout moment au mode gratuit illimité.',
        },
      ],
    },

    'zip-captions-vs-google-live-caption': {
      slug: 'zip-captions-vs-google-live-caption',
      seoTitle: 'Zip Captions vs Google Live Caption — Comparatif honnête | Solutions Zip',
      title: 'Zip Captions vs Google Live Caption',
      description:
        'Google Live Caption est excellent pour les médias lus en solo sur votre appareil. Zip Captions est conçu pour les micros en direct, les classes, les codes QR de salle, OBS/vMix et l’export de transcriptions.',
      keywords:
        'Zip Captions vs Google Live Caption, alternative Google Live Caption, sous-titres micro Chrome, code de salle sous-titres en direct, Live Caption OBS',
      tableCaption: 'Zip Captions vs Google Live Caption (Chrome / Android / Pixel)',
      columns: ['Zip Captions', 'Google Live Caption'],
      rows: [
        {
          feature: 'Coût',
          values: [
            '0 $ gratuit à vie ; paliers Azure AI optionnels de 5 à 30 $ US/mois',
            '0 $ intégré à Google Chrome, Android et Pixel',
          ],
        },
        {
          feature: 'Compte requis',
          values: [
            'Aucun compte obligatoire',
            'Aucun compte distinct requis (composant système)',
          ],
        },
        {
          feature: 'Navigateurs pris en charge',
          values: [
            'Gratuit : Chrome, Edge et Safari. IA payante et lecture : tout navigateur',
            'Google Chrome (et système Android / ChromeOS) ; indisponible sur Safari ou Firefox',
          ],
        },
        {
          feature: 'Prise en charge OBS',
          values: [
            'Oui — WebSockets OBS intégrés (CEA-608 et texte), vMix et Stream Deck Companion',
            'Aucune intégration OBS WebSocket ou CEA-608 native',
          ],
        },
        {
          feature: 'Traduction sur appareil',
          values: [
            'Oui — 17 langues cibles via API Browser Translator (Chrome 138+ / Edge 148+)',
            'Disponible sur certains Pixel/Android et versions Chrome avec options limitées',
          ],
        },
        {
          feature: 'Export de transcription',
          values: [
            'Oui — téléchargement SRT, VTT et texte brut (.txt) en un clic',
            'Aucun enregistrement ni export SRT/VTT intégré',
          ],
        },
        {
          feature: 'Code de salle / Diffusion',
          values: [
            'Oui — code de salle Broadcast permanent pour un nombre illimité de participants',
            'Non — fenêtre locale privée sur un seul écran',
          ],
        },
        {
          feature: 'Confidentialité / Publicités',
          values: [
            'Zéro publicité, zéro télémétrie/PII, aucun stockage serveur, open source GPL-3.0',
            'Sans publicité ; reconnaissance locale Chrome/Android ; composant propriétaire Google',
          ],
        },
      ],
      chooseZipTitle: 'Choisissez Zip Captions si vous devez…',
      chooseZipPoints: [
        'Sous-titrer un microphone en direct, un enseignant, un sermon ou un conférencier plutôt qu’une vidéo jouée dans un onglet.',
        'Partager les sous-titres avec des élèves ou participants sur leurs téléphones et Chromebooks via code QR.',
        'Envoyer des sous-titres codés CEA-608 vers OBS Studio, vMix ou le clavardage Twitch.',
        'Exporter des fichiers SRT, VTT ou TXT, projeter en plein écran ou activer la police Lexend.',
      ],
      chooseOtherTitle: 'Choisissez Google Live Caption si vous devez…',
      chooseOtherPoints: [
        'Sous-titrer rapidement une vidéo YouTube, un balado ou un média lu directement sur votre propre appareil.',
        'Obtenir une reconnaissance hors ligne uniquement pour votre lecture personnelle sans entrée microphone.',
        'Afficher une petite fenêtre discrète réservée à votre propre écran.',
      ],
      testimonialIds: ['katie', 'mia'],
      testimonialsHeading: 'Ce que remarquent les éducateurs et utilisateurs',
      faqs: [
        {
          question: 'Google Live Caption peut-il sous-titrer un orateur en direct dans une salle ?',
          answer:
            'Non — Google Live Caption est conçu pour l’audio multimédia lu sur votre appareil ou navigateur, et non pour capter un microphone ou une console de son destinée à un public.',
        },
        {
          question: 'Peut-on utiliser les deux outils en complémentarité ?',
          answer:
            'Oui. Conservez Google Live Caption pour les vidéos personnelles, et ouvrez Zip Captions dès que vous avez besoin d’un microphone, d’un partage de salle, d’OBS/vMix ou d’un export de transcription.',
        },
        {
          question: 'Comment se compare la confidentialité de la traduction ?',
          answer:
            'Sur Chrome 138+ et Edge 148+ pour ordinateur, Zip Captions traduit le texte à 100 % sur votre appareil via l’API Browser Translator sans transmettre le texte à un serveur tiers.',
        },
      ],
    },

    'zip-captions-vs-zoom-teams-captions': {
      slug: 'zip-captions-vs-zoom-teams-captions',
      seoTitle: 'Zip Captions vs sous-titres Zoom et Microsoft Teams | Solutions Zip',
      title: 'Zip Captions vs sous-titres Zoom et Microsoft Teams',
      description:
        'Zoom et Teams excellent pour les appels vidéo où chacun se connecte à distance. Zip Captions est pensé pour les salles en présentiel, les classes sans compte, les églises, OBS/vMix et les événements.',
      keywords:
        'Zip Captions vs Zoom sous-titres, Zip Captions vs Teams sous-titres, sous-titrage sans réunion Zoom, sous-titres classe sans compte, sous-titrage événement présentiel',
      tableCaption: 'Zip Captions vs sous-titres automatiques Zoom vs Microsoft Teams',
      columns: ['Zip Captions', 'Zoom (sous-titres auto)', 'Microsoft Teams'],
      rows: [
        {
          feature: 'Coût',
          values: [
            '0 $ gratuit à vie ; paliers Azure AI optionnels de 5 à 30 $ US/mois',
            'Inclus dans Zoom Workplace (limite de 40 min en gratuit à 3+ participants)',
            'Inclus dans Teams (licence éducation/entreprise pour durée complète et archives)',
          ],
        },
        {
          feature: 'Compte requis',
          values: [
            'Aucun compte obligatoire pour l’hôte ni pour les spectateurs',
            'Compte hôte requis ; les lecteurs doivent rejoindre l’appel vidéo',
            'Compte Microsoft ou invitation de domaine requis',
          ],
        },
        {
          feature: 'Navigateurs pris en charge',
          values: [
            'Gratuit : Chrome, Edge et Safari. IA payante et lecture : tout navigateur',
            'Application bureau/mobile ou navigateur moderne (complet sur appli native)',
            'Application bureau/mobile, Chrome ou Edge (limité ailleurs)',
          ],
        },
        {
          feature: 'Prise en charge OBS',
          values: [
            'Oui — WebSockets OBS intégrés (CEA-608 et texte), vMix et Stream Deck Companion',
            'Pas de flux CEA-608 direct via WebSockets OBS',
            'Aucune sortie native de sous-titres OBS WebSocket',
          ],
        },
        {
          feature: 'Traduction sur appareil',
          values: [
            'Oui — 17 langues gratuites via API Browser Translator (Chrome 138+ / Edge 148+)',
            'Infonuagique ; la traduction exige une option payante / forfait Workplace',
            'Infonuagique ; la traduction exige Teams Premium / Copilot',
          ],
        },
        {
          feature: 'Export de transcription',
          values: [
            'Oui — export local immédiat SRT, VTT et texte brut (.txt)',
            'Selon le forfait et les autorisations de l’organisation',
            'Doit être activé par l’organisateur ; stocké dans Microsoft 365',
          ],
        },
        {
          feature: 'Code de salle / Diffusion',
          values: [
            'Oui — code de salle Broadcast permanent sans rejoindre de réunion',
            'Non — liens/ID changeants ; exige de rejoindre un appel vidéo',
            'Non — exige de passer par la salle d’attente Teams',
          ],
        },
        {
          feature: 'Confidentialité / Publicités',
          values: [
            'Zéro publicité, zéro télémétrie/PII, aucun stockage serveur, open source GPL-3.0',
            'Sans publicité ; audio/texte traités dans le nuage selon les politiques Zoom',
            'Sans publicité ; traités dans le locataire Microsoft 365 selon l’admin TI',
          ],
        },
      ],
      chooseZipTitle: 'Choisissez Zip Captions si vous avez besoin de…',
      chooseZipPoints: [
        'Salles en présentiel (classes, églises, conseils municipaux, congrès) sans démarrer un appel vidéo complet juste pour afficher des sous-titres.',
        'Accès sans connexion sur Chromebooks élèves ou téléphones : un balayage QR suffit, avec la police Lexend et le mode sombre.',
        'Traduction en direct gratuite (17 langues en local sur Chrome 138+ / Edge 148+) sans acheter Zoom Workplace ni Teams Premium.',
        'Intégration directe dans OBS Studio (CEA-608), titres GT vMix ou Elgato Stream Deck.',
      ],
      chooseOtherTitle: 'Choisissez Zoom ou Teams si vous avez besoin de…',
      chooseOtherPoints: [
        'Une visioconférence à distance où tous les participants sont déjà connectés avec partage d’écran et attribution nominative.',
        'Des enregistrements infonuagiques et règles de rétention gérés centralement par votre service TI Microsoft 365 ou Zoom.',
        'Des participants appelant par ligne téléphonique classique dans une réunion d’affaires.',
      ],
      testimonialIds: ['tracey', 'kevin', 'hadley'],
      testimonialsHeading: 'Conçu pour les espaces en présentiel et hybrides',
      faqs: [
        {
          question: 'Pourquoi ne pas simplement ouvrir une réunion Zoom en solo en classe ou à l’église ?',
          answer:
            'Un appel vidéo inutile consomme de la bande passante, impose la limite de 40 minutes en gratuit, oblige les spectateurs à passer par un écran de connexion, n’offre ni mode projection ni police Lexend, et n’envoie pas de CEA-608 vers OBS Studio.',
        },
        {
          question: 'La traduction de sous-titres est-elle gratuite sur Zoom ou Teams ?',
          answer:
            'Non — les deux plateformes exigent généralement un module payant ou une licence supérieure. Zip Captions offre gratuitement la traduction locale en 17 langues sur Chrome 138+ et Edge 148+ (ordinateur).',
        },
        {
          question: 'Zip Captions remplace-t-il Zoom ou Teams pour les appels vidéo ?',
          answer:
            'Non. Continuez d’utiliser Zoom ou Teams pour la visioconférence. Utilisez Zip Captions pour le sous-titrage en salle, la lecture par code de salle Broadcast, le mode flottant au-dessus de diaporamas et les directs OBS/vMix.',
        },
      ],
    },
  },
};
