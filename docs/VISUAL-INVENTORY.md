# Inventaire Visuel des 8 Maquettes — AGDAL IT

> Document produit à l'étape (0) à partir de l'inspection directe des 8 maquettes (`maquette/*.png`), du logo officiel (`WhatsApp Image 2026-12-14 at 14.49.08.jpeg`) et du dossier Business Plan (`AGDAL IT — Business Plan 2026–2027.pdf`, `AGDAL IT.pdf`).

## Palette mesurée (échantillonnage direct sur maquettes)

- Fond profond (`--bg-0`) : `#000814` / `#000C1F`
- Fond hero (`--bg-1`) : `#021328` / `#03162D`
- Fond cartes / bandeaux (`--bg-2` / `--card`) : `#061326` / `#081528` (avec glassmorphism `backdrop-filter: blur(14px)` et bordure `rgba(255,255,255,0.14)` ou liseré or `rgba(214,168,73,0.35)`)
- Sidebar dashboard (`--dash-sidebar`) : `#010E23`
- Or clair / dégradé / accent (`--gold-1`, `--gold-2`, `--gold-3`) : `#FFD879`, `#F0BE5C` / `#E6A64B`, `#DA993A`
- Bleu électrique / cyber (`--blue-1`, `--blue-2`) : `#5BB8FF`, `#168BFF` / `#2F80FF`

---

## Mapping Maquettes → Routes

| Fichier maquette source | Référence normalisée | Résolution | Route principale (FR) | Alias / redirection |
|---|---|---|---|---|
| `ChatGPT Image Dec 16, 2026, 07_17_41 PM.png` | `ref-01-home.png` | 1536×1024 | `/` | — |
| `ChatGPT Image Dec 16, 2026, 07_18_00 PM.png` | `ref-02-a-propos.png` | 1672×941 | `/a-propos` | `/about` |
| `ChatGPT Image Dec 16, 2026, 07_18_10 PM.png` | `ref-03-solutions.png` | 1672×941 | `/solutions` (+ `/solutions/[slug]`) | — |
| `ChatGPT Image Dec 16, 2026, 07_18_18 PM.png` | `ref-04-expertises.png` | 1672×941 | `/expertises` | — |
| `ChatGPT Image Dec 16, 2026, 07_18_26 PM.png` | `ref-05-etudes-conseils.png` | 1672×941 | `/etudes-conseils` (+ `/etudes-conseils/[slug]`) | `/ressources` |
| `ChatGPT Image Dec 16, 2026, 07_18_35 PM.png` | `ref-06-contact.png` | 1672×941 | `/contact` | — |
| `ChatGPT Image Dec 16, 2026, 07_18_55 PM.png` | `ref-07-login.png` | 1672×941 | `/espace-client/login` | `/client/login` |
| `ChatGPT Image Dec 16, 2026, 07_18_46 PM.png` | `ref-08-dashboard.png` | 1672×941 | `/espace-client` | `/client/dashboard` |

Pages supplémentaires du portail client (même design system que `ref-08-dashboard.png`) :
`/espace-client/tickets`, `/espace-client/services`, `/espace-client/factures`, `/espace-client/contrats`, `/espace-client/rapports`, `/espace-client/support`, `/espace-client/parametres` (avec redirections `/client/*`).

---

## Inventaire détaillé par maquette

