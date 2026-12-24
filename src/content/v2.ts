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
}

export const CARE_TIERS: CareTier[] = [
  {
    name: "Essentiel",
    price: "1 200",
    period: "DH HT / mois",
    posts: "Jusqu'à 10 postes",
    maxPosts: 10,
    sla: "SLA 4 h ouvrées",
    summary: "Le socle de sérénité pour une petite structure.",
    features: [
      "Supervision de base des postes et de la sauvegarde",
      "Mises à jour de sécurité accompagnées",
      "Vérification des sauvegardes",
      "Assistance à distance sur heures ouvrées",
      "Rapport mensuel lisible par le dirigeant",
    ],
  },
  {
    name: "Pro",
    price: "2 500",
    period: "DH HT / mois",
    posts: "Jusqu'à 30 postes",
    maxPosts: 30,
    sla: "SLA 4 h ouvrées",
    summary: "Le suivi proactif pour une PME équipée.",
    features: [
      "Tout Essentiel",
      "Supervision proactive des postes, serveurs et réseau",
      "Gestion des comptes et des droits",
      "Procédure de réponse à incident",
      "Revue mensuelle et plan d'actions priorisé",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "5 000",
    period: "DH HT / mois",
    posts: "Jusqu'à 100 postes",
    maxPosts: 100,
    sla: "SLA 1 h ouvrée",
    summary: "Le contrat de continuité pour les organisations critiques.",
    features: [
      "Tout Pro",
      "Supervision avancée et alertes priorisées",
      "Plan de continuité et tests de restauration",
      "Interlocuteur dédié",
      "Revue trimestrielle avec la direction",
    ],
  },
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
    fit: "6 à 20 postes",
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
  {
    name: "AGDAL Lab",
    tagline: "Plateforme de test et de démonstration",
    fit: "Option",
    description:
      "Environnement hébergé par AGDAL IT pour expérimenter une solution avant déploiement. Périmètre défini avec l'équipe.",
  },
];

export const ACADEMY_OFFER = {
  launch: "Lancement prévu à l'horizon N+2 (objectif)",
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
  note: "Tarification sur devis selon le format, le nombre de participants et le lieu. AGDAL Academy ne délivre pas de certification.",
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
      "Nous observons sans bloquer ni modifier votre système : sauvegardes, comptes, mises à jour, réseau, pratiques de l'équipe.",
    deliverable: "Indice de résilience /100",
  },
  {
    number: "03",
    title: "Prioriser",
    duration: "Sous 48 h ouvrées",
    description:
      "Vous recevez un rapport lisible par un dirigeant : ce qui est urgent, ce qui peut attendre, et une estimation d'ordre de grandeur des coûts.",
    deliverable: "Rapport et 3 actions à 30 / 90 jours",
  },
  {
    number: "04",
    title: "Protéger & intégrer",
    duration: "BabInfra · commande ferme",
    description:
      "Devis ferme, acompte de 50 % à la commande, solde à la recette signée. Matériel fourni, installé et documenté.",
    deliverable: "Recette signée et dossier d'exploitation",
  },
  {
    number: "05",
    title: "Transmettre & suivre",
    duration: "AGDAL Academy + AGDAL Care",
    description:
      "Les équipes sont formées aux bons réflexes, puis le suivi contractuel prend le relais avec des délais écrits.",
    deliverable: "Rapport mensuel et revue de contrat",
  },
];

