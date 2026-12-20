# Audit V3 — AGDAL IT · Site d'entreprise officiel

> **Phase 0** — réalisée le 20 décembre 2026 sur la branche `v3-officiel`, à partir du commit `08741cb` (branche `main`, déployé sur https://agdal-it.vercel.app).
> Objet : vérifier page par page le diagnostic du prompt V3 avant toute modification.

## 1. Méthode et périmètre

- **Statique** : revue de `src/app`, `src/components`, `src/content`, `src/lib`, `next.config.ts`, `src/proxy.ts`, fichiers suivis par Git, taille et dimensions des images de `public/`.
- **Runtime** : build de production local (`next start` sur `http://localhost:3000`), visite Playwright des **27 routes publiques et portail** en desktop 1440×1000 (`reducedMotion: reduce`).
- **En-têtes** : inspection HTTP de `https://agdal-it.vercel.app/`.
- **Mesures collectées par route** : statut HTTP, `<title>`, `meta description`, `og:title`, `og:url`, `og:image`, `canonical`, `keywords`, nombre de `<h1>`, occurrences de lexique interdit dans le texte visible, liens vers les pages internes, erreurs console, débordement horizontal (`scrollWidth - innerWidth`), poids JavaScript transféré (`transferSize`), durée `load` locale.
- **Non mesuré à ce stade** : Lighthouse 12 complet et axe-core automatisé par route (prévus en phase 10, rapport `docs/PERF-REPORT.md`). Les mesures V2 de référence (Lighthouse accueil 77 desktop / 55 mobile, accessibilité 96) restent la seule base Lighthouse disponible.

## 2. Synthèse chiffrée

| Indicateur | Constat V2 vérifié |
|---|---|
| Routes publiques visitées | 27 / 27 en HTTP 200 |
| Erreurs console / débordement horizontal | 0 / 0 sur les 27 routes |
| `<h1>` par page | 1 par page (hors portail) |
| Correspondance `<title>` = `og:title` | **0 / 27** |
| Canonical vers `https://agdal-it.ma` (domaine non résolu) | **24 / 27** (absent sur mentions légales, confidentialité, conditions) |
| `og:image` absent | 6 routes : 4 détails solutions + 2 articles |
| Balise `meta keywords` présente | 27 / 27 (obsolète) |
| Liens vers pages internes dans chaque page publique | **7 à 16 par page** (nav + footer) |
| Poids JS transféré (build local) | 159–196 Ko sur les pages publiques, **273 Ko** sur `/contact` |
| Durée `load` locale | 338–964 ms (hors pics réseau), `/contact` 541 ms |
| Images < 14 px / textes trop petits | à vérifier en phase design (nombreux `text-[10px]`/`text-[11px]` dans le code) |
| Fichiers internes suivis par Git | **34** fichiers `maquette/` + `reference/`, 2 PDF racine, 1 PDF dans `public/docs/`, 1 image WhatsApp racine |
| Portraits équipe | 6 fichiers `104×103 px`, 4–5 Ko — qualité insuffisante pour un affichage ≥ 190 px |
| Grandes images | 500–772 Ko (JPG non optimisés à la source) |

### En-têtes de sécurité constatés (Vercel)

Présents : `Content-Security-Policy` (mais `script-src 'unsafe-inline'`, sans nonce), `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Frame-Options`, `Server: Vercel`.

Absents : `/.well-known/security.txt`, `/api/health`, analytics sans cookie, monitoring d'erreurs, limitation de débit sur `/api/auth/login`.

## 3. Vérification page par page

Légende : « priv. » = liens vers `/presentation`, `/dossier`, `/feuille-de-route`, `/sources` ou `/marche` (navigation/footer inclus). « Lexique » = termes du §2 du prompt V3 détectés dans le texte visible.

| Route | `<title>` | `<h1>` | priv. | Lexique interdit détecté | Constats spécifiques |
|---|---|---|---|---:|---|---|
| `/` | AGDAL IT — La confiance comme infrastructure. | Votre entreprise a un angle mort. Nous l'éclairons. | 13 | Mode Jury ×2, Business Plan ×2, Pr Mehdi ×1, étudiants ×1, filière ×1, N+2 ×1, données fictives ×2, en cours de validation ×1, avant lancement ×1, objectif ×1, 24/7 ×1, Projet entrepreneurial ×1 | `og:title` différent du title ; stats « 6. / 4. / 1. » ; répétition « Cybersécurité & cloud · Sidi Bennour » ; carte Business Plan et CTA « Voir le dossier complet » ; 59 images dans le DOM (marquee logos) ; `canonical` vers `agdal-it.ma`. |
| `/solutions` | Nos solutions \| AGDAL IT | Quatre briques, un seul interlocuteur. | 7 | Mode Jury ×2, Business Plan ×1, N+2 ×1, objectif ×1, 24/7 ×1 | `ogUrl` absent ; `og:title` = title layout ; mention 24/7 en disclaimer (négation) mais à reformuler sans le terme. |
| `/solutions/babscan` | BabScan — Diagnostic \| AGDAL IT | Voir clair en 60 minutes, sans rien casser. | 7 | Mode Jury ×2, Business Plan ×1 | `og:image` absent ; `ogUrl` vers `agdal-it.ma`. |
| `/solutions/babinfra` | BabInfra — Matériel & intégration \| AGDAL IT | Un socle solide, documenté, prêt à grandir. | 7 | Mode Jury ×2, Business Plan ×1 | `og:image` absent ; parcours en 3 étapes au lieu des 8 étapes V3. |
| `/solutions/agdal-care` | AGDAL Care — Suivi contractuel \| AGDAL IT | Un socle maintenu, des délais écrits. | 7 | Mode Jury ×2, Business Plan ×1, 24/7 ×1 | `og:image` absent ; comparatif 3 formules présent, à enrichir (supervision, sauvegarde testée, Bulletin du Gardien). |
| `/solutions/agdal-academy` | AGDAL Academy — Formation & sensibilisation \| AGDAL IT | Des réflexes simples, ancrés dans l'équipe. | 7 | Mode Jury ×2, Business Plan ×1, N+2 ×7, objectif ×7 | `og:image` absent ; « N+2 » et « objectif » omniprésents ; remplacer par liste d'attente sans date. |
| `/tarifs` | Tarifs & engagements \| AGDAL IT | Des prix clairs, des délais écrits. | 7 | Mode Jury ×2, Business Plan ×4, N+2 ×1, objectif ×1 | Références Business Plan dans le contenu ; `og:title` = title layout. |
| `/demo` | Simulateurs de résilience et de coût d'incident \| AGDAL IT | Quelle est votre résilience cyber aujourd'hui ? | 8 | Mode Jury ×2, Business Plan ×1, hypothèse ×1 | Pas de `ogTitle` propre ; `hypothèse` à reformuler. |
| `/methode` | Notre méthode en 5 étapes \| AGDAL IT | Un parcours clair, du premier échange à la décision. | 7 | Mode Jury ×2, Business Plan ×1 | Page publique à conserver mais à aligner sur la méthode en 3 rendez-vous V3. |
| `/faq` | Questions fréquentes \| AGDAL IT | Des réponses directes, sans jargon. | 8 | Mode Jury ×2, Business Plan ×1, certifié ×1 | « certifié » en négation (Q&R) ; à reformuler sans le mot. |
| `/trust-center` | Trust Center \| AGDAL IT | Ce que nous avons fait. Ce qu'il reste à faire. | 7 | Mode Jury ×2, Business Plan ×1, 24/7 ×1 | États à séparer En place / En cours / Planifié ; « 24/7 » en négation à retirer. |
| `/a-propos` | À propos \| AGDAL IT | Six associés, une même exigence. | 9 | Mode Jury ×2, Business Plan ×1, Pr Mehdi ×2, étudiants ×1, étudiants/filière ×10, Promotion ×1, en cours de validation ×1, avant lancement ×1, objectif ×1 | Hero et récit académiques ; portraits 104×103 ; bios inégales (Ayoub détaillé, 5 autres génériques) ; accord « Membre cofondateur » pour Widad ; mentions provisoires visibles ; `og:url` absent. |
| `/expertises` | Expertises \| AGDAL IT | Une expertise complète pour un numérique sécurisé. | 7 | Mode Jury ×2, Business Plan ×1 | Mur de 14 logos affichés (dont marques tierces) + disclaimer long ; à remplacer par une ligne textuelle `techPracticed`. |
| `/contact` | Contact & demande de devis \| AGDAL IT | Parlons de votre projet, sans jargon. | 7 | Mode Jury ×2, Business Plan ×1 | 4 images sans `sizes` ; `AUTH_SECRET` etc. hors sujet ici ; JS 273 Ko ; coordonnées adresse = « EST Sidi Bennour », e-mail `verified.email = true` alors que le domaine n'est pas résolu ; `ogUrl` absent. |
| `/etudes-conseils` | Études & Conseils \| AGDAL IT | Informez-vous. Anticipez. Décidez mieux. | 8 | Mode Jury ×2, Business Plan ×1 | Design sombre, à passer sur papier ivoire ; articles probablement < 700 mots ; pas de sommaire collant ni notes de bas de page. |
| `/etudes-conseils/10-bonnes-pratiques-securiser-pme` | Les 10 bonnes pratiques pour sécuriser votre PME \| AGDAL IT | Les 10 bonnes pratiques pour sécuriser votre PME | 7 | Mode Jury ×2, Business Plan ×1 | `og:image` absent ; auteur non nommé « Équipe AGDAL IT » ; date à vérifier par rapport à la création 2026. |
| `/etudes-conseils/bulletin-du-gardien-1` | Bulletin du Gardien #1 \| AGDAL IT | Bulletin du Gardien #1 | 7 | Mode Jury ×2, Business Plan ×1 | `og:image` absent. |
| `/marche` | Marché & opportunité \| AGDAL IT | Un marché immense. Une approche de proximité. | 16 | Mode Jury ×2, Business Plan ×3, objectif ×5 | Page à retirer du public → redirection `/chiffres-cles` ; chiffres de marché présentés comme indicateurs entreprise. |
| `/feuille-de-route` | Feuille de route 2026–2031 \| AGDAL IT | De la salle de classe au 160+ projets par an. | 12 | Mode Jury ×2, Business Plan ×4, N+1 ×2, N+2 ×1, objectif ×15 | Contenu académique/projectif à déplacer dans `/jury`. |
| `/dossier` | Dossier & Business Plan \| AGDAL IT | Le projet, sans filtre. | 9 | Mode Jury ×3, Business Plan ×4, Pr Mehdi ×1, étudiants ×1, N+2 ×1, objectif ×5, Projet entrepreneurial ×2 | À retirer du public → redirection `/a-propos` ; PDF Business Plan actuellement public dans `public/docs/`. |
| `/presentation` | Mode jury — Présentation \| AGDAL IT | La confiance comme infrastructure. | 1 | Mode Jury ×2 | À retirer du public → redirection `/a-propos` ; déplacer sous `/jury`. |
| `/sources` | Sources & références \| AGDAL IT | Chaque chiffre a une origine. | 7 | Mode Jury ×2, Business Plan ×6, objectif ×1, Projet entrepreneurial ×2 | À retirer du public ; S2 et S13 sourcées sur le Business Plan interne, à remplacer par sources d'origine dans les pages concernées. |
| `/mentions-legales` | Mentions légales \| AGDAL IT | Mentions légales | 7 | Mode Jury ×2, Business Plan ×2, objectif ×1, Projet entrepreneurial ×2 | Aucun `canonical` ; entité « projet entrepreneurial EST Sidi Bennour » ; statut juridique non structuré. |
| `/confidentialite` | Politique de confidentialité \| AGDAL IT | Politique de confidentialité | 7 | Mode Jury ×2, Business Plan ×1, Projet entrepreneurial ×1 | Aucun `canonical` ; mentions projet. |
| `/conditions` | Conditions d'utilisation \| AGDAL IT | Conditions d'utilisation | 7 | Mode Jury ×2, Business Plan ×1, données fictives ×1, Projet entrepreneurial ×1 | Aucun `canonical` ; mention « données fictives » visible. |
| `/espace-client` | Connexion — Espace client (démo) \| AGDAL IT | Espace Client | 0 | — | Redirige vers `/espace-client/login` ; identifiants démo publiés dans README ; `ENABLE_DEMO_AUTH = true` ; titre « (démo) ». |
| `/espace-client/login` | Connexion — Espace client (démo) \| AGDAL IT | Espace Client | 0 | — | `AUTH_SECRET` a un secret de repli codé en dur ; pas de limitation de débit visible. |

## 4. Backlog V3 vérifié (13 points)

| # | Constat confirmé | Preuve | Phase cible |
|---|---|---|---|
| 1 | Navigation et footer académiques | 7 à 16 liens internes/page ; entrées « Mode Jury », « Marché & preuves », footer « Projet entrepreneurial » | 1 |
| 2 | Ton de projet scolaire | Lexique détecté sur `/`, `/a-propos`, `/dossier`, `/marche`, `/feuille-de-route`, `/sources`, pages légales | 1–2 |
| 3 | Texte provisoire visible | `/` et `/a-propos` : « en cours de validation », « avant lancement » | 1–2 |
| 4 | Équipe inégale | `ABOUT_CONTENT.teamSection.members` : bio Ayoub détaillée, 5 bios génériques, « Membre cofondateur » pour Widad ; accueil sans rôles | 2 / 8 |
| 5 | Mur de logos | `/expertises` : 14 logos ; accueil : marquee 24 logos + avertissement long ; libellé EN « Technology Ecosystem · Non partenaires officiels » | 2 / 6 |
| 6 | Méta incohérentes | 0/27 `title` = `og:title` ; 24/27 canonical vers `agdal-it.ma` (3 pages légales sans canonical) ; keywords présent partout ; 6 routes sans `og:image` | 9 |
| 7 | Visuel trompeur | `/a-propos` : `building-night.jpg` légendé « Bâtiment de l'EST Sidi Bennour de nuit » (visuel généré) ; image 1344×756 | 2 / 8 |
| 8 | Sources internes | `src/content/sources.ts` : S13 = Business Plan AGDAL IT ; S2 = synthèse sectorielle interne | 2 / 6 |
| 9 | Chiffres de marché en ouverture | `/` et `/marche` ; à déplacer vers `/chiffres-cles` | 1 / 6 |
| 10 | Images | Portraits 104×103 px ; JPG 500–772 Ko ; 4 images sans `sizes` sur `/contact` | 3 / 7 |
| 11 | Hygiène dépôt | 2 PDF racine + 1 PDF public + image WhatsApp + 34 fichiers `maquette/`/`reference/` suivis ; README avec identifiants démo ; `AUTH_SECRET` avec repli codé en dur ; pas de LICENSE/SECURITY/CODEOWNERS/CI | 1 |
| 12 | Coordonnées | Adresse « EST Sidi Bennour » ; e-mail `contact@agdal-it.ma` marqué vérifié ; téléphone masqué ; réseaux masqués (`verified.social=false`) | 1 / 10 |
| 13 | Détails de rendu | Stats accueil « 6. / 4. / 1. » ; répétition « Cybersécurité & cloud · Sidi Bennour » | 2 / 5 |

## 5. Dette technique et sécurité constatées

- **Tests / CI** : aucun test Vitest, aucun Playwright de parcours, aucun workflow GitHub Actions, pas de Lighthouse CI, pas de Prettier.
- **Contenus** : textes en dur dans les pages/composants, pas de schémas zod sur `/content`; `SITE_CONFIG` contient des données non vérifiées (téléphone factice, réseaux génériques, coordonnées « à confirmer »).
- **Auth** : `ENABLE_DEMO_AUTH` non branché sur l'environnement ; `getJwtSecret()` retombe sur `"agdal-it-local-demo-secret-key-2026-change-in-prod"` ; mot de passe démo hashé avec bcrypt mais en clair dans le code source et le README ; pas de rate limit ; `forgot-password` à vérifier.
- **CSP** : `script-src 'self' 'unsafe-inline'` sans nonce ; objectif A+ securityheaders nécessite nonces et politique `style-src` revue.
- **SEO** : `metadataBase` figé sur `https://agdal-it.ma` (non résolu), `Organization.url` idem, adresse `El Jadida` au lieu de « Sidi Bennour, province d'El Jadida », pas de JSON-LD `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`, `Article` (à vérifier/compléter), `keywords` présent.
- **Performance** : JS 159–273 Ko transférés ; pas de budget CI ; images sources lourdes ; polices Poppins (8 fichiers) + Caveat (2 fichiers) au lieu de 2 variables max.
- **Dépendances** : pas de Dependabot / secret scanning / protection de branche documentée.
- **Accessibilité** : `motion`/reduced-motion déjà traités en V2, mais à re-vérifier après refonte (textes < 14 px nombreux, cibles tactiles, alternatives tabulaires simulateurs, `aria-live`).

## 6. Plan d'exécution V3

| Phase | Contenu | Livrable principal |
|---|---|---|
| 0 | Audit chiffré et vérifié | ce document (commit dédié) |
| 1 | Séparation public/privé : retrait nav/footer/CTA internes, redirections 301, `/jury` protégé par `JURY_ACCESS_TOKEN` + `noindex`, nettoyage README/identifiants, `AUTH_SECRET` obligatoire en production, en-têtes/CSP renforcés, `/api/health`, `security.txt` | commits atomiques `v3-officiel` |
| 2 | Réécriture éditoriale « entreprise » : `content/legal.ts`, `content/team.ts`, `content/tech.ts`, nettoyage lexique interdit dans toutes les pages publiques, sources d'origine | `docs/CONTENT-DECK.md` |
| 3 | Design system V3 « Lumière » : palette papier/sombre, typographies auto-hébergées, logo SVG, illustrations isométriques, composants | composants + `docs/MOTION.md` |
| 4 | Hero « Projecteur » (SVG + masque radial, 5 angles morts, indice 22→72, liste équivalente accessible) | accueil |
| 5 | Home storyboard V3 : manifeste, livrable, offres épinglées, secteurs, comparateur, méthode, confiance, pilotes, équipe, ressources, CTA aube | accueil |
| 6 | Pages Secteurs ×4, Tarifs, Partenaires, Pilotes, Carrières, Presse, Chiffres clés, Trust Center, Technologies | pages publiques |
| 7 | Rendez-vous (`/rendez-vous`) + e-mails (Resend, confirmation, `.ics`), formulaires avec échec explicite | parcours Scan |
| 8 | À propos / Équipe (6 fiches identiques) / Contact / Espace Client « Accès sur invitation » | pages |
| 9 | SEO, OG par page, JSON-LD, domaine, perf, a11y, sécurité | metadata + `docs/PERF-REPORT.md` |
| 10 | Vitest, Playwright, axe-core, Lighthouse CI, captures, rapport avant/après | CI + rapport |

### Éléments à fournir par l'équipe (bloquants ou à confirmer)

1. Adresse du siège ou de domiciliation (et non l'établissement scolaire).
2. Téléphone professionnel réel et e-mail réel sur domaine actif.
3. Réseaux sociaux réels (LinkedIn, GitHub, etc.).
4. Vraies photos des six membres (≥ 1200 px) et accords de genre / rôles définitifs.
5. Statut juridique exact (RC, ICE, IF, capital, forme) une fois la société constituée.
6. Domaine `agdal-it.ma` enregistré et branché (sinon `NEXT_PUBLIC_SITE_URL` par défaut = URL Vercel).
7. Technologies réellement pratiquées (au-delà de Linux · Docker · VMware · Git/GitHub).
8. Décision sur le dépôt : passage en privé ou purge de l'historique (`git filter-repo`) pour les PDF, maquettes et références internes.
9. Clés de production : `AUTH_SECRET`, `RESEND_API_KEY`, `JURY_ACCESS_TOKEN`, `CAL_COM_LINK` (optionnel).

## 7. Statut des constats : confirmés / non vérifiés

### Confirmés par mesure ou inspection directe

- 27 routes visitées en HTTP 200 sur le build V2 local, 0 erreur console, 0 débordement horizontal.
- Incohérences de métadonnées : `title` ≠ `og:title` sur 27/27, canonical vers `agdal-it.ma` sur 24/27, `meta keywords` sur 27/27, `og:image` absent sur 6 routes.
- Présence de lexique interdit et de liens internes dans la navigation/footer sur les pages publiques (mesures du §3).
- En-têtes HTTP live : CSP sans nonce (`script-src 'unsafe-inline'`), absence de `/.well-known/security.txt` et `/api/health`.
- Code : `ENABLE_DEMO_AUTH = true`, identifiants de démo dans `src/content/site.ts`, `src/lib/auth/session.ts` et le README, secret de repli `AUTH_SECRET`, `FEATURE_FLAGS` non relié à l'environnement.
- Fichiers suivis par Git : PDF Business Plan public, PDF et image à la racine, `maquette/` (34 fichiers avec `reference/`), docs internes.
- Poids JS transféré et durées `load` mesurés localement (§2) ; images sans dimensions/sizes sur `/contact` et `/espace-client`.
- Sources S2 et S13 sourcées sur le Business Plan interne (§4).

### Non vérifiés à ce stade (aucune valeur inventée)

- **Lighthouse 12** (performance, accessibilité, bonnes pratiques, SEO) : non exécuté sur la V3 ; les seules valeurs Lighthouse disponibles sont celles de la V2 (accueil 77 desktop / 55 mobile, accessibilité 96). Un rapport avant/après sera produit en phase 10 dans `docs/PERF-REPORT.md`.
- **axe-core** : non exécuté par route à ce stade ; prévu en phase 10.
- **Web Vitals terrain** (LCP, CLS, INP réels) : non mesurés ; les seuils V3 restent des objectifs à vérifier en phase 9–10.
- **Disponibilité et exactitude des informations légales** (RC, ICE, IF, capital, adresse, téléphone) : non fournies par l'équipe ; à masquer tant qu'elles ne sont pas confirmées.
- **Comptes et réseaux sociaux**, **photos définitives**, **accords de genre**, **technologies réellement pratiquées** : non confirmés.
- **Variables Vercel** : `AUTH_SECRET` présente en Production/Preview au moment de l'audit ; `JURY_ACCESS_TOKEN`, `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`, `CAL_COM_LINK` non vérifiées ou absentes.
- **Domaine `agdal-it.ma`** : non résolu au moment de l'audit ; ne pas l'utiliser comme canonical tant qu'il n'est pas actif.
- **Accès / indexation réels** : non vérifiés via Search Console (non connectée).
