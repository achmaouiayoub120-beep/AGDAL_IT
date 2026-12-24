import {
  AIError,
  buildSystemPrompt,
  hasApiKey,
  trimResponse,
  type AIConfig,
  type AIProvider,
} from "./provider";
import {
  BABSCAN,
  COMPANY_PRESENTATION,
  CONTACT_INFO,
  KNOWLEDGE_INDEX,
  TARIFS,
  type KnowledgeItem,
} from "./knowledge-base";

export interface RetrievedKnowledge {
  items: KnowledgeItem[];
  /** true si la question a trouvé une correspondance directe dans la base */
  matched: boolean;
}

const STOPWORDS = new Set([
  "les", "des", "une", "pour", "dans", "avec", "vous", "nous", "votre", "notre",
  "est", "sur", "par", "que", "qui", "quoi", "comment", "quel", "quelle", "quels",
  "quelles", "combien", "sont", "êtes", "etre", "être", "avez", "fait", "faire",
  "plus", "mais", "aux", "leur", "leurs", "mes", "mon", "ma", "vos", "son", "ses",
  "cette", "ces", "cet", "peut", "pouvez", "voudrais", "aimerais", "savoir",
  "merci", "bonjour", "hello", "the", "and", "for", "with", "you", "your",
]);

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function tokenize(value: string): string[] {
  return normalize(value)
    .split(/[^a-z0-9]+/g)
    .filter((token) => token.length >= 3 && !STOPWORDS.has(token));
}

function flattenKnowledge(): KnowledgeItem[] {
  const seen = new Set<string>();
  const all: KnowledgeItem[] = [];
  for (const items of Object.values(KNOWLEDGE_INDEX)) {
    for (const item of items) {
      if (item.publicationStatus !== "public") continue;
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      all.push(item);
    }
  }
  return all;
}

const ALL_KNOWLEDGE = flattenKnowledge();

/**
 * Sélectionne les connaissances publiques les plus pertinentes pour la question.
 * Ne modifie jamais la base officielle : lecture seule.
 */
export function retrieveKnowledge(query: string, limit = 4): RetrievedKnowledge {
  const tokens = Array.from(new Set(tokenize(query)));
  const normalizedQuery = normalize(query).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

  const scored = ALL_KNOWLEDGE.map((item) => {
    const title = normalize(item.title);
    const content = normalize(item.content);
    let score = 0;

    for (const token of tokens) {
      if (title.includes(token)) score += 4;
      if (content.includes(token)) score += 1.5;
    }

    if (normalizedQuery.length >= 10 && content.includes(normalizedQuery)) {
      score += 5;
    }

    if (tokens.length > 0 && score > 0) {
      // Bonus léger pour les contenus les plus directement liés aux offres.
      if (item.category === "service" || item.category === "pricing") {
        score += 0.25;
      }
    }

    return { item, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    // Contexte de base : présentation, offre d'entrée, tarifs et contact.
    return {
      items: [COMPANY_PRESENTATION, BABSCAN, TARIFS, CONTACT_INFO],
      matched: false,
    };
  }

  return {
    items: scored.slice(0, limit).map((entry) => entry.item),
    matched: true,
  };
}

/* ---------- Appels fournisseurs (côté serveur uniquement) ---------- */

const REQUEST_TIMEOUT_MS = 22_000;
const GEMINI_ATTEMPT_TIMEOUT_MS = 10_000;
const GEMINI_BUDGET_MS = 24_000;
const GEMINI_FALLBACK_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-flash-latest",
];

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number = REQUEST_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new AIError("Le fournisseur IA n'a pas répondu à temps.", "provider_unavailable");
    }
    throw new AIError("Impossible de joindre le fournisseur IA.", "provider_unavailable");
  } finally {
    clearTimeout(timer);
  }
}

