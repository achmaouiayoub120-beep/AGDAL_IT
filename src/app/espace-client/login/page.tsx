import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GoldButton } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Espace Client — Accès sur invitation",
  description:
    "L'espace client AGDAL IT est réservé aux entreprises accompagnées. Accès sur invitation.",
  alternates: { canonical: "/espace-client/login" },
  robots: { index: false, follow: false },
};

export default function ClientLoginPage() {
  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#020B1D] px-6 py-8 text-white md:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_20%_0%,rgba(242,181,68,0.12),transparent_60%),radial-gradient(800px_500px_at_90%_20%,rgba(47,128,255,0.12),transparent_55%)]"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1080px] items-center justify-between gap-4">
        <BrandLogo size="sm" />
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-[#D7E0F1] transition-colors hover:border-[#F2B544]/60 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour au site
        </Link>
      </div>

      <section className="relative z-10 mx-auto w-full max-w-[680px] py-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/35 bg-[#F2B544]/10 px-3 py-1.5 text-xs font-medium text-[#FFD879]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Accès sur invitation
        </span>
        <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
          Espace{" "}
          <span className="font-serif-editorial font-normal italic text-[#F2B544]">
            Client.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B9C5E3]">
          L&apos;espace client AGDAL IT est réservé aux entreprises que nous accompagnons. Vos
          accès sont créés à l&apos;ouverture de votre suivi et transmis personnellement à votre
          équipe.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <GoldButton href="/contact" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
            Demander un accès
          </GoldButton>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#F2B544]/60"
          >
            <Mail className="h-4 w-4 text-[#F2B544]" aria-hidden="true" />
            Contacter l&apos;équipe
          </Link>
        </div>
      </section>

      <p className="relative z-10 mx-auto w-full max-w-[1080px] text-xs text-[#B9C5E3]/65">
        AGDAL IT · Sidi Bennour, province d&apos;El Jadida
      </p>
    </main>
  );
}
