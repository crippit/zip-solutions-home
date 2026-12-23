import type { ComparisonRow } from '../components/ComparisonTable.astro';

export interface ComplianceFrameworkItem {
  name: string;
  status: string;
  summary: string;
  notes: string;
}

export interface PrivacyComplianceData {
  seoTitle: string;
  title: string;
  description: string;
  keywords: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  disclaimer: string;
  contactsTitle: string;
  privacyOfficer: {
    heading: string;
    name: string;
    role: string;
    email: string;
    address: string;
    lawNote: string;
  };
  ukRep: {
    heading: string;
    name: string;
    role: string;
    email: string;
    address: string;
  };
  hostingBanner: {
    heading: string;
    body: string;
  };
  dataFlowCaption: string;
  dataFlowFeatureLabel: string;
  dataFlowColumns: string[];
  dataFlowRows: ComparisonRow[];
  doesNotDoTitle: string;
  doesNotDoSubtitle: string;
  doesNotDoItems: Array<{ title: string; description: string }>;
  frameworksTitle: string;
  frameworksSubtitle: string;
  frameworks: ComplianceFrameworkItem[];
  subProcessorsCaption: string;
  subProcessorsFeatureLabel: string;
  subProcessorsColumns: string[];
  subProcessorsRows: ComparisonRow[];
  retentionCaption: string;
  retentionFeatureLabel: string;
  retentionColumns: string[];
  retentionRows: ComparisonRow[];
  incidentResponse: {
    heading: string;
    intro: string;
    items: string[];
  };
  lifecycleTitle: string;
  lifecycleSubtitle: string;
  lifecycleItems: Array<{ title: string; body: string }>;
  faqs: Array<{ question: string; answer: string }>;
  ctaTitle: string;
  ctaDescription: string;
}

