import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Calendar,
  Cloud,
  GraduationCap,
  Headphones,
  ShieldCheck,
} from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { ChecklistItem } from "@/components/ui/Primitives";
import { requirePortalContext } from "@/lib/portal-server";

export const metadata: Metadata = {
  title: "Mes Services — Espace Client AGDAL IT",
};

const icons = {
  shield: ShieldCheck,
  cloud: Cloud,
  headset: Headphones,
  graduation: GraduationCap,
};

export default async function ServicesPage() {
  const { session, snapshot } = await requirePortalContext();

  return (
    <PortalShell
      userName={session.name}
      userRole={session.roleLabel}
      userAvatar={snapshot.user.avatar}
      notifications={snapshot.notifications}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Mes Services</h1>
          <p className="text-xs text-[#B9C5E3]">
            Vue consolidée de vos abonnements, intégrations et dates d&apos;échéance (données de démonstration).
          </p>
        </div>
        <Link
          href="/contact"
          className="btn-gold px-5 py-2.5 text-xs inline-flex items-center gap-2"
        >
          <span>Faire évoluer mon offre</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {snapshot.services.map((srv) => {
          const Icon = icons[srv.iconType];
          return (
            <div key={srv.id} className="glass-card p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="icon-tile w-12 h-12 flex items-center justify-center text-[#F2B544]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">{srv.name}</h2>
                    <p className="text-xs text-[#B9C5E3]">{srv.plan}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#25B26B]/20 text-[#34D399] border border-[#25B26B]/40">
                  {srv.status}
                </span>
              </div>

              <ul className="space-y-2">
                {srv.coverage.map((c) => (
                  <ChecklistItem key={c}>{c}</ChecklistItem>
                ))}
              </ul>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#B9C5E3]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#F2B544]" />
                  Prochaine revue : {srv.renewalDate}
                </span>
                <Link
                  href={`/solutions/${srv.slug}`}
                  className="text-[#FFD879] hover:underline font-medium"
                >
                  Fiche solution →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </PortalShell>
  );
}
