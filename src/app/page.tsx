import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  FileText,
  GraduationCap,
  ScanSearch,
  Server,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { SplitText } from "@/components/motion/SplitText";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { HeroRadar } from "@/components/sections/HeroRadar";
import { SourceLink } from "@/components/ui/SourceLink";
import { TechnologyMarquee } from "@/components/sections/TechnologyMarquee";
import { HOME_V2 } from "@/content/home-v2";
import { TRUST_ITEMS } from "@/content/v2";
import { ABOUT_CONTENT, ARTICLES_DATA } from "@/content/site";

export const metadata: Metadata = {
  title: "AGDAL IT — La confiance comme infrastructure.",
  description:
    "AGDAL IT accompagne les PME marocaines : Scan BabScan gratuit et non intrusif de 60 minutes, intégration BabInfra, suivi AGDAL Care et formation AGDAL Academy à Sidi Bennour et El Jadida.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AGDAL IT — Votre entreprise a un angle mort. Nous l'éclairons.",
    description:
      "Diagnostic non intrusif de 60 minutes, intégration cloud & infrastructure, suivi contractuel et sensibilisation des équipes.",
    url: "/",
  },
};

const offerIcons = [ScanSearch, Server, ShieldCheck, GraduationCap];

export default function HomePage() {
  const { hero, chapters, stats, offers, methodPreview, trust, finalCta } = HOME_V2;
  const team = ABOUT_CONTENT.teamSection.members;
  const trustCounts = {
    inPlace: TRUST_ITEMS.filter((item) => item.status === "En place").length,
    inProgress: TRUST_ITEMS.filter((item) => item.status === "En cours").length,
    planned: TRUST_ITEMS.filter((item) => item.status === "Planifié").length,
  };
  const articles = ARTICLES_DATA.slice(0, 3);

  return (
    <SiteShell>
      {/* ============ HERO V2 — HORIZON ============ */}
      <section className="relative overflow-hidden grain-overlay bg-[#020817] pt-28 md:pt-32 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(820px 520px at 82% 28%, rgba(242,181,68,0.16), transparent 60%), radial-gradient(760px 520px at 6% 4%, rgba(47,128,255,0.20), transparent 58%), linear-gradient(180deg, #020817 0%, #04102A 54%, #071127 100%)",
          }}
        />
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-80" />
        <div aria-hidden="true" className="hero-stars pointer-events-none absolute inset-x-0 top-0 h-[72%]" />

        {/* Horizon à l'aube */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[35rem] left-1/2 h-[56rem] w-[150vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/25 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.30),rgba(242,181,68,0.08)_28%,transparent_58%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[29rem] left-1/2 h-[43rem] w-[108vw] -translate-x-1/2 rounded-[100%] border-t border-[#F2B544]/20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,217,138,0.16),transparent_46%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 md:px-10 md:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6">
            <div>
              <p className="inline-flex items-center gap-3 mono-label text-[#F2B544]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#FFD879] opacity-60 motion-safe:animate-ping motion-safe:[animation-duration:3s]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD879] shadow-[0_0_12px_#FFD879]" />
                </span>
                <span className="sm:hidden">{hero.kickerShort}</span>
                <span className="hidden sm:inline">{hero.kicker}</span>
                <span className="hidden h-px w-10 bg-[#F2B544]/40 sm:inline-block" aria-hidden="true" />
              </p>

              <h1
                aria-label={`${hero.titleLine1} ${hero.titleLine2}`}
                className="mt-7 max-w-[770px]"
              >
                <span aria-hidden="true" className="block">
                  <SplitText
                    as="span"
                    text={hero.titleLine1}
                    className="block font-bold text-white text-[clamp(2.7rem,5.35vw,5.05rem)] leading-[0.95] tracking-[-0.045em]"
                  />
                </span>
                <span aria-hidden="true" className="mt-2 block pb-2">
                  <SplitText
                    as="span"
                    text={hero.titleLine2}
                    delay={0.18}
                    wordClassName="dawn-text"
                    className="block font-serif-editorial font-normal text-[clamp(2.5rem,4.9vw,4.6rem)] leading-[1.02] tracking-[-0.025em]"
                  />
                </span>
              </h1>

              <p className="mt-7 max-w-[560px] text-[15.5px] leading-relaxed text-[#D7E0F1]/90 md:text-[17px]">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <GoldButton href="/contact?solution=BabScan">{hero.primaryCta}</GoldButton>
                <OutlineGoldButton href="/demo">{hero.secondaryCta}</OutlineGoldButton>
              </div>

              <p className="mt-5 inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-[#B9C5E3]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD879]" aria-hidden="true" />
                {hero.trustLine}
              </p>

              <div className="mt-10 grid max-w-[470px] grid-cols-3 gap-4 border-t border-white/10 pt-6">
                {[
                  { value: "6", label: "associés fondateurs" },
                  { value: "4", label: "offres intégrées" },
                  { value: "1", label: "contrat lisible" },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className={index > 0 ? "border-l border-white/10 pl-4" : undefined}
                  >
                    <p className="text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                      {item.value}
                      <span className="text-[#F2B544]">.</span>
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#B9C5E3]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <HeroRadar />
          </div>
        </div>
      </section>

      {/* ============ REPÈRES SOURCÉS ============ */}
      <section aria-label="Repères sourcés" className="relative z-20 -mt-8 md:-mt-12">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.08] shadow-[0_26px_70px_rgba(0,4,16,0.62)] lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className="bg-[#04102A]/95 p-5 md:p-6">
                <span className="mono-label text-[9.5px] text-[#F2B544]/80">
                  0{index + 1}
                </span>
                <p className="mt-2 whitespace-nowrap text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums md:text-[32px]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">{stat.label}</p>
                <p className="mt-1.5 text-[10px] leading-relaxed text-[#B9C5E3]/55">
                  {stat.note} · <SourceLink id={stat.sourceId} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TechnologyMarquee />

      {/* ============ CHAPITRES — DE LA NUIT À L'AUBE ============ */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#020817] py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_400px_at_0%_30%,rgba(47,128,255,0.10),transparent_60%),radial-gradient(700px_400px_at_100%_70%,rgba(242,181,68,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">{chapters.eyebrow}</p>
              <SplitText
                as="h2"
                text={chapters.title}
                highlightWords={["aube,"]}
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
                {chapters.description}
              </p>
            </div>
            <Link
              href="/methode"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              La méthode complète <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {chapters.items.map((chapter, index) => (
              <li
                key={chapter.number}
                className="relative lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-[13px] hidden h-px bg-gradient-to-r from-white/10 via-white/[0.07] to-transparent lg:block"
                />
                <MotionReveal delay={index * 0.06} className="h-full">
                  <div className="group">
                    <div className="relative flex items-center gap-3 lg:block">
                      <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F2B544]/50 bg-[#04102A] font-mono text-[10px] tracking-[0.08em] text-[#FFD879] transition-colors duration-500 group-hover:border-[#FFD879] group-hover:bg-[#F2B544]/15 lg:h-[27px] lg:w-[27px]">
                        {chapter.number}
                      </span>
                      <span className="mono-label text-[10px] text-[#B9C5E3]/55 lg:mt-5 lg:block">
                        {chapter.label}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em] text-white md:text-[22px]">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                      {chapter.text}
                    </p>
                    <Link
                      href={chapter.href}
                      className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#FFD879] transition-all hover:gap-3 hover:text-white"
                    >
                      {chapter.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </MotionReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ OFFRES BENTO ============ */}
      <section className="relative bg-[#030B1E] py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_85%_0%,rgba(47,128,255,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">{offers.eyebrow}</p>
              <SplitText
                as="h2"
                text={offers.title}
                highlightWords={["interlocuteur."]}
                className="mt-3 display-section font-bold text-white"
              />
            </div>
            <Link
              href="/tarifs"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              Tous les tarifs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {offers.items.map((offer, index) => {
              const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
              const isFeatured = "featured" in offer && offer.featured;
              const OfferIcon = offerIcons[index] ?? ShieldCheck;
              return (
                <MotionReveal key={offer.name} delay={index * 0.05} className={`${spans[index]} h-full`}>
                  <article
                    className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-8 ${
                      isFeatured
                        ? "border-[#F2B544]/40 bg-[linear-gradient(150deg,rgba(14,33,64,0.92),rgba(5,15,34,0.97))] shadow-[0_30px_80px_rgba(0,4,16,0.55),0_0_60px_rgba(242,181,68,0.08)]"
                        : "border-white/10 bg-[#061326]/60 hover:-translate-y-1 hover:border-white/20 hover:bg-[#07172D]/80"
                    }`}
                  >
                    {isFeatured && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_8%,rgba(255,154,60,0.20),transparent_55%)]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#F2B544]/15"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full border border-dashed border-[#F2B544]/15"
                        />
                      </>
                    )}

                    <div className="relative flex items-start justify-between gap-4">
                      <span className="icon-tile flex h-12 w-12 items-center justify-center rounded-2xl">
                        <OfferIcon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#B9C5E3]/40">
                        {offer.code} / 04
                      </span>
                    </div>

                    <div className="relative mt-6 flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white md:text-[28px]">
                        {offer.name}
                      </h3>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#B9C5E3]/80">
                        {offer.tag}
                      </span>
                    </div>

                    <p className="relative mt-3 max-w-2xl flex-1 text-[14px] leading-relaxed text-[#B9C5E3]">
                      {offer.description}
                    </p>

                    <ul className="relative mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
                      {offer.points.map((point) => (
                        <li
                          key={point}
                          className="inline-flex items-center gap-2 text-[12.5px] text-[#D7E0F1]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-auto pt-7">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.09] pt-4">
                        <span
                          className={`text-[13px] font-medium ${
                            isFeatured ? "text-[#FFD879]" : "text-white/90"
                          }`}
                        >
                          {offer.price}
                        </span>
                        <Link
                          href={offer.href}
                          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#FFD879] transition-all group-hover:text-white hover:gap-3"
                        >
                          {offer.cta}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ MÉTHODE PREVIEW ============ */}
      <section className="relative overflow-hidden bg-[#020817] py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_10%_50%,rgba(47,128,255,0.09),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="mono-label text-[#F2B544]">{methodPreview.eyebrow}</p>
            <SplitText
              as="h2"
              text={methodPreview.title}
              highlightWords={["démarrer."]}
              className="mt-3 display-section font-bold text-white"
            />
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
              {methodPreview.description}
            </p>

            <ol className="relative mt-9 ml-3 border-l border-white/10">
              {methodPreview.steps.map((step) => (
                <li key={step.number} className="relative pb-7 pl-7 last:pb-0">
                  <span className="absolute -left-[15px] top-0 flex h-[29px] w-[29px] items-center justify-center rounded-full border border-[#F2B544]/45 bg-[#04102A] font-mono text-[10px] text-[#FFD879]">
                    {step.number}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-base font-semibold text-white">{step.title}</h3>
                    <span className="mono-label text-[10px] text-[#B9C5E3]/55">
                      {step.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-lg text-[13.5px] leading-relaxed text-[#B9C5E3]">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <OutlineGoldButton href="/methode">{methodPreview.cta}</OutlineGoldButton>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_70%_20%,rgba(242,181,68,0.16),transparent_60%)]"
            />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#040F22]/92 shadow-[0_32px_90px_rgba(0,4,16,0.65)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#061326] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-[#F2B544]/60" />
                  </span>
                  <span className="mono-label text-[10px] text-[#B9C5E3]/80">
                    Rapport BabScan — extrait
                  </span>
                </div>
                <span className="rounded-full border border-[#FFD879]/35 bg-[#FFD879]/10 px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#FFD879]">
                  Exemple illustratif
                </span>
              </div>

              <div className="relative space-y-5 p-5 md:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#F2B544]/10"
                />
                <div className="relative flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#B9C5E3]">Indice de résilience</p>
                    <p className="mt-1 text-4xl font-semibold tracking-[-0.04em] text-white tabular-nums md:text-[44px]">
                      72<span className="text-lg font-medium tracking-normal text-[#B9C5E3]">/100</span>
                    </p>
                  </div>
                  <p className="max-w-[200px] text-right text-[11px] leading-relaxed text-[#B9C5E3]/65">
                    Données fictives de démonstration. Le vôtre sera construit lors du Scan.
                  </p>
                </div>

                <div className="relative space-y-3">
                  {[
                    { label: "Sauvegardes", score: 60 },
                    { label: "Accès", score: 40 },
                    { label: "Réseau", score: 80 },
                    { label: "Réponse", score: 40 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs text-[#B9C5E3]">
                        <span>{item.label}</span>
                        <span className="tabular-nums text-white/90">{item.score}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FFD879] to-[#FF9A3C]"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:p-5">
                  <p className="mono-label text-[10px] text-[#F2B544]">Top 3 priorités</p>
                  <ol className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#D7E0F1]">
                    <li className="flex gap-2.5">
                      <span className="font-mono text-[11px] text-[#FFD879]">01</span>
                      Tester une restauration réelle sous 30 jours.
                    </li>
                    <li className="flex gap-2.5">
                      <span className="font-mono text-[11px] text-[#FFD879]">02</span>
                      Supprimer les comptes partagés et activer la double authentification.
                    </li>
                    <li className="flex gap-2.5">
                      <span className="font-mono text-[11px] text-[#FFD879]">03</span>
                      Écrire une fiche réflexe d&apos;une page en cas d&apos;incident.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ÉQUIPE ============ */}
      <section className="relative bg-[#030B1E] py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">L&apos;équipe</p>
              <SplitText
                as="h2"
                text="Six profils, une même exigence."
                highlightWords={["exigence."]}
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 text-[15px] leading-relaxed text-[#B9C5E3]">
                Étudiants de la filière Cybersécurité et Technologies Cloud (CSTC) à l&apos;EST Sidi
                Bennour, encadrés par Pr Mehdi GHARRAFI. Nous construisons AGDAL IT avec méthode et
                transparence.
              </p>
            </div>
            <Link
              href="/a-propos"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              Rencontrer l&apos;équipe <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {team.map((member, index) => (
              <MotionReveal key={member.id} delay={index * 0.04} className="h-full">
                <article className="group flex h-full flex-col rounded-[22px] border border-white/10 bg-[#061326]/55 p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] border border-white/10">
                    <Image
                      src={member.photo}
                      alt={`Portrait de ${member.name}`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 190px"
                      className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04102A]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 font-mono text-[9px] tracking-[0.18em] text-white/55">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[13.5px] font-semibold leading-tight text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[10.5px] leading-snug text-[#B9C5E3]">
                    Membre fondateur · CSTC
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-[#B9C5E3]/60">
            Les intitulés de fonction définitifs sont en cours de validation collective. Les
            portraits seront remplacés par des photos professionnelles avant lancement.
          </p>
        </div>
      </section>

      {/* ============ CONFIANCE ============ */}
      <section className="relative bg-[#020817] py-20 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="relative grid items-center gap-10 overflow-hidden rounded-[32px] border border-white/10 bg-[#04102A]/70 p-7 md:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(47,128,255,0.16),transparent_55%),radial-gradient(circle_at_100%_0%,rgba(242,181,68,0.10),transparent_50%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 -left-24 h-72 w-72 rounded-full border border-white/[0.06]"
            />
            <div className="relative">
              <p className="mono-label text-[#F2B544]">{trust.eyebrow}</p>
              <SplitText
                as="h2"
                text={trust.title}
                highlightWords={["promettons."]}
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
                {trust.description}
              </p>
              <div className="mt-7">
                <OutlineGoldButton href="/trust-center">{trust.cta}</OutlineGoldButton>
              </div>
            </div>
            <div className="relative grid grid-cols-3 gap-3">
              {[
                {
                  label: "En place",
                  value: trustCounts.inPlace,
                  tone: "text-[#8FF0C0] border-[#25B26B]/35 bg-[#25B26B]/[0.08]",
                },
                {
                  label: "En cours",
                  value: trustCounts.inProgress,
                  tone: "text-[#FFD879] border-[#F2B544]/35 bg-[#F2B544]/[0.08]",
                },
                {
                  label: "Planifié",
                  value: trustCounts.planned,
                  tone: "text-[#B9C5E3] border-white/12 bg-white/[0.03]",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border p-4 text-center backdrop-blur-sm ${item.tone}`}
                >
                  <p className="text-3xl font-semibold tracking-[-0.03em] tabular-nums md:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs">{item.label}</p>
                </div>
              ))}
              <p className="col-span-3 text-[11px] leading-relaxed text-[#B9C5E3]/70">
                Aucune certification ISO 27001, aucun partenariat officiel et aucun support 24/7 ne
                sont revendiqués. Les délais sont écrits et s&apos;appliquent sur les heures
                ouvrées.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ RESSOURCES ============ */}
      <section className="relative border-t border-white/[0.06] bg-[#030B1E] py-20 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">Ressources</p>
              <SplitText
                as="h2"
                text="Comprendre avant d'investir."
                highlightWords={["investir."]}
                className="mt-3 display-section font-bold text-white"
              />
            </div>
            <Link
              href="/etudes-conseils"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              Tous les articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {articles.map((article, index) => (
              <MotionReveal key={article.slug} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#061326]/55 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/20 hover:bg-[#07172D]/80">
                  <Link
                    href={`/etudes-conseils/${article.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-transparent to-transparent" />
                  </Link>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <div className="flex items-center gap-3 text-[11px] text-[#B9C5E3]/70">
                      <span className="text-[#FFD879]">{article.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" /> {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-white">
                      <Link
                        href={`/etudes-conseils/${article.slug}`}
                        className="transition-colors hover:text-[#FFD879]"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#B9C5E3]">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-[#FFD879]">
                      Lire l&apos;article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-8 grid gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:grid-cols-2 md:px-5">
            <Link
              href="/demo"
              className="group inline-flex items-center gap-2.5 text-[13px] text-[#B9C5E3] transition-colors hover:text-white"
            >
              <Wifi className="h-4 w-4 shrink-0 text-[#FFD879]" aria-hidden="true" />
              <span>Simulateur de résilience en 10 questions</span>
              <span className="ml-auto inline-flex items-center gap-1 font-medium text-[#FFD879]">
                Tester <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link
              href="/dossier"
              className="group inline-flex items-center gap-2.5 border-t border-white/[0.07] pt-3 text-[13px] text-[#B9C5E3] transition-colors hover:text-white sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"
            >
              <FileText className="h-4 w-4 shrink-0 text-[#FFD879]" aria-hidden="true" />
              <span>Business Plan 2026–2027</span>
              <span className="ml-auto inline-flex items-center gap-1 font-medium text-[#FFD879]">
                Lire le dossier <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="relative overflow-hidden grain-overlay bg-[#020817] py-24 md:py-36">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(700px 380px at 12% 0%, rgba(47,128,255,0.12), transparent 60%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[30rem] left-1/2 h-[48rem] w-[140vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/25 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.42),rgba(255,217,138,0.12)_28%,transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center md:px-10">
          <p className="mono-label text-[#F2B544]">{finalCta.kicker}</p>
          <SplitText
            as="h2"
            text={finalCta.title}
            highlightWords={["60", "minutes."]}
            className="mt-4 display-section font-bold text-white"
          />
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3] md:text-base">
            {finalCta.description}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">{finalCta.primary}</GoldButton>
            <OutlineGoldButton href="/dossier">{finalCta.secondary}</OutlineGoldButton>
          </div>
          <p className="mt-6 text-xs text-[#B9C5E3]/70">
            Vous préférez écrire ?{" "}
            <Link href="/contact" className="text-[#FFD879] underline-offset-4 hover:underline">
              contact@agdal-it.ma
            </Link>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
