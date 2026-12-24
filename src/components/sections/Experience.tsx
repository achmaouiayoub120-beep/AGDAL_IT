"use client";

/**
 * Vague 4 — expérience « la porte » (Awwwards), sans nouveau framework.
 * IntersectionObserver + transform/opacity uniquement.
 * Reduced-motion / tactile : tout reste statique, complet et lisible.
 * Le contenu est visible par défaut dans le HTML ; l'animation ne fait
 * qu'ajouter une classe quand l'élément entre dans le viewport.
 */

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

function prefersReducedMotion() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reduceMotion === "true"
  );
}

/** Révélation unique à l'entrée dans le viewport (seuil franchi). */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      setSeen(true);
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // @ts-expect-error — balise polymorphe bornée ci-dessus
    <Tag ref={ref} className={`threshold ${armed ? "threshold-armed" : ""} ${seen ? "threshold-seen" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

/** Compteur sobre : monte une fois, valeur finale exacte, source à côté. */
export function Counter({ value }: { value: string }) {
  const match = value.match(/^([\d\s]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/\s/g, ""), 10) : NaN;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target) || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = Math.round(target * eased);
          setDisplay(
            `${current.toLocaleString("fr-FR").replace(/ | /g, " ")}${suffix}`,
          );
          if (p < 1) raf = requestAnimationFrame(tick);
          else setDisplay(value);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, suffix, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

/** Bouton magnétique léger — pointeur fin uniquement, amplitude 6 px. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `translate(${x * 12}px, ${y * 8}px)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}

/** Profondeur 2.5D du seuil — desktop pointeur fin, jamais tactile. */
export function HeroGate({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    let raf = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--gate-x", `${x * 14}px`);
        el.style.setProperty("--gate-y", `${y * 10}px`);
        el.style.setProperty("--glow-x", `${50 + x * 30}%`);
        el.style.setProperty("--glow-y", `${42 + y * 24}%`);
      });
    };
    const onLeave = () => {
      el.style.removeProperty("--gate-x");
      el.style.removeProperty("--gate-y");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="hero-gate">
      {children}
    </div>
  );
}

/**
 * Vidéo boucle du hero — jamais bloquante.
 * Le poster (next/image, priority) peint d'abord ; la vidéo ne se charge
 * qu'après hydratation, sauf reduced-motion / save-data / connexion lente.
 * Pause hors viewport et onglet masqué. Décorative : aria-hidden.
 */
export function LoopVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const id = window.requestIdleCallback(() => setIdle(true), { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }, []);
  const allowed = useSyncExternalStore(
    () => () => {},
    () => {
      if (prefersReducedMotion()) return false;
      const conn = (navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }).connection;
      return !(conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? ""));
    },
    () => false,
  );
  const enabled = idle && allowed;

  useEffect(() => {
    const video = videoRef.current;
    if (!enabled || !video) return;
    let inView = true;
    const sync = () => {
      if (inView && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        sync();
      },
      { threshold: 0.12 },
    );
    io.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <video
      ref={videoRef}
      className={`hero-video ${playing ? "hero-video-on" : ""}`}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      onCanPlay={() => setPlaying(true)}
    />
  );
}

export function HeroVideo() {
  return <LoopVideo src="/assets/real/hero-bab-ayoub.mp4" poster="/assets/real/hero-bab-ayoub-poster.jpg" />;
}
