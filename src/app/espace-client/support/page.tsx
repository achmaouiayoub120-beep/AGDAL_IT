import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Headphones, Mail, Phone } from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { requirePortalContext } from "@/lib/portal-server";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Support — Espace client",
};

export default async function SupportPage() {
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
        <h1 className="portal-h1">{session.role === "admin" ? "Actions support" : "Centre de support"}</h1>
        <p className="text-xs text-[#B9C5E3]">
          Accès direct à votre équipe AGDAL Care et aux ressources d&apos;assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card p-6 space-y-3">
          <Headphones className="w-7 h-7 text-[#F2B544]" />
          <h2 className="text-base font-bold text-white">Ouvrir un ticket</h2>
          <p className="text-xs text-[#B9C5E3]">
            Déclarez un incident ou demandez une intervention planifiée depuis votre suivi de tickets.
          </p>
          <Link
            href="/espace-client/tickets"
            className="btn-gold px-4 py-2 text-xs inline-flex items-center gap-1.5"
          >
            <span>Accéder à Mes Tickets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="glass-card p-6 space-y-3">
          <Phone className="w-7 h-7 text-[#F2B544]" />
          <h2 className="text-base font-bold text-white">Ligne directe</h2>
          <p className="text-xs text-[#B9C5E3]">
            {SITE_CONFIG.contact.hours} — Priorité selon votre formule AGDAL Care.
          </p>
          <div className="space-y-1 text-xs text-white font-medium">
            <div>{SITE_CONFIG.contact.phone}</div>
            <div className="inline-flex items-center gap-1.5 text-[#FFD879]">
              <Mail className="w-3.5 h-3.5" />
              {SITE_CONFIG.contact.email}
            </div>
          </div>
        </div>

        <div className="glass-card p-6 space-y-3">
          <BookOpen className="w-7 h-7 text-[#F2B544]" />
          <h2 className="text-base font-bold text-white">Guides &amp; Bulletin</h2>
          <p className="text-xs text-[#B9C5E3]">
            Consultez nos fiches pratiques cybersécurité, sauvegardes et Cloud.
          </p>
          <Link
            href="/etudes-conseils"
            className="text-xs font-medium text-[#FFD879] hover:underline inline-flex items-center gap-1"
          >
            <span>Consulter les ressources</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </PortalShell>
  );
}
