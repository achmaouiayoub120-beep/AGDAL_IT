import type { Metadata } from "next";
import { headers } from "next/headers";
import { ChevronDown } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { FAQ_ITEMS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description:
    "Scan gratuit, délais de support, traitement des données, paiement BabInfra, labels et qualifications : les réponses claires aux questions fréquentes.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <SiteShell>
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        eyebrow="Questions fréquentes"
        title="Des réponses directes, sans jargon."
        highlightWords={["directes,", "jargon."]}
        description="Nous préférons dire ce que nous faisons, ce que nous ne faisons pas encore et ce qui reste à confirmer. Si votre question n'est pas ici, écrivez-nous."
      >
        <GoldButton href="/contact">Poser une question</GoldButton>
        <OutlineGoldButton href="/chiffres-cles">Voir nos repères sourcés</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={item.question}
                className="group card-bento p-0 overflow-hidden open:border-[#F2B544]/55"
                open={index === 0}
              >
                <summary className="list-none cursor-pointer px-5 md:px-6 py-5 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFD879]">
                  <span className="flex items-start gap-3">
                    <span className="mono-label text-[#F2B544] mt-1">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-[15px] md:text-base font-semibold text-white">{item.question}</span>
                  </span>
                  <ChevronDown className="w-4 h-4 text-[#F2B544] shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="px-5 md:px-6 pb-5 pl-[3.25rem] md:pl-[3.75rem]">
                  <p className="text-[14px] leading-relaxed text-[#B9C5E3]">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-10 card-bento p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Votre situation est particulière ?</h2>
              <p className="mt-1 text-sm text-[#B9C5E3]">Parlons-en 30 minutes, sans engagement.</p>
            </div>
            <GoldButton href="/contact">Nous écrire</GoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
