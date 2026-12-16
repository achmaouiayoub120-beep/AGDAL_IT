import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Building2,
  Eye,
  Github,
  Handshake,
  Linkedin,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Eyebrow,
  GoldButton,
  OutlineGoldButton,
  PlayVideoButton,
  SkylineDivider,
  StatItem,
  ZelligeCorner,
} from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { ABOUT_CONTENT } from "@/content/site";

export const metadata: Metadata = {
  title: "À propos — AGDAL IT",
  description:
    "Découvrez l'histoire, la mission, la vision et les six membres fondateurs d'AGDAL IT au Maroc.",
};

export default function AboutPage() {
  const { hero, teamSection, story, bottomBand } = ABOUT_CONTENT;

  return (
    <SiteShell>
      {/* HERO (ref-02 0-440px) */}
      <section className="relative overflow-hidden pt-[90px] pb-6 bg-[#021328] min-h-[375px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/assets/building-night.jpg"
            alt="Siège moderne AGDAL IT de nuit"
            fill
            priority
            className="object-cover object-right brightness-110 contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #021328 0%, #021328 34%, rgba(2,19,40,0.48) 52%, rgba(2,19,40,0) 76%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#000814] to-transparent" />
        </div>

        {/* Gold framing curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1672 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-24 md:h-32 z-10"
        >
          <path
            d="M0 155 C600 165, 1180 140, 1672 12 L1672 180 L0 180 Z"
            fill="#000814"
          />
          <path
            d="M0 155 C600 165, 1180 140, 1672 12"
            fill="none"
            stroke="#F2B544"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </svg>

        <ZelligeCorner position="top-left" className="opacity-45" />
        <ZelligeCorner position="bottom-right" className="opacity-65" />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="border-l-[3px] border-[#F2B544] pl-5 space-y-1.5">
              <Eyebrow withRule={false}>{hero.eyebrow}</Eyebrow>
              <h1 className="text-5xl md:text-[74px] font-bold text-white leading-none tracking-[-0.03em]">
                {hero.titleBefore}
                <span className="gold-text">{hero.titleHighlight}</span>
              </h1>
            </div>
            <p className="text-xl md:text-[26px] font-semibold text-white leading-snug">
              {hero.subtitleBefore}
              <span className="gold-text">{hero.subtitleHighlight}</span>
            </p>
            <p className="text-[14.5px] md:text-[16px] text-[#D7E0F1]/90 max-w-xl leading-relaxed">
              {hero.descriptionParts[0]}
              <span className="text-[#FFD879] font-medium">
                {hero.descriptionParts[1]}
              </span>
              {hero.descriptionParts[2]}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <GoldButton href="#histoire">{hero.primaryCta}</GoldButton>
              <PlayVideoButton
                label={hero.videoCta}
                title="Notre histoire & notre approche"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION (ref-02 445-705px) */}
      <section id="equipe" className="relative py-6 bg-[#000814] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          {/* Left Intro + Skyline */}
          <div className="xl:col-span-3 space-y-3 relative">
            <Eyebrow>{teamSection.eyebrow}</Eyebrow>
            <h2 className="text-2xl md:text-[30px] font-bold text-white leading-[1.14]">
              {teamSection.titleBefore}
              <span className="gold-text">{teamSection.titleHighlight}</span>
            </h2>
            <p className="text-[13.5px] text-[#B9C5E3] leading-relaxed">
              {teamSection.description}
            </p>
            <div className="pt-1">
              <OutlineGoldButton href="/contact">
                {teamSection.cta}
              </OutlineGoldButton>
            </div>
            <SkylineDivider className="mt-4 opacity-70" />
          </div>

          {/* 6 Equal Portrait Cards */}
          <div className="xl:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {teamSection.members.map((member, idx) => (
              <MotionReveal key={member.id} delay={idx * 0.04}>
                <article
                  title={member.bio}
                  className="glass-card glass-card-interactive p-3 flex flex-col items-center text-center h-full justify-between"
                >
                  <div className="w-full">
                    <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-[#F2B544]/35 mb-3 bg-[#071426]">
                      <Image
                        src={member.photo}
                        alt={`Portrait de ${member.name}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-[14px] font-semibold text-white leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-[11.5px] text-[#B9C5E3] mt-1">
                      {member.role}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/10 w-full flex items-center justify-center gap-3 text-[#B9C5E3]">
                    {member.linkedin ? (
                      <Link
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`LinkedIn de ${member.name}`}
                        className="hover:text-[#FFD879] transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </Link>
                    ) : (
                      <span
                        title="Profil LinkedIn à associer"
                        aria-label="Profil LinkedIn non renseigné"
                        className="opacity-45 cursor-not-allowed"
                      >
                        <Linkedin className="w-4 h-4" />
                      </span>
                    )}
                    {member.github ? (
                      <Link
                        href={member.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub de ${member.name}`}
                        className="hover:text-[#FFD879] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </Link>
                    ) : (
                      <span
                        title="Profil GitHub à associer"
                        aria-label="Profil GitHub non renseigné"
                        className="opacity-45 cursor-not-allowed"
                      >
                        <Github className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION, VISION, VALEURS + STATS BAND (ref-02 748-905px) */}
      <section className="relative py-5 bg-[#030C1C] border-t border-[#D6A849]/25 overflow-hidden">
        <ZelligeCorner position="bottom-right" className="opacity-45" />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
          {/* Mission / Vision / Valeurs Card */}
          <div className="xl:col-span-8 glass-card relative overflow-hidden border-[#F2B544]/45 p-4 md:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-10 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(242,181,68,0.24)_0%,transparent_70%)]"
            />
            <div className="md:col-span-3 relative h-32 rounded-[12px] overflow-hidden border border-[#168BFF]/40">
              <Image
                src="/assets/hand-shield.jpg"
                alt="Protection et confiance numérique"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative z-10 md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5 sm:border-r sm:border-[#F2B544]/25 sm:pr-3">
                <div className="flex items-center gap-2 text-[#FFD879] font-semibold text-sm">
                  <Target className="w-4 h-4 shrink-0" />
                  <span>{bottomBand.mission.title}</span>
                </div>
                <p className="text-[12px] text-[#B9C5E3] leading-relaxed">
                  {bottomBand.mission.text}
                </p>
              </div>
              <div className="space-y-1.5 sm:border-r sm:border-[#F2B544]/25 sm:pr-3">
                <div className="flex items-center gap-2 text-[#FFD879] font-semibold text-sm">
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>{bottomBand.vision.title}</span>
                </div>
                <p className="text-[12px] text-[#B9C5E3] leading-relaxed">
                  {bottomBand.vision.text}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#FFD879] font-semibold text-sm">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{bottomBand.values.title}</span>
                </div>
                <p className="text-[12px] text-[#B9C5E3] leading-relaxed">
                  {bottomBand.values.text}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Right Stats */}
          <div className="xl:col-span-4 grid grid-cols-3 gap-4">
            <StatItem
              icon={<Building2 className="w-8 h-8 stroke-[1.5]" />}
              value={bottomBand.stats[0].value}
              label={bottomBand.stats[0].label}
              tooltip="Observatoire marocain de la TPME (2024)"
            />
            <StatItem
              icon={<Handshake className="w-8 h-8 stroke-[1.5]" />}
              value={bottomBand.stats[1].value}
              label={bottomBand.stats[1].label}
            />
            <StatItem
              icon={<Rocket className="w-8 h-8 stroke-[1.5]" />}
              value={bottomBand.stats[2].value}
              label={bottomBand.stats[2].label}
              tooltip="Donnée de maquette à valider selon le parcours cumulé de l'équipe (projet lancé en 2026–2027)."
            />
          </div>
        </div>
      </section>

      {/* STORY & COMMITMENT ANCHOR (#histoire) */}
      <section id="histoire" className="py-12 bg-[#000814] border-t border-white/10">
        <div className="max-w-[1140px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <Eyebrow>NOTRE ENGAGEMENT</Eyebrow>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {story.title}
            </h2>
            {story.paragraphs.map((p, i) => (
              <p key={i} className="text-[14.5px] text-[#B9C5E3] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="md:col-span-4 glass-card p-5 space-y-3 border-[#F2B544]/30">
            <div className="flex items-center gap-2.5 text-[#FFD879] font-semibold">
              <ShieldCheck className="w-5 h-5" />
              <span>Principes d&apos;intervention</span>
            </div>
            <ul className="space-y-2 text-xs text-[#D7E0F1]">
              <li>• Périmètre écrit et autorisation client préalable</li>
              <li>• Devis séparant prestations, matériel et suivi</li>
              <li>• Tests de restauration périodiques consignés</li>
              <li>• Lancement territorial à El Jadida (axe Casablanca–Rabat)</li>
            </ul>
            <OutlineGoldButton href="/contact" className="w-full justify-center mt-2">
              Échanger avec l&apos;équipe
            </OutlineGoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
