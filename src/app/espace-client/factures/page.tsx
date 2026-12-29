import type { Metadata } from "next";
import { Download, FileText, Info } from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { requirePortalContext } from "@/lib/portal-server";

export const metadata: Metadata = {
  title: "Mes factures — Espace client",
};

export default async function FacturesPage() {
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
        <h1 className="portal-h1">{session.role === "admin" ? "Factures" : "Mes factures"}</h1>
        <p className="text-xs text-[#B9C5E3]">
          Historique des factures et téléchargement des justificatifs PDF.
        </p>
      </div>

      <div className="glass-card p-4 border-[#168BFF]/35 flex items-center gap-3 text-xs text-[#B9C5E3]">
        <Info className="w-4 h-4 text-[#5BB8FF] shrink-0" />
        <span>
          Le paiement en ligne par carte ou virement automatisé sera activé dès connexion d&apos;un prestataire de paiement agréé (CMI / passerelle marocaine).
        </span>
      </div>

      {snapshot.invoices.length === 0 ? (
        <div className="portal-card p-5"><div className="portal-empty">
          <span className="p-ico"><FileText className="w-[18px] h-[18px]" /></span>
          <div><p className="text-sm font-semibold">Aucune facture</p>
          <p className="text-xs portal-muted leading-relaxed mt-0.5">Aucun contrat actif en pré-création : vos factures et justificatifs PDF apparaîtront ici dès la première prestation.</p></div>
        </div></div>
      ) : (
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm">
            <thead className="bg-white/5 text-[#FFD879] text-xs uppercase">
              <tr>
                <th className="px-5 py-3.5">Numéro</th>
                <th className="px-5 py-3.5">Objet</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Montant HT</th>
                <th className="px-5 py-3.5">Statut</th>
                <th className="px-5 py-3.5 text-right">PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {snapshot.invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/[0.03]">
                  <td className="px-5 py-4 font-semibold text-white whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#F2B544]" />
                      {inv.number}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#D7E0F1]">{inv.label}</td>
                  <td className="px-5 py-4 text-[#B9C5E3] whitespace-nowrap">{inv.date}</td>
                  <td className="px-5 py-4 font-semibold text-white whitespace-nowrap">
                    {inv.amountDh.toLocaleString("fr-FR")} DH
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={
                        inv.status === "Payée"
                          ? "px-2.5 py-1 rounded-full bg-[#25B26B]/20 text-[#34D399] text-[11px] font-semibold"
                          : "px-2.5 py-1 rounded-full bg-[#F59E0B]/20 text-[#FBBF24] text-[11px] font-semibold"
                      }
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <a
                      href={`/api/portal/invoices/${inv.id}/pdf`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFD879] hover:underline"
                    >
                      <Download className="w-4 h-4" />
                      <span>Télécharger</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}
    </PortalShell>
  );
}
