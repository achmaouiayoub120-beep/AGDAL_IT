"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft, BarChart3, Bell, ChevronDown, FileCheck2, FileText, Headphones,
  Layers, LayoutDashboard, LogOut, Menu, MessageSquare, Search, Settings, X,
} from "lucide-react";
import type { PortalNotification } from "@/lib/mock/portal-data";
import { cn } from "@/lib/utils";

const NAV_CLIENT = [
  { label: "Tableau de bord", href: "/espace-client", icon: LayoutDashboard },
  { label: "Mes tickets", href: "/espace-client/tickets", icon: MessageSquare },
  { label: "Mes services", href: "/espace-client/services", icon: Layers },
  { label: "Mes factures", href: "/espace-client/factures", icon: FileText },
  { label: "Mes contrats", href: "/espace-client/contrats", icon: FileCheck2 },
  { label: "Mes rapports", href: "/espace-client/rapports", icon: BarChart3 },
  { label: "Paramètres", href: "/espace-client/parametres", icon: Settings },
  { label: "Support", href: "/espace-client/support", icon: Headphones },
];
const NAV_ADMIN = [
  { label: "Supervision", href: "/espace-client", icon: LayoutDashboard },
  { label: "Tickets — tous comptes", href: "/espace-client/tickets", icon: MessageSquare },
  { label: "Offres & services", href: "/espace-client/services", icon: Layers },
  { label: "Factures", href: "/espace-client/factures", icon: FileText },
  { label: "Contrats", href: "/espace-client/contrats", icon: FileCheck2 },
  { label: "Rapports & analyses", href: "/espace-client/rapports", icon: BarChart3 },
  { label: "Paramètres", href: "/espace-client/parametres", icon: Settings },
  { label: "Actions support", href: "/espace-client/support", icon: Headphones },
];

/* Recherche honnête : uniquement les pages réelles du portail,
   aucun ticket/facture fictif. */
const SEARCH_EXTRA = [
  { label: "BabScan — pré-diagnostic gratuit", href: "/solutions/babscan" },
  { label: "Contact direct", href: "/contact" },
  { label: "Tarifs", href: "/tarifs" },
];

