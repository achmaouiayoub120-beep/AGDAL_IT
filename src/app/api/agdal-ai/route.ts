import { NextResponse } from "next/server";
import {
  AIError,
  selectProvider,
  validateUserInput,
} from "@/lib/ai/provider";
import { loadAIConfig, toPublicAIConfig } from "@/lib/ai/config";
import {
  detectAction,
  generateChatResponse,
  toPublicSources,
} from "@/lib/ai/chat";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------- Limiteur de débit simple (par IP) ---------- */

const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60_000;

type RateStore = Map<string, number[]>;

function getRateStore(): RateStore {
  const globalStore = globalThis as unknown as { __agdalAiRateStore?: RateStore };
  if (!globalStore.__agdalAiRateStore) {
    globalStore.__agdalAiRateStore = new Map();
  }
  return globalStore.__agdalAiRateStore;
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(key: string): { allowed: boolean; retryAfter?: number } {
  const store = getRateStore();
  const now = Date.now();
  const recent = (store.get(key) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS);

  if (recent.length >= RATE_LIMIT) {
    const oldest = recent[0] ?? now;
    store.set(key, recent);
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  recent.push(now);
  store.set(key, recent);

  // Nettoyage opportuniste pour éviter une carte qui grandit indéfiniment.
  if (store.size > 500) {
    for (const [entryKey, stamps] of store) {
      if (stamps.every((stamp) => now - stamp >= RATE_WINDOW_MS)) {
        store.delete(entryKey);
      }
    }
  }

  return { allowed: true };
}

const NO_STORE = { "Cache-Control": "no-store" };

const CONTACT_ACTION = {
  type: "link" as const,
  label: "Formulaire de contact",
  href: "/contact",
};

/* ---------- GET /api/agdal-ai : état public du service ---------- */

export async function GET() {
  try {
    const config = loadAIConfig();
    const provider = selectProvider(config);
    const status = provider === "none" ? 503 : 200;
    return NextResponse.json(toPublicAIConfig(config, provider), {
      status,
      headers: NO_STORE,
    });
  } catch (error) {
    console.error("[AGDAL AI] Erreur config :", error);
    return NextResponse.json(
      { status: "unavailable", provider: "none" },
      { status: 500, headers: NO_STORE }
    );
  }
}

/* ---------- POST /api/agdal-ai : réponse de l'assistant ---------- */

export async function POST(request: Request) {
  let payload: { message?: unknown; language?: unknown };
  try {
    payload = (await request.json()) as { message?: unknown; language?: unknown };
  } catch {
    return NextResponse.json(
      { text: "Requête invalide.", status: "invalid" },
      { status: 400, headers: NO_STORE }
    );
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const language: "fr" | "ar" | "en" =
    payload.language === "ar" || payload.language === "en" ? payload.language : "fr";

  const validation = validateUserInput(message);
  if (!validation.valid) {
    return NextResponse.json(
      {
        text:
          language === "ar"
            ? "الرسالة غير صالحة."
            : language === "en"
              ? "Invalid message."
              : validation.error ?? "Message invalide.",
        status: "invalid",
      },
      { status: 400, headers: NO_STORE }
    );
  }

  const config = loadAIConfig();
  const provider = selectProvider(config);

  if (provider === "none") {
    return NextResponse.json(
      {
        text:
          "AGDAL AI n'est pas encore configuré sur cet environnement. Vous pouvez nous écrire directement via le formulaire de contact.",
        action: CONTACT_ACTION,
        status: "unavailable",
      },
      { status: 503, headers: NO_STORE }
    );
  }

  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        text:
          "Vous avez envoyé beaucoup de demandes en peu de temps. Réessayez dans une minute ou utilisez le formulaire de contact.",
        action: CONTACT_ACTION,
        status: "rate_limited",
      },
      {
        status: 429,
        headers: {
          ...NO_STORE,
          "Retry-After": String(rate.retryAfter ?? 60),
        },
      }
    );
  }

  try {
    const result = await generateChatResponse(config, provider, message, language);
    const action = detectAction(message, language);

    return NextResponse.json(
      {
        text: result.text,
        sources: toPublicSources(result.items),
        action,
        disclaimer:
          language === "ar"
            ? "إجابة آلية مبنية على المعلومات العمومية لـ AGDAL IT — لا تعوض التشخيص التقني."
            : language === "en"
              ? "Automated answer based on AGDAL IT public information — not a substitute for a technical diagnosis."
              : "Réponse assistée à partir des informations publiques AGDAL IT — ne remplace pas un diagnostic.",
        provider: result.provider,
      },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    if (error instanceof AIError) {
      if (error.code === "rate_limited") {
        return NextResponse.json(
          {
            text:
              "L'assistant est très sollicité pour le moment. Réessayez dans un instant ou écrivez-nous via le formulaire de contact.",
            action: CONTACT_ACTION,
            status: "rate_limited",
          },
          {
            status: 429,
            headers: {
              ...NO_STORE,
              ...(error.retryAfter
                ? { "Retry-After": String(error.retryAfter) }
                : {}),
            },
          }
        );
      }

      return NextResponse.json(
        {
          text:
            "L'assistant AGDAL AI est momentanément indisponible. Vous pouvez nous écrire via le formulaire de contact.",
          action: CONTACT_ACTION,
          status: "unavailable",
        },
        { status: 503, headers: NO_STORE }
      );
    }

    console.error("[AGDAL AI] Erreur inattendue :", error);
    return NextResponse.json(
      {
        text:
          "Une erreur est survenue. Réessayez ou utilisez le formulaire de contact.",
        action: CONTACT_ACTION,
        status: "error",
      },
      { status: 500, headers: NO_STORE }
    );
  }
}
