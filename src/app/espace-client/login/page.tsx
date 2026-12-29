import { redirect } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { LoginClient } from "@/components/portal/LoginClient";
import { getCurrentSession } from "@/lib/auth/session";
import { isPortalConfigured } from "@/lib/auth/users";

/**
 * Connexion réelle Espace Client (comptes env serveur, hash scrypt).
 * Sans AUTH_SECRET + PORTAL_USERS_JSON configurés, la page affiche un
 * message honnête de configuration requise — aucun faux accès.
 */
export default async function LoginPage() {
  const session = await getCurrentSession();
  if (session) redirect("/espace-client");
  return (
    <SiteShell>
      <LoginClient configured={isPortalConfigured()} />
    </SiteShell>
  );
}
