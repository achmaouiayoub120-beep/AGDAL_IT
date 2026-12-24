import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Eye,
  FileCheck2,
  Handshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";
import { SourceLink } from "@/components/ui/SourceLink";
import { ABOUT_CONTENT } from "@/content/site";
import { MARKET_FACTS } from "@/content/v2";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "AGDAL IT, société en cours de constitution à Sidi Bennour, province d'El Jadida : six associés fondateurs au service des PME marocaines.",
  alternates: { canonical: "/a-propos" },
};

const PRINCIPLES = [
  {
    icon: FileCheck2,
    title: "Périmètre écrit",
    text: "Chaque intervention commence par un cadrage et une autorisation écrite. Ce qui n'est pas dans le périmètre n'est pas fait.",
  },
  {
    icon: ShieldCheck,
    title: "Preuves documentées",
    text: "Rapport lisible, recette signée, restauration testée : nous préférons les livrables vérifiables aux grandes promesses.",
  },
  {
    icon: Handshake,
    title: "Honnêteté technique",
    text: "Si tout va bien, nous le disons. Si un sujet dépasse notre pratique, nous le signalons et orientons si besoin.",
  },
  {
    icon: BookOpen,
    title: "Transmission",
    text: "Un socle sécurisé ne sert à rien si l'équipe ne sait pas l'utiliser : nous formons et documentons à chaque étape.",
  },
];

