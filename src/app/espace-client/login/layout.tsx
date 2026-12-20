import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Espace Client — Accès sur invitation",
  description:
    "L'espace client AGDAL IT est réservé aux entreprises accompagnées. Accès sur invitation.",
  alternates: { canonical: "/espace-client/login" },
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
