import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/auth/rate-limit";

// L'espace client V3 est accessible uniquement sur invitation.
// La connexion par identifiants de démonstration est désactivée sur les pages publiques.
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const rl = checkRateLimit(`login:${ip}`, 12, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Trop de tentatives. Veuillez réessayer dans ${rl.retryAfterSec} secondes.` },
      { status: 429 }
    );
  }

  return NextResponse.json(
    {
      error:
        "L'espace client est accessible sur invitation. Contactez votre interlocuteur AGDAL IT.",
    },
    { status: 403 }
  );
}
