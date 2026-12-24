import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroProjecteur } from "@/components/sections/HeroProjecteur";
import { TechnologyMarquee } from "@/components/sections/TechnologyMarquee";
import {
  ManifestoSection,
  OffersBento,
  ReportPreview,
  StatsStrip,
} from "@/components/sections/home/HomeTop";
import {
  CompareSection,
  MethodSection,
  SectorsSection,
} from "@/components/sections/home/HomeMid";
import {
  FinalCtaSection,
  PilotSection,
  ResourcesSection,
  TeamSection,
  TrustSection,
} from "@/components/sections/home/HomeBottom";

export const metadata: Metadata = {
  title: "AGDAL IT · Votre entreprise a un angle mort. Nous l'éclairons.",
  description:
    "AGDAL IT diagnostique, protège et accompagne les PME marocaines : BabScan gratuit et non intrusif de 60 minutes, BabInfra, suivi AGDAL Care et sensibilisation AGDAL Academy à Sidi Bennour, El Jadida et à distance.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AGDAL IT · Votre entreprise a un angle mort. Nous l'éclairons.",
    description:
      "Diagnostic non intrusif de 60 minutes, intégration cloud & infrastructure, suivi contractuel et sensibilisation des équipes.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <SiteShell>
      <HeroProjecteur />
      <StatsStrip />
      <TechnologyMarquee />
      <ManifestoSection />
      <OffersBento />
      <ReportPreview />
      <SectorsSection />
      <CompareSection />
      <MethodSection />
      <TrustSection />
      <PilotSection />
      <TeamSection />
      <ResourcesSection />
      <FinalCtaSection />
    </SiteShell>
  );
}
