export const ZIP_SOLUTIONS_ORG_ID = 'https://zipsolutions.org/#organization';
export const ZIP_CAPTIONS_SOFTWARE_ID = 'https://zipsolutions.org/zipcaptions#software';
export const ZIP_CAPTIONS_APP_URL = 'https://zipcaptions.app';
export const ZIP_CAPTIONS_HELP_URL = 'https://help.zipcaptions.app';
export const ZIP_CAPTIONS_REPO_URL = 'https://github.com/jptrsn/zip-captions';
export const ZIP_CAPTIONS_LICENSE_URL = 'https://www.gnu.org/licenses/gpl-3.0.html';

export const ZIP_SOLUTIONS_SAME_AS: string[] = [
  'https://zipcaptions.app',
  'https://help.zipcaptions.app',
  'https://github.com/jptrsn/zip-captions',
  'https://github.com/crippit',
  'https://play.google.com/store/apps/details?id=org.zipsolutions.zipcaptions',
  'https://play.google.com/store/apps/details?id=org.zipsolutions.easyspeakai.twa',
  'https://chromewebstore.google.com/detail/zipcaptions-persistent-ca/ibkgpkncdmagdcbmnnekjikiaijfioma',
  'https://chromewebstore.google.com/detail/zip-captions-vmix-caption/lbmofcdefajmlgdkccabpofoonmdfjao',
  'https://chromewebstore.google.com/detail/zip-captions-companion-ad/chcflkiceakimokommplmfpcpodabdcg',
  'https://chromewebstore.google.com/detail/zip-connect/fgfmfpnphfpiafhipdhjdlfakepdopga',
  'https://discord.gg/5Hyu7sQTHv',
  'https://patreon.com/zipcaptions',
  'https://alternativeto.net/software/zip-captions/',
  'https://www.youtube.com/@ZipCaptions',
  'https://bsky.app/profile/zipcaptions.app',
  'https://instagram.com/zipcaptions',
];

export interface ZipCaptionsSchemaOptions {
  pageUrl: string;
  locale?: 'en' | 'fr';
  description?: string;
  includePaidTiers?: boolean;
  extra?: Record<string, any>;
}

export function buildZipCaptionsSchema(options: ZipCaptionsSchemaOptions): Record<string, any> {
  const {
    pageUrl,
    locale = 'en',
    description,
    includePaidTiers = false,
    extra = {},
  } = options;

  const isFr = locale === 'fr';
  const pricingUrl = isFr
    ? 'https://zipsolutions.org/fr/pricing'
    : 'https://zipsolutions.org/pricing';

  const freeOffer = {
    '@type': 'Offer',
    name: isFr
      ? 'Forfait Standard — Sous-titrage en direct sur navigateur (Gratuit pour toujours)'
      : 'Regular Tier — Browser Live Captioning (Free Forever)',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: ZIP_CAPTIONS_APP_URL,
  };

  const paidOffers = [
    {
      '@type': 'Offer',
      name: isFr
        ? 'Forfait Essentiel — 5 heures/mois de sous-titrage IA'
        : 'Essential Tier — 5 Hours/Month AI Captions',
      price: '5.00',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '5.00',
        priceCurrency: 'USD',
        billingDuration: 'P1M',
      },
      availability: 'https://schema.org/InStock',
      url: pricingUrl,
    },
    {
      '@type': 'Offer',
      name: isFr
        ? 'Forfait Premium — 10 heures/mois de sous-titrage IA'
        : 'Premium Tier — 10 Hours/Month AI Captions',
      price: '15.00',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '15.00',
        priceCurrency: 'USD',
        billingDuration: 'P1M',
      },
      availability: 'https://schema.org/InStock',
      url: pricingUrl,
    },
    {
      '@type': 'Offer',
      name: isFr
        ? 'Forfait Platine — 25 heures/mois de sous-titrage IA + Articles exclusifs'
        : 'Platinum Tier — 25 Hours/Month AI Captions + SWAG',
      price: '30.00',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '30.00',
        priceCurrency: 'USD',
        billingDuration: 'P1M',
      },
      availability: 'https://schema.org/InStock',
      url: pricingUrl,
    },
  ];

  return {
    '@type': 'SoftwareApplication',
    '@id': ZIP_CAPTIONS_SOFTWARE_ID,
    name: 'Zip Captions',
    alternateName: 'ZipCaptions',
    description:
      description ||
      (isFr
        ? 'Sous-titrage en direct gratuit, open source et respectueux de la vie privée dans le navigateur pour les salles de classe, les lieux de culte, les conférences, OBS Studio, vMix et le streaming en direct.'
        : 'Free, open-source, privacy-first browser-based live captioning and speech-to-text for classrooms, places of worship, conferences, OBS Studio, vMix, and live streaming.'),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web browser, ChromeOS, Windows, macOS, Android, iOS',
    isAccessibleForFree: true,
    url: ZIP_CAPTIONS_APP_URL,
    mainEntityOfPage: pageUrl,
    license: ZIP_CAPTIONS_LICENSE_URL,
    codeRepository: ZIP_CAPTIONS_REPO_URL,
    publisher: {
      '@id': ZIP_SOLUTIONS_ORG_ID,
    },
    creator: {
      '@id': ZIP_SOLUTIONS_ORG_ID,
    },
    softwareHelp: {
      '@type': 'CreativeWork',
      name: isFr
        ? 'Documentation et guides Zip Captions'
        : 'Zip Captions Documentation & Guides',
      url: ZIP_CAPTIONS_HELP_URL,
    },
    offers: includePaidTiers ? [freeOffer, ...paidOffers] : freeOffer,
    ...extra,
  };
}
