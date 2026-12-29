import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentSession } from "@/lib/auth/session";
import { portalRepository } from "@/lib/repositories/portal-repo";
import { DashboardClient } from "@/components/portal/DashboardClient";

export const metadata: Metadata = {
  title: "Tableau de bord — Espace client",
};

export default async function ClientDashboardPage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/espace-client/login");
  }

  const snapshot = portalRepository.getDashboardSnapshot(session);

  return (
    <DashboardClient
      user={{
        name: session.name,
        roleLabel: session.roleLabel,
        role: session.role,
        avatar: snapshot.user.avatar,
      }}
      tickets={snapshot.tickets}
      services={snapshot.services}
      invoices={snapshot.invoices}
      notifications={snapshot.notifications}
      analytics={snapshot.analytics}
      announcement={snapshot.announcements[0] ?? null}
      accounts={snapshot.accounts}
      demandes={snapshot.demandes}
    />
  );
}
