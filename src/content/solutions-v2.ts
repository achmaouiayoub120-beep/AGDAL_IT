import type { LucideIcon } from "lucide-react";
import { Cloud, FlaskConical, GraduationCap, Headset, ShieldCheck } from "lucide-react";

export type SolutionV2Slug = "babscan" | "babinfra" | "agdal-lab" | "agdal-care" | "agdal-academy";

export interface SolutionV2 {
  slug: SolutionV2Slug;
  code: string;
  name: string;
  kicker: string;
  tagline: string;
  headline: string;
  highlightWords: string[];
  summary: string;
  cardDescription: string;
  image: string;
  imageAlt: string;
  /** Vidéo boucle de la page service — remplacer ces deux champs suffit
   *  quand Ayoub envoie sa version ; passer videoBackground à true pour
   *  la mettre en background plein cadre de l'en-tête (comme BabScan). */
  video: string;
  videoPoster: string;
  videoBackground?: boolean;
  price: string;
  priceNote: string;
  bullets: string[];
  includes: { title: string; text: string }[];
  steps: { number: string; title: string; duration: string; text: string }[];
  deliverables: string[];
  scopeNote: string;
  ctaLabel: string;
  contactSolution: string;
}

export const SOLUTION_ICONS: Record<
  SolutionV2["slug"],
  LucideIcon
> = {
  babscan: ShieldCheck,
  babinfra: Cloud,
  "agdal-lab": FlaskConical,
  "agdal-care": Headset,
  "agdal-academy": GraduationCap,
};

