import type { Metadata } from "next";
import { CheckCircle2, AlertTriangle, ExternalLink, FileText } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { SOURCES } from "@/content/sources";

export const metadata: Metadata = {
  title: "Sources & références",
  description:
    "Toutes les sources citées par AGDAL IT : référentiels cyber, données de marché, rapport de projet 2026–2027 et appels d'offres BidTender et Marché Facile.",
  alternates: { canonical: "/sources" },
};

export default function SourcesPage() {
  const verified = SOURCES.filter((source) => source.verified);
  const pending = SOURCES.filter((source) => !source.verified);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Sources & références"
        title="Chaque chiffre a une origine."
        highlightWords={["origine."]}
        description="Retrouvez ici les références utilisées sur le site et dans le rapport de projet 2026–2027. Les références non encore vérifiées sont signalées comme telles, sans être masquées. 20 à 25 entretiens avec des entreprises sont prévus en 2027."
        meta="Les chiffres marqués « ordre de grandeur » sont des estimations, pas des données officielles. Une source non vérifiée ne doit pas être présentée comme une preuve."
      />

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 space-y-12">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Références vérifiées</h2>
            <div className="mt-4 space-y-3">
              {verified.map((source) => (
                <article
                  key={source.id}
                  id={source.id}
                  className="card-bento p-5 md:p-6 scroll-mt-28"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mono-label rounded-full border border-[#F2B544]/45 bg-[#F2B544]/10 px-2.5 py-1 text-[#FFD879] shrink-0">
                        {source.id}
                      </span>
                      <div>
                        <h3 className="text-[15px] md:text-base font-semibold text-white">{source.title}</h3>
                        <p className="mt-1 text-xs text-[#B9C5E3]">
                          {source.publisher} · {source.year}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#8FF0C0]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Vérifiée
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#B9C5E3]">{source.scope}</p>
                  {source.url && (
                    <a
                      href={source.url}
                      target={source.url.startsWith("http") ? "_blank" : undefined}
                      rel={source.url.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#FFD879] hover:underline"
                    >
                      {source.url.startsWith("http") ? (
                        <ExternalLink className="w-3.5 h-3.5" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                      {source.url.startsWith("http") ? "Consulter la source" : "Ouvrir le document"}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#FFD879]" />
              <h2 className="text-xl md:text-2xl font-bold text-white">À confirmer avant publication</h2>
            </div>
            <p className="mt-2 text-sm text-[#B9C5E3] max-w-2xl">
              Ces références proviennent du rapport de projet, de la presse ou de plateformes d&apos;appels d&apos;offres et n&apos;ont pas encore été contre-vérifiées sur leur source primaire.
            </p>
            <div className="mt-4 space-y-3">
              {pending.map((source) => (
                <article
                  key={source.id}
                  id={source.id}
                  className="rounded-2xl border border-[#F2B544]/25 bg-[#F2B544]/[0.04] p-5 md:p-6 scroll-mt-28"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mono-label rounded-full border border-white/20 bg-white/[0.04] px-2.5 py-1 text-[#B9C5E3] shrink-0">
                        {source.id}
                      </span>
                      <div>
                        <h3 className="text-[15px] md:text-base font-semibold text-white">{source.title}</h3>
                        <p className="mt-1 text-xs text-[#B9C5E3]">
                          {source.publisher} · {source.year}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#FFD879]">
                      <AlertTriangle className="w-3.5 h-3.5" /> À confirmer
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#B9C5E3]">{source.scope}</p>
                  {source.url && (
                    <a
                      href={source.url}
                      target={source.url.startsWith("http") ? "_blank" : undefined}
                      rel={source.url.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#FFD879] hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Référence à vérifier
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
