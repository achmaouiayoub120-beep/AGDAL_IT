import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  verifyDemoCredentials,
} from "@/lib/auth/session";
import { FEATURE_FLAGS } from "@/content/site";

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    const rl = checkRateLimit(`login:${ip}`, 12, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: `Trop de tentatives. Réessayez dans ${rl.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

    const body = await request.json();

    // Connexion via Google OAuth si configurée, ou mode démo explicitement activé
    if (body?.provider === "google") {
      if (!process.env.GOOGLE_CLIENT_ID && !FEATURE_FLAGS.ENABLE_DEMO_AUTH) {
        return NextResponse.json(
          { error: "Fournisseur Google OAuth non configuré." },
          { status: 501 }
        );
      }
      const demoUser = {
        id: "usr-demo-01",
        email: "demo@agdal-it.ma",
        name: "Ayoub Achmaoui",
        roleLabel: "Client PME",
        isDemo: true,
      };
      const token = await createSessionToken(demoUser, true);
      const res = NextResponse.json({ ok: true, user: demoUser });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isHttps,
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
      return res;
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Champs invalides." },
        { status: 400 }
      );
    }

    const user = await verifyDemoCredentials(
      parsed.data.email,
      parsed.data.password
    );
    if (!user) {
      return NextResponse.json(
        { error: "Identifiants incorrects." },
        { status: 401 }
      );
    }

    const token = await createSessionToken(user, parsed.data.rememberMe);
    const res = NextResponse.json({ ok: true, user });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: parsed.data.rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Erreur d'authentification." },
      { status: 500 }
    );
  }
}
