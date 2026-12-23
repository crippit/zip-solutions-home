import type { ComparisonPageData } from './types';

export const googleLiveCaptionData: Record<'en' | 'fr', ComparisonPageData> = {
  en: {
    slug: 'zip-captions-vs-google-live-caption',
    seoTitle: 'Zip Captions vs Google Live Caption — Mic, Offline & Room Comparison | Zip Solutions',
    title: 'Zip Captions vs Google Live Caption',
    description:
      'Google Live Caption runs offline for videos, podcasts, and calls on your own device. Zip Captions is built for live microphones, soundboards, classrooms, Broadcast Room Codes, OBS/vMix, and transcript exports.',
    keywords:
      'Zip Captions vs Google Live Caption, Google Live Caption alternative, live captions for microphone Chrome, live captioning broadcast room code, Chrome Live Caption OBS',
    tableCaption: 'Zip Captions vs Google Live Caption (Chrome, ChromeOS & Android)',
    columns: ['Zip Captions', 'Google Live Caption'],
    rows: [
      {
        feature: 'Cost',
        values: [
          { status: 'yes', text: '$0 free forever core; optional $5 to $30 USD/mo Azure AI' },
          { status: 'yes', text: '$0 built into Chrome, ChromeOS, and Android' },
        ],
      },
      {
        feature: 'Live Microphone / Soundboard Input',
        values: [
          { status: 'yes', text: 'Designed for live mics, lapel mics, and USB soundboard feeds' },
          {
            status: 'no',
            text: 'Media playback only (Android Live Transcribe is a separate Android-only single-screen app)',
          },
        ],
      },
      {
        feature: 'Works 100% Offline',
        values: [
          { status: 'no', text: 'Requires internet for Web Speech API and optional Azure AI' },
          { status: 'yes', text: 'Runs offline on-device after initial language download' },
        ],
      },
      {
        feature: 'Auto-Captions YouTube / Tab Audio',
        values: [
          { status: 'no', text: 'Requires virtual audio cable routing to capture browser tab playback' },
          { status: 'yes', text: 'Automatically captions videos, podcasts, and audio playing inside your device' },
        ],
      },
      {
        feature: 'Broadcast Room Sharing',
        values: [
          { status: 'yes', text: 'Static Room Code & stream URL for student Chromebooks and audience phones' },
          { status: 'no', text: 'Private single-screen floating box only' },
        ],
      },
      {
        feature: 'SRT / VTT / TXT Export',
        values: [
          { status: 'yes', text: 'One-click local export in SRT, VTT, or plain text' },
          { status: 'no', text: 'No transcript saving or subtitle export' },
        ],
      },
      {
        feature: 'OBS Studio & vMix Integration',
        values: [
          { status: 'yes', text: 'Native OBS 28+ WebSockets (CEA-608), Browser Source, vMix GT Titles & Stream Deck' },
          { status: 'no', text: 'No OBS WebSocket or vMix caption feed' },
        ],
      },
      {
        feature: 'Safari & Edge Support',
        values: [
          { status: 'yes', text: 'Free captioning in Chrome, Edge, and Safari; viewing in any browser' },
          { status: 'no', text: 'Google Chrome, ChromeOS, and Android only (not Safari or Firefox)' },
        ],
      },
      {
        feature: 'Lexend Font & Projector Mode',
        values: [
          { status: 'yes', text: 'Full-screen projector view, Lexend font, adjustable contrast and size' },
          { status: 'no', text: 'Small floating media caption window with minimal styling' },
        ],
      },
      {
        feature: 'Phone Call Captioning',
        values: [
          { status: 'no', text: 'Does not integrate with cellular phone calls' },
          { status: 'yes', text: 'Supported on Pixel and select Android phones' },
        ],
      },
    ],
    chooseZipTitle: 'Choose Zip Captions When…',
    chooseZipPoints: [
      'You need to caption a live person talking into a microphone, lapel mic, or church soundboard.',
      'Students or audience members need to read captions on their own phones or Chromebooks via a Broadcast Room Code.',
      'You need SRT, VTT, or TXT transcript exports, full-screen projection, or the Lexend font.',
      'You send live captions into OBS Studio (CEA-608), vMix GT Titles, or Twitch chat.',
    ],
    notRightFitTitle: 'When Zip Captions is NOT the right fit',
    notRightFitPoints: [
      'You simply want captions for uncaptioned YouTube videos, podcasts, or audio already playing out of your Chrome tab or Android phone.',
      'You need 100% offline speech recognition with zero internet connection (for example, on an airplane or in a dead-zone basement).',
      'You want live captioning directly inside a cellular phone call on a Pixel or compatible Android device.',
      'You only need a tiny personal caption box on your own screen and never share captions or export text.',
    ],
    relatedSlugs: ['web-captioner-alternative', 'zip-captions-vs-ava', 'zip-captions-vs-zoom-teams-captions', 'zip-captions-vs-cart-captioning'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Chromebook Classroom Captioning' },
      { slug: 'zip-captions-for-obs-streaming', title: 'Live Captions for OBS Studio & Twitch' },
    ],
    testimonialIds: ['katie', 'mia'],
    testimonialsHeading: 'What Educators & Everyday Users Notice',
    faqs: [
      {
        question: 'Can Google Live Caption caption a teacher or pastor speaking into a mic?',
        answer:
          'No. Google Live Caption only listens to media audio playing inside your browser or device speakers. For a live microphone on Android, Google offers a separate app called Live Transcribe, though it is Android-only and cannot broadcast to other screens or export SRT/VTT.',
      },
      {
        question: 'Does Zip Captions work offline like Google Live Caption?',
        answer:
          'No. Zip Captions needs an active internet connection for speech recognition (both free Web Speech API and optional Azure AI). Only the optional text translation step on desktop Chrome 138+ and Edge 148+ runs locally on-device after downloading the language pack.',
      },
      {
        question: 'Can I use both tools together?',
        answer:
          'Yes. Keep Google Live Caption switched on for personal podcasts and uncaptioned videos, and open Zip Captions when you need live microphone capture, shared rooms, OBS/vMix, or transcript exports.',
      },
    ],
  },

  fr: {
    slug: 'zip-captions-vs-google-live-caption',
    seoTitle: 'Zip Captions vs Google Live Caption — Micro, hors ligne et salle | Solutions Zip',
    title: 'Zip Captions vs Google Live Caption',
    description:
      'Google Live Caption fonctionne hors ligne pour les vidéos, balados et appels lus sur votre appareil. Zip Captions est conçu pour les micros en direct, consoles de son, classes, codes de salle Broadcast, OBS/vMix et exports de transcriptions.',
    keywords:
      'Zip Captions vs Google Live Caption, alternative Google Live Caption, sous-titres micro Chrome, code de salle sous-titres en direct, Live Caption OBS',
    tableCaption: 'Zip Captions vs Google Live Caption (Chrome, ChromeOS et Android)',
    columns: ['Zip Captions', 'Google Live Caption'],
    rows: [
      {
        feature: 'Coût',
        values: [
          { status: 'yes', text: '0 $ gratuit à vie ; IA Azure optionnelle de 5 à 30 $ US/mois' },
          { status: 'yes', text: '0 $ intégré à Chrome, ChromeOS et Android' },
        ],
      },
      {
        feature: 'Entrée microphone / console de son en direct',
        values: [
          { status: 'yes', text: 'Conçu pour micros en direct, micros-cravates et interfaces USB de console' },
          {
            status: 'no',
            text: 'Médias lus uniquement (Live Transcribe est une appli Android séparée sur un seul écran)',
          },
        ],
      },
      {
        feature: 'Fonctionne 100 % hors ligne',
        values: [
          { status: 'no', text: 'Connexion Internet requise pour Web Speech API et Azure AI' },
          { status: 'yes', text: 'Reconnaissance vocale hors ligne sur appareil après téléchargement' },
        ],
      },
      {
        feature: 'Sous-titrage auto YouTube / audio d’onglet',
        values: [
          { status: 'no', text: 'Exige un câble audio virtuel pour capter le son d’un onglet' },
          { status: 'yes', text: 'Sous-titre automatiquement les vidéos et balados lus sur l’appareil' },
        ],
      },
      {
        feature: 'Diffusion par code de salle',
        values: [
          { status: 'yes', text: 'Code de salle fixe et URL directe pour Chromebooks élèves et téléphones' },
          { status: 'no', text: 'Petite fenêtre privée sur un seul écran' },
        ],
      },
      {
        feature: 'Export SRT / VTT / TXT',
        values: [
          { status: 'yes', text: 'Export local en un clic aux formats SRT, VTT ou texte brut' },
          { status: 'no', text: 'Aucune sauvegarde ni export de transcription' },
        ],
      },
      {
        feature: 'Intégration OBS Studio et vMix',
        values: [
          { status: 'yes', text: 'WebSockets OBS 28+ natifs (CEA-608), source navigateur, vMix et Stream Deck' },
          { status: 'no', text: 'Aucun flux OBS WebSocket ni vMix' },
        ],
      },
      {
        feature: 'Compatibilité Safari et Edge',
        values: [
          { status: 'yes', text: 'Sous-titrage gratuit sur Chrome, Edge et Safari ; lecture sur tout navigateur' },
          { status: 'no', text: 'Google Chrome, ChromeOS et Android uniquement (pas Safari ni Firefox)' },
        ],
      },
      {
        feature: 'Police Lexend et mode projecteur',
        values: [
          { status: 'yes', text: 'Plein écran pour projecteur, police Lexend, contraste et taille réglables' },
          { status: 'no', text: 'Petite boîte flottante peu personnalisable' },
        ],
      },
      {
        feature: 'Sous-titrage d’appels téléphoniques',
        values: [
          { status: 'no', text: 'Ne s’intègre pas aux appels cellulaires' },
          { status: 'yes', text: 'Pris en charge sur Pixel et certains appareils Android' },
        ],
      },
    ],
    chooseZipTitle: 'Choisissez Zip Captions si…',
    chooseZipPoints: [
      'Vous devez sous-titrer un orateur en direct via microphone, micro-cravate ou console audio.',
      'Des élèves ou spectateurs lisent les sous-titres sur leurs téléphones ou Chromebooks grâce à un code de salle Broadcast.',
      'Vous devez exporter en SRT, VTT ou TXT, projeter en plein écran ou activer la police Lexend.',
      'Vous envoyez vos sous-titres vers OBS Studio (CEA-608), vMix ou le clavardage Twitch.',
    ],
    notRightFitTitle: "Quand Zip Captions n'est PAS le bon choix",
    notRightFitPoints: [
      'Vous voulez simplement sous-titrer des vidéos YouTube, des balados ou l’audio joué dans votre propre onglet Chrome ou téléphone Android.',
      'Vous devez travailler à 100 % hors ligne sans aucun accès Internet (en avion ou dans un sous-sol sans réseau).',
      'Vous voulez sous-titrer un appel téléphonique cellulaire sur un téléphone Pixel ou Android compatible.',
      'Vous avez seulement besoin d’une petite fenêtre personnelle sans partage ni export.',
    ],
    relatedSlugs: ['web-captioner-alternative', 'zip-captions-vs-ava', 'zip-captions-vs-zoom-teams-captions', 'zip-captions-vs-cart-captioning'],
    relatedUseCases: [
      { slug: 'zip-captions-for-classrooms', title: 'Sous-titrage Chromebook en classe' },
      { slug: 'zip-captions-for-obs-streaming', title: 'Sous-titres en direct OBS Studio et Twitch' },
    ],
    testimonialIds: ['katie', 'mia'],
    testimonialsHeading: 'Ce que remarquent les éducateurs et utilisateurs',
    faqs: [
      {
        question: 'Google Live Caption peut-il capter un enseignant ou un pasteur au micro ?',
        answer:
          'Non. Google Live Caption traite uniquement le son multimédia lu dans le navigateur ou sur l’appareil. Sur Android, Google propose une application distincte appelée Live Transcribe pour le micro, mais elle reste limitée à Android sur un seul écran sans diffusion ni export SRT/VTT.',
      },
      {
        question: 'Zip Captions fonctionne-t-il hors ligne comme Google Live Caption ?',
        answer:
          'Non. Zip Captions exige une connexion Internet pour la reconnaissance vocale (Web Speech API gratuit ou Azure AI optionnel). Seule la traduction texte locale sur Chrome 138+ et Edge 148+ (ordinateur) fonctionne directement sur l’appareil après téléchargement du module de langue.',
      },
      {
        question: 'Peut-on utiliser les deux outils ensemble ?',
        answer:
          'Oui. Gardez Google Live Caption activé pour vos vidéos et balados personnels, et ouvrez Zip Captions dès qu’il faut capter un micro en direct, diffuser à une salle, alimenter OBS/vMix ou exporter une transcription.',
      },
    ],
  },
};
