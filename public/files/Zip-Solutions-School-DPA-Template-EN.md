# Data Processing Agreement & Student Data Privacy Agreement (Template)

**Service:** Zip Captions (`https://zipcaptions.app`) and related Zip Solutions browser tools
**Provider / Processor:** Solutions Zip (doing business as **Zip Solutions**)
**Template Version:** December 20, 2026
**Status:** Standard institutional review template — not formal legal advice. Countersigned copies may be requested via `data-privacy@zipsolutions.org`. Zip Solutions can also review district-standard forms (such as the US SDPC NDPA Exhibit E).

---

## Parties & Key Contacts

- **Service Provider / Data Processor:** Solutions Zip (Zip Solutions)
  - Address: 701 Rue De La Colline, Pincourt, Quebec J7W 0H2, Canada
  - Designated Privacy Officer (Quebec Law 25): **Chris Webb**, CEO & Co-Founder (`data-privacy@zipsolutions.org`)
  - UK GDPR Representative: **Phillip Webb**, UK Representative (`phil@zipcaptions.app`), 1 Middy Close, Mendlesham, Suffolk IP14 5TN, England
  - Primary Hosting Region (API, database, optional Azure AI): **United States**
- **Institution / Data Controller (School Board, District, University, or Public Body):**
  - Legal Name: `______________________________________________`
  - Mailing Address: `______________________________________________`
  - Primary Privacy / IT Contact & Email: `______________________________________________`
  - Effective Date: `______________________________________________`

---

## Deployment Options

Select the deployment mode applicable to this Agreement:

- [ ] **Option A — Anonymous Classroom Deployment (Zero Student Accounts — Recommended Default):** Teachers and students use Zip Captions at `https://zipcaptions.app` with no login, no student accounts, no passwords, and no student email addresses. Saved transcripts are encrypted locally on-device (`LocalDbService`) and never uploaded. On-device live translation (desktop Chrome 138+ / Edge 148+) runs locally via the Browser Translator API and is not saved to transcripts. Broadcast captions stream peer-to-peer via WebRTC (`PeerJS`).
- [ ] **Option B — Signed-In Educator / Institutional Accounts & Optional Azure AI:** Authorized educators or staff create optional accounts (storing only minimal account fields: `id`, `primaryEmail`, `createdAt`, optional OAuth IDs, `syncUiSettings`, `creditBalance`) and/or enable optional Microsoft Azure Cognitive Services speech-to-text (US region).

---

## Agreement Clauses

### 1. Scope, Purpose & Deployment Options
This Agreement governs the processing of personal information, if any, solely to provide live captioning, encrypted on-device transcript storage and local export, optional peer-to-peer WebRTC (`PeerJS`) Broadcast Room Code streaming, and optional on-device translation through Zip Captions (`https://zipcaptions.app`) and documented companion tools. Zip Solutions processes data only under the selected Deployment Option above.

### 2. Roles of the Parties & Documented Instructions
With respect to any personal information processed under this Agreement, the Institution acts as the **Controller / Public Body / Local Educational Agency (LEA)** and Zip Solutions acts as the **Processor / Service Provider / School Official**. Zip Solutions will process personal information strictly on the Institution’s documented instructions (including use of the Services as configured by authorized staff), except where required otherwise by applicable law.

### 3. Core Privacy Prohibitions
Zip Solutions commits that it does **not**:
- Record, archive, or store spoken microphone audio on Zip Solutions servers.
- Embed third-party advertising networks, behavioral tracking pixels, Google Analytics, GTM, Mixpanel, or Hotjar inside Zip Captions or `zipsolutions.org`.
- Sell, rent, broker, or monetize student, educator, or institutional personal information or caption transcripts.
- Collect or use audio streams or live transcripts to train generalized artificial intelligence or machine-learning models.

