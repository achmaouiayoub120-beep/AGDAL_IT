"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  MessageSquare,
  Plus,
  Send,
  X,
} from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import type { ClientTicket, PortalNotification } from "@/lib/mock/portal-data";
import { cn } from "@/lib/utils";

const statusStyles = {
  Résolu: "bg-[#25B26B]/20 text-[#34D399] border-[#25B26B]/40",
  "En cours": "bg-[#2F7BFF]/20 text-[#60A5FA] border-[#2F7BFF]/40",
  "En attente": "bg-[#F59E0B]/20 text-[#FBBF24] border-[#F59E0B]/40",
};

export function TicketsClient({
  user,
  notifications,
  initialTickets,
}: {
  user: { name: string; roleLabel: string; role: "admin" | "client"; avatar: string };
  notifications: PortalNotification[];
  initialTickets: ClientTicket[];
}) {
  const [tickets, setTickets] = useState<ClientTicket[]>(initialTickets);
  const [selectedId, setSelectedId] = useState<string>(initialTickets[0]?.id ?? "");
  const [filter, setFilter] = useState<"Tous" | ClientTicket["status"]>("Tous");
  const [createOpen, setCreateOpen] = useState(false);

  // Create form
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Réseau & VPN");
  const [priority, setPriority] = useState("Normale");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);
  const [formErr, setFormErr] = useState("");

  // Reply
  const [replyText, setReplyText] = useState("");
  const [replying, setReplying] = useState(false);

  const visibleTickets = tickets.filter(
    (t) => filter === "Tous" || t.status === filter
  );
  const activeTicket =
    tickets.find((t) => t.id === selectedId) ?? visibleTickets[0] ?? null;

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setFormErr("");
    try {
      const res = await fetch("/api/portal/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, priority, description }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFormErr(json.error || "Vérifiez les champs du ticket.");
        setCreating(false);
        return;
      }
      setTickets((prev) => [json.ticket, ...prev]);
      setSelectedId(json.ticket.id);
      setTitle("");
      setDescription("");
      setCreateOpen(false);
    } catch {
      setFormErr("Erreur réseau.");
    } finally {
      setCreating(false);
    }
  }

  async function handleReply(e: React.FormEvent) {
    e.preventDefault();
    if (!activeTicket || !replyText.trim()) return;
    setReplying(true);
    try {
      const res = await fetch("/api/portal/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reply",
          ticketId: activeTicket.id,
          message: replyText,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ticket) {
        setTickets((prev) =>
          prev.map((t) => (t.id === json.ticket.id ? json.ticket : t))
        );
        setReplyText("");
      }
    } finally {
      setReplying(false);
    }
  }

  return (
    <PortalShell
      userName={user.name}
      userRole={user.roleLabel}
      userRoleType={user.role}
      userAvatar={user.avatar}
      notifications={notifications}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="portal-h1">{user.role === "admin" ? "Tickets — tous comptes" : "Mes tickets"}</h1>
          <p className="text-xs text-[#B9C5E3]">
            Créez et suivez vos demandes d&apos;assistance technique en temps réel.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="btn-gold px-5 py-2.5 text-xs md:text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Créer un ticket</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(["Tous", "En attente", "En cours", "Résolu"] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors",
              filter === st
                ? "bg-[#F2B544] text-[#0A1230] border-[#F2B544]"
                : "bg-[#061326] text-[#B9C5E3] border-white/15 hover:border-[#F2B544]/40"
            )}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Ticket List */}
        <div className="lg:col-span-5 space-y-3">
          {visibleTickets.length === 0 && (
            <div className="portal-card p-5"><div className="portal-empty">
              <span className="p-ico"><MessageSquare className="w-[18px] h-[18px]" /></span>
              <div><p className="text-sm font-semibold">Aucun ticket dans ce filtre</p>
              <p className="text-xs portal-muted leading-relaxed mt-0.5">Créez votre première demande : l&apos;équipe répond selon les délais de votre formule.</p></div>
            </div></div>
          )}
          {visibleTickets.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={cn(
                "w-full text-left glass-card p-4 space-y-2 transition-all cursor-pointer",
                activeTicket?.id === t.id && "border-[#F2B544] bg-[#0B1E3D]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#F2B544]">
                  {t.code}
                </span>
                <span
                  className={cn(
                    "px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold",
                    statusStyles[t.status]
                  )}
                >
                  {t.status}
                </span>
              </div>
              <div className="text-sm font-bold text-white">{t.title}</div>
              <div className="flex items-center justify-between text-[11px] text-[#B9C5E3]">
                <span>{t.category}</span>
                <span>{t.createdAt}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Conversation Panel */}
        <div className="lg:col-span-7 glass-card p-5 flex flex-col justify-between min-h-[320px]">
          {activeTicket ? (
            <>
              <div className="space-y-4">
                <div className="border-b border-white/10 pb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs text-[#F2B544]">
                      {activeTicket.code} · Priorité {activeTicket.priority}
                    </div>
                    <h2 className="text-lg font-bold text-white">
                      {activeTicket.title}
                    </h2>
                  </div>
                  <span
                    className={cn(
                      "px-3 py-1 rounded-full border text-xs font-semibold",
                      statusStyles[activeTicket.status]
                    )}
                  >
                    {activeTicket.status}
                  </span>
                </div>

                <p className="text-xs text-[#D7E0F1] bg-white/5 rounded-xl p-3 border border-white/10">
                  {activeTicket.description}
                </p>

                <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                  {activeTicket.messages.map((m) => (
                    <div
                      key={m.id}
                      className={cn(
                        "p-3 rounded-xl text-xs space-y-1",
                        m.role === "support"
                          ? "bg-[#168BFF]/15 border border-[#168BFF]/35"
                          : "bg-[#061326] border border-white/10"
                      )}
                    >
                      <div className="flex justify-between text-[10.5px] text-[#B9C5E3]">
                        <span className="font-semibold text-white">
                          {m.author}
                        </span>
                        <span>{m.createdAt}</span>
                      </div>
                      <p className="text-[#D7E0F1]">{m.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleReply} className="mt-4 pt-3 border-t border-white/10 flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Répondre au support AGDAL Care..."
                  className="flex-1 rounded-xl bg-[#061326] border border-white/15 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F2B544]"
                />
                <button
                  type="submit"
                  disabled={replying}
                  className="btn-gold px-4 py-2 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {replying ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>Envoyer</span>
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 text-center text-sm text-[#B9C5E3]">
              <MessageSquare className="w-8 h-8 text-[#F2B544] mb-2" />
              Sélectionnez un ticket pour afficher les échanges.
            </div>
          )}
        </div>
      </div>

      {/* Create Ticket Modal */}
      {createOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="glass-card-gold max-w-lg w-full p-6 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-xl font-bold text-white">Nouveau ticket de support</h2>
            <form onSubmit={handleCreate} className="space-y-3">
              <input
                type="text"
                required
                minLength={4}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Objet de votre demande *"
                className="w-full rounded-xl bg-[#061326] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F2B544]"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-xl bg-[#061326] border border-white/15 px-3 py-2.5 text-xs text-white"
                >
                  <option>Réseau &amp; VPN</option>
                  <option>Cloud &amp; Infrastructure</option>
                  <option>Cybersécurité &amp; BabScan</option>
                  <option>Support &amp; Maintenance</option>
                  <option>Formation Academy</option>
                </select>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="rounded-xl bg-[#061326] border border-white/15 px-3 py-2.5 text-xs text-white"
                >
                  <option>Normale</option>
                  <option>Élevée</option>
                  <option>Critique</option>
                </select>
              </div>
              <textarea
                rows={4}
                required
                minLength={10}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez le contexte, les postes concernés ou l'incident observé *"
                className="w-full rounded-xl bg-[#061326] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F2B544]"
              />
              {formErr && <p className="text-xs text-amber-400">{formErr}</p>}
              <button
                type="submit"
                disabled={creating}
                className="btn-gold w-full py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {creating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
                <span>Soumettre le ticket</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
