import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { portalRepository } from "@/lib/repositories/portal-repo";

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
    const saved = portalRepository.saveContactSubmission({
      fullName: data.fullName,
      email: data.email,
      solution: data.solution,
    });

    // Envoi email réel si RESEND_API_KEY est configurée
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "noreply@agdal-it.ma",
          to: [process.env.CONTACT_TO_EMAIL || "contact@agdal-it.ma"],
          subject: `[Demande de devis] ${data.solution} — ${data.company}`,
          text: `Nom: ${data.fullName}\nEmail: ${data.email}\nEntreprise: ${data.company}\nTéléphone: ${data.phone}\nSolution: ${data.solution}\nBudget: ${data.budget || "Non précisé"}\n\nMessage:\n${data.message}`,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      id: saved.id,
      message: "Merci, nous vous répondons sous 24h.",
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors du traitement de votre demande." },
      { status: 500 }
    );
  }
}
