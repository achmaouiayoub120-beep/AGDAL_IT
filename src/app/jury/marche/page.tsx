import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { JurySourceLink } from "@/components/ui/JurySourceLink";
import { JURY_MARKET_FACTS, MARKET_SEGMENTS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Marché & opportunité",
  description:
    "380 230 entreprises actives au Maroc, marché cyber estimé à 144 M$ en 2025 : lecture prudente du marché et zone de lancement Sidi Bennour – El Jadida.",
  alternates: { canonical: "/jury/marche" },
};

export default function MarchePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Marché & opportunité"
        title="Un marché immense. Une approche de proximité."
        highlightWords={["immense.", "proximité."]}
        description="Les PME marocaines se digitalisent plus vite qu'elles ne se sécurisent. Nous commençons par une zone que nous connaissons, avec un diagnostic accessible et des preuves locales."
        meta="Les données de marché sont des ordres de grandeur ou des estimations. Elles sont citées avec leur source et leur niveau de vérification."
      >
        <GoldButton href="/jury/sources">Consulter les sources</GoldButton>
        <OutlineGoldButton href="/jury/feuille-de-route">Voir la feuille de route</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {JURY_MARKET_FACTS.map((fact) => (
              <article key={fact.label} className="card-bento p-6">
                <p className="text-3xl md:text-4xl font-bold text-white tabular-nums">{fact.value}</p>
                <p className="mt-2 text-sm font-medium text-[#FFD879]">{fact.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#B9C5E3]">
                  {fact.note} <JurySourceLink id={fact.sourceId} />
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid lg:grid-cols-[1fr_1.05fr] gap-8 items-start">
            <div>
              <p className="mono-label text-[#F2B544]">Lecture du marché</p>
              <h2 className="mt-3 display-section font-bold text-white">Du marché total à nos premiers clients.</h2>
              <div className="mt-6 space-y-4">
                {MARKET_SEGMENTS.map((segment) => (
                  <article key={segment.code} className="card-bento p-5 md:p-6">
                    <div className="flex items-center gap-3">
                      <span className="mono-label rounded-full border border-[#F2B544]/45 bg-[#F2B544]/10 px-2.5 py-1 text-[#FFD879]">
                        {segment.code}
                      </span>
                      <h3 className="text-base md:text-lg font-semibold text-white">{segment.title}</h3>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                      {segment.description} <JurySourceLink id={segment.sourceId} />
                    </p>
                  </article>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#B9C5E3]/70 border-l-2 border-[#F2B544]/40 pl-3">
                Nous ne publions pas de pourcentage de part de marché tant que l&apos;enquête terrain et le recensement des PME de la zone ne sont pas finalisés.
              </p>
            </div>

            <div className="card-bento p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-lg font-semibold text-white">Zone de lancement</h2>
                <span className="mono-label text-[#B9C5E3]">Schéma illustratif</span>
              </div>
              <p className="text-xs text-[#B9C5E3] mb-4">
                Sidi Bennour et El Jadida comme point d&apos;ancrage, puis le Maroc à distance à partir de N+3 (objectif).
              </p>
              <svg
                viewBox="0 0 400 420"
                role="img"
                aria-labelledby="maroc-title maroc-desc"
                className="w-full h-auto rounded-2xl border border-white/10 bg-[#03102A]"
              >
                <title id="maroc-title">Carte illustrative du Maroc</title>
                <desc id="maroc-desc">
                  Schéma non cartographique montrant la zone de lancement Sidi Bennour et El Jadida, et les principales villes.
                </desc>
                <defs>
                  <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFD879" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#FFD879" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <line key={`h-${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} />
                  ))}
                  {Array.from({ length: 9 }).map((_, i) => (
                    <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="420" />
                  ))}
                </g>
                <polygon
                  points="200,28 328,62 350,100 336,142 360,180 348,228 318,260 298,300 250,350 150,392 100,372 80,332 60,282 90,242 70,202 100,162 120,132 140,96 165,60 185,42"
                  fill="rgba(47,128,255,0.08)"
                  stroke="rgba(242,181,68,0.55)"
                  strokeWidth="1.5"
                />
                <circle cx="152" cy="180" r="46" fill="url(#glow)" />
                <g fill="#B9C5E3" fontSize="9" fontFamily="monospace">
                  <circle cx="200" cy="56" r="2.5" fill="#B9C5E3" />
                  <text x="209" y="59">Tanger</text>
                  <circle cx="146" cy="118" r="2.5" fill="#B9C5E3" />
                  <text x="155" y="121">Rabat</text>
                  <circle cx="130" cy="148" r="2.5" fill="#B9C5E3" />
                  <text x="139" y="151">Casablanca</text>
                  <circle cx="140" cy="215" r="2.5" fill="#B9C5E3" />
                  <text x="149" y="218">Marrakech</text>
                  <circle cx="215" cy="128" r="2.5" fill="#B9C5E3" />
                  <text x="224" y="131">Fès</text>
                </g>
                <g>
                  <circle cx="152" cy="180" r="10" fill="rgba(255,216,121,0.22)" stroke="#FFD879" strokeWidth="1.2" />
                  <circle cx="152" cy="180" r="4" fill="#FFD879" />
                  <text x="168" y="178" fill="#FFD879" fontSize="11" fontWeight="700">Sidi Bennour</text>
                  <text x="168" y="192" fill="#FFD879" fontSize="11" fontWeight="700">El Jadida</text>
                </g>
              </svg>
              <p className="mt-3 text-[11px] text-[#B9C5E3]/70">
                Représentation schématique à but pédagogique : elle ne constitue pas une carte géographique exacte.
              </p>
            </div>
          </div>

          <div className="mt-12 card-bento p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-lg md:text-xl font-bold text-white">Vous êtes une PME de la zone ?</h2>
              <p className="mt-1.5 text-sm text-[#B9C5E3] max-w-xl">
                Nous cherchons des entreprises pilotes pour documenter notre impact local. Le Scan est gratuit et sans engagement.
              </p>
            </div>
            <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
