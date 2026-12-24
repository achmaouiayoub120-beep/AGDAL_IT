"use client";

import dynamic from "next/dynamic";

const DynamicContactMap = dynamic(
  () => import("@/components/sections/ContactMap").then((m) => m.ContactMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[145px] rounded-xl border border-white/15 bg-[#0A1930] animate-pulse flex items-center justify-center text-xs text-[#B9C5E3]">
        Chargement de la carte d&apos;El Jadida...
      </div>
    ),
  }
);

export function ContactMapLoader() {
  return <DynamicContactMap />;
}
