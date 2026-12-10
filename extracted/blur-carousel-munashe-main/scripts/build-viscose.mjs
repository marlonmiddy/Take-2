// Builds the untouched Viscose app as a static export served by the host at
// /viscose/. Same origin is what lets the experience shell prove the ring is
// actually on screen before revealing it, and intercept Viscose's own return
// controls — neither is possible across origins without changing Viscose.
//
// Viscose's source and config are never edited. It is copied to a staging
// directory and built there with a wrapper config that layers export settings
// over its own next.config.
//
//   node scripts/build-viscose.mjs            always rebuild
//   node scripts/build-viscose.mjs --if-stale rebuild only if sources changed

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "viscose");
const stage = path.join(root, ".aurexis", "viscose-stage");
const output = path.join(root, "public", "viscose");
const stampFile = path.join(output, ".build-stamp");

const SKIP = new Set(["node_modules", ".next", "out"]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function fingerprint() {
  const hash = createHash("sha1");
  for (const file of walk(source).sort()) {
    const stat = fs.statSync(file);
    hash.update(`${path.relative(source, file)}:${stat.size}:${stat.mtimeMs}\n`);
  }
  return hash.digest("hex");
}

const stamp = fingerprint();
if (
  process.argv.includes("--if-stale") &&
  fs.existsSync(stampFile) &&
  fs.readFileSync(stampFile, "utf8") === stamp
) {
  console.log("[viscose] export is up to date");
  process.exit(0);
}

if (!fs.existsSync(path.join(source, "node_modules"))) {
  console.log("[viscose] installing dependencies");
  const install = spawnSync("npm", ["ci", "--no-audit", "--no-fund"], {
    cwd: source,
    stdio: "inherit",
  });
  if (install.status !== 0) process.exit(install.status ?? 1);
}

fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });
for (const entry of fs.readdirSync(source)) {
  if (SKIP.has(entry)) continue;
  fs.cpSync(path.join(source, entry), path.join(stage, entry), {
    recursive: true,
  });
}
fs.symlinkSync(path.join(source, "node_modules"), path.join(stage, "node_modules"), "dir");

fs.renameSync(
  path.join(stage, "next.config.mjs"),
  path.join(stage, "next.config.original.mjs")
);
fs.writeFileSync(
  path.join(stage, "next.config.mjs"),
  `import original from "./next.config.original.mjs";

export default {
  ...original,
  output: "export",
  basePath: "/viscose",
  trailingSlash: true,
  images: { ...(original.images ?? {}), unoptimized: true },
  turbopack: { ...(original.turbopack ?? {}), root: ${JSON.stringify(root)} },
};
`
);

console.log("[viscose] building static export");
const build = spawnSync(
  path.join(source, "node_modules", ".bin", "next"),
  ["build"],
  { cwd: stage, stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } }
);
if (build.status !== 0) process.exit(build.status ?? 1);

fs.rmSync(output, { recursive: true, force: true });
fs.cpSync(path.join(stage, "out"), output, { recursive: true });
fs.writeFileSync(stampFile, stamp);
console.log(`[viscose] exported to ${path.relative(root, output)}/`);
