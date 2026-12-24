import { SOURCES, type SourceEntry } from "@/content/sources";

// Sources internes réservées à l'espace privé /jury. Ne jamais les afficher sur le site public.
export const JURY_SOURCES: SourceEntry[] = [
  ...SOURCES,
  {
    id: "S13",
    title: "Business Plan AGDAL IT 2026–2027",
    publisher: "AGDAL IT — document de travail interne",
    year: "2026",
    url: "/api/jury/business-plan",
    scope: "Offre, modèle économique, prévisions N → N+4 et objectifs. Document de travail.",
    verified: true,
  },
  {
    id: "S14",
    title: "Entretiens terrain (PME, commerces et professions libérales)",
    publisher: "AGDAL IT — synthèse interne",
    year: "2026",
    scope: "Écoute du besoin local à Sidi Bennour et El Jadida. Synthèse interne, non publiée.",
    verified: true,
  },
  {
    id: "S16",
    title: "Incident CNSS — couverture médiatique",
    publisher: "Presse nationale",
    year: "2025",
    scope: "Cité uniquement comme contexte public. Aucune donnée issue de la fuite n'est utilisée ni publiée par AGDAL IT.",
    verified: false,
  },
];
