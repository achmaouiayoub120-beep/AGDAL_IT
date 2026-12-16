import Image from "next/image";
import type { Metadata } from "next";
import {
  Building2,
  Cloud,
  Globe,
  GraduationCap,
  Handshake,
  Headphones,
  Lightbulb,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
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
import { HeroShieldGraphic } from "@/components/ui/HeroShieldGraphic";
import { MotionReveal, TaglineReveal } from "@/components/sections/MotionReveal";
import { HOME_CONTENT, SOLUTIONS_DATA } from "@/content/site";

export const metadata: Metadata = {
  title: "AGDAL IT — La confiance comme infrastructure.",
  description:
    "AGDAL IT accompagne les PME marocaines avec des solutions innovantes en cybersécurité, cloud et infrastructure.",
};

const solutionIconMap = {
  shield: ShieldCheck,
  cloud: Cloud,
  headset: Headphones,
  graduation: GraduationCap,
};

const statIcons = {
  companies: <Building2 className="w-9 h-9 stroke-[1.5]" />,
  market: <TrendingUp className="w-9 h-9 stroke-[1.5]" />,
  projects: <Users className="w-9 h-9 stroke-[1.5]" />,
  quality: <Trophy className="w-9 h-9 stroke-[1.5]" />,
};

export default function HomePage() {
  const { hero, solutionsSection, statsStrip, aboutPreview } = HOME_CONTENT;

  return (
    <SiteShell>
      {/* HERO SECTION (ref-01 top 0-465px proportions) */}
      <section className="relative overflow-hidden pt-[88px] pb-6 md:pt-[94px] md:pb-8 min-h-[430px] flex items-center bg-[#021328]">
        {/* Background Kasbah Dusk */}
        <div className="absolute inset-0">
          <Image
            src="/assets/bg-kasbah-dusk.jpg"
            alt="Forteresse marocaine illuminée au crépuscule"
            fill
            priority
            className="object-cover object-right brightness-110 contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #021328 0%, #021328 34%, rgba(2,19,40,0.52) 52%, rgba(2,19,40,0) 76%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#000814] to-transparent" />
        </div>

        {/* Sweeping golden architectural curve on bottom right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1536 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-28 md:h-40 z-10"
        >
          <defs>
            <linearGradient id="heroCurveGold" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#D9932A" stopOpacity="0.12" />
              <stop offset="45%" stopColor="#F2B544" stopOpacity="0.6" />
              <stop offset="82%" stopColor="#FFE296" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#D9932A" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M0 150 C480 158, 980 162, 1536 10 L1536 180 L0 180 Z"
            fill="#000814"
          />
          <path
            d="M0 150 C480 158, 980 162, 1536 10"
            fill="none"
            stroke="url(#heroCurveGold)"
            strokeWidth="2.6"
          />
        </svg>

        <ZelligeCorner position="top-left" className="opacity-35" />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-5 max-w-[680px]">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#081934]/85 border border-[#F2B544]/35 text-[12.5px] font-medium text-[#E4ECF8] shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#F2B544] shadow-[0_0_8px_#F2B544]" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-white leading-[1.06] tracking-[-0.02em]">
              {hero.titleBefore}
              <br />
              {hero.titleLine2Before}
              <span className="gold-text">{hero.titleHighlight}</span>
            </h1>

            <p className="text-[15.5px] md:text-[17px] text-[#D7E0F1]/90 max-w-[540px] leading-relaxed">
              {hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <GoldButton href="/solutions">{hero.primaryCta}</GoldButton>
              <PlayVideoButton label={hero.videoCta} />
            </div>

            {/* Trust Reassurances */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] md:text-[13px] text-[#D7E0F1]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F2B544]" />
                {hero.reassurances[0].label}
              </span>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="inline-flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#F2B544]" />
                {hero.reassurances[1].label}
              </span>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="inline-flex items-center gap-2">
                <Handshake className="w-4 h-4 text-[#F2B544]" />
                {hero.reassurances[2].label}
              </span>
            </div>
          </div>

          {/* Right Hero Visual: Shield + Location Pill */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end justify-center">
            <div className="lg:mr-10">
              <HeroShieldGraphic />
            </div>

            <div className="mt-2 lg:mt-0 lg:absolute lg:bottom-0 lg:right-0 inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#071528]/90 border border-[#F2B544]/40 backdrop-blur-md shadow-xl">
              <MapPin className="w-5 h-5 text-[#F2B544] shrink-0" />
              <div className="leading-tight">
                <div className="text-[13px] font-semibold text-white">
                  {hero.locationBadge.city}
                </div>
                <div className="text-[11px] text-[#B9C5E3]">
                  {hero.locationBadge.status}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS PREVIEW (ref-01 middle 490-705px) */}
      <section className="relative py-5 md:py-6 bg-[#000814]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          {/* Left Intro */}
          <MotionReveal className="xl:col-span-4 space-y-4">
            <Eyebrow>{solutionsSection.eyebrow}</Eyebrow>
            <h2 className="text-3xl md:text-[34px] font-bold text-white leading-[1.12] tracking-[-0.02em]">
              {solutionsSection.titleBefore}
              <span className="gold-text">{solutionsSection.titleHighlight}</span>
            </h2>
            <p className="text-[14px] text-[#B9C5E3] leading-relaxed max-w-sm">
              {solutionsSection.subtitle}
            </p>
            <div className="pt-1">
              <OutlineGoldButton href="/solutions">
                {solutionsSection.cta}
              </OutlineGoldButton>
            </div>
          </MotionReveal>

          {/* 4 Solution Cards */}
          <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLUTIONS_DATA.map((item, index) => {
              const IconComp = solutionIconMap[item.iconKey];
              return (
                <MotionReveal key={item.slug} delay={index * 0.06}>
                  <article className="glass-card glass-card-interactive group relative overflow-hidden p-4 flex flex-col justify-between min-h-[224px] h-full">
                    {/* Seamless blended background image */}
                    <div className="absolute inset-0 pointer-events-none">
                      <Image
                        src={item.cardImage}
                        alt={item.name}
                        fill
                        className="object-cover object-right-top opacity-85 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 75% 18%, rgba(8,21,40,0.08) 0%, rgba(7,19,38,0.82) 52%, rgba(5,14,32,0.97) 84%)",
                        }}
                      />
                    </div>

                    <div className="relative z-10 space-y-3">
                      <IconTile size="sm" className="rounded-[10px]">
                        <IconComp className="w-5 h-5" />
                      </IconTile>

                      <div>
                        <h3 className="text-[17px] font-bold text-white leading-tight">
                          {item.name}
                        </h3>
                        <p className="text-[12px] font-medium text-[#D7E0F1]/90 mt-0.5 mb-2">
                          {item.subtitle}
                        </p>
                        <p className="text-[12.5px] text-[#B9C5E3] leading-snug">
                          {item.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 pt-3">
                      <EnSavoirPlusLink
                        href={`/solutions/${item.slug}`}
                        circled={false}
                      />
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS STRIP (ref-01 730-800px) */}
      <section className="relative py-4 bg-[#040E1F] border-y border-[#D6A849]/35 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-96 bg-[radial-gradient(ellipse_at_right,rgba(242,181,68,0.2)_0%,transparent_70%)]"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10 flex-1 w-full">
            {statsStrip.items.map((stat) => (
              <StatItem
                key={stat.id}
                icon={statIcons[stat.id as keyof typeof statIcons]}
                value={stat.value}
                label={stat.label}
                tooltip={stat.tooltip}
              />
            ))}
          </div>

          <div className="hidden lg:block w-px h-10 bg-[#D6A849]/25" />

          <div className="shrink-0 lg:text-right">
            <TaglineReveal
              text={statsStrip.scriptQuote}
              highlightWords={["protéger", "demain"]}
              className="text-2xl md:text-[27px] text-[#FFD879] -rotate-2"
            />
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW SECTION (ref-01 805-1024px) */}
      <section className="relative overflow-hidden bg-[#000814] py-4 md:py-0">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Lobby Image with Curved Gold Border */}
          <div className="lg:col-span-5 relative h-[200px] md:h-[212px] overflow-hidden lg:rounded-r-[180px] border-r-2 border-y border-[#F2B544]/60 shadow-[0_0_40px_rgba(242,181,68,0.14)]">
            <Image
              src="/assets/lobby.jpg"
              alt="Hall d'accueil moderne AGDAL IT"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000814]/45 via-transparent to-[#000814]/35" />
          </div>

          {/* Center Copy */}
          <div className="lg:col-span-4 px-6 lg:px-2 py-4 space-y-3">
            <Eyebrow withRule={false}>{aboutPreview.eyebrow}</Eyebrow>
            <h2 className="text-2xl md:text-[28px] font-bold text-white leading-[1.16] tracking-[-0.02em]">
              {aboutPreview.titleBefore}
              <span className="gold-text">{aboutPreview.titleHighlight}</span>
            </h2>
            <p className="text-[13px] md:text-[13.5px] text-[#B9C5E3] leading-relaxed">
              {aboutPreview.description}
            </p>
            <div className="pt-1">
              <OutlineGoldButton href="/a-propos">
                {aboutPreview.cta}
              </OutlineGoldButton>
            </div>
          </div>

          {/* Right 4 Pillars + Skyline */}
          <div className="lg:col-span-3 px-6 lg:pr-10 pb-8 lg:pb-0 relative">
            <ul className="space-y-3 relative z-10">
              <li className="flex items-center gap-3 text-[13.5px] text-white/95">
                <ShieldCheck className="w-5 h-5 text-[#F2B544] shrink-0" />
                <span>{aboutPreview.pillars[0]}</span>
              </li>
              <li className="flex items-center gap-3 text-[13.5px] text-white/95">
                <Lightbulb className="w-5 h-5 text-[#F2B544] shrink-0" />
                <span>{aboutPreview.pillars[1]}</span>
              </li>
              <li className="flex items-center gap-3 text-[13.5px] text-white/95">
                <Handshake className="w-5 h-5 text-[#F2B544] shrink-0" />
                <span>{aboutPreview.pillars[2]}</span>
              </li>
              <li className="flex items-center gap-3 text-[13.5px] text-white/95">
                <Globe className="w-5 h-5 text-[#F2B544] shrink-0" />
                <span>{aboutPreview.pillars[3]}</span>
              </li>
            </ul>
            <SkylineDivider className="mt-4 -mb-4 opacity-70" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
