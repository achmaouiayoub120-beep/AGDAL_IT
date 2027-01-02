"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, X } from "lucide-react";
import { PRESENTATION_SLIDES } from "@/content/v2";
import { cn } from "@/lib/utils";

export function PresentationClient() {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const slide = PRESENTATION_SLIDES[index];
  const last = PRESENTATION_SLIDES.length - 1;

  const next = useCallback(() => setIndex((i) => Math.min(last, i + 1)), [last]);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
        event.preventDefault();
        next();
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        prev();
      }
      if (event.key === "Home") setIndex(0);
      if (event.key === "End") setIndex(last);
      if (event.key === "Escape" && fullscreen) {
        document.exitFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, last, fullscreen]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setFullscreen(true);
      } else {
        await document.exitFullscreen();
        setFullscreen(false);
      }
    } catch {
      // Plein écran non disponible.
    }
  };

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#020817] text-white flex flex-col relative overflow-hidden grain-overlay">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1000px 600px at 10% -5%, rgba(242,181,68,0.14), transparent 60%), radial-gradient(900px 600px at 100% 100%, rgba(47,128,255,0.16), transparent 55%)",
        }}
      />

      <header className="relative z-10 flex items-center justify-between gap-4 px-5 md:px-10 py-4 border-b border-white/10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-[#FFD879] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Quitter le mode jury
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
            aria-label={fullscreen ? "Quitter le plein écran" : "Passer en plein écran"}
          >
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <Link
            href="/dossier"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#F2B544]/55 bg-[#F2B544]/10 px-4 py-2 text-xs font-medium text-[#FFD879] hover:bg-[#F2B544]/20 transition-colors"
          >
            Ouvrir le dossier
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col justify-center max-w-[1200px] mx-auto w-full px-6 md:px-12 py-10">
        <div key={slide.id} className="animate-[slideIn_520ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <p className="mono-label text-[#F2B544]">{slide.kicker}</p>
          <h1 className="mt-5 font-bold display-hero !text-[clamp(2.6rem,6.6vw,6.5rem)] max-w-5xl">
            {slide.title.split(" ").map((word, i) => (
              <span key={`${word}-${i}`}>
                <span className={cn(slide.accent && word.replace(/[.,]/g, "").toLowerCase() === slide.accent.replace(/[.,]/g, "").toLowerCase() && "dawn-text")}>
                  {word}
                </span>
                {i < slide.title.split(" ").length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-2xl text-base md:text-xl leading-relaxed text-[#B9C5E3]">{slide.body}</p>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white disabled:opacity-30 hover:bg-white/12 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
          >
            <ArrowLeft className="w-4 h-4" /> Précédent
          </button>
          <p className="mono-label text-[#B9C5E3]" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(PRESENTATION_SLIDES.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={next}
            disabled={index === last}
            className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 text-sm disabled:opacity-30 cursor-pointer"
          >
            Suivant <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      <footer className="relative z-10 px-5 md:px-10 pb-5">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex gap-1.5" role="tablist" aria-label="Slides de la présentation">
            {PRESENTATION_SLIDES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1} : ${item.title}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]",
                  i === index ? "bg-[#F2B544]" : i < index ? "bg-[#F2B544]/45" : "bg-white/12"
                )}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-[11px] text-[#B9C5E3]/70">
              Flèches ← → pour naviguer · Échap pour quitter le plein écran
            </p>
            <Link href="/contact?solution=BabScan" className="text-xs text-[#FFD879] hover:underline inline-flex items-center gap-1">
              M&apos;inscrire pour le lancement <X className="w-3 h-3 rotate-45" />
            </Link>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
