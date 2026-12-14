// AI Coworker One-Liner Sprint entry.
// Writes the one-liner to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI coworker labeled the shared drive so well that FINAL_v7 finally stopped lying.";

// Self-check before writing: at most 120 characters, one sentence.
const terminators = [...line].filter((ch) => ".!?".includes(ch)).length;
if (line.length > 120 || terminators !== 1 || line.includes("\n")) {
  console.error(
    `self-check failed: ${line.length} chars, ${terminators} terminators`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
