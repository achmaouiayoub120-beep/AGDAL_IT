import type { Metadata } from "next";
import { headers } from "next/headers";
import { CheckCircle2, FileText, ShieldCheck, Users } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { METHOD_STEPS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Notre méthode en 5 étapes",
  description:
    "Écouter, diagnostiquer sans intrusif, prioriser sous 24 h, intégrer avec une recette signée, transmettre et suivre : la méthode AGDAL IT.",
  alternates: { canonical: "/methode" },
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Non intrusif par défaut",
    text: "Aucune modification de votre système sans autorisation écrite. Le diagnostic observe et documente.",
  },
  {
    icon: FileText,
    title: "Des livrables lisibles",
    text: "Un rapport compréhensible par un dirigeant, pas un rapport technique de 80 pages.",
  },
  {
    icon: Users,
    title: "Vous restez propriétaire",
    text: "Documentation remise, comptes à votre nom, aucune dépendance artificielle à AGDAL IT.",
  },
  {
    icon: CheckCircle2,
    title: "Une recette signée",
    text: "Chaque intégration se termine par une vérification contradictoire et une signature.",
  },
];

export default async function MethodePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Méthode AGDAL IT en 5 étapes",
    description:
      "Parcours d'accompagnement AGDAL IT : cadrage, diagnostic non intrusif, priorisation, intégration et suivi.",
    step: METHOD_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  };

  return (
    <SiteShell>
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd) }} />
      <PageHero
        eyebrow="Méthode"
        title="Un parcours clair, du premier échange à la recette signée."
        highlightWords={["clair,", "signée."]}
        description="Cinq étapes, des livrables nommés, des délais écrits. Vous savez toujours où vous en êtes et ce que vous recevez."
        meta="Les durées et délais sont ceux de l'offre standard. Le périmètre précis figure dans le devis."
      >
        <GoldButton href="/contact?solution=BabScan">Commencer par un Scan gratuit</GoldButton>
        <OutlineGoldButton href="/tarifs">Voir les tarifs</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <ol className="relative border-l border-[#F2B544]/30 ml-4 md:ml-8 space-y-10">
            {METHOD_STEPS.map((step) => (
              <li key={step.number} className="relative pl-8 md:pl-12">
                <span className="absolute -left-[21px] top-1 w-10 h-10 rounded-full bg-[#061326] border border-[#F2B544]/60 text-[#FFD879] flex items-center justify-center mono-label text-[11px] shadow-[0_0_22px_rgba(242,181,68,0.25)]">
                  {step.number}
                </span>
                <div className="card-bento p-6 md:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xl md:text-2xl font-bold text-white">{step.title}</h2>
                    <span className="mono-label text-[#F2B544]">{step.duration}</span>
                  </div>
                  <p className="mt-3 text-[14px] md:text-[15px] leading-relaxed text-[#B9C5E3] max-w-3xl">
                    {step.description}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/90">
                    <FileText className="w-3.5 h-3.5 text-[#FFD879]" />
                    Livrable : {step.deliverable}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#030B1E] py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <p className="mono-label text-[#F2B544]">Nos règles de travail</p>
          <h2 className="mt-3 display-section font-bold text-white">Ce qui ne change pas.</h2>
          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            {PRINCIPLES.map((principle) => (
              <article key={principle.title} className="card-bento p-6 flex gap-4">
                <span className="w-10 h-10 rounded-xl bg-[#F2B544]/15 border border-[#F2B544]/45 flex items-center justify-center text-[#FFD879] shrink-0">
                  <principle.icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-white">{principle.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#B9C5E3]">{principle.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
            <OutlineGoldButton href="/trust-center">Consulter le Trust Center</OutlineGoldButton>
          </div>
          <p className="mt-6 text-xs text-[#B9C5E3]/70">
            Une question sur une étape ? <a href="/faq" className="text-[#FFD879] hover:underline">Lire la FAQ</a>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
