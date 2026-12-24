import {
  ArrowRight,
  Check,
  FileText,
  GraduationCap,
  ListChecks,
  Lock,
  ScanSearch,
  Server,
  ShieldCheck,
} from "lucide-react";
import { HOME_V3 } from "@/content/home-v3";
import { SourceLink } from "@/components/ui/SourceLink";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";
import {
  ChecklistItem,
  EnSavoirPlusLink,
  IconTile,
  OutlineGoldButton,
} from "@/components/ui/Primitives";

const OFFER_ICONS = {
  babscan: ScanSearch,
  babinfra: Server,
  "agdal-care": ShieldCheck,
  "agdal-academy": GraduationCap,
} as const;

/* ---------- Repères sourcés ---------- */

export function StatsStrip() {
  const { stats } = HOME_V3;
  return (
    <section
      aria-label="Repères sourcés"
      className="relative border-b border-white/[0.06] bg-[#030D21]"
    >
      <div className="mx-auto grid max-w-[1280px] gap-6 px-6 py-8 sm:grid-cols-2 md:px-10 md:py-10 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <MotionReveal key={stat.label} delay={index * 0.05}>
            <div className="flex items-start gap-3">
              <span className="mono-label mt-1.5 text-[9px] text-[#F2B544]/45">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="flex flex-wrap items-baseline gap-1 text-[26px] font-bold leading-none tracking-[-0.02em] text-white md:text-[28px]">
                  {stat.value}
                  {stat.sourceId ? <SourceLink id={stat.sourceId} /> : null}
                </p>
                <p className="mt-2 text-[13px] font-medium leading-snug text-[#D7E0F1]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#B9C5E3]/55">
                  {stat.note}
                </p>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Manifeste (papier ivoire) ---------- */

export function ManifestoSection() {
  const { manifesto } = HOME_V3;
  return (
    <section aria-label="Le constat" className="section-paper relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full border border-[#0A1230]/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-16 h-64 w-64 rounded-full border border-dashed border-[#0A1230]/[0.08]"
      />
      <div className="relative mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          <div>
            <p className="section-eyebrow">{manifesto.eyebrow}</p>
            <SplitText
              as="h2"
              text={manifesto.title}
              highlightWords={[...manifesto.highlightWords]}
              className="mt-4 display-section text-[#0A1230]"
            />
            <div className="mt-6 max-w-xl space-y-4 text-[15.5px] leading-[1.8] text-[#3D4A68]">
              {manifesto.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <OutlineGoldButton
                href="/methode"
                className="!bg-[#0A1230] !text-white hover:!bg-[#13234A]"
              >
                Découvrir notre méthode
              </OutlineGoldButton>
            </div>
          </div>

          <ol className="flex flex-col gap-4">
            {manifesto.principles.map((principle, index) => (
              <MotionReveal key={principle.number} delay={index * 0.06}>
                <li className="card-paper flex h-full gap-4 p-5 md:p-6">
                  <span className="mt-0.5 font-mono text-[11px] font-semibold tracking-widest text-[#9A6A12]">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#0A1230]">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4A5673]">
                      {principle.text}
                    </p>
                  </div>
                </li>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Offres Bentô ---------- */

const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
] as const;

export function OffersBento() {
  const { offers } = HOME_V3;
  return (
    <section
      id="offres"
      aria-label="Les offres"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#020B1D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(820px_480px_at_85%_0%,rgba(47,128,255,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mono-label text-[#F2B544]">{offers.eyebrow}</p>
            <SplitText
              as="h2"
              text={offers.title}
              highlightWords={[...offers.highlightWords]}
              className="mt-4 display-section text-white"
            />
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
              {offers.description}
            </p>
          </div>
          <OutlineGoldButton href="/tarifs">Voir tous les tarifs</OutlineGoldButton>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {offers.items.map((offer, index) => {
            const Icon = OFFER_ICONS[offer.slug];
            const featured = offer.featured;
            return (
              <MotionReveal
                key={offer.slug}
                delay={index * 0.05}
                className={BENTO_SPANS[index]}
              >
                <article
                  className={[
                    "card-bento relative flex h-full flex-col p-6 md:p-7",
                    featured
                      ? "border-[#F2B544]/45 shadow-[0_24px_70px_rgba(0,6,20,0.55),0_0_44px_rgba(242,181,68,0.1)]"
                      : "",
                  ].join(" ")}
                >
                  {featured && (
                    <span className="absolute right-5 top-5 rounded-full border border-[#F2B544]/40 bg-[#F2B544]/[0.1] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#FFD879]">
                      Pour démarrer
                    </span>
                  )}
                  <div className="flex items-center gap-3">
                    <IconTile size="md">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </IconTile>
                    <div>
                      <p className="mono-label text-[9.5px] text-[#B9C5E3]/45">{offer.code}</p>
                      <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F2B544]">
                        {offer.tag}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-5 text-[24px] font-bold tracking-[-0.02em] text-white md:text-[27px]">
                    {offer.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#FFD879]">{offer.price}</p>
                  <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-[#B9C5E3]">
                    {offer.description}
                  </p>

                  <ul className="mt-5 flex flex-1 flex-col gap-2">
                    {offer.points.map((point) => (
                      <ChecklistItem key={point}>{point}</ChecklistItem>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <EnSavoirPlusLink href={offer.href} label={offer.cta} />
                    <ArrowRight
                      className="h-4 w-4 text-[#F2B544]/35"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Aperçu du livrable ---------- */

const REPORT_ITEMS = [
  { icon: FileText, ...HOME_V3.report.items[0] },
  { icon: ListChecks, ...HOME_V3.report.items[1] },
  { icon: Lock, ...HOME_V3.report.items[2] },
] as const;

export function ReportPreview() {
  const { report } = HOME_V3;
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - report.score / 100);

  return (
    <section
      aria-label="Le livrable"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#030D21]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(760px_440px_at_15%_20%,rgba(242,181,68,0.09),transparent_62%)]"
      />
      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16">
        <div>
          <p className="mono-label text-[#F2B544]">{report.eyebrow}</p>
          <SplitText
            as="h2"
            text={report.title}
            highlightWords={[...report.highlightWords]}
            className="mt-4 display-section text-white"
          />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
            {report.description}
          </p>

          <ul className="mt-8 space-y-5">
            {REPORT_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={item.title} delay={index * 0.06}>
                  <li className="flex gap-4">
                    <IconTile size="md">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </IconTile>
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 max-w-md text-[13.5px] leading-relaxed text-[#B9C5E3]">
                        {item.text}
                      </p>
                    </div>
                  </li>
                </MotionReveal>
              );
            })}
          </ul>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11.5px] text-[#B9C5E3]/75">
            <Lock className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
            {report.footnote}
          </p>
        </div>

        {/* Aperçu du rapport */}
        <MotionReveal delay={0.1}>
          <div className="glass-card-gold relative p-5 md:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="mono-label text-[9.5px] text-[#F2B544]">BabScan · Rapport</p>
                <p className="mt-1 text-[15px] font-semibold text-white">
                  Synthèse de résilience
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-[#B9C5E3]/70">
                {report.scoreNote}
              </span>
            </div>

            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <div className="relative h-[132px] w-[132px] shrink-0">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="9" />
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="url(#report-gold)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                  <defs>
                    <linearGradient id="report-gold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFD879" />
                      <stop offset="60%" stopColor="#F2B544" />
                      <stop offset="100%" stopColor="#D9932A" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[34px] font-bold leading-none tracking-tight text-white">
                    {report.score}
                  </span>
                  <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#B9C5E3]/60">
                    /100
                  </span>
                </div>
              </div>

              <div className="w-full">
                <p className="mono-label text-[9.5px] text-[#F2B544]">{report.scoreLabel}</p>
                <div className="mt-3 space-y-2.5">
                  {[
                    { label: "Sauvegardes", value: 60 },
                    { label: "Accès", value: 40 },
                    { label: "Réseau", value: 80 },
                    { label: "Réponse", value: 40 },
                  ].map((axis) => (
                    <div key={axis.label}>
                      <div className="flex items-center justify-between text-[11px] text-[#B9C5E3]">
                        <span>{axis.label}</span>
                        <span className="font-mono text-[10px] text-white/80">{axis.value}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FFD879] to-[#FF9A3C]"
                          style={{ width: `${axis.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mono-label text-[9.5px] text-[#F2B544]">Top 3 priorités</p>
              <ol className="mt-3 space-y-2.5">
                {report.priorities.map((priority, index) => (
                  <li
                    key={priority}
                    className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#D7E0F1]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F2B544]/15 font-mono text-[9px] text-[#FFD879]">
                      {index + 1}
                    </span>
                    {priority}
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-4 flex items-start gap-2 text-[10.5px] leading-relaxed text-[#B9C5E3]/55">
              <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#F2B544]" aria-hidden="true" />
              {report.footnote}
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
