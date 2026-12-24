/**
 * Base de connaissances AGDAL IT — Uniquement informations publiques vérifiées
 * Source : données extraites de src/content/* (officiel, pas jury/privé)
 * Mis à jour manuellement ou via CI quand les contenus publics changent.
 */

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  category: "company" | "service" | "faq" | "pricing" | "contact" | "policy";
  language: "fr" | "ar" | "en";
  source:
    | "site"
    | "legal"
    | "team"
    | "tarifs"
    | "faq"
    | "articles";
  lastUpdated: string;
  publicationStatus: "public" | "internal";
}

/**
 * Company presentation — Extraite de site.ts, a-propos, legal.ts
 */
export const COMPANY_PRESENTATION: KnowledgeItem = {
  id: "company-presentations",
  title: "Présentation d'AGDAL IT",
  content:
    "AGDAL IT accompagne les PME marocaines en cybersécurité etCloud. Notre mission : aider vos équipes à détecter les angles morts de votre infrastructure et à les éclairer par des solutions concrètes. Nous opérons depuis Sidi Bennour, province d'El Jadida. Notre équipe compte six associés fondateurs aux rôles complémentaires : Chef de projet, Sécurité, Cloud, Développement, Réseau et Support.",
  category: "company",
  language: "fr",
  source: "site",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * BabScan — Extrait de home-v2.ts, solutions-v2.ts, tarifs
 */
export const BABSCAN: KnowledgeItem = {
  id: "babscan-description",
  title: "BabScan — Diagnostic gratuit de 60 minutes",
  content:
    "BabScan est notre service d'entrée : un diagnostic non intrusif de 60 minutes qui observe votre système sans le modifier ni le bloquer. Nous vérifions les sauvegardes, les comptes administrateur, les mises à jour, le réseau et les pratiques de l'équipe. À l'issue, vous recevez un indice de résilience sur 100 et un rapport lisible sous 24 heures ouvrées. Aucun engagement n'est requis. Un test d'intrusion est une prestation distincte, sur autorisation écrite.",
  category: "service",
  language: "fr",
  source: "site",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * BabInfra — Extrait de solutions-v2.ts, tarifs
 */
export const BABINFRA: KnowledgeItem = {
  id: "babinfra-description",
  title: "BabInfra — Matériel & intégration",
  content:
    "BabInfra : configuration, sécurisation et installation de postes, réseau et serveurs. Nous fournissons le matériel et assurons l'installation. Trois packs sont proposés : Sour (1‑5 postes), Borj (6‑20 postes) et Qasr (20 postes et plus). Un devis ferme est transmis après diagnostic. L'acompte de 50 % est exigible à l'envoi. Le solde est dû à la recette signée du matériel et des configurations.",
  category: "service",
  language: "fr",
  source: "site",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * AGDAL Care — Extrait de solutions-v2.ts, tarifs
 */
export const AGDAL_CARE: KnowledgeItem = {
  id: "agdal-care-description",
  title: "AGDAL Care — Abonnement mensuel de suivi",
  content:
    "AGDAL Care est un abonnement mensuel pour garder votre socle à jour. Trois formules sont proposées : Essentiel (1 200 DH HT/mois), Pro (2 500 DH HT/mois) et Premium (5 000 DH HT/mois). Le support s'applique du lundi au vendredi, de 9 h à 18 h. Les délais sont écrits. Essentiel : 4 h ouvrées. Pro : 1 h ouvrée. Premium : prioritaire 1 h ouvrée. Paiement mensuel. Résiliation à tout moment. Aucun engagement de durée caché.",
  category: "service",
  language: "fr",
  source: "site",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * AGDAL Academy — Extrait de solutions-v2.ts
 */
export const AGDAL_ACADEMY: KnowledgeItem = {
  id: "agdal-academy-description",
  title: "AGDAL Academy — Formation & sensibilisation",
  content:
    "AGDAL Academy propose des formats courts pour que vos équipes reconnaissent une fraude, réagissent vite et alertent le bon interlocuteur. Les inscriptions se font sur liste d'attente ; aucune date d'ouverture n'est annoncée. Aucun diplôme ni titre professionnel n'est délivré. Les formats couvrent : phishing, hygiène numérique, atelier de crise.",
  category: "service",
  language: "fr",
  source: "site",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * Tarifs — Extrait de tarifs page, solutions
 */
export const TARIFS: KnowledgeItem = {
  id: "tarifs-description",
  title: "Tarifs AGDAL IT",
  content:
    "Prix de lancement (HT/mois) : Essentiel 1 200 DH, Pro 2 500 DH, Premium 5 000 DH. Packs BabInfra : Sour (1‑5 postes), Borj (6‑20 postes), Qasr (20 postes et plus) sur devis. Academy sur liste d'attente. Aucun montant indicatif Business Plan n'est publié. Tous les prix s'entendent HT, sans engagement de durée caché sauf mention contraire.",
  category: "pricing",
  language: "fr",
  source: "tarifs",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * FAQ — Extraite de faq.tsx, mentions-legales, conditions
 */
export const FAQ_ITEMS: KnowledgeItem[] = [
  {
    id: "faq-1",
    title: "Délais d'intervention",
    content:
      "Nos SLA s'appliquent sur les heures ouvrées (lundi‑vendredi, 9 h – 18 h). Essentiel : réponse sous 4 h ouvrées. Pro : réponse sous 1 h ouvrée. Premium : prioritaire 1 h ouvrée.",
    category: "faq",
    language: "fr",
    source: "faq",
    lastUpdated: "2026-12-20",
    publicationStatus: "public",
  },
  {
    id: "faq-2",
    title: "Engagement de durée",
    content:
      "Abonnements CARE : paiement mensuel, résiliation à tout moment. Aucun engagement de durée caché. Les packs BabInfra font l'objet d'un devis ferme avec acompte 50 % / solde à recette signée.",
    category: "faq",
    language: "fr",
    source: "faq",
    lastUpdated: "2026-12-20",
    publicationStatus: "public",
  },
  {
    id: "faq-3",
    title: "Test d'intrusion",
    content:
      "Un test d'intrusion est une prestation distincte, sur autorisation écrite de la direction. Il ne fait pas partie du BabScan gratuit ni des formules Care. Contactez-nous via le formulaire pour demander un devis.",
    category: "faq",
    language: "fr",
    source: "faq",
    lastUpdated: "2026-12-20",
    publicationStatus: "public",
  },
  {
    id: "faq-4",
    title: "Proposition commerciale",
    content:
      "AGDAL IT ne revendique aucun label ISO 27001, ni partenariat officiel, ni certification externe. Les délais et prix s'appliquent tels qu'indiqués. Nous ne communiquons jamais de résultats garantis ou de classement.",
    category: "faq",
    language: "fr",
    source: "faq",
    lastUpdated: "2026-12-20",
    publicationStatus: "public",
  },
];

/**
 * Contact & navigation — Extrait de site.ts, contact page
 */
export const CONTACT_INFO: KnowledgeItem = {
  id: "contact-info",
  title: "Coordonnées et navigation",
  content:
    "AGDAL IT • Sidi Bennour, province d'El Jadida, Maroc. Téléphone et e-mail non rendus publics tant qu'ils ne sont pas vérifiés par l'équipe. Horaires : du lundi au vendredi, 9 h – 18 h. Pour nous joindre, utilisez le formulaire de contact sur le site en indiquant la solution souhaitée (BabScan, BabInfra, AGDAL Care ou AGDAL Academy).",
  category: "contact",
  language: "fr",
  source: "site",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * Règles légales — Extrait de legal.ts, mentions-legales
 */
export const LEGAL_RULES: KnowledgeItem = {
  id: "legal-rules",
  title: "Règles légales et de présentation",
  content:
    "Nous ne présentons jamais de faux témoignages, de visuels passés pour réels, ni de logos tiers non autorisés. Aucune promesse absolue n'est faite (pas de '100 %', pas de '24/7', pas de 'leader', pas de 'n°1', pas de 'certifié' sans certificat). Tous les prix s'entendent HT. Les coordonnées non vérifiées sont masquées. L'indice /100 est un indicateur de sensibilisation, pas un diagnostic technique. Le contenu du jury est strictement privé.",
  category: "policy",
  language: "fr",
  source: "legal",
  lastUpdated: "2026-12-20",
  publicationStatus: "public",
};

/**
 * Articles evergreen — Extraits de site.ts ARTICLES_DATA
 */
export const ARTICLES_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: "article-10-bonnes-pratiques",
    title: "Les 10 bonnes pratiques pour sécuriser votre PME",
    content:
      "Publié le 15 nov. 2026. Les pratiques incluent : mise à jour régulière des systèmes, sauvegardes testées, mots de passe forts, double authentification, séparation réseau invité/interne, procédure d'incident, formation des employés, contrôle des accès administrateur, chiffrement des données sensibles et audit périodique.",
    category: "company",
    language: "fr",
    source: "articles",
    lastUpdated: "2026-11-15",
    publicationStatus: "public",
  },
  {
    id: "article-cloud",
    title: "Pourquoi migrer vers le Cloud ?",
    content:
      "Publié le 8 nov. 2026. La migration vers le cloud offre flexibilité, réduction des coûts matériels et sécurité renforcée lorsqu'elle est bien accompagnée. Nous accompagnons les PME dans cette transition par BabInfra.",
    category: "company",
    language: "fr",
    source: "articles",
    lastUpdated: "2026-11-08",
    publicationStatus: "public",
  },
  {
    id: "article-digitalisation",
    title: "Digitalisation des PME : par où commencer ?",
    content:
      "Publié le 1 nov. 2026. La digitalisation commence par l'inventaire du parc, le passage au cloud et la formation des équipes. AGDAL IT propose BabScan pour évaluer l'état initial et BabInfra pour le déploiement.",
    category: "company",
    language: "fr",
    source: "articles",
    lastUpdated: "2026-11-01",
    publicationStatus: "public",
  },
];

/**
 * Export regroupé par catégorie pour la recherche
 */
export const KNOWLEDGE_INDEX = {
  company: [
    COMPANY_PRESENTATION,
    ...ARTICLES_KNOWLEDGE,
  ],
  service: [BABSCAN, BABINFRA, AGDAL_CARE, AGDAL_ACADEMY],
  faq: FAQ_ITEMS,
  pricing: [TARIFS],
  contact: [CONTACT_INFO],
  policy: [LEGAL_RULES],
};

/**
 * Fonction de recherche simple par mot-clé
 */
export function searchKnowledge(
  query: string,
  category?: keyof typeof KNOWLEDGE_INDEX,
  language: "fr" | "ar" | "en" = "fr"
): KnowledgeItem[] {
  const results: KnowledgeItem[] = [];
  const searchLower = query.toLowerCase();

  // Déterminer quelles catégories rechercher
  const categoriesToSearch =
    category ? [category] : Object.keys(KNOWLEDGE_INDEX) as (keyof typeof KNOWLEDGE_INDEX)[];

  for (const cat of categoriesToSearch) {
    const items = KNOWLEDGE_INDEX[cat as keyof typeof KNOWLEDGE_INDEX];
    if (!items) continue;

    for (const item of items) {
      if (item.language !== language) continue;

      const fullText = `${item.title} ${item.content}`.toLowerCase();
      if (fullText.includes(searchLower)) {
        results.push(item);
      }
    }
  }

  // Déduplication par ID
  const seen = new Set<string>();
  return results.filter((item) => !seen.has(item.id) && !seen.add(item.id));
}