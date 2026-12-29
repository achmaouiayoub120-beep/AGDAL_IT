import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt) as (
  password: string,
  salt: Buffer,
  keylen: number,
  options: { N: number; r: number; p: number; maxmem: number }
) => Promise<Buffer>;

export type PortalRole = "admin" | "client";

export interface PortalUser {
  email: string;
  name: string;
  role: PortalRole;
  passwordHash: string;
}

/**
 * Comptes définis UNIQUEMENT par l'environnement serveur :
 * PORTAL_USERS_JSON = [{"email":"...","passwordHash":"scrypt$N$r$p$saltB64$hashB64","name":"...","role":"admin|client"}]
 * Aucun mot de passe en clair, aucun compte codé en dur.
 */
export function getPortalUsers(): PortalUser[] | null {
  const raw = process.env.PORTAL_USERS_JSON;
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    const users: PortalUser[] = [];
    for (const entry of parsed) {
      if (typeof entry !== "object" || entry === null) return null;
      const e = entry as Record<string, unknown>;
      if (
        typeof e.email !== "string" ||
        typeof e.passwordHash !== "string" ||
        !e.passwordHash.startsWith("scrypt$") ||
        typeof e.name !== "string" ||
        (e.role !== "admin" && e.role !== "client")
      ) {
        return null;
      }
      users.push({
        email: e.email.trim().toLowerCase(),
        name: e.name,
        role: e.role,
        passwordHash: e.passwordHash,
      });
    }
    return users;
  } catch {
    return null;
  }
}

export function isPortalConfigured(): boolean {
  const secret = process.env.AUTH_SECRET;
  return Boolean(secret && secret.length >= 32 && getPortalUsers());
}

async function verifyScrypt(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isInteger(N) || N < 16384 || N > 262144 || (N & (N - 1)) !== 0) return false;
  if (!Number.isInteger(r) || r < 1 || r > 32 || !Number.isInteger(p) || p < 1 || p > 16) return false;
  const salt = Buffer.from(parts[4], "base64");
  const expected = Buffer.from(parts[5], "base64");
  if (salt.length < 16 || expected.length < 32 || expected.length > 128) return false;
  const derived = await scryptAsync(password, salt, expected.length, {
    N,
    r,
    p,
    maxmem: 256 * 1024 * 1024,
  });
  return timingSafeEqual(derived, expected);
}

// Hash factice (mot de passe aléatoire inconnu) : égalise le temps de
// réponse quand l'email n'existe pas, contre l'énumération de comptes.
const DUMMY_HASH =
  "scrypt$32768$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";

export async function authenticatePortalUser(
  email: string,
  password: string
): Promise<PortalUser | null> {
  const users = getPortalUsers();
  if (!users) return null;
  const user = users.find((u) => u.email === email.trim().toLowerCase());
  const ok = await verifyScrypt(password, user?.passwordHash ?? DUMMY_HASH);
  return ok && user ? user : null;
}
