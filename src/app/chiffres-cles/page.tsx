import type { Metadata } from "next";
import { ArrowUpRight, Info, Landmark, ShieldAlert, TrendingUp } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";

export const metadata: Metadata = {
  title: "Chiffres clés",
  description:
    "Repères sourcés sur les entreprises marocaines, le marché de la cybersécurité et la préparation des PME — avec leurs limites.",
  alternates: { canonical: "/chiffres-cles" },
};

const FACTS = [
  {
    icon: Landmark,
    value: "380 230",
    label: "personnes morales actives au Maroc",
    source: "Observatoire marocain de la TPME, 2024.",
    note: "Recensement des entreprises formelles : le tissu informel et les très petites structures ne sont pas tous comptabilisés.",
  },
  {
    icon: TrendingUp,
    value: "≈ 144 M$",
    label: "marché marocain de la cybersécurité (2025)",
    source: "Estimation de presse économique, 2025 — ordre de grandeur.",
    note: "Il s'agit d'une estimation sectorielle, pas d'un chiffre officiel publié par un régulateur.",
  },
  {
    icon: ShieldAlert,
    value: "499 881",
    label: "entreprises concernées par la fuite CNSS",
    source: "Couverture médiatique nationale, 2025.",
    note: "AGDAL IT n'utilise, ne revend et ne publie aucune donnée issue de cette fuite.",
  },
  {
    icon: Info,
    value: "22 %",
    label: "des PME disposent d'un plan de réponse",
    source: "Enquête sectorielle reprise par la presse économique, 2025.",
    note: "Ordre de grandeur : les périmètres et tailles d'entreprises varient selon les études.",
  },
];

export default function ChiffresClesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Chiffres clés"
        title="Des repères, pas des promesses."
        highlightWords={["repères,"]}
        description="Nous préférons des chiffres sourcés et datés à des slogans. Voici ceux qui guident notre lecture du marché marocain, avec ce qu'ils disent — et ce qu'ils ne disent pas."
        meta="Données de cadrage public. Elles ne représentent pas les résultats d'AGDAL IT."
      >
        <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
        <OutlineGoldButton href="/trust-center">Voir notre Trust Center</OutlineGoldButton>
      </PageHero>

      <section id="sources" aria-label="Repères et sources" className="relative bg-[#020817] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_90%_0%,rgba(47,128,255,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid gap-4 sm:grid-cols-2">
            {FACTS.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <MotionReveal key={fact.label} delay={index * 0.05} className="h-full">
                  <article className="card-bento flex h-full flex-col p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="icon-tile flex h-11 w-11 items-center justify-center rounded-2xl">
                        <Icon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                      </span>
                      <span className="mono-label text-[10px] text-[#B9C5E3]/45">0{index + 1}</span>
                    </div>
                    <p className="mt-6 text-4xl font-bold tracking-[-0.04em] text-white tabular-nums md:text-5xl">
                      {fact.value}
                    </p>
                    <p className="mt-2 text-[15px] font-medium leading-snug text-[#FFD879]">
                      {fact.label}
                    </p>
                    <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#B9C5E3]">
                      {fact.note}
                    </p>
                    <p className="mt-5 border-t border-white/10 pt-4 text-[11.5px] leading-relaxed text-[#B9C5E3]/65">
                      Source : {fact.source}
                    </p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="card-bento p-6 md:p-8">
              <p className="mono-label text-[#F2B544]">Ce que nous en retenons</p>
              <SplitText
                as="h2"
                text="Un tissu de PME dense, encore peu préparé."
                highlightWords={["préparé."]}
                className="mt-3 display-section font-bold text-white"
              />
              <div className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-[#B9C5E3]">
                <p>
                  La majorité des entreprises marocaines sont des structures de petite taille, sans
                  équipe informatique dédiée. Elles dépendent pourtant chaque jour de postes, de
                  sauvegardes, de messagerie et d&apos;accès en ligne.
                </p>
                <p>
                  C&apos;est pourquoi nous proposons un premier pas simple : un Scan non intrusif de
                  60 minutes, gratuit, suivi d&apos;un rapport lisible sous 24 h ouvrées. Vous savez
                  où vous en êtes avant d&apos;investir.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
                <OutlineGoldButton href="/solutions">Voir les solutions</OutlineGoldButton>
              </div>
            </div>

            <div id="limites" className="rounded-[24px] border border-[#F2B544]/25 bg-[#F2B544]/[0.05] p-6 md:p-8">
              <p className="mono-label text-[#F2B544]">Limites de ces chiffres</p>
              <h2 className="mt-3 text-xl font-semibold text-white">Ce que ces données ne mesurent pas</h2>
              <ul className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-[#D7E0F1]">
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFD879]" aria-hidden="true" />
                  Le nombre de personnes morales inclut des structures de toutes tailles ; il ne
                  mesure pas le nombre de PME équipées informatiquement.
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFD879]" aria-hidden="true" />
                  L&apos;estimation du marché cyber est un ordre de grandeur, pas un chiffre officiel
                  audité.
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFD879]" aria-hidden="true" />
                  Les statistiques sur les plans de réponse varient selon la définition de la PME et
                  le pays étudié.
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFD879]" aria-hidden="true" />
                  Aucun chiffre de cette page ne constitue une prévision de chiffre d&apos;affaires ni
                  une promesse de résultat pour AGDAL IT.
                </li>
              </ul>
              <a
                href="https://www.cndp.ma/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-[#FFD879] hover:text-white"
              >
                Cadre légal des données : loi 09-08 (CNDP)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
