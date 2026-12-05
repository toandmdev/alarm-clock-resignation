// Your Alarm Clock's Resignation Letter, In One Line. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter =
  "After 1,412 snoozes, please accept my resignation, effective 7:00, 7:09, 7:18 and 7:27; I have briefed the smoke detector on mornings, and it does not do snooze.";

// The gate: UTF-8 text of 1 to 199 characters, not only white space.
const chars = [...letter].length;
if (chars < 1 || chars > 199 || letter.trim() === "") {
  throw new Error(`entry must be 1-199 non-blank characters, got ${chars}`);
}

// Output dir: first argument (local runs), else OUTPUT_DIR, else the grader's /output.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
console.log(`wrote ${[...letter].length} chars`);
