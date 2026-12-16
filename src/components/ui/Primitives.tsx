"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Info, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/content/site";

export function Eyebrow({
  children,
  withRule = true,
  verticalBar = false,
  className,
}: {
  children: React.ReactNode;
  withRule?: boolean;
  verticalBar?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {verticalBar && (
        <span className="w-[3px] h-5 rounded-full bg-gradient-to-b from-[#FFD879] to-[#D9932A]" />
      )}
      <span className="text-[13px] md:text-[14px] font-semibold tracking-[0.14em] uppercase text-[#F2B544]">
        {children}
      </span>
      {withRule && (
        <span className="h-[1.5px] w-16 md:w-24 bg-gradient-to-r from-[#F2B544] to-transparent" />
      )}
    </div>
  );
}

export function GoldButton({
  href,
  children,
  onClick,
  type = "button",
  disabled = false,
  className,
  icon = "arrow",
}: {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  icon?: "arrow" | "none" | React.ReactNode;
}) {
  const inner = (
    <>
      <span>{children}</span>
      {icon === "arrow" && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
      )}
      {icon !== "arrow" && icon !== "none" && icon}
    </>
  );

  const classes = cn(
    "btn-gold group inline-flex items-center justify-center gap-2.5 px-6 py-3 text-[14px] md:text-[15px] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}

export function OutlineGoldButton({
  href,
  children,
  onClick,
  className,
}: {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="w-4 h-4 text-[#F2B544] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
    </>
  );
  const classes = cn(
    "btn-gold-outline group inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-[14px] font-medium cursor-pointer",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

export function PlayVideoButton({
  label,
  title = "Présentation AGDAL IT",
  description = "Découvrez comment AGDAL IT accompagne les PME marocaines avec BabScan, BabInfra, AGDAL Care et AGDAL Academy.",
}: {
  label: string;
  title?: string;
  description?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group inline-flex items-center gap-3 text-[14px] md:text-[15px] font-medium text-white/90 hover:text-[#FFD879] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021328] rounded-full pr-2"
      >
        <span className="w-11 h-11 rounded-full border border-[#F2B544]/80 bg-[#081528]/85 flex items-center justify-center shadow-[0_0_24px_rgba(242,181,68,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-[#FFD879]">
          <Play className="w-4 h-4 fill-[#F2B544] text-[#F2B544] translate-x-[1px]" />
        </span>
        <span>{label}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#010612]/85 backdrop-blur-md p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass-card-gold max-w-3xl w-full p-6 md:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fermer la fenêtre vidéo"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <Eyebrow className="mb-3">PRÉSENTATION AGDAL IT</Eyebrow>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-[#B9C5E3] mb-5">{description}</p>

            <div className="relative aspect-video rounded-2xl overflow-hidden border border-[#F2B544]/35 bg-[#020B1E]">
              <Image
                src={SITE_CONFIG.videoUrl}
                alt="Aperçu présentation AGDAL IT"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B1E] via-[#020B1E]/35 to-transparent flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-[#F2B544]/20 border border-[#FFD879] flex items-center justify-center mb-4">
                  <Image
                    src="/assets/shield-official.png"
                    alt="AGDAL IT"
                    width={36}
                    height={44}
                    className="object-contain"
                  />
                </div>
                <p className="text-white font-semibold text-base md:text-lg max-w-lg">
                  « La confiance comme infrastructure. »
                </p>
                <p className="text-xs text-[#B9C5E3] mt-2 max-w-md">
                  Diagnostic non intrusif BabScan · Intégration BabInfra · Suivi continu AGDAL Care · Sensibilisation AGDAL Academy.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 justify-center">
                  <GoldButton href="/solutions" onClick={() => setOpen(false)}>
                    Explorer nos solutions
                  </GoldButton>
                  <OutlineGoldButton href="/contact" onClick={() => setOpen(false)}>
                    Demander un échange
                  </OutlineGoldButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function IconTile({
  children,
  size = "md",
  className,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-14 h-14",
  }[size];

  return (
    <div
      className={cn(
        "icon-tile inline-flex items-center justify-center text-[#F2B544] shrink-0",
        sizes,
        className
      )}
    >
      {children}
    </div>
  );
}

export function ChecklistItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <li className={cn("flex items-center gap-2.5 text-[13.5px] md:text-[14px] text-white/90", className)}>
      <span className="w-4 h-4 rounded-full bg-[#F2B544]/20 border border-[#F2B544] flex items-center justify-center shrink-0">
        <Check className="w-2.5 h-2.5 text-[#FFD879] stroke-[3]" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function EnSavoirPlusLink({
  href,
  label = "En savoir plus",
  circled = true,
  className,
}: {
  href: string;
  label?: string;
  circled?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-[13px] font-medium text-[#F2B544] hover:text-[#FFD879] transition-colors",
        className
      )}
    >
      <span>{label}</span>
      {circled ? (
        <span className="w-5 h-5 rounded-full border border-[#F2B544]/70 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1 group-hover:border-[#FFD879]">
          <ArrowRight className="w-3 h-3" />
        </span>
      ) : (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

export function ZelligeCorner({
  position = "top-left",
  className,
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const posClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 -scale-x-100",
    "bottom-left": "bottom-0 left-0 -scale-y-100",
    "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
  }[position];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute w-52 h-52 md:w-72 md:h-72 opacity-90 select-none z-10 drop-shadow-[0_0_14px_rgba(242,181,68,0.25)]",
        posClasses,
        className
      )}
    >
      <Image src="/assets/zellige-gold.svg" alt="" fill className="object-contain" />
    </div>
  );
}

export function SkylineDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none select-none opacity-85", className)}>
      <Image
        src="/assets/skyline-gold-line.svg"
        alt=""
        width={900}
        height={90}
        className="w-full h-auto object-contain"
      />
    </div>
  );
}

export function StatItem({
  icon,
  value,
  label,
  tooltip,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  tooltip?: string;
}) {
  return (
    <div className="flex items-center gap-3.5 group relative">
      <div className="text-[#F2B544] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
        {icon}
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="tabular-nums text-2xl md:text-[28px] font-bold text-white leading-none tracking-tight">
            {value}
          </span>
          {tooltip && (
            <span
              title={tooltip}
              aria-label={tooltip}
              className="text-[#B9C5E3]/60 hover:text-[#FFD879] cursor-help transition-colors duration-300"
            >
              <Info className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
        <div className="text-[12px] md:text-[13px] text-[#B9C5E3] mt-1">{label}</div>
      </div>
    </div>
  );
}