### 4. Quebec Law 25 Mandatory Outsourcing Clauses (Loi 25, Art. 18.3)
For Institutions subject to Quebec’s *Act respecting the protection of personal information in the private sector* or *Act respecting Access to documents held by public bodies and the protection of personal information* (as amended by Law 25):
- **Safeguards & Confidentiality:** Zip Solutions maintains administrative, technical, and physical measures appropriate to the sensitivity of the minimal data processed, restricts access to authorized personnel bound by confidentiality obligations, and uses personal information solely to deliver the Services.
- **Confidentiality Incidents:** Zip Solutions will promptly notify the Institution’s designated contact upon discovering any confidentiality incident involving personal information under Zip Solutions’ control, assist the Institution with assessing risk of serious injury, and maintain an incident register.
- **Cross-Border Transfer Disclosure (EFVP / PIA):** Zip Solutions explicitly discloses that its backend API, database, and optional Azure Cognitive Services speech region (`AZURE_SPEECH_REGION`) are hosted in the **United States**. The Institution should record this transfer in its Privacy Impact Assessment (EFVP / PIA).
- **End-of-Contract Destruction:** Upon written request or termination of the Agreement, Zip Solutions will destroy or return any optional account records under its control in accordance with Section 9.

### 5. Canadian Public & Education Clauses (FIPPA / MFIPPA)
For Canadian school boards, colleges, universities, and public agencies subject to FIPPA, MFIPPA, or comparable provincial privacy legislation:
- In **Option A (Anonymous Mode)**, Zip Solutions does not collect, create, or retain student personal information.
- Because the backend API, database, and optional Azure AI speech engine are hosted in the **United States**, and default browser Web Speech API recognition sends transient audio to the browser vendor’s cloud outside Zip Solutions’ DPA control, the Institution may rely on Annex I and Annex III to complete its internal Privacy Impact Assessment (PIA).

### 6. United States Education Clauses (FERPA, COPPA & SOPIPA Alignment)
For US K-12 schools, districts, and higher-education institutions subject to FERPA (20 U.S.C. § 1232g; 34 CFR Part 99):
- **School Official Designation:** To the extent Zip Solutions ever receives Education Records under Option B, Zip Solutions serves as a “school official” with a “legitimate educational interest” under **34 CFR § 99.31(a)(1)(i)(B)**, remains under the **direct control** of the Institution regarding use and maintenance of such records, and will not redisclose Education Records except as permitted by FERPA or authorized by the Institution.
- **Zero Student Accounts Required:** Under Option A, students do not create accounts, provide emails, or submit profiles to Zip Solutions.
- **No Targeted Advertising or Profiling:** Consistent with COPPA and SOPIPA principles, Zip Solutions prohibits behavioral advertising, ad-tech tracking, and commercial profiling on student-facing workflows.

### 7. EU & UK GDPR Clauses (Art. 28, Art. 32, Art. 33)
For Institutions subject to the EU GDPR or UK GDPR:
- **Processor Obligations (Art. 28):** Zip Solutions processes personal data only on documented instructions, ensures personnel confidentiality, implements appropriate technical and organizational measures (Art. 32; see Annex II), and assists the Institution with data subject rights requests (access, rectification, erasure, portability, restriction, objection).
- **Breach Notification (Art. 33):** Zip Solutions will notify the Institution without undue delay (targeting **within 72 hours**) after becoming aware of a qualifying personal data breach.
- **Sub-Processors & Notice:** Authorized sub-processors are listed in Annex III. Zip Solutions will provide advance notice before adding new sub-processors that handle optional account or AI speech data, giving the Institution an opportunity to raise reasonable privacy objections.
- **International Transfers & Representatives:** Standard Contractual Clauses (EU SCCs / UK IDTA) are incorporated upon written request to `data-privacy@zipsolutions.org`. UK Representative: Phillip Webb (`phil@zipcaptions.app`).

### 8. Confidentiality Incident & Security Breach Response
Upon becoming aware of a confirmed security or confidentiality incident affecting personal information under Zip Solutions’ control, Zip Solutions will:
1. Contain and investigate the incident immediately under the supervision of Chris Webb (Designated Privacy Officer, `data-privacy@zipsolutions.org`).
2. Notify the Institution’s primary contact without undue delay (targeting within 72 hours for GDPR controllers and promptly as required under Quebec Law 25 / FIPPA / FERPA).
3. Share known facts regarding scope, affected data categories, remediation steps, and recommended actions to support regulatory notifications (such as Quebec CAI or supervisory authority filings).

