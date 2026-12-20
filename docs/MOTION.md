# Système de mouvement — AGDAL IT V2

> Règles de motion appliquées au chantier V2 « De la nuit à l'aube ». Dernière mise à jour : 19 décembre 2026.

## 1. Principes

1. **Le contenu d'abord** : aucune animation ne retarde l'accès à l'information. Les textes restent dans le DOM et lisibles par les lecteurs d'écran.
2. **Progressif** : le site fonctionne sans JavaScript pour le contenu ; le défilement fluide et les révélations sont des améliorations.
3. **Respect du mouvement réduit** : `prefers-reduced-motion` ET la préférence utilisateur `data-reduce-motion="true"` désactivent Lenis, GSAP et les transitions.
4. **Une seule échelle de temps** : `--ease-awwwards` (`cubic-bezier(0.22, 1, 0.36, 1)`) pour les entrées et révélations ; `--ease-panel` (`cubic-bezier(0.76, 0, 0.24, 1)`) réservé aux panneaux plein écran.
5. **Pas de surcharge** : pas de WebGL sur mobile, pas de curseur personnalisé sur tactile, pas d'animation en boucle hors indicateurs discrets.

## 2. Composants

| Composant | Rôle | Reduced motion | Notes |
|---|---|---|---|
| `src/components/motion/MotionProvider.tsx` | Initialise Lenis + GSAP ScrollTrigger en import dynamique | Désactivé | Se réinitialise sur l'événement `agdal:preferences` et sur changement système |
| `src/components/motion/ScrollProgress.tsx` | Barre de progression de lecture (3 px, or) | Reste statique | `requestAnimationFrame`, écoute passive |
| `src/components/motion/SplitText.tsx` | Révélation mot par mot avec `aria-label` global et fragments `aria-hidden` | Affichage immédiat | Espaces réels entre les mots : copier-coller et lecteurs d'écran corrects |
| `src/components/motion/Magnetic.tsx` | Attraction douce du pointeur sur un élément | Désactivé | Pointeur souris uniquement |
| `src/components/motion/AccessibilityMenu.tsx` | Panneau « Affichage » : animations, contraste, taille, police lisible | S'applique | Préférences dans `localStorage` (`agdal-a11y-prefs`) |
| `src/components/sections/MotionReveal.tsx` | `MotionReveal` (IntersectionObserver) et `TaglineReveal` | Affichage immédiat | Corrige l'attribut ARIA interdit et les espaces des mots |

## 3. Accessibilité

- Le menu flottant en bas à gauche expose quatre préférences : réduire les animations, contraste renforcé, texte agrandi, police lisible. Elles s'appliquent via des attributs sur `<html>` :
  - `data-reduce-motion="true"`
  - `data-contrast="high"`
  - `data-font-scale="large"`
  - `data-readable-font="true"`
- Les préférences sont persistées sur l'appareil et réinitialisables.
- `@media (prefers-contrast: more)` et `@media (prefers-reduced-motion: reduce)` sont également pris en charge.
- Le lien d'évitement « Aller au contenu principal » est le premier élément focusable de `SiteShell`.
- Les menus déroulants de la navigation s'ouvrent au survol, au focus clavier et se ferment avec `Échap`.

## 4. Contrôles avant mise en ligne

- [ ] `prefers-reduced-motion: reduce` simulé : aucune animation, aucun défilement fluide.
- [ ] Menu Accessibilité : chaque option s'applique immédiatement et persiste après rechargement.
- [ ] Navigation clavier complète : lien d'évitement, nav, sous-menus, CTA, formulaires.
- [ ] Aucun décalage de mise en page (CLS) introduit par les révélations.
- [ ] Les animations restent sous 60 fps sur mobile milieu de gamme (mesure Lighthouse/DevTools).
- [ ] Le mode `presentation` reste utilisable au clavier (flèches, Échap, plein écran).
