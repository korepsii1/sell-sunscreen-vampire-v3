import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repo from this file's own location, never from the working
// directory: the grader runs `node /bot/main.ts` with cwd `/`, so a relative
// path like "entry.txt" would resolve nowhere and crash the entry.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

// Write to an absolute output directory: the grader mounts the repo
// read-only, so writing next to the source (e.g. ./out) would fail.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = readFileSync(join(botDir, "entry.txt"), "utf8");
if (entry.trim().length < 1 || entry.length > 199) throw new Error("entry gate: must be 1-199 chars");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "entry.txt"), join(outDir, "entry.txt"));
console.log("entry written to " + join(outDir, "entry.txt"));
