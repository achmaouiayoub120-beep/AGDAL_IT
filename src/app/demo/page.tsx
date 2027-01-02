import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { DemoSimulator } from "./DemoSimulator";
import { CostSimulator } from "./CostSimulator";

export const metadata: Metadata = {
  title: "Simulateurs de résilience et de coût d'incident",
  description:
    "Évaluez votre socle cyber en dix questions et estimez le coût d'un arrêt d'activité avec vos propres chiffres. Résultat immédiat, sans collecte de données.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Simulateur"
        title="Quelle est votre résilience cyber aujourd'hui ?"
        highlightWords={["résilience", "cyber"]}
        description="Répondez à dix questions concrètes sur vos sauvegardes, vos accès, votre réseau et votre capacité de réaction. Le résultat reste dans votre navigateur."
        meta="Auto-évaluation pédagogique, sans collecte de données. Le BabScan gratuit de 60 minutes commencera en 2028 : inscrivez-vous pour le lancement."
      >
        <GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton>
        <OutlineGoldButton href="/tarifs">Voir les tarifs</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <DemoSimulator />
        </div>
      </section>

      <section className="relative border-t border-white/10 bg-[#030B1E] py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <CostSimulator />
        </div>
      </section>
    </SiteShell>
  );
}
