#!/usr/bin/env node
/**
 * Génère un hash scrypt pour PORTAL_USERS_JSON.
 * Usage : node scripts/hash-portal-password.mjs
 * Le mot de passe est lu sur stdin (jamais en argument, jamais affiché) ;
 * seul le hash est imprimé. Exemple :
 *   printf '%s' 'MonMotDePasse' | node scripts/hash-portal-password.mjs
 */
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const N = 32768;
const r = 8;
const p = 1;

let password = "";
process.stdin.setEncoding("utf8");
for await (const chunk of process.stdin) password += chunk;
password = password.replace(/\r?\n$/, "");

if (password.length < 12) {
  console.error("Mot de passe trop court : 12 caractères minimum.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = await scryptAsync(password, salt, 64, {
  N,
  r,
  p,
  maxmem: 256 * 1024 * 1024,
});
console.log(
  `scrypt$${N}$${r}$${p}$${salt.toString("base64")}$${hash.toString("base64")}`
);
