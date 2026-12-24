import { NextResponse } from "next/server";
import { selectProvider } from "@/lib/ai/provider";
import { loadAIConfig, toPublicAIConfig } from "@/lib/ai/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/agdal-ai/config : indique si l'assistant est disponible, sans aucune clé.
export async function GET() {
  try {
    const config = loadAIConfig();
    const provider = selectProvider(config);
    return NextResponse.json(toPublicAIConfig(config, provider), {
      status: provider === "none" ? 503 : 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[AGDAL AI] Erreur config :", error);
    return NextResponse.json(
      { status: "unavailable", provider: "none" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
