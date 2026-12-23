# Entente de traitement des données et de protection des renseignements personnels des élèves (Modèle DPA / SDPA)

**Service :** Zip Captions (`https://zipcaptions.app`) et outils navigateur connexes de Solutions Zip
**Fournisseur / Sous-traitant :** Solutions Zip (faisant affaire sous **Zip Solutions**)
**Version du modèle :** 20 décembre 2026
**Statut :** Modèle standard pour révision institutionnelle — ne constitue pas un avis juridique formel. Les exemplaires pour contre-signature peuvent être envoyés à `data-privacy@zipsolutions.org`. Solutions Zip peut également examiner les formulaires standards de votre établissement ou centre de services scolaire.

---

## Parties et coordonnées clés

- **Fournisseur de services / Sous-traitant :** Solutions Zip (Zip Solutions)
  - Adresse : 701 Rue De La Colline, Pincourt, Québec J7W 0H2, Canada
  - Responsable de la protection des renseignements personnels (Loi 25) : **Chris Webb**, PDG et cofondateur (`data-privacy@zipsolutions.org`)
  - Représentant RGPD au Royaume-Uni : **Phillip Webb**, représentant au Royaume-Uni (`phil@zipcaptions.app`), 1 Middy Close, Mendlesham, Suffolk IP14 5TN, Angleterre
  - Région principale d’hébergement (API, base de données, Azure AI optionnel) : **États-Unis**
- **Établissement / Responsable du traitement (centre de services scolaire, université, organisme public ou district) :**
  - Dénomination légale : `______________________________________________`
  - Adresse postale : `______________________________________________`
  - Personne-ressource TI / confidentialité et courriel : `______________________________________________`
  - Date d’entrée en vigueur : `______________________________________________`

---

## Options de déploiement

Cochez le mode de déploiement applicable à la présente entente :

- [ ] **Option A — Déploiement anonyme en classe (aucun compte élève — recommandé par défaut) :** Les enseignants et les élèves utilisent Zip Captions sur `https://zipcaptions.app` sans connexion, sans compte élève, sans mot de passe et sans courriel élève. Les transcriptions sauvegardées sont chiffrées localement sur l’appareil (`LocalDbService`) et jamais téléversées. La traduction en direct sur l’appareil (Chrome 138+ / Edge 148+ sur ordinateur) s’exécute localement via l’API Browser Translator et n’est pas enregistrée dans les transcriptions. Les sous-titres Broadcast circulent de pair à pair via WebRTC (`PeerJS`).
- [ ] **Option B — Comptes enseignants / institutionnels connectés et Azure AI optionnel :** Le personnel autorisé crée des comptes optionnels (champs minimaux : `id`, `primaryEmail`, `createdAt`, identifiants OAuth optionnels, `syncUiSettings`, `creditBalance`) et/ou active la reconnaissance vocale optionnelle Microsoft Azure Cognitive Services (région États-Unis).

---

## Clauses de l’entente

### 1. Portée, objet et options de déploiement
La présente entente régit le traitement éventuel de renseignements personnels uniquement afin de fournir le sous-titrage en direct, le stockage local chiffré et l’export des transcriptions, la diffusion pair à pair WebRTC (`PeerJS`) par code de salle Broadcast et la traduction locale sur l’appareil via Zip Captions (`https://zipcaptions.app`). Solutions Zip traite les données strictement selon l’option de déploiement sélectionnée ci-dessus.

### 2. Rôles des parties et instructions documentées
Pour tout renseignement personnel traité en vertu de la présente entente, l’établissement agit à titre de **responsable du traitement / organisme public / LEA** et Solutions Zip agit à titre de **sous-traitant / fournisseur de services / School Official**. Solutions Zip traite les renseignements personnels uniquement selon les instructions documentées de l’établissement (y compris la configuration choisie par son personnel autorisé), sauf obligation légale contraire.

### 3. Interdictions fondamentales en matière de confidentialité
Solutions Zip s’engage à **ne jamais** :
- Enregistrer, archiver ou sauvegarder l’audio du microphone sur les serveurs de Solutions Zip.
- Intégrer de réseaux publicitaires, pixels de suivi comportemental, Google Analytics, GTM, Mixpanel ou Hotjar dans Zip Captions ou sur `zipsolutions.org`.
- Vendre, louer, échanger ou monétiser des renseignements personnels ou des transcriptions d’élèves, d’enseignants ou d’établissements.
- Collecter ou utiliser des flux audio ou des transcriptions en direct pour entraîner des modèles d’intelligence artificielle ou d’apprentissage automatique.

