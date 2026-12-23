import type { ComparisonRow } from '../../components/ComparisonTable.astro';
import type { TestimonialId } from '../testimonialsData';

export type ComparisonSlug =
  | 'web-captioner-alternative'
  | 'zip-captions-vs-wordly'
  | 'zip-captions-vs-ava'
  | 'zip-captions-vs-otter'
  | 'zip-captions-vs-google-live-caption'
  | 'zip-captions-vs-zoom-teams-captions'
  | 'zip-captions-vs-cart-captioning';

export interface ComparisonPageData {
  slug: ComparisonSlug;
  seoTitle: string;
  title: string;
  description: string;
  keywords: string;
  tableCaption: string;
  columns: string[];
  rows: ComparisonRow[];
  lastCheckedNote?: string;
  chooseZipTitle: string;
  chooseZipPoints: string[];
  notRightFitTitle: string;
  notRightFitPoints: string[];
  migrationTitle?: string;
  migrationSteps?: Array<{ title: string; description: string }>;
  relatedSlugs?: ComparisonSlug[];
  relatedUseCases?: Array<{ title: string; slug: string }>;
  testimonialIds: TestimonialId[];
  testimonialsHeading: string;
  faqs: Array<{ question: string; answer: string }>;
}
