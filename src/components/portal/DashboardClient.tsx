"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Download,
  FileText,
  GraduationCap,
  Headphones,
  Laptop,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  X,
} from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { AnalyticsChart } from "@/components/portal/AnalyticsChart";
import { GoldButton, ZelligeCorner } from "@/components/ui/Primitives";
import type {
  AnalyticsPoint,
  ClientInvoice,
  ClientService,
  ClientTicket,
  PortalNotification,
} from "@/lib/mock/portal-data";
import { cn } from "@/lib/utils";

interface DashboardProps {
  user: { name: string; roleLabel: string; avatar: string };
  tickets: ClientTicket[];
  services: ClientService[];
  invoices: ClientInvoice[];
  notifications: PortalNotification[];
  analytics: AnalyticsPoint[];
  announcement: {
    id: string;
    title: string;
    date: string;
    excerpt: string;
    image: string;
    href: string;
  } | null;
}

const ticketIcons = {
  laptop: Laptop,
  cloud: Cloud,
  shield: ShieldCheck,
  headset: Headphones,
};

const serviceIcons = {
  shield: ShieldCheck,
  cloud: Cloud,
  headset: Headphones,
  graduation: GraduationCap,
};

const statusBadgeStyles = {
  Résolu: "bg-[#25B26B]/20 text-[#34D399] border-[#25B26B]/40",
  "En cours": "bg-[#2F7BFF]/20 text-[#60A5FA] border-[#2F7BFF]/40",
  "En attente": "bg-[#F59E0B]/20 text-[#FBBF24] border-[#F59E0B]/40",
};

const dotColors = {
  Résolu: "bg-[#25B26B]",
  "En cours": "bg-[#2F7BFF]",
  "En attente": "bg-[#F59E0B]",
};

