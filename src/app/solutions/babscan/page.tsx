import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "BabScan — Diagnostic gratuit de 60 minutes",
  description:
    "BabScan : diagnostic non intrusif de 60 minutes, indice de résilience /100 et rapport lisible sous 24 h ouvrées. Aucun engagement.",
  alternates: { canonical: "/solutions/babscan" },
};

export default function BabScanPage() {
  return (
    <SiteShell>
      <h1 className="mt-8 text-3xl font-bold text-white">
        BabScan — Diagnostic gratuit de 60 minutes
      </h1>
      <p className="mt-4 text-[#B9C5E3]">
        Diagnostic non intrusif de 60 minutes, indice de résilience /100 et rapport lisible sous 24 h ouvrées. Aucun engagement.
      </p>

      <section id="scan" className="relative bg-[#020817] py-16 md:py-20 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="card-bento p-7 md:p-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="mono-label text-[#F2B544]">01 · Diagnostic</p>
              <h2 className="mt-3 text-2xl md:text-4xl font-bold text-white">
                BabScan — gratuit, 60 minutes, non intrusif
              </h2>
              <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[#B9C5E3] max-w-2xl">
                Nous observons votre système sans le modifier ni le bloquer : sauvegardes, comptes, mises à jour, réseau et pratiques de l'équipe. Vous recevez un indice de résilience sur 100 et un rapport lisible sous 24 h ouvrées.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Sans engagement", "Rapport sous 24 h ouvrées", "Recommandation honnête"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/90"
                  >
                    <Check className="w-3.5 h-3.5 text-[#FFD879]" /> {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#F2B544]/40 bg-[#F2B544]/[0.07] p-6 text-center">
              <p className="mono-label text-[#F2B544]">Prix</p>
              <p className="mt-2 text-5xl font-bold text-white">0 <span className="text-lg font-medium text-[#B9C5E3]">DH</span></p>
              <p className="mt-2 text-sm text-[#B9C5E3]">60 min · à distance ou sur site</p>
              <Link
                href="/contact?solution=BabScan"
                className="btn-gold mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm"
              >
                Réserver mon créneau <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="mt-3 text-[11px] text-[#B9C5E3]/75">
                Un test d'intrusion est une prestation distincte, sur autorisation écrite.
              </p>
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
            Aucun engagement. Un rapport clair sous 24 h ouvrées. Si aucune action critique n'est nécessaire, nous vous le dirons aussi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
            <OutlineGoldButton href="/trust-center">Consulter le Trust Center</OutlineGoldButton>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-[#B9C5E3]/65">
            Nous ne revendiquons ni label ISO 27001 ni partenariat officiel. Le support s'applique sur les heures ouvrées indiquées.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}