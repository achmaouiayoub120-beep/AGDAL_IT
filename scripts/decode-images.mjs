// Décode les médias éditoriaux stockés en base64 texte
// (public/assets/real/*.{webp,jpg,mp4}.b64.txt) vers les fichiers servis
// par le site. Idempotent : ne réécrit que si absent ou différent.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), "public", "assets", "real");
if (!existsSync(dir)) process.exit(0);
for (const name of readdirSync(dir)) {
  if (!/\.(webp|jpe?g|png|mp4|webm)\.b64\.txt$/.test(name)) continue;
  const target = join(dir, name.replace(/\.b64\.txt$/, ""));
  const data = Buffer.from(readFileSync(join(dir, name), "utf8"), "base64");
  if (!existsSync(target) || !readFileSync(target).equals(data)) {
    writeFileSync(target, data);
    console.log(`decoded ${name} -> ${target}`);
  }
}
