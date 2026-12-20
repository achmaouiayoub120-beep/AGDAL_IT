"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Accessibility, Check, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PREFERENCES_EVENT } from "@/components/motion/MotionProvider";

type Preferences = {
  reduceMotion: boolean;
  contrast: boolean;
  largeText: boolean;
  readableFont: boolean;
};

const STORAGE_KEY = "agdal-a11y-prefs";

const DEFAULTS: Preferences = {
  reduceMotion: false,
  contrast: false,
  largeText: false,
  readableFont: false,
};

function applyPreferences(prefs: Preferences) {
  const root = document.documentElement;
  root.dataset.reduceMotion = prefs.reduceMotion ? "true" : "false";
  root.dataset.contrast = prefs.contrast ? "high" : "normal";
  root.dataset.fontScale = prefs.largeText ? "large" : "normal";
  root.dataset.readableFont = prefs.readableFont ? "true" : "false";
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

function readInitialPreferences(): Preferences {
  if (typeof window === "undefined") return DEFAULTS;
  let stored: Partial<Preferences> = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    stored = {};
  }
  const systemReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { ...DEFAULTS, reduceMotion: systemReduce, ...stored };
}

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Preferences>(readInitialPreferences);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    applyPreferences(prefs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Stockage indisponible : la préférence reste valable pour la session.
    }
  }, [prefs]);

  const update = useCallback((patch: Partial<Preferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setPrefs({
      ...DEFAULTS,
      reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items: Array<{ key: keyof Preferences; label: string; hint: string }> = [
    { key: "reduceMotion", label: "Réduire les animations", hint: "Supprime le défilement fluide et les mouvements" },
    { key: "contrast", label: "Contraste renforcé", hint: "Textes et bordures plus lisibles" },
    { key: "largeText", label: "Texte agrandi", hint: "Augmente la taille de tous les textes" },
    { key: "readableFont", label: "Police lisible", hint: "Remplace la police par une police à empattements simples" },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-[70] print:hidden">
      {open && (
        <div
          ref={panelRef}
          id="a11y-panel"
          role="dialog"
          aria-label="Préférences d'accessibilité"
          tabIndex={-1}
          className="glass-card mb-3 w-[min(320px,calc(100vw-2rem))] p-4 focus:outline-none"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <p className="text-sm font-semibold text-white">Affichage</p>
              <p className="text-xs text-[#B9C5E3] mt-0.5">Préférences enregistrées sur cet appareil.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer les préférences d'affichage"
              className="w-8 h-8 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ul className="space-y-1.5">
            {items.map((item) => {
              const active = prefs[item.key];
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ [item.key]: !active } as Partial<Preferences>)}
                    className={cn(
                      "w-full flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]",
                      active
                        ? "border-[#F2B544]/70 bg-[#F2B544]/12"
                        : "border-white/12 bg-white/[0.03] hover:border-[#F2B544]/40"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0",
                        active ? "bg-[#F2B544] border-[#F2B544] text-[#021328]" : "border-white/35"
                      )}
                    >
                      {active && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span>
                      <span className="block text-[13px] font-medium text-white">{item.label}</span>
                      <span className="block text-[11.5px] text-[#B9C5E3] mt-0.5">{item.hint}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={reset}
            className="mt-3 inline-flex items-center gap-2 text-xs text-[#B9C5E3] hover:text-[#FFD879] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded px-1 py-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Réinitialiser
          </button>
        </div>
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label={open ? "Fermer les préférences d'affichage" : "Ouvrir les préférences d'affichage"}
        onClick={() => setOpen((v) => !v)}
        className="w-11 h-11 rounded-full border border-[#F2B544]/60 bg-[#061326]/95 text-[#FFD879] shadow-[0_8px_26px_rgba(0,0,0,0.5)] flex items-center justify-center hover:bg-[#0B1F3C] hover:border-[#FFD879] active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021328] cursor-pointer"
      >
        <Accessibility className="w-[18px] h-[18px]" />
      </button>
    </div>
  );
}
