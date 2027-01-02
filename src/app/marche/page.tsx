import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { SourceLink } from "@/components/ui/SourceLink";
import { MARKET_FACTS, MARKET_SEGMENTS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Marché & opportunité",
  description:
    "Marché total théorique d'environ 20 900 PME (501,6 M DH/an), axe Tanger–Casablanca–El Jadida d'environ 13 500 PME (324 M DH/an), objectif de 25 abonnés fin 2030.",
  alternates: { canonical: "/marche" },
};

export default function MarchePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Marché & opportunité"
        title="Un marché immense. Une approche de proximité."
        highlightWords={["immense.", "proximité."]}
        description="Les PME marocaines se digitalisent plus vite qu'elles ne se sécurisent. Nous visons l'axe Tanger–Casablanca–El Jadida, siège envisagé à El Jadida, avec un diagnostic accessible à partir de 2028."
        meta="Les données de marché sont des ordres de grandeur ou des estimations. Elles sont citées avec leur source et leur niveau de vérification."
      >
        <GoldButton href="/sources">Consulter les sources</GoldButton>
        <OutlineGoldButton href="/feuille-de-route">Voir la feuille de route</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MARKET_FACTS.map((fact) => (
              <article key={fact.label} className="card-bento p-6">
                <p className="text-3xl md:text-4xl font-bold text-white tabular-nums">{fact.value}</p>
                <p className="mt-2 text-sm font-medium text-[#FFD879]">{fact.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#B9C5E3]">
                  {fact.note} <SourceLink id={fact.sourceId} />
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid lg:grid-cols-[1fr_1.05fr] gap-8 items-start">
            <div>
              <p className="mono-label text-[#F2B544]">Lecture du marché</p>
              <h2 className="mt-3 display-section font-bold text-white">Du marché total à nos premiers clients visés.</h2>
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
                      {segment.description} <SourceLink id={segment.sourceId} />
                    </p>
                  </article>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#B9C5E3]/70 border-l-2 border-[#F2B544]/40 pl-3">
                Ces montants sont théoriques : ils supposent 2 000 DH par mois et par PME. 20 à 25 entretiens avec des entreprises sont prévus en 2027 pour confronter ces hypothèses au terrain.
              </p>
            </div>

            <div className="card-bento p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-lg font-semibold text-white">Axe visé</h2>
                <span className="mono-label text-[#B9C5E3]">Schéma illustratif</span>
              </div>
              <p className="text-xs text-[#B9C5E3] mb-4">
                Siège envisagé à El Jadida, sur l&apos;axe Tanger–Casablanca–El Jadida. Une agence à Casablanca serait étudiée après 2030, selon les résultats réels.
              </p>
              <svg
                viewBox="0 0 400 420"
                role="img"
                aria-labelledby="maroc-title maroc-desc"
                className="w-full h-auto rounded-2xl border border-white/10 bg-[#03102A]"
              >
                <title id="maroc-title">Carte illustrative du Maroc</title>
                <desc id="maroc-desc">
                  Schéma non cartographique montrant l&apos;axe Tanger–Casablanca–El Jadida et les principales villes.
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
                  <text x="168" y="192" fill="#FFD879" fontSize="11" fontWeight="700">El Jadida</text>
                </g>
              </svg>
              <p className="mt-3 text-[11px] text-[#B9C5E3]/70">
                Représentation schématique à but pédagogique : elle ne constitue pas une carte géographique exacte.
              </p>
            </div>
          </div>

          <div className="mt-12 card-bento p-6 md:p-8">
            <p className="mono-label text-[#F2B544]">Marché actif observé</p>
            <h2 className="mt-3 text-lg md:text-xl font-bold text-white">Ce que montrent les appels d&apos;offres, et ce qu&apos;ils ne prouvent pas.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9C5E3] max-w-3xl">
              3 393 avis d&apos;information informatique au Maroc sur 12 mois, relevés sur BidTender au
              1er janvier 2027 <SourceLink id="S17" />. Sur 104 annonces lues, 53 correspondent
              approximativement à notre périmètre. Attention : ces avis sont surtout publics, ils ne
              prouvent pas la demande des PME privées. Seconde source de recoupement : Marché Facile{" "}
              <SourceLink id="S18" />.
            </p>
          </div>

          <div className="mt-6 card-bento p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-lg md:text-xl font-bold text-white">Vous êtes une PME de l&apos;axe Tanger–Casablanca–El Jadida ?</h2>
              <p className="mt-1.5 text-sm text-[#B9C5E3] max-w-xl">
                Nous vous invitons à un entretien en 2027 pour comprendre vos besoins, sans vente. Les BabScan commenceront en 2028.
              </p>
            </div>
            <GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
