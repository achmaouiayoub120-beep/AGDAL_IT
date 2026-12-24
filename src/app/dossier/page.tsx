import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { DOSSIER_CARDS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Dossier & Business Plan",
  description:
    "Lecture guidée du Business Plan AGDAL IT 2026–2027 : offre, marché, modèle, équipe, objectifs financiers et risques.",
  alternates: { canonical: "/dossier" },
};

export default function DossierPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Dossier"
        title="Le projet, sans filtre."
        highlightWords={["filtre."]}
        description="Huit fiches pour comprendre AGDAL IT en cinq minutes. Le business plan complet est transmis sur demande, dans sa version académique à jour."
        meta="Document de travail. Les prévisions sont des objectifs, pas des garanties. Les données de marché non vérifiées sont signalées."
      >
        <GoldButton href="/contact" icon={<FileText className="w-4 h-4" />}>
          Demander le business plan
        </GoldButton>
        <OutlineGoldButton href="/presentation">Ouvrir le mode jury</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DOSSIER_CARDS.map((card) => (
              <article key={card.number} className="card-bento p-6 flex flex-col">
                <span className="mono-label text-[#F2B544]">{card.number}</span>
                <h2 className="mt-2 text-lg font-semibold text-white">{card.title}</h2>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#B9C5E3] flex-1">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[#FFD879] shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 max-w-[760px]">
            <p className="mono-label text-[#F2B544]">Document complet</p>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-white">Business plan sur demande</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9C5E3]">
              L&apos;ancienne version publique du PDF a été retirée : elle ne reflétait plus les décisions à jour (implantation, délais BabScan, horizon financier). La version académique corrigée est transmise sur demande à contact@agdal-it.ma, pour le jury et les partenaires qui en ont besoin.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
