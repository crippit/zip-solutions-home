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
    lastUpdatedDate: 'December 18, 2026',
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
    dataFlowCaption: 'Zip Captions Data Flow by Usage Mode',
    dataFlowFeatureLabel: 'Usage Mode',
    dataFlowColumns: ['Audio / Speech Path', 'Transcript & Text', 'Account / PII', 'Retention & Privacy Note'],
    dataFlowRows: [
      {
        feature: 'No-Account Live Captioning (Default Free)',
        values: [
          'Browser Web Speech API streams microphone audio transiently to the browser vendor’s cloud (Google Chrome, Apple Safari, or Microsoft Edge).',
          'Held solely in local browser RAM; clears when the tab closes or refreshes unless the user exports a file.',
          'None required. Zero Zip Solutions account, login, or student email collected.',
          'No audio recording or transcript storage on Zip Solutions servers. Browser-vendor speech terms apply outside Zip Solutions’ DPA control.',
        ],
      },
      {
        feature: 'Signed-In Account (Optional)',
        values: [
          'Same as selected STT mode (browser Web Speech API by default, or optional Azure AI).',
          'Live transcripts stay local in browser memory unless explicitly exported by the user.',
          'Minimal schema only: id, primaryEmail, createdAt, optional OAuth IDs (googleId, msId, patreonId), patreonRefreshToken, syncUiSettings, creditBalance.',
          'Stored in US-hosted database. Self-service deletion (DELETE /user/profile/:id) removes the user record, UI settings, and room/session info.',
        ],
      },
      {
        feature: 'Optional Azure AI Speech-to-Text (Paid Tiers)',
        values: [
          'Audio streams transiently to Microsoft Azure Cognitive Services (US region) only when the user enables an AI tier.',
          'Returned live text stays in local browser memory unless explicitly exported.',
          'Requires optional sign-in / Patreon AI credit balance tracking.',
          'Zip Solutions never records or retains raw audio or transcripts on its servers.',
        ],
      },
      {
        feature: 'On-Device Live Translation (Chrome 138+ / Edge 148+)',
        values: [
          'Separate from speech recognition (Stage 1). Translation runs only after caption text exists.',
          'Translated 100% locally on-device using the built-in Browser Translator API after a one-time local model download.',
          'None required. Works on the $0 free tier.',
          'Translated text never leaves the user’s device to any third-party translation cloud.',
        ],
      },
      {
        feature: 'Broadcast Room Codes & OBS / vMix Streaming',
        values: [
          'Audio never traverses Broadcast or OBS/vMix relays — only generated caption text.',
          'Relayed transiently in memory via WebSockets/HTTP to viewer browsers or local studio switchers (localhost/LAN).',
          'No viewer account or email required to enter a Broadcast Room Code and read live captions.',
          'No server-side transcript archive is kept after broadcast ends.',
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
        feature: 'Application & Database Hosting (US Cloud / Vercel)',
        values: [
          'Website hosting, API backend, optional minimal account records, and transient broadcast relay.',
          'Minimal account fields (when signed in) and ephemeral room relay text.',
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
          'Optional Patreon supporter records (email, displayName) and expenditure credit-ledger records linked by userId may remain separately for accounting/reconciliation unless purged on request. Email data-privacy@zipsolutions.org to request full removal.',
      },
      {
        title: 'Data Access & Portability Exports',
        body:
          'Under GDPR, UK GDPR, and Quebec Law 25, users may request a copy of their stored account data or correction/deletion by emailing data-privacy@zipsolutions.org.',
      },
      {
        title: 'School DPA / SDPA & PIA Requests',
        body:
          'School boards, universities, and municipalities needing a written Student Data Privacy Agreement (DPA/SDPA), Standard Contractual Clauses, or answers for a PIA/EFVP can contact Chris Webb at data-privacy@zipsolutions.org or via our Contact page.',
      },
    ],
    faqs: [
      {
        question: 'Is Zip Captions FERPA compliant for US schools?',
        answer:
          'FERPA applies to schools and their student education records. When used anonymously in the default free mode—with zero student accounts, zero logins, and local browser-memory transcripts—Zip Solutions collects no student PII and creates no education records. For district-wide or signed-in deployments, schools should review browser/Azure audio routing and contact data-privacy@zipsolutions.org for a Student Data Privacy Agreement (DPA/SDPA).',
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
    lastUpdatedDate: '18 décembre 2026',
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
    dataFlowCaption: 'Flux de données de Zip Captions selon le mode d’utilisation',
    dataFlowFeatureLabel: 'Mode d’utilisation',
    dataFlowColumns: ['Parcours audio / voix', 'Transcription et texte', 'Compte / renseignements personnels', 'Rétention et confidentialité'],
    dataFlowRows: [
      {
        feature: 'Sous-titrage sans compte (gratuit par défaut)',
        values: [
          'L’API Web Speech du navigateur transmet l’audio du micro de manière éphémère au nuage du fournisseur du navigateur (Google Chrome, Apple Safari ou Microsoft Edge).',
          'Conservé uniquement dans la mémoire vive (RAM) locale du navigateur ; effacé à la fermeture ou au rafraîchissement de l’onglet (sauf export manuel).',
          'Aucun requis. Aucun compte Solutions Zip, mot de passe ou courriel élève collecté.',
          'Aucun enregistrement audio ni stockage de transcription sur les serveurs de Solutions Zip. Les conditions du fournisseur de navigateur s’appliquent hors de notre entente DPA.',
        ],
      },
      {
        feature: 'Compte connecté (optionnel)',
        values: [
          'Identique au moteur vocal choisi (API Web Speech par défaut ou Azure AI optionnel).',
          'Les transcriptions en direct restent en mémoire locale du navigateur sauf export explicite.',
          'Schéma minimal uniquement : id, primaryEmail, createdAt, identifiants OAuth optionnels (googleId, msId, patreonId), patreonRefreshToken, syncUiSettings, creditBalance.',
          'Stocké dans une base de données hébergée aux États-Unis. La suppression libre-service (DELETE /user/profile/:id) retire le profil, les préférences et les infos de session/salle.',
        ],
      },
      {
        feature: 'Azure AI Speech-to-Text optionnel (forfaits payants)',
        values: [
          'L’audio est acheminé de façon transitoire vers Microsoft Azure Cognitive Services (région États-Unis) uniquement lorsqu’un palier IA est activé.',
          'Le texte retourné reste en mémoire locale du navigateur sauf export manuel.',
          'Requiert une connexion optionnelle et le suivi du solde de crédits Patreon IA.',
          'Solutions Zip n’enregistre et ne conserve jamais d’audio brut ni de transcriptions sur ses serveurs.',
        ],
      },
      {
        feature: 'Traduction locale en direct (Chrome 138+ / Edge 148+)',
        values: [
          'Distincte de la reconnaissance vocale (Étape 1). La traduction s’exécute seulement après génération du texte.',
          'Traduite à 100 % localement sur l’appareil via l’API Browser Translator après téléchargement unique du modèle linguistique.',
          'Aucun requis. Disponible dès le forfait gratuit à 0 $.',
          'Le texte traduit ne quitte jamais l’appareil vers un nuage de traduction tiers.',
        ],
      },
      {
        feature: 'Codes de salle Broadcast et OBS / vMix',
        values: [
          'L’audio ne transite jamais par les relais Broadcast ou OBS/vMix — seul le texte généré circule.',
          'Relayé de façon transitoire en mémoire via WebSockets/HTTP vers les lecteurs ou mélangeurs vidéo (localhost/LAN).',
          'Aucun compte ni courriel requis pour saisir un code de salle Broadcast et lire les sous-titres en direct.',
          'Aucune archive de transcription n’est conservée sur le serveur après la diffusion.',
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
        feature: 'Hébergement applicatif et base de données (nuage É.-U. / Vercel)',
        values: [
          'Hébergement du site, API principale, comptes minimaux optionnels et relais Broadcast transitoire.',
          'Champs de compte minimaux (si connecté) et texte éphémère de relais.',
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
          'Les dossiers optionnels Patreon (courriel, displayName) et l’historique de crédits (Expenditure) liés par userId peuvent être conservés séparément à des fins comptables, sauf demande expresse de suppression à data-privacy@zipsolutions.org.',
      },
      {
        title: 'Accès et portabilité des données',
        body:
          'En vertu du RGPD, du UK GDPR et de la Loi 25, vous pouvez demander une copie de vos données de compte, une rectification ou une suppression en écrivant à data-privacy@zipsolutions.org.',
      },
      {
        title: 'Demandes d’entente DPA / SDPA et EFVP',
        body:
          'Les centres de services scolaires, universités et municipalités ayant besoin d’une entente DPA/SDPA, des clauses contractuelles types (SCC) ou d’informations pour une EFVP/PIA peuvent écrire à Chris Webb à data-privacy@zipsolutions.org.',
      },
    ],
    faqs: [
      {
        question: 'Zip Captions est-il conforme à la FERPA pour les écoles américaines ?',
        answer:
          'La FERPA s’applique aux établissements scolaires et à leurs dossiers étudiants. Utilisé de manière anonyme en mode gratuit — sans compte élève, sans connexion et avec transcriptions en mémoire locale — Solutions Zip ne collecte aucun renseignement personnel élève et ne crée aucun dossier éducatif. Pour un déploiement avec comptes ou à l’échelle d’un district, demandez une entente DPA/SDPA à data-privacy@zipsolutions.org.',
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
