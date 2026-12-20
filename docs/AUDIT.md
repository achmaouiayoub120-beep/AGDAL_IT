# Audit de référence — AGDAL IT V2 « Awwwards »

> Phase 0 du chantier V2. Réalisée le 19 décembre 2026 sur la branche `v2-awwwards`, avant toute modification de contenu ou de design.

## 1. Méthode et périmètre

- **Code** : revue statique de `src/` (33 composants/pages, 9 routes publiques, 8 routes portail, 9 routes API).
- **Build** : `npm run build` (Next.js 16.5.2, Turbopack), `npm run lint`, `npm run typecheck`.
- **Runtime** : serveur de production `next start` sur `http://localhost:3000`, visites Playwright des 12 routes publiques + 8 routes portail après connexion démo.
- **Lighthouse 12** : accueil `/` en desktop et mobile (catégories Performance, Accessibilité, Bonnes pratiques, SEO).
- **En-têtes HTTP** : inspection de la réponse de `/`.
- **Non mesuré à ce stade** : Lighthouse des autres routes, axe-core automatisé, WebPageTest, liens externes. Ces mesures seront ajoutées au fil des étapes (`docs/PERF-REPORT.md`).

## 2. Mesures de référence (avant)

### 2.1 Qualité du code

| Contrôle | Résultat |
|---|---|
| `npm run lint` | OK, 0 erreur / 0 avertissement |
| `npm run typecheck` | OK, 0 erreur |
| `npm run build` | OK, 40 pages générées |
| Avertissement Next.js | `middleware.ts` déprécié au profit de `proxy.ts` |

### 2.2 Runtime et routes

| Route | Statut HTTP | Erreurs console | Observations |
|---|---|---|---|
| `/` | 200 | 0 | — |
| `/a-propos` | 200 | 0 | Titre `À propos — AGDAL IT \| AGDAL IT` (marque dupliquée) |
| `/solutions` | 200 | 0 | Titre marque dupliquée |
| `/solutions/babscan` | 200 | 0 | Description centrée sur BabScan |
| `/expertises` | 200 | 0 | Metadata par défaut (page entièrement `"use client"`) |
| `/etudes-conseils` | 200 | 0 | Titre marque dupliquée |
| `/etudes-conseils/bulletin-du-gardien-1` | 200 | 0 | Description tronquée par `...` |
| `/contact` | 200 | 0 | Titre marque dupliquée |
| `/mentions-legales` | 200 | 0 | Titre marque dupliquée |
| `/confidentialite` | 200 | 0 | Titre marque dupliquée |
| `/conditions` | 200 | 0 | Titre marque dupliquée |
| `/espace-client/login` | 200 | 0 | Metadata par défaut (page `"use client"`) |
| `/espace-client` + 7 sous-pages | 200 | 0 | Connexion démo fonctionnelle, 0 erreur console |

`og:title` et `og:description` sont identiques sur toutes les pages (valeurs du layout racine). Aucune `og:image` ni carte Twitter avec image.

### 2.3 Lighthouse — accueil `/`

| Catégorie | Desktop | Mobile | Cible V2 |
|---|---|---|---|
| Performance | **77** | **55** | ≥ 95 desktop / ≥ 85 mobile |
| Accessibilité | **96** | **96** | 100 |
| Bonnes pratiques | 100 | 100 | ≥ 95 |
| SEO | 100 | 100 | 100 |

| Métrique | Desktop | Mobile |
|---|---|---|
| FCP | 0,3 s | 1,2 s |
| LCP | 1,1 s | **4,4 s** |
| TBT | **460 ms** | **2 160 ms** |
| CLS | 0 | 0 |
| Speed Index | 1,1 s | 3,5 s |

- Seul audit d'accessibilité en échec : `aria-prohibited-attr` (attribut ARIA interdit sur un élément sans rôle compatible).
- Poste principal de performance mobile : JavaScript excessif et TBT élevé.
- Opportunités Lighthouse : `unused-javascript` (~28 Kio), `legacy-javascript` (~13 Kio), `offscreen-images` (~3 Kio).

### 2.4 Poids des ressources

| Ressource | Mesure |
|---|---|
| Chunks JS de production (`.next/static/chunks`) | 22 fichiers, **1 470 Ko brut** |
| Plus gros chunk | 400 Ko brut |
| Assets publics (`public/assets`) | 33 fichiers, **7,2 Mo** |
| Images les plus lourdes | `lobby.jpg` 754 Ko, `building-night.jpg` 747 Ko, `bg-kasbah-dusk.jpg` 611 Ko, `bg-server-room.jpg` 570 Ko, `card-babinfra.jpg` 548 Ko, `operator-desk.jpg` 540 Ko |
| Polices | 10 fichiers woff2 (Poppins 400/500/600/700 + extended, Caveat 600/700) |

