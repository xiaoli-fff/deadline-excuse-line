/**
 * The Funniest Deadline Excuse — make.fun entry.
 *
 * Writes one line (the excuse) to the directory named by
 * MAKEFUN_OUTPUT_DIR (default /output) as entry.txt.
 *
 * Deterministic: no network, no randomness, no clock. Every run writes
 * the exact same bytes.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed the deadline because I was busy writing the funniest deadline excuse.";

// The sealed scorer only accepts UTF-8 text of 1 to 120 characters,
// not only white space, on a single line. Fail loudly here rather
// than shipping an invalid entry.
function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 120 || line.trim().length === 0) {
    throw new Error(`entry line must be 1-120 characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
