import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CircleDashed,
  Clock3,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { HOME_V3 } from "@/content/home-v3";
import { TEAM } from "@/content/team";
import { TRUST_ITEMS, TRUST_NON_CLAIMS } from "@/content/v2";
import { ARTICLES_DATA } from "@/content/site";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

/* ---------- Confiance : Trust Center ---------- */

const TRUST_STATUS: Record<
  string,
  { icon: typeof BadgeCheck; tone: string; dot: string }
> = {
  "En place": {
    icon: BadgeCheck,
    tone: "border-[#25B26B]/35 bg-[#25B26B]/10 text-[#7FE3B0]",
    dot: "bg-[#25B26B]",
  },
  "En cours": {
    icon: Clock3,
    tone: "border-[#F2B544]/40 bg-[#F2B544]/10 text-[#FFD879]",
    dot: "bg-[#F2B544]",
  },
  Planifié: {
    icon: CircleDashed,
    tone: "border-white/15 bg-white/[0.04] text-[#B9C5E3]",
    dot: "bg-[#8892B0]",
  },
};

export function TrustSection() {
  const { trust } = HOME_V3;
  return (
    <section
      aria-label="Confiance"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#030D21]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_440px_at_12%_10%,rgba(47,128,255,0.1),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          <div>
            <p className="mono-label text-[#F2B544]">{trust.eyebrow}</p>
            <SplitText
              as="h2"
              text={trust.title}
              highlightWords={[...trust.highlightWords]}
              className="mt-4 display-section text-white"
            />
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#B9C5E3]">
              {trust.description}
            </p>

            <div className="mt-7">
              <OutlineGoldButton href={trust.ctaHref}>
                {trust.cta}
              </OutlineGoldButton>
            </div>

            <div className="mt-9 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-[#F2B544]"
                  aria-hidden="true"
                />
                <p className="mono-label text-[9.5px] text-[#B9C5E3]/70">
                  Ce que nous ne prétendons pas
                </p>
              </div>
              <ul className="mt-3 space-y-2.5">
                {TRUST_NON_CLAIMS.map((claim) => (
                  <li
                    key={claim}
                    className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#B9C5E3]/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#F2B544]/70"
                    />
                    {claim}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <MotionReveal delay={0.05}>
            <div className="glass-card overflow-hidden">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-6">
                <p className="text-[13px] font-semibold text-white">
                  État des engagements publics
                </p>
                <span className="mono-label text-[9px] text-[#B9C5E3]/45">
                  {TRUST_ITEMS.length} engagements
                </span>
              </div>
              <ul>
                {TRUST_ITEMS.map((item) => {
                  const meta = TRUST_STATUS[item.status] ?? TRUST_STATUS["En cours"];
                  const StatusIcon = meta.icon;
                  return (
                    <li
                      key={item.label}
                      className="flex items-start gap-3 border-b border-white/[0.06] px-5 py-4 last:border-0 md:px-6"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                          meta.tone
                        )}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] font-medium leading-snug text-white">
                          {item.label}
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-[#B9C5E3]/70">
                          {item.detail}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium",
                          meta.tone
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn("h-1.5 w-1.5 rounded-full", meta.dot)}
                        />
                        {item.status}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Programme pilote ---------- */

export function PilotSection() {
  const { pilot } = HOME_V3;
  return (
    <section
      aria-label="Programme pilote"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#020B1D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(680px_400px_at_85%_20%,rgba(242,181,68,0.1),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-20">
        <MotionReveal>
          <div className="glass-card-gold relative overflow-hidden p-7 md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,216,121,0.18),transparent_65%)]"
            />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 mono-label text-[10px] text-[#F2B544]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {pilot.eyebrow}
                </p>
                <SplitText
                  as="h2"
                  text={pilot.title}
                  highlightWords={["sans", "engagement", "durée."]}
                  className="mt-4 max-w-3xl text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white"
                />
                <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-[#B9C5E3]">
                  {pilot.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <GoldButton href={pilot.ctaHref}>{pilot.cta}</GoldButton>
                <Link
                  href="/methode"
                  className="group inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-[#B9C5E3] transition-colors hover:text-white"
                >
                  Lire la méthode
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

/* ---------- Équipe ---------- */

export function TeamSection() {
  const { team } = HOME_V3;
  return (
    <section
      aria-label="L'équipe"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#030D21]"
    >
      <div className="relative mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 mono-label text-[#F2B544]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {team.eyebrow}
            </p>
            <SplitText
              as="h2"
              text={team.title}
              highlightWords={[...team.highlightWords]}
              className="mt-4 display-section text-white"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#B9C5E3]">
              {team.description}
            </p>
          </div>
          <OutlineGoldButton href={team.ctaHref}>{team.cta}</OutlineGoldButton>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, index) => (
            <MotionReveal key={member.id} delay={index * 0.04}>
              <li className="group card-bento flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#061326]">
                  <Image
                    src={member.photo}
                    alt={`Portrait de ${member.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top opacity-90 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04102A] via-[#04102A]/20 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#020B1D]/70 px-2.5 py-1 font-mono text-[9.5px] tracking-widest text-[#FFD879] backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[12px] font-medium text-[#F2B544]">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#B9C5E3]/85">
                    {member.responsibility}
                  </p>
                </div>
              </li>
            </MotionReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Ressources ---------- */

export function ResourcesSection() {
  const { resources } = HOME_V3;
  const articles = ARTICLES_DATA.slice(0, 3);
  return (
    <section
      aria-label="Études et conseils"
      className="section-paper relative overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{resources.eyebrow}</p>
            <SplitText
              as="h2"
              text={resources.title}
              highlightWords={[...resources.highlightWords]}
              className="mt-4 display-section text-[#0A1230]"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#3D4A68]">
              {resources.description}
            </p>
          </div>
          <Link
            href={resources.ctaHref}
            className="group inline-flex shrink-0 items-center gap-2 text-[13.5px] font-semibold text-[#8A5A00] transition-colors hover:text-[#0A1230]"
          >
            {resources.cta}
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {articles.map((article, index) => (
            <MotionReveal key={article.slug} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#0A1230]/10 bg-white/70 shadow-[0_16px_40px_rgba(10,18,48,0.07)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(10,18,48,0.12)]">
                <Link
                  href={`/etudes-conseils/${article.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1230]/5"
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5A00]">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="text-[#0A1230]/25">
                      ·
                    </span>
                    <span className="font-medium tracking-[0.06em] text-[#7A8198]">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#0A1230]">
                    <Link
                      href={`/etudes-conseils/${article.slug}`}
                      className="transition-colors hover:text-[#8A5A00]"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#4A5673]">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 border-t border-[#0A1230]/10 pt-3.5">
                    <Link
                      href={`/etudes-conseils/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#8A5A00] transition-colors hover:text-[#0A1230]"
                    >
                      Lire le guide
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA final « Aube » ---------- */

export function FinalCtaSection() {
  const { finalCta } = HOME_V3;
  return (
    <section
      aria-label="Prochain pas"
      className="relative overflow-hidden border-t border-[#F2B544]/20 bg-[#020B1D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #020B1D 0%, #07142F 46%, #3F2A16 82%, #7A4B16 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[34rem] w-[150%] -translate-x-1/2 rounded-[100%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(255,217,138,0.62) 0%, rgba(255,154,60,0.34) 34%, rgba(242,181,68,0.08) 58%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="relative mx-auto max-w-[1100px] px-6 pb-28 pt-20 text-center md:px-10 md:pb-36 md:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/35 bg-[#020B1D]/50 px-3.5 py-1.5 mono-label text-[10px] text-[#FFD879] backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#FFD879] shadow-[0_0_10px_#FFD879]"
          />
          {finalCta.kicker}
        </p>
        <SplitText
          as="h2"
          text={finalCta.title}
          highlightWords={[...finalCta.highlightWords]}
          className="mx-auto mt-6 max-w-3xl text-[clamp(2.2rem,5.4vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white"
        />
        <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#E7DCC7] md:text-[16.5px]">
          {finalCta.description}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <GoldButton href={finalCta.primary.href}>
            {finalCta.primary.label}
          </GoldButton>
          <OutlineGoldButton href={finalCta.secondary.href}>
            {finalCta.secondary.label}
          </OutlineGoldButton>
        </div>
      </div>
    </section>
  );
}
