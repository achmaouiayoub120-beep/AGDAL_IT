"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Cloud,
  Handshake,
  MapPin,
  Network,
  Rocket,
  Settings,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  ChecklistItem,
  Eyebrow,
  GoldButton,
  IconTile,
  PlayVideoButton,
  ZelligeCorner,
} from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { TechBrandLogo } from "@/components/ui/TechBrandLogos";
import { EXPERTISES_CONTENT, FEATURE_FLAGS } from "@/content/site";

const pillarIcons = {
  shield: ShieldCheck,
  cloud: Cloud,
  network: Network,
  settings: Settings,
};

export default function ExpertisesPage() {
  const { hero, pillars, technologies, whyUs } = EXPERTISES_CONTENT;
  const [activePillarId, setActivePillarId] = useState<string | null>(null);
  const activePillar = pillars.find((p) => p.id === activePillarId) ?? null;

  return (
    <SiteShell>
      {/* HERO (ref-04 0-385px) */}
      <section className="relative overflow-hidden pt-[88px] pb-5 bg-[#021328] min-h-[330px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/assets/engineer-holo.jpg"
            alt="Ingénieur cybersécurité AGDAL IT"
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
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#000814] to-transparent" />
        </div>

        <ZelligeCorner position="top-left" className="opacity-55" />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12">
          <div className="max-w-[650px] space-y-4">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl md:text-[50px] font-bold text-white leading-[1.08] tracking-[-0.02em]">
              {hero.titleBefore}
              <span className="gold-text">{hero.titleHighlight}</span>
            </h1>
            <p className="text-[15px] md:text-[16px] text-[#D7E0F1]/90 max-w-xl leading-relaxed">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <GoldButton href="#piliers">{hero.primaryCta}</GoldButton>
              <PlayVideoButton
                label={hero.videoCta}
                title="Notre savoir-faire technique"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 PILLARS (ref-04 387-649px) */}
      <section id="piliers" className="py-4 bg-[#000814]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.iconKey];
            return (
              <MotionReveal key={pillar.id} delay={idx * 0.06}>
                <article
                  id={pillar.id}
                  className="glass-card glass-card-interactive group relative overflow-hidden p-4 flex flex-col justify-between min-h-[240px] h-full"
                >
                  <div className="absolute inset-0 pointer-events-none">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      className="object-cover object-right opacity-85 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 78% 22%, rgba(8,21,40,0.14) 0%, rgba(7,19,38,0.84) 52%, rgba(5,14,32,0.96) 86%)",
                      }}
                    />
                  </div>

                  <div className="relative z-10 space-y-2.5">
                    <IconTile size="md" className="rounded-[12px]">
                      <Icon className="w-6 h-6" />
                    </IconTile>

                    <div className="pt-2">
                      <h2 className="text-[19px] font-bold text-white">
                        {pillar.title}
                      </h2>
                      <p className="text-[12.5px] font-medium text-[#D7E0F1]">
                        {pillar.tagline}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-2">
                      {pillar.bullets.map((b) => (
                        <ChecklistItem key={b}>{b}</ChecklistItem>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActivePillarId(pillar.id)}
                      className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#F2B544] hover:text-[#FFD879] cursor-pointer"
                    >
                      <span>En savoir plus</span>
                      <span className="w-5 h-5 rounded-full border border-[#F2B544]/70 flex items-center justify-center transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* Expandable Pillar Detail Modal */}
      {activePillar && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setActivePillarId(null)}
        >
          <div
            className="glass-card-gold max-w-lg w-full p-6 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => setActivePillarId(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <Eyebrow>{activePillar.tagline}</Eyebrow>
            <h3 className="text-2xl font-bold text-white">{activePillar.title}</h3>
            <p className="text-sm text-[#B9C5E3] leading-relaxed">
              {activePillar.detail}
            </p>
            <ul className="space-y-2">
              {activePillar.bullets.map((b) => (
                <ChecklistItem key={b}>{b}</ChecklistItem>
              ))}
            </ul>
            <div className="pt-2">
              <GoldButton href="/contact" onClick={() => setActivePillarId(null)}>
                Échanger sur ce domaine
              </GoldButton>
            </div>
          </div>
        </div>
      )}

      {/* TECHNOLOGIES REFERENCE BAND (ref-04 662-738px) */}
      {FEATURE_FLAGS.SHOW_PARTNER_LOGOS && (
        <section
          aria-label="Technologies de référence"
          className="py-2.5 bg-[#030D1F] border-y border-[#D6A849]/30"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-wrap items-center justify-between gap-4">
            <div className="text-[13px] font-semibold text-[#F2B544] leading-tight pr-4 border-r border-white/15">
              Nos technologies
              <br />
              de référence
            </div>

            <div
              className="flex flex-wrap items-center justify-center gap-6 md:gap-8 flex-1"
              title={technologies.disclaimer}
            >
              {technologies.items.map((tech) => (
                <TechBrandLogo key={tech} name={tech} />
              ))}
            </div>

            <div
              title={technologies.disclaimer}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#F2B544]/40 bg-[#081528]/80 text-xs text-white/90"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F2B544]" />
              <span>{technologies.badge}</span>
            </div>
          </div>
          <p className="max-w-[1440px] mx-auto px-6 md:px-12 mt-1.5 text-[10.5px] text-[#B9C5E3]/65 text-center md:text-right">
            {technologies.disclaimer}
          </p>
        </section>
      )}

      {/* WHY CHOOSE AGDAL IT (ref-04 738-941px) */}
      <section className="relative overflow-hidden bg-[#000814] py-4 md:py-0">
        <ZelligeCorner position="bottom-right" className="opacity-55" />
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          <div className="lg:col-span-4 relative h-[175px] md:h-[188px] overflow-hidden lg:rounded-r-[160px] border-r-2 border-y border-[#F2B544]/55">
            <Image
              src="/assets/building-night.jpg"
              alt="Siège AGDAL IT"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000814]/40 to-[#000814]/25" />
          </div>

          <div className="lg:col-span-4 px-6 lg:px-2 py-4 space-y-2.5">
            <Eyebrow withRule={false}>{whyUs.eyebrow}</Eyebrow>
            <h2 className="text-2xl md:text-[28px] font-bold text-white leading-[1.15]">
              {whyUs.titleBefore}
              <span className="gold-text">{whyUs.titleHighlight}</span>
            </h2>
            <p className="text-[13px] text-[#B9C5E3] leading-relaxed">
              {whyUs.description}
            </p>
          </div>

          <div className="lg:col-span-4 px-6 lg:pr-12 pb-8 lg:pb-0 flex flex-col items-start lg:items-end gap-5 relative z-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full sm:divide-x sm:divide-[#F2B544]/25">
              <div className="text-center space-y-1 sm:px-2">
                <Rocket className="w-6 h-6 text-[#F2B544] mx-auto" />
                <div className="tabular-nums text-base font-bold text-white">{whyUs.stats[0].value}</div>
                <div className="text-[11px] text-[#B9C5E3]">{whyUs.stats[0].label}</div>
              </div>
              <div className="text-center space-y-1 sm:px-2">
                <Handshake className="w-6 h-6 text-[#F2B544] mx-auto" />
                <div className="tabular-nums text-base font-bold text-white">{whyUs.stats[1].value}</div>
                <div className="text-[11px] text-[#B9C5E3]">{whyUs.stats[1].label}</div>
              </div>
              <div className="text-center space-y-1 sm:px-2">
                <MapPin className="w-6 h-6 text-[#F2B544] mx-auto" />
                <div className="tabular-nums text-base font-bold text-white">{whyUs.stats[2].value}</div>
                <div className="text-[11px] text-[#B9C5E3]">{whyUs.stats[2].label}</div>
              </div>
              <div className="text-center space-y-1 sm:px-2">
                <Star className="w-6 h-6 text-[#F2B544] mx-auto" />
                <div className="tabular-nums text-base font-bold text-white">{whyUs.stats[3].value}</div>
                <div className="text-[11px] text-[#B9C5E3]">{whyUs.stats[3].label}</div>
              </div>
            </div>
            <GoldButton href="/contact">{whyUs.cta}</GoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
