import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion — Espace client (démo)",
  description:
    "Accès à l'environnement de démonstration de l'espace client AGDAL IT. Données fictives, aucune donnée cliente réelle.",
  alternates: { canonical: "/espace-client/login" },
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
