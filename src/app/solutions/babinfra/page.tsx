import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "BabInfra — Matériel & intégration",
  description:
    "BabInfra : configuration, sécurisation et installation de postes, réseau et serveurs. Devis ferme, acompte 50 %, solde à la recette signée.",
  alternates: { canonical: "/solutions/babinfra" },
};

export default function BabInfraPage() {
  return (
    <SiteShell>
      <h1 className="mt-8 text-3xl font-bold text-white">
        BabInfra — Votre socle physique
      </h1>
      <p className="mt-4 text-[#B9C5E3]">
        Configuration, sécurisation et installation de postes, réseau et serveurs. Devis ferme, acompte 50 %, solde à la recette signée.
      </p>

      <section id="infra" className="relative bg-[#020817] py-16 md:py-20 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <p className="mono-label text-[#F2B544]">01 · Diagnostic & devis</p>
          <h2 className="mt-3 text-2xl md:text-4xl font-bold text-white">
            BabInfra — Devis ferme après diagnostic
          </h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-[#B9C5E3]">
            Après un état des lieux de votre parc, nous vous transmettons un devis ferme
            comprenant le matériel fourni, l'installation et les délais de recette.
          </p>
        </div>
      </section>

      {/* PACKS BABINFRA */}
      <section className="relative bg-[#030B1E] py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <p className="mono-label text-[#F2B544]">Nos packs</p>
          <h2 className="mt-3 display-section font-bold text-white">Sour, Borj, Qasr</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              key="sour"
              className="group relative flex h-full flex-col rounded-[18px] border border-white/10 bg-[#061326]/55 p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80"
            >
              <p className="relative text-[10px] font-medium uppercase tracking-[0.1em] text-[#F2B544] mb-4">Sour</p>
              <p className="font-medium text-white">1‑5 postes</p>
              <p className="text-[12px] text-[#B9C5E3] mb-4">
                Matériel de base : postes, switch, câblage essentiel.
              </p>
              <p className="text-[13px] leading-relaxed text-[#B9C5E3]">
                Installation et configuration incluses.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-[12px] text-[#D7E0F1]">
                <li key="1" className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" /> Postes documentés
                </li>
                <li key="2" className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" /> Garantie 12 mois
                </li>
              </ul>
            </div>
            <div
              key="borj"
              className="group relative flex h-full flex-col rounded-[18px] border border-white/10 bg-[#061326]/55 p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80"
            >
              <p className="relative text-[10px] font-medium uppercase tracking-[0.1em] text-[#F2B544] mb-4">Borj</p>
              <p className="font-medium text-white">6‑20 postes</p>
              <p className="text-[12px] text-[#B9C5E3] mb-4">
                Réseau étendu avec surveillance centrale.
              </p>
              <p className="text-[13px] leading-relaxed text-[#B9C5E3]">
                Monitoring et maintenance préventive.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-[12px] text-[#D7E0F1]">
                <li key="3" className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" /> Surveillance 24/7
                </li>
                <li key="4" className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" /> Rapports mensuels
                </li>
              </ul>
            </div>
            <div
              key="qasr"
              className="group relative flex h-full flex-col rounded-[18px] border border-white/10 bg-[#061326]/55 p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F2B544]/30 hover:bg-[#07172D]/80"
            >
              <p className="relative text-[10px] font-medium uppercase tracking-[0.1em] text-[#F2B544] mb-4">Qasr</p>
              <p className="font-medium text-white">20 postes et plus</p>
              <p className="text-[12px] text-[#B9C5E3] mb-4">
                Infrastructure complète avec sécurité intégrée.
              </p>
              <p className="text-[13px] leading-relaxed text-[#B9C5E3]">
                Audit complet et conformité informatique.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-[12px] text-[#D7E0F1]">
                <li key="5" className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" /> Audit complet
                </li>
                <li key="6" className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FFD879]" /> Conformité RGPD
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
            Un devis ferme vous est transmis. L'acompte de 50 % est exigible à l'envoi. Le solde
            est dû à la recette signée du matériel et des configurations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabInfra">Demander un devis</GoldButton>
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