// Writes lib/lastmod.json: for each sitemap URL, the date of the last commit
// that touched that page's own source files.
//
// Run after committing page changes: npm run lastmod
// (Not at build time: Vercel builds from a shallow clone, where git history
// is incomplete.)
import { execFileSync } from "node:child_process";
import fs from "node:fs";

export const sources = {
  "/": ["app/page.tsx", "app/_home", "app/layout.tsx", "app/globals.css", "app/icon.svg", "app/fonts", "lib/brickBrain.js"],
};

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

if (git("rev-parse", "--is-shallow-repository") === "true") {
  throw new Error("Shallow clone: run `git fetch --unshallow` first.");
}

const dates = {};
for (const [path, files] of Object.entries(sources)) {
  for (const file of files) {
    if (!fs.existsSync(file)) throw new Error(`${path}: missing source ${file}`);
  }
  const dirty = git("status", "--porcelain", "--", ...files);
  if (dirty) console.warn(`! ${path} has uncommitted changes; dating it from its last commit:\n${dirty}`);
  const date = git("log", "-1", "--format=%cI", "--", ...files);
  if (!date) throw new Error(`${path}: no commits for its sources`);
  dates[path] = date;
}

fs.writeFileSync("lib/lastmod.json", JSON.stringify(dates, null, 2) + "\n");
for (const [path, date] of Object.entries(dates)) console.log(`${date}  ${path}`);
