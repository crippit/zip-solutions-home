import type { ComparisonRow } from '../components/ComparisonTable.astro';

export interface DpaClause {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SchoolDpaData {
  seoTitle: string;
  title: string;
  description: string;
  keywords: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  downloadHref: string;
  downloadLabel: string;
  printLabel: string;
  emailSubject: string;
  emailLabel: string;
  templateNotice: string;
  partiesTitle: string;
  providerCard: {
    heading: string;
    rows: Array<{ label: string; value: string }>;
  };
  institutionCard: {
    heading: string;
    fields: string[];
  };
  deploymentTitle: string;
  deploymentSubtitle: string;
  deploymentOptions: Array<{
    code: string;
    title: string;
    badge: string;
    description: string;
    highlights: string[];
  }>;
  clausesTitle: string;
  clauses: DpaClause[];
  annex1Caption: string;
  annex1FeatureLabel: string;
  annex1Columns: string[];
  annex1Rows: ComparisonRow[];
  annex2Title: string;
  annex2Subtitle: string;
  annex2Items: Array<{ title: string; detail: string }>;
  annex3Caption: string;
  annex3FeatureLabel: string;
  annex3Columns: string[];
  annex3Rows: ComparisonRow[];
  signatureTitle: string;
  signatureSubtitle: string;
  frameworksLabel: string;
  frameworksCheckboxes: string[];
  institutionSigHeading: string;
  institutionSigFields: string[];
  providerSigHeading: string;
  providerSigRows: Array<{ label: string; value: string }>;
  returnInstruction: string;
}

export const schoolDpaData: Record<'en' | 'fr', SchoolDpaData> = {
  en: {
    seoTitle: 'School DPA / SDPA Template (Law 25, FIPPA, FERPA, GDPR) | Zip Solutions',
    title: 'School Data Processing Agreement (DPA / SDPA) Template',
    description:
      'A ready-to-review, printable, and downloadable Student Data Privacy Agreement and Data Processing Agreement template for school boards, universities, and public institutions evaluating Zip Captions.',
    keywords:
      'Zip Captions DPA, Zip Captions SDPA, school data privacy agreement, Law 25 school DPA, FERPA school official agreement, FIPPA PIA DPA, GDPR Art 28 template',
    lastUpdatedLabel: 'Template version',
    lastUpdatedDate: 'December 20, 2026',
    downloadHref: '/files/Zip-Solutions-School-DPA-Template-EN.md',
    downloadLabel: 'Download Markdown (.md)',
    printLabel: 'Print / Save as PDF',
    emailSubject: 'School DPA / SDPA Countersignature Request',
    emailLabel: 'Email to Execute',
    templateNotice:
      'Standard institutional review template provided to speed up IT, legal, and Privacy Impact Assessment (PIA/EFVP) approvals. It is not formal legal advice. Zip Solutions can countersign this template or review district-standard forms (including US SDPC NDPA Exhibit E) via data-privacy@zipsolutions.org.',
    partiesTitle: 'Parties & Key Disclosures',
    providerCard: {
      heading: 'Service Provider / Data Processor',
      rows: [
        { label: 'Legal Entity', value: 'Solutions Zip (doing business as Zip Solutions)' },
        { label: 'Address', value: '701 Rue De La Colline, Pincourt, Quebec J7W 0H2, Canada' },
        { label: 'Privacy Officer (Law 25)', value: 'Chris Webb — CEO & Co-Founder (data-privacy@zipsolutions.org)' },
        { label: 'UK GDPR Representative', value: 'Phillip Webb — UK Representative (phil@zipcaptions.app), 1 Middy Close, Mendlesham, Suffolk IP14 5TN, England' },
        { label: 'Primary Hosting Region', value: 'United States (API, database, optional AZURE_SPEECH_REGION)' },
      ],
    },
    institutionCard: {
      heading: 'Institution / Data Controller (Complete Before Signing)',
      fields: [
        'Legal Name of School Board / District / University / Public Body',
        'Mailing Address & Jurisdiction',
        'Primary Privacy / IT Contact Name & Email',
        'Effective Date',
      ],
    },
    deploymentTitle: 'Select Deployment Option',
    deploymentSubtitle:
      'Zip Captions supports anonymous zero-account use by default. Check the option matching how your institution deploys the app.',
    deploymentOptions: [
      {
        code: 'Option A',
        title: 'Anonymous Classroom Deployment',
        badge: 'Recommended Default — Zero Student Accounts',
        description:
          'Teachers and students open zipcaptions.app with no login, no student accounts, no passwords, and no student email addresses.',
        highlights: [
          'Saved transcripts are encrypted locally on-device (LocalDbService) and never uploaded to Zip Solutions servers.',
          'On-device live translation (desktop Chrome 138+ / Edge 148+) runs locally via Browser Translator API and is not saved to transcripts.',
          'Broadcast captions stream peer-to-peer via WebRTC (PeerJS); zero Zip Solutions student education records created or retained.',
        ],
      },
      {
        code: 'Option B',
        title: 'Signed-In Educator / Institutional Accounts & Optional Azure AI',
        badge: 'Optional Account / Paid AI Tier',
        description:
          'Authorized educators or staff create optional accounts and/or enable Microsoft Azure Cognitive Services speech-to-text (US region).',
        highlights: [
          'Minimal account schema only: id, primaryEmail, createdAt, optional OAuth IDs, syncUiSettings, creditBalance.',
          'Audio streams transiently to Azure AI only when enabled; never recorded or archived by Zip Solutions.',
          'Self-service profile deletion via DELETE /user/profile/:id or written erasure request.',
        ],
      },
    ],
    clausesTitle: 'Standard Agreement Clauses',
    clauses: [
      {
        number: '1',
        title: 'Scope, Purpose & Deployment Options',
        paragraphs: [
          'This Agreement governs the processing of personal information, if any, solely to provide live captioning, encrypted on-device transcript storage and local export, optional peer-to-peer WebRTC (PeerJS) Broadcast Room Code streaming, and optional on-device translation through Zip Captions (https://zipcaptions.app) and documented companion tools.',
          'Zip Solutions processes data strictly according to the Deployment Option selected above by the Institution.',
        ],
      },
      {
        number: '2',
        title: 'Roles of the Parties & Documented Instructions',
        paragraphs: [
          'With respect to any personal information processed under this Agreement, the Institution acts as the Controller / Public Body / Local Educational Agency (LEA) and Zip Solutions acts as the Processor / Service Provider / School Official.',
          'Zip Solutions processes personal information solely on the Institution’s documented instructions (including configuration choices made by authorized staff), except where required otherwise by applicable law.',
        ],
      },
      {
        number: '3',
        title: 'Core Privacy Prohibitions',
        paragraphs: ['Zip Solutions commits that it does not:'],
        bullets: [
          'Record, archive, or store spoken microphone audio on Zip Solutions servers.',
          'Embed third-party advertising networks, behavioral tracking pixels, Google Analytics, GTM, Mixpanel, or Hotjar inside Zip Captions or zipsolutions.org.',
          'Sell, rent, broker, or monetize student, educator, or institutional personal information or caption transcripts.',
          'Collect or use audio streams or live transcripts to train generalized artificial intelligence or machine-learning models.',
        ],
      },
      {
        number: '4',
        title: 'Quebec Law 25 Mandatory Outsourcing Clauses (Loi 25, Art. 18.3)',
        paragraphs: [
          'For Institutions subject to Quebec privacy legislation as amended by Law 25:',
        ],
        bullets: [
          'Safeguards & Confidentiality: Zip Solutions maintains administrative, technical, and physical safeguards appropriate to the sensitivity of the minimal data processed, restricts access to authorized personnel bound by confidentiality, and uses personal information solely to deliver the Services.',
          'Confidentiality Incidents: Zip Solutions promptly notifies the Institution’s designated contact upon discovering a confidentiality incident involving personal information under its control, assists with risk-of-serious-injury assessment, and maintains an incident register.',
          'Cross-Border Transfer Disclosure (EFVP / PIA): Zip Solutions explicitly discloses that its backend API, database, and optional Azure Cognitive Services speech region (AZURE_SPEECH_REGION) are hosted in the United States. The Institution should document this transfer in its EFVP / PIA.',
          'End-of-Contract Destruction: Upon written request or termination, Zip Solutions destroys or returns any optional account records under its control per Clause 9.',
        ],
      },
      {
        number: '5',
        title: 'Canadian Public & Education Clauses (FIPPA / MFIPPA)',
        paragraphs: [
          'For Canadian school boards, colleges, universities, and public agencies subject to FIPPA, MFIPPA, or comparable provincial statutes, Zip Solutions collects, creates, and retains no student personal information under Option A (anonymous mode).',
          'Because the backend API, database, and optional Azure AI speech engine are hosted in the United States—and default browser Web Speech API recognition sends transient audio to the browser vendor’s cloud outside Zip Solutions’ DPA control—the Institution may rely on Annex I and Annex III when completing its internal Privacy Impact Assessment (PIA).',
        ],
      },
      {
        number: '6',
        title: 'United States Education Clauses (FERPA, COPPA & SOPIPA Alignment)',
        paragraphs: [
          'For US K-12 schools, districts, and higher-education institutions subject to FERPA (20 U.S.C. § 1232g; 34 CFR Part 99):',
        ],
        bullets: [
          'School Official Designation: To the extent Zip Solutions receives Education Records under Option B, it acts as a “school official” with a “legitimate educational interest” under 34 CFR § 99.31(a)(1)(i)(B), remains under the direct control of the Institution regarding use and maintenance of such records, and will not redisclose them except as permitted by FERPA or authorized by the Institution.',
          'Zero Student Accounts Required: Under Option A, students do not create accounts, supply email addresses, or submit personal profiles to Zip Solutions.',
          'No Targeted Advertising or Profiling: Consistent with COPPA and SOPIPA principles, Zip Solutions excludes behavioral advertising, ad-tech trackers, and commercial profiling from student-facing workflows.',
        ],
      },
      {
        number: '7',
        title: 'EU & UK GDPR Clauses (Art. 28, Art. 32, Art. 33)',
        paragraphs: [
          'For Institutions subject to the EU GDPR or UK GDPR:',
        ],
        bullets: [
          'Processor Obligations (Art. 28): Processes personal data only on documented instructions, ensures personnel confidentiality, implements appropriate technical and organizational measures (Art. 32; see Annex II), and assists with data subject rights requests.',
          'Breach Notification (Art. 33): Notifies the Institution without undue delay (targeting within 72 hours) after becoming aware of a qualifying personal data breach.',
          'Sub-Processors & Notice: Authorized sub-processors are listed in Annex III. Advance notice is provided before adding new sub-processors handling optional account or AI speech data so the Institution can raise reasonable objections.',
          'International Transfers & UK Rep: Standard Contractual Clauses (EU SCCs / UK IDTA) are incorporated upon written request to data-privacy@zipsolutions.org. UK Representative: Phillip Webb (phil@zipcaptions.app).',
        ],
      },
      {
        number: '8',
        title: 'Confidentiality Incident & Security Breach Response',
        paragraphs: [
          'Upon becoming aware of a confirmed security or confidentiality incident affecting personal information under Zip Solutions’ control, Zip Solutions immediately contains and investigates the incident under the supervision of Chris Webb (Designated Privacy Officer, data-privacy@zipsolutions.org).',
          'Zip Solutions notifies the Institution without undue delay (targeting within 72 hours for GDPR controllers and promptly as required under Law 25, FIPPA, and FERPA) and shares known scope, affected categories, remediation steps, and recommended actions to support regulatory filings.',
        ],
      },
      {
        number: '9',
        title: 'Data Return, Deletion & Portability on Termination',
        paragraphs: [
          'Signed-in users can self-delete their profile inside zipcaptions.app (DELETE /user/profile/:id), immediately removing the User record, synced UI settings, and room/session info.',
          'Upon termination or written request to data-privacy@zipsolutions.org, Zip Solutions provides an export copy of optional account data for authorized users (subject to identity verification), deletes or anonymizes remaining account records (noting deleted Supporter records expire automatically via a 365-day MongoDB TTL while Expenditure and CreditAdd ledgers have no automatic TTL and are purged/anonymized except where required for accounting/tax compliance), and confirms completion in writing upon request.',
        ],
      },
      {
        number: '10',
        title: 'Term, Order of Precedence & Counterparts',
        paragraphs: [
          'This Agreement takes effect on the Effective Date once signed by both Parties and remains in force while the Institution uses Zip Captions under this Agreement (unless terminated by either Party on 30 days’ written notice).',
          'In the event of conflict between this Agreement and Zip Solutions’ general Terms of Service regarding personal data protection, this Agreement prevails for the Institution’s deployment. Electronic signatures and counterparts are valid and binding.',
        ],
      },
    ],
    annex1Caption: 'Annex I — Details of Processing & Retention Schedule',
    annex1FeatureLabel: 'Data Category',
    annex1Columns: ['Retention Period', 'GDPR Legal Basis', 'Deletion / Export'],
    annex1Rows: [
      {
        feature: 'Microphone audio (Web Speech API or optional Azure AI)',
        values: [
          '0 seconds on Zip Solutions servers (transient streaming only).',
          'Performance of requested service / user-initiated browser microphone permission.',
          'Nothing stored on Zip Solutions servers to delete.',
        ],
      },
      {
        feature: 'Live transcripts & on-device translations (LocalDbService / Browser Translator API)',
        values: [
          'Encrypted on-device in LocalDbService until user deletes them or clears browser storage (exportable as .txt/.srt/.vtt). Translation text is not saved to transcripts.',
          'Local device processing initiated by user.',
          'Delete saved transcripts or clear browser storage / local exported files.',
        ],
      },
      {
        feature: 'Broadcast signaling metadata (P2P captions via PeerJS)',
        values: [
          'BroadcastSession & SocketConnection: 1-day MongoDB TTL. Non-static OwnerRoom: 1-day TTL (static rooms kept until removed/account deleted). signal cache: 60 min default TTL. Zero captions stored server-side.',
          'Performance of requested broadcast feature (Art. 6(1)(b)).',
          'Expires automatically via TTL, or delete static room / account.',
        ],
      },
      {
        feature: 'Optional user account & synced UI settings (User, UiSettings)',
        values: [
          'Retained in MongoDB while the optional account remains active. Device-only pipContent & obsFeed are excluded from sync.',
          'Contract performance (Art. 6(1)(b)) / Consent (Art. 6(1)(a)).',
          'Self-service DELETE /user/profile/:id or email data-privacy@zipsolutions.org.',
        ],
      },
      {
        feature: 'Optional Patreon Supporter, CreditAdd & Expenditure ledgers',
        values: [
          'Supporter deleted records: 365-day MongoDB TTL (deletedAt). No automatic TTL on Expenditure or CreditAdd.',
          'Contract performance (Art. 6(1)(b)) / Legal obligation (Art. 6(1)(c)).',
          'Email data-privacy@zipsolutions.org to request copy, anonymization, or purge.',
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
          'Retained as needed to answer inquiries, issue quotes/POs, or fulfill agreements.',
          'Consent (Art. 6(1)(a)) / Pre-contractual steps (Art. 6(1)(b)).',
          'Email data-privacy@zipsolutions.org to request removal.',
        ],
      },
    ],
    annex2Title: 'Annex II — Technical & Organizational Security Measures (TOMs)',
    annex2Subtitle: 'Verified security controls across zipcaptions.app and zipsolutions.org.',
    annex2Items: [
      {
        title: 'Encryption in Transit',
        detail: 'All web traffic, OAuth sign-in flows, API calls, and WebSocket broadcast relays use HTTPS/TLS encryption.',
      },
      {
        title: 'Local-First Encrypted Transcript Model',
        detail: 'Saved transcripts reside encrypted on-device in LocalDbService (32-byte key in localStorage via POST /v1/user/dbToken) and are never uploaded to Zip Solutions servers. Browser Translator API translations are not saved to transcripts.',
      },
      {
        title: 'Peer-to-Peer Broadcast & Direct OBS Target',
        detail: 'Live Broadcast captions travel host-to-viewer over WebRTC (PeerJS DataConnection); the signal server stores zero captions (60 min in-memory TTL). OBS captions send CEA-608 directly via obs-websocket-js to the user’s configured IP/port (typically 127.0.0.1).',
      },
      {
        title: 'Zero Ad-Tech or Behavioral Analytics',
        detail: 'No Google Analytics, GTM, Mixpanel, Hotjar, advertising pixels, or ad networks exist inside the app or this website.',
      },
      {
        title: 'Minimal Account Schema & Delegated Auth',
        detail: 'Optional accounts store only essential fields and delegate login authentication to Google, Microsoft, or Patreon OAuth.',
      },
      {
        title: 'Self-Service Account Deletion',
        detail: 'Authenticated users can trigger DELETE /user/profile/:id directly to remove their User record, synced UI settings, and room/session info.',
      },
      {
        title: 'Open-Source Code Auditability',
        detail: 'Core Zip Captions source code is published publicly under GNU GPL-3.0 on GitHub for independent review.',
      },
      {
        title: 'Form Abuse Protection',
        detail: 'Voluntary intake forms on zipsolutions.org use Cloudflare Turnstile. Turnstile is not used inside Zip Captions.',
      },
    ],
    annex3Caption: 'Annex III — Authorized Sub-Processors & Browser Speech Carve-Out',
    annex3FeatureLabel: 'Service / Provider',
    annex3Columns: ['Role', 'Data Touched', 'Location / Control'],
    annex3Rows: [
      {
        feature: 'Browser Speech Recognition Vendors (Google Chrome, Apple Safari, Microsoft Edge)',
        values: [
          'Default free speech-to-text (Web Speech API) triggered when a user starts captioning.',
          'Transient microphone audio converted into text.',
          'Browser vendor cloud infrastructure — outside Zip Solutions’ DPA control (governed by vendor terms).',
        ],
      },
      {
        feature: 'Microsoft Azure Cognitive Services',
        values: [
          'Optional paid AI speech-to-text engine (only when enabled).',
          'Transient audio stream sent for recognition.',
          'United States region (AZURE_SPEECH_REGION).',
        ],
      },
      {
        feature: 'Application & Database Hosting (US Cloud / MongoDB / signal / Vercel)',
        values: [
          'Website hosting, Zip Captions API, MongoDB storage, optional minimal account/credit records, and P2P signaling metadata (no captions stored).',
          'Minimal account fields (when signed in), UiSettings, credit ledgers, and short-lived room/peer signaling IDs.',
          'United States.',
        ],
      },
      {
        feature: 'Google & Microsoft OAuth (Optional)',
        values: [
          'Optional single sign-on authentication for users who create an account.',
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
          'Spam protection and intake for voluntary contact and quote inquiries on zipsolutions.org.',
          'Submitted contact name, email, organization, phone (optional), and message.',
          'United States / Cloudflare global edge. Not used inside Zip Captions.',
        ],
      },
    ],
    signatureTitle: 'Execution & Signature Block',
    signatureSubtitle:
      'Use “Print / Save as PDF” above or download the Markdown template to complete and sign.',
    frameworksLabel: 'Applicable Frameworks (check all that apply)',
    frameworksCheckboxes: [
      'Quebec Law 25 (Loi 25)',
      'Canada FIPPA / MFIPPA / Provincial Privacy Statute',
      'United States FERPA / Student Data Privacy',
      'EU / UK GDPR (SCCs available on request)',
    ],
    institutionSigHeading: 'For the Institution (Controller / Public Body / LEA)',
    institutionSigFields: [
      'Legal Name of Institution',
      'Authorized Signatory Name',
      'Title / Role',
      'Email Address',
      'Signature',
      'Date',
    ],
    providerSigHeading: 'For Solutions Zip / Zip Solutions (Processor / Service Provider)',
    providerSigRows: [
      { label: 'Signatory Name', value: 'Chris Webb' },
      { label: 'Title', value: 'CEO & Co-Founder, Designated Privacy Officer' },
      { label: 'Email', value: 'data-privacy@zipsolutions.org' },
      { label: 'Address', value: '701 Rue De La Colline, Pincourt, Quebec J7W 0H2, Canada' },
      { label: 'Signature / Date', value: 'Countersigned upon receipt via email' },
    ],
    returnInstruction:
      'Return completed copies to data-privacy@zipsolutions.org for countersignature.',
  },

  fr: {
    seoTitle: 'Modèle d’entente DPA / SDPA scolaire (Loi 25, FIPPA, FERPA, RGPD) | Solutions Zip',
    title: 'Modèle d’entente de traitement des données scolaires (DPA / SDPA)',
    description:
      'Modèle d’entente bilingue, imprimable et téléchargeable pour les centres de services scolaires, universités et organismes publics évaluant Zip Captions (Loi 25, FIPPA, FERPA, RGPD).',
    keywords:
      'Zip Captions DPA, entente DPA scolaire Québec, Loi 25 entente sous-traitance école, Zip Captions SDPA, FIPPA PIA DPA, RGPD article 28 modèle',
    lastUpdatedLabel: 'Version du modèle',
    lastUpdatedDate: '20 décembre 2026',
    downloadHref: '/files/Zip-Solutions-Entente-DPA-Scolaire-FR.md',
    downloadLabel: 'Télécharger en Markdown (.md)',
    printLabel: 'Imprimer / enregistrer en PDF',
    emailSubject: 'Demande de contre-signature DPA / SDPA scolaire',
    emailLabel: 'Envoyer pour signature',
    templateNotice:
      'Modèle standard destiné à faciliter l’approbation TI, juridique et EFVP/PIA. Il ne constitue pas un avis juridique formel. Solutions Zip peut contre-signer ce modèle ou réviser les formulaires standards de votre établissement via data-privacy@zipsolutions.org.',
    partiesTitle: 'Parties et divulgations clés',
    providerCard: {
      heading: 'Fournisseur de services / Sous-traitant',
      rows: [
        { label: 'Entité légale', value: 'Solutions Zip (faisant affaire sous Zip Solutions)' },
        { label: 'Adresse', value: '701 Rue De La Colline, Pincourt, Québec J7W 0H2, Canada' },
        { label: 'Responsable Loi 25', value: 'Chris Webb — PDG et cofondateur (data-privacy@zipsolutions.org)' },
        { label: 'Représentant RGPD R.-U.', value: 'Phillip Webb — représentant au Royaume-Uni (phil@zipcaptions.app), 1 Middy Close, Mendlesham, Suffolk IP14 5TN, Angleterre' },
        { label: 'Région d’hébergement', value: 'États-Unis (API, base de données, AZURE_SPEECH_REGION optionnel)' },
      ],
    },
    institutionCard: {
      heading: 'Établissement / Responsable du traitement (à compléter)',
      fields: [
        'Dénomination légale du centre de services scolaire / université / organisme public',
        'Adresse postale et juridiction',
        'Nom et courriel de la personne-ressource TI / confidentialité',
        'Date d’entrée en vigueur',
      ],
    },
    deploymentTitle: 'Option de déploiement',
    deploymentSubtitle:
      'Zip Captions fonctionne sans compte par défaut. Cochez l’option correspondant au déploiement prévu par votre établissement.',
    deploymentOptions: [
      {
        code: 'Option A',
        title: 'Déploiement anonyme en classe',
        badge: 'Recommandé par défaut — Aucun compte élève',
        description:
          'Les enseignants et élèves ouvrent zipcaptions.app sans connexion, sans compte élève, sans mot de passe et sans courriel élève.',
        highlights: [
          'Les transcriptions sauvegardées sont chiffrées localement sur l’appareil (LocalDbService) et jamais téléversées.',
          'La traduction locale (Chrome 138+ / Edge 148+) fonctionne via l’API Browser Translator et n’est pas enregistrée dans les transcriptions.',
          'Les sous-titres Broadcast circulent en pair à pair WebRTC (PeerJS) ; aucun dossier élève créé ni conservé.',
        ],
      },
      {
        code: 'Option B',
        title: 'Comptes enseignants / institutionnels et Azure AI optionnel',
        badge: 'Compte optionnel / palier IA payant',
        description:
          'Le personnel autorisé crée des comptes optionnels et/ou active Microsoft Azure Cognitive Services (région États-Unis).',
        highlights: [
          'Schéma minimal uniquement : id, primaryEmail, createdAt, identifiants OAuth optionnels, syncUiSettings, creditBalance.',
          'L’audio transite vers Azure AI uniquement si activé ; jamais enregistré ni archivé par Solutions Zip.',
          'Suppression libre-service via DELETE /user/profile/:id ou demande écrite.',
        ],
      },
    ],
    clausesTitle: 'Clauses standards de l’entente',
    clauses: [
      {
        number: '1',
        title: 'Portée, objet et options de déploiement',
        paragraphs: [
          'La présente entente régit le traitement éventuel de renseignements personnels uniquement pour fournir le sous-titrage en direct, le stockage local chiffré et l’export des transcriptions, la diffusion pair à pair WebRTC (PeerJS) par code de salle Broadcast et la traduction locale sur l’appareil via Zip Captions (https://zipcaptions.app).',
          'Solutions Zip traite les données strictement selon l’option de déploiement choisie ci-dessus par l’établissement.',
        ],
      },
      {
        number: '2',
        title: 'Rôles des parties et instructions documentées',
        paragraphs: [
          'Pour tout renseignement personnel traité, l’établissement agit comme responsable du traitement / organisme public / LEA et Solutions Zip agit comme sous-traitant / fournisseur de services / School Official.',
          'Solutions Zip traite les renseignements personnels uniquement selon les instructions documentées de l’établissement (incluant la configuration du personnel autorisé), sauf obligation légale contraire.',
        ],
      },
      {
        number: '3',
        title: 'Interdictions fondamentales en matière de confidentialité',
        paragraphs: ['Solutions Zip s’engage à ne jamais :'],
        bullets: [
          'Enregistrer, archiver ou sauvegarder l’audio du microphone sur les serveurs de Solutions Zip.',
          'Intégrer de réseaux publicitaires, pixels de suivi comportemental, Google Analytics, GTM, Mixpanel ou Hotjar dans Zip Captions ni sur zipsolutions.org.',
          'Vendre, louer, échanger ou monétiser des renseignements personnels ou des transcriptions.',
          'Collecter ou utiliser l’audio ou les transcriptions pour entraîner des modèles d’intelligence artificielle.',
        ],
      },
      {
        number: '4',
        title: 'Clauses obligatoires d’impartition — Loi 25 du Québec (Art. 18.3)',
        paragraphs: [
          'Pour les établissements assujettis aux lois québécoises sur la protection des renseignements personnels (Loi 25) :',
        ],
        bullets: [
          'Sécurité et confidentialité : mesures administratives, techniques et physiques proportionnées aux données minimales traitées, accès restreint au personnel autorisé lié par confidentialité.',
          'Incidents de confidentialité : notification rapide à l’établissement en cas d’incident sous le contrôle de Solutions Zip, collaboration à l’évaluation du risque de préjudice sérieux et tenue d’un registre.',
          'Transfert hors Québec (EFVP / PIA) : divulgation explicite que l’API, la base de données et la région optionnelle Azure Cognitive Services (AZURE_SPEECH_REGION) sont hébergées aux États-Unis.',
          'Destruction en fin de contrat : destruction ou restitution sur demande écrite conformément à la clause 9.',
        ],
      },
      {
        number: '5',
        title: 'Clauses canadiennes — secteur public et éducation (FIPPA / MFIPPA)',
        paragraphs: [
          'En Option A (mode anonyme), Solutions Zip ne collecte, ne crée et ne conserve aucun renseignement personnel d’élève au sens de la FIPPA, de la MFIPPA ou des lois provinciales équivalentes.',
          'Étant donné l’hébergement américain de l’API/BD/Azure AI optionnel et le traitement Web Speech du fournisseur de navigateur hors contrôle DPA de Solutions Zip, les annexes I et III appuient directement l’évaluation PIA de l’établissement.',
        ],
      },
      {
        number: '6',
        title: 'Clauses américaines en éducation (FERPA, COPPA et SOPIPA)',
        paragraphs: [
          'Pour les écoles et districts américains assujettis à la FERPA (20 U.S.C. § 1232g ; 34 CFR Part 99) :',
        ],
        bullets: [
          'Désignation « School Official » : en Option B, Solutions Zip agit comme « school official » avec un intérêt éducatif légitime (34 CFR § 99.31(a)(1)(i)(B)), sous le contrôle direct de l’établissement et sans redivulgation non autorisée.',
          'Aucun compte élève requis : en Option A, les élèves ne créent aucun compte et ne fournissent aucun courriel.',
          'Absence de publicité ciblée ou profilage : conformément aux principes COPPA et SOPIPA.',
        ],
      },
      {
        number: '7',
        title: 'Clauses RGPD / UK GDPR (Art. 28, Art. 32, Art. 33)',
        paragraphs: ['Pour les établissements assujettis au RGPD européen ou au UK GDPR :'],
        bullets: [
          'Obligations du sous-traitant (Art. 28) : traitement sur instructions documentées, confidentialité du personnel, mesures Art. 32 (Annexe II) et assistance aux demandes de droits.',
          'Notification de violation (Art. 33) : avis sans délai excessif (objectif de 72 heures) suivant la constatation d’une violation admissible.',
          'Sous-traitants ultérieurs : liste en Annexe III, avec préavis avant tout ajout touchant les données de compte ou d’IA vocale optionnelles.',
          'Transferts internationaux et représentant : clauses contractuelles types (SCC UE / UK IDTA) sur demande à data-privacy@zipsolutions.org. Représentant R.-U. : Phillip Webb (phil@zipcaptions.app).',
        ],
      },
      {
        number: '8',
        title: 'Réponse aux incidents de confidentialité et violations de sécurité',
        paragraphs: [
          'Dès confirmation d’un incident touchant des renseignements personnels sous son contrôle, Solutions Zip confine l’incident et enquête immédiatement sous la supervision de Chris Webb (data-privacy@zipsolutions.org).',
          'Solutions Zip avise l’établissement sans délai excessif (objectif de 72 heures pour le RGPD et rapidement selon la Loi 25, la FIPPA et la FERPA) avec les faits connus et les mesures correctives.',
        ],
      },
      {
        number: '9',
        title: 'Restitution, suppression et portabilité à la fin de l’entente',
        paragraphs: [
          'Les utilisateurs connectés peuvent supprimer leur profil dans zipcaptions.app (DELETE /user/profile/:id), retirant immédiatement le profil, les réglages synchronisés et les infos de session/salle.',
          'À la résiliation ou sur demande écrite à data-privacy@zipsolutions.org, Solutions Zip fournit un export des données de compte optionnelles, supprime ou anonymise les dossiers restants (les dossiers Supporter supprimés expirent via un TTL MongoDB de 365 jours ; Expenditure et CreditAdd n’ont aucun TTL automatique et sont purgés/anonymisés sauf obligation comptable/fiscale) et confirme par écrit sur demande.',
        ],
      },
      {
        number: '10',
        title: 'Durée, préséance et exemplaires',
        paragraphs: [
          'L’entente entre en vigueur à la date convenue après signature des deux parties et demeure valide tant que l’établissement utilise Zip Captions dans ce cadre (résiliation possible avec préavis écrit de 30 jours).',
          'En cas de conflit avec les conditions générales d’utilisation sur la protection des données personnelles, cette entente prévaut. Les signatures électroniques et exemplaires multiples sont valides.',
        ],
      },
    ],
    annex1Caption: 'Annexe I — Détails du traitement et calendrier de conservation',
    annex1FeatureLabel: 'Catégorie de données',
    annex1Columns: ['Durée de conservation', 'Base légale (RGPD)', 'Suppression / export'],
    annex1Rows: [
      {
        feature: 'Audio du microphone (API Web Speech ou Azure AI optionnel)',
        values: [
          '0 seconde sur les serveurs de Solutions Zip (diffusion transitoire uniquement).',
          'Exécution du service / autorisation micro dans le navigateur.',
          'Aucune donnée conservée chez Solutions Zip à supprimer.',
        ],
      },
      {
        feature: 'Transcriptions locales et traductions (LocalDbService / API Browser Translator)',
        values: [
          'Chiffrées sur l’appareil dans LocalDbService jusqu’à suppression par l’utilisateur ou effacement du navigateur (exportables en .txt/.srt/.vtt). Traduction non enregistrée dans les transcriptions.',
          'Traitement local déclenché par l’utilisateur.',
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
          'Conservés dans MongoDB tant que le compte demeure actif. Les champs locaux pipContent et obsFeed sont exclus.',
          'Exécution du contrat (Art. 6(1)(b)) / Consentement (Art. 6(1)(a)).',
          'DELETE /user/profile/:id ou courriel à data-privacy@zipsolutions.org.',
        ],
      },
      {
        feature: 'Dossiers optionnels Patreon, CreditAdd et historique Expenditure',
        values: [
          'Dossiers Supporter supprimés : TTL MongoDB 365 jours (deletedAt). Aucun TTL automatique sur Expenditure ni CreditAdd.',
          'Exécution du contrat (Art. 6(1)(b)) / Obligation légale (Art. 6(1)(c)).',
          'Courriel à data-privacy@zipsolutions.org pour copie, anonymisation ou suppression.',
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
        feature: 'Formulaires de contact et devis sur zipsolutions.org',
        values: [
          'Conservés le temps de répondre, émettre un devis/BC ou exécuter le contrat.',
          'Consentement (Art. 6(1)(a)) / Mesures précontractuelles (Art. 6(1)(b)).',
          'Courriel à data-privacy@zipsolutions.org pour retrait.',
        ],
      },
    ],
    annex2Title: 'Annexe II — Mesures techniques et organisationnelles de sécurité (TOMs)',
    annex2Subtitle: 'Mesures vérifiées sur zipcaptions.app et zipsolutions.org.',
    annex2Items: [
      {
        title: 'Chiffrement en transit',
        detail: 'Tout trafic web, flux OAuth, appel API et relais WebSocket Broadcast utilise HTTPS/TLS.',
      },
      {
        title: 'Modèle de transcriptions locales chiffrées',
        detail: 'Les transcriptions sauvegardées résident chiffrées sur l’appareil dans LocalDbService (clé 32 octets dans localStorage via POST /v1/user/dbToken) et ne sont jamais téléversées. Les traductions de l’API Browser Translator ne sont pas enregistrées dans les transcriptions.',
      },
      {
        title: 'Diffusion pair à pair et cible OBS directe',
        detail: 'Les sous-titres Broadcast circulent de pair à pair via WebRTC (PeerJS DataConnection) ; le serveur signal ne stocke aucun sous-titre (TTL mémoire 60 min). OBS reçoit le CEA-608 directement via obs-websocket-js sur l’IP/port configuré (souvent 127.0.0.1).',
      },
      {
        title: 'Zéro publicité ni analytique comportementale',
        detail: 'Aucun script Google Analytics, GTM, Mixpanel, Hotjar, pixel publicitaire ni réseau d’annonces.',
      },
      {
        title: 'Schéma minimal et authentification déléguée',
        detail: 'Seuls les champs essentiels sont stockés ; l’authentification est déléguée à Google, Microsoft ou Patreon OAuth.',
      },
      {
        title: 'Suppression libre-service',
        detail: 'Les utilisateurs connectés peuvent déclencher DELETE /user/profile/:id pour retirer profil, réglages et infos de salle/session.',
      },
      {
        title: 'Code source vérifiable (open source)',
        detail: 'Le code principal de Zip Captions est publié sous licence GNU GPL-3.0 sur GitHub pour inspection indépendante.',
      },
      {
        title: 'Protection antipourriel des formulaires',
        detail: 'Les formulaires de zipsolutions.org utilisent Cloudflare Turnstile (non utilisé dans Zip Captions).',
      },
    ],
    annex3Caption: 'Annexe III — Sous-traitants autorisés et précision sur les navigateurs',
    annex3FeatureLabel: 'Service / Fournisseur',
    annex3Columns: ['Rôle', 'Données touchées', 'Emplacement / Contrôle'],
    annex3Rows: [
      {
        feature: 'Fournisseurs de reconnaissance vocale des navigateurs (Google Chrome, Apple Safari, Microsoft Edge)',
        values: [
          'Reconnaissance vocale gratuite par défaut (API Web Speech).',
          'Audio du microphone transmis de façon éphémère pour transcription.',
          'Nuage du fournisseur de navigateur — hors du contrôle DPA de Solutions Zip.',
        ],
      },
      {
        feature: 'Microsoft Azure Cognitive Services',
        values: [
          'Moteur IA payant optionnel (si activé).',
          'Flux audio transitoire envoyé pour reconnaissance.',
          'Région États-Unis (AZURE_SPEECH_REGION).',
        ],
      },
      {
        feature: 'Hébergement applicatif et base de données (nuage É.-U. / MongoDB / signal / Vercel)',
        values: [
          'Hébergement site, API Zip Captions, MongoDB, comptes/crédits minimaux optionnels et métadonnées de signalisation P2P (aucun sous-titre stocké).',
          'Champs de compte minimaux (si connecté), UiSettings, journaux de crédits et IDs de signalisation éphémères.',
          'États-Unis.',
        ],
      },
      {
        feature: 'Google et Microsoft OAuth (optionnel)',
        values: [
          'Authentification unique optionnelle pour les comptes créés.',
          'Courriel du compte et identifiant OAuth (googleId / msId).',
          'États-Unis / infrastructure mondiale.',
        ],
      },
      {
        feature: 'Patreon (facturation optionnelle)',
        values: [
          'Gestion optionnelle des paliers IA individuels et crédits.',
          'Courriel, niveau d’abonnement et jeton OAuth lorsque relié.',
          'États-Unis (conditions Patreon applicables).',
        ],
      },
      {
        feature: 'Google Forms et Cloudflare Turnstile (formulaires zipsolutions.org uniquement)',
        values: [
          'Protection antipourriel et réception volontaire des demandes et devis.',
          'Nom, courriel, organisation, téléphone (optionnel) et message.',
          'États-Unis / réseau Cloudflare (non utilisé dans Zip Captions).',
        ],
      },
    ],
    signatureTitle: 'Bloc d’exécution et de signatures',
    signatureSubtitle:
      'Utilisez « Imprimer / enregistrer en PDF » ci-dessus ou téléchargez le modèle Markdown pour compléter et signer.',
    frameworksLabel: 'Cadres applicables (cochez tout ce qui s’applique)',
    frameworksCheckboxes: [
      'Loi 25 du Québec',
      'FIPPA / MFIPPA / loi provinciale canadienne',
      'FERPA (États-Unis)',
      'RGPD / UK GDPR (SCC disponibles sur demande)',
    ],
    institutionSigHeading: 'Pour l’établissement (responsable du traitement / organisme public)',
    institutionSigFields: [
      'Dénomination légale de l’établissement',
      'Nom du signataire autorisé',
      'Titre / fonction',
      'Courriel',
      'Signature',
      'Date',
    ],
    providerSigHeading: 'Pour Solutions Zip / Zip Solutions (sous-traitant / fournisseur)',
    providerSigRows: [
      { label: 'Nom du signataire', value: 'Chris Webb' },
      { label: 'Titre', value: 'PDG et cofondateur, responsable de la protection des renseignements personnels' },
      { label: 'Courriel', value: 'data-privacy@zipsolutions.org' },
      { label: 'Adresse', value: '701 Rue De La Colline, Pincourt, Québec J7W 0H2, Canada' },
      { label: 'Signature / Date', value: 'Contre-signé sur réception par courriel' },
    ],
    returnInstruction:
      'Retournez l’exemplaire complété à data-privacy@zipsolutions.org pour contre-signature.',
  },
};
