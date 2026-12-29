import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion — Espace client",
  description:
    "Connexion sécurisée à l'espace client AGDAL IT, sur invitation.",
  alternates: { canonical: "/espace-client/login" },
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
