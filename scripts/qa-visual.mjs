import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const DIFF_DIR = path.resolve("reference/diff");
const REF_DIR = path.resolve("reference");

const PAGES = [
  { id: "01-home", route: "/", ref: "ref-01-home.png", width: 1536, height: 1024, auth: false },
  { id: "02-a-propos", route: "/a-propos", ref: "ref-02-a-propos.png", width: 1672, height: 941, auth: false },
  { id: "03-solutions", route: "/solutions", ref: "ref-03-solutions.png", width: 1672, height: 941, auth: false },
  { id: "04-expertises", route: "/expertises", ref: "ref-04-expertises.png", width: 1672, height: 941, auth: false },
  { id: "05-etudes-conseils", route: "/etudes-conseils", ref: "ref-05-etudes-conseils.png", width: 1672, height: 941, auth: false },
  { id: "06-contact", route: "/contact", ref: "ref-06-contact.png", width: 1672, height: 941, auth: false },
  { id: "07-login", route: "/espace-client/login", ref: "ref-07-login.png", width: 1672, height: 941, auth: false },
  { id: "08-dashboard", route: "/espace-client", ref: "ref-08-dashboard.png", width: 1672, height: 941, auth: true },
];

function downscaleLuma(png, targetWidth = 384) {
  const scale = targetWidth / png.width;
  const targetHeight = Math.max(8, Math.round(png.height * scale));
  const out = new Float64Array(targetWidth * targetHeight);

  for (let y = 0; y < targetHeight; y++) {
    const sy = Math.min(png.height - 1, Math.floor(y / scale));
    for (let x = 0; x < targetWidth; x++) {
      const sx = Math.min(png.width - 1, Math.floor(x / scale));
      const idx = (sy * png.width + sx) * 4;
      const r = png.data[idx];
      const g = png.data[idx + 1];
      const b = png.data[idx + 2];
      out[y * targetWidth + x] = 0.299 * r + 0.587 * g + 0.114 * b;
    }
  }
  return { data: out, width: targetWidth, height: targetHeight };
}

function computeSSIM(pngA, pngB) {
  const a = downscaleLuma(pngA, 384);
  const b = downscaleLuma(pngB, 384);
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const win = 8;
  const C1 = (0.01 * 255) ** 2;
  const C2 = (0.03 * 255) ** 2;

  let ssimSum = 0;
  let windows = 0;

  for (let y = 0; y <= height - win; y += win) {
    for (let x = 0; x <= width - win; x += win) {
      let meanA = 0;
      let meanB = 0;
      const n = win * win;
      for (let dy = 0; dy < win; dy++) {
        for (let dx = 0; dx < win; dx++) {
          const i = (y + dy) * a.width + (x + dx);
          const j = (y + dy) * b.width + (x + dx);
          meanA += a.data[i];
          meanB += b.data[j];
        }
      }
      meanA /= n;
      meanB /= n;

      let varA = 0;
      let varB = 0;
      let covAB = 0;
      for (let dy = 0; dy < win; dy++) {
        for (let dx = 0; dx < win; dx++) {
          const da = a.data[(y + dy) * a.width + (x + dx)] - meanA;
          const db = b.data[(y + dy) * b.width + (x + dx)] - meanB;
          varA += da * da;
          varB += db * db;
          covAB += da * db;
        }
      }
      varA /= n - 1;
      varB /= n - 1;
      covAB /= n - 1;

      const ssim =
        ((2 * meanA * meanB + C1) * (2 * covAB + C2)) /
        ((meanA * meanA + meanB * meanB + C1) * (varA + varB + C2));
      ssimSum += ssim;
      windows++;
    }
  }
  return windows > 0 ? ssimSum / windows : 0;
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith("--only="));
  const onlyFilter = onlyArg ? onlyArg.split("=")[1] : null;
  const targets = onlyFilter ? PAGES.filter((p) => p.id.includes(onlyFilter)) : PAGES;

  fs.mkdirSync(DIFF_DIR, { recursive: true });

  const execPath = chromium.executablePath();
  const launchOpts = { headless: true };
  if (fs.existsSync(execPath)) {
    launchOpts.executablePath = execPath;
  } else if (fs.existsSync("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe")) {
    launchOpts.channel = "chrome";
  } else if (fs.existsSync("C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe")) {
    launchOpts.channel = "msedge";
  }
  const browser = await chromium.launch(launchOpts);
  const results = [];

  try {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();

    let loggedIn = false;

    for (const item of targets) {
      if (item.auth && !loggedIn) {
        await page.setViewportSize({ width: 1672, height: 941 });
        await page.goto(`${BASE_URL}/espace-client/login`, { waitUntil: "networkidle" });
        await page.fill('input[type="email"]', "demo@agdal-it.ma");
        await page.fill('input[type="password"]', "Demo#2026");
        await Promise.all([
          page.waitForURL("**/espace-client", { timeout: 15000 }),
          page.click('button[type="submit"]'),
        ]);
        loggedIn = true;
      }

      const consoleErrors = [];
      const failedRequests = [];
      const onConsole = (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      };
      const onPageError = (err) => consoleErrors.push(String(err));
      const onResponse = (res) => {
        if (res.status() >= 400 && !res.url().includes("favicon")) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      };

      page.on("console", onConsole);
      page.on("pageerror", onPageError);
      page.on("response", onResponse);

      await page.setViewportSize({ width: item.width, height: item.height });
      await page.goto(`${BASE_URL}${item.route}`, { waitUntil: "networkidle" });
      await page.addStyleTag({
        content:
          "*, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition-duration: 0s !important; }",
      });
      await page.evaluate(async () => {
        await document.fonts.ready;
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true });
                  img.addEventListener("error", resolve, { once: true });
                })
          )
        );
      });
      await page.waitForTimeout(300);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );

      const renderPath = path.join(DIFF_DIR, `render-${item.id}.png`);
      const diffPath = path.join(DIFF_DIR, `diff-${item.id}.png`);
      await page.screenshot({ path: renderPath, fullPage: false });

      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("response", onResponse);

      const refPath = path.join(REF_DIR, item.ref);
      const refPng = PNG.sync.read(fs.readFileSync(refPath));
      const renderPng = PNG.sync.read(fs.readFileSync(renderPath));

      const width = Math.min(refPng.width, renderPng.width);
      const height = Math.min(refPng.height, renderPng.height);
      const diffPng = new PNG({ width, height });

      const mismatched = pixelmatch(
        refPng.data,
        renderPng.data,
        diffPng.data,
        width,
        height,
        { threshold: 0.16 }
      );
      fs.writeFileSync(diffPath, PNG.sync.write(diffPng));

      const ssim = computeSSIM(refPng, renderPng);
      const mismatchPct = ((mismatched / (width * height)) * 100).toFixed(2);

      const entry = {
        ...item,
        ssim: Number(ssim.toFixed(4)),
        mismatchPct: Number(mismatchPct),
        overflow,
        consoleErrors,
        failedRequests,
      };
      results.push(entry);
      console.log(
        `${item.id}: SSIM=${entry.ssim} | pixelDiff=${entry.mismatchPct}% | overflow=${overflow} | consoleErrors=${consoleErrors.length}`
      );
    }
  } finally {
    await browser.close();
  }

  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<title>AGDAL IT — Rapport Diff Visuel</title>
