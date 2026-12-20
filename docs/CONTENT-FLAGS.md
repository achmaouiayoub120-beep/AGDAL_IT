# Contenus à valider avant mise en ligne (`CONTENT-FLAGS`)

> Mis à jour le 19 décembre 2026 après l'étape 1 du chantier V2 (corrections de vérité et de contenu).

## 1. Éléments corrigés à l'étape 1

| Élément initial | Correction appliquée | Statut |
|---|---|---|
| « Support 24/7 » / « Support réactif 24/7 » | Remplacé par « Support à délais contractuels : 4 h ouvrées (Essentiel), 1 h (Premium) » | Corrigé |
| « Performance garantie » | Remplacé par « Performance mesurée, preuve chaque mois » | Corrigé |
| « 100% Engagement Qualité » | Remplacé par « Engagement de moyens et de délais » | Corrigé |
| « 100% Conformité & Sécurité » (dashboard) | Remplacé par « Indice de résilience 72/100 » (donnée de démonstration) | Corrigé |
| « +5 ans d'expertise » / « 5+ Années d'expérience » | Remplacé par les repères « 6 associés · 4 offres · 1 contrat unique » | Corrigé |
| « Audit & Pentest » / « Tests d'intrusion » | Aligné : scan non intrusif ; tests d'intrusion uniquement sur autorisation écrite et périmètre défini | Corrigé |
| « Conseils certifiés et fiables » | Remplacé par « Conseils sourcés et vérifiables » | Corrigé |
| « Fondée par une équipe d'experts » | Remplacé par « Fondée par six étudiants en Cybersécurité et Technologies Cloud (EST Sidi Bennour) » | Corrigé |
| « Leader de la confiance numérique au Maroc » | Remplacé par « Notre ambition : devenir la référence de la cyber-infrastructure de proximité pour les PME marocaines » | Corrigé |
| « Développeur Senior » | Remplacé par « Développement & Intégration » | Corrigé |
| 8 logos « technologies maîtrisées » | Seules les technologies `practiced: true` sont affichées : Linux, VMware, Docker | Corrigé |
| Téléphone et réseaux sociaux de maquette | Masqués par défaut via `contact.verified.phone = false` et `contact.verified.social = false` | Corrigé |
| Marqueur carte sur El Jadida | Repositionné sur Sidi Bennour, province d'El Jadida — libellé « à confirmer » | Corrigé |
| Espace Client démo non signalé | Bandeau permanent « Environnement de démonstration — données fictives » | Corrigé |
| Description d'article tronquée par `...` | Excerpts complètes, sans suspension | Corrigé |
| Article « 10 bonnes pratiques » n'en listait que 3 | Les 10 pratiques sont désormais listées | Corrigé |
| Modèle matériel + installation absent | BabInfra enrichi : packs Sour/Borj/Qasr Infra, AGDAL Lab, commande ferme, acompte 50 %, recette signée | Corrigé |
| Tarifs AGDAL Care incomplets | Formules Essentiel 1 200 / Pro 2 500 / Premium 5 000 DH/mois ajoutées | Corrigé |

## 2. Éléments encore à confirmer par l'équipe

| Élément | Drapeau / emplacement | Action attendue |
|---|---|---|
| Téléphone professionnel | `SITE_CONFIG.contact.verified.phone` (`src/content/site.ts`) | Confirmer le numéro puis passer le drapeau à `true` |
| Réseaux sociaux réels (LinkedIn, GitHub, YouTube, X) | `SITE_CONFIG.contact.verified.social` + `SITE_CONFIG.social` | Renseigner les URL réelles puis passer le drapeau à `true` |
| Adresse postale et point GPS exacts | `SITE_CONFIG.contact.addressLines` / `coordinates` | Confirmer l'adresse de domiciliation et le point GPS |
| Email de contact | `SITE_CONFIG.contact.verified.email` | Confirmer la boîte `contact@agdal-it.ma` |
| Photos réelles de l'équipe | `/public/assets/team-01.jpg` à `team-06.jpg` | Remplacer par des portraits réels, cadrage uniforme, avec consentement |
| Liens LinkedIn/GitHub des membres | `ABOUT_CONTENT.teamSection.members` | Ajouter uniquement les profils existants |
| Fonctions définitives des 6 membres | `ABOUT_CONTENT.teamSection.members` | Valider collectivement les intitulés |
| Statuts du Trust Center | Page `/trust-center` à créer (étape 4) | Mettre à jour les pastilles `En place` / `En cours` / `Planifié` |
| URL vidéo de présentation | `SITE_CONFIG.videoUrl` | Fournir le fichier ou l'URL définitive |
| PDF du Business Plan | `public/docs/AGDAL_IT_Business_Plan.pdf` (étape 4) | Déposer la version validée pour `/dossier` |
| Sources externes et chiffres | `/content/sources.ts` (étape 4) | Vérifier les liens S1–S22 avant publication |
| Validation juridique loi 09-08 / CNDP | Pages légales | Faire relire les mentions et la politique de confidentialité |
| Tarifs AGDAL Care et packs BabInfra | `src/content/v2.ts` (`CARE_TIERS`, `INFRA_PACKS`, `ACADEMY_OFFER`) | Confirmer les montants HT, le contenu exact des formules et les SLA avant signature commerciale |
| Contenu AGDAL Academy | `ACADEMY_OFFER` | Valider les formats, durées et le lancement N+2 (objectif) |
| Références S1, S2, S12, S15, S16 | `src/content/sources.ts` (`verified: false`) | Retrouver les URL primaires ou retirer la mention ; la page `/sources` les affiche déjà comme « À confirmer » |
| Slogan et chiffres du Trust Center | `TRUST_ITEMS` | Mettre à jour les statuts « En cours » / « Planifié » au fur et à mesure |
| Business Plan PDF public | `public/docs/AGDAL_IT_Business_Plan.pdf` | Vérifier qu'aucune donnée personnelle ou financière sensible ne doit être retirée avant diffusion publique |
| Mode jury (`/presentation`) | `PRESENTATION_SLIDES` | Relire le script oral, notamment les formulations « objectif » et l'absence de certification |

## 3. Règles de rédaction à respecter pour la suite

- Aucune promesse absolue : « sécurité à 100 % », « zéro incident », « 24/7 », « certifié » sans certificat, « partenaire officiel » sans accord, « leader », « n°1 » sont interdits.
- Les projections sont étiquetées « objectif » ; les estimations de presse « ordre de grandeur ».
- Tout chiffre affiché porte une source cliquable ou une infobulle.
- Aucun usage de données issues d'une fuite (cas CNSS) n'est autorisé.
- Un test d'intrusion n'est jamais présenté sans la mention « autorisation écrite et périmètre défini ».
