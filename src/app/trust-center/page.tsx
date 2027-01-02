import type { Metadata } from "next";
import { CalendarClock, CheckCircle2, CircleDashed, ShieldAlert } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton } from "@/components/ui/Primitives";
import { TRUST_ITEMS, TRUST_NON_CLAIMS } from "@/content/v2";

export const metadata: Metadata = {
  title: "Trust Center",
  description:
    "Ce qu'AGDAL IT a déjà mis en place, ce qui est en cours et ce qui reste planifié — sans surpromesse.",
  alternates: { canonical: "/trust-center" },
};

const STATUS_STYLES: Record<string, string> = {
  "En place": "border-[#25B26B]/55 bg-[#25B26B]/12 text-[#8FF0C0]",
  "En cours": "border-[#F2B544]/55 bg-[#F2B544]/12 text-[#FFD879]",
  "Planifié": "border-white/18 bg-white/[0.04] text-[#B9C5E3]",
};

export default function TrustCenterPage() {
  const groups = [
    { label: "En place", items: TRUST_ITEMS.filter((item) => item.status === "En place") },
    { label: "En cours", items: TRUST_ITEMS.filter((item) => item.status === "En cours") },
    { label: "Planifié", items: TRUST_ITEMS.filter((item) => item.status === "Planifié") },
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow="Trust Center"
        title="Ce que nous avons fait. Ce qu'il reste à faire."
        highlightWords={["fait.", "faire."]}
        description="La confiance ne se décrète pas : elle se documente. Voici l'état réel de nos engagements, y compris ceux qui ne sont pas encore terminés."
        meta="Dernière revue : 1er janvier 2027. HTTPS et en-têtes de sécurité vérifiés sur le site en ligne à cette date. Cette page est mise à jour à chaque évolution significative."
      >
        <GoldButton href="/contact">Poser une question</GoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 space-y-10">
          {groups.map((group) => (
            <div key={group.label}>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-white">{group.label}</h2>
                <span className="mono-label text-[#B9C5E3]">{group.items.length} élément{group.items.length > 1 ? "s" : ""}</span>
                <span className="flex-1 h-px bg-white/10" aria-hidden="true" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {group.items.map((item) => {
                  const Icon =
                    item.status === "En place"
                      ? CheckCircle2
                      : item.status === "En cours"
                        ? CircleDashed
                        : CalendarClock;
                  return (
                    <article key={item.label} className="card-bento p-5 flex gap-3.5">
                      <Icon
                        className={`w-5 h-5 mt-0.5 shrink-0 ${
                          item.status === "En place"
                            ? "text-[#8FF0C0]"
                            : item.status === "En cours"
                              ? "text-[#FFD879]"
                              : "text-[#B9C5E3]"
                        }`}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[15px] font-semibold text-white">{item.label}</h3>
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${STATUS_STYLES[item.status]}`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#B9C5E3]">{item.detail}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-[#FF6B6B]/35 bg-[#2A0B12]/40 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-[#FF9A9A]" />
              <h2 className="text-lg md:text-xl font-bold text-white">Ce que nous ne revendiquons pas</h2>
            </div>
            <ul className="mt-4 space-y-2.5">
              {TRUST_NON_CLAIMS.map((claim) => (
                <li key={claim} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#E6ECF8]">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF9A9A] shrink-0" aria-hidden="true" />
                  <span>{claim}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#B9C5E3]/75">
              Un doute sur une affirmation ? Écrivez-nous : nous corrigeons publiquement ce qui doit l&apos;être.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
