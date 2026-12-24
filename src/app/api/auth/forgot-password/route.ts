import { NextResponse } from "next/server";

/** Portail verrouillé : aucun compte n'existe, aucune réinitialisation. */
export async function POST() {
  return NextResponse.json(
    {
      error:
        "Espace client en préparation : aucun compte n'existe encore. Contactez-nous au +212 6 29 14 95 33 ou à contact@agdal-it.ma.",
      code: "portal_locked",
    },
    { status: 503 }
  );
}
