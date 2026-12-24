import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/auth/rate-limit";

const CONTACT_FALLBACK =
  "Votre demande n'a pas pu être transmise. Écrivez-nous à contact@agdal-it.ma ou appelez le +212 6 29 14 95 33.";

/**
 * Succès uniquement si la demande est réellement acceptée par le service
 * d'envoi. Sans RESEND_API_KEY configurée, erreur honnête (503) avec les
 * coordonnées directes — jamais de faux succès.
 */
export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    const rl = checkRateLimit(`contact:${ip}`, 6, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Trop de tentatives. Veuillez réessayer dans ${rl.retryAfterSec} secondes.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Données invalides.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    const data = parsed.data;

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json({ error: CONTACT_FALLBACK }, { status: 503 });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "noreply@agdal-it.ma",
        to: [process.env.CONTACT_TO_EMAIL || "contact@agdal-it.ma"],
        reply_to: data.email,
        subject: `[Demande AGDAL IT] ${data.solution} — ${data.company}`,
        text: `Nom: ${data.fullName}\nEmail: ${data.email}\nEntreprise: ${data.company}\nTéléphone: ${data.phone}\nSolution: ${data.solution}\nBudget: ${data.budget || "Non précisé"}\n\nMessage:\n${data.message}`,
      }),
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null);

    if (!response || !response.ok) {
      return NextResponse.json({ error: CONTACT_FALLBACK }, { status: 502 });
    }

    return NextResponse.json({
      ok: true,
      message:
        "Merci, votre demande est bien transmise. Nous vous répondons sous 48 h ouvrées.",
    });
  } catch {
    return NextResponse.json({ error: CONTACT_FALLBACK }, { status: 500 });
  }
}
