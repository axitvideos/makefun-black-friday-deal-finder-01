// Phone-size screenshots: same approach as the shared take-shots.mjs tool
// (serve serve.ts on port 8901, cached Playwright Chromium), but with a
// 390x844 viewport and only the shots listed in shots-phone.json.
// Usage: node shots-phone.mjs <repo-dir>
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { join, resolve } from "node:path";

const repo = resolve(process.argv[2]);
const shots = JSON.parse(readFileSync(join(repo, "shots-phone.json"), "utf8"));
const port = 8901;

const server = spawn("node", ["serve.ts", "--port", String(port)], { cwd: repo, stdio: "ignore" });
const executablePath = process.env.HOME + "/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";

try {
  const browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.on("pageerror", (err) => console.log("PAGEERROR", String(err)));
  page.on("requestfailed", (req) => console.log("REQFAIL", req.url()));
  page.on("request", (req) => {
    const url = new URL(req.url());
    if (url.port !== String(port)) console.log("EXTERNAL REQUEST", req.url());
  });
  for (const shot of shots) {
    const url = `http://127.0.0.1:${port}/${shot.query}`;
    await page.goto(url, { waitUntil: "load" });
    await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 120000 });
    await page.screenshot({ path: join(repo, "screenshots", shot.name), type: "jpeg", quality: 86 });
    console.log("shot", shot.name);
  }
  await browser.close();
} finally {
  server.kill();
}
