import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "agdal_client_session";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.AUTH_SECRET || "agdal-it-local-demo-secret-key-2026-change-in-prod";
  return new TextEncoder().encode(secret);
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  roleLabel: string;
  isDemo: boolean;
}

// Hash précalculé de "Demo#2026" via bcrypt (10 rounds) — vérifié côté serveur uniquement
const DEMO_EMAIL = "demo@agdal-it.ma";
const DEMO_PASSWORD_HASH = bcrypt.hashSync("Demo#2026", 8);

export async function verifyDemoCredentials(
  email: string,
  password: string
): Promise<SessionUser | null> {
  if (email.trim().toLowerCase() !== DEMO_EMAIL) {
    return null;
  }
  const ok = await bcrypt.compare(password, DEMO_PASSWORD_HASH);
  if (!ok) return null;

  return {
    id: "usr-demo-01",
    email: DEMO_EMAIL,
    name: "Ayoub Achmaoui",
    roleLabel: "Client PME",
    isDemo: true,
  };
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
