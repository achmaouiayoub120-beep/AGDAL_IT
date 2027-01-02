export const HOME_V2 = {
  hero: {
    kicker: "Cybersécurité & cloud · Axe Tanger–Casablanca–El Jadida",
    kickerShort: "Cybersécurité & cloud · El Jadida",
    titleLine1: "Votre entreprise a un angle mort.",
    titleLine2: "Nous l'éclairons.",
    description:
      "Projet en pré-création, validation académique. Préparation en 2027 sans vente, création et lancement envisagés en 2028 : BabScan gratuit de 60 minutes, synthèse de 2 pages sous 48 h ouvrées, zéro jargon inutile.",
    primaryCta: "M'inscrire pour le lancement",
    secondaryCta: "Échanger avec l'équipe — entretien 2027",
    trustLine: "Les BabScan commenceront en 2028 · Synthèse de 2 pages sous 48 h ouvrées",
    radar: {
      kicker: "BabScan · diagnostic éclair",
      caption: "Aperçu du livrable",
      score: 72,
      scoreLabel: "Indice de résilience",
      illustrativeLabel: "Aperçu illustratif — données fictives",
      footnote: "Non intrusif · aucune modification sans autorisation écrite",
      axes: [
        { label: "Sauvegardes /20", score: 60, detail: "Copies et restaurations testées" },
        { label: "Comptes /20", score: 40, detail: "Comptes & double authentification" },
        { label: "Postes /15", score: 80, detail: "Postes et mises à jour" },
        { label: "Réseau /15", score: 40, detail: "Wi-Fi et pare-feu" },
        { label: "Messagerie /15", score: 50, detail: "Messagerie et hameçonnage" },
        { label: "Données /15", score: 50, detail: "Données sensibles et accès" },
      ],
      footer: [
        { value: "60 min", label: "Durée du Scan" },
        { value: "0 DH", label: "Gratuit, dès 2028" },
        { value: "48 h", label: "Synthèse 2 pages (h ouvrées)" },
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
        text: "À partir de 2028 : 60 minutes d'observation non intrusive. Vous recevez un indice de résilience sur 100 et une synthèse de 2 pages sous 48 h ouvrées.",
        href: "/demo",
        cta: "Tester le simulateur",
      },
      {
        number: "03",
        label: "L'aube",
        title: "La protection",
        text: "BabInfra installe et documente le socle. AGDAL Care le maintient du lundi au vendredi, 9 h – 18 h, avec une prise en charge visée de 8 h, 4 h ou 2 h ouvrées selon la formule.",
        href: "/tarifs",
        cta: "Voir les formules",
      },
      {
        number: "04",
        label: "Le jour",
        title: "La transmission",
        text: "AGDAL Academy transforme les bons réflexes en habitudes d'équipe : ateliers inclus dans Care Pro et Premium.",
        href: "/solutions/agdal-academy",
        cta: "Découvrir Academy",
      },
    ],
  },
  stats: [
    { value: "380 230", label: "Entreprises actives au Maroc", sourceId: "S1", note: "2024" },
    { value: "144,6 M$", label: "Marché cyber marocain 2025", sourceId: "S2", note: "Estimation Mordor Intelligence" },
    { value: "60 min", label: "Durée du BabScan, dès 2028", sourceId: "S13", note: "Gratuit et non intrusif" },
    { value: "48 h", label: "Synthèse de 2 pages", sourceId: "S13", note: "Heures ouvrées" },
  ],
  offers: {
    eyebrow: "Les offres",
    title: "Quatre briques, un parcours lisible.",
    items: [
      {
        code: "01",
        name: "BabScan",
        tag: "Diagnostic",
        price: "Gratuit · 60 min",
        description:
          "Un état des lieux non intrusif de votre socle : sauvegardes, accès, réseau et pratiques. Un rapport lisible, même si aucune action critique n'est nécessaire.",
        points: ["Non intrusif", "Indice de résilience /100", "Synthèse sous 48 h ouvrées"],
        href: "/solutions/babscan",
        cta: "M'inscrire pour le lancement",
        featured: true,
      },
      {
        code: "02",
        name: "BabInfra",
        tag: "Matériel & intégration",
        price: "6 000 à 40 000 DH HT, sur devis",
        description:
          "Postes, réseau, serveurs, sauvegardes : nous fournissons, installons et documentons. Commande ferme, acompte 50 %, solde à la recette signée.",
        points: ["Sour 1–5 · Borj 6–19 · Qasr 20+ postes", "Matériel fourni et installé", "AGDAL Lab inclus, recette signée"],
        href: "/solutions/babinfra",
        cta: "Voir BabInfra",
      },
      {
        code: "03",
        name: "AGDAL Care",
        tag: "Suivi mensuel",
        price: "Dès 1 200 DH HT / mois",
        description:
          "Un abonnement mensuel pour garder le socle à jour et vérifier les sauvegardes. Support du lundi au vendredi, 9 h – 18 h, prise en charge visée de 8 h, 4 h ou 2 h ouvrées selon la formule.",
        points: ["Essentiel dès 1 200 DH HT/mois", "Pro dès 1 800 DH HT/mois", "Premium dès 2 900 DH HT/mois, dès 2029"],
        href: "/solutions/agdal-care",
        cta: "Comparer les formules",
      },
      {
        code: "04",
        name: "AGDAL Academy",
        tag: "Formation & sensibilisation",
        price: "Inclus dans Care Pro et Premium",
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
        duration: "Sous 48 h ouvrées",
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
    title: "Inscrivez-vous pour le lancement de 2028.",
    description:
      "Les BabScan commenceront en 2028. En 2027, nous invitons les entreprises à un entretien pour comprendre leurs besoins, sans vente.",
    primary: "M'inscrire pour le lancement",
    secondary: "Échanger avec l'équipe — entretien 2027",
  },
} as const;