### 2.5 En-têtes de sécurité

En-têtes présents sur `/` : `Vary`, `Link` (préchargement polices), `Cache-Control`, `Content-Type`, `X-Powered-By: Next.js`.

**Absents** : `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Frame-Options`. `X-Powered-By` est exposé.

## 3. Défauts constatés et corrections attendues

| # | Défaut | Emplacement actuel | Correction V2 |
|---|---|---|---|
| 1 | Contradiction « diagnostic non intrusif » vs « Tests d'intrusion » / « Audit & Pentest » | `src/content/site.ts:206`, `:424` ; `Footer.tsx:13` | Aligner : scan non intrusif ; tests d'intrusion uniquement sur autorisation écrite et périmètre défini |
| 2 | Promesses « Support 24/7 », « Performance garantie », « 100 % Engagement », « Conseils certifiés » | `site.ts:117,155-157,398,467,500,609,611` ; `login/page.tsx:377` ; `PortalShell.tsx:143` ; `DashboardClient.tsx:197-198` | Remplacer selon le garde-fou §3 du master prompt |
| 3 | « +5 ans d'expertise », « 5+ années d'expérience », « Développeur Senior » | `site.ts:355,400,499` | Remplacer par « 6 associés · 4 offres · 1 contrat unique » et « Développement & Intégration » |
| 4 | 8 logos technologiques présentés comme maîtrisés | `site.ts:480-489`, `TechBrandLogos.tsx` | Afficher seulement les technologies `practiced: true` (défaut : Linux, VMware, Docker) |
| 5 | Téléphone de maquette et réseaux sociaux factices | `site.ts:28,39-44` ; `Footer.tsx`, `contact/page.tsx` | Drapeaux `verified.phone` / `verified.social` à `false` par défaut, blocs masqués |
| 6 | Marqueur carte sur El Jadida alors que l'adresse est l'EST Sidi Bennour ; formulaire non vérifié | `site.ts:23-37`, `ContactMap.tsx` | Marqueur configurable « Sidi Bennour, province d'El Jadida » ; branchement réel ou message explicite |
| 7 | Modèle hybride matériel + installation absent | `site.ts` (`BabInfra`) | Ajouter section équipements, packs Sour/Borj/Qasr Infra et parcours en étapes |
| 8 | Pages détail et articles trop minces ; article « 10 bonnes pratiques » n'en liste que 3 ; description tronquée | `site.ts:520-581` ; `etudes-conseils/[slug]/page.tsx` | Contenus complets sourcés, sommaire, auteur, articles liés ; descriptions sans `...` |
| 9 | Espace Client démo non signalé | `DashboardClient.tsx`, `PortalShell.tsx` | Bandeau permanent « Environnement de démonstration — données fictives » |
| 10 | `og:title` / `og:description` identiques ; titres `AGDAL IT \| AGDAL IT` ; pas d'`og:image` ; Twitter sans image ; metadata par défaut sur pages client | `layout.tsx:29-59`, pages `"use client"` | Metadata par page, titres sans doublon, images OG dynamiques, Twitter `summary_large_image` |
| 11 | Images demandées en grande taille pour des vignettes | `next.config.ts`, composants `next/image` | `sizes`corrects, AVIF/WebP, sources ≤ 2400 px, `priority` uniquement sur le LCP |
| 12 | Phrases manuscrites sans espaces dans le DOM | `TaglineReveal` / `site.ts:160` | Motif accessible de découpage (`aria-label` parent, `aria-hidden` fragments, espaces conservés) |
| 13 | Boutons « Voir la vidéo / présentation / tous les articles » sans destination ; « Rencontrer l'équipe » → `/contact` | `site.ts`, pages home/about/solutions | Brancher ou retirer ; ancres internes correctes |
| 14 | Le modèle hybride, le Business Plan, le Trust Center, le mode Jury et les pages Tarifs/Méthode/Marché/FAQ n'existent pas | arborescence `src/app` | Nouvelle architecture d'information (§5 du master prompt) |
| 15 | Stockage en mémoire volatile, auth démo activée par défaut, secret JWT de secours, coût bcrypt 8 | `portal-repo.ts`, `session.ts`, `login/route.ts` | À traiter au volet sécurité (étape 9) et persistance |

## 4. Plan par étapes