### 4. Clauses obligatoires d’impartition — Loi 25 du Québec (Art. 18.3)
Pour les établissements assujettis à la *Loi sur la protection des renseignements personnels dans le secteur privé* ou à la *Loi sur l’accès aux documents des organismes publics et sur la protection des renseignements personnels* (telles que modifiées par la Loi 25) :
- **Mesures de sécurité et confidentialité :** Solutions Zip applique des mesures administratives, techniques et physiques adaptées à la sensibilité des données minimales traitées, limite l’accès au personnel autorisé tenu à la confidentialité et n’utilise les renseignements personnels qu’aux fins de prestation du service.
- **Incidents de confidentialité :** Solutions Zip avise rapidement la personne-ressource désignée par l’établissement lorsqu’elle constate un incident de confidentialité impliquant des renseignements personnels sous son contrôle, collabore à l’évaluation du risque de préjudice sérieux et tient un registre des incidents.
- **Divulgation de transfert hors Québec (EFVP / PIA) :** Solutions Zip divulgue explicitement que son API principale, sa base de données et sa région optionnelle Microsoft Azure Cognitive Services (`AZURE_SPEECH_REGION`) sont hébergées aux **États-Unis**. L’établissement doit consigner ce transfert dans son évaluation des facteurs relatifs à la vie privée (EFVP / PIA).
- **Destruction en fin de contrat :** Sur demande écrite ou à la résiliation de l’entente, Solutions Zip détruit ou restitue tout dossier de compte optionnel sous son contrôle conformément à la section 9.

### 5. Clauses canadiennes — secteur public et éducation (FIPPA / MFIPPA)
Pour les conseils scolaires, collèges, universités et organismes publics canadiens assujettis à la FIPPA, la MFIPPA ou une loi provinciale équivalente :
- En **Option A (mode anonyme)**, Solutions Zip ne collecte, ne crée et ne conserve aucun renseignement personnel d’élève.
- Comme l’API, la base de données et le moteur Azure AI optionnel sont hébergés aux **États-Unis**, et que l’API Web Speech des navigateurs transmet de manière transitoire l’audio vers le nuage du fournisseur de navigateur hors du contrôle DPA de Solutions Zip, l’établissement peut utiliser les annexes I et III pour compléter son évaluation PIA.

### 6. Clauses américaines en éducation (FERPA, COPPA et principes SOPIPA)
Pour les écoles, districts et établissements américains assujettis à la FERPA (20 U.S.C. § 1232g ; 34 CFR Part 99) :
- **Désignation « School Official » :** Dans la mesure où Solutions Zip reçoit des dossiers éducatifs en vertu de l’Option B, Solutions Zip agit à titre de « school official » ayant un intérêt éducatif légitime au sens de **34 CFR § 99.31(a)(1)(i)(B)**, demeure sous le **contrôle direct** de l’établissement quant à l’utilisation et la conservation de ces dossiers et ne procède à aucune redivulgation non autorisée.
- **Aucun compte élève requis :** En Option A, aucun compte élève, courriel ni profil n’est exigé par Solutions Zip.
- **Absence de publicité ciblée ou profilage :** Conformément aux principes COPPA et SOPIPA, toute publicité comportementale, analytique publicitaire ou profilage commercial est exclu des flux élèves.

### 7. Clauses RGPD / UK GDPR (Art. 28, Art. 32, Art. 33)
Pour les établissements assujettis au RGPD européen ou au UK GDPR :
- **Obligations du sous-traitant (Art. 28) :** Solutions Zip traite les données uniquement sur instructions documentées, assure la confidentialité du personnel, met en place des mesures techniques et organisationnelles appropriées (Art. 32 ; Annexe II) et assiste l’établissement pour les demandes d’exercice de droits (accès, rectification, effacement, portabilité, limitation, opposition).
- **Notification de violation (Art. 33) :** Solutions Zip avise l’établissement sans délai excessif (objectif de **72 heures**) après avoir pris connaissance d’une violation admissible de données personnelles.
- **Sous-traitants ultérieurs :** La liste des sous-traitants autorisés figure à l’Annexe III. Solutions Zip informe l’établissement à l’avance avant d’ajouter tout nouveau sous-traitant traitant des données de compte ou d’IA vocale optionnelles.
- **Transferts internationaux et représentant :** Les clauses contractuelles types (SCC UE / UK IDTA) sont intégrées sur demande écrite à `data-privacy@zipsolutions.org`. Représentant au Royaume-Uni : Phillip Webb (`phil@zipcaptions.app`).

### 8. Réponse aux incidents de confidentialité et violations de sécurité
En cas d’incident de sécurité ou de confidentialité confirmé touchant des renseignements personnels sous son contrôle, Solutions Zip :
1. Confine l’incident et mène l’enquête immédiatement sous la direction de Chris Webb (responsable désigné, `data-privacy@zipsolutions.org`).
2. Notifie la personne-ressource principale de l’établissement sans délai excessif (objectif de 72 heures pour le RGPD et rapidement selon la Loi 25 / FIPPA / FERPA).
3. Transmet les faits connus sur la portée, les catégories de données touchées, les mesures correctives et les actions recommandées afin d’appuyer les avis réglementaires (notamment auprès de la CAI au Québec ou d’une autorité de contrôle).

