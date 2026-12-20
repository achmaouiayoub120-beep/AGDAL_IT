import type { Metadata } from "next";
import { Download, FileText, ExternalLink } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { DOSSIER_CARDS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Dossier & Business Plan",
  description:
    "Lecture guidée du Business Plan AGDAL IT 2026–2027 : offre, marché, modèle, équipe, objectifs financiers et risques.",
  alternates: { canonical: "/dossier" },
};

export default function DossierPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Dossier"
        title="Le projet, sans filtre."
        highlightWords={["filtre."]}
        description="Huit fiches pour comprendre AGDAL IT en cinq minutes, et le Business Plan complet à consulter ou télécharger."
        meta="Document de travail. Les prévisions sont des objectifs, pas des garanties. Les données de marché non vérifiées sont signalées."
      >
        <GoldButton href="/docs/AGDAL_IT_Business_Plan.pdf" icon={<Download className="w-4 h-4" />}>
          Télécharger le Business Plan
        </GoldButton>
        <OutlineGoldButton href="/presentation">Ouvrir le mode jury</OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DOSSIER_CARDS.map((card) => (
              <article key={card.number} className="card-bento p-6 flex flex-col">
                <span className="mono-label text-[#F2B544]">{card.number}</span>
                <h2 className="mt-2 text-lg font-semibold text-white">{card.title}</h2>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#B9C5E3] flex-1">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[#FFD879] shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 grid lg:grid-cols-[0.8fr_1.2fr] gap-6 items-start">
            <div>
              <p className="mono-label text-[#F2B544]">Document complet</p>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold text-white">Business Plan 2026–2027</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B9C5E3]">
                Le PDF est consultable ci-contre. Vous pouvez aussi l&apos;ouvrir dans un nouvel onglet ou le télécharger pour le partager avec votre comité de lecture.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/docs/AGDAL_IT_Business_Plan.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <ExternalLink className="w-4 h-4" /> Ouvrir dans un onglet
                </a>
                <a
                  href="/docs/AGDAL_IT_Business_Plan.pdf"
                  download
                  className="btn-gold-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <Download className="w-4 h-4" /> Télécharger le PDF
                </a>
              </div>
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <FileText className="w-4 h-4 text-[#FFD879] mt-0.5 shrink-0" />
                <p className="text-xs leading-relaxed text-[#B9C5E3]/85">
                  Format PDF · version de travail 2026–2027. Pour toute citation publique, référez-vous aux fiches de cette page et à la page <a href="/sources" className="text-[#FFD879] hover:underline">Sources</a>.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F2B544]/30 bg-[#03102A] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#061326]">
                <span className="mono-label text-[#B9C5E3]">AGDAL_IT_Business_Plan.pdf</span>
                <a href="/docs/AGDAL_IT_Business_Plan.pdf" className="text-xs text-[#FFD879] hover:underline">
                  Plein écran
                </a>
              </div>
              <iframe
                src="/docs/AGDAL_IT_Business_Plan.pdf#view=FitH"
                title="Business Plan AGDAL IT 2026–2027 (PDF)"
                className="w-full h-[560px] md:h-[680px] bg-[#020817]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
