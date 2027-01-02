// Source unique de vérité pour les textes, mots en or, coordonnées et drapeaux de conformité d'AGDAL IT.
// Les contenus marqués // TODO(legal) correspondent exactement aux maquettes mais nécessitent une validation juridique/métier avant mise en production.

export const FEATURE_FLAGS = {
  // TODO(legal): Afficher les logos de technologies tierces à titre purement indicatif (aucun partenariat officiel revendiqué).
  SHOW_PARTNER_LOGOS: false,
  ENABLE_DEMO_AUTH: false,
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
  // Coordonnées issues des maquettes : masquées tant qu'elles n'ont pas été confirmées par l'équipe.
  contact: {
    addressLines: [
      "Siège envisagé : El Jadida",
      "Axe Tanger–Casablanca–El Jadida · agence à Casablanca étudiée après 2030",
      "Maroc",
    ],
    phone: "+212 6 29 14 95 33",
    email: "contact@agdal-it.ma",
    hours: "Lun – Ven : 9h00 – 18h00",
    verified: {
      phone: true,
      email: true,
      social: false,
    },
    // Marqueur carte : El Jadida, siège envisagé du projet.
    coordinates: {
      lat: 33.2316,
      lng: -8.5007,
      label: "AGDAL IT — El Jadida (siège envisagé)",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=El+Jadida,+Maroc",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
    youtube: "https://www.youtube.com",
    x: "https://x.com",
  },
  nav: [
    {
      label: "Solutions",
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
          label: "AGDAL Lab",
          description: "Préparation, tests & contrôle qualité",
          href: "/solutions/agdal-lab",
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
        {
          label: "Expertises",
          description: "Cybersécurité, cloud, réseaux & services managés",
          href: "/expertises",
        },
      ],
    },
    { label: "Tarifs", href: "/tarifs" },
    { label: "Méthode", href: "/methode" },
    {
      label: "Marché & preuves",
      href: "/marche",
      dropdown: [
        {
          label: "Marché & opportunité",
          description: "Chiffres clés, TAM/SAM/SOM et zone de lancement",
          href: "/marche",
        },
        {
          label: "Feuille de route",
          description: "Préparation en 2027, lancement envisagé en 2028",
          href: "/feuille-de-route",
        },
        {
          label: "Dossier & rapport de projet",
          description: "Lecture guidée et PDF complet",
          href: "/dossier",
        },
        {
          label: "Trust Center",
          description: "Ce qui est en place, en cours, planifié",
          href: "/trust-center",
        },
        {
          label: "Mode jury",
          description: "Présentation en 8 slides, plein écran",
          href: "/presentation",
        },
      ],
    },
    {
      label: "Ressources",
      href: "/etudes-conseils",
      dropdown: [
        {
          label: "Études & Conseils",
          description: "Articles, guides et bonnes pratiques",
          href: "/etudes-conseils",
        },
        {
          label: "Simulateur de résilience",
          description: "10 questions, résultat immédiat",
          href: "/demo",
        },
        {
          label: "FAQ",
          description: "Réponses directes aux questions fréquentes",
          href: "/faq",
        },
        {
          label: "Sources & références",
          description: "Chaque chiffre a une origine",
          href: "/sources",
        },
      ],
    },
    { label: "À propos", href: "/a-propos" },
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
      { id: "performance", label: "Performance mesurée, preuve chaque mois" },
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
        value: "144,6 M$",
        label: "Marché cyber marocain 2025",
        tooltip: "Estimation Mordor Intelligence : 144,6 M$ en 2025, 238,1 M$ visés en 2031.",
      },
      {
        id: "projects",
        value: "25",
        label: "Abonnés Care visés fin 2030",
        tooltip: "Objectif prévisionnel du rapport de projet 2026–2027, non un réalisé.",
      },
      {
        id: "quality",
        value: "2027",
        label: "Préparation, sans vente",
        tooltip: "Projet en pré-création, validation académique. Création et lancement envisagés en 2028.",
      },
    ],
    scriptQuote: "Innover aujourd'hui, protéger demain.",
  },
  aboutPreview: {
    eyebrow: "À PROPOS D'AGDAL IT",
    titleBefore: "Un partenaire de confiance pour une ",
    titleHighlight: "transformation digitale réussie.",
    description:
      "Fondée par six étudiants en Cybersécurité et Technologies Cloud (EST Sidi Bennour), AGDAL IT place l'innovation, la qualité et la proximité au cœur de sa mission : accompagner les PME marocaines dans leur transformation digitale en toute sérénité.",
    cta: "En savoir plus",
    pillars: [
      "Expertise locale",
      "Solutions innovantes",
      "Accompagnement durable",
      "Vision africaine",
    ],
  },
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
    titleBefore: "Six associés, six pôles, ",
    titleHighlight: "une même exigence.",
    description:
      "Six associés du Bachelor CSTC de l’EST Sidi Bennour, chacun responsable d’un pôle. Pas de titres inventés : des rôles écrits, assumés en public.",
    cta: "Rencontrer l'équipe",
    members: [
      {
        id: "p1",
        name: "Ayoub Achmaoui",
        role: "Gérant — direction et finance",
        photo: "/assets/team-01.jpg",
        bio: "Membre fondateur — filière Cybersécurité et Technologies Cloud. Direction du projet et finances. Seul gérant.",
        github: "https://github.com/achmaouiayoub120-beep",
        // linkedin: à ajouter quand l'URL réelle sera fournie (idem pour les 5 autres membres).
      },
      {
        id: "p2",
        name: "Amira Dolf",
        role: "Administration, contrats et factures",
        photo: "/assets/team-02.jpg",
        bio: "Membre cofondatrice — filière Cybersécurité et Technologies Cloud. Administration, contrats, factures et lien avec le cabinet comptable externe, à choisir.",
      },
      {
        id: "p3",
        name: "Aicha El Mahdaoui",
        role: "Ressources humaines et suivi client",
        photo: "/assets/team-03.jpg",
        bio: "Membre cofondatrice — filière Cybersécurité et Technologies Cloud. Ressources humaines et suivi des clients.",
      },
      {
        id: "p4",
        name: "Widad El Gharzaz",
        role: "Marketing, communication et Academy",
        photo: "/assets/team-04.jpg",
        bio: "Membre cofondatrice — filière Cybersécurité et Technologies Cloud. Marketing, communication et ateliers AGDAL Academy.",
      },
      {
        id: "p5",
        name: "Mouadh Elkamel",
        role: "Technique et laboratoire",
        photo: "/assets/team-05.jpg",
        bio: "Membre fondateur — filière Cybersécurité et Technologies Cloud. Technique, réseaux, serveurs et laboratoire AGDAL Lab.",
      },
      {
        id: "p6",
        name: "Abdelhamid Chagdaly",
        role: "Commerce et cybersécurité",
        photo: "/assets/team-06.jpg",
        bio: "Membre fondateur — filière Cybersécurité et Technologies Cloud. Commerce et cybersécurité.",
      },
    ] as TeamMember[],
  },
  story: {
    title: "Notre histoire & notre engagement",
    paragraphs: [
      "Née à El Jadida au sein de la filière Cybersécurité et Technologies Cloud, l'initiative AGDAL IT part d'un constat concret : les PME marocaines utilisent des outils numériques critiques sans toujours disposer d'une équipe dédiée pour relier diagnostic, matériel, sauvegardes testées et suivi. Projet en pré-création, validation académique : préparation en 2027 sans vente, création et lancement envisagés en 2028, siège envisagé à El Jadida sur l'axe Tanger–Casablanca–El Jadida.",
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
      text: "Notre ambition : devenir la référence de la cyber-infrastructure de proximité pour les PME marocaines.",
    },
    values: {
      title: "Nos Valeurs",
      text: "Innovation • Proximité • Engagement • Excellence",
    },
    stats: [
      { value: "380K+", label: "Entreprises au Maroc" },
      { value: "6", label: "Associés fondateurs" },
      { value: "5", label: "Offres complémentaires" },
    ],
  },
};

