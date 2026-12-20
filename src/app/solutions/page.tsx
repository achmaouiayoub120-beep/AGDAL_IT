import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileCheck2,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";
import { SOLUTION_ICONS, SOLUTIONS_V2 } from "@/content/solutions-v2";

export const metadata: Metadata = {
  title: "Nos solutions",
  description:
    "BabScan, BabInfra, AGDAL Care et AGDAL Academy : quatre briques complémentaires pour diagnostiquer, équiper, maintenir et sensibiliser les PME marocaines.",
  alternates: { canonical: "/solutions" },
};

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const PRINCIPLES = [
  {
    icon: ScanSearch,
    title: "Diagnostic d'abord",
    text: "Rien n'est proposé sans comprendre votre socle. Le Scan gratuit de 60 minutes sert de point de départ honnête.",
  },
  {
    icon: FileCheck2,
    title: "Périmètre écrit",
    text: "Chaque intervention repose sur un devis clair, une autorisation préalable et des livrables identifiables.",
  },
  {
    icon: ShieldCheck,
    title: "Preuves, pas promesses",
    text: "Rapport lisible, recette signée, rapport mensuel : nous documentons ce qui a été fait, pas ce que nous espérons.",
  },
];

export default function SolutionsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Nos solutions"
        title="Quatre briques, un seul interlocuteur."
        highlightWords={["briques,", "interlocuteur."]}
        description="Du premier diagnostic au suivi contractuel, AGDAL IT assemble une réponse lisible pour les PME marocaines : une étape à la fois, sans jargon et sans engagement caché."
        meta="Zone de proximité : Sidi Bennour et El Jadida. Diagnostic et suivi possibles à distance partout au Maroc."
      >
        <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
        <OutlineGoldButton href="#catalogue">Explorer les quatre offres</OutlineGoldButton>
      </PageHero>

      {/* CATALOGUE */}
      <section id="catalogue" className="relative scroll-mt-24 bg-[#020817] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_85%_0%,rgba(47,128,255,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">Le catalogue</p>
              <SplitText
                as="h2"
                text="De l'angle mort à la maîtrise."
                highlightWords={["maîtrise."]}
                className="mt-3 display-section font-bold text-white"
              />
            </div>
            <Link
              href="/tarifs"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              Voir tous les tarifs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-11 grid gap-5 lg:grid-cols-12">
            {SOLUTIONS_V2.map((solution, index) => {
              const Icon = SOLUTION_ICONS[solution.slug];
              const isFeatured = solution.slug === "babscan";
              return (
                <MotionReveal
                  key={solution.slug}
                  delay={index * 0.05}
                  className={`${SPANS[index]} h-full`}
                >
                  <article
                    className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isFeatured
                        ? "border-[#F2B544]/40 bg-[linear-gradient(150deg,rgba(14,33,64,0.92),rgba(5,15,34,0.97))] shadow-[0_30px_80px_rgba(0,4,16,0.55),0_0_60px_rgba(242,181,68,0.08)]"
                        : "border-white/10 bg-[#061326]/60 hover:-translate-y-1 hover:border-white/20 hover:bg-[#07172D]/80"
                    }`}
                  >
                    <div className="relative h-40 overflow-hidden md:h-44">
                      <Image
                        src={solution.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover opacity-65 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#061326] via-[#061326]/45 to-transparent"
                      />
                      <div className="absolute left-6 top-5 flex items-center gap-3">
                        <span className="icon-tile flex h-11 w-11 items-center justify-center rounded-2xl">
                          <Icon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                        </span>
                        <span className="mono-label rounded-full border border-white/12 bg-[#04102A]/75 px-3 py-1 text-[10px] text-[#FFD879] backdrop-blur-md">
                          {solution.kicker}
                        </span>
                      </div>
                      <span className="absolute right-6 top-6 font-mono text-[10.5px] tracking-[0.2em] text-white/55">
                        {solution.code} / 04
                      </span>
                    </div>

                    <div className="relative flex flex-1 flex-col p-6 md:p-8 md:pt-6">
                      {isFeatured && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full border border-[#F2B544]/15"
                        />
                      )}
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white md:text-[28px]">
                          {solution.name}
                        </h3>
                        <span className="text-[13px] font-medium text-[#FFD879]">
                          {solution.tagline}
                        </span>
                      </div>
                      <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#B9C5E3]">
                        {solution.cardDescription}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
                        {solution.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="inline-flex items-center gap-2 text-[12.5px] text-[#D7E0F1]"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" aria-hidden="true" />
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-7">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.09] pt-4">
                          <span
                            className={`text-[13px] font-medium ${
                              isFeatured ? "text-[#FFD879]" : "text-white/90"
                            }`}
                          >
                            {solution.price}
                          </span>
                          <Link
                            href={`/solutions/${solution.slug}`}
                            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#FFD879] transition-all hover:gap-3 hover:text-white"
                          >
                            Découvrir {solution.name}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRINCIPES */}
      <section className="relative border-y border-white/[0.06] bg-[#030B1E] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="mono-label text-[#F2B544]">Notre façon de travailler</p>
            <SplitText
              as="h2"
              text="Trois principes, à chaque étape."
              highlightWords={["étape."]}
              className="mt-3 display-section font-bold text-white"
            />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <MotionReveal key={principle.title} delay={index * 0.06} className="h-full">
                  <article className="card-bento flex h-full flex-col p-6 md:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="icon-tile flex h-11 w-11 items-center justify-center rounded-2xl">
                        <Icon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                      </span>
                      <span className="mono-label text-[10px] text-[#B9C5E3]/45">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{principle.title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                      {principle.text}
                    </p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS / CTA */}
      <section className="relative overflow-hidden grain-overlay bg-[#020817] py-20 md:py-28">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[28rem] left-1/2 h-[46rem] w-[140vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/25 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.34),rgba(255,217,138,0.10)_28%,transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center md:px-10">
          <p className="mono-label inline-flex items-center gap-2 text-[#F2B544]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Le prochain pas
          </p>
          <SplitText
            as="h2"
            text="Commencez par un Scan gratuit de 60 minutes."
            highlightWords={["60", "minutes."]}
            className="mt-4 display-section font-bold text-white"
          />
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
            Aucun engagement. Un rapport clair sous 24 h ouvrées. Si aucune action critique n&apos;est
            nécessaire, nous vous le dirons aussi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
            <OutlineGoldButton href="/trust-center">Consulter le Trust Center</OutlineGoldButton>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-[#B9C5E3]/65">
            Aucune certification ISO 27001, aucun partenariat officiel et aucun support 24/7 ne sont
            revendiqués.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
