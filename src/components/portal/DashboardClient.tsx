"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BarChart3, Cloud, FileCheck2, FileText, GraduationCap,
  Headphones, Layers, Mail, MessageSquare, ShieldCheck, Users,
} from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import { LoopVideo } from "@/components/sections/Experience";
import type {
  AnalyticsPoint, ClientInvoice, ClientService, ClientTicket, PortalNotification,
} from "@/lib/mock/portal-data";

interface DashboardProps {
  user: { name: string; roleLabel: string; role: "admin" | "client"; avatar: string };
  tickets: ClientTicket[];
  services: ClientService[];
  invoices: ClientInvoice[];
  notifications: PortalNotification[];
  analytics: AnalyticsPoint[];
  announcement: { id: string; title: string; date: string; excerpt: string; image: string; href: string } | null;
  accounts: Array<{ email: string; name: string; role: string }>;
  demandes: { contacts: Array<{ id: string; createdAt: string; fullName: string; email: string; solution: string }>; newsletterCount: number };
}

const OFFERS = [
  { slug: "babscan", name: "BabScan", desc: "Diagnostic gratuit 60 min dès 2028, synthèse de 2 pages sous 48 h ouvrées, indice /100.", icon: ShieldCheck },
  { slug: "babinfra", name: "BabInfra", desc: "Équipements, réseaux, serveur, firewall et Cloud, sur devis.", icon: Cloud },
  { slug: "agdal-lab", name: "AGDAL Lab", desc: "Préparation, pré-configuration et tests avant déploiement.", icon: Layers },
  { slug: "agdal-care", name: "AGDAL Care", desc: "Assistance, supervision, maintenance et sauvegardes.", icon: Headphones },
  { slug: "agdal-academy", name: "AGDAL Academy", desc: "Sensibilisation cybersécurité et bonnes pratiques.", icon: GraduationCap },
];

