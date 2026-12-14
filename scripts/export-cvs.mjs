import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = resolve(root, "cv-maestro/cv-print.html");
const qrImages = [
  resolve(root, "public/cv-portfolio-qr.png"),
  resolve(root, "public/cv-portfolio-qr-en.png"),
];
const chromium = process.env.CHROMIUM_BIN || "chromium";
const profile = mkdtempSync(join(tmpdir(), "portfolio-cv-export-"));

try {
  for (const qrImage of qrImages) {
    if (!existsSync(qrImage)) {
      throw new Error(`Missing portfolio QR image: ${qrImage}`);
    }
  }

  for (const [lang, output] of [
    ["es", "public/cv.pdf"],
    ["en", "public/cv-en.pdf"],
  ]) {
    const url = `${pathToFileURL(source).href}?lang=${lang}`;
    execFileSync(
      chromium,
      [
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        `--user-data-dir=${join(profile, lang)}`,
        `--print-to-pdf=${resolve(root, output)}`,
        url,
      ],
      { stdio: "inherit" },
    );
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
