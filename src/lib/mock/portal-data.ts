import { z } from "zod";

export const ticketMessageSchema = z.object({
  id: z.string(),
  author: z.string(),
  role: z.enum(["client", "support"]),
  createdAt: z.string(),
  body: z.string(),
});

export const ticketSchema = z.object({
  id: z.string(),
  code: z.string(),
  title: z.string(),
  category: z.string(),
  priority: z.enum(["Normale", "Élevée", "Critique"]),
  status: z.enum(["Résolu", "En cours", "En attente"]),
  createdAt: z.string(),
  iconType: z.enum(["laptop", "cloud", "shield", "headset"]),
  description: z.string(),
  messages: z.array(ticketMessageSchema),
});

export const serviceSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  subtitle: z.string(),
  plan: z.string(),
  status: z.enum(["Actif", "En préparation", "Planifié"]),
  renewalDate: z.string(),
  coverage: stringOrList(),
  iconType: z.enum(["shield", "cloud", "headset", "graduation"]),
});

function stringOrList() {
  return z.array(z.string());
}

export const invoiceSchema = z.object({
  id: z.string(),
  number: z.string(),
  date: z.string(),
  label: z.string(),
  amountDh: z.number(),
  status: z.enum(["Payée", "En attente"]),
});

export const contractSchema = z.object({
  id: z.string(),
  reference: z.string(),
  title: z.string(),
  formula: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  status: z.enum(["Actif", "À renouveler"]),
  slaSummary: z.string(),
});

export const reportSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(["BabScan", "Maintenance", "Bulletin du Gardien"]),
  date: z.string(),
  score: z.number().optional(),
  summary: z.string(),
});

export type ClientTicket = z.infer<typeof ticketSchema>;
export type ClientService = z.infer<typeof serviceSchema>;
export type ClientInvoice = z.infer<typeof invoiceSchema>;
export type ClientContract = z.infer<typeof contractSchema>;
export type ClientReport = z.infer<typeof reportSchema>;

export interface PortalNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export interface AnalyticsPoint {
  month: string;
  score: number;
  incidentsResolved: number;
}

export const DEMO_USER = {
  id: "usr-demo-01",
  name: "Ayoub Achmaoui",
  roleLabel: "Client PME",
  company: "PME Démo — El Jadida",
  email: "demo@agdal-it.ma",
  phone: "+212 6 00 00 00 00",
  avatar: "/assets/team-01.jpg",
};

export const INITIAL_TICKETS: ClientTicket[] = [
  {
    id: "tk-1247",
    code: "#TK-2026-1247",
    title: "Problème de connexion VPN",
    category: "Réseau & VPN",
    priority: "Élevée",
    status: "Résolu",
    createdAt: "12/12/2026",
    iconType: "laptop",
    description:
      "Difficulté d'accès au tunnel VPN SSL depuis deux postes distants suite à la mise à jour du client.",
    messages: [
      {
        id: "m1",
        author: "Ayoub Achmaoui",
        role: "client",
        createdAt: "12/12/2026 09:15",
        body: "Bonjour, deux collaborateurs ne parviennent plus à se connecter au VPN depuis ce matin.",
      },
      {
        id: "m2",
        author: "Support AGDAL Care",
        role: "support",
        createdAt: "12/12/2026 09:50",
        body: "Certificat client renouvelé et profil mis à jour. Test de connexion validé sur les deux postes.",
      },
    ],
  },
  {
    id: "tk-1246",
    code: "#TK-2026-1246",
    title: "Migration vers le Cloud",
    category: "Cloud & Infrastructure",
    priority: "Normale",
    status: "En cours",
    createdAt: "10/12/2026",
    iconType: "cloud",
    description:
      "Planification de la bascule du serveur de fichiers local vers l'environnement cloud sécurisé BabInfra.",
    messages: [
      {
        id: "m3",
        author: "Support AGDAL Care",
        role: "support",
        createdAt: "10/12/2026 14:20",
        body: "Synchronisation initiale effectuée en environnement de test. Fenêtre de bascule prévue ce week-end.",
      },
    ],
  },
  {
    id: "tk-1245",
    code: "#TK-2026-1245",
    title: "Audit de sécurité",
    category: "Cybersécurité & BabScan",
    priority: "Normale",
    status: "En attente",
    createdAt: "08/12/2026",
    iconType: "shield",
    description:
      "Validation du périmètre écrit pour le diagnostic BabScan trimestriel et test de restauration.",
    messages: [
      {
        id: "m4",
        author: "Ayoub Achmaoui",
        role: "client",
        createdAt: "08/12/2026 11:00",
        body: "Périmètre transmis pour relecture avant signature de l'autorisation d'intervention.",
      },
    ],
  },
];

export const INITIAL_SERVICES: ClientService[] = [
  {
    id: "srv-babscan",
    slug: "babscan",
    name: "BabScan",
    subtitle: "Diagnostic sécurité",
    plan: "Diagnostic & Indice de résilience",
    status: "Actif",
    renewalDate: "15/03/2027",
    coverage: ["Revue des accès & MFA", "Contrôle sauvegardes", "Plan 3 priorités"],
    iconType: "shield",
  },
  {
    id: "srv-babinfra",
    slug: "babinfra",
    name: "BabInfra",
    subtitle: "Cloud & Infrastructure",
    plan: "Intégration & Sauvegarde Cloud",
    status: "Actif",
    renewalDate: "01/06/2027",
    coverage: ["Serveur virtualisé", "Pare-feu & VPN", "Sauvegarde externalisée"],
    iconType: "cloud",
  },
  {
    id: "srv-care",
    slug: "agdal-care",
    name: "AGDAL Care",
    subtitle: "Support & Maintenance",
    plan: "Formule Pro (Borj · jusqu'à 30 postes)",
    status: "Actif",
    renewalDate: "01/01/2027",
    coverage: ["Maintenance préventive", "Test de restauration trimestriel", "Bulletin du Gardien"],
    iconType: "headset",
  },
  {
    id: "srv-academy",
    slug: "agdal-academy",
    name: "AGDAL Academy",
    subtitle: "Formation",
    plan: "Sensibilisation Anti-Hameçonnage",
    status: "Planifié",
    renewalDate: "20/01/2027",
    coverage: ["Session FR & Darija", "Ateliers pratiques", "Bilan de progression"],
    iconType: "graduation",
  },
];

