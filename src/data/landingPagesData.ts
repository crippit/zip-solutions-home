import type { TestimonialId } from './testimonialsData';

export type LandingSlug =
  | 'zip-captions-for-classrooms'
  | 'zip-captions-for-obs-streaming'
  | 'zip-captions-for-events'
  | 'live-translation';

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

export const landingPagesData: Record<'en' | 'fr', Record<LandingSlug, LandingPageData>> = {
  en: {
    'zip-captions-for-classrooms': {
      slug: 'zip-captions-for-classrooms',
      seoTitle: 'Free Live Captions for Classrooms & Chromebooks | Zip Captions',
      title: 'Free Live Captions for Classrooms & Student Chromebooks',
      description:
        'Provide browser live captioning for students with zero software installation, zero student accounts, Lexend reading font, Picture-in-Picture over Google Slides, and private local-memory transcripts.',
      keywords:
        'free live captions for classrooms, browser live captioning for students, accessible lecture captions Chromebooks, live speech to text education, Lexend classroom captions',
      heroNote:
        'Works directly in Google Chrome, Microsoft Edge, and Apple Safari on school Chromebooks, laptops, tablets, and smartboards.',
      factsTitle: 'Classroom Essentials at a Glance',
      facts: [
        { label: 'Cost', value: '$0 free forever for classrooms, students, and Broadcast desk viewing. No ads or seat limits.' },
        { label: 'Student Logins', value: 'Zero student accounts, zero passwords, and zero personal emails required.' },
        { label: 'Privacy', value: 'No server-side transcript storage and no ad tracking—aligned with Quebec Law 25, FERPA, FIPPA, and GDPR.' },
        { label: 'Devices', value: 'School-managed Chromebooks, iPads, Windows/Mac laptops, Android tablets, and SMART interactive panels.' },
      ],
      featuresTitle: 'Built by Educators for Real Classrooms',
      featuresSubtitle:
        'Every feature removes friction for both teachers and students without isolating learners at the front row.',
      features: [
        {
          title: 'Zero-Install Chromebook Captioning',
          description:
            'Free live captioning runs inside Chrome, Safari, and Edge with no MSI installer or IT admin ticket. Broadcast viewing works in any browser.',
        },
        {
          title: 'Discreet Desk Viewing via Room Code',
          description:
            'Share a permanent Broadcast Room Code so students follow lecture captions quietly on their own Chromebook or tablet from any desk in the room.',
        },
        {
          title: 'Lexend Font & High-Contrast Themes',
          description:
            'Each learner independently adjusts font size, color contrast, dark mode, and the Lexend dyslexia-friendly font without changing the main projector.',
        },
        {
          title: 'Float Over Google Slides & PowerPoint',
          description:
            'Use native Picture-in-Picture mode (desktop Chromium) or the free ZipPanel Chrome extension to keep live captions hovering above full-screen slides.',
        },
        {
          title: 'On-Device Translation for Multilingual Classes',
          description:
            'Newcomers and ELL students on desktop Chrome 138+ or Edge 148+ can translate live captions locally on their device in 17 languages at zero cost.',
        },
        {
          title: 'One-Click Study Note Exports',
          description:
            'Export lesson transcripts as plain text (.txt), .srt, or .vtt straight from local browser memory for study guides, IEPs, or review notes.',
        },
      ],
      workflowTitle: 'Start Captioning Before the Bell Rings',
      workflowSubtitle: 'Three practical steps designed for busy K-12 teachers and university lecturers.',
      workflowSteps: [
        {
          title: 'Use a Close-Range Microphone',
          description:
            'Plug in a simple wireless lapel mic or route your classroom Phonak Roger / audio feed into your laptop so speech stays accurate while you move.',
        },
        {
          title: 'Launch Zip Captions & Pop Out PiP',
          description:
            'Open zipcaptions.app, click Start, and toggle Picture-in-Picture so captions remain visible over Google Slides, PDFs, or lab demonstrations.',
        },
        {
          title: 'Share Your Permanent Room Code',
          description:
            'Post your static room code or QR poster at the front of class so students can read live lecture captions right beside their notebook.',
        },
      ],
      video: {
        youtubeId: 'OXpaiEtECmI',
        title: 'Broadcast Live Captions to Student Devices',
        description:
          'See how teachers share a single static Broadcast Room Code so students follow live captions on their own Chromebooks, tablets, or phones.',
        uploadDate: '2024-06-01',
      },
      testimonialIds: ['tracey', 'katie', 'brian'],
      testimonialsHeading: 'What Educators & Specialists Say',
      testimonialsSubheading:
        'Real feedback from a teacher of the deaf, an assistive technology professor, and the VSTE Demo Slam winner.',
      relatedTitle: 'Helpful Classroom Resources & Next Steps',
      relatedLinks: [
        {
          title: 'Free Printable Classroom Posters & Desk Cards',
          description: 'Customize QR posters, student desk reference cards, and parent-teacher signs in PDF format.',
          url: '/use-cases/education',
        },
        {
          title: 'On-Device Live Translation',
          description: 'Learn how Browser Translator API keeps student translations local on Chrome 138+ and Edge 148+.',
          url: '/live-translation',
        },
        {
          title: 'ZipPanel Chrome Extension',
          description: 'Keep a persistent, resizable live caption overlay visible across all Chrome tabs.',
          url: '/zippanel',
        },
        {
          title: 'Zip Captions vs Google Live Caption',
          description: 'Honest side-by-side comparison covering Chromebooks, room codes, transcripts, and privacy.',
          url: '/zip-captions-vs-google-live-caption',
        },
      ],
      faqs: [
        {
          question: 'Do students need an account, email, or password to read live lecture captions?',
          answer:
            'No. Students open zipcaptions.app in any browser, enter the classroom Broadcast Room Code (or scan your QR poster), and start reading immediately with zero login.',
        },
        {
          question: 'Are classroom audio recordings or transcripts stored on Zip Solutions servers?',
          answer:
            'No. Zip Solutions never records audio, collects student PII, or stores transcripts on external servers. Active transcripts stay in local browser memory and clear when the tab is closed.',
        },
        {
          question: 'How can teachers keep captions visible while presenting full-screen slides?',
          answer:
            'Click the Picture-in-Picture icon in Zip Captions on desktop Chrome or Edge to float captions on top of full-screen slides, or install our free ZipPanel Chrome extension.',
        },
        {
          question: 'Does Zip Captions help students with ADHD, auditory processing, or emerging literacy?',
          answer:
            'Yes. Educators and assistive technology specialists highlight that pairing live speech with customizable text size, high contrast, and the Lexend font benefits deaf/hard-of-hearing students, ELL learners, emerging readers, and students with auditory processing or attention needs.',
        },
      ],
      ctaTitle: 'Bring Free Live Captions to Your Classroom Today',
      ctaDescription:
        'Open Zip Captions on your classroom laptop or Chromebook in seconds—no downloads, no student accounts, no cost.',
    },

    'zip-captions-for-obs-streaming': {
      slug: 'zip-captions-for-obs-streaming',
      seoTitle: 'Free Live Captions for OBS Studio (CEA-608) & Church Livestreams | Zip Captions',
      title: 'Free Live Captions for OBS Studio, CEA-608 & Church Livestreams',
      description:
        'Add free real-time live captions to OBS Studio via built-in WebSockets, transmit CEA-608 closed captions to Twitch and YouTube, or caption church livestreams, sanctuary screens, and cable TV.',
      keywords:
        'free live captions for OBS Studio, CEA-608 live captions OBS, church livestream captions, OBS WebSocket closed captions, free vMix live captions',
      heroNote:
        'Official OBS Project community resource with 2,780+ downloads, plus free extensions for vMix, Elgato Stream Deck, and Twitch chat.',
      factsTitle: 'Broadcast & Streaming Essentials',
      facts: [
        { label: 'OBS Integration', value: 'Built-in WebSockets (OBS Studio 28+) for native CEA-608 closed captions and open caption overlays.' },
        { label: 'GPU Impact', value: 'Near-zero encoder overhead. Runs in a browser tab or secondary LAN laptop sending lightweight text.' },
        { label: 'Church Volunteer Ready', value: 'Permanent static room codes mean QR pew cards and OBS/vMix links never need weekly reconfiguration.' },
        { label: 'VOD Subtitles', value: 'Export time-coded .SRT and .VTT subtitle files immediately after your stream or service ends.' },
      ],
      featuresTitle: 'Engineered for Creators, Churches & Control Rooms',
      featuresSubtitle:
        'Replace blurry chroma-keyed window captures and expensive hardware encoders with clean digital text pipelines.',
      features: [
        {
          title: 'Native OBS Studio CEA-608 Closed Captions',
          description:
            'Send live speech-to-text directly into OBS Studio over built-in WebSockets (v28+) so viewers on Twitch, YouTube Live, and Facebook can toggle real CC captions on or off.',
        },
        {
          title: 'Open Captions for Sanctuary & Cable TV',
          description:
            'Drive crisp open captions simultaneously on sanctuary projection screens, leased public-access cable feeds, and online church livestreams.',
        },
        {
          title: 'Multi-PC LAN Audio Isolation',
          description:
            'Keep your main streaming PC free for gaming or switching by running Zip Captions on a lightweight laptop fed from a speech-only soundboard Aux send.',
        },
        {
          title: 'Elgato Stream Deck & Bitfocus Companion',
          description:
            'Start, pause, clear, and monitor the most recently captioned words right on physical LCD keys using our free Zip Captions Companion bridge.',
        },
        {
          title: 'Direct vMix GT Title Integration',
          description:
            'Prefer vMix? Our free Chrome extension injects live caption text straight into vMix Title inputs via the Web Controller API over localhost or LAN.',
        },
        {
          title: 'Twitch Chat Relay with Zip Connect',
          description:
            'Mirror live captions directly into Twitch chat using the free Zip Connect extension—no external OAuth bot tokens required.',
        },
      ],
      workflowTitle: 'Connect Zip Captions to OBS Studio in 3 Steps',
      workflowSubtitle: 'Designed for solo streamers and rotating Sunday morning volunteer AV booths.',
      workflowSteps: [
        {
          title: 'Route a Clean Voice-Only Audio Input',
          description:
            'Select your broadcast mic or a dedicated vocal-only Aux Send from your sanctuary mixer (excluding music beds, drums, and game audio).',
        },
        {
          title: 'Enable OBS WebSockets & Pair',
          description:
            'In OBS Studio (Tools → WebSocket Server Settings), turn on the server, copy your port/password into Zip Captions, and choose CEA-608 or text source output.',
        },
        {
          title: 'Go Live & Export SRT/VTT Afterward',
          description:
            'Verify caption status on your Stream Deck or confidence monitor during broadcast, then download time-coded .SRT or .VTT files for YouTube/VOD archives.',
        },
      ],
      video: {
        youtubeId: 'QYz4Brh66YA',
        title: 'Live Streaming with OBS Studio and Zip Captions',
        description:
          'Complete walkthrough showing how to link Zip Captions to OBS Studio via WebSockets for real-time closed and open captions.',
        uploadDate: '2024-06-01',
      },
      testimonialIds: ['kevin', 'doris', 'chicago'],
      testimonialsHeading: 'Trusted by Worship AV Teams & Live Streamers',
      testimonialsSubheading:
        'Real-world feedback from church broadcast coordinators, congregation members, and live sports stream producers.',
      relatedTitle: 'Broadcast Extensions & Printable Booth Guides',
      relatedLinks: [
        {
          title: 'Broadcast & Streaming Sector Kit',
          description: 'Download the control room network cheat sheet, On-Air booth sign, and pre-stream checklist.',
          url: '/use-cases/broadcast-and-streaming',
        },
        {
          title: 'Places of Worship Sector Kit',
          description: 'Free printable sanctuary welcome posters, pew QR cards, and sound booth checklists.',
          url: '/use-cases/places-of-worship',
        },
        {
          title: 'Zip Captions for vMix',
          description: 'Send live caption text directly to vMix GT Titles over localhost or your studio LAN.',
          url: '/zipvmix',
        },
        {
          title: 'Zip Captions Companion (Stream Deck)',
          description: 'Trigger start, pause, and status indicators on physical Bitfocus Companion hardware.',
          url: '/zipcaptionscompanion',
        },
      ],
      faqs: [
        {
          question: 'Does Zip Captions send native CEA-608 closed captions to OBS Studio?',
          answer:
            'Yes. Using OBS Studio’s built-in WebSocket server (OBS 28+), Zip Captions sends live caption text directly to OBS for native CEA-608 closed captions (viewers can toggle CC on Twitch/YouTube) or to an open-caption text source on your scene.',
        },
        {
          question: 'How do churches stop worship music or band audio from scrambling sermon captions?',
          answer:
            'Send a dedicated Aux or Mix-Minus feed from your soundboard containing only the spoken microphone channels into a simple USB audio interface on the captioning laptop, and pause captioning during music sets.',
        },
        {
          question: 'Can rotating church volunteers reuse the same OBS link and pew QR code every Sunday?',
          answer:
            'Yes. Your Broadcast Room Code is static and permanent, and your OBS WebSocket configuration stays saved—so Sunday volunteers simply open zipcaptions.app and click Start.',
        },
        {
          question: 'When should a church or broadcaster consider an optional Patreon AI tier ($5–$30/mo)?',
          answer:
            'For clear close-mic feeds in Chrome, Edge, or Safari, the $0 Regular tier is free and unlimited. Optional Azure AI tiers ($5/mo for 5 hrs, $15/mo for 10 hrs, $30/mo for 25 hrs) help in reverberant sanctuaries, with specialized liturgical or technical vocabulary, or when capturing from Firefox, Brave, or Opera.',
        },
      ],
      ctaTitle: 'Caption Your Next OBS Stream or Worship Service Free',
      ctaDescription:
        'Connect directly to OBS Studio or vMix in minutes with zero subscriptions and zero encoder strain.',
    },

    'zip-captions-for-events': {
      slug: 'zip-captions-for-events',
      seoTitle: 'Live Event Captioning Quebec / Montreal & Conference Surtitles | Zip Solutions',
      title: 'Live Event Captioning, Conference Surtitles & Hybrid Production',
      description:
        'Start free with browser-based Broadcast Room Codes for single-room talks, or partner with our Montreal, Quebec team for managed multi-room conference captioning, scripted theatre surtitles, and hybrid event production.',
      keywords:
        'live event captioning Quebec, live event captioning Montreal, conference surtitles captioning, QR code attendee captions, hybrid event production Quebec',
      heroPrimaryCta: { text: 'Launch Free App', url: 'https://zipcaptions.app', external: true },
      heroSecondaryCta: { text: 'Enterprise Quote Calculator', url: '/enterprise-pricing' },
      heroNote:
        'Based near Montreal, Quebec, Canada. On-site production across Montreal, Quebec, and Canada; remote captioning and virtual events worldwide.',
      factsTitle: 'Event Production & Captioning at a Glance',
      facts: [
        { label: 'Self-Serve Tier', value: '$0 free forever for single-room browser captions, stage displays, and unlimited QR phone viewers.' },
        { label: 'Enterprise Event SLA', value: '$1,000 CAD Day 1 (1 room + dedicated support), +$250 CAD/additional day, +$200 CAD/room/day.' },
        { label: 'Bilingual EN / FR', value: 'Fully bilingual English and Canadian French team, signage, and live vocabulary preparation.' },
        { label: 'Procurement Ready', value: 'Official Purchase Orders (POs), institutional invoices, and CAD or USD quoting.' },
      ],
      serviceBridge: {
        heading: 'From Free Browser Tool to Managed Event Production',
        subheading:
          'Use the free self-serve web app when your team runs the room, or bring in the engineers who built it for mission-critical conferences and live theatre.',
        cards: [
          {
            title: 'Self-Serve Free App',
            priceLabel: '$0 Free Forever',
            description:
              'Ideal for workshops, community meetups, university panels, and single-room talks with your own laptop and soundboard feed.',
            points: [
              'Unlimited audience viewers via static QR room code',
              'Stage confidence monitor & projector output',
              'SRT/VTT/TXT transcript exports right after the talk',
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
              'Dedicated technical engineer & pre-event AV testing',
              'Custom agenda/acronym vocabulary & EN/FR prep',
              'Multi-room Broadcast Room Codes (+$200 CAD/room/day)',
              'Manual live-cued surtitles for plays, musicals & operas',
            ],
            ctaText: 'Build an Enterprise Quote',
            ctaUrl: '/enterprise-pricing',
            dark: true,
          },
        ],
      },
      featuresTitle: 'Flexible Display Modes for Any Venue',
      featuresSubtitle:
        'Give attendees dignified access from any seat without blocking sightlines or marking up hotel AV rentals.',
      features: [
        {
          title: 'Broadcast Room Code Viewing on Phones',
          description:
            'Print one static QR poster for each room door or opening slide. Attendees scan to follow real-time captions silently on their own phone—zero app download required.',
        },
        {
          title: 'Stage Monitors & LED Walls',
          description:
            'Drive crisp, high-contrast open captions on confidence monitors, side TVs, or main auditorium projectors matched to your venue lighting.',
        },
        {
          title: 'Scripted Theatre Surtitles',
          description:
            'Unlike automated speech-to-text, scripted stage plays and musicals get pre-loaded, manually cued surtitles timed to actors’ exact pacing.',
        },
        {
          title: 'Turnkey Hybrid & Multi-Room Streaming',
          description:
            'We integrate remote speakers with echo-free mix-minus audio, hardwired failover networking, and vMix/OBS broadcast switching across concurrent rooms.',
        },
        {
          title: 'Bilingual Quebec / Montreal Coverage',
          description:
            'Our bilingual team supports English and Canadian French conferences across Greater Montreal, Quebec City, and throughout Canada—plus remote events worldwide.',
        },
        {
          title: 'On-Device Multilingual Viewing',
          description:
            'International delegates on desktop Chrome 138+ or Edge 148+ can locally translate live conference captions into 17 languages without per-seat fees.',
        },
      ],
      workflowTitle: 'How We Support Your Event',
      workflowSubtitle: 'Simple, predictable engineering from first inquiry to closing remarks.',
      workflowSteps: [
        {
          title: 'Plan Schedule & Audio Routing',
          description:
            'Share your room count, event dates, and whether you need Broadcast Room Codes, stage screens, hybrid streaming, or scripted surtitles.',
        },
        {
          title: 'Pre-Event Tech Check & Vocabulary Setup',
          description:
            'We test the clean podium aux feed, verify network failover, and preload speaker names, acronyms, and bilingual terminology.',
        },
        {
          title: 'Smooth Show-Day Execution',
          description:
            'Attendees scan and follow effortlessly while our team monitors live captions, streams, and post-event SRT/TXT transcript exports.',
        },
      ],
      testimonialIds: ['hadley', 'videoeng', 'kevin'],
      testimonialsHeading: 'Trusted by Public Forums & Production Engineers',
      testimonialsSubheading:
        'See how municipalities, churches, and live video engineers deploy Zip Captions in front of live audiences.',
      relatedTitle: 'Event Quotes, Production Services & Printable Kits',
      relatedLinks: [
        {
          title: 'Enterprise Pricing Calculator (PO Ready)',
          description: 'Estimate multi-day, multi-room pricing in CAD or USD and attach it directly to your quote request.',
          url: '/enterprise-pricing',
        },
        {
          title: 'Custom Live Event & Surtitle Quotes',
          description: 'Submit venue specs for managed captioning, Broadcast Room Codes, and scripted theatre surtitles.',
          url: '/live-event-quotes',
        },
        {
          title: 'Hybrid Event Production & Educator PD',
          description: 'Full-service conference streaming, remote presenter management, and bilingual workshops.',
          url: '/events',
        },
        {
          title: 'Free Printable Event Signs & AV Checklists',
          description: 'Download venue door posters, roundtable tent cards, pre-show slides, and crew checklists.',
          url: '/use-cases/live-events',
        },
      ],
      faqs: [
        {
          question: 'How is Enterprise / Live Event pricing calculated?',
          answer:
            'Supported live events are $1,000 CAD for Day 1 (includes 1 primary room and dedicated enterprise support), $250 CAD for each additional event day, and $200 CAD per day for each additional concurrent room. Official Purchase Orders and invoices are supported in CAD or USD.',
        },
        {
          question: 'Do you offer on-site live event captioning in Montreal and across Quebec?',
          answer:
            'Yes. Zip Solutions is based near Montreal, Quebec, Canada and provides bilingual (EN/FR) on-site event captioning, hybrid production, and theatre surtitles across Montreal, Quebec, and Canada—plus remote captioning worldwide.',
        },
        {
          question: 'Can we pay extra per attendee when 500 guests scan the QR code?',
          answer:
            'Never. There are no per-viewer fees for Broadcast Room Codes whether 30 or 3,000 attendees follow captions on their smartphones.',
        },
        {
          question: 'What is the difference between live conference captioning and theatre surtitles?',
          answer:
            'Live conference captioning transcribes unscripted talks, keynotes, and Q&A in real time. Theatre surtitles are pre-loaded from your script and manually cued live to match actors’ exact comedic and dramatic timing.',
        },
      ],
      ctaTitle: 'Plan Accessible Captioning for Your Next Event',
      ctaDescription:
        'Start free in your browser right now, or build an instant CAD/USD quote with our Montreal production team.',
    },

    'live-translation': {
      slug: 'live-translation',
      seoTitle: 'Free On-Device Live Caption Translation (Chrome 138+ / Edge 148+) | Zip Captions',
      title: 'Free Real-Time Live Caption Translation — On-Device & Private',
      description:
        'Translate live captions into 17 target languages right inside your browser using the built-in Browser Translator API (Chrome 138+ / Edge 148+). Clear privacy separation between audio recognition and on-device translation.',
      keywords:
        'Browser Translator API live captions, on-device live caption translation, Chrome 138 live translation, Edge 148 Translator API, free real-time caption translation',
      heroNote:
        'Desktop Google Chrome 138+ and Microsoft Edge 148+ • 17 target languages • One-time local model download • $0 per-minute translation fees.',
      factsTitle: 'On-Device Translation Facts',
      facts: [
        { label: 'Translation Engine', value: 'Built-in Browser Translator API executing locally on your own computer—not on a third-party translation cloud.' },
        { label: 'Supported Browsers', value: 'Desktop Google Chrome 138+ and Microsoft Edge 148+ with one-click local language pack download.' },
        { label: 'Target Languages', value: 'Translate live captions into 17 target languages at zero per-minute cost.' },
        { label: 'Audio vs. Text Privacy', value: 'Audio recognition uses Web Speech API (or optional Azure AI); translation happens 100% on-device after text appears.' },
      ],
      privacyStages: {
        heading: 'How Privacy Works: Audio Recognition vs. On-Device Translation',
        subheading:
          'We keep the two processing steps crystal clear so schools, clinics, and IT reviewers know exactly where every byte goes.',
        stages: [
          {
            label: 'Stage 1 · Audio → Text',
            badgeText: 'Transient Speech Recognition',
            title: 'Browser Web Speech API (or Optional Azure AI)',
            body:
              'Spoken audio is converted into live text transiently by your browser’s built-in Web Speech API (Chrome, Edge, Safari) or—only if you opt in on a paid tier—Microsoft Azure AI. Zip Solutions never records, stores, or sells voice audio, and transcripts live only in local browser RAM.',
          },
          {
            label: 'Stage 2 · Text → Translated Text',
            badgeText: '100% On-Device · Zero Cloud',
            title: 'Browser Translator API (Chrome 138+ / Edge 148+)',
            body:
              'Once caption text is on screen, translation executes entirely locally inside your desktop Chrome 138+ or Edge 148+ browser using downloaded on-device language models. No caption text is sent to a third-party translation server, and there are zero cloud API markups or monthly minute caps.',
          },
        ],
      },
      featuresTitle: 'Why On-Device Translation Removes Real-World Barriers',
      featuresSubtitle:
        'Commercial apps charge steep enterprise subscriptions for live translated captions. Running translation in the browser makes it free and private.',
      features: [
        {
          title: 'Zero Paywalls or Minute Caps',
          description:
            'Real-time translation is available directly on the $0 free tier of Zip Captions—no credit card, no subscription, and no per-language surcharges.',
        },
        {
          title: 'Multilingual Classrooms & Parent-Teacher Nights',
          description:
            'Newcomer students and visiting families can read live classroom speech or conference discussions in their preferred language on their own laptop.',
        },
        {
          title: 'Works Over Broadcast Room Codes',
          description:
            'Combine one shared speaker room code with each viewer’s own on-device Browser Translator API so everyone reads captions in the language they prefer.',
        },
        {
          title: 'Low Latency After Local Model Download',
          description:
            'Download your chosen language pair once in a click; translated text updates instantaneously without round-tripping through an external translation API.',
        },
        {
          title: 'Zero Third-Party Translation Retention',
          description:
            'Ideal for sensitive parent meetings, clinic check-ins, and HR or municipal discussions where text must not leave the local browser.',
        },
        {
          title: 'Pairs with Optional Bilingual Azure AI',
          description:
            'Need simultaneous two-way bilingual speech recognition (en-US + fr-CA or en-US + es-US)? Pair on-device translation with our optional Azure AI captioning tiers.',
        },
      ],
      workflowTitle: 'Enable Live Translation in 3 Steps',
      workflowSubtitle: 'No flags, developer tools, or IT admin software installs required on supported desktop browsers.',
      workflowSteps: [
        {
          title: 'Open Zip Captions in Chrome 138+ or Edge 148+',
          description:
            'Launch zipcaptions.app on a desktop laptop, PC, Mac, or supported Chromebook running Chrome 138+ or Edge 148+.',
        },
        {
          title: 'Choose Your Source & Target Language',
          description:
            'Select the spoken language being recognized and pick your desired target language from the live translation menu.',
        },
        {
          title: 'Download the Local Model Once',
          description:
            'Approve the one-time browser language pack download. From then on, translated captions render locally on-device with zero cloud translation fees.',
        },
      ],
      video: {
        youtubeId: 'WVt2UjV5LFk',
        title: 'Zip Captions Real-Time Translation Walkthrough',
        description:
          'Watch how to turn on free, on-device real-time caption translation inside Google Chrome.',
        uploadDate: '2026-10-21',
      },
      media: {
        src: '/images/Translate Feature.gif',
        alt: 'Animated demonstration of real-time live caption translation inside Zip Captions',
        caption: 'Live translated captions running locally in the browser inside Zip Captions.',
      },
      founderQuotes: [
        {
          quote:
            'True accessibility means removing both communication barriers and financial barriers. By harnessing Chrome’s On-Device AI, we can give teachers, students, and organizations unlimited real-time translation without charging them a dime, while keeping their data private and right on their own device.',
          author: 'Chris Webb',
          role: 'CEO & Co-Founder, Zip Solutions',
          avatar: '/images/Chris_Circle.png',
        },
        {
          quote: "We're building equity for our community, not for shareholders.",
          author: 'James Petersen',
          role: 'CTO & Co-Founder, Zip Solutions',
          avatar: '/images/James_Circle.png',
        },
      ],
      testimonialIds: ['tracey', 'katie', 'mia'],
      testimonialsHeading: 'Accessibility Advocates on Inclusive Communication',
      testimonialsSubheading:
        'Why removing cost and language barriers empowers every learner and participant.',
      relatedTitle: 'Related Guides & Resources',
      relatedLinks: [
        {
          title: 'Zip Captions for Classrooms',
          description: 'See how ELL learners and newcomers pair Broadcast codes with local translation on Chromebooks.',
          url: '/zip-captions-for-classrooms',
        },
        {
          title: 'Official Press Release & Press Kit',
          description: 'Download the Real-Time Translation press release PDF and full media kit ZIP.',
          url: '/pressrelease#realtime-translation',
        },
        {
          title: 'Zip Captions vs Google Live Caption',
          description: 'Compare on-device browser room translation with built-in system media captions.',
          url: '/zip-captions-vs-google-live-caption',
        },
        {
          title: 'Pricing & Optional AI Tiers',
          description: 'Review $0 free translation vs. optional Azure AI transcription for bilingual pairs.',
          url: '/pricing',
        },
      ],
      faqs: [
        {
          question: 'Which browsers support on-device live caption translation in Zip Captions?',
          answer:
            'Zip Captions uses the standard Browser Translator API, supported on desktop Google Chrome 138+ and Microsoft Edge 148+. Other browsers and mobile devices can still read standard live captions without the on-device Translator API.',
        },
        {
          question: 'Is speech recognition also 100% offline/on-device?',
          answer:
            'Important distinction: speech recognition (Stage 1, audio to text) is processed transiently by your browser’s Web Speech API or optional user-selected Azure AI cloud transcription. Translation (Stage 2, text to translated text) executes 100% locally on your device using the Browser Translator API.',
        },
        {
          question: 'Does live translation cost extra or use my Patreon AI hours?',
          answer:
            'No. On-device live translation is completely free ($0) on every tier—including the Regular free tier—and never consumes optional Azure AI captioning hours.',
        },
        {
          question: 'How many languages can Zip Captions translate on-device?',
          answer:
            'Zip Captions supports real-time on-device translation into 17 target languages via the Browser Translator API after a one-time local language model download.',
        },
      ],
      ctaTitle: 'Try Free On-Device Live Translation Now',
      ctaDescription:
        'Open Zip Captions in desktop Chrome 138+ or Edge 148+, pick a language pair, and translate live captions privately with zero fees.',
    },
  },

  fr: {
    'zip-captions-for-classrooms': {
      slug: 'zip-captions-for-classrooms',
      seoTitle: 'Sous-titrage en direct gratuit pour salles de classe et Chromebooks | Zip Captions',
      title: 'Sous-titrage en direct gratuit pour les classes et Chromebooks',
      description:
        'Offrez le sous-titrage en direct dans le navigateur aux élèves sans installation logicielle, sans compte élève, avec la police Lexend, le mode Picture-in-Picture et une confidentialité en mémoire locale.',
      keywords:
        'sous-titrage en direct gratuit classe, sous-titres navigateur élèves, sous-titres cours Chromebooks, reconnaissance vocale éducation, police Lexend classe',
      heroNote:
        'Fonctionne directement dans Google Chrome, Microsoft Edge et Apple Safari sur Chromebooks scolaires, portables, tablettes et TNI.',
      factsTitle: 'L’essentiel pour la classe en un coup d’œil',
      facts: [
        { label: 'Coût', value: '0 $ gratuit à vie pour les classes, les élèves et la lecture par code de salle. Sans publicité ni limite de places.' },
        { label: 'Comptes élèves', value: 'Aucun compte élève, aucun mot de passe et aucune adresse courriel personnelle requis.' },
        { label: 'Confidentialité', value: 'Aucun stockage de transcription sur serveur ni suivi publicitaire — conforme Loi 25, FERPA, FIPPA et RGPD.' },
        { label: 'Appareils', value: 'Chromebooks gérés par l’école, iPad, portables Windows/Mac, tablettes Android et écrans interactifs SMART.' },
      ],
      featuresTitle: 'Conçu par des enseignants pour de vraies classes',
      featuresSubtitle:
        'Chaque fonctionnalité élimine les obstacles pour les enseignants et les élèves, sans isoler personne au premier rang.',
      features: [
        {
          title: 'Sous-titrage sur Chromebook sans installation TI',
          description:
            'Le sous-titrage gratuit tourne dans Chrome, Safari et Edge sans installateur ni billet informatique. La lecture Broadcast fonctionne dans tout navigateur.',
        },
        {
          title: 'Lecture discrète sur le pupitre par code de salle',
          description:
            'Partagez un code de diffusion permanent pour que chaque élève lise discrètement les sous-titres sur son Chromebook ou sa tablette, depuis n’importe quel pupitre.',
        },
        {
          title: 'Police Lexend et thèmes à fort contraste',
          description:
            'Chaque élève règle individuellement la taille du texte, le contraste, le mode sombre et la police Lexend adaptée à la dyslexie sans modifier l’écran principal.',
        },
        {
          title: 'Flottant au-dessus de Google Slides et PowerPoint',
          description:
            'Utilisez le mode Image dans l’image (PiP sur Chromium de bureau) ou l’extension gratuite ZipPanel pour garder les sous-titres au-dessus de vos présentations.',
        },
        {
          title: 'Traduction locale pour classes multilingues',
          description:
            'Les élèves allophones sur Chrome 138+ ou Edge 148+ traduisent les sous-titres localement sur leur appareil dans 17 langues sans aucun frais.',
        },
        {
          title: 'Export de notes d’étude en un clic',
          description:
            'Téléchargez les transcriptions aux formats .txt, .srt ou .vtt depuis la mémoire locale du navigateur pour les résumés et guides d’étude.',
        },
      ],
      workflowTitle: 'Prêt avant la sonnerie en 3 étapes',
      workflowSubtitle: 'Un flux pensé pour les enseignants du primaire, secondaire et universitaire.',
      workflowSteps: [
        {
          title: 'Brancher un micro de proximité',
          description:
            'Utilisez un micro-cravate sans fil ou votre système Phonak Roger / audio de classe relié à l’ordinateur pour capter clairement votre voix.',
        },
        {
          title: 'Lancer Zip Captions et détacher en PiP',
          description:
            'Ouvrez zipcaptions.app, cliquez sur Démarrer et activez le mode Picture-in-Picture par-dessus vos diapositives Google Slides ou PDF.',
        },
        {
          title: 'Partager votre code de salle permanent',
          description:
            'Affichez votre code de salle fixe ou l’affiche QR au tableau pour que les élèves suivent les sous-titres directement à côté de leurs notes.',
        },
      ],
      video: {
        youtubeId: 'OXpaiEtECmI',
        title: 'Diffuser les sous-titres en direct vers les appareils élèves',
        description:
          'Découvrez comment partager un code de diffusion fixe pour que les élèves lisent les sous-titres sur leurs propres Chromebooks, tablettes ou téléphones.',
        uploadDate: '2024-06-01',
      },
      testimonialIds: ['tracey', 'katie', 'brian'],
      testimonialsHeading: 'Ce qu’en disent les pédagogues et spécialistes',
      testimonialsSubheading:
        'Retours authentiques d’une enseignante pour élèves sourds, d’un professeur en technologies d’assistance et de la gagnante du Demo Slam VSTE.',
      relatedTitle: 'Ressources utiles pour la classe',
      relatedLinks: [
        {
          title: 'Affiches et fiches de pupitre imprimables gratuites',
          description: 'Personnalisez les affiches QR, fiches élèves et chevalets pour rencontres de parents en PDF.',
          url: '/fr/use-cases/education',
        },
        {
          title: 'Traduction en direct sur appareil',
          description: 'Découvrez comment l’API Browser Translator garde les traductions locales sur Chrome 138+ et Edge 148+.',
          url: '/fr/live-translation',
        },
        {
          title: 'Extension Chrome ZipPanel',
          description: 'Conservez un bandeau de sous-titres persistant et redimensionnable sur tous vos onglets Chrome.',
          url: '/fr/zippanel',
        },
        {
          title: 'Zip Captions vs Google Live Caption',
          description: 'Comparatif honnête sur les Chromebooks, codes de salle, exports et confidentialité.',
          url: '/fr/zip-captions-vs-google-live-caption',
        },
      ],
      faqs: [
        {
          question: 'Les élèves ont-ils besoin d’un compte, courriel ou mot de passe ?',
          answer:
            'Non. Ils ouvrent zipcaptions.app dans n’importe quel navigateur, saisissent le code de salle (ou balayent l’affiche QR) et lisent immédiatement sans connexion.',
        },
        {
          question: 'Les enregistrements audio ou transcriptions sont-ils conservés sur vos serveurs ?',
          answer:
            'Non. Solutions Zip n’enregistre jamais la voix, ne collecte aucune donnée personnelle élève et ne stocke aucune transcription sur des serveurs externes.',
        },
        {
          question: 'Comment garder les sous-titres visibles par-dessus un diaporama plein écran ?',
          answer:
            'Cliquez sur l’icône Picture-in-Picture dans Chrome ou Edge sur ordinateur pour détacher une fenêtre flottante, ou installez l’extension gratuite ZipPanel.',
        },
        {
          question: 'Est-ce utile pour les élèves ayant un TDAH ou des troubles de traitement auditif ?',
          answer:
            'Oui. Les spécialistes confirment que l’association de la parole au texte avec la police Lexend, la taille ajustable et le fort contraste soutient autant les élèves sourds/malentendants que les élèves allophones, apprentis lecteurs et élèves ayant un TDAH.',
        },
      ],
      ctaTitle: 'Activez les sous-titres gratuits dans votre classe dès aujourd’hui',
      ctaDescription:
        'Ouvrez Zip Captions sur votre portable ou Chromebook en quelques secondes — sans téléchargement, sans compte élève, sans frais.',
    },

    'zip-captions-for-obs-streaming': {
      slug: 'zip-captions-for-obs-streaming',
      seoTitle: 'Sous-titres en direct gratuits pour OBS Studio (CEA-608) et églises | Zip Captions',
      title: 'Sous-titres en direct gratuits pour OBS Studio, CEA-608 et cultes en direct',
      description:
        'Ajoutez gratuitement des sous-titres en direct à OBS Studio via WebSockets intégrés, transmettez des sous-titres codés CEA-608 vers Twitch et YouTube, ou sous-titrez les webdiffusions d’église et chaînes câblées.',
      keywords:
        'sous-titres en direct gratuits OBS Studio, sous-titres CEA-608 OBS, sous-titres livestream église, WebSocket OBS sous-titres, sous-titres gratuits vMix',
      heroNote:
        'Ressource communautaire officielle OBS Project (2 780+ téléchargements), avec extensions gratuites pour vMix, Stream Deck et Twitch.',
      factsTitle: 'L’essentiel pour la diffusion et le streaming',
      facts: [
        { label: 'Intégration OBS', value: 'WebSockets intégrés (OBS Studio 28+) pour sous-titres codés CEA-608 et incrustations ouvertes.' },
        { label: 'Impact GPU', value: 'Charge quasi nulle sur l’encodeur. Fonctionne dans un onglet ou sur un second portable réseau.' },
        { label: 'Pensé pour les bénévoles', value: 'Les codes de salle fixes évitent de reconfigurer les cartes QR et liaisons OBS/vMix chaque dimanche.' },
        { label: 'Sous-titres VOD', value: 'Exportez des fichiers .SRT et .VTT horodatés dès la fin de la diffusion ou de la cérémonie.' },
      ],
      featuresTitle: 'Conçu pour les créateurs, églises et régies vidéo',
      featuresSubtitle:
        'Remplacez les captures de fenêtre floues et les encodeurs matériels coûteux par des flux texte numériques nets.',
      features: [
        {
          title: 'Sous-titres codés CEA-608 natifs dans OBS Studio',
          description:
            'Envoyez la parole transcrite directement vers OBS Studio par WebSockets intégrés (v28+) afin que le public active ou masque les sous-titres CC sur Twitch, YouTube et Facebook.',
        },
        {
          title: 'Sous-titres ouverts pour sanctuaire et télévision câblée',
          description:
            'Affichez des sous-titres nets simultanément sur les écrans de projection en salle, la télévision câblée locale et les diffusions web.',
        },
        {
          title: 'Isolation audio LAN multi-PC',
          description:
            'Libérez votre PC principal en exécutant Zip Captions sur un portable secondaire alimenté par une sortie Aux vocale isolée de votre console.',
        },
        {
          title: 'Elgato Stream Deck et Bitfocus Companion',
          description:
            'Démarrez, mettez en pause, effacez et vérifiez les derniers mots transcrits directement sur les touches LCD grâce à l’extension gratuite Companion.',
        },
        {
          title: 'Intégration directe des titres GT vMix',
          description:
            'Notre extension Chrome gratuite injecte le texte directement dans vos titres vMix via l’API Web Controller en local ou sur le réseau LAN.',
        },
        {
          title: 'Relais clavardage Twitch avec Zip Connect',
          description:
            'Relayez les sous-titres directement dans le clavardage Twitch avec l’extension gratuite Zip Connect — sans jeton de robot OAuth externe.',
        },
      ],
      workflowTitle: 'Relier Zip Captions à OBS Studio en 3 étapes',
      workflowSubtitle: 'Pensé pour les créateurs autonomes et les équipes de bénévoles en régie.',
      workflowSteps: [
        {
          title: 'Isoler une entrée audio vocale propre',
          description:
            'Sélectionnez votre micro de diffusion ou une sortie auxiliaire dédiée aux voix depuis la console (sans musique, batterie ni son de jeu).',
        },
        {
          title: 'Activer WebSockets dans OBS et appairer',
          description:
            'Dans OBS Studio (Outils → Paramètres du serveur WebSocket), activez le serveur, copiez port/mot de passe dans Zip Captions et choisissez CEA-608 ou source texte.',
        },
        {
          title: 'Diffuser et exporter les fichiers SRT/VTT',
          description:
            'Surveillez l’état depuis votre Stream Deck ou écran de retour, puis téléchargez les fichiers .SRT/.VTT horodatés pour l’archivage vidéo.',
        },
      ],
      video: {
        youtubeId: 'QYz4Brh66YA',
        title: 'Diffuser en direct avec OBS Studio et Zip Captions',
        description:
          'Démonstration complète pour connecter Zip Captions à OBS Studio via WebSockets et afficher des sous-titres en temps réel.',
        uploadDate: '2024-06-01',
      },
      testimonialIds: ['kevin', 'doris', 'chicago'],
      testimonialsHeading: 'Adopté par les équipes AV et streamers',
      testimonialsSubheading:
        'Témoignages concrets de coordonnateurs audiovisuels d’église, de membres de congrégation et de réalisateurs sportifs.',
      relatedTitle: 'Extensions de régie et guides imprimables',
      relatedLinks: [
        {
          title: 'Trousse Diffusion et streaming',
          description: 'Téléchargez l’aide-mémoire réseau régie, l’affiche En Ondes et la liste de contrôle pré-diffusion.',
          url: '/fr/use-cases/broadcast-and-streaming',
        },
        {
          title: 'Trousse Lieux de culte',
          description: 'Affiches d’accueil gratuites, cartes QR pour bancs et listes de contrôle de régie son.',
          url: '/fr/use-cases/places-of-worship',
        },
        {
          title: 'Zip Captions pour vMix',
          description: 'Envoyez vos sous-titres directement vers les titres GT vMix en local ou sur réseau LAN.',
          url: '/fr/zipvmix',
        },
        {
          title: 'Zip Captions Companion (Stream Deck)',
          description: 'Commandez le sous-titrage depuis un contrôleur matériel via Bitfocus Companion.',
          url: '/fr/zipcaptionscompanion',
        },
      ],
      faqs: [
        {
          question: 'Zip Captions envoie-t-il de vrais sous-titres codés CEA-608 vers OBS Studio ?',
          answer:
            'Oui. Via le serveur WebSocket intégré à OBS Studio (28+), Zip Captions transmet le texte en direct pour des sous-titres codés CEA-608 natifs ou une source texte ouverte à l’écran.',
        },
        {
          question: 'Comment éviter que la musique d’une église ne perturbe le sous-titrage du sermon ?',
          answer:
            'Acheminez un bus auxiliaire (Aux/Mix-Minus) isolant uniquement les micros vocaux vers une carte son USB branchée à l’ordinateur, et mettez en pause pendant les chants.',
        },
        {
          question: 'Les bénévoles peuvent-ils réutiliser le même lien OBS et code QR chaque semaine ?',
          answer:
            'Oui. Le code de salle Broadcast est permanent et vos réglages OBS WebSocket restent enregistrés : ouvrez simplement zipcaptions.app et cliquez sur Démarrer.',
        },
        {
          question: 'Quand choisir un forfait Patreon IA optionnel (5–30 $ US/mois) ?',
          answer:
            'Avec un micro rapproché dans Chrome, Edge ou Safari, le forfait Standard (0 $) est gratuit et illimité. Les paliers Azure AI (5/15/30 $ US) sont utiles dans les lieux très réverbérants, avec un vocabulaire spécialisé, ou pour capter depuis Firefox, Brave ou Opera.',
        },
      ],
      ctaTitle: 'Sous-titrez votre prochain direct OBS ou culte gratuitement',
      ctaDescription:
        'Connectez Zip Captions à OBS Studio ou vMix en quelques minutes, sans abonnement ni surcharge GPU.',
    },

    'zip-captions-for-events': {
      slug: 'zip-captions-for-events',
      seoTitle: 'Sous-titrage d’événements Québec / Montréal et surtitrage | Solutions Zip',
      title: 'Sous-titrage d’événements en direct, surtitrage et production hybride',
      description:
        'Commencez gratuitement avec les codes de salle Broadcast pour vos conférences, ou faites appel à notre équipe de Montréal (Québec) pour le sous-titrage multi-salles géré, le surtitrage de théâtre et la production hybride.',
      keywords:
        'sous-titrage événementiel Québec, sous-titrage événementiel Montréal, surtitrage conférence, codes de salle Broadcast, production événementielle hybride Québec',
      heroPrimaryCta: { text: 'Lancer l’application gratuite', url: 'https://zipcaptions.app', external: true },
      heroSecondaryCta: { text: 'Calculateur de devis Entreprise', url: '/fr/enterprise-pricing' },
      heroNote:
        'Basé près de Montréal, Québec, Canada. Services sur place à Montréal, au Québec et au Canada ; soutien à distance partout dans le monde.',
      factsTitle: 'Production et sous-titrage événementiel en un coup d’œil',
      facts: [
        { label: 'Option libre-service', value: '0 $ gratuit à vie pour le sous-titrage sur navigateur, écrans de scène et lecture QR illimitée.' },
        { label: 'Forfait Entreprise géré', value: '1 000 $ CAD Jour 1 (1 salle + soutien dédié), +250 $ CAD/jour supp., +200 $ CAD/salle/jour.' },
        { label: 'Bilinguisme FR / EN', value: 'Équipe bilingue français/anglais, signalétique bilingue et préparation du vocabulaire.' },
        { label: 'Achats institutionnels', value: 'Bons de commande officiels (PO), facturation et devis en CAD ou USD.' },
      ],
      serviceBridge: {
        heading: 'De l’outil navigateur gratuit à la production événementielle gérée',
        subheading:
          'Utilisez l’application gratuite en autonomie, ou confiez vos congrès et spectacles critiques à l’équipe d’ingénieurs qui l’a conçue.',
        cards: [
          {
            title: 'Application gratuite libre-service',
            priceLabel: '0 $ Gratuit à vie',
            description:
              'Idéal pour les ateliers, rencontres communautaires, tables rondes et salles uniques avec votre propre portable et flux audio.',
            points: [
              'Nombre illimité de spectateurs via code QR permanent',
              'Sortie écran de scène et moniteur de confiance',
              'Export immédiat SRT, VTT et TXT après la séance',
              'Passerelles OBS Studio WebSocket et vMix incluses',
            ],
            ctaText: 'Lancer l’application gratuite',
            ctaUrl: 'https://zipcaptions.app',
            external: true,
          },
          {
            title: 'Services événementiels et hybrides gérés',
            priceLabel: 'À partir de 1 000 $ CAD / Jour 1',
            description:
              'Pensé pour les congrès multi-salles, sommets bilingues Québec/Montréal, assemblées municipales et surtitrage de théâtre.',
            points: [
              'Ingénieur technique dédié et tests AV préalables',
              'Vocabulaire personnalisé (sigles, noms, FR/EN)',
              'Codes de salle Broadcast multi-salles (+200 $ CAD/salle/jour)',
              'Surtitrage manuel synchronisé pour pièces et opéras',
            ],
            ctaText: 'Calculer un devis Entreprise',
            ctaUrl: '/fr/enterprise-pricing',
            dark: true,
          },
        ],
      },
      featuresTitle: 'Modes d’affichage adaptés à chaque salle',
      featuresSubtitle:
        'Offrez un accès digne depuis n’importe quel siège sans obstruer la scène ni exploser le budget audiovisuel.',
      features: [
        {
          title: 'Lecture mobile par code de salle Broadcast',
          description:
            'Affichez un code QR fixe à la porte ou sur la diapositive d’ouverture. Les participants suivent en silence sur leur téléphone — sans téléchargement.',
        },
        {
          title: 'Écrans de scène et murs DEL',
          description:
            'Diffusez des sous-titres ouverts à fort contraste sur moniteurs de confiance, téléviseurs latéraux ou projecteurs principaux.',
        },
        {
          title: 'Surtitrage de théâtre scripté',
          description:
            'Pour les pièces, comédies musicales et spectacles scriptés, nous chargeons votre texte et déclenchons chaque réplique manuellement au rythme des comédiens.',
        },
        {
          title: 'Production hybride et streaming multi-salles',
          description:
            'Intégration sans écho (mix-minus) d’orateurs à distance, réseau câblé avec redondance et réalisation OBS/vMix simultanée.',
        },
        {
          title: 'Couverture bilingue Québec / Montréal',
          description:
            'Notre équipe accompagne les événements en français et en anglais dans le Grand Montréal, à Québec et partout au Canada — et à distance dans le monde.',
        },
        {
          title: 'Lecture multilingue sur appareil',
          description:
            'Les délégués internationaux sur Chrome 138+ ou Edge 148+ traduisent localement les sous-titres dans 17 langues sans frais par siège.',
        },
      ],
      workflowTitle: 'Notre accompagnement événementiel',
      workflowSubtitle: 'Une ingénierie claire et prévisible de la soumission jusqu’au mot de la fin.',
      workflowSteps: [
        {
          title: 'Planification de l’horaire et du son',
          description:
            'Transmettez vos dates, nombre de salles et besoins (codes de salle Broadcast, écrans de scène, captation hybride ou surtitrage scripté).',
        },
        {
          title: 'Tests techniques et lexique dédié',
          description:
            'Validation du bus audio voix seul, de la redondance réseau et préparation des noms d’orateurs, acronymes et termes bilingues.',
        },
        {
          title: 'Exécution fluide le jour J',
          description:
            'Les participants scannent et suivent sans effort pendant que notre équipe supervise les sous-titres, diffusions et exports SRT/TXT.',
        },
      ],
      testimonialIds: ['hadley', 'videoeng', 'kevin'],
      testimonialsHeading: 'Approuvé par les forums publics et régisseurs vidéo',
      testimonialsSubheading:
        'Comment des municipalités, églises et ingénieurs AV déploient Zip Captions devant un public en direct.',
      relatedTitle: 'Devis, services de production et affiches gratuites',
      relatedLinks: [
        {
          title: 'Calculateur Entreprise (Bon de commande)',
          description: 'Estimez un tarif multi-jours/multi-salles en CAD ou USD et joignez-le à votre demande.',
          url: '/fr/enterprise-pricing',
        },
        {
          title: 'Devis sur mesure événements et surtitres',
          description: 'Soumettez les détails de votre salle pour un accompagnement dédié ou du surtitrage théâtral.',
          url: '/fr/live-event-quotes',
        },
        {
          title: 'Production hybride et formations PD',
          description: 'Organisation clé en main de conférences, invités distants et ateliers bilingues.',
          url: '/fr/events',
        },
        {
          title: 'Affiches événementielles et listes de contrôle PDF',
          description: 'Téléchargez gratuitement les affiches de porte, chevalets de table et listes techniques.',
          url: '/fr/use-cases/live-events',
        },
      ],
      faqs: [
        {
          question: 'Comment est calculé le tarif Entreprise pour un événement en direct ?',
          answer:
            'Le forfait avec soutien dédié est de 1 000 $ CAD pour le Jour 1 (1 salle principale incluse), 250 $ CAD par journée supplémentaire et 200 $ CAD par jour pour chaque salle simultanée additionnelle. Bons de commande (PO) et factures acceptés en CAD ou USD.',
        },
        {
          question: 'Offrez-vous le sous-titrage événementiel sur place à Montréal et au Québec ?',
          answer:
            'Oui. Solutions Zip est établi près de Montréal (Québec, Canada) et intervient sur place en français et en anglais à Montréal, au Québec et partout au Canada, ainsi qu’à distance dans le monde entier.',
        },
        {
          question: 'Y a-t-il des frais par participant lorsqu’on scanne le code QR ?',
          answer:
            'Jamais. La lecture via code de salle Broadcast est illimitée et sans frais par spectateur, que vous ayez 30 ou 3 000 participants.',
        },
        {
          question: 'Quelle différence entre le sous-titrage en direct et le surtitrage de théâtre ?',
          answer:
            'Le sous-titrage en direct transcrit automatiquement des conférences et périodes de questions non scriptées. Le surtitrage de théâtre charge votre scénario à l’avance et chaque réplique est déclenchée manuellement au rythme des artistes.',
        },
      ],
      ctaTitle: 'Planifiez un sous-titrage accessible pour votre événement',
      ctaDescription:
        'Commencez gratuitement dans le navigateur ou préparez un devis instantané CAD/USD avec notre équipe de Montréal.',
    },

    'live-translation': {
      slug: 'live-translation',
      seoTitle: 'Traduction de sous-titres en direct sur appareil (Chrome 138+ / Edge 148+) | Zip Captions',
      title: 'Traduction gratuite de sous-titres en direct — Locale et privée',
      description:
        'Traduisez vos sous-titres en direct dans 17 langues cibles grâce à l’API Browser Translator intégrée (Chrome 138+ / Edge 148+). Distinction claire entre reconnaissance vocale et traduction locale.',
      keywords:
        'API Browser Translator sous-titres, traduction sous-titres locale, traduction temps réel Chrome 138, Edge 148 Translator API, sous-titres traduits gratuits',
      heroNote:
        'Google Chrome 138+ et Microsoft Edge 148+ sur ordinateur • 17 langues cibles • Téléchargement unique local • 0 $ de frais par minute.',
      factsTitle: 'La traduction locale en un coup d’œil',
      facts: [
        { label: 'Moteur de traduction', value: 'API Browser Translator intégrée exécutée localement sur votre ordinateur — aucun serveur tiers de traduction.' },
        { label: 'Navigateurs compatibles', value: 'Google Chrome 138+ et Microsoft Edge 148+ (ordinateur) avec téléchargement unique du modèle linguistique.' },
        { label: 'Langues cibles', value: 'Traduction des sous-titres en direct vers 17 langues cibles sans frais à la minute.' },
        { label: 'Audio vs texte', value: 'Reconnaissance vocale via API Web Speech (ou Azure AI optionnel) ; traduction 100 % locale une fois le texte affiché.' },
      ],
      privacyStages: {
        heading: 'Confidentialité : Reconnaissance audio vs Traduction locale',
        subheading:
          'Nous distinguons clairement les deux étapes de traitement pour que les écoles, cliniques et responsables TI sachent exactement où circulent les données.',
        stages: [
          {
            label: 'Étape 1 · Audio → Texte',
            badgeText: 'Reconnaissance vocale transitoire',
            title: 'API Web Speech du navigateur (ou Azure AI optionnel)',
            body:
              'La voix est convertie en texte de façon éphémère par l’API Web Speech de votre navigateur (Chrome, Edge, Safari) ou — uniquement si vous choisissez un forfait IA — par Microsoft Azure AI. Solutions Zip n’enregistre ni ne conserve jamais l’audio, et la transcription reste en mémoire vive locale.',
          },
          {
            label: 'Étape 2 · Texte → Texte traduit',
            badgeText: '100 % sur appareil · Sans nuage',
            title: 'API Browser Translator (Chrome 138+ / Edge 148+)',
            body:
              'Une fois le texte affiché, la traduction s’exécute entièrement en local dans Chrome 138+ ou Edge 148+ grâce au modèle linguistique téléchargé sur votre appareil. Aucun texte n’est envoyé vers un service externe de traduction et il n’y a aucun coût infonuagique.',
          },
        ],
      },
      featuresTitle: 'Pourquoi la traduction sur appareil élimine les barrières',
      featuresSubtitle:
        'Les plateformes commerciales réservent souvent la traduction aux forfaits entreprise coûteux. L’exécuter dans le navigateur la rend gratuite et privée.',
      features: [
        {
          title: 'Aucun mur payant ni limite de minutes',
          description:
            'La traduction en temps réel est offerte dès le forfait gratuit à 0 $ de Zip Captions — sans carte de crédit ni frais par langue.',
        },
        {
          title: 'Classes multilingues et rencontres parents-enseignants',
          description:
            'Les élèves allophones et familles nouvellement arrivées lisent les échanges en direct dans la langue de leur choix sur leur propre écran.',
        },
        {
          title: 'Compatible avec les codes de salle Broadcast',
          description:
            'Associez un code de diffusion unique à la traduction locale sur chaque poste pour que chacun lise dans la langue qu’il comprend le mieux.',
        },
        {
          title: 'Faible latence après téléchargement local',
          description:
            'Téléchargez le modèle linguistique une seule fois : les traductions s’affichent instantanément sans aller-retour vers une API externe.',
        },
        {
          title: 'Aucune rétention par un traducteur tiers',
          description:
            'Adapté aux rencontres scolaires sensibles, accueils cliniques et séances municipales où le texte doit rester dans le navigateur local.',
        },
        {
          title: 'Complémentaire aux paires bilingues Azure AI',
          description:
            'Besoin d’une reconnaissance bilingue bidirectionnelle simultanée (en-US + fr-CA ou en-US + es-US) ? Combinez la traduction locale avec nos forfaits Azure AI optionnels.',
        },
      ],
      workflowTitle: 'Activer la traduction en direct en 3 étapes',
      workflowSubtitle: 'Aucune installation logicielle ni autorisation TI complexe sur navigateur de bureau compatible.',
      workflowSteps: [
        {
          title: 'Ouvrir Zip Captions dans Chrome 138+ ou Edge 148+',
          description:
            'Rendez-vous sur zipcaptions.app sur un ordinateur Windows, Mac ou Chromebook équipé de Chrome 138+ ou Edge 148+.',
        },
        {
          title: 'Choisir la langue source et la langue cible',
          description:
            'Sélectionnez la langue parlée reconnue puis choisissez votre langue de traduction cible dans le menu dédié.',
        },
        {
          title: 'Télécharger le modèle local une seule fois',
          description:
            'Validez le téléchargement unique du pack linguistique dans le navigateur. Les sous-titres sont ensuite traduits localement sans frais.',
        },
      ],
      video: {
        youtubeId: 'WVt2UjV5LFk',
        title: 'Démonstration de la traduction en temps réel dans Zip Captions',
        description:
          'Découvrez comment activer la traduction gratuite et locale des sous-titres en direct dans Google Chrome.',
        uploadDate: '2026-10-21',
      },
      media: {
        src: '/images/Translate Feature.gif',
        alt: 'Démonstration animée de la traduction de sous-titres en temps réel dans Zip Captions',
        caption: 'Sous-titres traduits en direct exécutés localement dans le navigateur avec Zip Captions.',
      },
      founderQuotes: [
        {
          quote:
            'La véritable accessibilité consiste à lever à la fois les barrières de communication et les barrières financières. Grâce à l’IA intégrée de Chrome, nous offrons aux enseignants, élèves et organismes une traduction en temps réel illimitée et gratuite, tout en gardant leurs données privées sur leur propre appareil.',
          author: 'Chris Webb',
          role: 'PDG et cofondateur, Solutions Zip',
          avatar: '/images/Chris_Circle.png',
        },
        {
          quote: 'Nous bâtissons l’équité pour notre communauté, pas pour des actionnaires.',
          author: 'James Petersen',
          role: 'Chef de la technologie et cofondateur, Solutions Zip',
          avatar: '/images/James_Circle.png',
        },
      ],
      testimonialIds: ['tracey', 'katie', 'mia'],
      testimonialsHeading: 'Ce que disent les défenseurs de l’accessibilité',
      testimonialsSubheading:
        'Pourquoi supprimer les frais et la barrière de la langue renforce l’autonomie de chacun.',
      relatedTitle: 'Guides et ressources complémentaires',
      relatedLinks: [
        {
          title: 'Zip Captions pour les salles de classe',
          description: 'Découvrez comment les élèves allophones combinent codes de salle et traduction locale.',
          url: '/fr/zip-captions-for-classrooms',
        },
        {
          title: 'Communiqué de presse et trousse média',
          description: 'Téléchargez le communiqué PDF de la traduction en temps réel et la trousse média ZIP.',
          url: '/fr/pressrelease#realtime-translation',
        },
        {
          title: 'Zip Captions vs Google Live Caption',
          description: 'Comparez la traduction locale dans le navigateur aux sous-titres système intégrés.',
          url: '/fr/zip-captions-vs-google-live-caption',
        },
        {
          title: 'Tarifs et paliers IA optionnels',
          description: 'Comparez la traduction gratuite à 0 $ et la transcription bilingue Azure AI optionnelle.',
          url: '/fr/pricing',
        },
      ],
      faqs: [
        {
          question: 'Quels navigateurs prennent en charge la traduction locale en direct ?',
          answer:
            'Zip Captions s’appuie sur l’API Browser Translator, prise en charge sur ordinateur par Google Chrome 138+ et Microsoft Edge 148+. Les autres navigateurs et mobiles continuent d’afficher les sous-titres standards.',
        },
        {
          question: 'La reconnaissance vocale est-elle également 100 % hors ligne / locale ?',
          answer:
            'Distinction essentielle : la reconnaissance vocale (Étape 1, audio vers texte) est traitée de manière transitoire par l’API Web Speech du navigateur ou par Azure AI (option payante choisie par l’utilisateur). La traduction (Étape 2, texte vers texte traduit) s’exécute 100 % localement sur votre appareil via l’API Browser Translator.',
        },
        {
          question: 'La traduction en direct consomme-t-elle mes heures IA Patreon ?',
          answer:
            'Non. La traduction locale est entièrement gratuite (0 $) sur tous les forfaits, y compris le forfait Standard gratuit, et ne consomme aucune heure Azure AI.',
        },
        {
          question: 'Combien de langues cibles sont prises en charge sur appareil ?',
          answer:
            'Zip Captions propose la traduction locale en temps réel vers 17 langues cibles via l’API Browser Translator après un téléchargement unique du modèle linguistique.',
        },
      ],
      ctaTitle: 'Essayez la traduction en direct sur appareil gratuitement',
      ctaDescription:
        'Ouvrez Zip Captions dans Chrome 138+ ou Edge 148+ sur ordinateur, choisissez vos langues et traduisez localement sans frais.',
    },
  },
};
