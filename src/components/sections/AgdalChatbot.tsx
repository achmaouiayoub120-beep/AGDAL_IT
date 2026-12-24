"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "model"; text: string };

const GREETING =
  "Bonjour, je suis AGDAL AI. Posez-moi une question sur BabScan, BabInfra, AGDAL Lab, AGDAL Care ou AGDAL Academy.";

/**
 * Chatbot AGDAL AI (Gemini via /api/chat, clé côté serveur uniquement).
 * Bouton flottant au-dessus de la zone de dégagement du footer,
 * panneau accessible : focus trap, Échap, retour du focus, aria.
 */
export function AgdalChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "model", text: GREETING }]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, textarea, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, busy]);

  async function send() {
    const text = draft.trim();
    if (!text || busy) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-10) }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages([
        ...next,
        {
          role: "model",
          text:
            data.reply ??
            "L'assistant est indisponible. Écrivez à contact@agdal-it.ma ou appelez le +212 6 29 14 95 33.",
        },
      ]);
    } catch {
      setMessages([
        ...next,
        {
          role: "model",
          text: "Connexion impossible. Écrivez à contact@agdal-it.ma ou appelez le +212 6 29 14 95 33.",
        },
      ]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="agdal-chat-panel"
        aria-label={open ? "Fermer l'assistant AGDAL AI" : "Ouvrir l'assistant AGDAL AI"}
        className="fixed bottom-24 right-5 z-[70] flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] shadow-[var(--shadow-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] md:bottom-8"
      >
        <svg width="20" height="20" viewBox="0 0 48 40" fill="none" aria-hidden="true">
          <path d="M6 38 V20 C6 10 14 4 24 2 C34 4 42 10 42 20 V38" stroke="var(--accent)" strokeWidth="3" />
          <path d="M15 38 V21 C15 14 19 9 24 8 C29 9 33 14 33 21 V38" stroke="var(--accent)" strokeWidth="2" opacity="0.65" />
        </svg>
        AGDAL AI
      </button>

      {open && (
        <div
          ref={panelRef}
          id="agdal-chat-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Assistant AGDAL AI"
          className="fixed inset-0 z-[75] flex flex-col bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow-card)] sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[560px] sm:max-h-[calc(100dvh-8rem)] sm:w-[400px] sm:rounded-[24px] sm:border sm:border-[var(--border)] md:bottom-24"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
            <div>
              <p className="font-semibold">AGDAL AI</p>
              <p className="text-xs text-[var(--muted)]">
                Projet en pré-création · réponses sur nos cinq offres
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer l'assistant"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
            >
              ×
            </button>
          </div>

          <div ref={logRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[var(--accent)] px-4 py-3 text-sm leading-relaxed text-[var(--on-accent)]"
                    : "mr-auto max-w-[88%] rounded-2xl rounded-bl-md border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-sm leading-relaxed"
                }
              >
                {m.text}
              </div>
            ))}
            {busy && <p className="text-sm text-[var(--muted)]">AGDAL AI écrit…</p>}
          </div>

          <form
            className="border-t border-[var(--border)] px-4 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <label htmlFor="agdal-chat-input" className="sr-only">
              Votre question
            </label>
            <div className="flex items-end gap-2">
              <textarea
                id="agdal-chat-input"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, 1200))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
                rows={2}
                placeholder="Ex. : le BabScan est-il vraiment gratuit ?"
                className="min-h-[48px] flex-1 resize-none rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
              />
              <button
                type="submit"
                disabled={busy || !draft.trim()}
                className="min-h-[48px] rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--on-accent)] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
              >
                Envoyer
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
              Ne partagez pas de données sensibles. Tél. +212 6 29 14 95 33 · contact@agdal-it.ma
            </p>
          </form>
        </div>
      )}
    </>
  );
}
