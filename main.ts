// The Most Honest Warning Label for Humans
// Writes exactly one line of plain text to entry.txt.
// Deterministic: no clock, no randomness, no network. Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Warning: Nods like it understands, then Googles it in the bathroom.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });

// No trailing newline: the file is exactly the line, one plain sentence.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
