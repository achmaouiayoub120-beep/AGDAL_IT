import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Eyebrow } from "@/components/ui/Primitives";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Informations légales, sources statistiques et mentions relatives aux marques citées sur le site AGDAL IT.",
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
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">1. Éditeur du projet</h2>
              <p>
                <strong>AGDAL IT</strong> — Projet entrepreneurial en cours de structuration juridique (forme SARL envisagée), porté par l&apos;équipe fondatrice, étudiants à l&apos;EST Sidi Bennour (Université Chouaïb Doukkali).
              </p>
              <p className="mt-1">
                Contact :{" "}
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#FFD879] hover:underline">
                  {SITE_CONFIG.contact.email}
                </a>{" "}
                ·{" "}
                <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`} className="text-[#FFD879] hover:underline">
                  {SITE_CONFIG.contact.phone}
                </a>{" "}
                (téléphone et WhatsApp). Siège envisagé à El Jadida ; Casablanca, première agence prévue.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">2. Sources des chiffres & projections</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>380K+ entreprises au Maroc</strong> : Observatoire marocain de la TPME (380 230 personnes morales actives, 2024).</li>
                <li><strong>144M$ Marché Cyber (2025)</strong> : estimation sectorielle rapportée par la presse spécialisée (ordre de grandeur).</li>
                <li><strong>160+ projets annuels (2031)</strong> : objectif prévisionnel à l&apos;horizon N+4 issu du Business Plan, et non un chiffre réalisé.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">3. Marques & technologies citées</h2>
              <p>
                Les noms et marques Microsoft Azure, AWS, VMware, Docker, Linux, Fortinet, Cisco et Palo Alto sont cités à titre purement indicatif pour désigner des environnements techniques pratiqués ou intégrables. À ce stade, AGDAL IT pratique principalement Linux, VMware et Docker. Ces mentions n&apos;impliquent aucun partenariat officiel ni certification éditeur sans mention explicite.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#FFD879] mb-1">4. Cadre réglementaire</h2>
              <p>
                Les interventions BabScan sont réalisées de façon non intrusive sur périmètre autorisé par écrit. AGDAL IT ne revendique pas le statut de prestataire cloud ou PASSI qualifié au sens du décret n° 2-24-921 sans validation réglementaire dédiée.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
