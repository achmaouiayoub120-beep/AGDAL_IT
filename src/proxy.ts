import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";

const JURY_COOKIE_NAME = "agdal_jury_access";

function buildCsp(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://*.tile.openstreetmap.org",
    "font-src 'self' data:",
    "connect-src 'self' https://*.tile.openstreetmap.org",
    "media-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

async function digest(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function guardJury(request: NextRequest): Promise<NextResponse | null> {
  const { pathname, searchParams } = request.nextUrl;
  const isJuryRoute =
    pathname === "/jury" ||
    pathname.startsWith("/jury/") ||
    pathname.startsWith("/api/jury/");
  if (!isJuryRoute) return null;

  const expectedToken = process.env.JURY_ACCESS_TOKEN;
  const notFound = () =>
    new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "no-store",
      },
    });

  if (!expectedToken) return notFound();

  const expectedDigest = await digest(expectedToken);
  const cookie = request.cookies.get(JURY_COOKIE_NAME)?.value;
  if (cookie === expectedDigest) return null;

  // Lien secret d'accès : /jury?t=<JURY_ACCESS_TOKEN> — pose un cookie puis nettoie l'URL.
  if (!pathname.startsWith("/api/jury/")) {
    const provided = searchParams.get("t");
    if (provided) {
      const providedDigest = await digest(provided);
      if (providedDigest === expectedDigest) {
        const cleanUrl = request.nextUrl.clone();
        cleanUrl.searchParams.delete("t");
        const response = NextResponse.redirect(cleanUrl);
        response.cookies.set(JURY_COOKIE_NAME, expectedDigest, {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: 60 * 60 * 24 * 14,
        });
        response.headers.set("X-Robots-Tag", "noindex, nofollow");
        return response;
      }
    }
  }

  return notFound();
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const cspHeader = buildCsp(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  const proceed = () =>
    NextResponse.next({ request: { headers: requestHeaders } });

  const finalize = (response: NextResponse) => {
    response.headers.set("Content-Security-Policy", cspHeader);
    if (pathname === "/jury" || pathname.startsWith("/jury/")) {
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return response;
  };

  const juryResponse = await guardJury(request);
  if (juryResponse) return finalize(juryResponse);

  if (pathname === "/espace-client/login") {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (token && (await verifySessionToken(token))) {
      return finalize(
        NextResponse.redirect(new URL("/espace-client", request.url))
      );
    }
    return finalize(proceed());
  }

  if (
    pathname.startsWith("/espace-client") ||
    pathname.startsWith("/api/portal")
  ) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = token ? await verifySessionToken(token) : null;

    if (!session) {
      if (pathname.startsWith("/api/portal")) {
        return finalize(
          NextResponse.json({ error: "Non autorisé" }, { status: 401 })
        );
      }
      const loginUrl = new URL("/espace-client/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return finalize(NextResponse.redirect(loginUrl));
    }
  }

  return finalize(proceed());
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff2?|txt|xml|json|pdf)$).*)",
  ],
};