### 9. Data Return, Deletion & Portability on Termination
Signed-in users may self-delete their profile inside `zipcaptions.app` (`DELETE /user/profile/:id`), immediately removing the User record, synced UI settings, and room/session info. Upon termination of this Agreement or written request to `data-privacy@zipsolutions.org`, Zip Solutions will:
- Provide an export copy of any optional account data held for the Institution’s authorized users (subject to identity verification).
- Delete or anonymize remaining optional account records, noting deleted `Supporter` records expire automatically via a 365-day MongoDB TTL (`deletedAt`) while `Expenditure` and `CreditAdd` ledger records have no automatic TTL and are purged or anonymized except where retention is strictly required for accounting/tax compliance.
- Confirm completion in writing upon request.

### 10. Term, Order of Precedence & Counterparts
This Agreement takes effect on the Effective Date once signed by both Parties and remains in force while the Institution uses Zip Captions under this Agreement (unless terminated by either Party on 30 days’ written notice). In the event of conflict between this Agreement and Zip Solutions’ general Terms of Service regarding personal data protection, this Agreement prevails for the Institution’s deployment. Electronic signatures and counterparts are valid and binding.

---

## Annex I — Details of Processing & Retention Schedule

| Data Category | Retention Period | Legal Basis (GDPR) | Deletion / Export |
| --- | --- | --- | --- |
| Microphone audio (Web Speech API or optional Azure AI) | 0 seconds on Zip Solutions servers (transient streaming only) | Performance of service / user-initiated browser mic permission | Nothing stored on Zip Solutions servers |
| Live transcripts & on-device translations (`LocalDbService` / Browser Translator API) | Encrypted on-device in `LocalDbService` until user deletes them or clears browser storage (exportable as `.txt`/`.srt`/`.vtt`). Translation text is not saved to transcripts. | Local device processing initiated by user | Delete saved transcripts or clear browser storage / local exported files |
| Broadcast signaling metadata (P2P captions via `PeerJS`) | `BroadcastSession` & `SocketConnection`: 1-day MongoDB TTL. Non-static `OwnerRoom`: 1-day TTL (static rooms kept until removed/account deleted). `signal` cache: 60 min default TTL. Zero captions stored server-side. | Performance of requested broadcast feature (Art. 6(1)(b)) | Expires automatically via TTL, or delete static room / account |
| Optional user account & synced UI settings (`User`, `UiSettings`) | Retained in MongoDB while account remains active (device-only `pipContent` & `obsFeed` excluded) | Contract performance (Art. 6(1)(b)) / Consent (Art. 6(1)(a)) | Self-service `DELETE /user/profile/:id` or email `data-privacy@zipsolutions.org` |
| Optional Patreon `Supporter`, `CreditAdd` & `Expenditure` ledgers | `Supporter` deleted records: 365-day MongoDB TTL (`deletedAt`). No automatic TTL on `Expenditure` or `CreditAdd`. | Contract performance (Art. 6(1)(b)) / Legal obligation (Art. 6(1)(c)) | Email `data-privacy@zipsolutions.org` to request copy, anonymization, or purge |
| Account deletion event log (`AppEvent`) | Anonymized record (`type: 'account_deleted'`, `timestamp`, optional free-text `reason`) with no `userId` attached; no automatic TTL | Legitimate interest / reliability & deletion audit (Art. 6(1)(f)) | Not linked to a user ID (do not include personal info in optional reason box) |
| `zipsolutions.org` contact & quote forms | Retained as needed to answer inquiries, issue quotes/POs, or fulfill agreements | Consent (Art. 6(1)(a)) / Pre-contractual steps (Art. 6(1)(b)) | Email `data-privacy@zipsolutions.org` to request removal |

---

## Annex II — Technical & Organizational Security Measures (TOMs)

