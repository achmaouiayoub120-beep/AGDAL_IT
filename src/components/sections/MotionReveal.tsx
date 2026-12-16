"use client";

import { useReducedMotion } from "framer-motion";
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
  const reduced = useReducedMotion();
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
  const reduced = useReducedMotion();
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

  const words = text.split(" ");
  const isVisible = Boolean(reduced) || revealed;

  return (
    <p ref={ref} className={cn("font-script leading-tight", className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[«».,!?—]/g, "").toLowerCase();
        const isGold = highlightWords.some((hw) => hw.toLowerCase() === clean);
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              transitionProperty: "opacity, transform",
              transitionDuration: "600ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: reduced ? "0ms" : `${Math.min(idx * 65, 420)}ms`,
            }}
            className={cn(
              "inline-block mr-[0.26em]",
              isVisible ? "opacity-100 translate-y-0" : "opacity-30 translate-y-2",
              isGold ? "text-[#FFD879]" : ""
            )}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