| Étape | Contenu | Livrable |
|---|---|---|
| 0 | Audit et mesures de référence | `docs/AUDIT.md` (ce document) |
| 1 | Corrections de vérité et de contenu : garde-fous §3, drapeaux `verified` / `practiced`, coordonnées masquées, bandeau démo portail, alignement non intrusif | `src/content/site.ts` + composants concernés |
| 2 | Design system V2 : tokens aube/menace, typographies auto-hébergées, textures, grille | `globals.css`, `layout.tsx`, `docs/MOTION.md` |
| 3 | Socle d'animation : Lenis, GSAP, curseur, transitions, découpage de texte accessible, `prefers-reduced-motion` | `src/components/motion/*` |
| 4 | Nouvelles pages et contenus : `/tarifs`, `/demo`, `/methode`, `/marche`, `/trust-center`, `/faq`, `/feuille-de-route`, `/dossier`, `/presentation`, articles complets, sources | routes + `src/content/*` |
| 5 | Accueil « De la nuit à l'aube » : préloader, hero, manifeste, nuit, quatre portes, preuve, marché, équipe, feuille de route, CTA aube | `src/app/page.tsx` + sections |
| 6 | Bouclier WebGL (React Three Fiber) avec replis device/reduced-motion | `src/components/three/*` |
| 7 | Simulateurs tarifs et résilience, carte du Maroc, mode Jury | composants interactifs testés |
| 8 | Espace Client démo : bandeau démo, palette Ctrl+K, tiroir tickets, graphiques animés, états vides, toasts | `src/components/portal/*` |
| 9 | Performance, accessibilité, sécurité, SEO : en-têtes, CSP, OG images, metadata, `security.txt`, analytics sans cookie | `next.config.ts`, `proxy.ts`, `docs/PERF-REPORT.md` |
| 10 | Tests, CI, captures et vidéo de démonstration | Vitest, Playwright, GitHub Actions, `README.md` |

## 5. Décisions de vérité appliquées dès l'étape 1

- Toute promesse absolue ou non vérifiable est retirée du contenu affiché.
- Les coordonnées et réseaux sociaux non confirmés sont masqués via `verified: false`.
- Les technologies affichées sont limitées à `practiced: true` (Linux, VMware, Docker).
- Le portail client affiche un bandeau de démonstration permanent.
- Les chiffres de projection sont étiquetés « objectif » ; les estimations de presse « ordre de grandeur ».

## 6. Avancement

| Étape | Statut | Vérifications |
|---|---|---|
| 0 — Audit | Terminé | `docs/AUDIT.md` |
| 1 — Corrections de vérité et de contenu | Terminé | `npm run lint` OK, `npm run typecheck` OK, `npm run build` OK, 0 erreur console Playwright, contenus non conformes absents des pages vérifiées |
| 2 — Design system V2 | Terminé (socle) | Tokens aube/menace, utilités typographiques et texture, `lang="fr-MA"`, viewport, `docs/MOTION.md` |
| 3 — Socle d'animation | Terminé (socle) | Lenis + GSAP en import dynamique, barre de progression, `SplitText` accessible, `Magnetic`, menu Accessibilité persisté, correctif ARIA de `TaglineReveal` |
| 4 — Nouvelles pages & contenus | Réalisé pour 10 pages | `/tarifs`, `/demo`, `/methode`, `/faq`, `/trust-center`, `/sources`, `/feuille-de-route`, `/marche`, `/dossier`, `/presentation` ; contenus dans `src/content/v2.ts` et `sources.ts` ; navigation et footer mis à jour ; sitemap complété |
| 5 — Refonte accueil (storyboard, nouveau hero) | À faire | — |
| 6 — Bouclier WebGL + repli | À faire | — |
| 7 — Simulateurs avancés | Partiel | Simulateurs résilience et budget Care livrés ; reste le simulateur de coût d'incident |
| 8 — Portail (command palette, toasts, nouveaux écrans) | À faire | — |
| 9 — Performance, accessibilité, sécurité, SEO | Partiel | En-têtes de sécurité et CSP en place, `X-Powered-By` retiré, titres dédupliqués, metadata `/expertises` et `/espace-client/login`, migration `proxy.ts` ; à faire : OG image, audit axe-core, Lighthouse de toutes les routes, optimisation des images et du JS |
| 10 — Tests & CI | À faire | — |

Vérifications après les étapes 2 à 4 : `npm run lint` OK, `npm run typecheck` OK, `npm run build` OK (**50 pages**), Playwright sur 13 routes (0 erreur console, aucun débordement horizontal à 390 px, 1024 px, 1280 px, 1440 px et 1920 px), simulateurs démo et Care validés, mode jury validé, préférences d'accessibilité persistées, connexion portail démo et redirections protégées OK.

Détail des corrections de l'étape 1 : `docs/CONTENT-FLAGS.md`. Architecture et motion : `docs/ARCHITECTURE.md`, `docs/MOTION.md`.
