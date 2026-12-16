import Image from "next/image";
import type { Metadata } from "next";
import { BookOpen, Handshake, Headphones, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Eyebrow,
  GoldButton,
  PlayVideoButton,
  ZelligeCorner,
} from "@/components/ui/Primitives";
import { ResourcesInteractive } from "@/components/sections/ResourcesInteractive";
import { TaglineReveal } from "@/components/sections/MotionReveal";
import { RESOURCES_CONTENT } from "@/content/site";

export const metadata: Metadata = {
  title: "Études & Conseils — AGDAL IT",
  description:
    "Analyses, bonnes pratiques cybersécurité, guides Cloud et Bulletin du Gardien pour les PME marocaines.",
};

const benefitIcons = {
  book: BookOpen,
  shield: ShieldCheck,
  handshake: Handshake,
  headset: Headphones,
};

export default function EtudesConseilsPage() {
  const { hero, benefits, quote } = RESOURCES_CONTENT;

  return (
    <SiteShell>
      {/* HERO (ref-05 0-372px) */}
      <section className="relative overflow-hidden pt-[88px] pb-5 bg-[#021328] min-h-[325px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/assets/laptop-books-mug.jpg"
            alt="Ressources, analyses et guides AGDAL IT"
            fill
            priority
            className="object-cover object-right brightness-110 contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #021328 0%, #021328 36%, rgba(2,19,40,0.48) 52%, rgba(2,19,40,0) 74%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#000814] to-transparent" />
        </div>

        <ZelligeCorner position="top-left" className="opacity-55" />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12">
          <div className="max-w-[660px] space-y-4">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl md:text-[48px] font-bold text-white leading-[1.08] tracking-[-0.02em]">
              {hero.titleBefore}
              <span className="gold-text">{hero.titleHighlight}</span>
            </h1>
            <p className="text-[15px] md:text-[16px] text-[#D7E0F1]/90 max-w-xl leading-relaxed">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <GoldButton href="#articles">{hero.primaryCta}</GoldButton>
              <PlayVideoButton
                label={hero.videoCta}
                title="Méthodologie & Veille AGDAL IT"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES + NEWSLETTER + ACADEMY */}
      <ResourcesInteractive />

      {/* BENEFITS STRIP (ref-05 757-826px) */}
      <section className="py-2.5 bg-[#030D1E]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="glass-card px-6 py-3 grid grid-cols-2 lg:grid-cols-4 gap-5 border-[#F2B544]/25">
            {benefits.map((b) => {
              const Icon = benefitIcons[b.icon as keyof typeof benefitIcons];
              return (
                <div key={b.label} className="flex items-center gap-3">
                  <Icon className="w-7 h-7 text-[#F2B544] shrink-0 stroke-[1.5]" />
                  <span className="text-[13px] md:text-[14px] font-medium text-white">
                    {b.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUOTE + PANORAMIC KASBAH FOOTER BAND (ref-05 845-941px) */}
      <section className="relative overflow-hidden py-4 bg-[#020B1C] border-t border-[#D6A849]/30">
        <div className="absolute inset-0">
          <Image
            src="/assets/bg-kasbah-dusk.jpg"
            alt=""
            fill
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020B1C] via-[#020B1C]/45 to-[#020B1C]/80" />
        </div>
        <ZelligeCorner position="bottom-right" className="opacity-50" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <TaglineReveal
            text={`${quote.before}${quote.highlight}${quote.after}`}
            highlightWords={["entreprise", "plus", "sûre"]}
            className="text-2xl md:text-[30px] text-white"
          />

          <GoldButton href="/contact">{quote.cta}</GoldButton>
        </div>
      </section>
    </SiteShell>
  );
}