export default function AboutPage() {
  const { story, bottomBand, teamSection } = ABOUT_CONTENT;
  const companiesFact = MARKET_FACTS.find((fact) => fact.sourceId === "S1");

  return (
    <SiteShell>
      <PageHero
        eyebrow="À propos"
        title="Six associés, une même exigence."
        highlightWords={["exigence."]}
        description="AGDAL IT est né d'un constat simple : les PME marocaines utilisent des outils numériques critiques sans toujours disposer d'une équipe dédiée pour relier diagnostic, matériel, sauvegardes et suivi. Nous construisons cette continuité, avec méthode et transparence."
        meta="Six associés fondateurs · Sidi Bennour, province d'El Jadida · Société en cours de constitution."
      >
        <GoldButton href="#equipe">Rencontrer l&apos;équipe</GoldButton>
        <OutlineGoldButton href="/trust-center">Voir le Trust Center</OutlineGoldButton>
      </PageHero>

      {/* HISTOIRE & MISSION */}
      <section className="relative bg-[#020817] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <MotionReveal className="relative">
              <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#04102A] p-7 shadow-[0_30px_80px_rgba(0,4,16,0.6)] md:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(242,181,68,0.16),transparent_50%),radial-gradient(circle_at_0%_100%,rgba(47,128,255,0.14),transparent_55%)]"
                />
                <div className="relative">
                  <p className="mono-label text-[#F2B544]">Notre engagement</p>
                  <p className="mt-4 text-3xl font-bold leading-tight tracking-[-0.03em] text-white md:text-4xl">
                    La confiance comme{" "}
                    <span className="font-serif-editorial font-normal dawn-text">infrastructure.</span>
                  </p>
                  <ul className="mt-8 space-y-4">
                    {[
                      {
                        icon: FileCheck2,
                        title: "Périmètre écrit",
                        text: "Chaque intervention commence par un cadrage et une autorisation.",
                      },
                      {
                        icon: ShieldCheck,
                        title: "Preuves documentées",
                        text: "Rapport lisible, recette signée, restauration testée.",
                      },
                      {
                        icon: Handshake,
                        title: "Honnêteté technique",
                        text: "Nous disons ce qui est en place, en cours ou hors de notre pratique.",
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#F2B544]/35 bg-[#F2B544]/10">
                            <Icon className="h-4 w-4 text-[#FFD879]" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-white">{item.title}</p>
                            <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#B9C5E3]">
                              {item.text}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="text-[12px] leading-relaxed text-[#B9C5E3]/80">
                      Société en cours de constitution · Sidi Bennour, province d&apos;El Jadida
                    </p>
                  </div>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(242,181,68,0.16),transparent_70%)]"
              />
            </MotionReveal>

            <div>
              <p className="mono-label text-[#F2B544]">Notre histoire</p>
              <SplitText
                as="h2"
                text="Une méthode née du terrain."
                highlightWords={["terrain."]}
                className="mt-3 display-section font-bold text-white"
              />
              <div className="mt-5 space-y-4">
                {story.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] leading-relaxed text-[#B9C5E3]">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Target, title: bottomBand.mission.title, text: bottomBand.mission.text },
                  { icon: Eye, title: bottomBand.vision.title, text: bottomBand.vision.text },
                  { icon: Sparkles, title: bottomBand.values.title, text: bottomBand.values.text },
                ].map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-2 text-[#FFD879]">
                        <ItemIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <h3 className="text-[13px] font-semibold text-white">{item.title}</h3>
                      </div>
                      <p className="mt-2 text-[12px] leading-relaxed text-[#B9C5E3]">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REPÈRES */}
      <section aria-label="Repères" className="relative border-y border-white/[0.06] bg-[#030B1E] py-12 md:py-14">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.08] lg:grid-cols-4">
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="inline-flex items-center gap-2 mono-label text-[9.5px] text-[#F2B544]/80">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" /> Marché
              </span>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums md:text-[30px]">
                {companiesFact?.value ?? "380 230"}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">
                entreprises actives au Maroc (2024) <SourceLink id="S1" />
              </p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="inline-flex items-center gap-2 mono-label text-[9.5px] text-[#F2B544]/80">
                <Users className="h-3.5 w-3.5" aria-hidden="true" /> Équipe
              </span>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums md:text-[30px]">
                6
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">associés fondateurs</p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="inline-flex items-center gap-2 mono-label text-[9.5px] text-[#F2B544]/80">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Offres
              </span>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums md:text-[30px]">
                4
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">
                BabScan · BabInfra · Care · Academy
              </p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="inline-flex items-center gap-2 mono-label text-[9.5px] text-[#F2B544]/80">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Ancrage
              </span>
              <p className="mt-2 text-lg font-semibold leading-tight tracking-[-0.02em] text-white md:text-xl">
                Sidi Bennour — El Jadida
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">
                Zone de proximité, puis Maroc à distance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ÉQUIPE */}
      <section id="equipe" className="relative scroll-mt-24 bg-[#020817] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_90%_0%,rgba(47,128,255,0.09),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">L&apos;équipe fondatrice</p>
              <SplitText
                as="h2"
                text="Des profils complémentaires, une méthode commune."
                highlightWords={["commune."]}
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 text-[15px] leading-relaxed text-[#B9C5E3]">
                {teamSection.description}
              </p>
            </div>
          </div>

          <div className="mt-11 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {teamSection.members.map((member, index) => (
              <MotionReveal key={member.id} delay={index * 0.04} className="h-full">
                <article className="group flex h-full flex-col rounded-[24px] border border-white/10 bg-[#061326]/55 p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[17px] border border-white/10">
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
                  <p className="mt-1 text-[10.5px] font-medium leading-snug text-[#FFD879]">
                    {member.role}
                  </p>
                  <p className="mt-2 line-clamp-3 text-[10.5px] leading-relaxed text-[#B9C5E3]/75">
                    {member.bio}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-[#B9C5E3]/65">
            Six associés fondateurs basés à Sidi Bennour, province d&apos;El Jadida, avec des
            responsabilités complémentaires.
          </p>
        </div>
      </section>

      {/* PRINCIPES */}
      <section className="relative border-y border-white/[0.06] bg-[#030B1E] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="mono-label text-[#F2B544]">Notre engagement</p>
            <SplitText
              as="h2"
              text="Ce que vous pouvez attendre de nous."
              highlightWords={["nous."]}
              className="mt-3 display-section font-bold text-white"
            />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((principle, index) => {
              const PrincipleIcon = principle.icon;
              return (
                <MotionReveal key={principle.title} delay={index * 0.05} className="h-full">
                  <article className="card-bento h-full p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="icon-tile flex h-10 w-10 items-center justify-center rounded-xl">
                        <PrincipleIcon className="h-4 w-4 text-[#FFD879]" aria-hidden="true" />
                      </span>
                      <span className="mono-label text-[10px] text-[#B9C5E3]/45">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[16px] font-semibold text-white">{principle.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#B9C5E3]">
                      {principle.text}
                    </p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
            <p className="text-[13px] leading-relaxed text-[#B9C5E3]">
              Envie de vérifier ce que nous avons déjà en place ?{" "}
              <Link href="/trust-center" className="font-medium text-[#FFD879] hover:text-white">
                Consulter le Trust Center
              </Link>
              .
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              Échanger avec l&apos;équipe <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
