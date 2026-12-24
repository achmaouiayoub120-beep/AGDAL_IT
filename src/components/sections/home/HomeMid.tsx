import {
  Calculator,
  Check,
  Factory,
  GraduationCap,
  HeartPulse,
  Scale,
  ShoppingBag,
  X,
} from "lucide-react";
import { HOME_V3 } from "@/content/home-v3";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { SplitText } from "@/components/motion/SplitText";
import { OutlineGoldButton } from "@/components/ui/Primitives";

const SECTOR_ICONS = {
  calculator: Calculator,
  heart: HeartPulse,
  factory: Factory,
  shopping: ShoppingBag,
  scale: Scale,
  graduation: GraduationCap,
} as const;

/* ---------- Secteurs ---------- */

export function SectorsSection() {
  const { sectors } = HOME_V3;
  return (
    <section
      aria-label="Secteurs d'activité"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#020B1D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_10%_0%,rgba(47,128,255,0.1),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-2xl">
          <p className="mono-label text-[#F2B544]">{sectors.eyebrow}</p>
          <SplitText
            as="h2"
            text={sectors.title}
            highlightWords={[...sectors.highlightWords]}
            className="mt-4 display-section text-white"
          />
          <p className="mt-4 text-[15px] leading-relaxed text-[#B9C5E3]">
            {sectors.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.items.map((sector, index) => {
            const Icon = SECTOR_ICONS[sector.icon];
            return (
              <MotionReveal key={sector.label} delay={index * 0.05}>
                <article className="group flex h-full flex-col rounded-[20px] border border-white/[0.09] bg-white/[0.025] p-5 transition-colors duration-300 hover:border-[#F2B544]/35 hover:bg-white/[0.04] md:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2B544]/35 bg-[#F2B544]/[0.08] text-[#FFD879]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-semibold leading-snug text-white">
                    {sector.label}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#B9C5E3]">
                    {sector.text}
                  </p>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Comparateur Avant / Après ---------- */

export function CompareSection() {
  const { compare } = HOME_V3;
  return (
    <section aria-label="Ce qui change" className="section-paper relative overflow-hidden">
      <div className="relative mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <p className="section-eyebrow">{compare.eyebrow}</p>
            <SplitText
              as="h2"
              text={compare.title}
              highlightWords={["Scan,"]}
              className="mt-4 display-section text-[#0A1230]"
            />
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#3D4A68]">
              {compare.description}
            </p>
          </div>

          <MotionReveal delay={0.05}>
            <div className="overflow-hidden rounded-[24px] border border-[#0A1230]/10 bg-white/70 shadow-[0_18px_50px_rgba(10,18,48,0.08)]">
              <div className="hidden grid-cols-[150px_1fr_1fr] gap-4 border-b border-[#0A1230]/10 bg-[#0A1230]/[0.03] px-6 py-3 md:grid">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5A00]">
                  Point
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A8198]">
                  Avant le Scan
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5A00]">
                  Après le Scan
                </span>
              </div>
              {compare.rows.map((row) => (
                <div
                  key={row.topic}
                  className="grid gap-2 border-b border-[#0A1230]/[0.07] px-5 py-4 last:border-0 md:grid-cols-[150px_1fr_1fr] md:gap-4 md:px-6 md:py-5"
                >
                  <p className="text-[13px] font-semibold text-[#0A1230]">{row.topic}</p>
                  <p className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[#7A8198]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0A1230]/[0.06]">
                      <X className="h-2.5 w-2.5 text-[#8A94AD]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A94AD] md:hidden">
                        Avant ·
                      </span>
                      {row.before}
                    </span>
                  </p>
                  <p className="flex items-start gap-2 text-[13.5px] font-medium leading-relaxed text-[#0A1230]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F2B544]/25">
                      <Check className="h-2.5 w-2.5 text-[#8A5A00]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A5A00] md:hidden">
                        Après ·
                      </span>
                      {row.after}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Méthode en 3 rendez-vous ---------- */

export function MethodSection() {
  const { method } = HOME_V3;
  return (
    <section
      aria-label="La méthode"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#020B1D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(820px_460px_at_90%_10%,rgba(242,181,68,0.09),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mono-label text-[#F2B544]">{method.eyebrow}</p>
            <SplitText
              as="h2"
              text={method.title}
              highlightWords={[...method.highlightWords]}
              className="mt-4 display-section text-white"
            />
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5E3]">
              {method.description}
            </p>
          </div>
          <OutlineGoldButton href={method.ctaHref}>{method.cta}</OutlineGoldButton>
        </div>

        <ol className="relative mt-12 grid gap-4 md:grid-cols-3">
          {method.steps.map((step, index) => (
            <MotionReveal key={step.number} delay={index * 0.07}>
              <li className="card-bento relative flex h-full flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F2B544]">
                    {step.number}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] font-medium text-[#D7E0F1]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.01em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                  {step.text}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-6 h-px w-full bg-gradient-to-r from-[#F2B544]/45 via-[#F2B544]/10 to-transparent"
                />
              </li>
            </MotionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
