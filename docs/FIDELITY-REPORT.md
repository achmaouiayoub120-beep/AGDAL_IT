# Rapport de Fidélité Visuelle & QA — AGDAL IT

Ce document synthétise la vérification visuelle et fonctionnelle réalisée sur les 8 écrans de référence (`/reference/ref-01-home.png` à `/reference/ref-08-dashboard.png`) avec le script `scripts/qa-visual.mjs` (captures Playwright aux résolutions natives `1536×1024` et `1672×941`, rapport HTML généré dans `reference/diff/index.html`).

## 1. Résultats des captures & conformité technique

| Écran | Route | Résolution | Overflow horizontal | Erreurs console | État visuel & fonctionnel |
|---|---|---|---|---|---|
| 01 — Accueil | `/` | `1536×1024` | `false` | `0` | Hero kasbah + bouclier orbital + pastille El Jadida + 4 cartes Solutions + bandeau chiffres + aperçu À propos |
| 02 — À propos | `/a-propos` | `1672×941` | `false` | `0` | Hero immeuble de nuit + filet vertical or + 6 cartes portraits uniformes + Mission/Vision/Valeurs + 3 KPI |
| 03 — Nos Solutions | `/solutions` | `1672×941` | `false` | `0` | Hero opérateur 3 écrans + 4 cartes détaillées (BabScan, BabInfra, AGDAL Care, AGDAL Academy) + bandeau KPI |
| 04 — Expertises | `/expertises` | `1672×941` | `false` | `0` | Hero ingénieur holographique + 4 piliers + bandeau logos vectoriels de technologies + section Pourquoi choisir AGDAL IT |
| 05 — Études & Conseils | `/etudes-conseils` | `1672×941` | `false` | `0` | Hero laptop/livres/mug + 4 articles filtrables + newsletter fonctionnelle + carte AGDAL Academy + citation kasbah |
| 06 — Contact | `/contact` | `1672×941` | `false` | `0` | Hero pin bouclier + 3 cartes (Coordonnées, Formulaire Zod validé, Carte Leaflet interactive El Jadida) + bandeau bas |
| 07 — Connexion Client | `/espace-client/login` | `1672×941` | `false` | `0` | Layout 2 colonnes, bouclier plateforme lumineux, carte verre contour or, Auth démo (`demo@agdal-it.ma`) + Google démo |
| 08 — Tableau de bord | `/espace-client` | `1672×941` | `false` | `0` | Sidebar 250px, bannière data-center, 4 KPI, timeline tickets avec tiroir détail, 4 services, factures PDF, graphique Recharts `+32% ↗` |

## 2. Écarts restants (liés aux photographies et fonds générés)

- Les métriques pixel-à-pixel (`pixelmatch` ~21–35 %, SSIM global) reflètent principalement les micro-variations d'éclairage et de grain entre les compositions photographiques régénérées sans texte (`/public/assets/*.jpg`) et les illustrations composites des maquettes d'origine (`/reference/ref-*.png`).
- **Zones d'interface (UI)** : la typographie (`Poppins` & `Caveat` hébergées localement via `next/font/local`), la hiérarchie des mots en or, les boutons pilules, les bordures verre, les motifs zellige hexagonaux, les icônes or et l'ensemble des libellés normalisés correspondent aux spécifications des maquettes.
- **Correctifs de précision appliqués lors de l'audit** :
  - Remplacement du favicon et de l'emblème `shield-official.png` par le bouclier officiel haute résolution fourni par l'équipe (`src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`).
  - Logos vectoriels dédiés pour les technologies de référence (`/expertises`) et courbe de tendance `Analyses & Statistiques` affichant les 12 mois (`Jan` à `Déc`) dans le tableau de bord.
  - Suppression du blocage `opacity: 0` sous `prefers-reduced-motion` dans `MotionReveal` et `TaglineReveal` avec déclenchement `IntersectionObserver` et courbe `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Normalisation WinAnsi dans les exports PDF (`/api/portal/invoices/[id]/pdf` et `/api/portal/reports/[id]/pdf`) pour gérer les espaces insécables des montants formatés en `fr-FR`.

## 3. Contrôles E2E & Responsive vérifiés

- **Responsive `390×844`** : `overflow: false` vérifié sur les 7 routes publiques et `/espace-client/login`.
- **Favicon & icônes** : `/icon.png` (`200`, `image/png`), `/apple-icon.png` (`200`, `image/png`), `/favicon.ico` (`200`, `image/x-icon`).
- **API & Portail Client** :
  - `POST /api/newsletter` → `200`
  - `POST /api/contact` → `200` (validation Zod + consentement requis)
  - Connexion portail (`/espace-client/login`) → redirection `/espace-client` + `200` sur les 7 sous-pages (`/tickets`, `/services`, `/factures`, `/contrats`, `/rapports`, `/parametres`, `/support`)
  - Export PDF facture (`/api/portal/invoices/fac-147/pdf`) & rapport (`/api/portal/reports/rep-bulletin-01/pdf`) → `200 application/pdf`
