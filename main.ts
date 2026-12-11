import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to install updates. Your 40 unsaved tabs have 10 minutes to say goodbye to the versions of you that opened them.";

if (line.length > 199) {
  throw new Error(`entry line too long: ${line.length} chars (max 199)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
