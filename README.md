# AGDAL IT — Site Web & Portail Client

Site vitrine et portail client **AGDAL IT** (*La confiance comme infrastructure.*), conçu avec Next.js (App Router), TypeScript et Tailwind CSS.

## Prérequis

- Node.js 20+
- npm 10+

## Installation et lancement

```bash
npm install
npm run dev
```

Application disponible sur `http://localhost:3000`.

## Scripts disponibles

- `npm run dev` : serveur de développement Next.js (Turbopack)
- `npm run build` : build de production
- `npm run start` : serveur de production
- `npm run typecheck` : vérification TypeScript (`tsc --noEmit`)
- `npm run lint` : vérification ESLint
- `npm run qa:visual` : captures Playwright, calcul SSIM / `pixelmatch` et génération de `reference/diff/index.html` (nécessite le serveur lancé sur `http://localhost:3000` ou `BASE_URL`)

## Déploiement sur Vercel (dépôt AGDAL_IT)

1. Importer le dépôt GitHub dans **Vercel** (*Add New Project* → sélectionner `AGDAL_IT`).
2. Framework Preset : **Next.js** (détecté automatiquement).
3. Ajouter les variables d'environnement dans **Settings → Environment Variables** :
   - `AUTH_SECRET` (obligatoire en production : chaîne aléatoire 32+ caractères pour signer le cookie de session JWT).
   - `RESEND_API_KEY` (optionnelle : envoi réel des demandes de devis depuis `/contact`).
   - `GOOGLE_CLIENT_ID` (optionnelle : active l'authentification Google OAuth hors mode démo).
4. Déployer (**Deploy**).

## Variables d'environnement

| Variable | Obligatoire | Description |
|---|---|---|
| `AUTH_SECRET` | Recommandée en prod | Clé secrète HMAC/JWT pour la session client (`agdal_client_session`) |
| `RESEND_API_KEY` | Optionnelle | Clé API Resend pour l'envoi réel des formulaires de contact |
| `GOOGLE_CLIENT_ID` | Optionnelle | Active l'authentification Google OAuth hors mode démo |

## Compte de démonstration (Espace Client)

Accessible sur `/espace-client/login` (en mode démo `FEATURE_FLAGS.ENABLE_DEMO_AUTH = true`) :
- **Email** : `demo@agdal-it.ma`
- **Mot de passe** : `Demo#2026`

## Documentation complémentaire

- [Inventaire visuel des 8 maquettes](docs/VISUAL-INVENTORY.md)
- [Rapport de fidélité visuelle](docs/FIDELITY-REPORT.md)
- [Points de validation juridique & commerciale](docs/CONTENT-FLAGS.md)
- [Inventaire des assets](public/assets/ASSETS.md)
