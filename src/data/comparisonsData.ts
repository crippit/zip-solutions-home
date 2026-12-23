export type { ComparisonSlug, ComparisonPageData } from './comparisons/types';
import type { ComparisonSlug, ComparisonPageData } from './comparisons/types';
import { webCaptionerData } from './comparisons/webCaptioner';
import { wordlyData } from './comparisons/wordly';
import { avaData } from './comparisons/ava';
import { otterData } from './comparisons/otter';
import { googleLiveCaptionData } from './comparisons/googleLiveCaption';
import { zoomTeamsData } from './comparisons/zoomTeams';
import { cartCaptioningData } from './comparisons/cartCaptioning';

export const comparisonDirectory: Record<'en' | 'fr', Array<{ slug: ComparisonSlug; title: string; summary: string }>> = {
  en: [
    {
      slug: 'web-captioner-alternative',
      title: 'Best Free Web Captioner Alternative',
      summary: 'Feature table and 3-step switch from retired Web Captioner.',
    },
    {
      slug: 'zip-captions-vs-wordly',
      title: 'Zip Captions vs Wordly',
      summary: 'Free text captions vs enterprise 50+ language audio translation & SOC 2.',
    },
    {
      slug: 'zip-captions-vs-ava',
      title: 'Zip Captions vs Ava',
      summary: 'Unlimited free sessions vs 40-min cap, diarization & Ava Scribe.',
    },
    {
      slug: 'zip-captions-vs-otter',
      title: 'Zip Captions vs Otter.ai',
      summary: 'Live rooms & zero-login privacy vs 30-min cap & AI meeting bots.',
    },
    {
      slug: 'zip-captions-vs-google-live-caption',
      title: 'Zip Captions vs Google Live Caption',
      summary: 'Live microphones, room codes & OBS vs offline media playback captions.',
    },
    {
      slug: 'zip-captions-vs-zoom-teams-captions',
      title: 'Zip Captions vs Zoom & Teams Captions',
      summary: 'In-person rooms & free local translation vs video calls & add-on licenses.',
    },
    {
      slug: 'zip-captions-vs-cart-captioning',
      title: 'Zip Captions vs Human CART Captioners',
      summary: 'When free automated ASR works and when you must hire human CART.',
    },
  ],
  fr: [
    {
      slug: 'web-captioner-alternative',
      title: 'Meilleure alternative gratuite à Web Captioner',
      summary: 'Tableau comparatif et migration en 3 étapes depuis Web Captioner.',
    },
    {
      slug: 'zip-captions-vs-wordly',
      title: 'Zip Captions vs Wordly',
      summary: 'Sous-titrage texte gratuit vs traduction vocale 50+ langues et SOC 2.',
    },
    {
      slug: 'zip-captions-vs-ava',
      title: 'Zip Captions vs Ava',
      summary: 'Sessions gratuites illimitées vs limite de 40 min, diarisation et Scribe.',
    },
    {
      slug: 'zip-captions-vs-otter',
      title: 'Zip Captions vs Otter.ai',
      summary: 'Salles en direct sans compte vs limite de 30 min et bot de réunion.',
    },
    {
      slug: 'zip-captions-vs-google-live-caption',
      title: 'Zip Captions vs Google Live Caption',
      summary: 'Micros en direct, codes de salle et OBS vs médias hors ligne.',
    },
    {
      slug: 'zip-captions-vs-zoom-teams-captions',
      title: 'Zip Captions vs Zoom et Microsoft Teams',
      summary: 'Salles en présentiel et traduction gratuite vs appels vidéo payants.',
    },
    {
      slug: 'zip-captions-vs-cart-captioning',
      title: 'Zip Captions vs sténotypie CART humaine',
      summary: 'Quand l’automatique suffit et quand engager un sténotypiste humain.',
    },
  ],
};

export const comparisonsData: Record<'en' | 'fr', Record<ComparisonSlug, ComparisonPageData>> = {
  en: {
    'web-captioner-alternative': webCaptionerData.en,
    'zip-captions-vs-wordly': wordlyData.en,
    'zip-captions-vs-ava': avaData.en,
    'zip-captions-vs-otter': otterData.en,
    'zip-captions-vs-google-live-caption': googleLiveCaptionData.en,
    'zip-captions-vs-zoom-teams-captions': zoomTeamsData.en,
    'zip-captions-vs-cart-captioning': cartCaptioningData.en,
  },
  fr: {
    'web-captioner-alternative': webCaptionerData.fr,
    'zip-captions-vs-wordly': wordlyData.fr,
    'zip-captions-vs-ava': avaData.fr,
    'zip-captions-vs-otter': otterData.fr,
    'zip-captions-vs-google-live-caption': googleLiveCaptionData.fr,
    'zip-captions-vs-zoom-teams-captions': zoomTeamsData.fr,
    'zip-captions-vs-cart-captioning': cartCaptioningData.fr,
  },
};