export function PortalShell({ userName, userRole, userRoleType = "client", userAvatar, notifications, children }: {
  userName: string; userRole: string; userRoleType?: "admin" | "client"; userAvatar: string;
  notifications: PortalNotification[]; children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadCount, setUnreadCount] = useState(notifications.filter((n) => n.unread).length);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/espace-client/login");
    router.refresh();
  }

  const isAdmin = userRoleType === "admin";
  const navItems = isAdmin ? NAV_ADMIN : NAV_CLIENT;
  const searchIndex = [...navItems.map((i) => ({ label: i.label, href: i.href })), ...SEARCH_EXTRA];
  const matches = searchQuery.trim().length > 1
    ? searchIndex.filter((i) => i.label.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : [];
  const initials = userName.split(" ").map((w) => w[0]).slice(0, 2).join("");

  return (
    <div className="portal min-h-screen flex">
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-[264px] flex flex-col transition-transform duration-200 lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full")}
        style={{ background: "linear-gradient(180deg,#04102A 0%,#020B1C 100%)", borderRight: "1px solid rgba(214,168,73,.3)" }}>
        <div className="p-5 pb-4 flex items-start justify-between gap-3">
          <Link href="/espace-client" className="flex items-center gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded-lg">
            <Image src="/assets/shield-official.png" alt="Bouclier AGDAL IT" width={38} height={47} className="object-contain shrink-0" />
            <span className="min-w-0">
              <span className="block text-[17px] font-bold tracking-tight leading-tight" style={{ color: "#F5F7FA" }}>AGDAL <span className="gold-text">IT</span></span>
              <span className="block text-[10.5px] italic leading-snug" style={{ color: "#C3CFE8" }}>La confiance comme infrastructure.</span>
            </span>
          </Link>
          <button type="button" aria-label="Fermer le menu" onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/80 hover:text-white shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pb-3">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide"
            style={isAdmin
              ? { background: "linear-gradient(90deg,#FFD879,#F2B544)", color: "#0A1230" }
              : { background: "rgba(255,255,255,.08)", border: "1px solid rgba(214,168,73,.45)", color: "#FFD879" }}>
            {isAdmin ? "◆ ADMIN / RESPONSABLE" : "● ESPACE CLIENT"}
          </span>
        </div>
        <nav aria-label="Menu Espace Client" className="portal-nav px-3 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/espace-client" ? pathname === "/espace-client" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} data-active={active} aria-current={active ? "page" : undefined}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-3.5 min-h-[44px] rounded-xl text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]">
                <Icon className="w-[18px] h-[18px] shrink-0" style={{ color: active ? "#0A1230" : "#F2B544" }} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="rounded-2xl p-4 space-y-2" style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(214,168,73,.35)" }}>
            <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "#F5F7FA" }}>
              <Headphones className="w-4 h-4" style={{ color: "#F2B544" }} /> {isAdmin ? "Supervision support" : "Besoin d\u2019aide ?"}
            </div>
            <p className="text-[11.5px] leading-relaxed" style={{ color: "#C3CFE8" }}>
              {isAdmin ? "Traitez les tickets de tous les comptes et suivez les demandes entrantes." : "Prise en charge visée selon votre formule : 8 h ouvrées Essentiel, 4 h Pro, 2 h Premium, lundi–vendredi 9 h – 18 h."}
            </p>
            <Link href="/espace-client/support" className="btn-gold w-full min-h-[40px] px-3 text-xs inline-flex items-center justify-center">
              {isAdmin ? "Ouvrir les actions support" : "Contacter le support"}
            </Link>
          </div>
          <p className="mt-4 text-center text-[10.5px] tracking-[.18em] uppercase" style={{ color: "#8FA3C8" }}>
            Axe Tanger–Casablanca–El Jadida
          </p>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 lg:pl-[264px] flex flex-col min-w-0">
        <header className="sticky top-0 z-20 backdrop-blur-md" style={{ background: "color-mix(in srgb, var(--p-bg) 88%, transparent)", borderBottom: "1px solid var(--p-border)" }}>
          <div className="px-4 md:px-7 min-h-[68px] flex items-center gap-3">
            <button type="button" aria-label="Ouvrir le menu" onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-11 h-11 rounded-xl grid place-items-center shrink-0" style={{ border: "1px solid var(--p-border)", color: "var(--p-text)" }}>
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative flex-1 max-w-md hidden sm:block">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 portal-muted" />
              <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher…" aria-label="Rechercher dans votre espace client"
                className="w-full min-h-[44px] pl-10 pr-4 rounded-full text-sm focus:outline-none"
                style={{ background: "var(--p-chip)", border: "1px solid var(--p-border)", color: "var(--p-text)" }} />
              {matches.length > 0 && (
                <div className="portal-card absolute left-0 right-0 top-full mt-2 p-2 z-30">
                  {matches.map((m) => (
                    <Link key={m.label} href={m.href} onClick={() => setSearchQuery("")}
                      className="block px-3 py-2.5 rounded-lg text-sm hover:opacity-80" style={{ color: "var(--p-text)" }}>{m.label}</Link>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2.5 ml-auto">
              <span className="hidden xl:inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap"
                style={{ background: "var(--p-chip)", border: "1px solid var(--p-border)", color: "var(--p-accent-ink)" }}>
                Pré-création — aucun contrat actif
              </span>
              <Link href="/" className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2"
                style={{ border: "1px solid var(--p-border)", color: "var(--p-text)" }}>
                <ArrowLeft className="w-3.5 h-3.5" /><span className="hidden sm:inline">Retour au site</span>
              </Link>
              <div className="relative">
                <button type="button" aria-label="Notifications" onClick={() => { setNotifOpen((v) => !v); setProfileOpen(false); }}
                  className="relative w-11 h-11 rounded-full grid place-items-center" style={{ border: "1px solid var(--p-border)", color: "var(--p-text)" }}>
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold grid place-items-center">{unreadCount}</span>}
                </button>
                {notifOpen && (
                  <div className="portal-card absolute right-0 mt-2 w-[min(20rem,85vw)] p-3 z-40 space-y-2">
                    <div className="flex items-center justify-between pb-2" style={{ borderBottom: "1px solid var(--p-border)" }}>
                      <span className="text-xs font-semibold">Notifications</span>
                      <button type="button" onClick={() => setUnreadCount(0)} className="text-[11px] portal-accent hover:underline">Tout marquer lu</button>
                    </div>
                    {notifications.length === 0
                      ? <p className="text-xs portal-muted py-2">Aucune notification pour le moment.</p>
                      : notifications.map((n) => (
                        <div key={n.id} className="p-2 rounded-lg text-xs space-y-0.5" style={{ background: "var(--p-chip)" }}>
                          <div className="font-semibold">{n.title}</div>
                          <div className="portal-muted text-[11px]">{n.detail}</div>
                          <div className="text-[10px] portal-accent">{n.time}</div>
                        </div>))}
                  </div>
                )}
              </div>
              <div className="relative">
                <button type="button" onClick={() => { setProfileOpen((v) => !v); setNotifOpen(false); }}
                  className="flex items-center gap-2.5 pl-1.5 pr-2 min-h-[44px] rounded-full">
                  <span className="relative w-9 h-9 rounded-full overflow-hidden grid place-items-center text-xs font-bold shrink-0"
                    style={{ border: "1.5px solid #F2B544", background: "#0A1930", color: "#FFD879" }}>
                    {userAvatar ? <Image src={userAvatar} alt={userName} fill className="object-cover" /> : <span aria-hidden="true">{initials}</span>}
                  </span>
                  <span className="hidden md:block text-left leading-tight">
                    <span className="block text-xs font-semibold" style={{ color: "var(--p-text)" }}>{userName}</span>
                    <span className="block text-[10.5px] portal-muted">{userRole}</span>
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 portal-muted" />
                </button>
                {profileOpen && (
                  <div className="portal-card absolute right-0 mt-2 w-52 p-1.5 z-40">
                    <Link href="/espace-client/parametres" onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs" style={{ color: "var(--p-text)" }}>
                      <Settings className="w-3.5 h-3.5 portal-accent" /> Profil &amp; paramètres
                    </Link>
                    <button type="button" onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs text-red-500">
                      <LogOut className="w-3.5 h-3.5" /> Déconnexion
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-7 py-5 space-y-5">{children}</main>

        <footer className="px-4 md:px-7 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[11.5px] portal-muted"
          style={{ borderTop: "1px solid var(--p-border)" }}>
          <span><strong style={{ color: "var(--p-text)" }}>AGDAL IT</strong> — La confiance comme infrastructure. <span className="opacity-70">(projet en pré-création)</span></span>
          <span className="flex gap-4">
            <Link href="/conditions" className="hover:underline">Conditions</Link>
            <Link href="/confidentialite" className="hover:underline">Confidentialité</Link>
            <Link href="/espace-client/support" className="hover:underline">Support</Link>
          </span>
        </footer>
      </div>
    </div>
  );
}
