import type { AIConfig, AIProvider } from "./provider";

/**
 * Charge la configuration IA depuis l'environnement (côté serveur uniquement).
 * Les clés ne doivent jamais être renvoyées au client.
 */
export function loadAIConfig(): AIConfig {
  const rawProvider = (process.env.AI_PROVIDER ?? "gemini").trim().toLowerCase();
  const provider: AIProvider = rawProvider === "groq" ? "groq" : "gemini";

  return {
    provider,
    geminiApiKey: process.env.GEMINI_API_KEY?.trim() || undefined,
    groqApiKey: process.env.GROQ_API_KEY?.trim() || undefined,
    model: process.env.AI_MODEL?.trim() || "gemini-flash-lite-latest",
  };
}

export interface PublicAIConfig {
  status: "available" | "unavailable";
  provider: AIProvider;
}

/**
 * Vue publique et sûre de la configuration : jamais de clé, jamais d'URL.
 */
export function toPublicAIConfig(config: AIConfig, provider: AIProvider): PublicAIConfig {
  return {
    status: provider === "none" ? "unavailable" : "available",
    provider,
  };
}
