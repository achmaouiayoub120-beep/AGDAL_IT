"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./AIWidget.module.css";

type Language = "fr" | "ar" | "en";

type WidgetAction = { type?: string | null; label: string; href: string };

type WidgetSource = { id: string; title: string; category?: string };

type AssistantResponse = {
  text?: string;
  sources?: WidgetSource[];
  action?: WidgetAction;
  disclaimer?: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: WidgetSource[];
  action?: WidgetAction;
  disclaimer?: string;
  error?: boolean;
};

const GREETINGS: Record<Language, string> = {
  fr: "Bonjour, je suis AGDAL AI. Posez-moi une question sur BabScan, BabInfra, AGDAL Care, AGDAL Academy ou nos tarifs.",
  ar: "مرحبًا، أنا AGDAL AI. اسألني عن BabScan أو BabInfra أو AGDAL Care أو AGDAL Academy أو الأسعار.",
  en: "Hello, I am AGDAL AI. Ask me about BabScan, BabInfra, AGDAL Care, AGDAL Academy or our pricing.",
};

const SUGGESTIONS: Record<Language, string[]> = {
  fr: [
    "Qu'est-ce que BabScan ?",
    "Quels sont vos tarifs ?",
    "Comment réserver un Scan ?",
  ],
  ar: ["ما هو BabScan؟", "ما هي أسعاركم؟", "كيف أحجز تشخيصًا؟"],
  en: ["What is BabScan?", "What are your prices?", "How do I book a Scan?"],
};

const PLACEHOLDERS: Record<Language, string> = {
  fr: "Écrivez votre question…",
  ar: "اكتب سؤالك…",
  en: "Type your question…",
};

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: "fr", label: "FR" },
  { code: "ar", label: "AR" },
  { code: "en", label: "EN" },
];