export const EXPERTISES_CONTENT = {
  hero: {
    eyebrow: "EXPERTISES & TECHNOLOGIES",
    titleBefore: "Une expertise complète pour un numérique ",
    titleHighlight: "sécurisé.",
    subtitle:
      "Chez AGDAL IT, nous pratiquons les technologies de référence pour vous offrir des solutions fiables, performantes et évolutives.",
    primaryCta: "Découvrir notre expertise",
    videoCta: "Voir notre savoir-faire",
  },
  pillars: [
    {
      id: "cybersecurite",
      title: "Cybersécurité",
      tagline: "Anticiper. Protéger. Rebondir.",
      image: "/assets/real/bureau-pme-maroc.webp",
      iconKey: "shield" as const,
      bullets: [
        "Diagnostic non intrusif BabScan",
        "Protection des infrastructures",
        "Sensibilisation des équipes",
      ],
      detail:
        "Diagnostic non intrusif, durcissement des postes et serveurs, double authentification (MFA) et tests de restauration selon la formule Care. L'audit approfondi, le test d'intrusion et le conseil juridique (dont la loi 09-08) sont des prestations externes, uniquement avec l'accord du client.",
    },
    {
      id: "cloud",
      title: "Cloud & Infrastructure",
      tagline: "Innover. Accélérer. Scaler.",
      image: "/assets/real/reseau-serveur.webp",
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
      image: "/assets/real/laboratoire-preparation.webp",
      iconKey: "network" as const,
      bullets: [
        "Réseaux d'entreprise",
        "Wi-Fi professionnel et pare-feu",
        "Supervision selon la formule Care",
      ],
      detail:
        "Segmentation LAN/VLAN, sécurisation Wi-Fi professionnel, pare-feu et VPN. Le câblage, la fibre et la téléphonie IP sont des prestations externes, uniquement avec l'accord du client.",
    },
    {
      id: "services-manages",
      title: "Services Managés",
      tagline: "Un support du lundi au vendredi, 9 h – 18 h.",
      image: "/assets/real/confiance-partenariat.webp",
      iconKey: "settings" as const,
      bullets: [
        "Prise en charge visée : 8 h, 4 h ou 2 h ouvrées",
        "Maintenance planifiée",
        "Rapport mensuel lisible",
      ],
      detail:
        "Suivi des tickets, maintenance préventive planifiée, mises à jour maîtrisées et rapport mensuel lisible. Les délais sont des délais visés, mesurés pendant 3 mois puis écrits dans les contrats. Pas de support 24/24.",
    },
  ],
  technologies: {
    label: "Technologies étudiées ou envisagées",
    disclaimer:
      "Technologies citées à titre indicatif, étudiées ou envisagées pour de futurs déploiements — aucun partenariat officiel ni certification éditeur ne sont revendiqués ; les logos identifient les technologies citées à ce stade du projet en pré-création.",
    badge: "Méthode & rigueur",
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
    practiced: ["VMware", "Docker", "Linux"],
  },
  whyUs: {
    eyebrow: "POURQUOI CHOISIR AGDAL IT ?",
    titleBefore: "Une approche globale, un ",
    titleHighlight: "partenaire de confiance.",
    description:
      "Nous combinons expertise technique, proximité et engagement pour accompagner votre croissance durable.",
    stats: [
      { icon: "rocket", value: "6", label: "associés" },
      { icon: "handshake", value: "5", label: "offres" },
      { icon: "pin", value: "Maroc", label: "Proximité locale" },
      { icon: "star", value: "1", label: "contrat unique" },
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
    excerpt:
      "Découvrez les dix gestes essentiels pour protéger votre PME : MFA, sauvegardes testées, mises à jour et sensibilisation.",
    image: "/assets/real/reseau-serveur.webp",
    readTime: "5 min",
    tags: ["PME", "MFA", "Sauvegardes", "Hygiène numérique"],
    body: [
      "Pour une PME de 5 à 100 postes, la majorité des incidents évitables reposent sur des fondamentaux simples mais appliqués avec régularité. Voici les dix bonnes pratiques que nous recommandons de mettre en place avant tout investissement lourd.",
      "1. Activer l'authentification multifacteur (MFA) sur la messagerie et les accès administrateur. 2. Séparer les comptes administrateur des comptes utilisés au quotidien. 3. Mettre en place des sauvegardes 3-2-1, dont une copie isolée ou hors ligne. 4. Tester une restauration complète au moins une fois par trimestre. 5. Appliquer les correctifs de sécurité chaque mois sur les postes et les serveurs.",
      "6. Tenir un inventaire à jour des postes, logiciels, licences et accès. 7. Déployer un gestionnaire de mots de passe plutôt que des mots de passe partagés. 8. Isoler le Wi-Fi invité du réseau interne. 9. Sensibiliser les équipes à l'hameçonnage renforcé par l'IA. 10. Rédiger une procédure écrite de réponse aux incidents et revoir les accès chaque année.",
      "Une copie de sauvegarde non testée ne garantit pas la reprise d'activité. AGDAL IT recommande un test de restauration trimestriel consigné (« l'exercice d'incendie ») afin de mesurer le délai réel de récupération.",
      "Enfin, la sensibilisation des équipes face aux tentatives d'hameçonnage renforcées par l'IA réduit fortement l'exposition opérationnelle sans alourdir le quotidien.",
    ],
  },
  {
    slug: "pourquoi-migrer-vers-le-cloud",
    category: "Cloud",
    date: "08 Nov. 2026",
    title: "Pourquoi migrer vers le Cloud ?",
    excerpt:
      "Avantages, cas d'usage et conseils pour réussir une migration cloud maîtrisée et réversible.",
    image: "/assets/real/laboratoire-preparation.webp",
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
    excerpt:
      "Guide pratique pour une transition numérique maîtrisée, de l'inventaire au support quotidien.",
    image: "/assets/real/bureau-pme-maroc.webp",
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
    excerpt:
      "Le premier numéro du Bulletin du Gardien : actualités, analyses et conseils sécurité du mois.",
    image: "/assets/real/confiance-partenariat.webp",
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
    description: "Ateliers de sensibilisation inclus dans AGDAL Care Pro et Premium.",
    cta: "Découvrir la formation",
  },
  benefits: [
    { icon: "book", label: "Expertise locale au Maroc" },
    { icon: "shield", label: "Conseils sourcés et vérifiables" },
    { icon: "handshake", label: "Accompagnement personnalisé" },
    { icon: "headset", label: "Support lundi–vendredi, 9 h – 18 h" },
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
      "Réponse sous 48 h ouvrées",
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
