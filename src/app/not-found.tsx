import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton, ZelligeCorner } from "@/components/ui/Primitives";

export default function NotFoundPage() {
  return (
    <SiteShell>
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-24 pb-16 px-6 bg-[#021328]">
        <ZelligeCorner position="top-left" className="opacity-45" />
        <ZelligeCorner position="bottom-right" className="opacity-45" />

        <div className="relative z-10 max-w-xl w-full glass-card-gold p-8 md:p-10 text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-2xl border border-[#F2B544]/60 bg-[#F2B544]/10 flex items-center justify-center text-[#FFD879]">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F2B544]">
            Erreur 404
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Page <span className="gold-text">introuvable</span>
          </h1>
          <p className="text-sm text-[#B9C5E3] leading-relaxed">
            La ressource demandée n&apos;existe pas ou a été déplacée. Vous pouvez revenir à l&apos;accueil ou consulter nos solutions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <GoldButton href="/">Retour à l&apos;accueil</GoldButton>
            <OutlineGoldButton href="/solutions">Nos Solutions</OutlineGoldButton>
          </div>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs text-[#B9C5E3] hover:text-[#FFD879] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Contacter l&apos;équipe AGDAL IT</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
