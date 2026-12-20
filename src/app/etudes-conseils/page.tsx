import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Handshake, Headphones, ShieldCheck, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ResourcesInteractive } from "@/components/sections/ResourcesInteractive";
import { SplitText } from "@/components/motion/SplitText";
import { RESOURCES_CONTENT } from "@/content/site";

export const metadata: Metadata = {
  title: "Études & Conseils",
  description:
    "Analyses, bonnes pratiques cybersécurité, guides Cloud et Bulletin du Gardien pour les PME marocaines.",
  alternates: { canonical: "/etudes-conseils" },
};

const BENEFIT_ICONS = {
  book: BookOpen,
  shield: ShieldCheck,
  handshake: Handshake,
  headset: Headphones,
} as const;

export default function EtudesConseilsPage() {
  const { hero, benefits } = RESOURCES_CONTENT;

  return (
    <SiteShell>
      <PageHero
        eyebrow="Études & Conseils"
        title="Informez-vous. Anticipez. Décidez mieux."
        highlightWords={["Anticipez.", "mieux."]}
        description={hero.subtitle}
        meta="Articles rédigés par l'équipe AGDAL IT, sourcés et vérifiés avant publication."
      >
        <GoldButton href="#articles">Explorer les ressources</GoldButton>
        <OutlineGoldButton href="/chiffres-cles">Voir nos repères sourcés</OutlineGoldButton>
      </PageHero>

      <ResourcesInteractive />

      {/* BÉNÉFICES */}
      <section aria-label="Notre approche éditoriale" className="border-y border-white/[0.06] bg-[#030B1E] py-10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.icon as keyof typeof BENEFIT_ICONS];
              return (
                <div
                  key={benefit.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#FFD879]" aria-hidden="true" />
                  <span className="text-[13px] font-medium leading-snug text-white">
                    {benefit.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CITATION / CTA */}
      <section className="relative overflow-hidden grain-overlay bg-[#020817] py-20 md:py-28">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[28rem] left-1/2 h-[46rem] w-[135vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.28),transparent_58%)]"
        />
        <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center md:px-10">
          <p className="mono-label inline-flex items-center gap-2 text-[#F2B544]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Le prochain pas
          </p>
          <SplitText
            as="h2"
            text="« Une connaissance partagée pour une entreprise plus sûre. »"
            highlightWords={["partagée", "sûre."]}
            className="mt-4 display-section font-bold text-white"
          />
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
            Vous voulez savoir où se situent vos priorités ? Commencez par un Scan gratuit de 60
            minutes, sans engagement.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
            <OutlineGoldButton href="/faq">Lire la FAQ</OutlineGoldButton>
          </div>
          <p className="mt-6 text-xs text-[#B9C5E3]/65">
            Une question sur un contenu ?{" "}
            <Link href="/contact" className="text-[#FFD879] underline-offset-4 hover:underline">
              Écrivez-nous
            </Link>
            .
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
