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

export function DeferredWidgets() {
  return (
    <>
      <ScrollProgress />
      <AccessibilityMenu />
      <AgdalChatbot />
    </>
  );
}
