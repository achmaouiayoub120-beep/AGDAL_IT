import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { authenticatePortalUser, isPortalConfigured } from "@/lib/auth/users";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SEC,
  createSessionToken,
  sessionCookieOptions,
} from "@/lib/auth/session";

/**
 * Connexion réelle Espace Client.
 * Comptes env serveur uniquement (admin simple PORTAL_ADMIN_* ou PORTAL_USERS_JSON scrypt),
 * session JWT HS256 signée avec AUTH_SECRET, cookie httpOnly/secure/sameSite.
 * Erreurs génériques (aucune énumération de comptes), rate-limit par IP+email.
 * Sans configuration env : message honnête, aucun accès.
 */
export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();

  let email = "";
  let password = "";
  try {
    const body = (await request.json()) as { email?: unknown; password?: unknown };
    if (typeof body.email === "string") email = body.email.trim().toLowerCase();
    if (typeof body.password === "string") password = body.password;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const rl = checkRateLimit(`login:${ip}:${email}`, 8, 5 * 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Trop de tentatives. Réessayez dans ${rl.retryAfterSec} s.` },
      { status: 429 }
    );
  }

  if (!isPortalConfigured()) {
    return NextResponse.json(
      {
        error:
          "Espace client en cours de configuration : l'accès n'est pas encore ouvert. Contactez-nous au +212 6 29 14 95 33 ou à contact@agdal-it.ma.",
        code: "portal_not_configured",
      },
      { status: 503 }
    );
  }

  if (!email || !password || password.length > 256) {
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect." },
      { status: 401 }
    );
  }

  const user = await authenticatePortalUser(email, password);
  if (!user) {
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect." },
      { status: 401 }
    );
  }

  const token = await createSessionToken(user);
  const res = NextResponse.json({
    ok: true,
    user: { email: user.email, name: user.name, role: user.role },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions(SESSION_MAX_AGE_SEC));
  return res;
}
