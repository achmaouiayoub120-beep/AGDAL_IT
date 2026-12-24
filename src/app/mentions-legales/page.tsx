import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Eyebrow } from "@/components/ui/Primitives";
import { LEGAL } from "@/content/legal";
import { TECH_PRACTICED } from "@/content/tech";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Informations légales, sources statistiques et mentions relatives aux technologies citées sur le site AGDAL IT.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <SiteShell>
      <section className="pt-[120px] pb-16 bg-[#020B1C] min-h-screen">
        <div className="max-w-[900px] mx-auto px-6 space-y-6">
          <Eyebrow>INFORMATIONS LÉGALES</Eyebrow>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Mentions légales</h1>

          <div className="glass-card p-6 md:p-8 space-y-5 text-sm text-[#B9C5E3] leading-relaxed">
            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">1. Éditeur du site</h2>
              <p>
                <strong>{LEGAL.companyName}</strong> — {LEGAL.status}. {LEGAL.address}.
              </p>
              <p className="mt-1">
                Contact :{" "}
                <Link href="/contact" className="text-[#FFD879] underline-offset-4 hover:underline">
                  formulaire de contact du site
                </Link>
                .
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">
                2. Sources des chiffres cités
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>380 230 entreprises au Maroc</strong> : Observatoire marocain de la TPME
                  (personnes morales actives, 2024).
                </li>
                <li>
                  <strong>≈ 144 M$ de marché cyber (2025)</strong> : estimation sectorielle
                  rapportée par la presse spécialisée — ordre de grandeur, pas un chiffre officiel.
                </li>
              </ul>
              <p className="mt-2 text-xs text-[#B9C5E3]/70">
                Ces repères ne constituent ni des résultats d&apos;AGDAL IT ni des prévisions
                d&apos;activité.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">
                3. Technologies citées
              </h2>
              <p>
                AGDAL IT pratique aujourd&apos;hui {TECH_PRACTICED.join(", ")}. Aucun logo
                d&apos;éditeur n&apos;est affiché sur le site et aucun partenariat, parrainage ou
                certification n&apos;est revendiqué.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">
                4. Cadre réglementaire
              </h2>
              <p>
                Les interventions BabScan sont réalisées de façon non intrusive, sur un périmètre
                autorisé par écrit. Les tests d&apos;intrusion ne sont menés qu&apos;avec une
                autorisation écrite et un périmètre défini. AGDAL IT ne revendique aucune
                qualification ou accréditation réglementaire à ce jour.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">5. Hébergement</h2>
              <p>{LEGAL.host}.</p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
