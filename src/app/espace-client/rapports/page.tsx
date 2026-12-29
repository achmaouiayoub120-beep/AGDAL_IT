import type { Metadata } from "next";
import { BarChart3, Download, FileText } from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { AnalyticsChart } from "@/components/portal/AnalyticsChart";
import { requirePortalContext } from "@/lib/portal-server";

export const metadata: Metadata = {
  title: "Rapports & analyses — Espace client",
};

export default async function RapportsPage() {
  const { session, snapshot } = await requirePortalContext();

  return (
    <PortalShell
      userName={session.name}
      userRole={session.roleLabel}
      userRoleType={session.role}
      userAvatar={snapshot.user.avatar}
      notifications={snapshot.notifications}
    >
      <div>
        <h1 className="portal-h1">{session.role === "admin" ? "Rapports & analyses" : "Mes rapports"}</h1>
        <p className="text-xs text-[#B9C5E3]">
          Rapports BabScan, certificats de test de restauration et éditions du Bulletin du Gardien.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5">
          <AnalyticsChart data={snapshot.analytics} />
        </div>

        <div className="lg:col-span-7 space-y-3">
          {snapshot.reports.length === 0 && (
            <div className="portal-card p-5"><div className="portal-empty">
              <span className="p-ico"><BarChart3 className="w-[18px] h-[18px]" /></span>
              <div><p className="text-sm font-semibold">Aucun rapport pour le moment</p>
              <p className="text-xs portal-muted leading-relaxed mt-0.5">Votre premier rapport BabScan, avec indice de résilience /100 et limites explicites, apparaîtra ici.</p></div>
            </div></div>
          )}
          {snapshot.reports.map((rep) => (
            <div
              key={rep.id}
              className="glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="icon-tile w-10 h-10 flex items-center justify-center text-[#F2B544] shrink-0">
                  {rep.category === "BabScan" ? (
                    <BarChart3 className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#F2B544]">
                    <span>{rep.category}</span>
                    <span>•</span>
                    <span>{rep.date}</span>
                    {rep.score !== undefined && (
                      <span className="px-2 py-0.5 rounded-full bg-[#25B26B]/20 text-[#34D399] font-semibold">
                        Indice {rep.score}/100
                      </span>
                    )}
                  </div>
                  <h2 className="text-sm font-bold text-white mt-0.5">{rep.title}</h2>
                  <p className="text-xs text-[#B9C5E3] mt-1">{rep.summary}</p>
                </div>
              </div>

              <a
                href={`/api/portal/reports/${rep.id}/pdf`}
                className="btn-gold px-4 py-2 text-xs inline-flex items-center gap-1.5 shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
