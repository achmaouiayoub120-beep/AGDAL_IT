import Image from "next/image";
import type { Metadata } from "next";
import {
  Building2,
  Cloud,
  GraduationCap,
  Headphones,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  ChecklistItem,
  EnSavoirPlusLink,
  Eyebrow,
  GoldButton,
  IconTile,
  OutlineGoldButton,
  PlayVideoButton,
  SkylineDivider,
  StatItem,
  ZelligeCorner,
} from "@/components/ui/Primitives";
import { MotionReveal, TaglineReveal } from "@/components/sections/MotionReveal";
import {
  HOME_CONTENT,
  SOLUTIONS_DATA,
  SOLUTIONS_PAGE_CONTENT,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Nos Solutions — AGDAL IT",
  description:
    "BabScan, BabInfra, AGDAL Care et AGDAL Academy : des solutions complètes pour sécuriser et faire évoluer les PME marocaines.",
};

const iconMap = {
  shield: ShieldCheck,
  cloud: Cloud,
  headset: Headphones,
  graduation: GraduationCap,
};

const statIcons = {
  companies: <ShieldCheck className="w-8 h-8 stroke-[1.5]" />,
  market: <Building2 className="w-8 h-8 stroke-[1.5]" />,
  projects: <Users className="w-8 h-8 stroke-[1.5]" />,
  quality: <Trophy className="w-8 h-8 stroke-[1.5]" />,
};

export default function SolutionsPage() {
  const { hero, bottomCta } = SOLUTIONS_PAGE_CONTENT;
  const { statsStrip } = HOME_CONTENT;

  return (
    <SiteShell>
      {/* HERO (ref-03 0-400px) */}
      <section className="relative overflow-hidden pt-[90px] pb-6 bg-[#021328] min-h-[355px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/assets/operator-desk.jpg"
            alt="Opérateur cybersécurité et cloud AGDAL IT"
            fill
            priority
            className="object-cover object-right brightness-110 contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #021328 0%, #021328 34%, rgba(2,19,40,0.48) 50%, rgba(2,19,40,0) 74%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#000814] to-transparent" />
        </div>

        <ZelligeCorner position="top-left" className="opacity-55" />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12">
          <div className="max-w-[660px] space-y-4">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl md:text-[50px] font-bold text-white leading-[1.08] tracking-[-0.02em]">
              {hero.titleBefore}
              <span className="gold-text">{hero.titleHighlight}</span>
            </h1>
            <p className="text-[15px] md:text-[16.5px] text-[#D7E0F1]/90 max-w-xl leading-relaxed">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <GoldButton href="#catalogue">{hero.primaryCta}</GoldButton>
              <PlayVideoButton
                label={hero.videoCta}
                title="Présentation de nos 4 solutions"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 TALL SOLUTION CARDS (ref-03 422-746px) */}
      <section id="catalogue" className="py-5 bg-[#000814]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {SOLUTIONS_DATA.map((solution, idx) => {
            const Icon = iconMap[solution.iconKey];
            return (
              <MotionReveal key={solution.slug} delay={idx * 0.06}>
                <article className="glass-card glass-card-interactive group relative overflow-hidden p-5 flex flex-col justify-between min-h-[305px] h-full">
                  {/* Seamless right-aligned visual */}
                  <div className="absolute inset-0 pointer-events-none">
                    <Image
                      src={solution.image}
                      alt={solution.name}
                      fill
                      className="object-cover object-right brightness-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, #061326 0%, rgba(6,19,38,0.84) 44%, rgba(6,19,38,0.10) 100%), linear-gradient(180deg, rgba(6,19,38,0.08) 0%, rgba(5,14,32,0.84) 94%)",
                      }}
                    />
                  </div>

                  <div className="relative z-10 space-y-3">
                    <IconTile size="md" className="rounded-[12px]">
                      <Icon className="w-6 h-6" />
                    </IconTile>

                    <div className="pt-2">
                      <h2 className="text-[22px] font-bold text-white">
                        {solution.name.includes("AGDAL ") ? (
                          <>
                            AGDAL{" "}
                            <span className="gold-text">
                              {solution.name.replace("AGDAL ", "")}
                            </span>
                          </>
                        ) : (
                          solution.name
                        )}
                      </h2>
                      <p className="text-[13px] font-medium text-[#D7E0F1]">
                        {solution.subtitle}
                      </p>
                    </div>

                    <p className="text-[13px] text-[#B9C5E3] leading-relaxed max-w-[260px]">
                      {solution.longDesc}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {solution.bullets.map((bullet) => (
                        <ChecklistItem key={bullet}>{bullet}</ChecklistItem>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-5 mt-3 border-t border-white/10 flex items-center justify-between">
                    <EnSavoirPlusLink href={`/solutions/${solution.slug}`} />
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* BOTTOM SCRIPT + STATS + CTA BAND (ref-03 770-890px) */}
      <section className="relative py-5 bg-[#030D1E] border-t border-[#D6A849]/35 overflow-hidden">
        <ZelligeCorner position="bottom-right" className="opacity-55" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          <div className="relative flex items-center gap-4 min-w-[240px]">
            <SkylineDivider className="absolute -bottom-6 -left-6 w-56 opacity-60 pointer-events-none" />
            <div className="relative z-10 border-l-2 border-[#F2B544]/60 pl-4">
              <TaglineReveal
                text={`${statsStrip.scriptQuote} —`}
                highlightWords={["protéger", "demain"]}
                className="text-2xl md:text-[26px] text-[#FFD879] -rotate-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1 sm:divide-x sm:divide-[#F2B544]/20">
            {statsStrip.items.map((stat) => (
              <div key={stat.id} className="sm:pl-5 first:sm:pl-0">
                <StatItem
                  icon={
                    stat.id === "market" ? (
                      <TrendingUp className="w-8 h-8 stroke-[1.5]" />
                    ) : (
                      statIcons[stat.id as keyof typeof statIcons]
                    )
                  }
                  value={stat.value}
                  label={stat.label}
                  tooltip={stat.tooltip}
                />
              </div>
            ))}
          </div>

          <OutlineGoldButton href="/contact">{bottomCta}</OutlineGoldButton>
        </div>
      </section>
    </SiteShell>
  );
}
