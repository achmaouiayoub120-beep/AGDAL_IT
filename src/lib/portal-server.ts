import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/session";
import { portalRepository } from "@/lib/repositories/portal-repo";

export async function requirePortalContext() {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/espace-client/login");
  }
  const snapshot = portalRepository.getDashboardSnapshot(session);
  return {
    session,
    snapshot,
  };
}
