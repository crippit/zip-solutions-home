export type {
  LandingSlug,
  LandingFeature,
  LandingWorkflowStep,
  LandingVideo,
  LandingMedia,
  LandingRelatedLink,
  LandingFaq,
  PrivacyStageCard,
  ServiceBridgeCard,
  LandingComparisonTable,
  NotRightFitSection,
  LandingPageData,
} from './landings/types';

import type { LandingSlug, LandingPageData } from './landings/types';
import { churchesData } from './landings/churches';
import { classroomsData } from './landings/classrooms';
import { obsTwitchData } from './landings/obsTwitch';
import { vmixData } from './landings/vmix';
import { theaterSurtitlesData } from './landings/theaterSurtitles';
import { eslTranslationData } from './landings/eslTranslation';
import { eventsData } from './landings/events';
import { liveTranslationData } from './landings/liveTranslation';
import { municipalitiesData } from './landings/municipalities';

export const landingDirectory: Record<'en' | 'fr', Array<{ slug: LandingSlug; title: string; summary: string }>> = {
  en: [
    {
      slug: 'free-live-captions-for-churches',
      title: 'Free Live Captions for Churches',
      summary: 'Aux-send soundboard feeds, Static Room Codes, OBS/vMix, and Sunday volunteer tips.',
    },
    {
      slug: 'zip-captions-for-classrooms',
      title: 'Chromebook Classroom Captioning',
      summary: 'Zero student data, zero logins, Lexend font, PiP over Google Slides, School DPA.',
    },
    {
      slug: 'zip-captions-for-obs-streaming',
      title: 'Live Captions for OBS Studio & Twitch',
      summary: 'Port 4455 CEA-608 WebSockets, Browser Source, Twitch chat relay, Stream Deck.',
    },
    {
      slug: 'vmix-live-captioning-setup',
      title: 'vMix Live Captioning Setup',
      summary: 'Free GT Title Chrome extension over Web Controller API (port 8088).',
    },
    {
      slug: 'community-theater-auditorium-surtitles',
      title: 'Community Theater & Auditorium Surtitles',
      summary: 'Free captions for talkbacks vs manual live-cued surtitles for scripted plays.',
    },
    {
      slug: 'esl-multilingual-classroom-translation',
      title: 'ESL & Multilingual Classroom Translation',
      summary: '17-language on-device translation for Chrome 138+ / Edge 148+ classrooms.',
    },
    {
      slug: 'zip-captions-for-events',
      title: 'Live Event Captioning & Broadcast Rooms',
      summary: 'Self-serve $0 room codes vs managed Montreal/Quebec conference production.',
    },
    {
      slug: 'live-translation',
      title: 'On-Device Live Caption Translation',
      summary: 'Two-stage privacy breakdown of Web Speech API vs Browser Translator API.',
    },
    {
      slug: 'free-live-captions-for-municipalities',
      title: 'Town Halls, Libraries & Municipalities',
      summary: 'Free large-print council captions, bilingual EN/FR options, Law 25/FIPPA notes.',
    },
  ],
  fr: [
    {
      slug: 'free-live-captions-for-churches',
      title: 'Sous-titrage en direct gratuit pour églises',
      summary: 'Sortie Aux voix, codes de salle fixes, OBS/vMix et régie bénévole.',
    },
    {
      slug: 'zip-captions-for-classrooms',
      title: 'Accessibilité classe Chromebook',
      summary: 'Zéro donnée élève, zéro compte, police Lexend, PiP sur Google Slides, DPA.',
    },
    {
      slug: 'zip-captions-for-obs-streaming',
      title: 'Sous-titres OBS Studio et Twitch',
      summary: 'WebSockets port 4455 (CEA-608), source navigateur, Zip Connect Twitch.',
    },
    {
      slug: 'vmix-live-captioning-setup',
      title: 'Configuration sous-titrage vMix',
      summary: 'Extension Chrome gratuite vers titres GT vMix via API port 8088.',
    },
    {
      slug: 'community-theater-auditorium-surtitles',
      title: 'Surtitrage théâtre et auditorium',
      summary: 'Automatique gratuit pour Q&R vs surtitres manuels au script pour pièces.',
    },
    {
      slug: 'esl-multilingual-classroom-translation',
      title: 'Traduction classes d’accueil et FLS',
      summary: '17 langues en local sur Chrome 138+ / Edge 148+ pour élèves allophones.',
    },
    {
      slug: 'zip-captions-for-events',
      title: 'Sous-titrage d’événements en direct',
      summary: 'Codes de salle gratuits ou production gérée Montréal / Québec.',
    },
    {
      slug: 'live-translation',
      title: 'Traduction locale sur appareil',
      summary: 'Séparation claire entre reconnaissance audio et traduction 100 % locale.',
    },
    {
      slug: 'free-live-captions-for-municipalities',
      title: 'Conseils municipaux et bibliothèques',
      summary: 'Gros caractères gratuits, option bilingue FR/EN et dossier Loi 25.',
    },
  ],
};

export const landingPagesData: Record<'en' | 'fr', Record<LandingSlug, LandingPageData>> = {
  en: {
    'free-live-captions-for-churches': churchesData.en,
    'zip-captions-for-classrooms': classroomsData.en,
    'zip-captions-for-obs-streaming': obsTwitchData.en,
    'vmix-live-captioning-setup': vmixData.en,
    'community-theater-auditorium-surtitles': theaterSurtitlesData.en,
    'esl-multilingual-classroom-translation': eslTranslationData.en,
    'zip-captions-for-events': eventsData.en,
    'live-translation': liveTranslationData.en,
    'free-live-captions-for-municipalities': municipalitiesData.en,
  },
  fr: {
    'free-live-captions-for-churches': churchesData.fr,
    'zip-captions-for-classrooms': classroomsData.fr,
    'zip-captions-for-obs-streaming': obsTwitchData.fr,
    'vmix-live-captioning-setup': vmixData.fr,
    'community-theater-auditorium-surtitles': theaterSurtitlesData.fr,
    'esl-multilingual-classroom-translation': eslTranslationData.fr,
    'zip-captions-for-events': eventsData.fr,
    'live-translation': liveTranslationData.fr,
    'free-live-captions-for-municipalities': municipalitiesData.fr,
  },
};
