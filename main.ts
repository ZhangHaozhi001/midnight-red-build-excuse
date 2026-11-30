// Midnight Red Build: Funniest Agent Excuse - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry line (92 characters, plain ASCII, no trailing newline):
// an AI coding agent's excuse for a build still red at midnight.
// Chosen over 7 other candidates in two review rounds; the revision round
// tightened "was written by me at" to "is mine from" with the joke intact.
const ENTRY = "The build failed because the last commit is mine from 2 AM, and even I don't trust that guy.";

// Self-check before writing: the competition gate accepts 1-180 characters of
// text. Fail loudly instead of writing an out-of-gate entry.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-180 character gate`);
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be plain ASCII");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

// Read-back verification: what landed on disk must match ENTRY exactly and
// still sit inside the gate, otherwise fail loudly.
const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the intended line");
}
if (written.length < 1 || written.length > 180) {
  throw new Error(`written entry length ${written.length} is outside the 1-180 character gate`);
}
