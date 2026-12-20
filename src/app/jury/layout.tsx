import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Espace privé",
  description: "Espace de travail interne AGDAL IT.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function JuryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
