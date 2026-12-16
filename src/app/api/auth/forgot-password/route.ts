import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez saisir une adresse email valide." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Si un compte est associé à cette adresse, les instructions de réinitialisation ont été préparées.",
    });
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
}
