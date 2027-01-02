import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { GateDivider } from "@/components/ui/GateArch";
import { SOLUTIONS_V2 } from "@/content/solutions-v2";

export const metadata: Metadata = {
  title: "Nos solutions",
  description:
    "BabScan, BabInfra, AGDAL Lab, AGDAL Care et AGDAL Academy : cinq offres complémentaires pour diagnostiquer, équiper, préparer, maintenir et sensibiliser les PME marocaines.",
  alternates: { canonical: "/solutions" },
};

const PRINCIPLES = [
  { title: "Diagnostic d'abord", text: "Rien n'est proposé sans comprendre votre socle. Le BabScan gratuit de 60 minutes, à partir de 2028, est le point de départ, et il peut conclure qu'aucune action critique n'est nécessaire." },
  { title: "Périmètre écrit", text: "Chaque intervention repose sur un devis clair, une autorisation préalable et des livrables identifiables. Pas de régie ouverte, pas d'engagement caché." },
  { title: "Preuves, pas promesses", text: "Synthèse lisible, recette signée, rapport mensuel : nous documentons ce qui a été fait, pas ce que nous espérons." },
];

export default function SolutionsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Nos solutions"
        title="Cinq offres, un parcours lisible."
        description="Du premier diagnostic au suivi mensuel, une étape à la fois, sans jargon. Projet en pré-création : préparation en 2027, lancement envisagé en 2028."
        meta="Siège envisagé à El Jadida, axe Tanger–Casablanca–El Jadida. Agence à Casablanca étudiée après 2030."
      >
        <GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton>
        <OutlineGoldButton href="#catalogue">Explorer les cinq offres</OutlineGoldButton>
      </PageHero>

      <section id="catalogue" className="scroll-mt-24 bg-[#020817] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-section max-w-2xl font-bold text-white">
              De l&apos;angle mort à la maîtrise, dans cet ordre.
            </h2>
            <Link href="/tarifs" className="editorial-link">Voir tous les tarifs →</Link>
          </div>
          <div className="editorial-list mt-10">
            {SOLUTIONS_V2.map((solution, index) => (
              <article key={solution.slug} className="editorial-row">
                <span className="editorial-num">0{index + 1}</span>
                <div>
                  <h3>{solution.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#F2B544]">{solution.tagline}</p>
                </div>
                <div>
                  <p>{solution.cardDescription}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-[#D7E0F1]">
                    {solution.bullets.map((b) => (
                      <li key={b}>— {b}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col items-start gap-2 lg:items-end">
                  <span className="editorial-price">{solution.price}</span>
                  <Link href={`/solutions/${solution.slug}`} className="editorial-link">
                    Découvrir {solution.name} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GateDivider />

      <section className="bg-[#030B1E] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <h2 className="display-section max-w-2xl font-bold text-white">
            Trois principes, à chaque étape.
          </h2>
          <ol className="frieze mt-12" style={{ gridTemplateColumns: undefined }}>
            {PRINCIPLES.map((principle) => (
              <li key={principle.title} className="frieze-step">
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden grain-overlay bg-[#020817] py-20 md:py-28">
        <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-[900px] px-6 text-center md:px-10">
          <h2 className="display-section font-bold text-white">
            Inscrivez-vous pour le lancement de 2028.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
            Les BabScan commenceront en 2028 : 60 minutes, synthèse de 2 pages sous 48 h ouvrées. En 2027, entretien sans vente.
            Si aucune action critique n&apos;est nécessaire, nous vous le dirons aussi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton>
            <OutlineGoldButton href="/trust-center">Consulter le Trust Center</OutlineGoldButton>
          </div>
          <p className="mt-6 text-sm text-[#B9C5E3]">
            Aucune certification ISO 27001, aucun partenariat officiel et aucun support 24/24 ne sont revendiqués.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
