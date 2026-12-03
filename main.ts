// The One Percent Excuse — make.fun entry.
//
// The entry is exactly one line: the excuse a laptop gives as it dies at
// one percent battery. The laptop speaks in the first person, and the joke
// is meta: it burns its last percent of power composing the excuse itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "I spent my last one percent writing this excuse.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace, so refuse to write anything that would fail it instead of
// silently emitting an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes("\n")
) {
  throw new Error("entry line fails the gate: must be one line of 1-200 characters");
}

// The grader sandbox mounts the output directory at /output. An
// OUTPUT_DIR override exists only so the entry can be verified locally.
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
