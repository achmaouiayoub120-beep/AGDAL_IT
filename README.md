# AGDAL IT — Site officiel

Site vitrine et espace client de **AGDAL IT** (*La confiance comme infrastructure.*), construit avec Next.js (App Router), TypeScript et Tailwind CSS.

## Prérequis

- Node.js 20+
- npm 10+

## Installation et lancement

```bash
npm install
cp .env.example .env.local   # puis renseigner AUTH_SECRET et JURY_ACCESS_TOKEN
npm run dev
```

Application disponible sur `http://localhost:3000`.

## Scripts disponibles

- `npm run dev` : serveur de développement Next.js (Turbopack)
- `npm run build` : build de production (échoue si `AUTH_SECRET` est absent)
- `npm run start` : serveur de production
- `npm run typecheck` : vérification TypeScript (`tsc --noEmit`)
- `npm run lint` : vérification ESLint

## Variables d'environnement

| Variable | Obligatoire | Description |
|---|---|---|
| `AUTH_SECRET` | Oui (production et build) | Secret de signature des sessions (32 caractères minimum). |
| `JURY_ACCESS_TOKEN` | Oui pour `/jury` | Jeton d'accès à l'espace privé. Sans jeton, `/jury` répond 404. |
| `NEXT_PUBLIC_SITE_URL` | Recommandée | URL canonique publique. Défaut : `https://agdal-it.vercel.app`. |
| `RESEND_API_KEY` | Optionnelle | Envoi réel des formulaires via Resend. |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` | Optionnelles | Destinataire et expéditeur des formulaires. |

Aucun identifiant de démonstration n'est publié dans ce dépôt. L'espace client est accessible uniquement sur invitation.

## Espace privé `/jury`

L'espace de travail interne est servi sous `/jury`, exclu du sitemap, en `noindex, nofollow` et protégé par le proxy (`src/proxy.ts`) :

- ouvrir `/jury?t=<JURY_ACCESS_TOKEN>` pour poser un cookie d'accès et nettoyer l'URL ;
- toute autre requête sans cookie valide reçoit une réponse `404` ;
- le PDF Business Plan est servi par `/api/jury/business-plan` uniquement après authentification depuis le dossier privé `private/`, non versionné.

## Sécurité

- En-têtes HTTP définis dans `next.config.ts` (HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP, X-Frame-Options).
- `AUTH_SECRET` obligatoire au build et à l'exécution ; aucun secret de repli dans le code.
- Formulaires validés par zod, protection par honeypot et limitation de débit.
- Signaler une vulnérabilité : voir `SECURITY.md`.

## Déploiement Vercel

Le projet Vercel `agdal-it` est relié au dépôt GitHub. Renseigner les variables d'environnement ci-dessus dans **Settings → Environment Variables** (Production et Preview), puis déployer la branche.