export function DashboardClient({
  user,
  tickets,
  services,
  invoices,
  notifications,
  analytics,
  announcement,
}: DashboardProps) {
  const [selectedTicket, setSelectedTicket] = useState<ClientTicket | null>(null);

  const activeServicesCount = services.filter((s) => s.status === "Actif").length;
  const openTicketsCount = tickets.filter((t) => t.status !== "Résolu").length;
  const pendingInvoicesCount = invoices.filter((i) => i.status === "En attente").length;

  return (
    <PortalShell
      userName={user.name}
      userRole={user.roleLabel}
      userAvatar={user.avatar}
      notifications={notifications}
    >
      {/* WELCOME HERO BANNER (ref-08 80-335px) */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D6A849]/35 bg-[#021328] p-5 md:p-6 min-h-[168px] flex flex-col justify-center">
        <Image
          src="/assets/bg-server-room.jpg"
          alt=""
          fill
          priority
          className="object-cover object-right brightness-110 contrast-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #021328 0%, #021328 38%, rgba(2,19,40,0.42) 62%, rgba(2,19,40,0.08) 100%)",
          }}
        />
        <ZelligeCorner position="top-right" className="opacity-45 w-36 h-36 z-0" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-3 max-w-xl">
            <h1 className="text-2xl md:text-[34px] font-bold leading-tight" style={{ color: "#FFFFFF" }}>
              Bienvenue sur votre
              <br />
              <span className="gold-text">Espace Client</span> AGDAL IT
            </h1>
            <p className="text-xs md:text-sm" style={{ color: "rgba(215,224,241,.92)" }}>
              Gérez vos services, suivez vos demandes et restez connecté avec notre équipe.
            </p>
            <div>
              <GoldButton href="/espace-client/services" className="py-2.5 px-5 text-xs md:text-sm">
                Découvrir nos services
              </GoldButton>
            </div>
          </div>

          <p className="font-script text-2xl md:text-[28px] text-right leading-tight" style={{ color: "#FFFFFF" }}>
            Votre partenaire pour une entreprise{" "}
            <span className="text-[#FFD879]">plus sécurisée.</span>
          </p>
        </div>
      </section>

      {/* 4 KPI CARDS (ref-08 337-418px) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-card glass-card-interactive p-4 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="icon-tile w-11 h-11 rounded-[12px] flex items-center justify-center text-[#F2B544]">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <div className="tabular-nums text-2xl font-bold text-white">{activeServicesCount}</div>
              <div className="text-xs text-[#B9C5E3]">Services actifs</div>
            </div>
          </div>
          <span className="text-xs text-[#B9C5E3]">Pré-création</span>
        </div>

        <div className="glass-card glass-card-interactive p-4 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="icon-tile w-11 h-11 rounded-[12px] flex items-center justify-center text-[#F2B544]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="tabular-nums text-2xl font-bold text-white">{openTicketsCount}</div>
              <div className="text-xs text-[#B9C5E3]">Tickets ouverts</div>
            </div>
          </div>
          <span className="tabular-nums text-xs font-semibold text-[#25B26B]">↑ 0</span>
        </div>

        <div className="glass-card glass-card-interactive p-4 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="icon-tile w-11 h-11 rounded-[12px] flex items-center justify-center text-[#F2B544]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="tabular-nums text-2xl font-bold text-white">{pendingInvoicesCount}</div>
              <div className="text-xs text-[#B9C5E3]">Facture en attente</div>
            </div>
          </div>
          <Link
            href="/espace-client/factures"
            className="btn-gold px-3.5 py-1.5 text-xs inline-flex items-center gap-1"
          >
            <span>Voir</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div
          title="Aucun BabScan réalisé pour ce compte pour le moment."
          className="glass-card glass-card-interactive p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="icon-tile w-11 h-11 rounded-[12px] flex items-center justify-center text-[#F2B544]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="tabular-nums text-2xl font-bold text-white">—<span className="text-sm font-semibold text-[#B9C5E3]">/100</span></div>
              <div className="text-xs text-[#B9C5E3]">Indice de résilience (BabScan à réaliser)</div>
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#F2B544]" />
        </div>
      </section>

      {/* MIDDLE ROW: RECENT TICKETS + MY SERVICES */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        {/* Mes Tickets Récents */}
        <div className="xl:col-span-5 glass-card p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="text-[#F2B544]">⚡</span>
              <span>Mes Tickets Récents</span>
            </h2>
            <Link
              href="/espace-client/tickets"
              className="text-xs font-medium text-[#F2B544] hover:underline inline-flex items-center gap-1"
            >
              <span>Voir tous</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3 relative before:content-[''] before:absolute before:left-[14px] before:top-6 before:bottom-6 before:w-[1.5px] before:bg-gradient-to-b before:from-[#25B26B]/60 before:via-[#2F7BFF]/60 before:to-[#F59E0B]/60">
            {tickets.slice(0, 3).map((ticket) => {
              const Icon = ticketIcons[ticket.iconType];
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => setSelectedTicket(ticket)}
                  className="relative z-10 w-full text-left flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-white/5 active:scale-[0.99] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "w-2.5 h-2.5 rounded-full shrink-0 ring-4 ring-[#061326]",
                        dotColors[ticket.status]
                      )}
                    />
                    <div className="w-9 h-9 rounded-xl bg-[#071832] border border-[#168BFF]/35 flex items-center justify-center text-[#5BB8FF] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs md:text-sm font-semibold text-white truncate">
                        {ticket.title}
                      </div>
                      <div className="text-[11px] text-[#B9C5E3] truncate">
                        Ticket {ticket.code} • Créé le {ticket.createdAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold",
                        statusBadgeStyles[ticket.status]
                      )}
                    >
                      {ticket.status}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#B9C5E3] group-hover:text-white" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mes Services */}
        <div className="xl:col-span-7 glass-card p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-[#F2B544]/20 border border-[#F2B544] inline-flex items-center justify-center text-[10px] text-[#F2B544]">
                ⊞
              </span>
              <span>Mes Services</span>
            </h2>
            <Link
              href="/espace-client/services"
              className="text-xs font-medium text-[#F2B544] hover:underline inline-flex items-center gap-1"
            >
              <span>Voir détails</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {services.map((srv) => {
              const Icon = serviceIcons[srv.iconType];
              const isGold = srv.slug.includes("agdal");
              return (
                <Link
                  key={srv.id}
                  href="/espace-client/services"
                  className="rounded-2xl bg-[#051225] border border-white/10 hover:border-[#F2B544]/55 p-3.5 flex flex-col items-center text-center justify-between gap-2 transition-all group"
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center border",
                      isGold
                        ? "border-[#F2B544]/55 bg-[#F2B544]/10 text-[#F2B544]"
                        : "border-[#168BFF]/55 bg-[#168BFF]/15 text-[#5BB8FF]"
                    )}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      {srv.name.includes("AGDAL ") ? (
                        <>
                          AGDAL{" "}
                          <span className="text-[#F2B544]">
                            {srv.name.replace("AGDAL ", "")}
                          </span>
                        </>
                      ) : (
                        srv.name
                      )}
                    </div>
                    <div className="text-[11px] text-[#B9C5E3]">{srv.subtitle}</div>
                  </div>
                  <span className="text-[11.5px] font-medium text-[#F2B544] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Accéder <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM ROW: INVOICES + ANALYTICS + ANNOUNCEMENTS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Mes Factures */}
        <div className="lg:col-span-4 glass-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#F2B544]" />
              <span>Mes Factures</span>
            </h2>
            <Link
              href="/espace-client/factures"
              className="text-xs text-[#F2B544] hover:underline inline-flex items-center gap-1"
            >
              <span>Voir toutes</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {invoices
              .filter((i) => i.status === "Payée")
              .slice(0, 3)
              .map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-white/5 last:border-0"
                >
                  <span className="font-medium text-white">
                    Facture {inv.number}
                  </span>
                  <span className="text-[#B9C5E3]">{inv.date}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#25B26B]/20 text-[#34D399] text-[10px] font-semibold">
                    {inv.status}
                  </span>
                  <a
                    href={`/api/portal/invoices/${inv.id}/pdf`}
                    aria-label={`Télécharger ${inv.number}`}
                    className="text-[#F2B544] hover:text-[#FFD879]"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              ))}
          </div>
        </div>

        {/* Analyses & Statistiques */}
        <div className="lg:col-span-4">
          <AnalyticsChart data={analytics} />
        </div>

        {/* Annonces & Actualités */}
        <div className="lg:col-span-4 glass-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#F2B544]" />
              <span>Annonces &amp; Actualités</span>
            </h2>
            <Link
              href="/etudes-conseils"
              className="text-xs text-[#F2B544] hover:underline inline-flex items-center gap-1"
            >
              <span>Voir plus</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {announcement ? (
          <Link
            href={announcement.href}
            className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-white/5 transition-colors group"
          >
            <div className="relative w-28 h-20 rounded-xl overflow-hidden shrink-0 border border-white/15">
              <Image
                src={announcement.image}
                alt={announcement.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1 min-w-0">
              <h3 className="text-xs font-bold text-white group-hover:text-[#FFD879] leading-snug">
                {announcement.title}
              </h3>
              <div className="text-[10.5px] text-[#F2B544]">{announcement.date}</div>
              <p className="text-[11px] text-[#B9C5E3] line-clamp-2">
                {announcement.excerpt}
              </p>
            </div>
          </Link>
          ) : (
            <p className="text-xs leading-relaxed text-[#B9C5E3]">
              Aucune annonce pour le moment. AGDAL IT est en pré-création :
              vos services, rapports et factures apparaîtront ici dès
              l&apos;ouverture de votre contrat.
            </p>
          )}
        </div>
      </section>

      {/* Ticket Quick Detail Drawer */}
      {selectedTicket && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedTicket(null)}
        >
          <div
            className="w-full max-w-md bg-[#031024] border-l border-[#F2B544]/35 h-full p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <div className="text-xs text-[#F2B544]">{selectedTicket.code}</div>
                  <h3 className="text-lg font-bold text-white">{selectedTicket.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-white/10">
                  {selectedTicket.category}
                </span>
                <span
                  className={cn(
                    "px-2.5 py-0.5 rounded-full border font-semibold",
                    statusBadgeStyles[selectedTicket.status]
                  )}
                >
                  {selectedTicket.status}
                </span>
              </div>

              <p className="text-xs text-[#D7E0F1] leading-relaxed">
                {selectedTicket.description}
              </p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-semibold text-[#F2B544]">Échanges</div>
                {selectedTicket.messages.map((m) => (
                  <div
                    key={m.id}
                    className={cn(
                      "p-3 rounded-xl text-xs space-y-1",
                      m.role === "support"
                        ? "bg-[#168BFF]/15 border border-[#168BFF]/35"
                        : "bg-white/5 border border-white/10"
                    )}
                  >
                    <div className="flex justify-between text-[10.5px] text-[#B9C5E3]">
                      <span className="font-semibold text-white">{m.author}</span>
                      <span>{m.createdAt}</span>
                    </div>
                    <p className="text-[#D7E0F1]">{m.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/espace-client/tickets"
              className="btn-gold w-full py-2.5 text-center text-xs mt-4"
            >
              Ouvrir dans Mes Tickets
            </Link>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
