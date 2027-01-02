import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  FileCheck2,
  GraduationCap,
  Handshake,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { SplitText } from "@/components/motion/SplitText";
import { LoopVideo } from "@/components/sections/Experience";
import { SourceLink } from "@/components/ui/SourceLink";
import { ABOUT_CONTENT } from "@/content/site";
import { MARKET_FACTS } from "@/content/v2";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "AGDAL IT : six étudiants de la filière Cybersécurité et Technologies Cloud (EST Sidi Bennour) encadrés par Pr Mehdi GHARRAFI, au service des PME marocaines.",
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
    icon: GraduationCap,
    title: "Transmission",
    text: "Un socle sécurisé ne sert à rien si l'équipe ne sait pas l'utiliser : nous formons et documentons à chaque étape.",
  },
];


/* Boutons LinkedIn / GitHub par associé — icônes de marque officielles,
   pastille navy/or assortie, cible 44px. Sans URL réelle connue, le
   bouton reste décoratif (aucun faux lien) : brancher l'URL dans
   site.ts (linkedin:/github:) suffit à l'activer. */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" focusable="false">
      <path fill="#0A66C2" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/>
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" focusable="false">
      <path className="social-github-mark" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.27.41 1.1.76 2.23 0 1.61-.01 2.91-.01 3.3 0 .32.22.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  );
}
function SocialButtons({ name, linkedin, github }: { name: string; linkedin?: string; github?: string }) {
  const items = [
    { label: "LinkedIn", url: linkedin, Icon: LinkedInIcon },
    { label: "GitHub", url: github, Icon: GitHubIcon },
  ];
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      {items.map(({ label, url, Icon }) =>
        url ? (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Profil ${label} de ${name}`}
            className="social-btn"
          >
            <Icon />
          </a>
        ) : (
          <span
            key={label}
            role="img"
            aria-label={`Profil ${label} de ${name} — lien à venir`}
            title={`${label} — lien à venir`}
            className="social-btn social-btn-pending"
          >
            <Icon />
          </span>
        ),
      )}
    </span>
  );
}

export default function AboutPage() {
  const { story, bottomBand, teamSection } = ABOUT_CONTENT;
  const companiesFact = MARKET_FACTS.find((fact) => fact.sourceId === "S1");

  return (
    <SiteShell>
      {/* En-tête plein cadre : vidéo À propos d'Ayoub en background
         (poster d'abord, chargement différé via LoopVideo), les 6 associés et leurs rôles visibles dès
         le premier écran. */}
      <section
        aria-label="À propos d'AGDAL IT"
        className="hero-cinema about-hero relative overflow-hidden bg-[#020817] pt-28 md:pt-32"
      >
        <div aria-hidden="true" className="hero-media">
          <Image
            src="/assets/real/a-propos-ayoub-poster.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
          />
          <LoopVideo src="/assets/real/a-propos-ayoub.mp4" poster="/assets/real/a-propos-ayoub-poster.jpg" />
          <div className="hero-veil" />
        </div>
        <div className="hero-content relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-16 pt-6 md:px-10 md:pb-20">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-3 mono-label text-[#F2B544]">
                <span className="h-px w-8 bg-[#F2B544]/70" aria-hidden="true" />
                À propos
              </p>
              <SplitText
                as="h1"
                text="Six associés, une même exigence."
                className="hero-title mt-5 font-bold tracking-[-0.04em] text-white"
              />
              <p className="hero-fade mt-5 max-w-[560px] text-base leading-relaxed text-[#D7E0F1] md:text-lg">
                AGDAL IT est né d&apos;un constat simple : les PME marocaines utilisent des outils
                numériques critiques sans toujours disposer d&apos;une équipe dédiée pour relier
                diagnostic, matériel, sauvegardes et suivi. Nous construisons cette continuité,
                avec méthode et transparence.
              </p>
              <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
                <GoldButton href="#equipe">Rencontrer l&apos;équipe</GoldButton>
                <OutlineGoldButton href="/dossier">Lire le dossier</OutlineGoldButton>
              </div>
              <p className="mt-8 max-w-2xl border-l-2 border-[#F2B544]/60 pl-3.5 text-[13px] font-medium leading-relaxed text-[#D7E0F1]">
                Projet porté par six étudiants de la filière Cybersécurité et Technologies Cloud
                (CSTC) de l&apos;EST Sidi Bennour, encadrés par Pr Mehdi GHARRAFI.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#B9C5E3]">
                Visuel d&apos;illustration — projet en pré-création, aucun client réel représenté.
              </p>
            </div>
            <aside aria-label="Les six associés et leurs rôles" className="card-bento contact-direct-card relative p-6 md:p-7">
              <p className="mono-label text-[10px] text-[#F2B544]">L&apos;équipe fondatrice</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Six associés, six pôles</h2>
              <ul className="mt-5 divide-y divide-white/10">
                {teamSection.members.map((member) => (
                  <li key={member.id} className="flex items-center gap-3 py-2.5">
                    <span className="team-initials shrink-0" aria-hidden="true">
                      {member.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14.5px] font-semibold leading-snug text-white">{member.name}</span>
                      <span className="block text-[12.5px] font-medium leading-snug text-[#F2B544]">{member.role}</span>
                    </span>
                    <SocialButtons name={member.name} linkedin={member.linkedin} github={member.github} />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-[#B9C5E3]">
                Un seul gérant : Ayoub Achmaoui. Comptabilité confiée à un cabinet externe, à choisir. Projet en pré-création, validation académique, encadré par Pr Mehdi GHARRAFI.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* HISTOIRE & MISSION */}
      <section className="relative bg-[#020817] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            
              <div className="relative overflow-hidden rounded-[30px] border border-white/10 shadow-[0_30px_80px_rgba(0,4,16,0.6)]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/assets/real/confiance-partenariat.webp"
                    alt="Illustration : poignée de main entre un dirigeant et un consultant devant une baie vitrée sur une ville côtière marocaine"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/25 to-transparent" />
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#04102A]/80 px-4 py-3 backdrop-blur-md">
                  <span className="mono-label text-[10px] text-[#FFD879]">La confiance, en premier</span>
                  <span className="text-[11px] text-[#B9C5E3]">Visuel d&apos;illustration · pré-création</span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(242,181,68,0.16),transparent_70%)]"
              />
            

            <div>
              <SplitText
                as="h2"
                text="De la salle de cours au terrain."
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
                5
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">
                BabScan · BabInfra · Lab · Care · Academy
              </p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="inline-flex items-center gap-2 mono-label text-[9.5px] text-[#F2B544]/80">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" /> Ancrage
              </span>
              <p className="mt-2 text-lg font-semibold leading-tight tracking-[-0.02em] text-white md:text-xl">
                Tanger–Casablanca–El Jadida
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#B9C5E3]">
                Siège envisagé à El Jadida · agence Casablanca étudiée après 2030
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
                <SplitText
                as="h2"
                text="Des profils complémentaires, une méthode commune."
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 text-[15px] leading-relaxed text-[#B9C5E3]">
                {teamSection.description}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-[#B9C5E3]">
              <span className="mono-label block text-[9.5px] text-[#FFD879]">Encadrement</span>
              <span className="mt-1 block font-medium text-white">Pr Mehdi GHARRAFI</span>
              <span>EST Sidi Bennour · Filière CSTC</span>
            </div>
          </div>

          <div className="editorial-list mt-11">
            {teamSection.members.map((member, index) => (
              <article key={member.id} className="editorial-row">
                <span className="editorial-num">0{index + 1}</span>
                <div className="flex items-center gap-4">
                  <span className="team-initials" aria-hidden="true">
                    {member.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <h3>{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#F2B544]">{member.role}</p>
                  </div>
                </div>
                <p>{member.bio}</p>
                <SocialButtons name={member.name} linkedin={member.linkedin} github={member.github} />
              </article>
            ))}
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-[#B9C5E3]/60">
            Rôles écrits ici tels quels, un seul gérant. Initiales typographiques : aucun visage inventé ; des portraits professionnels viendront après la création envisagée en 2028.
          </p>
        </div>
      </section>

      {/* PRINCIPES */}
      <section className="relative border-y border-white/[0.06] bg-[#030B1E] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="max-w-2xl">
            <SplitText
              as="h2"
              text="Ce que vous pouvez attendre de nous."
              className="mt-3 display-section font-bold text-white"
            />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((principle, index) => {
              const PrincipleIcon = principle.icon;
              return (
                
                  <article key={principle.title} className="card-bento h-full p-6">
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
              Échanger avec l&apos;équipe — entretien 2027 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
