# Architecture — AGDAL IT V2

> Carte technique du site après les étapes 1 à 4 du chantier V2. Dernière mise à jour : 19 décembre 2026.

## 1. Stack

- **Next.js 16.5.2** (App Router, Turbopack), **React 19**, **TypeScript strict**
- **Tailwind CSS 4.3.3** + design tokens dans `src/app/globals.css`
- **framer-motion** (révélations et `useReducedMotion`)
- **Lenis** + **GSAP ScrollTrigger** (défilement fluide, chargés dynamiquement)
- **lucide-react** (icônes), **recharts** (graphiques portail), **leaflet** (carte contact)
- **react-hook-form + zod** (formulaires), **jose + bcryptjs** (session), **pdf-lib** (PDF portail)
- **Playwright** (vérifications runtime et QA visuelle)

## 2. Arborescence clé

```
src/
  app/
    (routes publiques)
      page.tsx                         Accueil V2 (hero horloge/horizon, HeroRadar WebGL, marquee logos colorés)
      solutions/, solutions/[slug]/
      expertises/ (+ layout.tsx metadata)
      etudes-conseils/, etudes-conseils/[slug]/
      a-propos/, contact/
      tarifs/ (+ TarifsSimulator.tsx)
      demo/ (+ DemoSimulator.tsx)
      methode/, faq/, trust-center/, sources/
      marche/, feuille-de-route/, dossier/, presentation/ (+ PresentationClient.tsx)
      mentions-legales/, confidentialite/, conditions/
    espace-client/                     Portail démo (login + 8 sous-pages)
    api/                               contact, newsletter, auth, portal
    layout.tsx                         Fonts locales, metadata, viewport, JSON-LD Organization
    globals.css                        Tokens V2, textures, accessibilité, Lenis
    sitemap.ts, robots.ts, icon.png, apple-icon.png
  components/
    layout/                            SiteShell, Navbar, Footer
    motion/                            MotionProvider, ScrollProgress, SplitText, Magnetic, AccessibilityMenu
    sections/                          ContactForm, ContactMapLoader, ResourcesInteractive, MotionReveal...
    portal/                            PortalShell, DashboardClient, TicketsClient, AnalyticsChart...
    ui/                                PageHero, Primitives, SourceLink, BrandLogo, TechBrandLogos...
  content/
    site.ts                            Contenu historique (solutions, expertises, articles, accueil)
    v2.ts                              Tarifs, méthode, trust, feuille de route, marché, FAQ, dossier, slides
    sources.ts                         Références S1–S16 avec drapeau `verified`
  lib/                                 auth, validation, repositories, mock, utils
  proxy.ts                             Ancien middleware (protection /espace-client et /api/portal)
public/
  assets/                              Images et illustrations (à optimiser)
  docs/AGDAL_IT_Business_Plan.pdf      Business Plan copié pour /dossier
```

## 3. Routes V2 ajoutées

| Route | Type | Rôle | Client component |
|---|---|---|---|
| `/tarifs` | Statique | Offres, prix indicatifs, simulateur Care | `TarifsSimulator` |
| `/demo` | Statique | Simulateur de résilience en 10 questions | `DemoSimulator` |
| `/methode` | Statique | Parcours en 5 étapes + principes | — |
| `/faq` | Statique | 10 questions/réponses + JSON-LD FAQPage | — |
| `/trust-center` | Statique | Engagements classés En place / En cours / Planifié | — |
| `/sources` | Statique | Références vérifiées et à confirmer (ancres `#S1`…) | — |
| `/feuille-de-route` | Statique | Jalons 2026 → 2031, objectifs BP | — |
| `/marche` | Statique | Chiffres clés, TAM/SAM/SOM, schéma de zone | — |
| `/dossier` | Statique | 8 fiches + lecteur PDF intégré | — |
| `/presentation` | Statique, `noindex` | Mode jury 8 slides, clavier + plein écran | `PresentationClient` |

Toutes les pages publiques sont enveloppées dans `SiteShell` (sauf `/presentation`, volontairement plein écran).

## 4. Conventions de contenu

- Aucun texte en dur dans les pages pour les offres, tarifs, chiffres ou sources : passer par `src/content/*.ts`.
- Toute projection est étiquetée « objectif » ; toute estimation externe « ordre de grandeur ».
- Chaque chiffre sourcé utilise `SourceLink` vers `/sources#Sx`.
- Les références non vérifiées restent visibles avec le statut « À confirmer » (`verified: false`).
- Les interdits éditoriaux sont listés dans `docs/CONTENT-FLAGS.md`.

## 5. Sécurité

- `next.config.ts` : `poweredByHeader: false` et en-têtes globaux :
  - `Content-Security-Policy` (self, inline autorisé pour Next, tuiles OpenStreetMap, `object-src 'none'`, `frame-ancestors 'self'`)
  - `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
  - `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Frame-Options: SAMEORIGIN`
- `src/proxy.ts` (ex-`middleware.ts`) protège `/espace-client/*` et `/api/portal/*` par cookie de session signé.
- Les pages portail et `/presentation` sont en `noindex`.
- L'espace client reste un environnement de démonstration signalé par un bandeau permanent.

## 6. Scripts utiles

| Commande | Usage |
|---|---|
| `npm run dev` | Développement Turbopack |
| `npm run build` / `npm run start` | Build et serveur de production |
| `npm run lint` | ESLint (0 erreur attendue) |
| `npm run typecheck` | TypeScript strict |
| `npm run qa:visual` | QA visuelle Playwright (script existant) |
