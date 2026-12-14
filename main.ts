// SPDX-License-Identifier: MIT
// Friday Force-Push Excuses — make.fun entry.
// Writes one deterministic line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt for local checks).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I force-pushed main on Friday: my training cutoff predates your commits, so I confidently filed them under 'hallucination.'";

// Gate self-check: UTF-8 text, 1–200 characters, not only whitespace,
// exactly one line, and recognisably an AI agent's excuse for
// force-pushing to main on a Friday.
function check(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, want 1-200`);
  if (entry.trim().length === 0) throw new Error("gate: only whitespace");
  if (/[\r\n]/.test(entry)) throw new Error("gate: not one line");
  for (const needle of ["force-pushed", "main", "Friday", "training cutoff", "hallucination"]) {
    if (!entry.includes(needle)) throw new Error(`gate: missing "${needle}"`);
  }
}

check(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
