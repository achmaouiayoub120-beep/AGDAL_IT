import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, FileCheck2, Shield } from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { requirePortalContext } from "@/lib/portal-server";

export const metadata: Metadata = {
  title: "Mes contrats — Espace client",
};

export default async function ContratsPage() {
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
        <h1 className="portal-h1">{session.role === "admin" ? "Contrats" : "Mes contrats"}</h1>
        <p className="text-xs text-[#B9C5E3]">
          Suivi de vos engagements contractuels, périmètres et dates de validité.
        </p>
      </div>

      {snapshot.contracts.length === 0 && (
        <div className="portal-card p-5"><div className="portal-empty">
          <span className="p-ico"><FileCheck2 className="w-[18px] h-[18px]" /></span>
          <div><p className="text-sm font-semibold">Aucun contrat pour le moment</p>
          <p className="text-xs portal-muted leading-relaxed mt-0.5">Projet en pré-création et validation académique : aucun engagement n&apos;est simulé. Votre contrat apparaîtra ici après signature.</p></div>
        </div></div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {snapshot.contracts.map((ctr) => (
          <div key={ctr.id} className="glass-card p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="icon-tile w-11 h-11 flex items-center justify-center text-[#F2B544]">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#F2B544] font-semibold">
                    {ctr.reference}
                  </div>
                  <h2 className="text-base font-bold text-white">{ctr.title}</h2>
                </div>
              </div>
              <span
                className={
                  ctr.status === "Actif"
                    ? "px-3 py-1 rounded-full bg-[#25B26B]/20 text-[#34D399] text-[11px] font-semibold"
                    : "px-3 py-1 rounded-full bg-[#F59E0B]/20 text-[#FBBF24] text-[11px] font-semibold"
                }
              >
                {ctr.status}
              </span>
            </div>

            <p className="text-xs text-[#D7E0F1]">{ctr.formula}</p>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-[#B9C5E3] flex items-start gap-2">
              <Shield className="w-4 h-4 text-[#F2B544] shrink-0 mt-0.5" />
              <span>{ctr.slaSummary}</span>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B9C5E3]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#F2B544]" />
                Du {ctr.startDate} au {ctr.endDate}
              </span>
              <Link
                href="/espace-client/support"
                className="text-[#FFD879] hover:underline font-medium"
              >
                Demander une révision →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </PortalShell>
  );
}
