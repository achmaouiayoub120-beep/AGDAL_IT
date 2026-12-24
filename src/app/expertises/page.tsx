import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Cloud,
  Handshake,
  Info,
  MapPin,
  Network,
  Rocket,
  Settings,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";
import { EXPERTISES_CONTENT } from "@/content/site";

const PILLAR_ICONS = {
  shield: ShieldCheck,
  cloud: Cloud,
  network: Network,
  settings: Settings,
} as const;

const TECH_DOMAINS = [
  { domain: "Cloud", items: ["Microsoft Azure", "AWS"] },
  { domain: "Virtualisation & conteneurs", items: ["VMware", "Docker", "Linux"] },
  { domain: "Réseau & sécurité périmétrique", items: ["Fortinet", "Cisco", "Palo Alto"] },
] as const;

const WHY_STATS = [
  { icon: Rocket, value: "6", label: "associés" },
  { icon: Handshake, value: "5", label: "offres" },
  { icon: MapPin, value: "Maroc", label: "Proximité locale" },
  { icon: Star, value: "1", label: "contrat unique" },
];

export const metadata: Metadata = {
  title: "Expertises",
  description:
    "Cybersécurité, cloud, réseaux et support pour TPE/PME marocaines : les expertises AGDAL IT, projet en pré-création basé à El Jadida (siège envisagé).",
  alternates: { canonical: "/expertises" },
};

export default function ExpertisesPage() {
  const { pillars, technologies, whyUs } = EXPERTISES_CONTENT;


  return (
    <SiteShell>
      <PageHero
        eyebrow="Expertises & technologies"
        title="Une expertise complète pour un numérique sécurisé."
        highlightWords={["sécurisé."]}
        description="AGDAL IT, projet en pré-création, prépare des infrastructures lisibles et évolutives pour les PME marocaines, en étudiant les technologies adaptées à chaque socle."
        meta="Technologies étudiées ou envisagées, citées à titre indicatif — sans partenariat officiel, sans certification éditeur et sans logo vendeur."
      >
        <GoldButton href="/contact">Échanger sur votre socle</GoldButton>
        <OutlineGoldButton href="#piliers">Explorer les quatre piliers</OutlineGoldButton>
      </PageHero>

      {/* PILIERS */}
      <section id="piliers" className="relative scroll-mt-24 bg-[#020817] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_5%_10%,rgba(47,128,255,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="mono-label text-[#F2B544]">Nos domaines d&apos;intervention</p>
            <SplitText
              as="h2"
              text="Quatre piliers, une continuité."
              highlightWords={["continuité."]}
              className="mt-3 display-section font-bold text-white"
            />
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.iconKey];
              return (
                <div key={pillar.id} id={pillar.id} className="h-full scroll-mt-28">
                  <MotionReveal delay={index * 0.05} className="h-full">
                  <article className="group card-bento relative flex h-full flex-col overflow-hidden p-6 md:p-8">
                    <div className="absolute right-6 top-6 font-mono text-[10.5px] tracking-[0.2em] text-[#B9C5E3]/40">
                      0{index + 1} / 04
                    </div>
                    <div className="photo-frame relative h-44 overflow-hidden rounded-2xl border border-white/10">
                      <Image
                        src={pillar.image}
                        alt={`Illustration — ${pillar.title} : ${pillar.tagline}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 photo-veil" />
                      <span className="icon-tile absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-2xl">
                        <Icon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-6">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] font-medium text-[#FFD879]">{pillar.tagline}</p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                        {pillar.detail}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
                        {pillar.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="inline-flex items-center gap-2 text-[12.5px] text-[#D7E0F1]"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" aria-hidden="true" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                  </MotionReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="relative border-y border-white/[0.06] bg-[#030B1E] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">Écosystème technologique</p>
              <SplitText
                as="h2"
                text={technologies.label}
                highlightWords={["envisagées"]}
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#B9C5E3]">
                Nous étudions ces technologies pour leur robustesse et leur pertinence, pas pour
                remplir un catalogue. Aucun partenariat ni certification éditeur n&apos;est
                revendiqué à ce stade.
              </p>
            </div>
            <Link
              href="/etudes-conseils"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFD879] transition-colors hover:text-white"
            >
              Lire nos guides pratiques
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {TECH_DOMAINS.map((group) => (
              <article
                key={group.domain}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <p className="mono-label text-[#F2B544]">{group.domain}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((name) => (
                    <li key={name} className="flex items-center gap-2.5 text-[15px] font-medium text-white">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#F2B544]" />
                      {name}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#B9C5E3]/70">
                  Étudiée ou envisagée
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD879]" aria-hidden="true" />
            <p className="text-[11.5px] leading-relaxed text-[#B9C5E3]/75">
{technologies.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* POURQUOI AGDAL IT */}
      <section className="relative bg-[#020817] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="card-bento relative overflow-hidden p-7 md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(242,181,68,0.10),transparent_48%),radial-gradient(circle_at_0%_100%,rgba(47,128,255,0.12),transparent_50%)]"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="mono-label text-[#F2B544]">{whyUs.eyebrow}</p>
                <SplitText
                  as="h2"
                  text="Une approche globale, un partenaire de confiance."
                  highlightWords={["confiance."]}
                  className="mt-3 display-section font-bold text-white"
                />
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
                  {whyUs.description}
                </p>
                <div className="mt-7">
                  <GoldButton href="/contact">{whyUs.cta}</GoldButton>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {WHY_STATS.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <StatIcon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                      <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#B9C5E3]">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