function Empty({ icon: Icon, title, text, cta, href }: {
  icon: React.ElementType; title: string; text: string; cta?: string; href?: string;
}) {
  return (
    <div className="portal-empty">
      <span className="p-ico"><Icon className="w-[18px] h-[18px]" /></span>
      <div className="min-w-0">
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs portal-muted leading-relaxed mt-0.5">{text}</p>
        {cta && href && (
          <Link href={href} className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold portal-accent hover:underline">
            {cta} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function DashboardClient({ user, tickets, services, invoices, notifications, analytics, accounts, demandes }: DashboardProps) {
  const isAdmin = user.role === "admin";
  const openTickets = tickets.filter((t) => t.status !== "Résolu").length;
  const pendingInvoices = invoices.filter((i) => i.status === "En attente").length;
  const firstName = user.name.split(" ")[0];

  const kpis = isAdmin
    ? [
        { value: String(accounts.length), label: "Comptes configurés", note: "Admin + clients" },
        { value: String(openTickets), label: "Tickets ouverts (tous)", note: `${tickets.length} au total` },
        { value: String(demandes.contacts.length), label: "Demandes contact reçues", note: `${demandes.newsletterCount} newsletter` },
        { value: "Pré-création", label: "État du projet", note: "Aucun contrat actif" },
      ]
    : [
        { value: String(services.length), label: "Services actifs", note: "Pré-création" },
        { value: String(openTickets), label: "Tickets ouverts", note: tickets.length ? `${tickets.length} au total` : "Aucun ticket" },
        { value: String(pendingInvoices), label: "Factures en attente", note: invoices.length ? `${invoices.length} au total` : "Aucune facture" },
        { value: "—/100", label: "Indice de résilience", note: "BabScan à réaliser" },
      ];

  return (
    <PortalShell userName={user.name} userRole={user.roleLabel} userRoleType={user.role}
      userAvatar={user.avatar} notifications={notifications}>
      {/* Bannière porte — vidéo d'Ayoub, aucun hologramme */}
      <section className="portal-banner">
        <Image src="/assets/real/hero-bab-ayoub-poster.jpg" alt="" fill priority className="p-poster" />
        <LoopVideo src="/assets/real/hero-bab-ayoub.mp4" poster="/assets/real/hero-bab-ayoub-poster.jpg" />
        <div className="relative p-6 md:p-8 max-w-2xl" style={{ color: "#F5F7FA" }}>
          <p className="portal-eyebrow" style={{ color: "#FFD879" }}>
            {isAdmin ? "Supervision AGDAL IT" : "Espace client AGDAL IT"}
          </p>
          <h1 className="portal-h1 mt-2">
            Bonjour {firstName},<br />
            {isAdmin ? <>pilotez <em>la forteresse</em>.</> : <>bienvenue derrière <em>la porte</em>.</>}
          </h1>
          <p className="text-sm mt-3 leading-relaxed" style={{ color: "rgba(215,224,241,.94)" }}>
            {isAdmin
              ? "Tous les tickets, les comptes configurés et les demandes entrantes, en un coup d'œil. Projet en pré-création : aucune donnée n'est inventée."
              : "Vos services, tickets, factures et rapports au même endroit. Projet en pré-création : votre espace s'activera à l'ouverture de votre contrat."}
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href={isAdmin ? "/espace-client/tickets" : "/solutions/babscan"}
              className="btn-gold min-h-[44px] px-5 inline-flex items-center gap-2 text-sm">
              {isAdmin ? "Traiter les tickets" : "M'inscrire pour le lancement"} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn-gold-outline min-h-[44px] px-5 inline-flex items-center text-sm">
              Contact direct
            </Link>
          </div>
        </div>
      </section>

      {/* KPI honnêtes, une seule carte divisée */}
      <section className="portal-card portal-kpi" aria-label="Indicateurs">
        {kpis.map((k) => (
          <div key={k.label}>
            <div className={`tabular-nums font-bold leading-none ${k.value.length > 6 ? "text-[20px] pt-1" : "text-[26px]"}`}>{k.value}</div>
            <div className="text-xs font-semibold mt-2">{k.label}</div>
            <div className="text-[11px] portal-muted mt-0.5">{k.note}</div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-7 space-y-5">
          {/* Tickets */}
          <div className="portal-card p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="text-base font-bold flex items-center gap-2">
                <MessageSquare className="w-4 h-4 portal-accent" />
                {isAdmin ? "Tickets récents — tous comptes" : "Mes tickets récents"}
              </h2>
              <Link href="/espace-client/tickets" className="text-xs font-bold portal-accent hover:underline inline-flex items-center gap-1">
                Tout voir <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {tickets.length === 0 ? (
              <Empty icon={MessageSquare}
                title={isAdmin ? "Aucun ticket pour le moment" : "Vous n'avez pas encore de ticket"}
                text={isAdmin
                  ? "Les demandes des comptes clients apparaîtront ici dès leur création."
                  : "Une question ou un incident ? Ouvrez un ticket, l'équipe AGDAL Care vous répond selon votre formule."}
                cta={isAdmin ? "Ouvrir les actions support" : "Créer un ticket"}
                href={isAdmin ? "/espace-client/support" : "/espace-client/tickets"} />
            ) : (
              <ul className="divide-y" style={{ borderColor: "var(--p-border)" }}>
                {tickets.slice(0, 4).map((t) => (
                  <li key={t.id}>
                    <Link href="/espace-client/tickets" className="flex items-center justify-between gap-3 py-3 hover:opacity-80">
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold truncate">{t.title}</span>
                        <span className="block text-[11px] portal-muted">{t.code} · {t.createdAt} · {t.category}</span>
                      </span>
                      <span className="shrink-0 px-2.5 py-1 rounded-full text-[10.5px] font-bold"
                        style={{ background: "var(--p-chip)", color: "var(--p-accent-ink)", border: "1px solid var(--p-border)" }}>
                        {t.status}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Admin : comptes + demandes / Client : factures + rapports */}
          {isAdmin ? (
            <>
              <div className="portal-card p-5">
                <h2 className="text-base font-bold flex items-center gap-2 mb-4">
                  <Users className="w-4 h-4 portal-accent" /> Comptes configurés
                </h2>
                {accounts.length === 0 ? (
                  <Empty icon={Users} title="Aucun compte lisible" text="Les comptes se configurent côté serveur (variables d'environnement), jamais dans le code." />
                ) : (
                  <ul className="space-y-2">
                    {accounts.map((a) => (
                      <li key={a.email} className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-3"
                        style={{ background: "var(--p-chip)", border: "1px solid var(--p-border)" }}>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold truncate">{a.name}</span>
                          <span className="block text-[11px] portal-muted truncate">{a.email}</span>
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold"
                          style={a.role === "admin"
                            ? { background: "linear-gradient(90deg,#FFD879,#F2B544)", color: "#0A1230" }
                            : { border: "1px solid var(--p-border)", color: "var(--p-accent-ink)" }}>
                          {a.role === "admin" ? "ADMIN / RESPONSABLE" : "CLIENT"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="portal-card p-5">
                <h2 className="text-base font-bold flex items-center gap-2 mb-4">
                  <Mail className="w-4 h-4 portal-accent" /> Demandes entrantes
                </h2>
                {demandes.contacts.length === 0 ? (
                  <Empty icon={Mail} title="Aucune demande de contact reçue"
                    text={`Les formulaires du site arriveront ici. Newsletter : ${demandes.newsletterCount} inscrit(s).`} />
                ) : (
                  <ul className="space-y-2">
                    {demandes.contacts.slice(0, 5).map((c) => (
                      <li key={c.id} className="rounded-xl px-3.5 py-3 text-sm" style={{ background: "var(--p-chip)", border: "1px solid var(--p-border)" }}>
                        <span className="font-semibold">{c.fullName}</span>
                        <span className="portal-muted"> · {c.email} · {c.solution}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="portal-card p-5">
                <h2 className="text-base font-bold flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 portal-accent" /> Mes factures
                </h2>
                {invoices.length === 0
                  ? <Empty icon={FileText} title="Aucune facture" text="Vos factures apparaîtront ici dès l'ouverture de votre contrat." />
                  : <p className="text-sm portal-muted">{invoices.length} facture(s), {pendingInvoices} en attente.</p>}
              </div>
              <div className="portal-card p-5">
                <h2 className="text-base font-bold flex items-center gap-2 mb-4">
                  <BarChart3 className="w-4 h-4 portal-accent" /> Mon indice de résilience
                </h2>
                {analytics.length === 0
                  ? <Empty icon={ShieldCheck} title="Pas encore mesuré" text="Votre indice /100 sera calculé après votre premier BabScan, avec sa méthodologie documentée."
                      cta="Découvrir BabScan" href="/solutions/babscan" />
                  : <p className="text-sm portal-muted">Dernier indice : {analytics[analytics.length - 1]?.score}/100.</p>}
              </div>
            </div>
          )}
        </section>

        {/* Offres éditoriales compactes */}
        <aside className="xl:col-span-5 portal-card p-5">
          <p className="portal-eyebrow">{isAdmin ? "Catalogue" : "Vos prochaines étapes"}</p>
          <h2 className="text-base font-bold mt-1.5 mb-2">
            {isAdmin ? "Les cinq offres AGDAL IT" : "Activez votre protection, offre par offre"}
          </h2>
          <ul>
            {OFFERS.map((o, i) => {
              const Icon = o.icon;
              return (
                <li key={o.slug} style={i > 0 ? { borderTop: "1px solid var(--p-border)" } : undefined}>
                  <Link href={`/solutions/${o.slug}`} className="flex gap-3.5 py-3.5 group">
                    <span className="p-ico shrink-0 w-10 h-10 rounded-xl grid place-items-center"
                      style={{ background: "var(--p-chip)", color: "var(--p-accent-ink)", border: "1px solid var(--p-border)" }}>
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-sm font-bold">
                        {o.name}
                        <ArrowRight className="w-3.5 h-3.5 portal-accent transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="block text-xs portal-muted leading-relaxed mt-0.5">{o.desc}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 rounded-2xl p-4" style={{ background: "var(--p-chip)", border: "1px solid var(--p-border)" }}>
            <p className="text-xs leading-relaxed portal-muted">
              <FileCheck2 className="w-3.5 h-3.5 inline portal-accent mr-1" />
              AGDAL IT est en <strong>pré-création, validation académique</strong> (siège envisagé à El Jadida, axe Tanger–Casablanca–El Jadida ; lancement envisagé en 2028).
              Aucun contrat, aucune facture, aucun indice n&apos;est simulé dans cet espace.
            </p>
          </div>
        </aside>
      </div>
    </PortalShell>
  );
}
