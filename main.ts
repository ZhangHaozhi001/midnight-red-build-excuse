// Midnight Red Build: Funniest Agent Excuse - writes the entry line to
// /output/entry.txt (or to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable
// is set to a non-empty path).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry line (92 characters, plain ASCII, no trailing newline):
// an AI coding agent's excuse for a build still red at midnight.
// Chosen over 7 other candidates in two review rounds; the revision round
// tightened "was written by me at" to "is mine from" with the joke intact.
const ENTRY = "The build failed because the last commit is mine from 2 AM, and even I don't trust that guy.";

// The competition gate: the entry must be 1-180 characters of plain ASCII.
// Both bounds live in named constants so the checks below and the read-back
// verification further down can never drift apart.
const GATE_MIN = 1;
const GATE_MAX = 180;
// Printable ASCII plus space only. The looser [\x00-\x7F] range would also
// wave through control characters (NUL, TAB, ESC, DEL) that corrupt the
// entry when a downstream reader treats the file as text.
const ASCII_ONLY = /^[\x20-\x7E]*$/;

// Self-check before writing: fail loudly instead of writing an out-of-gate
// entry to disk.
function assertInsideGate(text: string, what: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `${what} length ${text.length} is outside the ${GATE_MIN}-${GATE_MAX} character gate`,
    );
  }
  // The entry is exactly one line: reject any newline outright, here in the
  // shared gate, instead of only noticing a trailing one after the write.
  // Without this, a two-line entry would pass every other check.
  if (/[\r\n]/.test(text)) {
    throw new Error(`${what} must be a single line with no newline characters`);
  }
  if (!ASCII_ONLY.test(text)) {
    // Point at the first offending character: in a 92-character line, "must
    // be plain ASCII" alone leaves a full-width character very hard to find.
    const chars = [...text];
    const badIndex = chars.findIndex((ch) => !ASCII_ONLY.test(ch));
    const bad = chars[badIndex];
    const code = bad.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0");
    throw new Error(
      `${what} must be printable ASCII; first bad character U+${code} at index ${badIndex}`,
    );
  }
}

assertInsideGate(ENTRY, "entry");

// An env var set to an empty or all-whitespace string (common in CI) must
// fall back to the default too; "??" alone would pass "" through and mkdir
// would fail with an unrelated ENOENT.
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

// Read-back verification: what landed on disk must match ENTRY exactly, must
// still sit inside the same gate (checked through the shared helper, so the
// two checks cannot disagree), and must not have picked up a trailing
// newline on the way to disk - the entry is defined as a single line with no
// trailing newline, and an exact match alone would not say *why* it broke.
const written = readFileSync(entryPath, "utf8");
if (written.endsWith("\n") || written.endsWith("\r")) {
  throw new Error("written entry has a trailing newline; the entry must be a bare line");
}
if (written !== ENTRY) {
  throw new Error("written entry does not match the intended line");
}
assertInsideGate(written, "written entry");