### 1. `ref-01-home.png` — Accueil (`/` · 1536×1024)
- **Navbar** : Logo AGDAL IT (bouclier crénelé + circuit + « AGDAL IT » avec « IT » en or + *La confiance comme infrastructure.*), liens `Accueil` (actif souligné or), `À propos`, `Nos Solutions ▾`, `Expertises ▾` (normalisé depuis « Notre Expertise ▾ »), `Études & Conseils` (normalisé depuis « Études & Conseil »), `Contact`, CTA contour or `Espace Client →` (icône casque/support).
- **Hero** : Pastille `● Votre partenaire IT au Maroc` ; H1 `La confiance comme` **`infrastructure.`** ; texte `AGDAL IT accompagne les PME marocaines avec des solutions innovantes en cybersécurité, cloud et infrastructure.` ; bouton or `Découvrir nos solutions →` + bouton vidéo `▶ Voir la vidéo` ; 3 indicateurs (`Sécurité renforcée | Performance garantie | Accompagnement de proximité`) ; visuel droit : kasbah illuminée au crépuscule, bouclier holographique bleu avec emblème AGDAL IT et anneaux orbitaux, courbe or lumineuse, pastille `📍 El Jadida, Maroc / Lancement & développement`.
- **Section Nos Solutions** : Eyebrow `NOS SOLUTIONS` + filet or ; H2 `Une offre complète pour votre` **`entreprise`** ; texte ; bouton contour `Voir toutes nos solutions →` ; 4 cartes avec image, icône or et `En savoir plus →` : `BabScan` (Diagnostic & Cybersécurité), `BabInfra` (Cloud & Infrastructure), `AGDAL Care` (Support & Maintenance), `AGDAL Academy` (Formation & Sensibilisation).
- **Bandeau Chiffres** : `380K+` Entreprises au Maroc · `144M$` Marché Cyber (2025) · `160+` Projets annuels (2031) · `100%` Engagement Qualité · phrase manuscrite **`Innover aujourd'hui, protéger demain.`**
- **Section À propos** : Photo du lobby avec logo mural `AGDAL IT` et arc or ; eyebrow `À PROPOS D’AGDAL IT` ; H2 `Un partenaire de confiance pour une` **`transformation digitale réussie.`** ; texte ; bouton contour `En savoir plus →` ; 4 items à droite (`Expertise locale`, `Solutions innovantes`, `Accompagnement durable`, `Vision africaine`) ; skyline marocaine en filet or en bas à droite.

### 2. `ref-02-a-propos.png` — À propos (`/a-propos` · 1672×941)
- **Navbar** : `À propos` actif. Zellige haut-gauche.
- **Hero** : Filet vertical or + eyebrow `À PROPOS` ; H1 `AGDAL` **`IT`** ; sous-titre `Plus qu’un prestataire,` **`un partenaire de confiance.`** ; texte (« transformation » en or) ; bouton or `Découvrir notre histoire →` + `▶ Voir notre vidéo` ; à droite : bâtiment vitré de nuit avec enseigne lumineuse `AGDAL IT`, palmier, courbe or et zellige bas droite.
- **Notre Équipe** : Eyebrow `Notre Équipe` + filet or ; H2 `Une équipe d’experts au service de` **`votre réussite.`** ; texte ; bouton contour `Rencontrer l’équipe →` ; skyline or en fond. 6 cartes portrait strictement uniformes (photo, nom, rôle, icônes LinkedIn & GitHub) : Ayoub Achmaoui (`Chef de Projet`), Amira Dolf (`Responsable Sécurité`), Aicha El Mahdaoui (`Responsable Cloud`), Widad El Gharzaz (`Développeur Senior`), Moadh Elkamel (`Architecte Réseau`), Abdelhamid Chagdaly (`Responsable Support`).
- **Bandeau Bas** : Visuel main + bouclier cadenas bleu à gauche ; `Notre Mission` · `Notre Vision` · `Nos Valeurs` (`Innovation • Proximité • Engagement • Excellence`) ; 3 KPI à droite : `380K+` Entreprises au Maroc · `100%` Engagement Qualité · `5+` Années d’expérience (⚑).

### 3. `ref-03-solutions.png` — Nos Solutions (`/solutions` · 1672×941)
- **Navbar** : `Nos Solutions ▾` actif. Zellige haut-gauche.
- **Hero** : Eyebrow `NOS SOLUTIONS` + filet or ; H1 `Des solutions complètes pour une entreprise` **`plus sûre, plus performante.`** ; texte ; `Découvrir nos solutions →` + `▶ Voir la présentation` ; à droite : opérateur de dos (`AGDAL IT`) face à 3 écrans, hologrammes (bouclier-cadenas, nuage ↑, serveurs) et kasbah.
- **4 cartes détaillées** : `BabScan`, `BabInfra`, `AGDAL Care`, `AGDAL Academy` (icône or en haut à gauche, visuel à droite, sous-titre, description, 3 coches or, `En savoir plus →` avec cercle or).
- **Bandeau Bas** : Skyline bas-gauche ; phrase manuscrite **`Innover aujourd'hui, protéger demain. —`** ; 4 KPI (`380K+`, `144M$`, `160+`, `100%`) ; bouton contour `Parlons de votre projet →` ; zellige bas-droite.