export const INITIAL_INVOICES: ClientInvoice[] = [
  {
    id: "fac-148",
    number: "#FAC-2026-148",
    date: "15/12/2026",
    label: "Abonnement AGDAL Care Pro — Décembre 2026 (Démo)",
    amountDh: 2500,
    status: "En attente",
  },
  {
    id: "fac-147",
    number: "#FAC-2026-147",
    date: "15/11/2026",
    label: "Abonnement AGDAL Care Pro — Novembre 2026 (Démo)",
    amountDh: 2500,
    status: "Payée",
  },
  {
    id: "fac-146",
    number: "#FAC-2026-146",
    date: "15/10/2026",
    label: "Abonnement AGDAL Care Pro — Octobre 2026 (Démo)",
    amountDh: 2500,
    status: "Payée",
  },
  {
    id: "fac-145",
    number: "#FAC-2026-145",
    date: "15/09/2026",
    label: "Diagnostic initial BabScan + Configuration (Démo)",
    amountDh: 1200,
    status: "Payée",
  },
];

export const INITIAL_CONTRACTS: ClientContract[] = [
  {
    id: "ctr-care-01",
    reference: "CTR-AGD-2026-01",
    title: "Contrat AGDAL Care — Formule Pro (Borj)",
    formula: "2 500 DH / mois · Plafond 30 postes (Tarif indicatif démo)",
    startDate: "01/09/2026",
    endDate: "31/08/2027",
    status: "Actif",
    slaSummary: "Réponse prioritaire ouvrée · Revue mensuelle · Test de restauration trimestriel",
  },
  {
    id: "ctr-scan-02",
    reference: "CTR-AGD-2026-02",
    title: "Mandat de Diagnostic Non Intrusif BabScan",
    formula: "Périmètre autorisé par écrit · Indice sur 100",
    startDate: "15/09/2026",
    endDate: "14/03/2027",
    status: "À renouveler",
    slaSummary: "Restitution sous 5 jours ouvrés · Plan de protection 3 priorités",
  },
];

export const INITIAL_REPORTS: ClientReport[] = [
  {
    id: "rep-babscan-01",
    title: "Rapport BabScan — État initial & Indice de résilience",
    category: "BabScan",
    date: "20/09/2026",
    score: 82,
    summary: "Audit non intrusif des postes, sauvegardes et accès MFA (données de démonstration).",
  },
  {
    id: "rep-bulletin-01",
    title: "Le Bulletin du Gardien — Décembre 2026",
    category: "Bulletin du Gardien",
    date: "12/12/2026",
    summary: "Résumé mensuel des actions préventives, veille Windows Server 2016 et 3 actions recommandées.",
  },
  {
    id: "rep-restore-q4",
    title: "Certificat d'exercice de restauration T4 2026",
    category: "Maintenance",
    date: "05/12/2026",
    score: 100,
    summary: "Vérification planifiée de l'intégrité et de la restauration des sauvegardes critiques.",
  },
];

export const ANALYTICS_SERIES_12M: AnalyticsPoint[] = [
  { month: "Jan", score: 100, incidentsResolved: 3 },
  { month: "Fév", score: 102, incidentsResolved: 4 },
  { month: "Mar", score: 106, incidentsResolved: 5 },
  { month: "Avr", score: 104, incidentsResolved: 4 },
  { month: "Mai", score: 110, incidentsResolved: 6 },
  { month: "Juin", score: 113, incidentsResolved: 7 },
  { month: "Juil", score: 118, incidentsResolved: 6 },
  { month: "Août", score: 121, incidentsResolved: 8 },
  { month: "Sep", score: 127, incidentsResolved: 9 },
  { month: "Oct", score: 129, incidentsResolved: 8 },
  { month: "Nov", score: 131, incidentsResolved: 10 },
  { month: "Déc", score: 132, incidentsResolved: 11 },
];

export const INITIAL_NOTIFICATIONS: PortalNotification[] = [
  {
    id: "n1",
    title: "Ticket #TK-2026-1247 résolu",
    detail: "Le profil VPN a été mis à jour avec succès.",
    time: "Il y a 2h",
    unread: true,
  },
  {
    id: "n2",
    title: "Facture #FAC-2026-148 en attente",
    detail: "Échéance mensuelle AGDAL Care Pro disponible au téléchargement.",
    time: "Hier",
    unread: true,
  },
  {
    id: "n3",
    title: "Bulletin du Gardien publié",
    detail: "Consultez les recommandations de sécurité du mois de décembre.",
    time: "12 déc.",
    unread: true,
  },
];

export const ANNOUNCEMENTS = [
  {
    id: "ann-1",
    title: "Nouveau : Audit de sécurité avancé pour PME",
    date: "12 déc. 2026",
    excerpt: "Renforcez la sécurité de votre entreprise avec notre audit...",
    image: "/assets/article-cyber.jpg",
    href: "/solutions/babscan",
  },
];
