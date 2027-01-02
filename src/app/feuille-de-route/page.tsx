import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ROADMAP } from "@/content/v2";
import { SourceLink } from "@/components/ui/SourceLink";

export const metadata: Metadata = {
  title: "Feuille de route 2027–2033",
  description:
    "Les étapes du projet AGDAL IT : préparation en 2027 sans vente, création et lancement envisagés en 2028, prévisions 2028–2030, agence à Casablanca étudiée après 2030.",
  alternates: { canonical: "/feuille-de-route" },
};

export default function FeuilleDeRoutePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Feuille de route"
        title="De la salle de classe aux premiers clients."
        highlightWords={["premiers", "clients."]}
        description="Voici le scénario de développement d'AGDAL IT, année après année. Projet en pré-création, validation académique : les chiffres sont des prévisions et des objectifs, pas des réalisés."
        meta="Prévisions du rapport de projet 2026–2027, pour 2028–2030. Elles ne constituent ni une garantie ni une promesse de résultat."
      >
        <GoldButton href="/dossier">Lire le dossier</GoldButton>
        <OutlineGoldButton href="/sources#S13">Source : rapport de projet</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="card-bento p-6 md:p-8 grid md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
            <div>
              <p className="mono-label text-[#F2B544]">2028 · première année visée</p>
              <p className="mt-2 text-4xl md:text-5xl font-bold text-white tabular-nums">238 000 <span className="text-lg font-medium text-[#B9C5E3]">DH</span></p>
              <p className="mt-1 text-sm text-[#B9C5E3]">Chiffre d&apos;affaires objectif en 2028 (45 BabScan, 10 projets, 5 abonnés)</p>
            </div>
            <div aria-hidden="true" className="hidden md:flex items-center gap-2 text-[#F2B544]">
              <span className="w-16 h-px bg-[#F2B544]/50" />
              <span className="text-xs mono-label">objectif</span>
              <span className="w-16 h-px bg-[#F2B544]/50" />
            </div>
            <div className="md:text-right">
              <p className="mono-label text-[#F2B544]">2030</p>
              <p className="mt-2 text-4xl md:text-5xl font-bold dawn-text tabular-nums">1 014 000 <span className="text-lg font-medium text-[#B9C5E3]">DH</span></p>
              <p className="mt-1 text-sm text-[#B9C5E3]">Chiffre d&apos;affaires objectif en 2030 (28 projets, 25 abonnés) <SourceLink id="S13" /></p>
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
                    {phase.metrics.map((metric) => (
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
            Tous ces jalons sont des objectifs. 2027 est une année de préparation sans vente ; la décision de création est prévue en décembre 2027. La trajectoire dépend ensuite de la conversion des diagnostics et du maintien de la qualité de service. Consultez aussi le <a href="/marche" className="text-[#FFD879] hover:underline">marché</a> et les <a href="/sources" className="text-[#FFD879] hover:underline">sources</a>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
