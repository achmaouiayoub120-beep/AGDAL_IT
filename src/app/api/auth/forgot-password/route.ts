import { NextResponse } from "next/server";

/**
 * Pas de réinitialisation par email à ce stade (aucun fournisseur email
 * transactionnel branché pour le portail). Réponse honnête, sans révéler
 * si un compte existe : l'administrateur régénère le hash du compte.
 */
export async function POST() {
  return NextResponse.json(
    {
      error:
        "La réinitialisation automatique n'est pas encore disponible. Contactez-nous au +212 6 29 14 95 33 ou à contact@agdal-it.ma pour régénérer votre accès.",
      code: "reset_unavailable",
    },
    { status: 503 }
  );
}