export const privacyComplianceData: Record<'en' | 'fr', PrivacyComplianceData> = {
  en: {
    seoTitle: 'Zip Captions Privacy, Data Flows & Compliance (Law 25, GDPR, FERPA, FIPPA) | Zip Solutions',
    title: 'Privacy, Data Flows & Compliance Guide',
    description:
      'Transparent technical facts for school IT reviewers, accessibility coordinators, and AI assistants: exact Zip Captions audio and text data flows, named Quebec Law 25 Privacy Officer, US hosting disclosure, sub-processors, and Law 25 / GDPR / FERPA / FIPPA posture.',
    keywords:
      'Zip Captions privacy, Zip Captions FERPA, Zip Captions GDPR, Zip Captions Law 25, Zip Captions FIPPA, Zip Captions DPA, Zip Captions sub-processors',
    lastUpdatedLabel: 'Last reviewed',
    lastUpdatedDate: 'December 20, 2026',
    disclaimer:
      'This page summarizes our verified software architecture and operational practices for institutional Privacy Impact Assessments (PIAs/EFVPs). It is an accurate technical disclosure, not formal legal advice or a third-party certification.',
    contactsTitle: 'Privacy Officer & Regional Representative',
    privacyOfficer: {
      heading: 'Designated Privacy Officer (Quebec Law 25)',
      name: 'Chris Webb',
      role: 'CEO & Co-Founder, Solutions Zip (Zip Solutions)',
      email: 'data-privacy@zipsolutions.org',
      address: '701 Rue De La Colline, Pincourt, Quebec J7W 0H2, Canada',
      lawNote:
        'Primary contact for Quebec Law 25 inquiries, access/deletion/portability requests, confidentiality incident notices, and School DPA / SDPA requests.',
    },
    ukRep: {
      heading: 'UK GDPR Representative',
      name: 'Phillip Webb',
      role: 'UK Representative, Zip Solutions',
      email: 'phil@zipcaptions.app',
      address: '1 Middy Close, Mendlesham, Suffolk IP14 5TN, England',
    },
    hostingBanner: {
      heading: 'Hosting Region & Cross-Border Transfer Disclosure',
      body:
        'Zip Solutions’ backend API, database, and optional Azure Cognitive Services speech region (AZURE_SPEECH_REGION) are currently hosted in the United States. Quebec and Canadian public institutions should record this cross-border transfer in their internal Privacy Impact Assessment (PIA / EFVP) when evaluating signed-in or optional cloud AI features.',
    },
    dataFlowCaption: 'Zip Captions Verified Data Flow Table (11 Codebase Flows)',
    dataFlowFeatureLabel: 'Flow / Feature',
    dataFlowColumns: ['Data Collected or Transmitted', 'Source → Destination', 'Storage & Retention', 'External Processor?'],
    dataFlowRows: [
      {
        feature: '1. Speech-to-Text (Default: Web Speech API)',
        values: [
          'Live microphone audio stream (returned as interim/final text captions).',
          'User browser → Browser vendor’s speech cloud → User browser.',
          'Not stored by Zip Captions. Vendor retention governed by browser vendor terms.',
          'Yes — Browser vendor (Google in Chrome, Apple in Safari, Microsoft in Edge).',
        ],
      },
      {
        feature: '2. Speech-to-Text (Optional: Azure STT)',
        values: [
          'Live microphone audio stream (via short-lived token from GET /azure-stt/get-token); session timing/credits (userId, sessionId, durationMs, creditsUsed).',
          'Audio: Browser → Azure (AZURE_SPEECH_REGION). Token & credit tracking: Browser ↔ Zip Captions API → MongoDB (Expenditure, User.creditBalance).',
          'Audio is not stored by Zip Captions. Credit/session records stored in MongoDB (no automatic TTL configured on Expenditure).',
          'Yes — Microsoft Azure Cognitive Services.',
        ],
      },
      {
        feature: '3. Live Translation (Experimental)',
        values: [
          'Caption text (original language → translated text).',
          'Stays strictly on-device inside the browser’s built-in Translator API (Chrome 138+ / Edge 148+).',
          'Language model managed locally by browser. Translation text is not saved to transcripts.',
          'No (on-device only).',
        ],
      },
      {
        feature: '4. Transcripts (Local Saving & Export)',
        values: [
          'Original caption text + start/end timestamps + title. A 32-byte random key (zip_captions_transcription in localStorage) is sent to POST /v1/user/dbToken to obtain the local DB encryption token.',
          'Browser → Local client DB (LocalDbService). Exported locally by user (.txt/.srt/.vtt).',
          'Stored on-device only until user deletes it or clears browser storage. Transcript text is never uploaded to Zip Captions servers.',
          'No (token derivation hits Zip Captions API only).',
        ],
      },
      {
        feature: '5. Browser Preferences & Consent',
        values: [
          'UI theme, cookie consent choice, profanity filter toggle, session cache (sessionStorage), auth token.',
          'Browser ↔ localStorage / sessionStorage.',
          'On-device only until cleared by user. No third-party ad/analytics cookies.',
          'No.',
        ],
      },
      {
        feature: '6. Optional Account Sign-In (OAuth)',
        values: [
          'Email (primaryEmail), provider ID (googleId, msId, patreonId), createdAt, syncUiSettings, creditBalance, patreonRefreshToken.',
          'Browser → Google / Microsoft / Patreon OAuth → Zip Captions API → MongoDB (User).',
          'Stored in MongoDB until account deletion (DELETE /user/profile/:id).',
          'Yes — Google, Microsoft, or Patreon (only the one the user picks).',
        ],
      },
      {
        feature: '7. Patreon Supporter Webhooks',
        values: [
          'Patreon user id, email, displayName, status, tiers, amountCents, totalContribution, startDate, endDate, creditAdds.',
          'Patreon → Zip Captions API → MongoDB (Supporter, CreditAdd).',
          'Supporter deleted records have a TTL of 365 days (deletedAt). No TTL on CreditAdd.',
          'Yes — Patreon.',
        ],
      },
      {
        feature: '8. Settings Sync (Signed-in Users)',
        values: [
          'Accessibility/UI preferences (theme, lang, uiLanguage, dialect, wakelock, textSize, lineHeight, fontFamily, transcription title pattern, translation layout/language). Device-only pipContent & obsFeed are excluded.',
          'Browser ↔ Zip Captions API → MongoDB (UiSettings).',
          'Stored in MongoDB until deleted with account (DELETE /user/profile/:id).',
          'No.',
        ],
      },
      {
        feature: '9. Live Broadcast & Viewers (P2P + Signaling)',
        values: [
          'Signaling metadata: roomId, hostUserId, hostClientId, allowAnonymous, startTime/endTime, socket clientIds. Caption text (original + optional translation): peer-to-peer WebRTC (PeerJS) between host and viewers.',
          'Signaling: Browser ↔ Zip Captions API / signal server (in-memory cache & MongoDB). Captions: Host browser → Viewer browsers via PeerJS DataConnection.',
          'BroadcastSession & SocketConnection: MongoDB TTL 1 day. Non-static OwnerRoom: expires in 1 day; static rooms kept until removed/account deleted. signal in-memory cache: default 60 min TTL. Captions are not persisted server-side.',
          'No (unless STUN/TURN relays are configured externally).',
        ],
      },
      {
        feature: '10. OBS Studio Integration',
        values: [
          'Live caption text (original or translated, sent as CEA-608 via obs-websocket-js).',
          'Browser → User’s configured OBS WebSocket IP/port (typically local 127.0.0.1).',
          'Not stored by Zip Captions; sent directly to the user’s OBS instance.',
          'No (user-controlled target).',
        ],
      },
      {
        feature: '11. Account Deletion Event Log',
        values: [
          'type: \'account_deleted\', timestamp, optional free-text deletion reason.',
          'Browser → Zip Captions API → MongoDB (AppEvent).',
          'Stored in MongoDB without user ID attached (no TTL).',
          'No.',
        ],
      },
    ],
    doesNotDoTitle: 'What Zip Captions Does Not Do',
    doesNotDoSubtitle: 'Verified directly from the zipcaptions.app and zipsolutions.org codebases.',
    doesNotDoItems: [
      {
        title: 'No Audio Recording or Storage',
        description:
          'Zip Solutions never records, archives, or saves spoken microphone audio on its servers.',
      },
      {
        title: 'No Ad Tech or Behavioral Analytics',
        description:
          'Zero Google Analytics, GTM, Mixpanel, Hotjar, advertising pixels, or ad networks in the app or this website.',
      },
      {
        title: 'No Selling User or Student Data',
        description:
          'We never sell, broker, or monetize personal information, email addresses, or caption content.',
      },
      {
        title: 'No AI Training on Transcripts',
        description:
          'Zip Solutions never collects or uses live transcripts or audio to train machine-learning models.',
      },
    ],
    frameworksTitle: 'Honest Regulatory Alignment Snapshot',
    frameworksSubtitle:
      'Rather than making blanket “100% certified” claims, here is our exact technical alignment and what institutions should evaluate for formal approval.',
    frameworks: [
      {
        name: 'Quebec Law 25 (Loi 25)',
        status: 'Partial — Transparent Disclosure',
        summary:
          'Named Privacy Officer published (Chris Webb, data-privacy@zipsolutions.org), zero ad/analytics trackers, minimal account schema, self-service deletion, and bilingual EN/FR documentation.',
        notes:
          'For formal compliance, Quebec public bodies should complete a Privacy Impact Assessment (EFVP) noting US hosting of our backend/database/optional Azure region and browser-vendor Web Speech processing.',
      },
      {
        name: 'GDPR (EU & UK)',
        status: 'Partial — Strong Technical Foundation',
        summary:
          'No ad or analytics trackers, explicit Accept and Reject cookie consent controls inside zipcaptions.app, self-service account deletion, UK representative listed, and SCCs available on request.',
        notes:
          'Email data-privacy@zipsolutions.org for data access, portability/JSON export, correction, or erasure requests, or to request applicable Standard Contractual Clauses.',
      },
      {
        name: 'FERPA (US Schools)',
        status: 'Conditional — Low Risk Anonymous Use',
        summary:
          'When teachers and students use Zip Captions anonymously with zero student accounts, passwords, or PII, no student education records are created or stored by Zip Solutions.',
        notes:
          'For district-wide or signed-in deployments, schools may request a Student Data Privacy Agreement (DPA / SDPA) and evaluate how browser-vendor Web Speech API or optional Azure AI handles classroom voice audio.',
      },
      {
        name: 'FIPPA (Canadian Public & Education)',
        status: 'Conditional — PIA Review Recommended',
        summary:
          'Clear separation between local-memory transcripts, zero-login classroom reading, US-hosted optional backend services, and third-party browser speech recognition.',
        notes:
          'Canadian school boards and municipalities can use our sub-processor table and US hosting disclosure below directly inside their Privacy Impact Assessment (PIA).',
      },
    ],
    subProcessorsCaption: 'Sub-Processors & Third-Party Services',
    subProcessorsFeatureLabel: 'Service / Provider',
    subProcessorsColumns: ['Role', 'Data Touched', 'Location / Control'],
    subProcessorsRows: [
      {
        feature: 'Browser Speech Recognition Vendors (Google Chrome, Apple Safari, Microsoft Edge)',
        values: [
          'Default free speech-to-text (Web Speech API) triggered when a user starts captioning.',
          'Transient microphone audio converted into text.',
          'Browser vendor cloud infrastructure; outside Zip Solutions’ DPA control (governed by browser vendor terms).',
        ],
      },
      {
        feature: 'Microsoft Azure Cognitive Services',
        values: [
          'Optional paid AI speech-to-text engine (only when user opts into an AI tier).',
          'Transient audio stream sent for recognition.',
          'United States region (AZURE_SPEECH_REGION).',
        ],
      },
      {
        feature: 'Application & Database Hosting (US Cloud / MongoDB / signal / Vercel)',
        values: [
          'Website hosting, Zip Captions API, MongoDB storage, optional minimal account/credit records, and peer-to-peer signaling metadata (no captions stored).',
          'Minimal account fields (when signed in), UiSettings, credit ledgers, and short-lived room/peer signaling IDs.',
          'United States.',
        ],
      },
      {
        feature: 'Google & Microsoft OAuth (Optional)',
        values: [
          'Optional single sign-on authentication for users who choose to create an account.',
          'Account email and OAuth identifier (googleId / msId).',
          'United States / global provider infrastructure.',
        ],
      },
      {
        feature: 'Patreon (Optional Supporter Billing)',
        values: [
          'Optional individual paid AI tier billing and credit sync.',
          'Supporter email, tier status, and OAuth refresh token when linked.',
          'United States (Patreon privacy terms apply).',
        ],
      },
      {
        feature: 'Google Forms & Cloudflare Turnstile (zipsolutions.org forms only)',
        values: [
          'Spam protection and intake for voluntary contact and live event quote inquiries on zipsolutions.org.',
          'Submitted contact name, email, organization, phone (optional), and inquiry message.',
          'United States / Cloudflare global edge. Not used inside Zip Captions.',
        ],
      },
    ],
    retentionCaption: 'Retention Schedule, Legal Basis & Deletion Controls',
    retentionFeatureLabel: 'Data Category',
    retentionColumns: ['Retention Period', 'GDPR Legal Basis', 'Deletion / Export'],
    retentionRows: [
      {
        feature: 'Microphone audio (anonymous Web Speech API or optional Azure AI)',
        values: [
          '0 seconds on Zip Solutions servers (transient streaming only).',
          'Performance of requested service / user-initiated browser microphone permission.',
          'Nothing stored on Zip Solutions servers to delete.',
        ],
      },
      {
        feature: 'Live transcripts & on-device translations (LocalDbService / Browser Translator API)',
        values: [
          'Transcripts saved encrypted on-device in LocalDbService until user deletes them or clears browser storage (exportable as .txt/.srt/.vtt). Translation text is not saved to transcripts.',
          'Local device processing initiated by the user.',
          'Delete saved transcripts or clear browser storage / local exported files.',
        ],
      },
      {
        feature: 'Broadcast signaling metadata (P2P captions via PeerJS)',
        values: [
          'BroadcastSession & SocketConnection: 1-day MongoDB TTL. Non-static OwnerRoom: 1-day TTL (static rooms kept until removed/account deleted). signal in-memory cache: default 60 min TTL. Captions are never persisted server-side.',
          'Performance of the requested broadcast feature (Art. 6(1)(b)).',
          'Expires automatically via TTL, or delete static rooms / account.',
        ],
      },
      {
        feature: 'Optional user account & synced UI settings (User, UiSettings)',
        values: [
          'Retained in MongoDB while the optional account remains active. Device-only pipContent & obsFeed are excluded from sync.',
          'Contract performance (Art. 6(1)(b)) / Consent (Art. 6(1)(a)).',
          'Self-service DELETE /user/profile/:id inside zipcaptions.app, or email data-privacy@zipsolutions.org for JSON export or erasure.',
        ],
      },
      {
        feature: 'Optional Patreon Supporter, CreditAdd & Expenditure ledgers',
        values: [
          'Supporter deleted records: 365-day MongoDB TTL (deletedAt). No automatic TTL on Expenditure or CreditAdd.',
          'Contract performance (Art. 6(1)(b)) / Legal obligation (Art. 6(1)(c)).',
          'Email data-privacy@zipsolutions.org to request a copy, anonymization, or purge.',
        ],
      },
      {
        feature: 'Account deletion event log (AppEvent)',
        values: [
          'Anonymized record (type: \'account_deleted\', timestamp, optional free-text reason) with no userId attached; no automatic TTL.',
          'Legitimate interest / service reliability & deletion audit (Art. 6(1)(f)).',
          'Not linked to a user ID (do not enter personal info in the optional reason box).',
        ],
      },
      {
        feature: 'zipsolutions.org contact & live event quote forms',
        values: [
          'Retained as needed to answer inquiries, prepare quotes/POs, or fulfill service agreements.',
          'Consent (Art. 6(1)(a)) / Pre-contractual steps (Art. 6(1)(b)).',
          'Email data-privacy@zipsolutions.org to request removal.',
        ],
      },
    ],
    incidentResponse: {
      heading: 'Confidentiality Incident & Security Breach Response',
      intro:
        'If a security or confidentiality incident ever involves personal information under Zip Solutions’ control, we follow a documented response procedure:',
      items: [
        'Immediate containment, investigation, and mitigation led by our designated Privacy Officer (Chris Webb, data-privacy@zipsolutions.org).',
        'Quebec Law 25: Maintain an incident confidentiality register and promptly notify the Commission d’accès à l’information (CAI) and affected individuals if the incident presents a risk of serious injury.',
        'GDPR / UK GDPR (Art. 33): Notify institutional data controllers and applicable supervisory authorities without undue delay (targeting within 72 hours of becoming aware of a qualifying breach).',
      ],
    },
    lifecycleTitle: 'Account Deletion, Retention & School DPA Requests',
    lifecycleSubtitle:
      'Clear answers for users, IT administrators, and procurement officers.',
    lifecycleItems: [
      {
        title: 'Self-Service Account Deletion',
        body:
          'Signed-in users can delete their profile directly inside zipcaptions.app (DELETE /user/profile/:id), which immediately removes the User record, synced UI settings, and associated session/room info.',
      },
      {
        title: 'Billing & Supporter Records',
        body:
          'Deleted Patreon Supporter records expire automatically via a 365-day MongoDB TTL (deletedAt). CreditAdd and Expenditure records linked by userId have no automatic TTL and may remain separately for accounting/reconciliation unless purged on request. Email data-privacy@zipsolutions.org to request removal.',
      },
      {
        title: 'Data Access & Portability Exports',
        body:
          'Under GDPR, UK GDPR, and Quebec Law 25, users may request a copy of their stored account data or correction/deletion by emailing data-privacy@zipsolutions.org.',
      },
      {
        title: 'School DPA / SDPA & PIA Requests',
        body:
          'School boards, universities, and municipalities can review and sign our standard bilingual School DPA / SDPA template at /school-dpa (also available as a downloadable Markdown file), or email Chris Webb at data-privacy@zipsolutions.org for district-specific forms, SCCs, or PIA/EFVP answers.',
      },
    ],
    faqs: [
      {
        question: 'Is Zip Captions FERPA compliant for US schools?',
        answer:
          'FERPA applies to schools and their student education records. When used anonymously in the default free mode—with zero student accounts, zero logins, on-device encrypted local transcripts (never uploaded to our servers), and peer-to-peer WebRTC broadcast—Zip Solutions collects no student PII and creates no education records. For district-wide or signed-in deployments, schools should review browser/Azure audio routing and contact data-privacy@zipsolutions.org for a Student Data Privacy Agreement (DPA/SDPA).',
      },
      {
        question: 'Does Zip Captions comply with Quebec Law 25 (Loi 25)?',
        answer:
          'Zip Solutions publishes its designated Law 25 Privacy Officer (Chris Webb, CEO & Co-Founder, data-privacy@zipsolutions.org), avoids ad/analytics trackers, collects no PII in anonymous mode, and supports self-service account deletion. Because our backend, database, and optional Azure speech region are hosted in the United States, Quebec public institutions should document this cross-border transfer in their Privacy Impact Assessment (EFVP).',
      },
      {
        question: 'Is Zip Captions GDPR compliant for EU and UK users?',
        answer:
          'Zip Captions has a strong technical privacy baseline: no ad/analytics scripts, explicit Accept and Reject cookie controls in zipcaptions.app, minimal account data, self-service account deletion, a listed UK Representative (Phillip Webb, phil@zipcaptions.app), and SCCs available on request. Formal GDPR requests for access, portability, or full erasure can be sent to data-privacy@zipsolutions.org.',
      },
      {
        question: 'Does Zip Captions meet Canadian FIPPA requirements for school boards?',
        answer:
          'When used anonymously, no student or citizen personal information is stored by Zip Solutions. However, because default free speech recognition uses the browser vendor’s cloud Web Speech API and our optional backend/Azure region are hosted in the United States, Canadian school boards and public agencies should complete a PIA using the sub-processor disclosures on this page.',
      },
      {
        question: 'Where does audio go during free captioning vs. on-device live translation?',
        answer:
          'During Stage 1 (audio to text), free captioning uses your browser’s built-in Web Speech API (Google/Apple/Microsoft cloud), while optional paid AI tiers stream transiently to Microsoft Azure Cognitive Services (US region). During Stage 2 (text to translated text), live translation on desktop Chrome 138+ and Edge 148+ runs 100% locally on your device via the Browser Translator API—translated text never leaves your computer.',
      },
      {
        question: 'How can I delete my account data or request a School DPA?',
        answer:
          'Signed-in users can delete their profile directly inside zipcaptions.app (removing User, UI settings, and room/session info). For complete erasure including any separate Patreon supporter or expenditure records, a data export copy, or a School DPA/SDPA packet, email data-privacy@zipsolutions.org.',
      },
    ],
    ctaTitle: 'Need a DPA, PIA Answer, or Data Request?',
    ctaDescription:
      'Review our full privacy policy or reach our designated Privacy Officer directly—no runaround, just honest technical answers.',
  },

  fr: {
    seoTitle: 'Confidentialité, flux de données et conformité (Loi 25, RGPD, FERPA, FIPPA) | Solutions Zip',
    title: 'Guide de confidentialité, flux de données et conformité',
    description:
      'Faits techniques transparents pour les équipes TI scolaires, coordonnateurs d’accessibilité et assistants IA : flux audio et texte exacts de Zip Captions, responsable de la protection des renseignements personnels (Loi 25), hébergement aux États-Unis, sous-traitants et posture Loi 25 / RGPD / FERPA / FIPPA.',
    keywords:
      'Zip Captions confidentialité, Zip Captions Loi 25, Zip Captions RGPD, Zip Captions FERPA, Zip Captions FIPPA, sous-traitants Zip Captions, EFVP Zip Captions',
    lastUpdatedLabel: 'Dernière révision',
    lastUpdatedDate: '20 décembre 2026',
    disclaimer:
      'Cette page résume notre architecture logicielle vérifiée et nos pratiques opérationnelles pour appuyer les évaluations des facteurs relatifs à la vie privée (EFVP / PIA). Elle constitue une divulgation technique fidèle et non un avis juridique formel ni une certification tierce.',
    contactsTitle: 'Responsable de la protection des renseignements personnels et représentant',
    privacyOfficer: {
      heading: 'Responsable de la protection des renseignements personnels (Loi 25 — Québec)',
      name: 'Chris Webb',
      role: 'PDG et cofondateur, Solutions Zip (Zip Solutions)',
      email: 'data-privacy@zipsolutions.org',
      address: '701 Rue De La Colline, Pincourt, Québec J7W 0H2, Canada',
      lawNote:
        'Personne-ressource principale pour la Loi 25 au Québec, les demandes d’accès/suppression/portabilité, les incidents de confidentialité et les ententes scolaires (DPA / SDPA).',
    },
    ukRep: {
      heading: 'Représentant RGPD au Royaume-Uni',
      name: 'Phillip Webb',
      role: 'Représentant au Royaume-Uni, Solutions Zip',
      email: 'phil@zipcaptions.app',
      address: '1 Middy Close, Mendlesham, Suffolk IP14 5TN, Angleterre',
    },
    hostingBanner: {
      heading: 'Région d’hébergement et transfert hors Québec / Canada',
      body:
        'L’API principale, la base de données et la région optionnelle Microsoft Azure Cognitive Services (AZURE_SPEECH_REGION) de Solutions Zip sont actuellement hébergées aux États-Unis. Les organismes publics québécois et canadiens doivent consigner ce transfert transfrontalier dans leur évaluation des facteurs relatifs à la vie privée (EFVP / PIA) pour les usages avec compte ou IA infonuagique optionnelle.',
    },
    dataFlowCaption: 'Tableau vérifié des flux de données de Zip Captions (11 flux)',
    dataFlowFeatureLabel: 'Flux / Fonctionnalité',
    dataFlowColumns: ['Données collectées ou transmises', 'Source → Destination', 'Stockage et conservation', 'Sous-traitant externe ?'],
    dataFlowRows: [
      {
        feature: '1. Reconnaissance vocale (défaut : API Web Speech)',
        values: [
          'Flux audio du microphone en direct (retourné sous forme de texte provisoire/final).',
          'Navigateur de l’utilisateur → nuage vocal du fournisseur de navigateur → navigateur.',
          'Non stocké par Zip Captions. Conservation régie par les conditions du fournisseur de navigateur.',
          'Oui — fournisseur du navigateur (Google dans Chrome, Apple dans Safari, Microsoft dans Edge).',
        ],
      },
      {
        feature: '2. Reconnaissance vocale (optionnel : Azure STT)',
        values: [
          'Flux audio micro en direct (jeton éphémère via GET /azure-stt/get-token) ; durée/crédits de session (userId, sessionId, durationMs, creditsUsed).',
          'Audio : navigateur → Azure (AZURE_SPEECH_REGION). Jeton et crédits : navigateur ↔ API Zip Captions → MongoDB (Expenditure, User.creditBalance).',
          'L’audio n’est pas stocké par Zip Captions. Dossiers de crédits/sessions conservés dans MongoDB (aucun TTL automatique sur Expenditure).',
          'Oui — Microsoft Azure Cognitive Services.',
        ],
      },
      {
        feature: '3. Traduction en direct (expérimental)',
        values: [
          'Texte des sous-titres (langue source → texte traduit).',
          'Reste strictement sur l’appareil dans l’API Browser Translator intégrée (Chrome 138+ / Edge 148+).',
          'Modèle linguistique géré localement par le navigateur. Le texte traduit n’est pas enregistré dans les transcriptions.',
          'Non (sur l’appareil uniquement).',
        ],
      },
      {
        feature: '4. Transcriptions (sauvegarde locale et export)',
        values: [
          'Texte original + horodatages début/fin + titre. Une clé aléatoire de 32 octets (zip_captions_transcription dans localStorage) est envoyée à POST /v1/user/dbToken pour obtenir le jeton de chiffrement local.',
          'Navigateur → base locale client (LocalDbService). Export local par l’utilisateur (.txt/.srt/.vtt).',
          'Conservé uniquement sur l’appareil jusqu’à suppression par l’utilisateur ou effacement du navigateur. Le texte n’est jamais téléversé sur nos serveurs.',
          'Non (dérivation du jeton via l’API Zip Captions uniquement).',
        ],
      },
      {
        feature: '5. Préférences du navigateur et consentement',
        values: [
          'Thème d’interface, choix témoins (cookies), filtre de jurons, cache de session (sessionStorage), jeton d’authentification.',
          'Navigateur ↔ localStorage / sessionStorage.',
          'Sur l’appareil uniquement jusqu’à effacement par l’utilisateur. Aucun témoin publicitaire ou analytique tiers.',
          'Non.',
        ],
      },
      {
        feature: '6. Connexion optionnelle par compte (OAuth)',
        values: [
          'Courriel (primaryEmail), ID fournisseur (googleId, msId, patreonId), createdAt, syncUiSettings, creditBalance, patreonRefreshToken.',
          'Navigateur → OAuth Google / Microsoft / Patreon → API Zip Captions → MongoDB (User).',
          'Conservé dans MongoDB jusqu’à suppression du compte (DELETE /user/profile/:id).',
          'Oui — Google, Microsoft ou Patreon (uniquement celui choisi par l’utilisateur).',
        ],
      },
      {
        feature: '7. Webhooks de soutien Patreon',
        values: [
          'ID utilisateur Patreon, email, displayName, status, tiers, amountCents, totalContribution, startDate, endDate, creditAdds.',
          'Patreon → API Zip Captions → MongoDB (Supporter, CreditAdd).',
          'Les dossiers Supporter supprimés ont un TTL de 365 jours (deletedAt). Aucun TTL sur CreditAdd.',
          'Oui — Patreon.',
        ],
      },
      {
        feature: '8. Synchronisation des réglages (utilisateurs connectés)',
        values: [
          'Préférences d’accessibilité/interface (theme, lang, uiLanguage, dialect, wakelock, textSize, lineHeight, fontFamily, modèle de titre transcription, mise en page/langue de traduction). pipContent et obsFeed (locaux) sont exclus.',
          'Navigateur ↔ API Zip Captions → MongoDB (UiSettings).',
          'Conservé dans MongoDB jusqu’à suppression du compte (DELETE /user/profile/:id).',
          'Non.',
        ],
      },
      {
        feature: '9. Diffusion en direct et spectateurs (P2P + signalisation)',
        values: [
          'Métadonnées de signalisation : roomId, hostUserId, hostClientId, allowAnonymous, startTime/endTime, clientIds socket. Texte des sous-titres (original + traduction optionnelle) : pair à pair WebRTC (PeerJS) entre hôte et spectateurs.',
          'Signalisation : navigateur ↔ API Zip Captions / serveur signal (cache mémoire et MongoDB). Sous-titres : navigateur hôte → navigateurs spectateurs via PeerJS DataConnection.',
          'BroadcastSession et SocketConnection : TTL MongoDB 1 jour. OwnerRoom non statique : 1 jour (salles statiques conservées jusqu’à suppression). Cache mémoire signal : TTL 60 min par défaut. Aucun sous-titre stocké côté serveur.',
          'Non (sauf si des relais STUN/TURN externes sont configurés).',
        ],
      },
      {
        feature: '10. Intégration OBS Studio',
        values: [
          'Texte de sous-titres en direct (original ou traduit, envoyé en CEA-608 via obs-websocket-js).',
          'Navigateur → IP/port WebSocket OBS configuré par l’utilisateur (généralement local 127.0.0.1).',
          'Non stocké par Zip Captions ; transmis directement à l’instance OBS de l’utilisateur.',
          'Non (cible contrôlée par l’utilisateur).',
        ],
      },
      {
        feature: '11. Journal d’événement de suppression de compte',
        values: [
          'type: \'account_deleted\', horodatage (timestamp), motif facultatif en texte libre (reason).',
          'Navigateur → API Zip Captions → MongoDB (AppEvent).',
          'Conservé dans MongoDB sans ID utilisateur rattaché (aucun TTL).',
          'Non.',
        ],
      },
    ],
    doesNotDoTitle: 'Ce que Zip Captions ne fait pas',
    doesNotDoSubtitle: 'Vérifié directement dans les dépôts zipcaptions.app et zipsolutions.org.',
    doesNotDoItems: [
      {
        title: 'Aucun enregistrement audio',
        description:
          'Solutions Zip n’enregistre, n’archive et ne sauvegarde jamais l’audio capté par votre microphone.',
      },
      {
        title: 'Aucune publicité ni analytique comportementale',
        description:
          'Aucun script GA, GTM, Mixpanel, Hotjar, pixel publicitaire ou réseau d’annonces dans l’application ni sur ce site.',
      },
      {
        title: 'Aucune vente de données',
        description:
          'Nous ne vendons et ne monétisons jamais les renseignements personnels, courriels ou contenus de sous-titres.',
      },
      {
        title: 'Aucun entraînement d’IA sur vos transcriptions',
        description:
          'Solutions Zip ne collecte et n’utilise jamais l’audio ni les transcriptions pour entraîner des modèles d’IA.',
      },
    ],
    frameworksTitle: 'Portrait honnête de notre alignement réglementaire',
    frameworksSubtitle:
      'Plutôt que d’annoncer une « certification 100 % », voici notre alignement technique réel et les points à vérifier par votre institution.',
    frameworks: [
      {
        name: 'Loi 25 (Québec)',
        status: 'Partiel — divulgation transparente',
        summary:
          'Responsable nommé et publié (Chris Webb, data-privacy@zipsolutions.org), aucun traceur publicitaire ou analytique, schéma de compte minimal, suppression libre-service et documentation bilingue FR/EN.',
        notes:
          'Pour une conformité formelle, les organismes publics québécois doivent réaliser une EFVP tenant compte de l’hébergement aux États-Unis (serveurs/BD/région Azure optionnelle) et de l’API Web Speech des navigateurs.',
      },
      {
        name: 'RGPD / GDPR (UE et Royaume-Uni)',
        status: 'Partiel — base technique solide',
        summary:
          'Aucun traceur publicitaire ou analytique, bandeau témoins avec boutons Accepter et Refuser explicites dans zipcaptions.app, suppression de compte libre-service, représentant au Royaume-Uni désigné et clauses contractuelles types (SCC) disponibles sur demande.',
        notes:
          'Écrivez à data-privacy@zipsolutions.org pour toute demande d’accès, d’export/portabilité, de rectification ou d’effacement complet.',
      },
      {
        name: 'FERPA (Écoles américaines)',
        status: 'Conditionnel — risque très faible en mode anonyme',
        summary:
          'Utilisé de manière anonyme (sans compte élève, mot de passe ni renseignements personnels), Zip Captions ne crée et ne conserve aucun dossier éducatif au sens de la FERPA.',
        notes:
          'Pour un déploiement à l’échelle d’un district ou avec comptes connectés, une entente DPA / SDPA peut être demandée et le parcours audio navigateur/Azure doit être validé.',
      },
      {
        name: 'FIPPA (Secteur public et éducation au Canada)',
        status: 'Conditionnel — évaluation PIA recommandée',
        summary:
          'Séparation claire entre les transcriptions en mémoire locale, la lecture en classe sans connexion, les services infonuagiques optionnels aux États-Unis et la reconnaissance vocale des navigateurs.',
        notes:
          'Les conseils scolaires et municipalités canadiens peuvent utiliser directement le tableau des sous-traitants et la divulgation d’hébergement ci-dessous dans leur PIA.',
      },
    ],
    subProcessorsCaption: 'Sous-traitants et services tiers',
    subProcessorsFeatureLabel: 'Service / Fournisseur',
    subProcessorsColumns: ['Rôle', 'Données touchées', 'Emplacement / Contrôle'],
    subProcessorsRows: [
      {
        feature: 'Fournisseurs de reconnaissance vocale des navigateurs (Google Chrome, Apple Safari, Microsoft Edge)',
        values: [
          'Reconnaissance vocale gratuite par défaut (API Web Speech) activée lors du sous-titrage.',
          'Audio du microphone transmis de façon éphémère pour transcription.',
          'Infrastructure infonuagique du fournisseur de navigateur ; hors du contrôle DPA de Solutions Zip.',
        ],
      },
      {
        feature: 'Microsoft Azure Cognitive Services',
        values: [
          'Moteur IA payant optionnel (uniquement si l’utilisateur active un forfait IA).',
          'Flux audio transitoire envoyé pour reconnaissance.',
          'Région États-Unis (AZURE_SPEECH_REGION).',
        ],
      },
      {
        feature: 'Hébergement applicatif et base de données (nuage É.-U. / MongoDB / signal / Vercel)',
        values: [
          'Hébergement du site, API Zip Captions, base MongoDB, comptes/crédits minimaux optionnels et métadonnées de signalisation P2P (aucun sous-titre stocké).',
          'Champs de compte minimaux (si connecté), UiSettings, journaux de crédits et IDs de signalisation éphémères.',
          'États-Unis.',
        ],
      },
      {
        feature: 'Google et Microsoft OAuth (optionnel)',
        values: [
          'Authentification unique optionnelle pour les utilisateurs créant un compte.',
          'Courriel du compte et identifiant OAuth (googleId / msId).',
          'États-Unis / infrastructure mondiale du fournisseur.',
        ],
      },
      {
        feature: 'Patreon (facturation optionnelle)',
        values: [
          'Gestion optionnelle des paliers IA individuels et synchronisation des crédits.',
          'Courriel de soutien, niveau d’abonnement et jeton OAuth lorsque relié.',
          'États-Unis (politique de confidentialité Patreon applicable).',
        ],
      },
      {
        feature: 'Google Forms et Cloudflare Turnstile (formulaires zipsolutions.org uniquement)',
        values: [
          'Protection antipourriel et réception volontaire des demandes de contact ou de devis sur zipsolutions.org.',
          'Nom, courriel, organisation, téléphone (optionnel) et message soumis.',
          'États-Unis / réseau mondial Cloudflare. Non utilisé dans Zip Captions.',
        ],
      },
    ],
    retentionCaption: 'Calendrier de conservation, base légale et suppression',
    retentionFeatureLabel: 'Catégorie de données',
    retentionColumns: ['Durée de conservation', 'Base légale (RGPD)', 'Suppression / export'],
    retentionRows: [
      {
        feature: 'Audio du microphone (API Web Speech anonyme ou Azure AI optionnel)',
        values: [
          '0 seconde sur les serveurs de Solutions Zip (diffusion transitoire uniquement).',
          'Exécution du service demandé / autorisation micro accordée dans le navigateur.',
          'Aucune donnée conservée sur nos serveurs à supprimer.',
        ],
      },
      {
        feature: 'Transcriptions locales et traductions (LocalDbService / API Browser Translator)',
        values: [
          'Transcriptions chiffrées sur l’appareil dans LocalDbService jusqu’à suppression par l’utilisateur ou effacement du navigateur (exportables en .txt/.srt/.vtt). Traduction non enregistrée dans les transcriptions.',
          'Traitement local sur l’appareil déclenché par l’utilisateur.',
          'Supprimez les transcriptions sauvegardées ou effacez le stockage du navigateur / les fichiers locaux.',
        ],
      },
      {
        feature: 'Métadonnées de signalisation Broadcast (sous-titres P2P via PeerJS)',
        values: [
          'BroadcastSession et SocketConnection : TTL MongoDB 1 jour. OwnerRoom non statique : 1 jour (salles statiques conservées jusqu’à suppression). Cache mémoire signal : TTL 60 min par défaut. Aucun sous-titre stocké côté serveur.',
          'Exécution de la fonction de diffusion demandée (Art. 6(1)(b)).',
          'Expire automatiquement selon le TTL ou via suppression de la salle/du compte.',
        ],
      },
      {
        feature: 'Compte utilisateur optionnel et réglages synchronisés (User, UiSettings)',
        values: [
          'Conservés dans MongoDB tant que le compte optionnel demeure actif. Les champs locaux pipContent et obsFeed sont exclus.',
          'Exécution du contrat (Art. 6(1)(b)) / Consentement (Art. 6(1)(a)).',
          'Suppression libre-service DELETE /user/profile/:id dans zipcaptions.app, ou courriel à data-privacy@zipsolutions.org pour export JSON ou effacement.',
        ],
      },
      {
        feature: 'Dossiers optionnels Patreon, CreditAdd et historique Expenditure',
        values: [
          'Dossiers Supporter supprimés : TTL MongoDB 365 jours (deletedAt). Aucun TTL automatique sur Expenditure ni CreditAdd.',
          'Exécution du contrat (Art. 6(1)(b)) / Obligation légale (Art. 6(1)(c)).',
          'Écrivez à data-privacy@zipsolutions.org pour demander une copie, une anonymisation ou la suppression.',
        ],
      },
      {
        feature: 'Journal d’événement de suppression de compte (AppEvent)',
        values: [
          'Enregistrement anonymisé (type: \'account_deleted\', horodatage, motif facultatif en texte libre) sans userId ; aucun TTL automatique.',
          'Intérêt légitime / fiabilité et audit des suppressions (Art. 6(1)(f)).',
          'Non relié à un identifiant utilisateur (n’inscrivez aucune donnée personnelle dans le motif facultatif).',
        ],
      },
      {
        feature: 'Formulaires de contact et de devis sur zipsolutions.org',
        values: [
          'Conservés le temps nécessaire pour répondre aux demandes, émettre des devis/bons de commande ou exécuter un contrat.',
          'Consentement (Art. 6(1)(a)) / Mesures précontractuelles (Art. 6(1)(b)).',
          'Écrivez à data-privacy@zipsolutions.org pour demander le retrait.',
        ],
      },
    ],
    incidentResponse: {
      heading: 'Réponse aux incidents de confidentialité et violations de sécurité',
      intro:
        'Si un incident de sécurité ou de confidentialité impliquait des renseignements personnels sous le contrôle de Solutions Zip, nous appliquons une procédure documentée :',
      items: [
        'Confinement, enquête et atténuation immédiats sous la direction de notre responsable désigné de la protection des renseignements personnels (Chris Webb, data-privacy@zipsolutions.org).',
        'Loi 25 (Québec) : tenue d’un registre des incidents de confidentialité et notification diligente à la Commission d’accès à l’information (CAI) et aux personnes concernées en cas de risque de préjudice sérieux.',
        'RGPD / UK GDPR (Art. 33) : notification aux responsables de traitement institutionnels et aux autorités compétentes sans délai excessif (objectif de 72 heures suivant la constatation d’une violation admissible).',
      ],
    },
    lifecycleTitle: 'Suppression de compte, conservation et demandes DPA',
    lifecycleSubtitle:
      'Réponses claires pour les utilisateurs, équipes TI et services d’approvisionnement.',
    lifecycleItems: [
      {
        title: 'Suppression libre-service du compte',
        body:
          'Les utilisateurs connectés peuvent supprimer leur profil directement dans zipcaptions.app (DELETE /user/profile/:id), retirant immédiatement l’enregistrement utilisateur, les réglages d’interface synchronisés et les informations de session/salle.',
      },
      {
        title: 'Dossiers de facturation et de soutien Patreon',
        body:
          'Les dossiers Supporter supprimés expirent automatiquement après un TTL MongoDB de 365 jours (deletedAt). Les enregistrements CreditAdd et Expenditure liés par userId n’ont aucun TTL automatique et peuvent être conservés à des fins comptables, sauf demande expresse de suppression à data-privacy@zipsolutions.org.',
      },
      {
        title: 'Accès et portabilité des données',
        body:
          'En vertu du RGPD, du UK GDPR et de la Loi 25, vous pouvez demander une copie de vos données de compte, une rectification ou une suppression en écrivant à data-privacy@zipsolutions.org.',
      },
      {
        title: 'Demandes d’entente DPA / SDPA et EFVP',
        body:
          'Les centres de services scolaires, universités et municipalités peuvent consulter et signer notre modèle bilingue standard d’entente DPA / SDPA scolaire à /fr/school-dpa (aussi téléchargeable en format Markdown), ou écrire à Chris Webb à data-privacy@zipsolutions.org pour des clauses spécifiques ou des infos d’EFVP/PIA.',
      },
    ],
    faqs: [
      {
        question: 'Zip Captions est-il conforme à la FERPA pour les écoles américaines ?',
        answer:
          'La FERPA s’applique aux établissements scolaires et à leurs dossiers étudiants. Utilisé de manière anonyme en mode gratuit — sans compte élève, sans connexion, avec transcriptions locales chiffrées sur l’appareil (jamais téléversées) et diffusion pair à pair WebRTC — Solutions Zip ne collecte aucun renseignement personnel élève et ne crée aucun dossier éducatif. Pour un déploiement avec comptes ou à l’échelle d’un district, demandez une entente DPA/SDPA à data-privacy@zipsolutions.org.',
      },
      {
        question: 'Zip Captions respecte-t-il la Loi 25 au Québec ?',
        answer:
          'Solutions Zip publie son responsable désigné de la Loi 25 (Chris Webb, PDG et cofondateur, data-privacy@zipsolutions.org), n’utilise aucun traceur publicitaire/analytique, ne collecte aucune donnée personnelle en mode anonyme et offre la suppression de compte libre-service. Notre API, base de données et région Azure optionnelle étant hébergées aux États-Unis, les organismes québécois doivent consigner ce transfert dans leur EFVP.',
      },
      {
        question: 'Zip Captions est-il conforme au RGPD (UE et Royaume-Uni) ?',
        answer:
          'Zip Captions repose sur une base technique solide : aucun traceur publicitaire/analytique, boutons explicites Accepter et Refuser pour les témoins dans zipcaptions.app, données de compte minimales, suppression libre-service, représentant désigné au Royaume-Uni (Phillip Webb, phil@zipcaptions.app) et SCC disponibles sur demande. Écrivez à data-privacy@zipsolutions.org pour toute demande d’accès, de portabilité ou d’effacement complet.',
      },
      {
        question: 'Zip Captions répond-il aux exigences canadiennes FIPPA ?',
        answer:
          'En mode anonyme, aucun renseignement personnel d’élève ou de citoyen n’est conservé par Solutions Zip. Toutefois, comme la reconnaissance gratuite utilise le nuage du fournisseur de navigateur et que notre API/région Azure optionnelle sont hébergées aux États-Unis, les conseils scolaires et organismes publics doivent compléter une PIA à l’aide de la liste des sous-traitants ci-dessus.',
      },
      {
        question: 'Où va l’audio en sous-titrage gratuit vs en traduction locale ?',
        answer:
          'À l’étape 1 (audio vers texte), le mode gratuit utilise l’API Web Speech du navigateur (nuage Google/Apple/Microsoft), tandis que les forfaits IA optionnels passent de manière éphémère par Microsoft Azure Cognitive Services (région États-Unis). À l’étape 2 (texte vers texte traduit), la traduction sur Chrome 138+ et Edge 148+ (ordinateur) s’exécute à 100 % localement via l’API Browser Translator.',
      },
      {
        question: 'Comment supprimer mes données de compte ou demander une entente DPA ?',
        answer:
          'Les utilisateurs connectés peuvent supprimer leur profil dans zipcaptions.app (retrait du profil, des réglages et des infos de session/salle). Pour l’effacement complet incluant tout dossier Patreon ou d’historique de crédits séparé, une copie des données ou une entente DPA/SDPA, écrivez à data-privacy@zipsolutions.org.',
      },
    ],
    ctaTitle: 'Besoin d’une entente DPA, d’infos EFVP ou d’un export ?',
    ctaDescription:
      'Consultez notre politique complète ou contactez directement notre responsable de la protection des renseignements personnels.',
  },
};
