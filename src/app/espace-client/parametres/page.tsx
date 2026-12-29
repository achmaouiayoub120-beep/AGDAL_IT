import type { Metadata } from "next";
import { requirePortalContext } from "@/lib/portal-server";
import { SettingsClient } from "@/components/portal/SettingsClient";

export const metadata: Metadata = {
  title: "Paramètres — Espace client",
};

export default async function ParametresPage() {
  const { session, snapshot } = await requirePortalContext();
  return (
    <SettingsClient
      user={{
        name: session.name,
        roleLabel: session.roleLabel,
        role: session.role,
        avatar: snapshot.user.avatar,
        company: snapshot.user.company,
        email: session.email,
        phone: snapshot.user.phone,
        emailNotifications: snapshot.user.emailNotifications,
        securityAlerts: snapshot.user.securityAlerts,
      }}
      notifications={snapshot.notifications}
    />
  );
}
