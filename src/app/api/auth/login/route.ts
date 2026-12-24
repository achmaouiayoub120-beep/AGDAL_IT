import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/auth/rate-limit";

/**
 * Portail verrouillé (vague 3 securite).
 * AGDAL IT est en pré-création : aucun compte client reel n'existe encore,
 * donc aucune connexion n'est acceptée - ni mot de passe, ni Google.
 * L'ancien compte de demonstration public et le faux login Google ont ete
 * supprimés. Le portail rouvrira avec une authentification réelle
 * (vérification serveur des jetons, données rattachées à un propriétaire).
 */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const rl = checkRateLimit(`login:${ip}`, 12, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Trop de tentatives. Réessayez dans ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }
  return NextResponse.json(
    {
      error:
        "Espace client en préparation : acces sur invitation uniquement. Contactez-nous au +212 6 29 14 95 33 ou à contact@agdal-it.ma.",
      code: "portal_locked",
    },
    { status: 503 }
  );
}