### 9. Restitution, suppression et portabilité à la fin de l’entente
Les utilisateurs connectés peuvent supprimer eux-mêmes leur profil dans `zipcaptions.app` (`DELETE /user/profile/:id`), retirant immédiatement l’enregistrement utilisateur, les réglages d’interface synchronisés et les informations de session/salle. À la fin de l’entente ou sur demande écrite à `data-privacy@zipsolutions.org`, Solutions Zip :
- Fournit une copie d’exportation des données de compte optionnelles détenues pour les utilisateurs autorisés de l’établissement (sous réserve de vérification d’identité).
- Supprime ou anonymise les dossiers de compte restants (les dossiers `Supporter` supprimés expirent via un TTL MongoDB de 365 jours ; `Expenditure` et `CreditAdd` n’ont aucun TTL automatique et sont purgés ou anonymisés sauf obligation comptable ou fiscale stricte).
- Confirme l’exécution par écrit sur demande.

### 10. Durée, préséance et exemplaires
La présente entente prend effet à la date d’entrée en vigueur après signature des deux parties et demeure valide tant que l’établissement utilise Zip Captions dans ce cadre (sauf résiliation par l’une des parties avec préavis écrit de 30 jours). En cas de divergence entre cette entente et les conditions générales d’utilisation quant à la protection des renseignements personnels, la présente entente prévaut. Les signatures électroniques et exemplaires multiples sont valides et exécutoires.

---

## Annexe I — Détails du traitement et calendrier de conservation

| Catégorie de données | Durée de conservation | Base légale (RGPD) | Suppression / export |
| --- | --- | --- | --- |
| Audio du microphone (API Web Speech ou Azure AI optionnel) | 0 seconde sur les serveurs de Solutions Zip (diffusion transitoire uniquement) | Exécution du service / autorisation micro dans le navigateur | Aucune donnée stockée chez Solutions Zip |
| Transcriptions locales et traductions (`LocalDbService` / API Browser Translator) | Chiffrées sur l’appareil dans `LocalDbService` jusqu’à suppression ou effacement du navigateur (export `.txt`/`.srt`/`.vtt`). Traduction non enregistrée dans les transcriptions. | Traitement local déclenché par l’utilisateur | Supprimer les transcriptions sauvegardées ou effacer le stockage du navigateur / les fichiers locaux |
| Métadonnées de signalisation Broadcast (P2P via `PeerJS`) | `BroadcastSession` et `SocketConnection` : TTL MongoDB 1 jour. `OwnerRoom` non statique : 1 jour (salles statiques conservées jusqu’à suppression). Cache mémoire `signal` : TTL 60 min par défaut. Aucun sous-titre stocké côté serveur. | Exécution de la fonction de diffusion (Art. 6(1)(b)) | Expire via TTL ou suppression de la salle/du compte |
| Compte utilisateur optionnel et réglages (`User`, `UiSettings`) | Conservés dans MongoDB tant que le compte demeure actif (`pipContent` et `obsFeed` locaux exclus) | Exécution du contrat (Art. 6(1)(b)) / Consentement (Art. 6(1)(a)) | `DELETE /user/profile/:id` ou courriel à `data-privacy@zipsolutions.org` |
| Dossiers optionnels Patreon `Supporter`, `CreditAdd` et `Expenditure` | `Supporter` supprimés : TTL MongoDB 365 jours (`deletedAt`). Aucun TTL automatique sur `Expenditure` ni `CreditAdd`. | Exécution du contrat (Art. 6(1)(b)) / Obligation légale (Art. 6(1)(c)) | Courriel à `data-privacy@zipsolutions.org` pour copie, anonymisation ou suppression |
| Journal d’événement de suppression (`AppEvent`) | Enregistrement anonymisé (`type: 'account_deleted'`, `timestamp`, motif facultatif en texte libre) sans `userId` ; aucun TTL | Intérêt légitime / fiabilité et audit des suppressions (Art. 6(1)(f)) | Non relié à un ID utilisateur (aucune donnée personnelle dans le motif facultatif) |
| Formulaires de contact et devis sur `zipsolutions.org` | Conservés le temps de répondre, émettre un devis/BC ou exécuter le contrat | Consentement (Art. 6(1)(a)) / Mesures précontractuelles (Art. 6(1)(b)) | Courriel à `data-privacy@zipsolutions.org` pour retrait |

---

## Annexe II — Mesures techniques et organisationnelles de sécurité (TOMs)

