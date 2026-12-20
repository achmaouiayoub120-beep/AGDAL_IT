export const HOME_V2 = {
  hero: {
    kicker: "Cybersécurité & cloud · Sidi Bennour — El Jadida",
    kickerShort: "Cybersécurité & cloud · Sidi Bennour",
    titleLine1: "Votre entreprise a un angle mort.",
    titleLine2: "Nous l'éclairons.",
    description:
      "AGDAL IT diagnostique, protège et accompagne les PME marocaines : un scan non intrusif de 60 minutes, des délais écrits et zéro jargon inutile.",
    primaryCta: "Réserver mon Scan gratuit",
    secondaryCta: "Estimer ma résilience",
    trustLine: "Sans engagement · Rapport sous 24 h ouvrées · À distance ou sur site",
    radar: {
      kicker: "BabScan · diagnostic éclair",
      caption: "Aperçu du livrable",
      score: 72,
      scoreLabel: "Indice de résilience",
      illustrativeLabel: "Aperçu illustratif — données fictives",
      footnote: "Non intrusif · aucune modification sans autorisation écrite",
      axes: [
        { label: "Sauvegardes", score: 60, detail: "Tests de restauration" },
        { label: "Accès", score: 40, detail: "Comptes & double authentification" },
        { label: "Réseau", score: 80, detail: "Wi-Fi, pare-feu, mises à jour" },
        { label: "Réponse", score: 40, detail: "Réflexes en cas d'incident" },
      ],
      footer: [
        { value: "60 min", label: "Durée du Scan" },
        { value: "0 DH", label: "Sans engagement" },
        { value: "24 h", label: "Rapport (heures ouvrées)" },
      ],
    },
  },
  chapters: {
    eyebrow: "Le parcours",
    title: "De la nuit à l'aube, en quatre temps.",
    description:
      "Pas de tunnel technique : chaque étape produit un livrable que vous pouvez lire, partager et challenger.",
    items: [
      {
        number: "01",
        label: "La nuit",
        title: "L'angle mort",
        text: "Sauvegardes jamais testées, comptes partagés, mises à jour repoussées : les failles sont souvent simples, mais invisibles depuis le bureau du dirigeant.",
        href: "/solutions/babscan",
        cta: "Comprendre le diagnostic",
      },
      {
        number: "02",
        label: "Le point du jour",
        title: "Le diagnostic",
        text: "60 minutes d'observation non intrusive. Vous recevez un indice de résilience sur 100 et trois actions prioritaires sous 24 h ouvrées.",
        href: "/demo",
        cta: "Tester le simulateur",
      },
      {
        number: "03",
        label: "L'aube",
        title: "La protection",
        text: "BabInfra installe et documente le socle. AGDAL Care le maintient avec des délais écrits : 4 h ouvrées, ou 1 h en formule Premium.",
        href: "/tarifs",
        cta: "Voir les formules",
      },
      {
        number: "04",
        label: "Le jour",
        title: "La transmission",
        text: "AGDAL Academy transforme les bons réflexes en habitudes d'équipe : phishing, hygiène numérique et atelier de crise.",
        href: "/solutions/agdal-academy",
        cta: "Découvrir Academy",
      },
    ],
  },
  stats: [
    { value: "380 230", label: "Entreprises actives au Maroc", sourceId: "S1", note: "2024" },
    { value: "144 M$", label: "Marché cyber marocain 2025", sourceId: "S2", note: "Ordre de grandeur" },
    { value: "60 min", label: "Durée du Scan BabScan", sourceId: "S13", note: "Gratuit et non intrusif" },
    { value: "24 h", label: "Délai de remise du rapport", sourceId: "S13", note: "Heures ouvrées" },
  ],
  offers: {
    eyebrow: "Les offres",
    title: "Quatre briques, un seul interlocuteur.",
    items: [
      {
        code: "01",
        name: "BabScan",
        tag: "Diagnostic",
        price: "Gratuit · 60 min",
        description:
          "Un état des lieux non intrusif de votre socle : sauvegardes, accès, réseau et pratiques. Un rapport lisible, même si aucune action critique n'est nécessaire.",
        points: ["Non intrusif", "Indice de résilience /100", "Rapport sous 24 h ouvrées"],
        href: "/solutions/babscan",
        cta: "Réserver un Scan",
        featured: true,
      },
      {
        code: "02",
        name: "BabInfra",
        tag: "Matériel & intégration",
        price: "Sur devis après diagnostic",
        description:
          "Postes, réseau, serveurs, sauvegardes : nous fournissons, installons et documentons. Commande ferme, acompte 50 %, solde à la recette signée.",
        points: ["Packs Sour, Borj, Qasr", "Matériel fourni et installé", "Recette signée"],
        href: "/solutions/babinfra",
        cta: "Voir BabInfra",
      },
      {
        code: "03",
        name: "AGDAL Care",
        tag: "Suivi contractuel",
        price: "Dès 1 200 DH HT / mois",
        description:
          "Un abonnement mensuel pour garder le socle à jour, vérifier les sauvegardes et répondre dans un délai écrit. Support du lundi au vendredi, 9 h – 18 h.",
        points: ["Essentiel 1 200 DH", "Pro 2 500 DH", "Premium 5 000 DH"],
        href: "/solutions/agdal-care",
        cta: "Comparer les formules",
      },
      {
        code: "04",
        name: "AGDAL Academy",
        tag: "Formation & sensibilisation",
        price: "Sur devis · lancement N+2 (objectif)",
        description:
          "Des formats courts pour que les équipes reconnaissent une fraude, réagissent vite et alertent le bon interlocuteur. Sans certification.",
        points: ["Sensibilisation phishing", "Hygiène numérique", "Atelier de crise"],
        href: "/solutions/agdal-academy",
        cta: "Découvrir Academy",
      },
    ],
  },
  methodPreview: {
    eyebrow: "La méthode",
    title: "Trois rendez-vous suffisent pour démarrer.",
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
  },
  trust: {
    eyebrow: "Confiance",
    title: "Ce que nous documentons, pas ce que nous promettons.",
    description:
      "Notre Trust Center distingue ce qui est déjà en place, ce qui est en cours et ce qui reste planifié. Sans certification inventée ni promesse de « sécurité à 100 % ».",
    cta: "Consulter le Trust Center",
  },
  finalCta: {
    kicker: "Le prochain pas",
    title: "Commencez par un Scan gratuit de 60 minutes.",
    description:
      "Aucun engagement. Un rapport clair sous 24 h ouvrées. Si tout va bien, nous vous le dirons aussi.",
    primary: "Réserver mon Scan gratuit",
    secondary: "Voir le dossier complet",
  },
} as const;