- **Encryption in Transit:** All web traffic, OAuth flows, API calls, and WebSocket broadcast relays use HTTPS/TLS encryption.
- **Local-First Encrypted Transcript Architecture:** Saved transcripts are stored encrypted on-device in `LocalDbService` (32-byte random key `zip_captions_transcription` in `localStorage` via `POST /v1/user/dbToken`) and are never uploaded to Zip Solutions servers. Browser Translator API translations are not saved to transcripts.
- **Peer-to-Peer Broadcast & Direct OBS Integration:** Live Broadcast captions stream host-to-viewer over WebRTC (`PeerJS` DataConnection); the `signal` server stores zero captions (60 min default in-memory TTL). OBS captions transmit CEA-608 directly via `obs-websocket-js` to the user’s configured IP/port (typically `127.0.0.1`).
- **Zero Ad-Tech / Tracking Surface:** No Google Analytics, GTM, Mixpanel, Hotjar, advertising pixels, or third-party ad networks exist in `zipcaptions.app` or `zipsolutions.org`.
- **Minimal Data Schema & Delegated Auth:** Optional accounts store only essential fields (`id`, `primaryEmail`, `createdAt`, optional OAuth IDs, `syncUiSettings`, `creditBalance`) and delegate authentication to Google, Microsoft, or Patreon OAuth.
- **Self-Service Deletion:** Authenticated users can trigger `DELETE /user/profile/:id` directly to delete their User profile, UI settings, and room/session metadata.
- **Open-Source Transparency:** Core Zip Captions source code is published publicly under GNU GPL-3.0 (`https://github.com/jptrsn/zip-captions`) for independent security and privacy inspection.
- **Bot & Abuse Protection:** Voluntary intake forms on `zipsolutions.org` use Cloudflare Turnstile (not used inside Zip Captions).

---

## Annex III — Authorized Sub-Processors & Browser Speech Carve-Out

| Service / Provider | Role | Data Touched | Location / Control |
| --- | --- | --- | --- |
| Browser Speech Recognition Vendors (Google Chrome, Apple Safari, Microsoft Edge) | Default free speech-to-text (Web Speech API) | Transient microphone audio converted into text | Browser vendor cloud infrastructure — **outside Zip Solutions’ DPA control** (governed by vendor terms) |
| Microsoft Azure Cognitive Services | Optional paid AI speech-to-text (when enabled) | Transient audio stream sent for recognition | United States region (`AZURE_SPEECH_REGION`) |
| Application & Database Hosting (US Cloud / MongoDB / `signal` / Vercel) | Website hosting, Zip Captions API, MongoDB storage, optional minimal account/credit records, P2P signaling metadata (no captions stored) | Minimal account fields (if signed in), `UiSettings`, credit ledgers, and short-lived room/peer signaling IDs | United States |
| Google & Microsoft OAuth (Optional) | Optional single sign-on authentication | Account email and OAuth identifier (`googleId` / `msId`) | United States / global provider infrastructure |
| Patreon (Optional Supporter Billing) | Optional individual paid AI tier billing and credit sync | Supporter email, tier status, and OAuth refresh token when linked | United States (Patreon privacy terms apply) |
| Google Forms & Cloudflare Turnstile (`zipsolutions.org` forms only) | Spam protection and intake for voluntary inquiries/quotes | Submitted contact name, email, organization, phone (optional), message | United States / Cloudflare global edge (not used in Zip Captions) |

---

## Signatures

**Applicable Frameworks (check all that apply):**
- [ ] Quebec Law 25 (*Loi 25*)
- [ ] Canada FIPPA / MFIPPA / Provincial Privacy Statute
- [ ] United States FERPA / Student Data Privacy
- [ ] EU / UK GDPR (attach SCC request if needed)

### For the Institution (Controller / Public Body / LEA)
- Legal Name: `______________________________________________`
- Authorized Signatory Name: `______________________________________________`
- Title: `______________________________________________`
- Email: `______________________________________________`
- Signature: `______________________________________________`
- Date: `______________________`

### For Solutions Zip / Zip Solutions (Processor / Service Provider)
- Signatory Name: **Chris Webb**
- Title: **CEO & Co-Founder, Designated Privacy Officer**
- Email: `data-privacy@zipsolutions.org`
- Address: 701 Rue De La Colline, Pincourt, Quebec J7W 0H2, Canada
- Signature: `______________________________________________`
- Date: `______________________`

*Return completed copies to `data-privacy@zipsolutions.org` for countersignature.*
