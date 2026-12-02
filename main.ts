// Late Again: Funniest One-Line Excuse
// u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
//
// The entry is one original line, under 160 characters, that reads like a
// real excuse told to a boss: deadpan, self-contained, and built on a
// premise the field is not using (no alarm, no traffic, no dog, no smart
// lock, no goose). The laugh lands on the last four words — the mirror
// means he spent ten minutes politely letting himself go first.
//
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) with no trailing newline, then reads it back
// to confirm the file holds exactly the validated line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I got stuck in the revolving door with a man carrying a mirror and spent ten minutes politely letting myself go first.";

const MAX_CHARS = 159;

function main(): void {
  const line = EXCUSE.trim();

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `excuse must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("excuse must end with sentence-ending punctuation");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("excuse must not contain consecutive whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, line, "utf8");

  const written = readFileSync(entryPath, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the validated excuse");
  }

  console.log(`wrote entry.txt (${line.length} chars, ${Buffer.byteLength(line, "utf8")} bytes)`);
}

main();
