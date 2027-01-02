import type { SourceEntry } from "@/content/sources";

export interface CareTier {
  name: string;
  price: string;
  period: string;
  posts: string;
  maxPosts: number;
  sla: string;
  summary: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
  formula: string;
}

/** Prix Care DH HT/mois selon la grille V21. Essentiel plafonné à 50 postes. */
export function carePrice(tierName: string, posts: number): number | null {
  const p = Math.max(1, Math.round(posts));
  const seg = (from: number, to: number, rate: number) =>
    Math.max(0, Math.min(p, to) - from) * rate;
  if (tierName === "Essentiel") {
    if (p > 50) return null;
    return 1200 + seg(5, 20, 110) + seg(20, 50, 105);
  }
  if (tierName === "Pro") {
    return 1800 + seg(5, 20, 140) + seg(20, 50, 125) + Math.max(0, p - 50) * 115;
  }
  if (tierName === "Premium") {
    return 2900 + seg(5, 20, 220) + seg(20, 50, 190) + Math.max(0, p - 50) * 170;
  }
  return null;
}

export const CARE_TIERS: CareTier[] = [
  {
    name: "Essentiel",
    price: "1 200",
    period: "DH HT / mois jusqu'à 5 postes",
    posts: "1 à 50 postes maximum",
    maxPosts: 50,
    sla: "Prise en charge visée : 8 h ouvrées",
    summary: "Le socle de sérénité pour une petite structure.",
    formula: "1 200 DH jusqu'à 5 postes, +110 DH/poste de 6 à 20, +105 DH/poste de 21 à 50 (50 postes maximum).",
    features: [
      "Tickets : 0,4 par poste et par mois, minimum 3",
      "Prise en charge visée : 8 h ouvrées (lundi au vendredi, 9 h – 18 h)",
      "1 visite par trimestre",
      "Supervision des postes",
      "Serveurs inclus : 0",
      "Contrôle des sauvegardes : 1 fois par mois",
      "Test de restauration : 1 fois par an",
      "Sensibilisation : bulletin mensuel",
      "Rapport mensuel et alerte quotidienne en cas d'échec de sauvegarde",
    ],
  },
  {
    name: "Pro",
    price: "1 800",
    period: "DH HT / mois jusqu'à 5 postes",
    posts: "Dès 1 poste · plus de 50 postes à partir de 2029",
    maxPosts: 50,
    sla: "Prise en charge visée : 4 h ouvrées",
    summary: "Le suivi renforcé pour une PME équipée.",
    formula: "1 800 DH jusqu'à 5 postes, +140 DH/poste de 6 à 20, +125 DH/poste de 21 à 50, +115 DH/poste au-delà de 50 (à partir de 2029).",
    features: [
      "Tickets : 0,6 par poste et par mois, minimum 4",
      "Prise en charge visée : 4 h ouvrées (lundi au vendredi, 9 h – 18 h)",
      "1 visite par mois",
      "Supervision des postes et du réseau",
      "Serveurs inclus : 1",
      "Contrôle des sauvegardes : 1 fois par semaine",
      "Test de restauration : 1 fois par trimestre",
      "Sensibilisation : 1 atelier en ligne par an (AGDAL Academy inclus)",
      "Rapport mensuel et alerte quotidienne en cas d'échec de sauvegarde",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "2 900",
    period: "DH HT / mois jusqu'à 5 postes",
    posts: "Dès 1 poste · plus de 50 postes à partir de 2029",
    maxPosts: 50,
    sla: "Prise en charge visée : 2 h ouvrées",
    summary: "Le niveau le plus complet, sous conditions.",
    formula: "2 900 DH jusqu'à 5 postes, +220 DH/poste de 6 à 20, +190 DH/poste de 21 à 50, +170 DH/poste au-delà de 50.",
    badge: "Disponible à partir de 2029 sous conditions",
    features: [
      "Tickets : 1 par poste et par mois, minimum 8",
      "Prise en charge visée : 2 h ouvrées (lundi au vendredi, 9 h – 18 h)",
      "2 visites par mois",
      "Supervision des postes, du réseau et des serveurs",
      "Serveurs inclus : 2",
      "Contrôle des sauvegardes : 1 fois par jour ouvré",
      "Test de restauration : 1 fois par mois",
      "Sensibilisation : 1 atelier sur site par an (AGDAL Academy inclus)",
      "Rapport mensuel et alerte quotidienne en cas d'échec de sauvegarde",
    ],
  },
];

export const CARE_TERMS = [
  "Support du lundi au vendredi, de 9 h à 18 h. Pas de support 24/24.",
  "Les délais de prise en charge sont des délais visés, pas des délais contractuels : ils seront mesurés pendant les 3 premiers mois, puis écrits dans les contrats.",
  "Mise en service : 100 DH HT par poste, minimum 500 DH HT.",
  "Intervention hors tickets inclus : 300 DH HT par heure. Déplacement : 150 DH HT.",
  "Serveur supplémentaire : 500 DH HT par mois.",
  "Engagement de 12 mois, préavis de 2 mois.",
  "Premium et les parcs de plus de 50 postes ne sont pas proposés avant 2029.",
];

export const INFRA_PACKS = [
  {
    name: "Sour",
    tagline: "Poste de travail ou petit socle local",
    fit: "1 à 5 postes",
    description:
      "Configuration, sécurisation et sauvegarde d'un poste de travail ou d'un petit socle local. Matériel fourni et installé.",
  },
  {
    name: "Borj",
    tagline: "Socle réseau et serveur",
    fit: "6 à 19 postes",
    description:
      "Commutation, Wi-Fi professionnel, pare-feu, serveur de fichiers et sauvegarde. Matériel fourni et installé.",
  },
  {
    name: "Qasr",
    tagline: "Infrastructure complète",
    fit: "20 postes et plus",
    description:
      "Serveurs, virtualisation, stockage, réseau et continuité. Architecture conçue après diagnostic et recette signée.",
  },
];

export const ACADEMY_OFFER = {
  launch: "Ateliers inclus dans AGDAL Care Pro et Premium",
  formats: [
    {
      name: "Sensibilisation phishing",
      duration: "90 min",
      audience: "Tous les collaborateurs",
      description: "Reconnaître un message frauduleux, réagir sans paniquer, alerter le bon interlocuteur.",
    },
    {
      name: "Hygiène numérique",
      duration: "Demi-journée",
      audience: "Équipes opérationnelles",
      description: "Mots de passe, mises à jour, sauvegardes, postes de travail et usages mobiles.",
    },
    {
      name: "Atelier de crise",
      duration: "2 h",
      audience: "Direction et référents",
      description: "Exercice de simulation : que faire dans les 30 premières minutes d'un incident ?",
    },
    {
      name: "Formation référent",
      duration: "Parcours modulaire",
      audience: "Référent interne",
      description: "Construire les réflexes de premier niveau et le lien avec AGDAL Care.",
    },
  ],
  note: "Les ateliers sont inclus dans AGDAL Care Pro (1 atelier en ligne par an) et Premium (1 atelier sur site par an). Une offre Academy payante séparée est envisagée en 2031, prix non fixé. AGDAL Academy ne délivre pas de certification.",
};

export const METHOD_STEPS = [
  {
    number: "01",
    title: "Écouter",
    duration: "30 min · à distance ou sur site",
    description:
      "Nous cadrons votre activité, vos contraintes et le périmètre de votre système d'information. Aucun prérequis technique.",
    deliverable: "Fiche de cadrage partagée",
  },
  {
    number: "02",
    title: "Diagnostiquer",
    duration: "60 min · BabScan non intrusif",
    description:
      "Nous observons sans bloquer ni modifier votre système : sauvegardes, comptes, postes, réseau, messagerie et données.",
    deliverable: "Indice de résilience /100",
  },
  {
    number: "03",
    title: "Prioriser",
    duration: "Sous 48 h ouvrées",
    description:
      "Vous recevez une synthèse de 2 pages, lisible par un dirigeant : ce qui est urgent, ce qui peut attendre, et une estimation d'ordre de grandeur des coûts.",
    deliverable: "Synthèse de 2 pages et 3 actions à 30 / 90 jours",
  },
  {
    number: "04",
    title: "Protéger & intégrer",
    duration: "BabInfra · commande ferme",
    description:
      "Projets de 6 000 à 40 000 DH HT sur devis, acompte de 50 % à la commande, solde à la recette signée. Matériel fourni, installé et documenté.",
    deliverable: "Recette signée et dossier d'exploitation",
  },
  {
    number: "05",
    title: "Transmettre & suivre",
    duration: "AGDAL Academy + AGDAL Care",
    description:
      "Les équipes sont formées aux bons réflexes, puis le suivi AGDAL Care prend le relais, du lundi au vendredi de 9 h à 18 h.",
    deliverable: "Rapport mensuel et revue de contrat",
  },
];

export const TRUST_ITEMS = [
  {
    label: "Méthode BabScan documentée",
    detail: "Diagnostic non intrusif documenté ; premiers diagnostics en 2028. Aucune modification de votre système sans autorisation écrite.",
    status: "En place" as const,
  },
  {
    label: "Bandeau « démonstration » permanent sur l'espace client",
    detail: "Toutes les données affichées dans le portail sont fictives.",
    status: "En place" as const,
  },
  {
    label: "Séparation des environnements de démonstration et de production",
    detail: "Le portail de démonstration ne contient aucune donnée cliente réelle.",
    status: "En place" as const,
  },
  {
    label: "HTTPS et en-têtes de sécurité sur le site en ligne",
    detail: "Vérifiés sur le site en ligne : HTTPS, HSTS, CSP, anti-sniffing (X-Content-Type-Options), X-Frame-Options, Referrer-Policy et Permissions-Policy sont actifs.",
    status: "En place" as const,
  },
  {
    label: "Politique de confidentialité alignée loi 09-08",
    detail: "Registre des traitements, finalités et durées de conservation à finaliser.",
    status: "En cours" as const,
  },
  {
    label: "Chiffrement des sauvegardes clients",
    detail: "Standard retenu : chiffrement au repos et clés séparées, à mettre en place avec les premiers clients.",
    status: "Planifié" as const,
  },
  {
    label: "Journalisation des accès au portail",
    detail: "Traçabilité des connexions et des actions sensibles.",
    status: "Planifié" as const,
  },
  {
    label: "Tests d'intrusion annuels",
    detail: "Uniquement sur autorisation écrite, périmètre défini et prestataire qualifié.",
    status: "Planifié" as const,
  },
  {
    label: "Plan de continuité d'activité interne",
    detail: "Sauvegardes testées et procédure de reprise documentée.",
    status: "Planifié" as const,
  },
];

export const TRUST_NON_CLAIMS = [
  "Aucune certification ISO 27001, SOC 2 ou qualifiée n'est revendiquée à ce jour.",
  "Aucun partenariat officiel avec un éditeur ou un fournisseur n'est revendiqué.",
  "Aucun support 24/24 : le support est prévu du lundi au vendredi, de 9 h à 18 h, avec des délais de prise en charge visés, mesurés pendant 3 mois puis écrits dans les contrats.",
  "Aucune promesse de « sécurité à 100 % » ni de « zéro incident ».",
  "Aucune donnée issue d'une fuite publique n'est utilisée, revendue ou publiée.",
  "Projet en pré-création, validation académique : aucun client n'est revendiqué et aucune vente n'est prévue en 2027.",
];

export const ROADMAP = [
  {
    period: "2027",
    label: "Préparation",
    title: "Préparer, sans vendre",
    description:
      "Année de préparation, sans vente : diplômes, stages, 20 à 25 entretiens prévus avec des entreprises, recherche d'un investisseur associé, devis, statuts, puis décision en décembre 2027.",
    metrics: ["Diplômes et stages", "20 à 25 entretiens prévus", "Décision en décembre 2027"],
    status: "En cours",
  },
  {
    period: "2028",
    label: "Création et lancement",
    title: "Premiers clients",
    description:
      "Création de l'entreprise et lancement, si la décision de décembre 2027 est positive. Objectifs : 45 BabScan, 10 projets BabInfra, 5 abonnés AGDAL Care et 238 000 DH de chiffre d'affaires.",
    metrics: ["45 BabScan (objectif)", "10 projets (objectif)", "5 abonnés Care (objectif)", "CA objectif : 238 000 DH"],
    status: "Objectif",
  },
  {
    period: "2029",
    label: "Développement",
    title: "Consolider la récurrence",
    description:
      "Objectifs : 18 projets, 13 abonnés AGDAL Care et 568 000 DH de chiffre d'affaires. La formule Premium et les parcs de plus de 50 postes deviennent possibles, sous conditions.",
    metrics: ["18 projets (objectif)", "13 abonnés Care (objectif)", "CA objectif : 568 000 DH"],
    status: "Objectif",
  },
  {
    period: "2030",
    label: "Développement",
    title: "Atteindre 25 abonnés",
    description:
      "Objectifs : 28 projets, 25 abonnés AGDAL Care et 1 014 000 DH de chiffre d'affaires.",
    metrics: ["28 projets (objectif)", "25 abonnés Care (objectif)", "CA objectif : 1 014 000 DH"],
    status: "Objectif",
  },
  {
    period: "2031",
    label: "Horizon",
    title: "Étudier la suite",
    description:
      "Environ 35 abonnés visés. Étude d'une première embauche et d'une offre AGDAL Academy payante séparée, prix non fixé.",
    metrics: ["Environ 35 abonnés (objectif)", "Étude d'embauche", "Academy payante envisagée"],
    status: "Objectif",
  },
  {
    period: "2032–2033",
    label: "Horizon",
    title: "Étudier une agence à Casablanca",
    description:
      "Environ 45 abonnés visés. Une agence à Casablanca serait étudiée après 2030, selon les résultats réels.",
    metrics: ["Environ 45 abonnés (objectif)", "Agence Casablanca étudiée après 2030"],
    status: "Objectif",
  },
];

export const MARKET_FACTS: Array<{
  value: string;
  label: string;
  note: string;
  sourceId: string;
}> = [
  {
    value: "380 230",
    label: "Entreprises actives au Maroc",
    note: "Personnes morales actives, 2024.",
    sourceId: "S1",
  },
  {
    value: "144,6 M$",
    label: "Marché cyber marocain 2025",
    note: "Estimation Mordor Intelligence ; 238,1 M$ visés en 2031 selon la même source.",
    sourceId: "S2",
  },
  {
    value: "3 393",
    label: "Avis d'information informatique au Maroc",
    note: "Avis publiés sur 12 mois, relevés sur BidTender au 1er janvier 2027.",
    sourceId: "S17",
  },
  {
    value: "25",
    label: "Abonnés Care visés fin 2030",
    note: "Objectif prévisionnel, non un réalisé. Soit environ 0,19 % des PME de l'axe visé.",
    sourceId: "S13",
  },
];

export const MARKET_SEGMENTS = [
  {
    code: "TAM",
    title: "Marché total théorique",
    description:
      "Environ 20 900 PME au Maroc. À 2 000 DH par mois et par PME, cela représente un marché théorique de 501,6 millions de DH par an.",
    sourceId: "S13",
  },
  {
    code: "SAM",
    title: "Marché de l'axe visé",
    description:
      "Environ 13 500 PME sur l'axe Tanger–Casablanca–El Jadida. À 2 000 DH par mois, cela représente 324 millions de DH par an.",
    sourceId: "S13",
  },
  {
    code: "SOM",
    title: "Objectif atteignable",
    description:
      "25 abonnés AGDAL Care fin 2030 (objectif), soit 600 000 DH par an et environ 0,19 % des PME de l'axe visé.",
    sourceId: "S13",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Quand AGDAL IT va-t-il démarrer ?",
    answer:
      "AGDAL IT est un projet en pré-création, en validation académique. L'année 2027 est une année de préparation, sans vente : diplômes, stages et 20 à 25 entretiens prévus avec des entreprises. La décision de création est prévue en décembre 2027, pour une création et un lancement en 2028 si la décision est positive. Les premiers BabScan commenceront en 2028.",
  },
  {
    question: "Le BabScan est-il réellement gratuit ?",
    answer:
      "Oui. À partir de 2028, le diagnostic durera 60 minutes, à distance ou sur site. Vous recevrez une synthèse de 2 pages sous 48 h ouvrées, avec un indice de résilience sur 100 : sauvegardes 20 points, comptes 20, postes 15, réseau 15, messagerie 15 et données 15.",
  },
  {
    question: "BabScan est-il un audit de sécurité ou un test d'intrusion ?",
    answer:
      "Non. BabScan est un diagnostic non intrusif : nous observons la configuration, les sauvegardes, les comptes, les postes, le réseau, la messagerie et les données, sans bloquer ni modifier votre système. Un audit approfondi ou un test d'intrusion sont des prestations externes, uniquement avec votre accord et un périmètre écrit.",
  },
  {
    question: "Combien coûte AGDAL Care ?",
    answer:
      "Essentiel : 1 200 DH HT/mois jusqu'à 5 postes, +110 DH/poste de 6 à 20, +105 DH/poste de 21 à 50 (50 postes maximum). Pro : 1 800 DH HT/mois jusqu'à 5 postes, +140 DH/poste de 6 à 20, +125 DH/poste de 21 à 50, +115 DH/poste au-delà de 50. Premium : 2 900 DH HT/mois jusqu'à 5 postes, +220, +190 puis +170 DH/poste selon la tranche — disponible à partir de 2029 sous conditions, comme les parcs de plus de 50 postes. Mise en service : 100 DH HT/poste, minimum 500 DH HT. Engagement de 12 mois, préavis de 2 mois.",
  },
  {
    question: "Quels sont les délais de support ?",
    answer:
      "Le support est prévu du lundi au vendredi, de 9 h à 18 h. Pas de support 24/24. La prise en charge visée est de 8 h ouvrées en Essentiel, 4 h ouvrées en Pro et 2 h ouvrées en Premium. Ce sont des délais visés, pas des délais contractuels : ils seront mesurés pendant les 3 premiers mois, puis écrits dans les contrats.",
  },
  {
    question: "Où interviendrez-vous ?",
    answer:
      "Le siège est envisagé à El Jadida, sur l'axe Tanger–Casablanca–El Jadida. Une agence à Casablanca serait étudiée après 2030, selon les résultats réels. Les interventions sur site dépendent du périmètre et sont chiffrées au devis (déplacement : 150 DH HT).",
  },
  {
    question: "Comment sont traitées mes données ?",
    answer:
      "Les informations collectées servent uniquement à vous répondre et, le moment venu, à réaliser le diagnostic. L'accès est restreint à l'équipe concernée, aucune donnée n'est revendue, et notre politique s'inscrit dans le cadre de la loi 09-08. Le registre et la politique de confidentialité sont en cours de finalisation.",
  },
  {
    question: "Comment se passe le paiement pour BabInfra ?",
    answer:
      "Les projets BabInfra sont estimés entre 6 000 et 40 000 DH HT, sur devis après diagnostic. La commande est confirmée par un acompte de 50 %, le solde est réglé à la recette signée, une fois le matériel installé et documenté. AGDAL Lab (préparation et tests) est inclus dans les projets BabInfra.",
  },
  {
    question: "Êtes-vous certifiés ?",
    answer:
      "Non. Nous ne revendiquons aucune certification ISO 27001 ou qualification professionnelle à ce jour. Notre équipe est issue du cursus Cybersécurité et Technologies Cloud de l'EST Sidi Bennour et applique une méthode documentée, inspirée des bonnes pratiques ANSSI, OWASP et DGSSI.",
  },
  {
    question: "L'espace client contient-il de vraies données ?",
    answer:
      "Non. L'espace client actuel est un environnement de démonstration : un bandeau permanent le signale et toutes les données affichées sont fictives.",
  },
];

export const DOSSIER_CARDS = [
  {
    number: "01",
    title: "Résumé exécutif",
    points: [
      "Projet en pré-création, validation académique, porté par six étudiants de l'EST Sidi Bennour.",
      "2027 : préparation sans vente. Décision en décembre 2027, création et lancement envisagés en 2028.",
      "Cinq offres : BabScan, BabInfra, AGDAL Lab, AGDAL Care, AGDAL Academy.",
    ],
  },
  {
    number: "02",
    title: "Problème & opportunité",
    points: [
      "Les PME sont ciblées par des attaques accessibles mais manquent de temps et de compétences internes.",
      "Les offres existantes sont souvent pensées pour de grandes structures.",
      "Un diagnostic gratuit et non intrusif lève la barrière d'entrée.",
    ],
  },
  {
    number: "03",
    title: "Offre & modèle économique",
    points: [
      "BabScan : diagnostic gratuit de 60 minutes, synthèse de 2 pages sous 48 h ouvrées, à partir de 2028.",
      "BabInfra : projets de 6 000 à 40 000 DH HT sur devis, acompte de 50 %. AGDAL Lab inclus.",
      "AGDAL Care : dès 1 200 DH HT/mois (Essentiel), 1 800 DH (Pro), 2 900 DH (Premium, à partir de 2029 sous conditions).",
      "AGDAL Academy : ateliers inclus dans Care Pro et Premium ; offre payante séparée envisagée en 2031, prix non fixé.",
    ],
  },
  {
    number: "04",
    title: "Marché & positionnement",
    points: [
      "Marché total théorique : environ 20 900 PME, soit 501,6 millions de DH par an à 2 000 DH/mois.",
      "Axe Tanger–Casablanca–El Jadida : environ 13 500 PME, soit 324 millions de DH par an.",
      "Objectif fin 2030 : 25 abonnés Care, soit 600 000 DH par an et environ 0,19 % des PME de l'axe.",
      "Siège envisagé à El Jadida ; agence à Casablanca étudiée après 2030.",
    ],
  },
  {
    number: "05",
    title: "Go-to-market",
    points: [
      "2027 : 20 à 25 entretiens prévus avec des entreprises, sans vente.",
      "À partir de 2028 : entrée par le BabScan gratuit et la recommandation locale.",
      "Conversion progressive vers BabInfra puis AGDAL Care.",
    ],
  },
  {
    number: "06",
    title: "Équipe & gouvernance",
    points: [
      "Ayoub Achmaoui, gérant (direction et finance) ; Amira Dolf, administration, contrats, factures et lien avec le cabinet comptable ; Aicha El Mahdaoui, ressources humaines et suivi client.",
      "Widad El Gharzaz, marketing, communication et Academy ; Mouadh Elkamel, technique et laboratoire ; Abdelhamid Chagdaly, commerce et cybersécurité.",
      "Un seul gérant. La comptabilité sera confiée à un cabinet externe, à choisir.",
      "Encadrement académique : Pr Mehdi GHARRAFI.",
    ],
  },
  {
    number: "07",
    title: "Prévisions financières — objectifs",
    points: [
      "Chiffre d'affaires objectif : 238 000 DH en 2028, 568 000 DH en 2029, 1 014 000 DH en 2030.",
      "Résultat net prévisionnel : -42 462 DH en 2028, +32 504 DH en 2029, +94 138 DH en 2030.",
      "Besoin de financement : 212 000 DH, sans emprunt. Fondateurs : 72 000 DH (12 000 DH chacun, 72 %). Investisseur associé à trouver en 2027 : 140 000 DH (28 %).",
      "Une aide de l'État est une option non demandée et non comptée dans ces prévisions.",
    ],
  },
  {
    number: "08",
    title: "Risques & mitigation",
    points: [
      "Cycle de vente long : BabScan gratuit et synthèse sous 48 h ouvrées pour raccourcir la décision.",
      "Concentration géographique : axe Tanger–Casablanca–El Jadida, agence Casablanca étudiée après 2030 seulement.",
      "Dépendance aux personnes : procédures documentées et formation croisée.",
      "Cyber-risque interne : moindre privilège, sauvegardes testées, journalisation planifiée.",
    ],
  },
];

export const PRESENTATION_SLIDES = [
  {
    id: "intro",
    kicker: "AGDAL IT · Mode Jury",
    title: "La confiance comme infrastructure.",
    accent: "infrastructure.",
    body: "Projet en pré-création, validation académique. Siège envisagé à El Jadida, sur l'axe Tanger–Casablanca–El Jadida. Préparation en 2027, création et lancement envisagés en 2028.",
    notes: "Slide d'ouverture. 15 secondes.",
  },
  {
    id: "problem",
    kicker: "01 · Le problème",
    title: "Les PME sont devenues des cibles, sans les moyens des grands groupes.",
    accent: "cibles,",
    body: "Rançongiciels, phishing, sauvegardes jamais testées : les attaques sont accessibles, mais les PME manquent de temps et de compétences internes.",
    notes: "Ancrer le problème dans le vécu local, sans utiliser de données issues d'une fuite.",
  },
  {
    id: "solution",
    kicker: "02 · La solution",
    title: "Cinq offres, un parcours lisible.",
    accent: "lisible.",
    body: "BabScan : diagnostic gratuit de 60 minutes, synthèse de 2 pages sous 48 h ouvrées. BabInfra : projets de 6 000 à 40 000 DH HT sur devis, Lab inclus. AGDAL Care : dès 1 200 DH HT/mois. AGDAL Academy : ateliers inclus en Pro et Premium.",
    notes: "Insister sur la progressivité : diagnostic, intégration, suivi, formation.",
  },
  {
    id: "market",
    kicker: "03 · Le marché",
    title: "Environ 20 900 PME, un marché théorique de 501,6 M DH par an.",
    accent: "20 900",
    body: "À 2 000 DH par mois et par PME. Sur l'axe Tanger–Casablanca–El Jadida : environ 13 500 PME, soit 324 M DH par an. Notre objectif fin 2030 : 25 abonnés, soit 600 000 DH par an et environ 0,19 % des PME de l'axe.",
    notes: "Ce sont des calculs théoriques et des objectifs, pas des réalisés.",
  },
  {
    id: "model",
    kicker: "04 · Le modèle",
    title: "Le BabScan gratuit ouvre la relation, Care la fait durer.",
    accent: "dure.",
    body: "Objectifs de chiffre d'affaires : 238 000 DH en 2028, 568 000 DH en 2029, 1 014 000 DH en 2030. Résultat net prévisionnel : -42 462 DH, puis +32 504 DH, puis +94 138 DH. Ce sont des prévisions, pas des réalisés.",
    notes: "Si question sur la marge : la récurrence Care est le moteur.",
  },
  {
    id: "financement",
    kicker: "05 · Le financement",
    title: "212 000 DH de besoin, sans emprunt.",
    accent: "212 000",
    body: "Fondateurs : 72 000 DH, soit 12 000 DH chacun (72 %). Investisseur associé à trouver en 2027 : 140 000 DH (28 %). Une aide de l'État est une option non demandée et non comptée.",
    notes: "Ne pas présenter l'investisseur comme trouvé : il est à trouver en 2027.",
  },
  {
    id: "proof",
    kicker: "06 · Preuve d'exécution",
    title: "Six associés, une méthode, des livrables.",
    accent: "méthode,",
    body: "Une fiche de cadrage, un indice de résilience /100 (sauvegardes 20, comptes 20, postes 15, réseau 15, messagerie 15, données 15), une synthèse de 2 pages sous 48 h ouvrées, une recette signée, un rapport mensuel. Six étudiants de l'EST Sidi Bennour encadrés par Pr Mehdi GHARRAFI.",
    notes: "Ne revendiquer aucune certification ni partenariat.",
  },
  {
    id: "roadmap",
    kicker: "07 · Feuille de route",
    title: "De la salle de classe aux premiers clients.",
    accent: "premiers clients.",
    body: "2027 : préparation sans vente, 20 à 25 entretiens prévus, décision en décembre. 2028 : 45 BabScan, 10 projets, 5 abonnés (objectifs). 2030 : 28 projets et 25 abonnés (objectifs). Agence Casablanca étudiée après 2030.",
    notes: "La feuille de route est un scénario, pas une garantie.",
  },
  {
    id: "ask",
    kicker: "08 · L'échange",
    title: "Inscrivez-vous pour le lancement, échangeons en 2027.",
    accent: "lancement,",
    body: "Les BabScan commenceront en 2028. En 2027, nous invitons les entreprises à un entretien pour comprendre leurs besoins, sans vente.",
    notes: "Appel à l'action : contact@agdal-it.ma ou formulaire de contact.",
  },
];

export type BoardItem = {
  title: string;
  detail: string;
  source?: SourceEntry["id"];
};
