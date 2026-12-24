export interface SourceEntry {
  id: string;
  title: string;
  publisher: string;
  year: string;
  url?: string;
  scope: string;
  verified: boolean;
}

export const SOURCES: SourceEntry[] = [
  {
    id: "S1",
    title: "Observatoire marocain de la TPME — données sur les entreprises",
    publisher: "Observatoire marocain de la TPME",
    year: "2024",
    scope: "380 230 personnes morales actives au Maroc. Référence reprise du Business Plan AGDAL IT.",
    verified: false,
  },
  {
    id: "S2",
    title: "Marché marocain de la cybersécurité — estimation sectorielle",
    publisher: "Synthèse sectorielle (Business Plan AGDAL IT)",
    year: "2025",
    scope: "Ordre de grandeur de 144 M$ pour le marché cyber marocain. Estimation, non un chiffre officiel.",
    verified: false,
  },
  {
    id: "S3",
    title: "Loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel",
    publisher: "CNDP — Commission Nationale de contrôle de la protection des Données à caractère Personnel",
    year: "2009",
    url: "https://www.cndp.ma/",
    scope: "Cadre légal marocain de protection des données personnelles.",
    verified: true,
  },
  {
    id: "S4",
    title: "Directive Nationale de la Cybersécurité (DNSSI)",
    publisher: "DGSSI — Direction Générale de la Sécurité des Systèmes d'Information",
    year: "2023",
    url: "https://www.dgssi.gov.ma/",
    scope: "Référentiel national de cybersécurité et orientations pour les organismes.",
    verified: true,
  },
  {
    id: "S5",
    title: "Guide d'hygiène informatique",
    publisher: "ANSSI — Agence Nationale de la Sécurité des Systèmes d'Information (France)",
    year: "2024",
    url: "https://cyber.gouv.fr/",
    scope: "Bonnes pratiques opérationnelles de sécurisation des systèmes d'information.",
    verified: true,
  },
  {
    id: "S6",
    title: "OWASP Top 10 — Risques de sécurité applicative les plus critiques",
    publisher: "OWASP Foundation",
    year: "2021",
    url: "https://owasp.org/Top10/",
    scope: "Référentiel des principaux risques web utilisés pour la sensibilisation.",
    verified: true,
  },
  {
    id: "S7",
    title: "Data Breach Investigations Report (DBIR)",
    publisher: "Verizon Business",
    year: "2025",
    url: "https://www.verizon.com/business/resources/reports/dbir/",
    scope: "Tendances mondiales des incidents de sécurité et vecteurs d'attaque.",
    verified: true,
  },
  {
    id: "S8",
    title: "Cyber Readiness Report",
    publisher: "Hiscox",
    year: "2024",
    url: "https://www.hiscoxgroup.com/cyber-readiness",
    scope: "Maturité cyber et exposition des PME au niveau international.",
    verified: true,
  },
  {
    id: "S9",
    title: "Données macroéconomiques et démographiques",
    publisher: "Haut-Commissariat au Plan (HCP)",
    year: "2025",
    url: "https://www.hcp.ma/",
    scope: "Données de cadrage sur le tissu économique marocain.",
    verified: true,
  },
  {
    id: "S10",
    title: "Indicateurs économiques et financiers",
    publisher: "Bank Al-Maghrib",
    year: "2025",
    url: "https://www.bam.ma/",
    scope: "Cadrage macroéconomique et financier du Maroc.",
    verified: true,
  },
  {
    id: "S11",
    title: "CGEM — Confédération Générale des Entreprises du Maroc",
    publisher: "CGEM",
    year: "2025",
    url: "https://www.cgem.ma/",
    scope: "Représentation et données sur l'écosystème entrepreneurial marocain.",
    verified: true,
  },
  {
    id: "S12",
    title: "Chambre Française de Commerce et d'Industrie du Maroc",
    publisher: "CFCIM",
    year: "2025",
    url: "https://www.cfcim.org/",
    scope: "Études et données sur les entreprises et investissements au Maroc.",
    verified: false,
  },
  {
    id: "S13",
    title: "Business Plan AGDAL IT 2026–2027",
    publisher: "AGDAL IT — projet entrepreneurial EST Sidi Bennour",
    year: "2026",
    url: "/dossier",
    scope: "Offre, modèle économique, prévisions N → N+4 et objectifs. Document de travail.",
    verified: true,
  },
  {
    id: "S14",
    title: "Entretiens terrain (PME, commerces et professions libérales)",
    publisher: "AGDAL IT",
    year: "2026",
    scope: "Écoute du besoin local à El Jadida, et à Casablanca dès l'ouverture de la première agence prévue. Synthèse interne, non publiée.",
    verified: true,
  },
  {
    id: "S15",
    title: "Presse économique marocaine — dossiers cybersécurité et TPME",
    publisher: "Presse spécialisée",
    year: "2025",
    scope: "Éléments de contexte sur la cybermenace et la digitalisation des PME.",
    verified: false,
  },
  {
    id: "S16",
    title: "Incident CNSS — couverture médiatique",
    publisher: "Presse nationale",
    year: "2025",
    url: "https://www.cndp.ma/",
    scope: "Cité uniquement comme contexte public. Aucune donnée issue de la fuite n'est utilisée ni publiée par AGDAL IT.",
    verified: false,
  },
];

export const VERIFIED_SOURCES = SOURCES.filter((source) => source.verified);
