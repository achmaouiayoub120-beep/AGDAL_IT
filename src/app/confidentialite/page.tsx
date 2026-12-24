import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Eyebrow } from "@/components/ui/Primitives";
import { LEGAL } from "@/content/legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Protection des données personnelles et conformité à la loi marocaine n° 09-08.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <SiteShell>
      <section className="pt-[120px] pb-16 bg-[#020B1C] min-h-screen">
        <div className="max-w-[900px] mx-auto px-6 space-y-6">
          <Eyebrow>LOI 09-08 & CNDP</Eyebrow>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Politique de confidentialité
          </h1>

          <div className="glass-card p-6 md:p-8 space-y-4 text-sm text-[#B9C5E3] leading-relaxed">
            <p>
              {LEGAL.companyName} accorde une attention rigoureuse à la protection des données à
              caractère personnel conformément aux principes de la loi marocaine n° 09-08.
            </p>
            <h2 className="text-base font-semibold text-[#FFD879]">Données collectées</h2>
            <p>
              Les informations saisies dans le formulaire de contact ou d&apos;inscription au
              Bulletin du Gardien sont utilisées exclusivement pour répondre à votre demande et ne
              sont ni vendues ni transmises à des tiers non autorisés.
            </p>
            <h2 className="text-base font-semibold text-[#FFD879]">Vos droits</h2>
            <p>
              Conformément à la loi 09-08, vous disposez d&apos;un droit d&apos;accès, de
              rectification et d&apos;opposition au traitement de vos données.{" "}
              {LEGAL.email ? (
                <>
                  Vous pouvez exercer ces droits en écrivant à{" "}
                  <a
                    href={`mailto:${LEGAL.email}`}
                    className="text-[#FFD879] underline-offset-4 hover:underline"
                  >
                    {LEGAL.email}
                  </a>
                  .
                </>
              ) : (
                <>
                  Vous pouvez exercer ces droits via le{" "}
                  <Link
                    href="/contact"
                    className="text-[#FFD879] underline-offset-4 hover:underline"
                  >
                    formulaire de contact
                  </Link>{" "}
                  du site.
                </>
              )}
            </p>
            <p className="text-xs leading-relaxed text-[#B9C5E3]/70">
              {LEGAL.status}. Les coordonnées de contact définitives seront publiées dès leur
              confirmation.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
