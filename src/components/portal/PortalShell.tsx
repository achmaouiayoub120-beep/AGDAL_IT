"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  ChevronDown,
  FileCheck2,
  FileText,
  Headphones,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Settings,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import type { PortalNotification } from "@/lib/mock/portal-data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Tableau de bord", href: "/espace-client", icon: LayoutDashboard },
  { label: "Mes Tickets", href: "/espace-client/tickets", icon: MessageSquare },
  { label: "Mes Services", href: "/espace-client/services", icon: Layers },
  { label: "Mes Factures", href: "/espace-client/factures", icon: FileText },
  { label: "Mes Contrats", href: "/espace-client/contrats", icon: FileCheck2 },
  { label: "Rapports & Analyses", href: "/espace-client/rapports", icon: BarChart3 },
  { label: "Paramètres", href: "/espace-client/parametres", icon: Settings },
  { label: "Support", href: "/espace-client/support", icon: Headphones },
];

export function PortalShell({
  userName,
  userRole,
  userAvatar,
  notifications,
  children,
}: {
  userName: string;
  userRole: string;
  userAvatar: string;
  notifications: PortalNotification[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadCount, setUnreadCount] = useState(
    notifications.filter((n) => n.unread).length
  );

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/espace-client/login");
    router.refresh();
  }

  const quickSearchMatches =
    searchQuery.trim().length > 1
      ? [
          { label: "Ticket #TK-2026-1247 — Connexion VPN", href: "/espace-client/tickets" },
          { label: "Ticket #TK-2026-1246 — Migration Cloud", href: "/espace-client/tickets" },
          { label: "Facture #FAC-2026-148 — En attente", href: "/espace-client/factures" },
          { label: "Service BabScan — Diagnostic sécurité", href: "/espace-client/services" },
          { label: "Service BabInfra — Cloud & Infrastructure", href: "/espace-client/services" },
        ].filter((item) =>
          item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
        )
      : [];

  return (
    <div className="min-h-screen bg-[#000C1F] text-white flex">
      {/* LEFT SIDEBAR (250px fixed on desktop) */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-[250px] bg-[#010E23] border-r border-[#D6A849]/25 flex flex-col justify-between transition-transform duration-200 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 space-y-5 overflow-y-auto">
          <div className="flex items-center justify-between">
            <BrandLogo size="sm" href="/espace-client" />
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/70 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Menu Espace Client" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/espace-client"
                  ? pathname === "/espace-client"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3.5 py-2.5 rounded-full text-[13.5px] font-medium transition-all",
                    active
                      ? "bg-gradient-to-r from-[#FFD879] via-[#F2B544] to-[#D9932A] text-[#0A1230] font-semibold shadow-[0_6px_20px_rgba(242,181,68,0.35)]"
                      : "text-[#D7E0F1]/90 hover:bg-white/5 hover:text-[#FFD879]"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0",
                      active ? "text-[#0A1230]" : "text-[#F2B544]"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Support Helper Card */}
          <div className="glass-card p-3.5 space-y-2 border-[#F2B544]/35">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Headphones className="w-4 h-4 text-[#F2B544]" />
              <span>Besoin d&apos;aide ?</span>
            </div>
            <p className="text-[11px] text-[#B9C5E3] leading-relaxed">
              Notre équipe répond selon les délais contractuels de votre formule
              (4 h ouvrées Essentiel, 1 h Premium).
            </p>
            <Link
              href="/espace-client/support"
              className="btn-gold w-full py-2 px-3 text-[11.5px] inline-flex items-center justify-center gap-1.5"
            >
              <span>Contacter le support</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Kasbah Illustration */}
        <div className="relative h-24 w-full overflow-hidden border-t border-[#D6A849]/20 shrink-0">
          <Image
            src="/assets/bg-kasbah-dusk.jpg"
            alt=""
            fill
            className="object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#010E23]/60 via-transparent to-[#010E23]" />
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MAIN SHELL */}
      <div className="flex-1 lg:pl-[250px] flex flex-col min-w-0">
        {/* TOPBAR */}
        <header className="h-[72px] px-4 md:px-7 border-b border-white/10 bg-[#010B1C]/90 backdrop-blur-md flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 flex-1 max-w-xl relative">
            <button
              type="button"
              aria-label="Ouvrir le menu latéral"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center text-white"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#B9C5E3] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un service, un ticket..."
                aria-label="Rechercher dans votre espace client"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#061326] border border-white/15 text-xs md:text-sm text-white placeholder:text-[#B9C5E3]/70 focus:outline-none focus:border-[#F2B544]"
              />
              {quickSearchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 glass-card p-2 z-30 border-[#F2B544]/40">
                  {quickSearchMatches.map((m) => (
                    <Link
                      key={m.label}
                      href={m.href}
                      onClick={() => setSearchQuery("")}
                      className="block px-3 py-2 rounded-lg text-xs text-white hover:bg-[#F2B544]/15"
                    >
                      {m.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 md:gap-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F2B544]/60 bg-[#061326] text-xs font-medium text-[#FFD879] hover:bg-[#F2B544]/15 hover:border-[#FFD879] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Retour au site</span>
              <span className="sm:hidden">Site</span>
            </Link>

            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/40 text-[10.5px] text-[#5BB8FF] whitespace-nowrap">
              <span className="hidden md:inline">Pré-création — aucun contrat actif pour le moment</span>
              <span className="md:hidden">Pré-création</span>
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="relative w-10 h-10 rounded-full border border-white/15 bg-[#061326] flex items-center justify-center text-white hover:border-[#F2B544] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 glass-card p-3 z-40 border-[#F2B544]/35 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="text-xs font-semibold text-white">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={() => setUnreadCount(0)}
                      className="text-[11px] text-[#F2B544] hover:underline cursor-pointer"
                    >
                      Tout marquer lu
                    </button>
                  </div>
                  {notifications.map((n) => (
                    <div key={n.id} className="p-2 rounded-lg bg-white/5 text-xs space-y-0.5">
                      <div className="font-semibold text-white">{n.title}</div>
                      <div className="text-[#B9C5E3] text-[11px]">{n.detail}</div>
                      <div className="text-[10px] text-[#F2B544]">{n.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#F2B544] grid place-items-center bg-[#0A1930] text-xs font-bold text-[#FFD879]">
                  {userAvatar ? (
                    <Image
                      src={userAvatar}
                      alt={userName}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span aria-hidden="true">
                      {userName.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </span>
                  )}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-xs font-semibold text-white">{userName}</div>
                  <div className="text-[10.5px] text-[#B9C5E3]">{userRole}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#B9C5E3]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 glass-card p-1.5 z-40 border-[#F2B544]/35">
                  <Link
                    href="/espace-client/parametres"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white hover:bg-white/10"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#F2B544]" />
                    <span>Profil &amp; Paramètres</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-red-300 hover:bg-red-500/10 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 p-4 md:px-6 md:py-3.5 space-y-3.5">{children}</main>

        {/* PORTAL FOOTER */}
        <footer className="px-6 py-2.5 border-t border-white/10 bg-[#010917] flex flex-col md:flex-row items-center justify-between gap-3 text-[11.5px] text-[#B9C5E3]">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" showTagline={false} href="/" />
            <span className="text-white/25">|</span>
            <span className="italic">La confiance comme infrastructure.</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/conditions" className="hover:text-white">
              Conditions d&apos;utilisation
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/confidentialite" className="hover:text-white">
              Politique de confidentialité
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/espace-client/support" className="hover:text-white">
              Support
            </Link>
          </div>

          <p className="font-script text-lg text-white">
            — Ensemble, construisons un avenir numérique{" "}
            <span className="text-[#FFD879]">sécurisé.</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
