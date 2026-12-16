import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Eyebrow } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Conditions d'utilisation — AGDAL IT",
  description: "Conditions d'utilisation du site et de l'espace client de démonstration AGDAL IT.",
};

export default function ConditionsPage() {
  return (
    <SiteShell>
      <section className="pt-[120px] pb-16 bg-[#020B1C] min-h-screen">
        <div className="max-w-[900px] mx-auto px-6 space-y-6">
          <Eyebrow>CADRE D&apos;USAGE</Eyebrow>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Conditions d&apos;utilisation
          </h1>

          <div className="glass-card p-6 md:p-8 space-y-4 text-sm text-[#B9C5E3] leading-relaxed">
            <p>
              L&apos;accès au portail client AGDAL IT est réservé aux utilisateurs disposant d&apos;identifiants valides. En environnement de démonstration, les factures, contrats, tickets et rapports présentés constituent des données fictives illustratives.
            </p>
            <p>
              Toute prestation technique (BabScan, BabInfra, AGDAL Care, AGDAL Academy) fait l&apos;objet d&apos;un devis et d&apos;une autorisation écrite précisant le périmètre, les délais et les responsabilités convenues.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
