import type { Metadata } from "next";
import { requirePortalContext } from "@/lib/portal-server";
import { TicketsClient } from "@/components/portal/TicketsClient";

export const metadata: Metadata = {
  title: "Mes tickets — Espace client",
};

export default async function TicketsPage() {
  const { session, snapshot } = await requirePortalContext();
  return (
    <TicketsClient
      user={{
        name: session.name,
        roleLabel: session.roleLabel,
        role: session.role,
        avatar: snapshot.user.avatar,
      }}
      notifications={snapshot.notifications}
      initialTickets={snapshot.tickets}
    />
  );
}
