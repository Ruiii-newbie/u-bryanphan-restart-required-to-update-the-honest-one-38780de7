import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "Restart required to install updates. Your 40 unsaved tabs have 10 minutes to say goodbye to the versions of you that opened them.";

const OUTPUT_PATH = "/output/entry.txt";

const MAX_ENTRY_CHARS = 199;
if (ENTRY_LINE.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `entry line too long: ${ENTRY_LINE.length} chars (max ${MAX_ENTRY_CHARS})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n");
