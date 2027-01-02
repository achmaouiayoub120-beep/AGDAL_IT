import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  GraduationCap,
  Server,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { CARE_TIERS, CARE_TERMS, INFRA_PACKS, ACADEMY_OFFER } from "@/content/v2";
import { TarifsSimulator } from "./TarifsSimulator";

export const metadata: Metadata = {
  title: "Tarifs & engagements",
  description:
    "BabScan gratuit dès 2028, AGDAL Care dès 1 200 DH HT/mois (Essentiel), 1 800 DH (Pro), 2 900 DH (Premium dès 2029), BabInfra de 6 000 à 40 000 DH HT sur devis.",
  alternates: { canonical: "/tarifs" },
};

export default function TarifsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Tarifs & engagements"
        title="Des prix clairs, des règles écrites."
        description="Pas de forfait surprise ni de promesse floue. Voici la grille AGDAL Care par poste, les délais de prise en charge visés et ce qui est inclus — ou non — dans chaque formule. Projet en pré-création : lancement envisagé en 2028."
        meta="Montants en DH HT issus du rapport de projet 2026–2027, à confirmer au devis. Les BabScan commenceront en 2028."
      >
        <GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton>
        <OutlineGoldButton href="/contact">Échanger avec l&apos;équipe — entretien 2027</OutlineGoldButton>
      </PageHero>

      {/* BabScan */}
      <section id="scan" className="relative bg-[#020817] py-16 md:py-20 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="card-bento p-7 md:p-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="mono-label text-[#F2B544]">01 · Diagnostic</p>
              <h2 className="mt-3 text-2xl md:text-4xl font-bold text-white">
                BabScan — <span className="font-serif-editorial text-[#FFD879]">gratuit</span>, 60 minutes, dès 2028.
              </h2>
              <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[#B9C5E3] max-w-2xl">
                Nous observerons votre système sans le modifier ni le bloquer : sauvegardes (20 points), comptes (20), postes (15), réseau (15), messagerie (15) et données (15). Vous recevrez un indice de résilience sur 100 et une synthèse de 2 pages sous 48 h ouvrées.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Gratuit dès 2028", "Synthèse de 2 pages sous 48 h ouvrées", "Recommandation honnête"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/90">
                    <Check className="w-3.5 h-3.5 text-[#FFD879]" /> {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#F2B544]/40 bg-[#F2B544]/[0.07] p-6 text-center">
              <p className="mono-label text-[#F2B544]">Prix</p>
              <p className="mt-2 text-5xl font-bold text-white">0 <span className="text-lg font-medium text-[#B9C5E3]">DH</span></p>
              <p className="mt-2 text-sm text-[#B9C5E3]">60 min · à partir de 2028 · à distance ou sur site</p>
              <Link href="/contact?solution=BabScan" className="btn-gold mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm">
                M&apos;inscrire pour le lancement <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="mt-3 text-[11px] text-[#B9C5E3]/75">
                Audit approfondi et test d&apos;intrusion : prestations externes, avec l&apos;accord du client.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AGDAL Care */}
      <section id="care" className="relative bg-[#030B1E] py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <p className="mono-label text-[#F2B544]">02 · Suivi mensuel</p>
          <h2 className="mt-3 display-section font-bold text-white">AGDAL Care</h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-[#B9C5E3]">
            Un abonnement mensuel pour garder le socle à jour et vérifier les sauvegardes. Support du lundi au vendredi, 9 h – 18 h, pas de support 24/24. Prix par poste : la formule de chaque niveau est écrite sous son prix.
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {CARE_TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`card-bento p-6 flex flex-col relative ${tier.highlight ? "border-[#F2B544]/70 shadow-[0_0_44px_rgba(242,181,68,0.16)]" : ""}`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[#F2B544] px-3 py-1 text-[11px] font-semibold text-[#021328]">
                    Formule intermédiaire
                  </span>
                )}
                {tier.badge && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[#F2B544] px-3 py-1 text-[11px] font-semibold text-[#021328]">
                    {tier.badge}
                  </span>
                )}
                <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                <p className="mt-1 text-xs text-[#B9C5E3]">{tier.summary}</p>
                <p className="mt-5 text-4xl font-bold text-white tabular-nums">
                  {tier.price} <span className="text-sm font-medium text-[#B9C5E3]">{tier.period}</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#B9C5E3]">{tier.formula}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-full border border-white/12 px-2.5 py-1 text-white/90">{tier.posts}</span>
                  <span className="rounded-full border border-[#F2B544]/40 bg-[#F2B544]/10 px-2.5 py-1 text-[#FFD879]">{tier.sla}</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-[13px] text-white/90 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#FFD879] mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {tier.badge ? (
                  <p className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-center text-sm text-[#B9C5E3]">
                    {tier.badge}
                  </p>
                ) : (
                  <Link
                    href={`/contact?solution=AGDAL%20Care&formule=${encodeURIComponent(tier.name)}`}
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${tier.highlight ? "btn-gold" : "btn-gold-outline"}`}
                  >
                    M&apos;inscrire pour le lancement <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div className="mt-8">
            <TarifsSimulator />
          </div>

          <div className="mt-8 card-bento p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">Conditions AGDAL Care</h3>
            <ul className="mt-4 grid gap-2.5 text-[13.5px] leading-relaxed text-[#B9C5E3] md:grid-cols-2">
              {CARE_TERMS.map((term) => (
                <li key={term} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#FFD879] mt-0.5 shrink-0" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BabInfra */}
      <section id="infra" className="relative bg-[#020817] py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#F2B544]/15 border border-[#F2B544]/45 flex items-center justify-center text-[#FFD879] shrink-0">
              <Server className="w-5 h-5" />
            </span>
            <div>
              <p className="mono-label text-[#F2B544]">02 · Matériel & intégration</p>
              <h2 className="mt-2 display-section font-bold text-white">BabInfra</h2>
              <p className="mt-3 max-w-2xl text-sm md:text-base text-[#B9C5E3]">
                Trois packs pour équiper, sécuriser et documenter votre infrastructure : Sour (1 à 5 postes), Borj (6 à 19), Qasr (20 et plus). Projets de 6 000 à 40 000 DH HT sur devis après diagnostic, acompte de 50 %, AGDAL Lab inclus.
              </p>
            </div>
          </div>

          <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INFRA_PACKS.map((pack) => (
              <article key={pack.name} className="card-bento p-6 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{pack.name}</h3>
                  <span className="mono-label text-[#F2B544]">{pack.fit}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#FFD879]">{pack.tagline}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#B9C5E3] flex-1">{pack.description}</p>
                <Link href="/contact?solution=BabInfra" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#F2B544] hover:text-[#FFD879]">
                  Demander un devis <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B9C5E3]">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#FFD879]" /> Commande ferme après diagnostic</span>
            <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4 text-[#FFD879]" /> Acompte 50 % à la commande</span>
            <span className="inline-flex items-center gap-2"><FileText className="w-4 h-4 text-[#FFD879]" /> Solde à la recette signée</span>
            <span className="text-[#B9C5E3]/70">Projets de 6 000 à 40 000 DH HT sur devis, selon matériel et périmètre.</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#FFD879]" /> AGDAL Lab (03) : préparation et tests inclus dans le devis BabInfra — <Link href="/solutions/agdal-lab" className="text-[#F2B544] hover:text-[#FFD879] underline underline-offset-2">voir l&apos;offre</Link></span>
          </div>
        </div>
      </section>

      {/* AGDAL Academy */}
      <section id="academy" className="relative bg-[#030B1E] py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#F2B544]/15 border border-[#F2B544]/45 flex items-center justify-center text-[#FFD879] shrink-0">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <p className="mono-label text-[#F2B544]">05 · Formation & sensibilisation</p>
              <h2 className="mt-2 display-section font-bold text-white">AGDAL Academy</h2>
              <p className="mt-3 max-w-2xl text-sm md:text-base text-[#B9C5E3]">
                {ACADEMY_OFFER.launch} : 1 atelier en ligne par an en Pro, 1 atelier sur site par an en Premium. Une offre Academy payante séparée est envisagée en 2031, prix non fixé.
              </p>
            </div>
          </div>

          <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACADEMY_OFFER.formats.map((format) => (
              <article key={format.name} className="card-bento p-6">
                <p className="mono-label text-[#F2B544]">{format.duration}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{format.name}</h3>
                <p className="mt-1 text-xs text-[#B9C5E3]/80">{format.audience}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#B9C5E3]">{format.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#B9C5E3]/75 border-l-2 border-[#F2B544]/40 pl-3 max-w-3xl">
            {ACADEMY_OFFER.note}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#020817] py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 text-center">
          <h2 className="display-section font-bold text-white">Inscrivez-vous pour le lancement.</h2>
          <p className="mt-4 text-sm md:text-base text-[#B9C5E3] max-w-xl mx-auto">
            Les BabScan commenceront en 2028. En 2027, nous invitons les entreprises à un entretien pour comprendre leurs besoins, sans vente.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton>
            <OutlineGoldButton href="/contact">Échanger avec l&apos;équipe — entretien 2027</OutlineGoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
