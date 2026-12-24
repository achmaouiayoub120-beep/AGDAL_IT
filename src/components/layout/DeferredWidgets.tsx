"use client";

import dynamic from "next/dynamic";

// Chargés après le rendu initial : ils ne doivent pas peser sur le LCP.
const ScrollProgress = dynamic(
  () =>
    import("@/components/motion/ScrollProgress").then((m) => m.ScrollProgress),
  { ssr: false }
);
const AccessibilityMenu = dynamic(
  () =>
    import("@/components/motion/AccessibilityMenu").then(
      (m) => m.AccessibilityMenu
    ),
  { ssr: false }
);
const AgdalChatbot = dynamic(
  () =>
    import("@/components/sections/AgdalChatbot").then((m) => m.AgdalChatbot),
  { ssr: false }
);

import { useEffect, useState } from "react";

export function DeferredWidgets() {
  // Ne charge les widgets qu'après le premier rendu + idle (mobile : plus
  // tard), ou dès la première interaction. Évite de concurrencer le hero
  // et de saturer la mémoire iOS au chargement.
  const [show, setShow] = useState(false);
  useEffect(() => {
    let done = false;
    const reveal = () => {
      if (!done) {
        done = true;
        setShow(true);
      }
    };
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const timer = window.setTimeout(reveal, isMobile ? 4000 : 1500);
    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "touchstart"];
    events.forEach((e) => window.addEventListener(e, reveal, { once: true, passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, reveal));
    };
  }, []);
  if (!show) return null;
  return (
    <>
      <ScrollProgress />
      <AccessibilityMenu />
      <AgdalChatbot />
    </>
  );
}
