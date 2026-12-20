import type { Metadata } from "next";
import { PresentationClient } from "./PresentationClient";

export const metadata: Metadata = {
  title: "Mode jury — Présentation",
  description:
    "Présentation AGDAL IT en 8 slides : problème, solution, marché, modèle, preuve d'exécution, feuille de route et appel à l'action.",
  alternates: { canonical: "/jury/presentation" },
  robots: { index: false, follow: false },
};

export default function PresentationPage() {
  return <PresentationClient />;
}
