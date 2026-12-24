import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "AGDAL Care — Abonnement mensuel de suivi",
  description:
    "AGDAL Care Essentiel 1 200 DH, Pro 2 500 DH, Premium 5 000 DH HT/mois : support du lundi au vendredi, 9 h – 18 h, délais écrits. Paiement mensuel, résiliation à tout moment.",
  alternates: { canonical: "/solutions/agdal-care" },
};

export default function AgdalCarePage() {
  return (
    <SiteShell>
      <h1 className="mt-8 text-3xl font-bold text-white">
        AGDAL Care — Votre abonnement de confiance
      </h1>
      <p className="mt-4 text-[#B9C5E3]">
        Essentiel 1 200 DH, Pro 2 500 DH, Premium 5 000 DH HT/mois. Support du lundi au vendredi, 9 h – 18 h. Aucun engagement de durée caché.
      </p>

      <section id="care" className="relative bg-[#020817] py-16 md:py-20 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <p className="mono-label text-[#F2B544]">02 · Suivi contractuel</p>
          <h2 className="mt-3 text-2xl md:text-4xl font-bold text-white">AGDAL Care</h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-[#B9C5E3]">
            Un abonnement mensuel pour garder votre socle à jour, vérifier les sauvegardes
            et répondre dans un délai écrit. Support du lundi au vendredi, 9 h – 18 h.
          </p>
        </div>
      </section>

      {/* FORMULES CARE */}
      <section className="relative bg-[#030B1E] py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <p className="mono-label text-[#F2B544]">Formules de lancement</p>
          <h2 className="mt-3 display-section font-bold text-white">Essentiel · Pro · Premium</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              key="essentiel"
              className="group relative flex h-full flex-col rounded-[18px] border border-white/10 bg-[#061326]/55 p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80"
            >
              <p className="mono-label text-[#F2B544] uppercase text-[9px] tracking-[0.1em] mb-3">Essentiel</p>
              <p className="text-2xl font-bold text-white mb-2">1 200 DH HT/mois</p>
              <ul className="text-[13px] leading-relaxed text-[#B9C5E3] space-y-2">
                <li key="1" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Délais écrits
                </li>
                <li key="2" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Du Lundi au Vendredi 9h–18h
                </li>
                <li key="3" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> 4 h ouvrées
                </li>
              </ul>
            </div>
            <div
              key="pro"
              className="group relative flex h-full flex-col rounded-[18px] border border-white/10 bg-[#061326]/55 p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80"
            >
              <p className="mono-label text-[#F2B544] uppercase text-[9px] tracking-[0.1em] mb-3">Pro</p>
              <p className="text-2xl font-bold text-white mb-2">2 500 DH HT/mois</p>
              <ul className="text-[13px] leading-relaxed text-[#B9C5E3] space-y-2">
                <li key="4" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Délais écrits
                </li>
                <li key="5" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Du Lundi au Vendredi 9h–18h
                </li>
                <li key="6" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> 1 h ouvrée
                </li>
              </ul>
            </div>
            <div
              key="premium"
              className="group relative flex h-full flex-col rounded-[18px] border border-white/10 bg-[#061326]/55 p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80"
            >
              <p className="mono-label text-[#F2B544] uppercase text-[9px] tracking-[0.1em] mb-3">Premium</p>
              <p className="text-2xl font-bold text-white mb-2">5 000 DH HT/mois</p>
              <ul className="text-[13px] leading-relaxed text-[#B9C5E3] space-y-2">
                <li key="7" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Délais écrits
                </li>
                <li key="8" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Prioritaire 1 h ouvrée
                </li>
                <li key="9" className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD879]" aria-hidden="true" /> Disponibilité étendue
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden grain-overlay bg-[#020817] py-20 md:py-28">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[28rem] left-1/2 h-[46rem] w-[140vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/25 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.34),rgba(255,217,138,0.10)_28%,transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center md:px-10">
          <p className="mono-label inline-flex items-center gap-2 text-[#F2B544]">
            <span aria-hidden="true" className="h-3.5 w-3.5 bg-[#F2B544]/60 rounded-full" />
            Le prochain pas
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
            Essentiel : 1 200 DH, Pro : 2 500 DH, Premium : 5 000 DH HT/mois. Paiement mensuel.
            Résiliation à tout moment. Aucun engagement de durée caché.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=AGDAL Care">Souscrire</GoldButton>
            <OutlineGoldButton href="/trust-center">Consulter le Trust Center</OutlineGoldButton>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-[#B9C5E3]/65">
            Nous ne revendiquons ni label ISO 27001 ni partenariat officiel. Le support
            s'applique sur les heures ouvrées indiquées.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}