- **Chiffrement en transit :** Tout trafic web, flux OAuth, appel API et relais WebSocket Broadcast utilise HTTPS/TLS.
- **Architecture locale-d’abord chiffrée :** Les transcriptions sauvegardées sont stockées chiffrées sur l’appareil dans `LocalDbService` (clé aléatoire 32 octets `zip_captions_transcription` dans `localStorage` via `POST /v1/user/dbToken`) et jamais téléversées. Les traductions de l’API Browser Translator ne sont pas enregistrées dans les transcriptions.
- **Diffusion pair à pair et cible OBS directe :** Les sous-titres Broadcast circulent de pair à pair via WebRTC (`PeerJS` DataConnection) ; le serveur `signal` ne stocke aucun sous-titre (TTL mémoire 60 min par défaut). OBS reçoit le CEA-608 directement via `obs-websocket-js` sur l’IP/port configuré (généralement `127.0.0.1`).
- **Zéro publicité ni traceur :** Aucun script Google Analytics, GTM, Mixpanel, Hotjar, pixel publicitaire ou réseau d’annonces dans `zipcaptions.app` ni sur `zipsolutions.org`.
- **Schéma minimal et authentification déléguée :** Les comptes optionnels ne stockent que les champs essentiels (`id`, `primaryEmail`, `createdAt`, identifiants OAuth optionnels, `syncUiSettings`, `creditBalance`) et délèguent l’authentification à Google, Microsoft ou Patreon OAuth.
- **Suppression libre-service :** Les utilisateurs connectés peuvent déclencher `DELETE /user/profile/:id` pour supprimer profil, réglages et métadonnées de session/salle.
- **Transparence open source :** Le code source principal de Zip Captions est publié sous licence GNU GPL-3.0 (`https://github.com/jptrsn/zip-captions`) pour audit indépendant.
- **Protection antipourriel :** Les formulaires volontaires de `zipsolutions.org` utilisent Cloudflare Turnstile (non utilisé dans Zip Captions).

---

## Annexe III — Sous-traitants autorisés et précision sur les navigateurs

| Service / Fournisseur | Rôle | Données touchées | Emplacement / Contrôle |
| --- | --- | --- | --- |
| Fournisseurs de reconnaissance vocale des navigateurs (Google Chrome, Apple Safari, Microsoft Edge) | Reconnaissance vocale gratuite par défaut (API Web Speech) | Audio micro transitoire converti en texte | Nuage du fournisseur de navigateur — **hors du contrôle DPA de Solutions Zip** |
| Microsoft Azure Cognitive Services | Moteur IA payant optionnel (si activé) | Flux audio transitoire envoyé pour reconnaissance | Région États-Unis (`AZURE_SPEECH_REGION`) |
| Hébergement applicatif et base de données (nuage É.-U. / MongoDB / `signal` / Vercel) | Hébergement site, API Zip Captions, MongoDB, comptes/crédits minimaux optionnels et signalisation P2P (aucun sous-titre stocké) | Champs de compte minimaux (si connecté), `UiSettings`, journaux de crédits et IDs de signalisation éphémères | États-Unis |
| Google et Microsoft OAuth (optionnel) | Authentification unique optionnelle | Courriel du compte et identifiant OAuth (`googleId` / `msId`) | États-Unis / infrastructure mondiale |
| Patreon (facturation optionnelle) | Gestion optionnelle des paliers IA individuels et crédits | Courriel, niveau d’abonnement et jeton OAuth si relié | États-Unis (conditions Patreon applicables) |
| Google Forms et Cloudflare Turnstile (formulaires `zipsolutions.org` seulement) | Protection antipourriel et réception des demandes/devis | Nom, courriel, organisation, téléphone (optionnel), message | États-Unis / réseau Cloudflare (non utilisé dans Zip Captions) |

---

## Signatures

**Cadres applicables (cochez tout ce qui s’applique) :**
- [ ] Loi 25 du Québec
- [ ] FIPPA / MFIPPA / loi provinciale canadienne
- [ ] FERPA (États-Unis)
- [ ] RGPD / UK GDPR (demande SCC sur besoin)

### Pour l’établissement (responsable du traitement / organisme public)
- Dénomination légale : `______________________________________________`
- Nom du signataire autorisé : `______________________________________________`
- Titre : `______________________________________________`
- Courriel : `______________________________________________`
- Signature : `______________________________________________`
- Date : `______________________`

### Pour Solutions Zip / Zip Solutions (sous-traitant / fournisseur)
- Nom du signataire : **Chris Webb**
- Titre : **PDG et cofondateur, responsable de la protection des renseignements personnels**
- Courriel : `data-privacy@zipsolutions.org`
- Adresse : 701 Rue De La Colline, Pincourt, Québec J7W 0H2, Canada
- Signature : `______________________________________________`
- Date : `______________________`

*Retournez l’exemplaire complété à `data-privacy@zipsolutions.org` pour contre-signature.*
