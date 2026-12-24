import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "agdal_client_session";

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
  id: string;
  email: string;
  name: string;
  roleLabel: string;
  isDemo: boolean;
}

export async function createSessionToken(user: SessionUser, rememberMe = false): Promise<string> {
  return new SignJWT({ sub: user.id, email: user.email, name: user.name, roleLabel: user.roleLabel, isDemo: user.isDemo })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(rememberMe ? "30d" : "24h")
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), { algorithms: ["HS256"] });
    if (!payload.sub || typeof payload.email !== "string") return null;
    return {
      id: payload.sub,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "Client AGDAL IT",
      roleLabel: typeof payload.roleLabel === "string" ? payload.roleLabel : "Client PME",
      isDemo: Boolean(payload.isDemo),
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
