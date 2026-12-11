#!/usr/bin/env node
/**
 * Regenerates public/resume/Auwalu-Muhammad-Izziddin-Resume.pdf by printing the /resume page
 * with a locally installed Chrome or Edge in headless mode.
 *
 * Usage:
 *   npm run build && npm run start      # in one terminal
 *   npm run resume:pdf                  # in another (defaults to http://localhost:3000)
 *   RESUME_URL=http://localhost:3100/resume npm run resume:pdf
 *   CHROME_PATH=/path/to/chrome npm run resume:pdf
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "public/resume/Auwalu-Muhammad-Izziddin-Resume.pdf");
const url = process.env.RESUME_URL ?? "http://localhost:3000/resume";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

mkdirSync(dirname(out), { recursive: true });
// Throwaway profile so the run never touches your normal browser profile.
const profile = mkdtempSync(join(tmpdir(), "resume-pdf-"));
const result = spawnSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--user-data-dir=${profile}`,
    "--no-pdf-header-footer",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "inherit", timeout: 60_000 },
);
try {
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
} catch {
  // The browser can hold the temp profile briefly on Windows; it is safe to leave behind.
}

if (result.status !== 0 || !existsSync(out)) {
  console.error("PDF generation failed. Is the site running at", url, "?");
  process.exit(1);
}
console.log(`Resume written to ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
