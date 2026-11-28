// main.ts — entrypoint for the Indonesia in Numbers site.
// Runs on Node 22, standard library only. It gathers the static site
// (app/) and its screenshots into the output directory and writes the
// dossier the judge reads, using the kit's vendored library untouched.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function clearDir(dir) {
  // Clear a directory's CONTENTS without removing the directory itself:
  // in the grader /output is a mount point, and removing a mount point
  // fails (rmSync on it throws), killing the run before it starts.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main() {
  // Safety: never clear the repository itself, however MAKEFUN_OUTPUT_DIR
  // is set. Clearing /output is safe; clearing the repo would delete the entry.
  if (outDir === "" || resolve(outDir) === resolve(repoRoot)) {
    throw new Error(`refusing to clear ${outDir || "(empty output dir)"}`);
  }
  // Start clean so a stale file from an earlier run can never leak in.
  clearDir(outDir);

  const appDir = join(repoRoot, "app");
  const shotsDir = join(repoRoot, "screenshots");
  if (!existsSync(appDir)) throw new Error("app/ is missing from the repository");
  if (!existsSync(shotsDir)) throw new Error("screenshots/ is missing from the repository");
  const shots = readdirSync(shotsDir).filter((f) => !f.startsWith("."));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
  }

  copyTree(appDir, join(outDir, "app"));
  copyTree(shotsDir, join(outDir, "screenshots"));

  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
  // Keep the run deterministic: the same input must produce the same bytes.
  // buildDossier returns a Uint8Array, so compare bytes, not identity.
  const again = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  if (!Buffer.from(dossier).equals(Buffer.from(again))) {
    throw new Error("dossier is not deterministic");
  }
}

main();
