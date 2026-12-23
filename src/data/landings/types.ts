import type { ComparisonRow } from '../../components/ComparisonTable.astro';
import type { TestimonialId } from '../testimonialsData';

export type LandingSlug =
  | 'free-live-captions-for-churches'
  | 'zip-captions-for-classrooms'
  | 'zip-captions-for-obs-streaming'
  | 'vmix-live-captioning-setup'
  | 'community-theater-auditorium-surtitles'
  | 'esl-multilingual-classroom-translation'
  | 'zip-captions-for-events'
  | 'live-translation'
  | 'free-live-captions-for-municipalities';

export interface LandingFeature {
  title: string;
  description: string;
}

export interface LandingWorkflowStep {
  title: string;
  description: string;
}

export interface LandingVideo {
  youtubeId: string;
  title: string;
  description: string;
  uploadDate: string;
}

export interface LandingMedia {
  src: string;
  alt: string;
  caption: string;
}

export interface LandingRelatedLink {
  title: string;
  description: string;
  url: string;
}

export interface LandingFaq {
  question: string;
  answer: string;
}

export interface PrivacyStageCard {
  label: string;
  title: string;
  body: string;
  badgeText: string;
}

export interface ServiceBridgeCard {
  title: string;
  priceLabel: string;
  description: string;
  points: string[];
  ctaText: string;
  ctaUrl: string;
  external?: boolean;
  dark?: boolean;
}

export interface LandingComparisonTable {
  caption: string;
  featureColumnLabel?: string;
  columns: string[];
  rows: ComparisonRow[];
  highlightColumnIndex?: number;
  note?: string;
}

export interface NotRightFitSection {
  title: string;
  intro: string;
  points: Array<{ scenario: string; detail: string }>;
}

export interface LandingPageData {
  slug: LandingSlug;
  seoTitle: string;
  title: string;
  description: string;
  keywords: string;
  heroPrimaryCta?: { text: string; url: string; external?: boolean };
  heroSecondaryCta?: { text: string; url: string; external?: boolean };
  heroNote?: string;
  factsTitle: string;
  facts: Array<{ label: string; value: string }>;
  comparisonTable?: LandingComparisonTable;
  featuresTitle: string;
  featuresSubtitle: string;
  features: LandingFeature[];
  privacyStages?: {
    heading: string;
    subheading: string;
    stages: PrivacyStageCard[];
  };
  serviceBridge?: {
    heading: string;
    subheading: string;
    cards: ServiceBridgeCard[];
  };
  workflowTitle: string;
  workflowSubtitle: string;
  workflowSteps: LandingWorkflowStep[];
  notRightFit: NotRightFitSection;
  video?: LandingVideo;
  media?: LandingMedia;
  founderQuotes?: Array<{ quote: string; author: string; role: string; avatar: string }>;
  testimonialIds: TestimonialId[];
  testimonialsHeading: string;
  testimonialsSubheading: string;
  relatedTitle: string;
  relatedLinks: LandingRelatedLink[];
  faqs: LandingFaq[];
  ctaTitle: string;
  ctaDescription: string;
}
