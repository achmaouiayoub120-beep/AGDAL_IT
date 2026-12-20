import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expertises",
  description:
    "Cybersécurité, cloud & infrastructure, réseaux et services managés : les expertises AGDAL IT pour les PME marocaines.",
  alternates: { canonical: "/expertises" },
};

export default function ExpertisesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
