import React from "react";
import { SplitText } from "@/components/motion/SplitText";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  highlightWords = [],
  description,
  children,
  meta,
  aside,
  className,
}: {
  eyebrow: string;
  title: string;
  highlightWords?: string[];
  description?: string;
  children?: React.ReactNode;
  meta?: string;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden grain-overlay border-b border-white/[0.06] bg-[#020817] pt-32 pb-16 md:pt-40 md:pb-24",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="hero-bg pointer-events-none absolute inset-0"
      />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-[#F2B544]/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-dashed border-[#F2B544]/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 left-1/2 h-[28rem] w-[120vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/15 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.14),transparent_58%)]"
      />

      <div className="relative z-[2] mx-auto max-w-[1240px] px-6 md:px-10">
        <div className={aside ? "grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14" : undefined}>
          <div>
            <div className="flex items-center justify-between gap-6">
              <div className="inline-flex items-center gap-3 mono-label text-[#F2B544]">
                <span className="h-px w-8 bg-[#F2B544]/70" aria-hidden="true" />
                {eyebrow}
              </div>
              {!aside && (
                <span className="mono-label hidden text-[10px] text-[#B9C5E3] sm:inline">
                  AGDAL IT · Axe Tanger–Casablanca–El Jadida
                </span>
              )}
            </div>

            <SplitText
              as="h1"
              text={title}
              highlightWords={highlightWords}
              className="mt-5 max-w-5xl font-bold text-white display-section"
            />

            {description && (
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3] md:text-[17px]">
                {description}
              </p>
            )}

            {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}

            {meta && (
              <p className="mt-8 max-w-2xl border-l-2 border-[#F2B544]/60 pl-3.5 text-[13px] font-medium leading-relaxed text-[#D7E0F1]">
                {meta}
              </p>
            )}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