export const SOLUTIONS_V2: SolutionV2[] = [
  {
    slug: "babscan",
    code: "01",
    name: "BabScan",
    kicker: "Diagnostic",
    tagline: "Diagnostic éclair non intrusif",
    headline: "Voir clair en 60 minutes, sans rien casser.",
    highlightWords: ["60", "minutes,"],
    summary:
      "À partir de 2028 : un état des lieux non intrusif de votre socle informatique. Vous recevez un indice de résilience sur 100 et une synthèse de 2 pages sous 48 h ouvrées, même si aucune action critique n'est nécessaire.",
    cardDescription:
      "Un scan non intrusif de 60 minutes pour identifier vos angles morts et prioriser trois actions concrètes.",
    image: "/assets/real/bureau-pme-maroc.webp",
    imageAlt: "Illustration : deux professionnels consultent un ordinateur portable dans un bureau lumineux aux arches marocaines",
    video: "/assets/real/babscan-ayoub.mp4",
    videoPoster: "/assets/real/babscan-ayoub-poster.jpg",
    videoBackground: true,
    price: "Gratuit · 60 min",
    priceNote:
      "Gratuit, à partir de 2028. À distance ou sur site, sur l'axe Tanger–Casablanca–El Jadida (siège envisagé à El Jadida). Synthèse de 2 pages remise sous 48 h ouvrées.",
    bullets: ["Gratuit dès 2028", "Indice de résilience /100", "Synthèse de 2 pages sous 48 h ouvrées"],
    includes: [
      {
        title: "Cadrage de 30 minutes",
        text: "Votre activité, vos contraintes et le périmètre exact de ce que nous observons. Aucun prérequis technique.",
      },
      {
        title: "Observation de 60 minutes",
        text: "Sauvegardes, comptes, postes, réseau, messagerie et données.",
      },
      {
        title: "Indice de résilience /100",
        text: "Note /100 : sauvegardes 20 points, comptes 20, postes 15, réseau 15, messagerie 15, données 15. Même grille pour tous. Limites : périmètre d'une heure, aucun test d'intrusion, note dépendante des informations fournies — ce n'est ni un audit complet ni une garantie de sécurité.",
      },
      {
        title: "Trois priorités classées",
        text: "Une synthèse de 2 pages avec les actions les plus utiles à 30 et 90 jours, sans jargon inutile.",
      },
      {
        title: "Restitution orale",
        text: "Nous prenons le temps de vous expliquer la synthèse et de répondre à vos questions avant toute décision.",
      },
      {
        title: "Zéro modification sans accord",
        text: "BabScan observe sans bloquer ni modifier votre système. Toute action technique nécessite une autorisation écrite.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Écouter",
        duration: "30 min",
        text: "Nous comprenons votre activité et définissons ensemble le périmètre du diagnostic.",
      },
      {
        number: "02",
        title: "Observer",
        duration: "60 min",
        text: "Nous parcourons les fondamentaux sans interrompre votre activité.",
      },
      {
        number: "03",
        title: "Restituer",
        duration: "Sous 48 h ouvrées",
        text: "Vous recevez votre indice /100, une synthèse de 2 pages, trois priorités et une estimation d'ordre de grandeur des coûts.",
      },
    ],
    deliverables: [
      "Indice de résilience sur 100 : sauvegardes 20, comptes 20, postes 15, réseau 15, messagerie 15, données 15",
      "Synthèse de 2 pages avec trois actions priorisées à 30 et 90 jours, sous 48 h ouvrées",
      "Périmètre observé et limites du diagnostic",
    ],
    scopeNote:
      "BabScan est un diagnostic non intrusif, pas un audit approfondi ni un test d'intrusion. Ces prestations, comme le câblage, la fibre, la téléphonie IP et le conseil juridique (dont la loi 09-08), sont externes et ne sont proposées qu'avec l'accord du client.",
    ctaLabel: "M'inscrire pour le lancement",
    contactSolution: "BabScan",
  },
  {
    slug: "babinfra",
    code: "02",
    name: "BabInfra",
    kicker: "Matériel & intégration",
    tagline: "Socle cloud, réseau et serveurs",
    headline: "Un socle solide, documenté, prêt à grandir.",
    highlightWords: ["documenté,", "grandir."],
    summary:
      "Postes, réseau, serveurs, stockage et sauvegardes : nous fournissons, préparons, installons et documentons votre infrastructure. Projets de 6 000 à 40 000 DH HT sur devis après diagnostic, acompte de 50 % à la commande et solde à la recette signée. AGDAL Lab est inclus.",
    cardDescription:
      "Postes, réseau, serveurs et sauvegardes : un socle préparé, installé, testé et documenté, prêt pour la suite.",
    image: "/assets/real/reseau-serveur.webp",
    imageAlt: "Illustration : un technicien raccorde des câbles réseau étiquetés dans une baie serveur",
    video: "/assets/real/babinfra-ayoub.mp4",
    videoPoster: "/assets/real/babinfra-ayoub-poster.jpg",
    videoBackground: true,
    price: "6 000 à 40 000 DH HT, sur devis",
    priceNote:
      "Commande ferme · acompte de 50 % à la commande · solde à la recette signée. Matériel et prestation détaillés séparément.",
    bullets: ["Sour 1–5 · Borj 6–19 · Qasr 20+ postes", "AGDAL Lab inclus", "Acompte 50 %, recette signée"],
    includes: [
      {
        title: "Architecture sur mesure",
        text: "Nous concevons le socle adapté à votre activité et à votre croissance, sans surdimensionner ni sous-dimensionner.",
      },
      {
        title: "Matériel fourni et préparé",
        text: "Postes, serveurs, réseau, stockage et sauvegarde sont préparés, durcis et testés avant toute installation.",
      },
      {
        title: "Tests à AGDAL Lab",
        text: "Nos environnements de test permettent de valider les configurations et les procédures de bascule avant le site.",
      },
      {
        title: "Installation sur site",
        text: "Commutation, Wi-Fi professionnel, pare-feu, serveurs et sauvegardes sont installés proprement. Le câblage, la fibre et la téléphonie IP sont externes, avec l'accord du client.",
      },
      {
        title: "Recette signée",
        text: "Vous validez les tests de fonctionnement et de restauration avant le règlement du solde.",
      },
      {
        title: "Documentation remise",
        text: "Schéma d'architecture, inventaire, procédures d'exploitation et transition vers AGDAL Care.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Diagnostiquer",
        duration: "Scan BabScan",
        text: "Le diagnostic préalable détermine le pack adapté et le périmètre exact du devis.",
      },
      {
        number: "02",
        title: "Préparer",
        duration: "AGDAL Lab",
        text: "Le matériel est préparé, configuré, durci et testé avant l'intervention sur site.",
      },
      {
        number: "03",
        title: "Installer",
        duration: "Sur site",
        text: "Déploiement, tests de bascule et de restauration, puis recette signée avec votre équipe.",
      },
    ],
    deliverables: [
      "Devis ferme détaillant matériel, prestation d'intégration et éventuelles licences",
      "Recette matérielle et fonctionnelle signée",
      "Dossier d'architecture et procédures d'exploitation remis à votre équipe",
      "Proposition de reprise du socle dans AGDAL Care",
    ],
    scopeNote:
      "Le matériel est commandé après validation du devis et versement de l'acompte de 50 %. L'option matériel reconditionné est étudiée selon la disponibilité, sans stock spéculatif.",
    ctaLabel: "Demander un devis BabInfra",
    contactSolution: "BabInfra",
  },
  {
    slug: "agdal-lab",
    code: "03",
    name: "AGDAL Lab",
    kicker: "Préparation & tests",
    tagline: "Préparé, testé, contrôlé avant le site",
    headline: "Rien n'arrive chez vous sans avoir été éprouvé.",
    highlightWords: ["éprouvé."],
    summary:
      "L'atelier de préparation d'AGDAL IT : le matériel des projets BabInfra y est pré-configuré, durci, testé et contrôlé avant installation, pour réduire les surprises sur site. En pré-création, le laboratoire est en cours de constitution à El Jadida.",
    cardDescription:
      "Préparation, pré-configuration, tests et contrôle qualité du matériel avant installation sur site.",
    image: "/assets/real/laboratoire-preparation.webp",
    imageAlt: "Illustration : trois techniciens préparent et testent des ordinateurs portables sur un banc de travail",
    video: "/assets/real/agdal-lab-ayoub.mp4",
    videoPoster: "/assets/real/agdal-lab-ayoub-poster.jpg",
    videoBackground: true,
    price: "Inclus dans les projets BabInfra",
    priceNote:
      "AGDAL Lab n'est pas vendu séparément : sa préparation est incluse dans les projets BabInfra, matériel et prestation détaillés séparément au devis.",
    bullets: ["Pré-configuration", "Tests de bascule", "Contrôle qualité"],
    includes: [
      { title: "Pré-configuration", text: "Postes, serveurs, réseau et pare-feu sont configurés et durcis selon le dossier d'architecture validé." },
      { title: "Tests fonctionnels", text: "Démarrage, réseau, Wi-Fi, accès et services sont vérifiés un par un avant le déplacement." },
      { title: "Tests de sauvegarde", text: "Une première sauvegarde et une restauration d'essai valident la chaîne avant la mise en production." },
      { title: "Contrôle qualité", text: "Checklist signée par équipement : firmware, licences, inventaire et numéros de série documentés." },
      { title: "Recette préparée", text: "Les scénarios de recette sont écrits au laboratoire pour être rejoués sur site avec votre équipe." },
      { title: "Traçabilité", text: "Chaque préparation est journalisée et versée au dossier remis à la livraison." },
    ],
    steps: [
      { number: "01", title: "Recevoir", duration: "À la commande", text: "Le matériel commandé après devis validé est réceptionné et inventorié." },
      { number: "02", title: "Préparer", duration: "AGDAL Lab", text: "Configuration, durcissement et mises à jour selon le dossier d'architecture." },
      { number: "03", title: "Éprouver", duration: "Tests", text: "Tests fonctionnels, de bascule et de restauration, checklist de contrôle qualité." },
    ],
    deliverables: [
      "Checklist de contrôle qualité par équipement",
      "Inventaire matériel avec numéros de série",
      "Scénarios de recette prêts à rejouer sur site",
    ],
    scopeNote:
      "AGDAL Lab prépare et teste l'équipement des constructeurs ; AGDAL IT ne fabrique pas de matériel. Le laboratoire est en cours de constitution dans le cadre du projet en pré-création.",
    ctaLabel: "Parler d'un projet BabInfra",
    contactSolution: "AGDAL Lab",
  },
  {
    slug: "agdal-care",
    code: "04",
    name: "AGDAL Care",
    kicker: "Suivi mensuel",
    tagline: "Un socle maintenu, lundi–vendredi 9 h – 18 h",
    headline: "Un socle maintenu, des règles écrites.",
    highlightWords: ["maintenu,", "écrites."],
    summary:
      "Un abonnement mensuel pour garder le socle à jour et vérifier les sauvegardes. Support du lundi au vendredi, de 9 h à 18 h. Pas de support 24/24. Prise en charge visée : 8 h ouvrées (Essentiel), 4 h (Pro), 2 h (Premium, dès 2029 sous conditions).",
    cardDescription:
      "Un abonnement mensuel pour garder le socle à jour et vérifier les sauvegardes, dès 1 200 DH HT/mois.",
    image: "/assets/real/confiance-partenariat.webp",
    imageAlt: "Illustration : une poignée de main entre un dirigeant et un consultant devant une baie vitrée sur une ville côtière marocaine",
    video: "/assets/real/agdal-care-ayoub.mp4",
    videoPoster: "/assets/real/agdal-care-ayoub-poster.jpg",
    videoBackground: true,
    price: "Dès 1 200 DH HT / mois",
    priceNote:
      "Essentiel dès 1 200 DH HT/mois, Pro dès 1 800 DH, Premium dès 2 900 DH (disponible à partir de 2029 sous conditions). Prix selon le nombre de postes, voir la grille sur la page Tarifs.",
    bullets: ["Essentiel, Pro, Premium (dès 2029)", "Prise en charge visée 8 h / 4 h / 2 h ouvrées", "Rapport mensuel et alerte sauvegarde quotidienne"],
    includes: [
      {
        title: "Supervision du socle",
        text: "Essentiel : postes. Pro : postes et réseau, 1 serveur inclus. Premium : postes, réseau et serveurs, 2 serveurs inclus.",
      },
      {
        title: "Mises à jour accompagnées",
        text: "Nous planifions et sécurisons les mises à jour importantes plutôt que de les subir.",
      },
      {
        title: "Sauvegardes vérifiées",
        text: "Contrôle des sauvegardes 1 fois par mois (Essentiel), par semaine (Pro) ou par jour ouvré (Premium) ; test de restauration 1 fois par an, par trimestre ou par mois. Alerte quotidienne en cas d'échec, dans toutes les formules.",
      },
      {
        title: "Prise en charge visée",
        text: "Essentiel : 8 h ouvrées. Pro : 4 h ouvrées. Premium : 2 h ouvrées. Lundi au vendredi, 9 h – 18 h. Délais visés, mesurés pendant 3 mois puis écrits dans les contrats.",
      },
      {
        title: "Rapport mensuel",
        text: "Un résumé lisible par le dirigeant : état du socle, actions réalisées et priorités du mois.",
      },
      {
        title: "Visites et tickets",
        text: "Visites : 1 par trimestre (Essentiel), 1 par mois (Pro), 2 par mois (Premium). Tickets : 0,4 / 0,6 / 1 par poste et par mois, minimum 3 / 4 / 8.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Reprendre le socle",
        duration: "Inventaire",
        text: "Nous documentons l'existant et les procédures à mettre en place.",
      },
      {
        number: "02",
        title: "Superviser",
        duration: "Chaque mois",
        text: "Mises à jour, sauvegardes et alertes sont suivies selon la formule, du lundi au vendredi de 9 h à 18 h.",
      },
      {
        number: "03",
        title: "Rendre compte",
        duration: "Revue mensuelle",
        text: "Un rapport lisible et une revue pour décider des prochaines priorités.",
      },
    ],
    deliverables: [
      "Rapport mensuel : état du socle, incidents, actions réalisées et priorités",
      "Historique des vérifications de sauvegarde et des restaurations testées",
      "Canal de prise en charge et délai visé associés à la formule"
    ],
    scopeNote:
      "Support du lundi au vendredi, 9 h – 18 h, pas de support 24/24. Prise en charge visée : 8 h ouvrées (Essentiel), 4 h (Pro), 2 h (Premium). Ce sont des délais visés, pas contractuels : mesurés pendant 3 mois, puis écrits dans les contrats. Engagement de 12 mois, préavis de 2 mois. Mise en service 100 DH HT/poste (minimum 500), hors tickets 300 DH HT/h, déplacement 150 DH HT, serveur supplémentaire 500 DH HT/mois. Premium et plus de 50 postes : à partir de 2029 sous conditions.",
    ctaLabel: "M'inscrire pour le lancement",
    contactSolution: "AGDAL Care",
  },
  {
    slug: "agdal-academy",
    code: "05",
    name: "AGDAL Academy",
    kicker: "Formation & sensibilisation",
    tagline: "Des réflexes simples, ancrés dans l'équipe",
    headline: "Des réflexes simples, ancrés dans l'équipe.",
    highlightWords: ["réflexes", "simples,"],
    summary:
      "Des formats courts et concrets pour que vos équipes reconnaissent une fraude, réagissent vite et alertent le bon interlocuteur. Ateliers inclus dans AGDAL Care Pro et Premium, sans certification.",
    cardDescription:
      "Des formats courts pour que les équipes reconnaissent une fraude, réagissent vite et alertent le bon interlocuteur.",
    image: "/assets/real/bureau-pme-maroc.webp",
    imageAlt: "Illustration : deux professionnels consultent un ordinateur portable dans un bureau lumineux aux arches marocaines",
    video: "/assets/real/agdal-academy-ayoub.mp4",
    videoPoster: "/assets/real/agdal-academy-ayoub-poster.jpg",
    videoBackground: true,
    price: "Inclus dans Care Pro et Premium",
    priceNote:
      "1 atelier en ligne par an inclus en Pro, 1 atelier sur site par an inclus en Premium. Offre Academy payante séparée envisagée en 2031, prix non fixé. Sans certification.",
    bullets: ["Sensibilisation phishing", "Hygiène numérique", "Atelier de crise"],
    includes: [
      {
        title: "Sensibilisation phishing",
        text: "Reconnaître un message frauduleux, réagir sans paniquer et alerter le bon interlocuteur.",
      },
      {
        title: "Hygiène numérique",
        text: "Mots de passe, mises à jour, sauvegardes et usages mobiles au quotidien.",
      },
      {
        title: "Atelier de crise",
        text: "Un exercice de simulation pour savoir quoi faire dans les 30 premières minutes d'un incident.",
      },
      {
        title: "Formation référent",
        text: "Un parcours modulaire pour construire les réflexes de premier niveau et le lien avec AGDAL Care.",
      },
      {
        title: "Formats adaptés",
        text: "Sessions en français ou en darija, en présentiel ou à distance selon le format retenu.",
      },
      {
        title: "Évaluation avant / après",
        text: "Un point simple pour mesurer la progression et identifier les sujets à approfondir.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Cadrer",
        duration: "Échange",
        text: "Nous identifions les risques concrets de votre équipe et le format le plus utile.",
      },
      {
        number: "02",
        title: "Animer",
        duration: "90 min à 2 h",
        text: "Des mises en situation concrètes, sans cours théorique interminable.",
      },
      {
        number: "03",
        title: "Ancrer",
        duration: "Après session",
        text: "Une synthèse et des réflexes à réutiliser au quotidien, avec un point de suivi.",
      },
    ],
    deliverables: [
      "Support de session adapté à votre activité",
      "Exercices pratiques et scénarios réalistes",
      "Synthèse des points clés et des réflexes à conserver",
      "Évaluation simple avant / après la session",
    ],
    scopeNote:
      "AGDAL Academy est un programme de sensibilisation et de formation pratique, sans certification professionnelle. Les ateliers sont inclus dans Care Pro et Premium ; une offre payante séparée est envisagée en 2031, prix non fixé.",
    ctaLabel: "Parler d'un atelier Academy",
    contactSolution: "AGDAL Academy",
  },
];

export function getSolutionV2(slug: string): SolutionV2 | undefined {
  return SOLUTIONS_V2.find((solution) => solution.slug === slug);
}