### 4. `ref-04-expertises.png` — Expertises (`/expertises` · 1672×941)
- **Navbar** : `Expertises ▾` actif. Zellige haut-gauche.
- **Hero** : Eyebrow `EXPERTISES & TECHNOLOGIES` + filet or ; H1 `Une expertise complète pour un numérique` **`sécurisé.`** ; texte ; `Découvrir notre expertise →` + `▶ Voir notre savoir-faire` ; à droite : ingénieur de dos (`AGDAL IT`) touchant des écrans holographiques + globe Afrique/Maroc + kasbah.
- **4 piliers** : `Cybersécurité`, `Cloud & Infrastructure`, `Réseaux & Connectivité`, `Services Managés` (icône or, image, phrase d'accroche, 3 coches or, `En savoir plus →`).
- **Bandeau Technologies** : `Nos technologies de référence` | `Microsoft Azure`, `aws`, `vmware`, `docker`, `Linux`, `FORTINET`, `CISCO`, `paloalto` | badge `Qualité & Conformité` (⚑ mention indicative).
- **Bas** : Photo du bâtiment de nuit à gauche ; eyebrow `POURQUOI CHOISIR AGDAL IT ?` ; H2 `Une approche globale, un` **`partenaire de confiance.`** ; texte ; 4 KPI (`+5 ans` d’expertise, `100%` Engagement, `Maroc` Proximité locale, `Excellence` Qualité de service) ; bouton or `Nous contacter →` ; zellige bas-droite.

### 5. `ref-05-etudes-conseils.png` — Études & Conseils (`/etudes-conseils` · 1672×941)
- **Navbar** : `Études & Conseils` actif. Zellige haut-gauche.
- **Hero** : Eyebrow `ÉTUDES & CONSEILS` + filet or ; H1 `Informez-vous. Anticipez. Prenez une` **`longueur d’avance.`** ; texte ; `Explorer nos ressources →` + `▶ Voir notre expertise` ; à droite : laptop dashboard + 4 livres (`Cybersécurité`, `Cloud Computing`, `Transformation Digitale`, `Stratégie IT`) + mug `AGDAL IT` + kasbah.
- **Articles & Colonne droite** : Barre verticale or + `Nos Articles &` **`Ressources`** + lien `Voir tous les articles →` ; 4 cartes articles (`Cybersécurité`, `Cloud`, `Conseils`, `Bulletin` — `Bulletin du Gardien #1`) ; à droite : carte `Restez informé` (newsletter avec email + flèche or) + carte `AGDAL Academy` avec photo (`Découvrir la formation →`).
- **Bandeau Avantages** : `Expertise locale au Maroc` · `Conseils certifiés et fiables` · `Accompagnement personnalisé` · `Support réactif 24/7` (⚑).
- **Pied** : Citation manuscrite `« Une connaissance partagée pour une` **`entreprise plus sûre.`** `»` + kasbah panoramique + bouton or `Nous contacter →` + zellige bas-droite.

### 6. `ref-06-contact.png` — Contact (`/contact` · 1672×941)
- **Navbar** : `Contact` actif. Zellige haut-gauche.
- **Hero** : Eyebrow `CONTACTEZ-NOUS` + filet or ; H1 `Parlons de votre projet` **`ensemble.`** ; texte ; 3 réassurances (`Réponse rapide sous 24h`, `Conseil personnalisé`, `Accompagnement de A à Z`) ; à droite : kasbah + grand pin de localisation avec bouclier AGDAL IT + manuscrit `AGDAL IT à vos côtés, à El Jadida et partout au` **`Maroc.`**
- **3 Cartes** : `Nos coordonnées` (Adresse El Jadida / EST Sidi Bennour, Téléphone, Email, Horaires, 4 réseaux sociaux) ; `Demande de devis` (6 champs + case confidentialité + bouton or `Envoyer ma demande ✈`) ; `Notre localisation` (carte El Jadida interactive avec pin `AGDAL IT El Jadida`, `+ / -`, `Voir sur Google Maps →`, photo du bâtiment).
- **Bandeau Bas** : `Une question ? Un conseil ?` + pilules or téléphone & email + manuscrit `Construisons ensemble une infrastructure plus sûre.` + demi-globe lumineux + zellige bas-droite.

### 7. `ref-07-login.png` — Connexion Espace Client (`/espace-client/login` · 1672×941)
- **Layout 2 colonnes** sans navbar publique ; zellige haut-gauche ; kasbah + bouclier-cadenas sur plateforme lumineuse à anneaux or au centre ; skyline or + circuits en bas à droite.
- **Gauche** : Logo AGDAL IT ; H1 `Espace` **`Client`** ; sous-titre `Votre espace sécurisé pour gérer vos services` **`en toute simplicité.`** ; 4 lignes IconTile or (`Suivez vos services et performances`, `Consultez vos factures et contrats`, `Créez et suivez vos tickets de support`, `Accédez à vos solutions (BabScan, BabInfra, AGDAL Care...)`) ; manuscrit `Ensemble, construisons une infrastructure` **`plus sûre.`** + swoosh or ; pied `El Jadida, Maroc | Support 24/7 | Sécurité & Confiance`.
- **Droite (carte verre contour or)** : Logo centré ; `Bon retour !` ; `Connectez-vous à votre espace client` ; input `Adresse email` ; input `Mot de passe` (œil toggle) ; `Se souvenir de moi` ; `Mot de passe oublié ?` ; bouton or `Se connecter →` ; `ou` ; bouton `Se connecter avec Google` ; `Vous n'avez pas de compte ? Contactez-nous`.

### 8. `ref-08-dashboard.png` — Tableau de bord (`/espace-client` · 1672×941)
- **Sidebar (250 px)** : Logo + baseline ; `Tableau de bord` (pilule or active), `Mes Tickets`, `Mes Services`, `Mes Factures`, `Mes Contrats`, `Rapports & Analyses`, `Paramètres`, `Support` ; carte `Besoin d’aide ?` (`Contacter le support →`) ; kasbah illustrée en bas.
- **Topbar** : Recherche (`Rechercher un service, un ticket...`), cloche badge `3`, avatar + `Ayoub Achmaoui` / `Client PME ▾`.
- **Bannière** : `Bienvenue sur votre` **`Espace Client`** `AGDAL IT` ; texte ; `Découvrir nos services →` ; fond data-center + bouclier-cadenas à anneaux or ; manuscrit `Votre partenaire pour une entreprise` **`plus sécurisée.`** ; zellige coin droit.
- **4 KPI** : `3 Services actifs ↑ +1` · `2 Tickets ouverts ↑ 0` · `1 Facture en attente [Voir →]` · `100% Conformité & Sécurité ✔` (⚑).
- **Milieu** : `Mes Tickets Récents` (timeline 3 tickets Résolu / En cours / En attente) + `Mes Services` (4 tuiles BabScan, BabInfra, AGDAL Care, AGDAL Academy).
- **Bas** : `Mes Factures` (3 factures Payée + téléchargement PDF) + `Analyses & Statistiques` (courbe or Jan→Déc, bulle `+32% ↗`, sélecteur `12 derniers mois ▾`) + `Annonces & Actualités` (`Nouveau : Audit de sécurité avancé pour PME`).
- **Footer** : Mini logo + slogan | `Conditions d’utilisation | Politique de confidentialité | Support` | icônes sociales | `— Ensemble, construisons un avenir numérique` **`sécurisé.`**
