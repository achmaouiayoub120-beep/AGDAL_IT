// Source unique de vérité pour les textes, mots en or, coordonnées et drapeaux de conformité d'AGDAL IT.
// Les contenus marqués // TODO(legal) correspondent exactement aux maquettes mais nécessitent une validation juridique/métier avant mise en production.

export const FEATURE_FLAGS = {
  // TODO(legal): Afficher les logos de technologies tierces à titre purement indicatif (aucun partenariat officiel revendiqué).
  SHOW_PARTNER_LOGOS: true,
  ENABLE_DEMO_AUTH: true,
} as const;

export interface NavItem {
  label: string;
  href: string;
  dropdown?: { label: string; description: string; href: string }[];
}

export const SITE_CONFIG = {
  brandName: "AGDAL",
  brandSuffix: "IT",
  slogan: "La confiance comme infrastructure.",
  videoUrl: "/assets/bg-kasbah-dusk.jpg", // Modale présentation interactive (remplaçable par URL vidéo MP4/YouTube)
  // TODO(legal): Coordonnées issues des maquettes à confirmer avant mise en production.
  contact: {
    addressLines: [
      "El Jadida, Maroc",
      "École Supérieure de Technologie",
      "Sidi Bennour",
    ],
    phone: "+212 6 12 34 56 78",
    email: "contact@agdal-it.ma",
    hours: "Lun – Ven : 9h00 – 18h00",
    // Coordonnées carte (El Jadida / axe Sidi Bennour) — à confirmer exactement avant lancement
    coordinates: {
      lat: 33.2316,
      lng: -8.5007,
      label: "AGDAL IT — El Jadida",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=El+Jadida,+Maroc",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
    youtube: "https://www.youtube.com",
    x: "https://x.com",
  },
  nav: [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/a-propos" },
    {
      label: "Nos Solutions",
      href: "/solutions",
      dropdown: [
        {
          label: "BabScan",
          description: "Diagnostic non intrusif & cybersécurité",
          href: "/solutions/babscan",
        },
        {
          label: "BabInfra",
          description: "Cloud, réseaux, serveurs & intégration",
          href: "/solutions/babinfra",
        },
        {
          label: "AGDAL Care",
          description: "Support, maintenance & suivi récurrent",
          href: "/solutions/agdal-care",
        },
        {
          label: "AGDAL Academy",
          description: "Formation & sensibilisation des équipes",
          href: "/solutions/agdal-academy",
        },
      ],
    },
    {
      label: "Expertises",
      href: "/expertises",
      dropdown: [
        {
          label: "Cybersécurité",
          description: "Diagnostic, protection & conformité 09-08",
          href: "/expertises#cybersecurite",
        },
        {
          label: "Cloud & Infrastructure",
          description: "Cloud hybride, virtualisation & migration",
          href: "/expertises#cloud",
        },
        {
          label: "Réseaux & Connectivité",
          description: "Réseaux d'entreprise, supervision & SD-WAN",
          href: "/expertises#reseaux",
        },
        {
          label: "Services Managés",
          description: "Maintenance proactive & accompagnement",
          href: "/expertises#services-manages",
        },
      ],
    },
    { label: "Études & Conseils", href: "/etudes-conseils" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;

export const HOME_CONTENT = {
  hero: {
    badge: "Votre partenaire IT au Maroc",
    titleBefore: "La confiance",
    titleLine2Before: "comme ",
    titleHighlight: "infrastructure.",
    subtitle:
      "AGDAL IT accompagne les PME marocaines avec des solutions innovantes en cybersécurité, cloud et infrastructure.",
    primaryCta: "Découvrir nos solutions",
    videoCta: "Voir la vidéo",
    reassurances: [
      { id: "security", label: "Sécurité renforcée" },
      { id: "performance", label: "Performance garantie" }, // TODO(legal): reformuler/nuancer selon engagement contractuel
      { id: "proximity", label: "Accompagnement de proximité" },
    ],
    locationBadge: {
      city: "El Jadida, Maroc",
      status: "Lancement & développement",
    },
  },
  solutionsSection: {
    eyebrow: "NOS SOLUTIONS",
    titleBefore: "Une offre complète pour votre ",
    titleHighlight: "entreprise",
    subtitle:
      "Des services sur mesure pour sécuriser, optimiser et faire évoluer votre système d'information.",
    cta: "Voir toutes nos solutions",
  },
  statsStrip: {
    items: [
      {
        id: "companies",
        value: "380K+",
        label: "Entreprises au Maroc",
        tooltip: "Source : Observatoire marocain de la TPME (380 230 personnes morales actives, 2024).",
      },
      {
        id: "market",
        value: "144M$",
        label: "Marché Cyber (2025)",
        tooltip: "Estimation sectorielle du marché marocain de la cybersécurité en 2025 (ordre de grandeur).",
      },
      {
        id: "projects",
        value: "160+",
        label: "Projets annuels (2031)",
        tooltip: "Objectif prévisionnel du Business Plan à l'horizon N+4 (2031), non un réalisé.", // TODO(legal)
      },
      {
        id: "quality",
        value: "100%",
        label: "Engagement Qualité",
        tooltip: "Engagement de rigueur documentée sur les livrables et la relation client.", // TODO(legal)
      },
    ],
    scriptQuote: "Innover aujourd'hui, protéger demain.",
  },
  aboutPreview: {
    eyebrow: "À PROPOS D'AGDAL IT",
    titleBefore: "Un partenaire de confiance pour une ",
    titleHighlight: "transformation digitale réussie.",
    description:
      "Fondée par une équipe passionnée d'experts en informatique, AGDAL IT place l'innovation, la qualité et la proximité au cœur de sa mission : accompagner les PME marocaines dans leur transformation digitale en toute sérénité.",
    cta: "En savoir plus",
    pillars: [
      "Expertise locale",
      "Solutions innovantes",
      "Accompagnement durable",
      "Vision africaine",
    ],
  },
};

export interface SolutionItem {
  slug: string;
  name: string;
  subtitle: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  cardImage: string;
  iconKey: "shield" | "cloud" | "headset" | "graduation";
  bullets: string[];
  deliverables: string[];
  pricingNote?: string;
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    slug: "babscan",
    name: "BabScan",
    subtitle: "Diagnostic & Cybersécurité",
    shortDesc: "Évaluez, protégez et renforcez votre sécurité.",
    longDesc:
      "Évaluez, protégez et renforcez votre système d'information grâce à notre diagnostic de sécurité avancé.",
    image: "/assets/card-babscan.jpg",
    cardImage: "/assets/card-babscan.jpg",
    iconKey: "shield",
    // TODO(legal): Le Business Plan prévoit un diagnostic non intrusif par défaut ; tout test d'intrusion exige une autorisation écrite explicite.
    bullets: [
      "Audit de sécurité",
      "Tests d'intrusion",
      "Recommandations sur mesure",
    ],
    deliverables: [
      "Indice de résilience sur 100 (méthode et périmètre documentés)",
      "Revue des sauvegardes, accès, MFA, postes et Wi-Fi",
      "Plan de protection AGDAL : 3 priorités et 3 actions concrètes",
    ],
    pricingNote: "Diagnostic initial structuré — périmètre défini par accord écrit préalable.",
  },
  {
    slug: "babinfra",
    name: "BabInfra",
    subtitle: "Cloud & Infrastructure",
    shortDesc: "Une infrastructure fiable et évolutive.",
    longDesc:
      "Une infrastructure fiable et évolutive pour accompagner votre croissance.",
    image: "/assets/card-babinfra.jpg",
    cardImage: "/assets/card-babinfra.jpg",
    iconKey: "cloud",
    bullets: [
      "Cloud & Virtualisation",
      "Réseaux & Serveurs",
      "Migration & Optimisation",
    ],
    deliverables: [
      "Dimensionnement serveurs, NAS, réseaux et licences",
      "Préparation et tests en amont avant déploiement sur site",
      "Documentation complète d'architecture et recette signée",
    ],
    pricingNote: "Projets d'intégration sur devis détaillé (prestation + matériel/cloud séparés).",
  },
  {
    slug: "agdal-care",
    name: "AGDAL Care",
    subtitle: "Support & Maintenance",
    shortDesc: "Un accompagnement continu et réactif.",
    longDesc:
      "Un accompagnement continu pour une informatique toujours opérationnelle.",
    image: "/assets/agent-headset-1.jpg",
    cardImage: "/assets/card-care.jpg",
    iconKey: "headset",
    bullets: [
      "Assistance réactive",
      "Maintenance préventive",
      "Suivi personnalisé",
    ],
    deliverables: [
      "Gammes proposées : Sour (Essentiel 10 postes), Borj (Pro 30 postes), Qasr (Premium 100 postes)",
      "Test de restauration trimestriel consigné (« l'exercice d'incendie »)",
      "Rapport mensuel « Le Bulletin du Gardien » et revue périodique",
    ],
    pricingNote: "Formules envisagées à partir de 1 200 DH / mois (tarifs indicatifs à valider au contrat).",
  },
  {
    slug: "agdal-academy",
    name: "AGDAL Academy",
    subtitle: "Formation & Sensibilisation",
    shortDesc: "Développez les compétences de vos équipes.",
    longDesc:
      "Développez les compétences de vos équipes en informatique.",
    image: "/assets/academy-class.jpg",
    cardImage: "/assets/academy-class.jpg",
    iconKey: "graduation",
    bullets: [
      "Formations sur mesure",
      "Cybersécurité",
      "Bonnes pratiques",
    ],
    deliverables: [
      "Ateliers de sensibilisation anti-hameçonnage (français & darija)",
      "Bonnes pratiques de mots de passe, MFA et sauvegardes",
      "Évaluation de progression avant / après session",
    ],
    pricingNote: "Sessions intra-entreprise sur mesure pour dirigeants et collaborateurs.",
  },
];

export const SOLUTIONS_PAGE_CONTENT = {
  hero: {
    eyebrow: "NOS SOLUTIONS",
    titleBefore: "Des solutions complètes pour une entreprise ",
    titleHighlight: "plus sûre, plus performante.",
    subtitle:
      "AGDAL IT vous accompagne avec une offre intégrée alliant cybersécurité, cloud et support informatique.",
    primaryCta: "Découvrir nos solutions",
    videoCta: "Voir la présentation",
  },
  bottomCta: "Parlons de votre projet",
};

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string;
  linkedin?: string;
  github?: string;
}

export const ABOUT_CONTENT = {
  hero: {
    eyebrow: "À PROPOS",
    titleBefore: "AGDAL ",
    titleHighlight: "IT",
    subtitleBefore: "Plus qu'un prestataire, ",
    subtitleHighlight: "un partenaire de confiance.",
    descriptionParts: [
      "AGDAL IT est née d'une vision claire : accompagner les PME marocaines dans leur ",
      "transformation",
      " numérique, avec des solutions fiables, innovantes et un support de proximité.",
    ],
    primaryCta: "Découvrir notre histoire",
    videoCta: "Voir notre vidéo",
  },
  teamSection: {
    eyebrow: "Notre Équipe",
    titleBefore: "Une équipe d'experts au service de ",
    titleHighlight: "votre réussite.",
    description:
      "Six passionnés d'informatique et d'innovation, réunis par un même objectif : faire d'AGDAL IT votre partenaire de confiance.",
    cta: "Rencontrer l'équipe",
    // TODO(legal): Les titres de poste affichés suivent les maquettes ; selon le Business Plan, l'affectation définitive des fonctions est une décision collective de l'équipe.
    members: [
      {
        id: "p1",
        name: "Ayoub Achmaoui",
        role: "Chef de Projet",
        photo: "/assets/team-01.jpg",
        bio: "DUT Génie Informatique (EST Sidi Bennour), Bachelor ISITW filière CSTC. Coordination de projet et architecture de solutions PME.",
      },
      {
        id: "p2",
        name: "Amira Dolf",
        role: "Responsable Sécurité",
        photo: "/assets/team-02.jpg",
        bio: "Membre cofondatrice — filière Cybersécurité et Technologies Cloud. Diagnostic BabScan et sensibilisation.",
      },
      {
        id: "p3",
        name: "Aicha El Mahdaoui",
        role: "Responsable Cloud",
        photo: "/assets/team-03.jpg",
        bio: "Membre cofondatrice — filière Cybersécurité et Technologies Cloud. Architectures cloud et migration.",
      },
      {
        id: "p4",
        name: "Widad El Gharzaz",
        role: "Développeur Senior",
        photo: "/assets/team-04.jpg",
        bio: "Membre cofondateur — filière Cybersécurité et Technologies Cloud. Développement et intégration logicielle.",
      },
      {
        id: "p5",
        name: "Moadh Elkamel",
        role: "Architecte Réseau",
        photo: "/assets/team-05.jpg",
        bio: "Membre cofondateur — filière Cybersécurité et Technologies Cloud. Réseaux, connectivité et supervision.",
      },
      {
        id: "p6",
        name: "Abdelhamid Chagdaly",
        role: "Responsable Support",
        photo: "/assets/team-06.jpg",
        bio: "Membre cofondateur — filière Cybersécurité et Technologies Cloud. Suivi opérationnel et support client.",
      },
    ] as TeamMember[],
  },
  story: {
    title: "Notre histoire & notre engagement",
    paragraphs: [
      "Née à El Jadida au sein de la filière Cybersécurité et Technologies Cloud, l'initiative AGDAL IT part d'un constat concret : les PME marocaines de 5 à 100 postes utilisent des outils numériques critiques sans toujours disposer d'une équipe dédiée pour relier diagnostic, matériel, sauvegardes testées et suivi continu.",
      "Notre approche repose sur un principe simple : « Le matériel ouvre la porte, l'abonnement la garde. » Nous privilégions la clarté des périmètres, les autorisations préalables écrites et la preuve régulière plutôt que les promesses irréalistes.",
    ],
  },
  bottomBand: {
    mission: {
      title: "Notre Mission",
      text: "Fournir des solutions informatiques sécurisées et évolutives, pour permettre aux PME de se concentrer sur leur cœur de métier.",
    },
    vision: {
      title: "Notre Vision",
      // TODO(legal): Ambition à long terme — non présentée comme une position déjà acquise.
      text: "Être le leader de la confiance numérique au Maroc, et un acteur clé en Afrique.",
    },
    values: {
      title: "Nos Valeurs",
      text: "Innovation • Proximité • Engagement • Excellence",
    },
    stats: [
      { value: "380K+", label: "Entreprises au Maroc" },
      { value: "100%", label: "Engagement Qualité" },
      // TODO(legal): "5+ Années d'expérience" vient de la maquette ; le projet AGDAL IT démarre en 2026–2027.
      { value: "5+", label: "Années d'expérience" },
    ],
  },
};

export const EXPERTISES_CONTENT = {
  hero: {
    eyebrow: "EXPERTISES & TECHNOLOGIES",
    titleBefore: "Une expertise complète pour un numérique ",
    titleHighlight: "sécurisé.",
    subtitle:
      "Chez AGDAL IT, nous maîtrisons les technologies de pointe pour vous offrir des solutions fiables, performantes et évolutives.",
    primaryCta: "Découvrir notre expertise",
    videoCta: "Voir notre savoir-faire",
  },
  pillars: [
    {
      id: "cybersecurite",
      title: "Cybersécurité",
      tagline: "Anticiper. Protéger. Rebondir.",
      image: "/assets/card-babscan.jpg",
      iconKey: "shield" as const,
      // TODO(legal): "Audit & Pentest" encadré par autorisation écrite préalable ; BabScan est non intrusif par défaut.
      bullets: [
        "Audit & Pentest",
        "Protection des infrastructures",
        "Conformité & RGPD",
      ],
      detail:
        "Évaluation des risques, durcissement des postes et serveurs, mise en place de la double authentification (MFA), tests de restauration trimestriels et alignement loi 09-08.",
    },
    {
      id: "cloud",
      title: "Cloud & Infrastructure",
      tagline: "Innover. Accélérer. Scaler.",
      image: "/assets/card-babinfra.jpg",
      iconKey: "cloud" as const,
      bullets: [
        "Cloud hybride & Migration",
        "Virtualisation & Datacenter",
        "Infrastructure évolutive",
      ],
      detail:
        "Conception d'architectures hybrides ou hébergées au Maroc, virtualisation des serveurs, sauvegarde externalisée et accompagnement à la réversibilité cloud.",
    },
    {
      id: "reseaux",
      title: "Réseaux & Connectivité",
      tagline: "Connecter. Optimiser. Sécuriser.",
      image: "/assets/card-network.jpg",
      iconKey: "network" as const,
      bullets: [
        "Réseaux d'entreprise",
        "Supervision & Monitoring",
        "Solutions SD-WAN",
      ],
      detail:
        "Segmentation LAN/VLAN, sécurisation Wi-Fi professionnel, pare-feu nouvelle génération, VPN inter-sites et supervision continue des équipements.",
    },
    {
      id: "services-manages",
      title: "Services Managés",
      tagline: "Un support fiable, en continu.",
      image: "/assets/agent-headset-2.jpg",
      iconKey: "settings" as const,
      // TODO(legal): Délais et plages horaires définis au contrat (le Business Plan ne promet pas un SOC 24/7 permanent au lancement).
      bullets: [
        "Assistance & Support 24/7",
        "Maintenance proactive",
        "Conseil & Accompagnement",
      ],
      detail:
        "Suivi des tickets via votre Espace Client, maintenance préventive planifiée, mises à jour maîtrisées et rapports mensuels lisibles.",
    },
  ],
  technologies: {
    label: "Nos technologies de référence",
    disclaimer:
      "Marques et technologies citées à titre indicatif pour les environnements maîtrisés ou intégrés — n'impliquent aucun partenariat officiel ni certification éditeur sans mention explicite.",
    badge: "Qualité & Conformité",
    items: [
      "Microsoft Azure",
      "AWS",
      "VMware",
      "Docker",
      "Linux",
      "Fortinet",
      "Cisco",
      "Palo Alto",
    ],
  },
  whyUs: {
    eyebrow: "POURQUOI CHOISIR AGDAL IT ?",
    titleBefore: "Une approche globale, un ",
    titleHighlight: "partenaire de confiance.",
    description:
      "Nous combinons expertise technique, proximité et engagement pour accompagner votre croissance durable.",
    stats: [
      // TODO(legal): "+5 ans d'expertise" issu de la maquette ; à valider juridiquement.
      { icon: "rocket", value: "+5 ans", label: "d'expertise" },
      { icon: "handshake", value: "100%", label: "Engagement" },
      { icon: "pin", value: "Maroc", label: "Proximité locale" },
      { icon: "star", value: "Excellence", label: "Qualité de service" },
    ],
    cta: "Nous contacter",
  },
};

export interface ArticleItem {
  slug: string;
  category: "Cybersécurité" | "Cloud" | "Conseils" | "Bulletin";
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  tags: string[];
  body: string[];
}

export const ARTICLES_DATA: ArticleItem[] = [
  {
    slug: "10-bonnes-pratiques-securiser-pme",
    category: "Cybersécurité",
    date: "15 Nov. 2026",
    title: "Les 10 bonnes pratiques pour sécuriser votre PME",
    excerpt: "Découvrez les gestes essentiels pour protéger votre entreprise...",
    image: "/assets/article-cyber.jpg",
    readTime: "5 min",
    tags: ["PME", "MFA", "Sauvegardes", "Hygiène numérique"],
    body: [
      "Pour une PME de 5 à 100 postes, la majorité des incidents évitables reposent sur des fondamentaux simples mais appliqués avec régularité : activation de l'authentification multifacteur (MFA), séparation des comptes administrateurs et sauvegardes isolées.",
      "Une copie de sauvegarde non testée ne garantit pas la reprise d'activité. AGDAL IT recommande un test de restauration trimestriel consigné (« l'exercice d'incendie ») afin de mesurer le délai réel de récupération.",
      "Enfin, la sensibilisation des équipes face aux tentatives d'hameçonnage renforcées par l'IA réduit fortement l'exposition opérationnelle sans alourdir le quotidien.",
    ],
  },
  {
    slug: "pourquoi-migrer-vers-le-cloud",
    category: "Cloud",
    date: "08 Nov. 2026",
    title: "Pourquoi migrer vers le Cloud ?",
    excerpt: "Avantages, cas d'usage et conseils pour une migration réussie...",
    image: "/assets/article-cloud.jpg",
    readTime: "6 min",
    tags: ["Cloud", "Réversibilité", "Infrastructure", "Maroc"],
    body: [
      "La migration vers le Cloud permet aux PME marocaines d'adapter leurs ressources à la croissance sans immobiliser d'importants investissements matériels initiaux, tout en améliorant la continuité de service.",
      "Un projet Cloud maîtrisé commence par un inventaire des applications, l'évaluation de la latence, la vérification des exigences de la loi 09-08 et la définition claire d'une stratégie de réversibilité.",
      "Avec BabInfra, nous préparons chaque bascule sur un périmètre documenté avant toute mise en production.",
    ],
  },
  {
    slug: "digitalisation-pme-par-ou-commencer",
    category: "Conseils",
    date: "01 Nov. 2026",
    title: "Digitalisation des PME : par où commencer ?",
    excerpt: "Guide pratique pour une transition numérique maîtrisée...",
    image: "/assets/article-conseils.jpg",
    readTime: "4 min",
    tags: ["Transformation digitale", "Gouvernance", "PME Maroc"],
    body: [
      "Digitaliser une PME ne consiste pas à empiler des outils isolés, mais à aligner équipements, réseau, sauvegarde et processus métiers autour d'un schéma cohérent.",
      "Commencer par un état des lieux objectif (comme BabScan) aide les dirigeants à prioriser les actions selon l'impact opérationnel et le budget disponible.",
      "L'accompagnement sur la durée garantit que les équipes adoptent réellement les nouveaux outils en toute confiance.",
    ],
  },
  {
    slug: "bulletin-du-gardien-1",
    category: "Bulletin",
    date: "25 Oct. 2026",
    title: "Bulletin du Gardien #1",
    excerpt: "Actualités, analyses et conseils sécurité du mois...",
    image: "/assets/article-bulletin.jpg",
    readTime: "3 min",
    tags: ["Bulletin du Gardien", "Windows Server", "Veille PME"],
    body: [
      "Bienvenue dans le premier numéro du Bulletin du Gardien, le rendez-vous mensuel d'AGDAL IT dédié aux dirigeants et responsables informatiques de PME marocaines.",
      "Point d'attention technique : Microsoft prévoit la fin du support étendu de Windows Server 2016 le 12 janvier 2027. Il est recommandé d'inventorier vos serveurs concernés et de planifier une trajectoire de mise à niveau ou de migration.",
      "Rappel conformité : conformément aux bonnes pratiques CNDP (loi 09-08), assurez-vous que vos flux de données personnelles et vos sauvegardes sont documentés et protégés.",
    ],
  },
];

export const RESOURCES_CONTENT = {
  hero: {
    eyebrow: "ÉTUDES & CONSEILS",
    titleBefore: "Informez-vous. Anticipez. Prenez une ",
    titleHighlight: "longueur d'avance.",
    subtitle:
      "Analyses, conseils et ressources pour accompagner la transformation numérique et renforcer la cybersécurité de votre entreprise.",
    primaryCta: "Explorer nos ressources",
    videoCta: "Voir notre expertise",
  },
  articlesHeadingBefore: "Nos Articles & ",
  articlesHeadingHighlight: "Ressources",
  newsletter: {
    title: "Restez informé",
    description:
      "Recevez nos conseils, actualités et alertes sécurité directement dans votre boîte mail.",
    placeholder: "Votre adresse email",
  },
  academyCard: {
    title: "AGDAL Academy",
    description: "Formations et ateliers pour renforcer vos compétences IT.",
    cta: "Découvrir la formation",
  },
  benefits: [
    { icon: "book", label: "Expertise locale au Maroc" },
    // TODO(legal): Libellés issus de la maquette à valider selon les certifications effectivement détenues.
    { icon: "shield", label: "Conseils certifiés et fiables" },
    { icon: "handshake", label: "Accompagnement personnalisé" },
    { icon: "headset", label: "Support réactif 24/7" },
  ],
  quote: {
    before: "« Une connaissance partagée pour une ",
    highlight: "entreprise plus sûre.",
    after: " »",
    cta: "Nous contacter",
  },
};

export const CONTACT_CONTENT = {
  hero: {
    eyebrow: "CONTACTEZ-NOUS",
    titleBefore: "Parlons de votre projet ",
    titleHighlight: "ensemble.",
    subtitle:
      "Notre équipe est à votre écoute pour vous conseiller et vous accompagner dans votre transformation digitale.",
    reassurances: [
      "Réponse rapide sous 24h",
      "Conseil personnalisé",
      "Accompagnement de A à Z",
    ],
    scriptBefore: "AGDAL IT à vos côtés, à El Jadida et partout au ",
    scriptHighlight: "Maroc.",
  },
  bottomBanner: {
    title: "Une question ? Un conseil ?",
    subtitle: "Notre équipe est disponible pour vous aider.",
    script: "Construisons ensemble une infrastructure plus sûre.",
  },
};
