import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { portalRepository } from "@/lib/repositories/portal-repo";

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    const rl = checkRateLimit(`newsletter:${ip}`, 8, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Veuillez patienter avant de soumettre à nouveau." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Adresse email invalide." },
        { status: 400 }
      );
    }

    // Aucun prestataire d'envoi configuré : pas de fausse confirmation.
    // L'inscription ne sera confirmée que lorsqu'un service réel
    // (RESEND_API_KEY + audience) l'aura acceptée.
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Le Bulletin du Gardien n'est pas encore actif. Écrivez-nous à contact@agdal-it.ma pour être prévenu du lancement.",
        },
        { status: 503 }
      );
    }
    portalRepository.saveNewsletter(parsed.data.email);
    return NextResponse.json({
      ok: true,
      message: "Inscription enregistrée au Bulletin du Gardien.",
    });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'enregistrer votre inscription." },
      { status: 500 }
    );
  }
}
