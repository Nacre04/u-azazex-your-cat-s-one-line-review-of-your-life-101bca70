// Your Cat's One-Line Review of Your Life Choices — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–199 characters, not only whitespace, one line.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Two stars. He works fourteen hours a day to afford a bed I refuse to sleep in, then apologises with tuna — loyal staff, tragic priorities, keeping him anyway.";

// Gate check (mirrors the kit: 1–199 characters, not only whitespace, one line).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–199`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("gate failed: entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Round-trip check: read the file back and verify it is byte-for-byte the entry,
// with no trailing newline.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip failed: entry.txt content differs from ENTRY");
}
if (roundTrip.endsWith("\n")) {
  throw new Error("round-trip failed: entry.txt ends with a newline");
}
console.log(`wrote ${chars} characters to ${outPath}`);