async function callGemini(
  config: AIConfig,
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  const apiKey = config.geminiApiKey;
  if (!apiKey) {
    throw new AIError("Clé Gemini absente.", "provider_unavailable");
  }

  const configured = config.model?.startsWith("gemini") ? config.model : GEMINI_FALLBACK_MODELS[0];
  const models = Array.from(new Set([configured, ...GEMINI_FALLBACK_MODELS]));
  const deadline = Date.now() + GEMINI_BUDGET_MS;

  let lastError: AIError | null = null;

  for (const model of models) {
    const remaining = deadline - Date.now();
    if (remaining < 1_200) break;

    try {
      const response = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: userMessage }] }],
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 700,
            },
          }),
        },
        Math.min(GEMINI_ATTEMPT_TIMEOUT_MS, remaining)
      );

      if (response.status === 404) {
        // Nom de modèle retiré ou indisponible : on essaie l'alias suivant.
        lastError = new AIError("Modèle Gemini indisponible.", "provider_unavailable");
        continue;
      }

      if (response.status === 429) {
        // Quota atteint sur ce modèle : on bascule sur le modèle suivant.
        lastError = new AIError("Limite de requêtes Gemini atteinte.", "rate_limited", 20);
        continue;
      }

      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        console.warn(
          `[AGDAL AI] Gemini ${model} ${response.status} :`,
          detail.slice(0, 200)
        );
        // 5xx (modèle surchargé) ou autre erreur : on tente le modèle suivant.
        lastError = new AIError("Erreur du fournisseur Gemini.", "provider_unavailable");
        continue;
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string; thought?: boolean }> };
        }>;
      };

      const parts = data.candidates?.[0]?.content?.parts ?? [];
      const text = parts
        .filter((part) => !part.thought && typeof part.text === "string")
        .map((part) => part.text)
        .join("")
        .trim();

      if (!text) {
        lastError = new AIError("Réponse vide du fournisseur Gemini.", "provider_unavailable");
        continue;
      }

      return text;
    } catch (error) {
      lastError =
        error instanceof AIError
          ? error
          : new AIError("Erreur interne du fournisseur Gemini.", "internal");
      console.warn(`[AGDAL AI] Gemini ${model} échec :`, lastError.message);
    }
  }

  throw lastError ?? new AIError("Aucun modèle Gemini disponible.", "provider_unavailable");
}

async function callGroq(
  config: AIConfig,
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  const apiKey = config.groqApiKey;
  if (!apiKey) {
    throw new AIError("Clé Groq absente.", "provider_unavailable");
  }

  const groqModel =
    process.env.GROQ_MODEL?.trim() ||
    (config.model && !config.model.startsWith("gemini") ? config.model : "llama-3.3-70b-versatile");

  const response = await fetchWithTimeout("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: groqModel,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
      temperature: 0.35,
      max_tokens: 700,
    }),
  });

  if (response.status === 429) {
    throw new AIError("Limite de requêtes Groq atteinte.", "rate_limited", 30);
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error(`[AGDAL AI] Groq ${response.status} :`, detail.slice(0, 300));
    throw new AIError("Erreur du fournisseur Groq.", "provider_unavailable");
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new AIError("Réponse vide du fournisseur Groq.", "provider_unavailable");
  }

  return text;
}

async function callProvider(
  provider: AIProvider,
  config: AIConfig,
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  if (provider === "gemini") return callGemini(config, systemPrompt, userMessage);
  if (provider === "groq") return callGroq(config, systemPrompt, userMessage);
  throw new AIError("Aucun fournisseur IA configuré.", "provider_unavailable");
}

export type ChatGenerationProvider = AIProvider | "local";

export interface ChatGeneration {
  text: string;
  provider: ChatGenerationProvider;
  items: KnowledgeItem[];
  matched: boolean;
}

/**
 * Réponse de secours construite uniquement à partir de la base officielle
 * AGDAL IT, utilisée si tous les modèles Gemini sont momentanément indisponibles.
 * Aucune information n'est inventée.
 */