export const TRUST_ITEMS = [
  {
    label: "Diagnostic BabScan non intrusif et documenté",
    detail: "Aucune modification de votre système sans autorisation écrite.",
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
    label: "Politique de confidentialité alignée loi 09-08",
    detail: "Registre des traitements, finalités et durées de conservation à finaliser.",
    status: "En cours" as const,
  },
  {
    label: "Chiffrement des sauvegardes clients",
    detail: "Standard retenu : chiffrement au repos et clés séparées.",
    status: "En cours" as const,
  },
  {
    label: "HTTPS obligatoire et en-têtes de sécurité en production",
    detail: "CSP, HSTS, anti-sniffing et politique de référent seront activés au déploiement.",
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
  "Aucun support 24/7 : les délais sont contractuels et s'appliquent sur les heures ouvrées indiquées.",
  "Aucune promesse de « sécurité à 100 % » ni de « zéro incident ».",
  "Aucune donnée issue d'une fuite publique n'est utilisée, revendue ou publiée.",
];

export const ROADMAP = [
  {
    period: "2026",
    label: "Préparation",
    title: "Structurer l'offre et la méthode",
    description:
      "Six associés, une offre lisible, un diagnostic non intrusif, un portail de démonstration et une méthode documentée.",
    metrics: ["6 associés", "5 offres", "Méthode BabScan formalisée"],
    status: "En cours",
  },
  {
    period: "2027 · N",
    label: "Lancement",
    title: "Premiers contrats de proximité",
    description:
      "Acquisition par le Scan gratuit, conversion vers AGDAL Care et BabInfra. Objectif de chiffre d'affaires : 696 kDH.",
    metrics: ["CA objectif : 696 kDH", "Zone El Jadida – Casablanca", "Récurrence Care"],
    status: "Objectif",
  },
  {
    period: "N+1",
    label: "Industrialiser",
    title: "Fiabiliser la récurrence",
    description:
      "Standardisation des packs BabInfra, montée en charge du support contractuel et consolidation du portefeuille Care.",
    metrics: ["Offres packagées", "Support à délais écrits", "Rapports mensuels"],
    status: "Objectif",
  },
  {
    period: "N+2 · 2029",
    label: "Transmettre",
    title: "Lancement d'AGDAL Academy",
    description:
      "Formation et sensibilisation des équipes clientes : phishing, hygiène numérique, atelier de crise et référent interne.",
    metrics: ["AGDAL Academy", "4 formats", "Sans certification"],
    status: "Objectif",
  },
  {
    period: "N+3",
    label: "Étendre",
    title: "Couverture nationale à distance",
    description:
      "Déploiement à distance au-delà de la zone historique, avec un socle de procédures et de supervision homogène.",
    metrics: ["Couverture Maroc", "Processus homogènes", "Partenaires locaux"],
    status: "Objectif",
  },
  {
    period: "N+4 · 2031",
    label: "Consolider",
    title: "160+ projets par an",
    description:
      "Objectif de 160+ projets par an et de 7 380 kDH de chiffre d'affaires, portés par la récurrence Care et les grands comptes.",
    metrics: ["160+ projets/an (objectif)", "CA objectif : 7 380 kDH", "AGDAL Care + Academy"],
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
    value: "144 M$",
    label: "Marché cyber marocain 2025",
    note: "Ordre de grandeur, estimation sectorielle.",
    sourceId: "S2",
  },
  {
    value: "2",
    label: "Zones de lancement",
    note: "El Jadida, puis Casablanca et Maroc à distance.",
    sourceId: "S13",
  },
  {
    value: "160+",
    label: "Projets par an — objectif 2031",
    note: "Objectif prévisionnel du Business Plan (N+4), non un réalisé.",
    sourceId: "S13",
  },
];

export const MARKET_SEGMENTS = [
  {
    code: "TAM",
    title: "Marché total",
    description:
      "Dépenses de cybersécurité des entreprises marocaines. Ordre de grandeur 2025 : 144 M$ (estimation sectorielle).",
    sourceId: "S2",
  },
  {
    code: "SAM",
    title: "Marché adressable",
    description:
      "PME, commerces et professions libérales de la zone El Jadida – Casablanca – Doukkala. Taille précise à documenter par enquête terrain.",
    sourceId: "S14",
  },
  {
    code: "SOM",
    title: "Objectif atteignable",
    description:
      "160+ projets par an à horizon 2031 (objectif Business Plan), soit une fraction très modeste du marché adressable.",
    sourceId: "S13",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Le Scan BabScan est-il réellement gratuit ?",
    answer:
      "Oui. Le diagnostic dure 60 minutes, se déroule à distance ou sur site et ne demande aucun engagement. Vous recevez un rapport lisible sous 48 h ouvrées, y compris si la conclusion est qu'aucune action critique n'est nécessaire.",
  },
  {
    question: "BabScan est-il un audit de sécurité ou un test d'intrusion ?",
    answer:
      "Non. BabScan est un diagnostic non intrusif : nous observons la configuration, les sauvegardes, les comptes, les mises à jour et les pratiques, sans bloquer ni modifier votre système. Un test d'intrusion relève d'une prestation distincte, uniquement sur autorisation écrite et périmètre défini.",
  },
  {
    question: "Que se passe-t-il après le rapport ?",
    answer:
      "Nous vous présentons les priorités et une estimation d'ordre de grandeur des coûts. Vous décidez librement : ne rien faire, corriger en interne, ou confier l'intégration à BabInfra et le suivi à AGDAL Care.",
  },
  {
    question: "Quels sont les délais de support ?",
    answer:
      "AGDAL Care Essentiel et Pro : 4 h ouvrées. Premium : 1 h ouvrée. Les heures ouvrées sont du lundi au vendredi, de 9 h à 18 h. Il n'y a pas de support 24/7.",
  },
  {
    question: "Intervenez-vous partout au Maroc ?",
    answer:
      "Notre zone de proximité est El Jadida (siège envisagé) ; Casablanca, première agence prévue. Le diagnostic et le suivi peuvent être réalisés à distance partout au Maroc ; les interventions sur site dépendent du périmètre et sont chiffrées au devis.",
  },
  {
    question: "Comment sont traitées mes données ?",
    answer:
      "Les informations collectées servent uniquement à réaliser le diagnostic et à vous répondre. L'accès est restreint à l'équipe concernée, aucune donnée n'est revendue, et notre politique s'inscrit dans le cadre de la loi 09-08. Le registre et la politique de confidentialité sont en cours de finalisation.",
  },
  {
    question: "Quelles technologies couvrez-vous ?",
    answer:
      "Nous pratiquons principalement Linux, VMware et Docker, ainsi que les environnements Windows, les réseaux et les socles cloud. Les technologies que nous ne maîtrisons pas sont signalées honnêtement et orientées vers un partenaire si besoin.",
  },
  {
    question: "Comment se passe le paiement pour BabInfra ?",
    answer:
      "Après diagnostic, vous recevez un devis ferme. La commande est confirmée par un acompte de 50 %, le solde est réglé à la recette signée, une fois le matériel installé et documenté.",
  },
  {
    question: "Êtes-vous certifiés ?",
    answer:
      "Non. Nous ne revendiquons aucune certification ISO 27001 ou qualification professionnelle à ce jour. Notre équipe est issue du cursus Cybersécurité et Technologies Cloud de l'EST Sidi Bennour et applique une méthode documentée, inspirée des bonnes pratiques ANSSI, OWASP et DGSSI.",
  },
  {
    question: "L'espace client contient-il de vraies données ?",
    answer:
      "Non. L'espace client actuel est un environnement de démonstration : un bandeau permanent le signale et toutes les données affichées sont fictives. La version de production sera ouverte avec les premiers contrats AGDAL Care.",
  },
];

export const DOSSIER_CARDS = [
  {
    number: "01",
    title: "Résumé exécutif",
    points: [
      "Projet entrepreneurial porté par six étudiants de l'EST Sidi Bennour.",
      "Cinq offres : BabScan, BabInfra, AGDAL Lab, AGDAL Care, AGDAL Academy.",
      "Ambition : devenir la référence de la cyber-infrastructure de proximité pour les PME marocaines.",
    ],
  },
  {
    number: "02",
    title: "Problème & opportunité",
    points: [
      "Les PME sont ciblées par des attaques accessibles mais manquent de temps et de compétences internes.",
      "Les offres existantes sont souvent pensées pour les grands comptes.",
      "Un diagnostic gratuit et non intrusif lève la barrière d'entrée.",
    ],
  },
  {
    number: "03",
    title: "Offre & modèle économique",
    points: [
      "BabScan : acquisition par un diagnostic gratuit de 60 minutes.",
      "BabInfra : vente de matériel et d'intégration, commande ferme.",
      "AGDAL Care : abonnement récurrent de 1 200 à 5 000 DH HT/mois.",
      "AGDAL Academy : formation et sensibilisation, lancement à N+2 (objectif).",
    ],
  },
  {
    number: "04",
    title: "Marché & positionnement",
    points: [
      "380 230 entreprises actives au Maroc (2024, Observatoire TPME).",
      "Marché cyber marocain estimé à 144 M$ en 2025 (ordre de grandeur).",
      "Zone de lancement : El Jadida, puis Casablanca et couverture nationale à distance.",
    ],
  },
  {
    number: "05",
    title: "Go-to-market",
    points: [
      "Entrée par le Scan gratuit et la recommandation locale.",
      "Contenus pédagogiques (articles, FAQ, checklists) pour rassurer.",
      "Conversion progressive vers BabInfra puis AGDAL Care.",
    ],
  },
  {
    number: "06",
    title: "Équipe & gouvernance",
    points: [
      "Six associés aux rôles complémentaires, encadrés par Pr Mehdi GHARRAFI.",
      "Responsabilités réparties entre développement, infrastructure, sécurité, relation client et formation.",
      "Décisions collégiales et documentation systématique des livrables.",
    ],
  },
  {
    number: "07",
    title: "Prévisions financières — objectifs",
    points: [
      "Chiffre d'affaires objectif : 696 kDH en N (2027) → 7 380 kDH en N+4 (2031).",
      "160+ projets par an à horizon 2031 : objectif prévisionnel, non un réalisé.",
      "La récurrence AGDAL Care est le moteur de la marge.",
    ],
  },
  {
    number: "08",
    title: "Risques & mitigation",
    points: [
      "Cycle de vente long : Scan gratuit et synthèse sous 48 h ouvrées pour raccourcir la décision.",
      "Concentration géographique : couverture nationale à distance à partir de N+3.",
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
    body: "Nous rendons la cybersécurité accessible aux PME marocaines, à commencer par El Jadida (siège envisagé) ; Casablanca, première agence prévue.",
    notes: "Slide d'ouverture. 15 secondes.",
  },
  {
    id: "problem",
    kicker: "01 · Le problème",
    title: "Les PME sont devenues des cibles, sans les moyens des grands groupes.",
    accent: "cibles,",
    body: "Rançongiciels, phishing, sauvegardes jamais testées : les attaques sont accessibles, mais les PME manquent de temps et de compétences internes. Les offres classiques sont souvent pensées pour les grands comptes.",
    notes: "Ancrer le problème dans le vécu local, sans utiliser de données issues d'une fuite.",
  },
  {
    id: "solution",
    kicker: "02 · La solution",
    title: "Cinq offres, un parcours lisible.",
    accent: "lisible.",
    body: "BabScan : diagnostic non intrusif de 60 minutes, gratuit. BabInfra : matériel et intégration, commande ferme. AGDAL Care : suivi contractuel de 1 200 à 5 000 DH HT/mois. AGDAL Academy : sensibilisation des équipes.",
    notes: "Insister sur la progressivité : diagnostic → intégration → suivi → formation.",
  },
  {
    id: "market",
    kicker: "03 · Le marché",
    title: "380 230 entreprises actives au Maroc.",
    accent: "380 230",
    body: "Le marché marocain de la cybersécurité est estimé à 144 M$ en 2025 (ordre de grandeur). Notre cible initiale : les PME de El Jadida, puis Casablanca et le Maroc à distance.",
    notes: "Citations S1 et S2. Rappeler qu'il s'agit d'estimations.",
  },
  {
    id: "model",
    kicker: "04 · Le modèle",
    title: "Le scan gratuit ouvre la relation, Care la fait durer.",
    accent: "dure.",
    body: "Acquisition par BabScan, conversion vers BabInfra puis AGDAL Care. Objectif de chiffre d'affaires : 696 kDH en 2027, 7 380 kDH en 2031. Ce sont des objectifs du Business Plan, pas des réalisés.",
    notes: "Si question sur la marge : la récurrence Care est le moteur.",
  },
  {
    id: "proof",
    kicker: "05 · Preuve d'exécution",
    title: "Six associés, une méthode, des livrables.",
    accent: "méthode,",
    body: "Une fiche de cadrage, un indice de résilience /100, un synthèse sous 48 h ouvrées, une recette signée, un rapport mensuel. Six étudiants de l'EST Sidi Bennour encadrés par Pr Mehdi GHARRAFI.",
    notes: "Ne revendiquer aucune certification ni partenariat.",
  },
  {
    id: "roadmap",
    kicker: "06 · Feuille de route",
    title: "De la préparation au 160+ projets par an.",
    accent: "160+",
    body: "2027 : lancement et 696 kDH. N+2 : AGDAL Academy. N+3 : couverture nationale à distance, prévue. N+4 (2031) : 160+ projets par an et 7 380 kDH, objectifs.",
    notes: "La feuille de route est un scénario, pas une garantie.",
  },
  {
    id: "ask",
    kicker: "07 · L'échange",
    title: "Commencez par un Scan gratuit de 60 minutes.",
    accent: "Scan gratuit",
    body: "Aucun engagement. Un rapport clair sous 48 h ouvrées. Si aucune action critique n'est nécessaire, nous vous le dirons.",
    notes: "Appel à l'action : contact@agdal-it.ma ou formulaire de contact.",
  },
];

export type BoardItem = {
  title: string;
  detail: string;
  source?: SourceEntry["id"];
};