<style>
  body { margin: 0; padding: 24px; background: #020b1d; color: #f5f7fa; font-family: system-ui, sans-serif; }
  h1 { margin: 0 0 8px; color: #ffd879; }
  .summary { margin-bottom: 24px; color: #b9c5e3; }
  .card { background: #081528; border: 1px solid rgba(214,168,73,0.35); border-radius: 16px; padding: 16px; margin-bottom: 28px; }
  .meta { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin-bottom: 12px; font-size: 14px; }
  .badge { padding: 4px 10px; border-radius: 999px; background: rgba(242,181,68,0.16); color: #ffd879; font-weight: 600; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .grid img { width: 100%; height: auto; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); display: block; }
  .label { font-size: 12px; color: #b9c5e3; margin-bottom: 4px; }
</style>
</head>
<body>
  <h1>AGDAL IT — Comparaison Visuelle (Référence vs Rendu vs Diff)</h1>
  <p class="summary">Généré le ${new Date().toISOString()} sur ${BASE_URL}</p>
  ${results
    .map(
      (r) => `<section class="card">
      <div class="meta">
        <strong>${r.id}</strong> (<code>${r.route}</code> · ${r.width}×${r.height})
        <span class="badge">SSIM: ${r.ssim}</span>
        <span class="badge">Pixel diff: ${r.mismatchPct}%</span>
        <span>Overflow horizontal: ${r.overflow ? "OUI" : "Non"}</span>
        <span>Erreurs console: ${r.consoleErrors.length}</span>
      </div>
      <div class="grid">
        <div><div class="label">Référence (${r.ref})</div><img src="../${r.ref}" alt="Référence ${r.id}" /></div>
        <div><div class="label">Rendu</div><img src="./render-${r.id}.png" alt="Rendu ${r.id}" /></div>
        <div><div class="label">Diff (pixelmatch)</div><img src="./diff-${r.id}.png" alt="Diff ${r.id}" /></div>
      </div>
    </section>`
    )
    .join("\n")}
</body>
</html>`;

  fs.writeFileSync(path.join(DIFF_DIR, "index.html"), html, "utf8");
  fs.writeFileSync(path.join(DIFF_DIR, "report.json"), JSON.stringify(results, null, 2), "utf8");
  console.log(`Rapport écrit dans ${path.join(DIFF_DIR, "index.html")}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