/** Affiche les segments **gras** sans injecter de HTML. */
function renderInline(content: string) {
  return content.split(/(\*\*[^*\n]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function AIWidget({
  defaultLanguage = "fr",
  greeting,
}: {
  defaultLanguage?: Language;
  greeting?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [status, setStatus] = useState<"checking" | "available" | "unavailable">("checking");
  const [loading, setLoading] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  // Vérification de la disponibilité de l'assistant au chargement
  useEffect(() => {
    let cancelled = false;
    fetch("/api/agdal-ai/config", { method: "GET", cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json().catch(() => null)) as
          | { status?: string }
          | null;
        if (cancelled) return;
        setStatus(data?.status === "available" ? "available" : "unavailable");
      })
      .catch(() => {
        if (!cancelled) setStatus("unavailable");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Fermeture au clavier + focus à l'ouverture
  useEffect(() => {
    if (!expanded) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(frame);
    };
  }, [expanded]);

  // Défilement automatique vers le dernier message
  useEffect(() => {
    const node = messagesRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [messages, loading, expanded]);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || loading) return;

      setInput("");
      setMessages((prev) => [...prev, { role: "user", content: text }]);
      setLoading(true);

      try {
        const response = await fetch("/api/agdal-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, language }),
        });

        let data: AssistantResponse | null = null;
        try {
          data = (await response.json()) as AssistantResponse;
        } catch {
          data = null;
        }

        const fallbackText = response.ok
          ? "Je n'ai pas pu répondre pour le moment. Vous pouvez nous écrire via le formulaire de contact."
          : "Le service est momentanément indisponible. Utilisez le formulaire de contact pour nous joindre.";

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data?.text || fallbackText,
            sources: data?.sources,
            action: data?.action,
            disclaimer: data?.disclaimer,
            error: !response.ok,
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Impossible de contacter l'assistant. Vérifiez votre connexion ou utilisez le formulaire de contact.",
            action: { type: "link", label: "Formulaire de contact", href: "/contact" },
            error: true,
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [language, loading]
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      if (event.nativeEvent.isComposing) return;
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <>
      {/* Panneau */}
      {expanded && (
        <div
          ref={panelRef}
          id="agdal-ai-panel"
          role="dialog"
          aria-label="Assistant AGDAL AI"
          className="fixed bottom-24 right-4 z-[60] flex max-h-[min(76vh,640px)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[24px] border border-[#F2B544]/35 bg-[#04102A]/97 text-white shadow-[0_28px_80px_rgba(0,4,18,0.8),0_0_36px_rgba(242,181,68,0.12)] backdrop-blur-xl sm:right-6"
        >
          {/* En-tête */}
          <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-[#071A3D] via-[#051433] to-[#04102A] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F2B544]/55 bg-[#F2B544]/12 text-[#FFD879]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[14px] font-semibold leading-none text-white">
                  AGDAL AI
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[10.5px] text-[#B9C5E3]/75">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      status === "available"
                        ? "bg-[#25B26B] shadow-[0_0_8px_#25B26B]"
                        : status === "checking"
                          ? "bg-[#F2B544]"
                          : "bg-[#FF5A5F]"
                    )}
                  />
                  {status === "available"
                    ? "Assistant en ligne"
                    : status === "checking"
                      ? "Vérification…"
                      : "Assistant hors ligne"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <div
                className="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5"
                role="group"
                aria-label="Langue de l'assistant"
              >
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    aria-pressed={language === item.code}
                    className={cn(
                      "rounded-full px-2 py-1 font-mono text-[9.5px] font-semibold tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]",
                      language === item.code
                        ? "bg-[#F2B544] text-[#020B1D]"
                        : "text-[#B9C5E3]/70 hover:text-white"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Fermer AGDAL AI"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#B9C5E3] transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={messagesRef}
            dir={dir}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F2B544]/40 bg-[#F2B544]/10 text-[#FFD879]"
              >
                <Bot className="h-3.5 w-3.5" />
              </span>
              <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#D7E0F1]">
                {greeting ?? GREETINGS[language]}
              </div>
            </div>

            {status === "unavailable" && messages.length === 0 && (
              <p className="rounded-xl border border-[#F2B544]/25 bg-[#F2B544]/[0.07] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#FFE296]">
                L&apos;assistant n&apos;est pas configuré sur cet environnement.
                Vous pouvez tout de même nous écrire via le formulaire de contact.
              </p>
            )}

            {messages.length === 0 && (
              <div className="pt-1">
                <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9C5E3]/50">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  Questions fréquentes
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTIONS[language].map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11.5px] text-[#D7E0F1] transition-colors hover:border-[#F2B544]/45 hover:bg-[#F2B544]/10 hover:text-[#FFD879] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) =>
              message.role === "user" ? (
                <div key={index} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-tr-md bg-[#F2B544] px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-[#020B1D]">
                    {message.content}
                  </p>
                </div>
              ) : (
                <div key={index} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                      message.error
                        ? "border-[#FF5A5F]/40 bg-[#FF5A5F]/10 text-[#FF9BA0]"
                        : "border-[#F2B544]/40 bg-[#F2B544]/10 text-[#FFD879]"
                    )}
                  >
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <div className="max-w-[86%] space-y-2">
                    <div className="whitespace-pre-wrap rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#E8EEF9]">
                      {renderInline(message.content)}
                    </div>

                    {message.sources && message.sources.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {message.sources.map((source) => (
                          <span
                            key={source.id}
                            title={source.title}
                            className="inline-flex max-w-full items-center gap-1 rounded-full border border-[#F2B544]/25 bg-[#F2B544]/[0.06] px-2 py-0.5 text-[10px] text-[#FFD879]"
                          >
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#F2B544]" />
                            <span className="truncate">{source.title}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {message.action && (
                      <Link
                        href={message.action.href}
                        onClick={() => setExpanded(false)}
                        className="group inline-flex items-center gap-1.5 rounded-full border border-[#F2B544]/45 bg-[#F2B544]/10 px-3 py-1.5 text-[12px] font-medium text-[#FFD879] transition-colors hover:bg-[#F2B544]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
                      >
                        {message.action.label}
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    )}

                    {message.disclaimer && (
                      <p className="text-[10px] leading-relaxed text-[#B9C5E3]/50">
                        {message.disclaimer}
                      </p>
                    )}
                  </div>
                </div>
              )
            )}

            {loading && (
              <div className="flex items-start gap-2.5" aria-label="AGDAL AI rédige une réponse">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F2B544]/40 bg-[#F2B544]/10 text-[#FFD879]"
                >
                  <Bot className="h-3.5 w-3.5" />
                </span>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.04] px-3.5 py-3">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full bg-[#F2B544]",
                        styles.typingDot
                      )}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Saisie */}
          <div className="border-t border-white/10 bg-[#030D22] p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-white/12 bg-[#061326] p-2 focus-within:border-[#F2B544]/65 focus-within:ring-1 focus-within:ring-[#F2B544]/35">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={PLACEHOLDERS[language]}
                rows={1}
                maxLength={2000}
                dir={dir}
                aria-label="Votre message à AGDAL AI"
                className="max-h-28 min-h-[36px] flex-1 resize-none bg-transparent px-2 py-1.5 text-[13px] text-white placeholder:text-[#B9C5E3]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void sendMessage(input)}
                disabled={loading || input.trim().length === 0}
                aria-label="Envoyer le message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFD879] to-[#D9932A] text-[#020B1D] shadow-[0_6px_18px_rgba(242,181,68,0.3)] transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 px-1 text-center text-[9.5px] leading-relaxed text-[#B9C5E3]/40">
              Réponses basées sur les informations publiques AGDAL IT. Ne
              remplace pas un diagnostic.
            </p>
          </div>
        </div>
      )}

      {/* Lanceur */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls="agdal-ai-panel"
        aria-label={expanded ? "Fermer l'assistant AGDAL AI" : "Ouvrir l'assistant AGDAL AI"}
        className={cn(
          "fixed bottom-5 right-4 z-[60] inline-flex items-center gap-2 rounded-full border border-[#FFD879]/60 bg-gradient-to-b from-[#FFD879] via-[#F2B544] to-[#D9932A] px-4 py-3 text-[12.5px] font-semibold text-[#020B1D] shadow-[0_12px_34px_rgba(242,181,68,0.42),0_4px_14px_rgba(0,4,18,0.5)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:brightness-105 sm:right-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1D]",
          styles.launcher
        )}
      >
        {expanded ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <MessageCircle
            className={cn("h-4 w-4", styles.launcherIcon)}
            aria-hidden="true"
          />
        )}
        <span>AGDAL AI</span>
        <span
          aria-hidden="true"
          className="ml-0.5 flex h-2 w-2 items-center justify-center"
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full bg-[#020B1D]/70",
              styles.launcherDot
            )}
          />
        </span>
      </button>
    </>
  );
}
