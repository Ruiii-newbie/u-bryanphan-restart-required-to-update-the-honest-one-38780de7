import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "Restart required to install updates. Your 40 unsaved tabs have 10 minutes to say goodbye to the versions of you that opened them.";

if (ENTRY_LINE.length > 199) {
  throw new Error(
    `entry line is ${ENTRY_LINE.length} chars, over the 199-char limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE + "\n", "utf8");
