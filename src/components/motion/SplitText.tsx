"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Révélation mot par mot, accessible : le lecteur d'écran lit le texte complet
 * via aria-label et les fragments décoratifs sont masqués (aria-hidden).
 * Les espaces sont des nœuds texte réels : le copier-coller reste correct.
 */
export function SplitText({
  text,
  as: Tag = "p",
  highlightWords = [],
  className,
  wordClassName,
  delay = 0,
  stagger = 55,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "blockquote";
  highlightWords?: string[];
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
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
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "60px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const words = text.split(/(\s+)/).filter((part) => part.length > 0);
  const isVisible = Boolean(reduced) || revealed;
  const normalizedHighlights = highlightWords.map((word) =>
    word.replace(/[«».,!?;:—()"']/g, "").toLowerCase()
  );

  return (
    <Tag
      ref={ref as React.Ref<never>}
      aria-label={text}
      className={cn(className)}
    >
      {words.map((part, idx) => {
        if (/^\s+$/.test(part)) {
          return <span key={`space-${idx}`} aria-hidden="true">{part}</span>;
        }
        const current = words.slice(0, idx).filter((item) => !/^\s+$/.test(item)).length;
        const clean = part.replace(/[«».,!?;:—()"']/g, "").toLowerCase();
        const isGold = normalizedHighlights.includes(clean);
        return (
          <span
            key={`${part}-${idx}`}
            aria-hidden="true"
            style={{
              transitionProperty: "opacity, transform, filter",
              transitionDuration: reduced ? "0ms" : "720ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: reduced ? "0ms" : `${Math.round(delay * 1000 + Math.min(current * stagger, 700))}ms`,
            }}
            className={cn(
              "inline-block split-word",
              isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-35 translate-y-[0.16em] blur-[3px]",
              isGold && "dawn-text",
              wordClassName
            )}
          >
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
