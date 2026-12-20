export interface TeamMemberV3 {
  id: string;
  name: string;
  role: string;
  responsibility: string;
  photo: string;
  linkedin?: string;
  github?: string;
}

// Six fiches strictement identiques en structure et longueur.
// Les accords de genre et liens sociaux seront complétés par chaque membre.
export const TEAM: TeamMemberV3[] = [
  {
    id: "ayoub-achmaoui",
    name: "Ayoub Achmaoui",
    role: "Cofondateur · Chef de projet",
    responsibility: "Coordonne la feuille de route, les projets clients et la qualité de livraison.",
    photo: "/assets/team-01.jpg",
  },
  {
    id: "amira-dolf",
    name: "Amira Dolf",
    role: "Cofondatrice · Responsable Sécurité",
    responsibility: "Pilote BabScan, les diagnostics et la sensibilisation des équipes.",
    photo: "/assets/team-02.jpg",
  },
  {
    id: "aicha-el-mahdaoui",
    name: "Aicha El Mahdaoui",
    role: "Cofondatrice · Responsable Cloud",
    responsibility: "Conçoit les architectures cloud et les migrations.",
    photo: "/assets/team-03.jpg",
  },
  {
    id: "widad-el-gharzaz",
    name: "Widad El Gharzaz",
    role: "Cofondatrice · Développement & Intégration",
    responsibility:
      "Développe les outils internes et le portail client, assure l'intégration.",
    photo: "/assets/team-04.jpg",
  },
  {
    id: "moadh-elkamel",
    name: "Moadh Elkamel",
    role: "Cofondateur · Architecte Réseau",
    responsibility: "Conçoit les réseaux, la connectivité et la supervision.",
    photo: "/assets/team-05.jpg",
  },
  {
    id: "abdelhamid-chagdaly",
    name: "Abdelhamid Chagdaly",
    role: "Cofondateur · Responsable Support",
    responsibility: "Dirige le support, le suivi des tickets et les revues trimestrielles.",
    photo: "/assets/team-06.jpg",
  },
];
