"use client";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered reveal using IntersectionObserver with the custom Awwwards ease curve.
 * Elements already inside the initial viewport or under prefers-reduced-motion remain immediately visible.
 */
export function MotionReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    // Only animate elements that start well below the initial fold
    if (rect.top <= window.innerHeight + 60) {
      return;
    }

    const frame = requestAnimationFrame(() => setVisible(false));
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "40px 0px" }
    );
    observer.observe(node);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduced]);

  const isShown = Boolean(reduced) || visible;

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: "650ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: reduced ? "0ms" : `${Math.round(delay * 1000)}ms`,
      }}
      className={cn(
        "motion-reveal",
        isShown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Word-by-word tagline reveal driven by IntersectionObserver (respects prefers-reduced-motion).
 */
export function TaglineReveal({
  text,
  highlightWords = [],
  className,
}: {
  text: string;
  highlightWords?: string[];
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const parts = text.split(/(\s+)/).filter((part) => part.length > 0);
  const isVisible = Boolean(reduced) || revealed;
  const normalizedHighlights = highlightWords.map((word) =>
    word.replace(/[«».,!?;:—()"']/g, "").toLowerCase()
  );

  return (
    <p ref={ref} aria-label={text} className={cn("font-script leading-tight", className)}>
      {parts.map((part, idx) => {
        if (/^\s+$/.test(part)) {
          return <span key={`space-${idx}`} aria-hidden="true">{part}</span>;
        }
        const current = parts.slice(0, idx).filter((item) => !/^\s+$/.test(item)).length;
        const clean = part.replace(/[«».,!?;:—()"']/g, "").toLowerCase();
        const isGold = normalizedHighlights.includes(clean);
        return (
          <span
            key={`${part}-${idx}`}
            aria-hidden="true"
            style={{
              transitionProperty: "opacity, transform",
              transitionDuration: "600ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: reduced ? "0ms" : `${Math.min(current * 65, 420)}ms`,
            }}
            className={cn(
              "inline-block tagline-word",
              isVisible ? "opacity-100 translate-y-0" : "opacity-30 translate-y-2",
              isGold ? "text-[#FFD879]" : ""
            )}
          >
            {part}
          </span>
        );
      })}
    </p>
  );
}
