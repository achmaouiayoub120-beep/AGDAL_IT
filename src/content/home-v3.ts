/**
 * Contenu de la page d'accueil V3 « Lumière ».
 * Aucun chiffre inventé : les repères renvoient aux sources publiques (S1, S2)
 * ou aux engagements écrits de l'offre (BabScan 60 min, rapport sous 24 h ouvrées).
 */

export interface ProjectorAngle {
  id: string;
  label: string;
  description: string;
  fix: string;
  critical: boolean;
  /** Position du point sur la scène, en pourcentage (0–100). */
  x: number;
  y: number;
}

export const HOME_V3 = {
  hero: {
    eyebrow: "Diagnostic & cybersécurité · Sidi Bennour — El Jadida",
    title: "Votre entreprise a un angle mort. Nous l'éclairons.",
    highlightWords: ["éclairons."],
    description:
      "AGDAL IT diagnostique, protège et accompagne les PME marocaines : un Scan non intrusif de 60 minutes, des délais écrits et zéro jargon inutile.",
    primaryCta: { label: "Réserver mon Scan gratuit", href: "/contact?solution=BabScan" },
    secondaryCta: { label: "Estimer ma résilience", href: "/demo" },
    trustLine: ["Sans engagement", "Rapport sous 24 h ouvrées", "À distance ou sur site"],
    projector: {
      kicker: "BabScan · Le projecteur",
      title: "Révélez ce que l'on ne voit pas",
      status: "Diagnostic en direct",
      hint: "Cliquez sur une zone d'ombre pour l'éclairer.",
      allLit: "Tout éclairer",
      reset: "Réinitialiser",
      scoreLabel: "Indice de résilience",
      scoreStart: 22,
      scoreEnd: 72,
      scoreUnit: "/100",
      footnote:
        "Démonstration illustrative : ces cinq angles morts sont des constats fréquents en PME. L'indice affiché est un exemple de rapport.",
      angles: [
        {
          id: "wifi-invite",
          label: "Wi-Fi invité sur réseau interne",
          description:
            "Le réseau invité est raccordé au réseau interne de l'entreprise : un visiteur peut atteindre vos fichiers et vos imprimantes.",
          fix: "Créer un VLAN invité isolé du réseau de production.",
          critical: true,
          x: 16,
          y: 51,
        },
        {
          id: "server-2016",
          label: "Serveur Windows Server 2016",
          description:
            "Fin du support étendu le 12 janvier 2027 : sans trajectoire de migration, les correctifs de sécurité s'arrêteront.",
          fix: "Inventorier les rôles hébergés et planifier la migration.",
          critical: true,
          x: 26,
          y: 68,
        },
        {
          id: "sauvegardes",
          label: "Sauvegardes non testées",
          description:
            "Aucun test de restauration régulier n'est planifié. Une sauvegarde jamais restaurée est une hypothèse, pas une garantie.",
          fix: "Planifier un test de restauration trimestriel et le consigner.",
          critical: true,
          x: 82,
          y: 22,
        },
        {
          id: "procedure",
          label: "Aucune procédure d'incident",
          description:
            "En cas de cyberattaque, pas de procédure écrite ni de contact d'urgence : les premières minutes décident de tout.",
          fix: "Rédiger une fiche réflexe d'une page et désigner un référent.",
          critical: true,
          x: 70,
          y: 39,
        },
        {
          id: "comptes-admin",
          label: "Compte administrateur partagé",
          description:
            "Plusieurs utilisateurs partagent le même identifiant administrateur : impossible de savoir qui a fait quoi en cas d'incident.",
          fix: "Séparer les comptes, activer la double authentification.",
          critical: true,
          x: 77,
          y: 75,
        },
      ] satisfies ProjectorAngle[],
    },
  },

  stats: [
    {
      value: "380 230",
      label: "Entreprises actives au Maroc",
      note: "Personnes morales recensées, 2024",
      sourceId: "S1",
    },
    {
      value: "144 M$",
      label: "Marché cyber marocain (2025)",
      note: "Estimation sectorielle, ordre de grandeur",
      sourceId: "S2",
    },
    {
      value: "60 min",
      label: "Durée du Scan BabScan",
      note: "Gratuit et non intrusif",
      sourceId: "",
    },
    {
      value: "24 h",
      label: "Délai de remise du rapport",
      note: "Heures ouvrées",
      sourceId: "",
    },
  ],

  manifesto: {
    eyebrow: "Le constat",
    title: "Un angle mort ne se voit pas depuis le bureau.",
    highlightWords: ["bureau."],
    paragraphs: [
      "La plupart des incidents qui paralysent une PME ne viennent pas d'un attaquant sophistiqué. Ils naissent d'une sauvegarde jamais testée, d'un compte administrateur partagé, d'un serveur oublié ou d'un réseau invité trop ouvert.",
      "Nous ne vendons ni peur ni promesse de sécurité absolue. Nous apportons une méthode lisible : observer sans modifier, documenter ce qui est constaté, prioriser ce qui coûte le plus cher à ignorer.",
    ],
    principles: [
      {
        number: "01",
        title: "La preuve avant la promesse",
        text: "Un indice /100, trois actions priorisées, un rapport que vous pouvez lire et partager — même si rien n'est urgent.",
      },
      {
        number: "02",
        title: "Des délais écrits, pas des intentions",
        text: "Le périmètre, les prix et les délais figurent au contrat. Le support est assuré du lundi au vendredi, de 9 h à 18 h.",
      },
      {
        number: "03",
        title: "Votre équipe reste autonome",
        text: "Chaque installation est documentée et remise. Nous formons vos équipes aux réflexes utiles, sans les rendre dépendantes.",
      },
    ],
  },

  offers: {
    eyebrow: "Les offres",
    title: "Quatre briques, un seul interlocuteur.",
    highlightWords: ["interlocuteur."],
    description:
      "Diagnostiquer, équiper, maintenir, former : chaque brique peut vivre seule, et toutes s'articulent autour du même diagnostic initial.",
    items: [
      {
        code: "01",
        slug: "babscan",
        name: "BabScan",
        tag: "Diagnostic",
        price: "Gratuit · 60 min",
        description:
          "Un état des lieux non intrusif de votre socle : sauvegardes, accès, réseau et pratiques. Un rapport lisible sous 24 h ouvrées, même si aucune action critique n'est nécessaire.",
        points: ["Non intrusif", "Indice de résilience /100", "Rapport sous 24 h ouvrées"],
        href: "/solutions/babscan",
        cta: "Réserver un Scan",
        featured: true,
      },
      {
        code: "02",
        slug: "babinfra",
        name: "BabInfra",
        tag: "Matériel & intégration",
        price: "Sur devis après diagnostic",
        description:
          "Postes, réseau, serveurs et sauvegardes : nous fournissons, installons et documentons. Commande ferme, acompte 50 %, solde à la recette signée.",
        points: ["Packs Sour, Borj, Qasr", "Matériel fourni et installé", "Recette signée"],
        href: "/solutions/babinfra",
        cta: "Voir BabInfra",
        featured: false,
      },
      {
        code: "03",
        slug: "agdal-care",
        name: "AGDAL Care",
        tag: "Suivi contractuel",
        price: "Dès 1 200 DH HT / mois",
        description:
          "Un abonnement mensuel pour garder le socle à jour, vérifier les sauvegardes et répondre dans un délai écrit. Support du lundi au vendredi, 9 h – 18 h.",
        points: ["Essentiel 1 200 · Pro 2 500 · Premium 5 000", "Délais écrits : 4 h ouvrées ou 1 h", "Rapport mensuel et revue de contrat"],
        href: "/solutions/agdal-care",
        cta: "Comparer les formules",
        featured: false,
      },
      {
        code: "04",
        slug: "agdal-academy",
        name: "AGDAL Academy",
        tag: "Formation & sensibilisation",
        price: "Sur devis · liste d'attente ouverte",
        description:
          "Des formats courts pour que les équipes reconnaissent une fraude, réagissent vite et alertent le bon interlocuteur. Aucun diplôme ni titre professionnel n'est délivré.",
        points: ["Sensibilisation phishing", "Hygiène numérique", "Atelier de crise"],
        href: "/solutions/agdal-academy",
        cta: "Découvrir Academy",
        featured: false,
      },
    ],
  },

  report: {
    eyebrow: "Le livrable",
    title: "Ce que vous recevez sous 24 h ouvrées.",
    highlightWords: ["24", "heures", "ouvrées."],
    description:
      "Pas de tableau de bord illisible ni de rapport de 80 pages. Une synthèse d'une dizaine de pages, un indice, et trois actions classées par urgence.",
    score: 72,
    scoreLabel: "Indice de résilience",
    scoreNote: "Exemple de rapport",
    priorities: [
      "Tester une restauration réelle sous 30 jours.",
      "Séparer les comptes administrateur et activer la double authentification.",
      "Isoler le Wi-Fi invité et planifier la sortie du serveur 2016.",
    ],
    items: [
      {
        title: "Un indice de résilience /100",
        text: "Quatre axes observés : sauvegardes, accès, réseau et réponse à incident.",
      },
      {
        title: "Trois actions priorisées",
        text: "Classées par urgence et par effort, avec le geste concret à réaliser.",
      },
      {
        title: "Un périmètre noir sur blanc",
        text: "Ce qui a été observé, ce qui ne l'a pas été, et aucune modification sans autorisation écrite.",
      },
    ],
    footnote: "Non intrusif · aucune modification sans autorisation écrite",
  },

  sectors: {
    eyebrow: "Secteurs",
    title: "Penser à votre métier, pas seulement à vos machines.",
    highlightWords: ["métier,"],
    description:
      "Les mêmes fondamentaux ne se traduisent pas de la même façon dans un cabinet comptable, un atelier ou un site e-commerce. Voici les points d'attention que nous rencontrons le plus souvent.",
    items: [
      {
        icon: "calculator",
        label: "Cabinets comptables & expertise",
        text: "Dossiers clients, accès partagés et archivage : la confidentialité se joue autant dans les habitudes que dans le réseau.",
      },
      {
        icon: "heart",
        label: "Santé & cliniques",
        text: "Dossiers patients et postes partagés : segmentez les accès et vérifiez la continuité de service.",
      },
      {
        icon: "factory",
        label: "Industrie & ateliers",
        text: "Postes de production, serveurs anciens et Wi-Fi d'atelier : inventoriez avant qu'une panne n'arrête la ligne.",
      },
      {
        icon: "shopping",
        label: "E-commerce & distribution",
        text: "Commandes, paiements et messagerie : protégez les accès et préparez la reprise après incident.",
      },
      {
        icon: "scale",
        label: "Cabinets d'avocats & conseil",
        text: "Secret professionnel : chiffrement, double authentification et sauvegardes réellement testées.",
      },
      {
        icon: "graduation",
        label: "Écoles & centres de formation",
        text: "Comptes partagés et équipements ouverts : une hygiène simple et une charte d'usage claire.",
      },
    ],
  },

  compare: {
    eyebrow: "Ce qui change",
    title: "Avant le Scan, après le Scan.",
    description:
      "Le diagnostic ne transforme pas votre système en une nuit. Il rend visibles les écarts et fixe un ordre de priorité.",
    rows: [
      { topic: "Sauvegardes", before: "Des copies jamais restaurées", after: "Une restauration testée et consignée chaque trimestre" },
      { topic: "Accès", before: "Un identifiant administrateur partagé", after: "Des comptes séparés et la double authentification sur les accès clés" },
      { topic: "Incident", before: "On improvise quand ça tombe", after: "Une procédure écrite et un contact d'urgence" },
      { topic: "Décision", before: "Investir à l'aveugle", after: "Un indice /100 et trois actions priorisées" },
    ],
  },

  method: {
    eyebrow: "La méthode",
    title: "Trois rendez-vous suffisent pour démarrer.",
    highlightWords: ["démarrer."],
    description:
      "Un cadrage, un diagnostic, un rapport. Vous décidez ensuite en toute connaissance de cause — y compris de ne rien nous confier.",
    steps: [
      {
        number: "01",
        title: "Écouter",
        duration: "30 min",
        text: "Votre activité, vos contraintes, le périmètre à observer. Aucun prérequis technique.",
      },
      {
        number: "02",
        title: "Diagnostiquer",
        duration: "60 min",
        text: "BabScan observe sans bloquer ni modifier : sauvegardes, comptes, mises à jour, réseau, pratiques.",
      },
      {
        number: "03",
        title: "Prioriser",
        duration: "Sous 24 h ouvrées",
        text: "Un rapport lisible, un indice /100 et trois actions classées par urgence.",
      },
    ],
    cta: "Voir la méthode complète",
    ctaHref: "/methode",
  },

  trust: {
    eyebrow: "Confiance",
    title: "Ce que nous documentons, pas ce que nous promettons.",
    highlightWords: ["promettons."],
    description:
      "Notre Trust Center distingue ce qui est déjà en place, ce qui est en cours et ce qui reste planifié. Nous n'affichons que des engagements vérifiables.",
    cta: "Consulter le Trust Center",
    ctaHref: "/trust-center",
  },

  team: {
    eyebrow: "L'équipe",
    title: "Six associés, une même exigence.",
    highlightWords: ["exigence."],
    description:
      "Une équipe fondatrice aux rôles complémentaires, basée à Sidi Bennour, province d'El Jadida, et mobilisable à distance partout au Maroc.",
    cta: "Découvrir AGDAL IT",
    ctaHref: "/a-propos",
  },

  resources: {
    eyebrow: "Études & Conseils",
    title: "Comprendre avant d'investir.",
    highlightWords: ["investir."],
    description:
      "Des guides pratiques et courts, écrits pour les dirigeants de PME, sans jargon et sans promesse de résultat.",
    cta: "Toutes les ressources",
    ctaHref: "/etudes-conseils",
  },

  pilot: {
    eyebrow: "Programme pilote",
    title: "Construisez votre socle avec nous, sans engagement de durée.",
    description:
      "Nous ouvrons un nombre limité d'accompagnements pilotes à Sidi Bennour, El Jadida et à distance. Vous repartez avec un diagnostic écrit, que vous poursuiviez avec nous ou non.",
    cta: "Candidater au programme pilote",
    ctaHref: "/contact?solution=BabScan",
  },

  finalCta: {
    kicker: "Le prochain pas",
    title: "Commencez par un Scan gratuit de 60 minutes.",
    highlightWords: ["60", "minutes."],
    description:
      "Aucun engagement. Un rapport clair sous 24 h ouvrées. Si tout va bien, nous vous le dirons aussi.",
    primary: { label: "Réserver mon Scan gratuit", href: "/contact?solution=BabScan" },
    secondary: { label: "Voir le Trust Center", href: "/trust-center" },
  },
} as const;
