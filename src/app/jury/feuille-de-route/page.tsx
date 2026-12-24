import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ROADMAP } from "@/content/v2";
import { JurySourceLink } from "@/components/ui/JurySourceLink";

export const metadata: Metadata = {
  title: "Feuille de route 2026–2031",
  description:
    "Les étapes du projet AGDAL IT : préparation en 2026, lancement en 2027, AGDAL Academy à N+2, couverture nationale et objectif 160+ projets/an en 2031.",
  alternates: { canonical: "/jury/feuille-de-route" },
};

export default function FeuilleDeRoutePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Feuille de route"
        title="De la salle de classe au 160+ projets par an."
        highlightWords={["160+", "an."]}
        description="Voici le scénario de développement d'AGDAL IT, année après année. Les chiffres sont des objectifs issus du Business Plan, pas des réalisés."
        meta="Projections prévisionnelles (Business Plan 2026–2027). Elles ne constituent ni une garantie ni une promesse de résultat. N = 2027."
      >
        <GoldButton href="/jury/dossier">Lire le dossier</GoldButton>
        <OutlineGoldButton href="/jury/sources#S13">Source : Business Plan</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="card-bento p-6 md:p-8 grid md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
            <div>
              <p className="mono-label text-[#F2B544]">2027 · N</p>
              <p className="mt-2 text-4xl md:text-5xl font-bold text-white tabular-nums">696 <span className="text-lg font-medium text-[#B9C5E3]">kDH</span></p>
              <p className="mt-1 text-sm text-[#B9C5E3]">Chiffre d&apos;affaires objectif au lancement</p>
            </div>
            <div aria-hidden="true" className="hidden md:flex items-center gap-2 text-[#F2B544]">
              <span className="w-16 h-px bg-[#F2B544]/50" />
              <span className="text-xs mono-label">objectif</span>
              <span className="w-16 h-px bg-[#F2B544]/50" />
            </div>
            <div className="md:text-right">
              <p className="mono-label text-[#F2B544]">2031 · N+4</p>
              <p className="mt-2 text-4xl md:text-5xl font-bold dawn-text tabular-nums">7 380 <span className="text-lg font-medium text-[#B9C5E3]">kDH</span></p>
              <p className="mt-1 text-sm text-[#B9C5E3]">Chiffre d&apos;affaires objectif à horizon N+4 <JurySourceLink id="S13" /></p>
            </div>
          </div>

          <ol className="mt-12 space-y-5">
            {ROADMAP.map((phase) => (
              <li key={phase.period} className="card-bento p-6 md:p-7 grid md:grid-cols-[180px_1fr] gap-4 md:gap-8">
                <div>
                  <p className="mono-label text-[#F2B544]">{phase.period}</p>
                  <p className="mt-1 text-xs text-[#B9C5E3]">{phase.label}</p>
                  <span
                    className={`mt-3 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      phase.status === "En cours"
                        ? "border-[#F2B544]/55 bg-[#F2B544]/12 text-[#FFD879]"
                        : "border-white/18 bg-white/[0.04] text-[#B9C5E3]"
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-white">{phase.title}</h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#B9C5E3] max-w-3xl">{phase.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {phase.metrics!.map((metric) => (
                      <span key={metric} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/90">
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-xs text-[#B9C5E3]/70 border-l-2 border-[#F2B544]/40 pl-3 max-w-3xl">
            Les jalons N+1 à N+4 sont des objectifs. La trajectoire dépend de la conversion des diagnostics, du recrutement et du maintien de la qualité de service. Consultez aussi le <a href="/jury/marche" className="text-[#FFD879] hover:underline">marché</a> et les <a href="/jury/sources" className="text-[#FFD879] hover:underline">sources</a>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
