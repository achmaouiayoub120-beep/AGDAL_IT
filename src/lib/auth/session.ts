import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { PortalRole } from "@/lib/auth/users";

export const SESSION_COOKIE_NAME = "agdal_client_session";
export const SESSION_MAX_AGE_SEC = 24 * 60 * 60;

/**
 * Le secret de session vient UNIQUEMENT de l'environnement.
 * Aucun secret de secours codé en dur : sans AUTH_SECRET (32+ caractères),
 * aucune session ne peut être émise ni vérifiée - échec propre et explicite.
 */
export class AuthConfigError extends Error {
  constructor() {
    super("AUTH_SECRET manquant ou trop court (32 caractères minimum).");
    this.name = "AuthConfigError";
  }
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new AuthConfigError();
  return new TextEncoder().encode(secret);
}

export interface SessionUser {
  /** Identifiant propriétaire : l'email du compte (clé d'ownership). */
  id: string;
  email: string;
  name: string;
  role: PortalRole;
  roleLabel: string;
}

export function roleLabelFor(role: PortalRole): string {
  return role === "admin" ? "Administration AGDAL IT" : "Client AGDAL IT";
}

export async function createSessionToken(user: {
  email: string;
  name: string;
  role: PortalRole;
}): Promise<string> {
  return new SignJWT({ email: user.email, name: user.name, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.email)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SEC}s`)
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), { algorithms: ["HS256"] });
    if (
      !payload.sub ||
      typeof payload.email !== "string" ||
      payload.sub !== payload.email ||
      (payload.role !== "admin" && payload.role !== "client")
    ) {
      return null;
    }
    const role = payload.role as PortalRole;
    return {
      id: payload.email,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "Client AGDAL IT",
      role,
      roleLabel: roleLabelFor(role),
    };
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}
