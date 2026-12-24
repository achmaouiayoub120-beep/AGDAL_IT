"use client";

import { useEffect } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  if (document.documentElement.dataset.reduceMotion === "true") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const PREFERENCES_EVENT = "agdal:preferences";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | null = null;

    async function setup() {
      if (prefersReducedMotion()) return;
      // Mobile / tactile : ni Lenis ni GSAP (mémoire + fluidité native iOS).
      if (
        window.matchMedia("(max-width: 768px)").matches ||
        window.matchMedia("(pointer: coarse)").matches
      )
        return;
      try {
        const [lenisModule, gsapModule, scrollTriggerModule] = await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;

        const Lenis = lenisModule.default;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

        gsap.registerPlugin(ScrollTrigger);

        const instance = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.9,
          touchMultiplier: 1.4,
        });

        const onScroll = () => ScrollTrigger.update();
        instance.on("scroll", onScroll);

        const tick = (time: number) => instance.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        cleanup = () => {
          gsap.ticker.remove(tick);
          instance.destroy();
          ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
      } catch {
        // Le défilement fluide est une amélioration progressive uniquement.
      }
    }

    function teardown() {
      if (cleanup) {
        cleanup();
        cleanup = null;
      }
    }

    function refresh() {
      teardown();
      void setup();
    }

    // GSAP/Lenis (~110 Ko) ne servent qu'au scroll desktop : on les
    // charge à la première interaction, ou après 8 s au plus tard,
    // pour ne pas concurrencer le rendu initial ni le LCP.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      void setup();
    };
    const timeoutId = setTimeout(start, 8000);
    const events: (keyof WindowEventMap)[] = ["wheel", "pointerdown", "keydown", "touchstart"];
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    window.addEventListener(PREFERENCES_EVENT, refresh);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", refresh);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      events.forEach((e) => window.removeEventListener(e, start));
      window.removeEventListener(PREFERENCES_EVENT, refresh);
      media.removeEventListener("change", refresh);
      teardown();
    };
  }, []);

  return <>{children}</>;
}