function buildLocalFallback(
  items: KnowledgeItem[],
  matched: boolean,
  language: "fr" | "ar" | "en"
): string | null {
  if (!matched) return null;
  const selected = items
    .filter((item) => item.publicationStatus === "public" && item.content?.trim())
    .slice(0, 2);
  if (selected.length === 0) return null;

  const intro = {
    fr: "Voici les éléments officiels AGDAL IT en lien avec votre question :",
    ar: "إليك العناصر الرسمية لـ AGDAL IT المرتبطة بسؤالك:",
    en: "Here are the official AGDAL IT details related to your question:",
  }[language];

  const sections = selected.map((item) => {
    const clean = item.content.replace(/\s+/g, " ").trim();
    const excerpt =
      clean.length > 520 ? `${clean.slice(0, 517).replace(/\s+\S*$/, "")}…` : clean;
    return `${item.title} : ${excerpt}`;
  });

  return trimResponse(`${intro}\n\n${sections.join("\n\n")}`, 1600);
}

/**
 * Génère une réponse : fournisseur préféré d'abord, puis bascule automatique
 * vers l'autre fournisseur configuré (Gemini ↔ Groq) en cas d'échec.
 */
export async function generateChatResponse(
  config: AIConfig,
  primary: AIProvider,
  userMessage: string,
  language: "fr" | "ar" | "en"
): Promise<ChatGeneration> {
  const retrieved = retrieveKnowledge(userMessage);
  const systemPrompt = buildSystemPrompt(retrieved.items, language);

  const candidates: AIProvider[] = [primary];
  candidates.push(primary === "gemini" ? "groq" : "gemini");
  const order = Array.from(new Set(candidates)).filter(
    (provider) => provider !== "none" && hasApiKey(provider, config)
  );

  if (order.length === 0) {
    throw new AIError("Aucun fournisseur IA configuré.", "provider_unavailable");
  }

  let lastError: AIError | null = null;

  for (const provider of order) {
    try {
      const raw = await callProvider(provider, config, systemPrompt, userMessage);
      return {
        text: trimResponse(raw, 2000),
        provider,
        items: retrieved.items,
        matched: retrieved.matched,
      };
    } catch (error) {
      lastError =
        error instanceof AIError
          ? error
          : new AIError("Erreur interne du fournisseur IA.", "internal");
      // On bascule vers le fournisseur de secours s'il est disponible.
      continue;
    }
  }

  const fallbackText = buildLocalFallback(retrieved.items, retrieved.matched, language);
  if (fallbackText) {
    console.warn("[AGDAL AI] Gemini indisponible — réponse construite depuis la base officielle.");
    return {
      text: fallbackText,
      provider: "local",
      items: retrieved.items,
      matched: true,
    };
  }

  throw lastError ?? new AIError("Service IA indisponible.", "provider_unavailable");
}

/* ---------- Action suggérée + sources ---------- */

export function detectAction(
  userMessage: string,
  language: "fr" | "ar" | "en"
): { type: "link"; label: string; href: string } | undefined {
  const text = normalize(userMessage);

  const labels = {
    scan: { fr: "Réserver un Scan gratuit", ar: "احجز تشخيصًا مجانيًا", en: "Book a free Scan" },
    tarifs: { fr: "Voir les tarifs", ar: "عرض الأسعار", en: "View pricing" },
    infra: { fr: "Découvrir BabInfra", ar: "اكتشف BabInfra", en: "Discover BabInfra" },
    academy: { fr: "Découvrir AGDAL Academy", ar: "اكتشف AGDAL Academy", en: "Discover AGDAL Academy" },
  };

  if (/(rendez|reserv|réserver|scan|diagnostic|babscan|contact|appel|rencontr|audit)/.test(text)) {
    return { type: "link", label: labels.scan[language], href: "/contact?solution=BabScan" };
  }
  if (/(tarif|prix|cout|coût|care|abonnement|combien|budget)/.test(text)) {
    return { type: "link", label: labels.tarifs[language], href: "/tarifs" };
  }
  if (/(infra|babinfra|pack|materiel|matériel|serveur|poste|reseau)/.test(text)) {
    return { type: "link", label: labels.infra[language], href: "/solutions/babinfra" };
  }
  if (/(formation|academy|sensibilisation|phishing|atelier)/.test(text)) {
    return { type: "link", label: labels.academy[language], href: "/solutions/agdal-academy" };
  }
  return undefined;
}

export function toPublicSources(
  items: KnowledgeItem[]
): Array<{ id: string; title: string; category: string }> {
  return items.slice(0, 3).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
  }));
}
