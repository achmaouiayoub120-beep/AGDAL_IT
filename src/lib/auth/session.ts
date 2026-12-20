import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "agdal_client_session";

function getJwtSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.trim().length < 32) {
    throw new Error(
      "AUTH_SECRET est obligatoire (32 caractères minimum) pour signer les sessions."
    );
  }
  return new TextEncoder().encode(secret);
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  roleLabel: string;
  isDemo: boolean;
}

export async function createSessionToken(
  user: SessionUser,
  rememberMe = false
): Promise<string> {
  const expiration = rememberMe ? "30d" : "24h";
  return new SignJWT({
    sub: user.id,
    email: user.email,
    name: user.name,
    roleLabel: user.roleLabel,
    isDemo: user.isDemo,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiration)
    .sign(getJwtSecret());
}

export async function verifySessionToken(
  token: string
): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (!payload.sub || typeof payload.email !== "string") return null;
    return {
      id: payload.sub,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "Client AGDAL IT",
      roleLabel:
        typeof payload.roleLabel === "string" ? payload.roleLabel : "Client PME",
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
