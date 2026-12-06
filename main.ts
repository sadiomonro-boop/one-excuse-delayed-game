// One Line, One Excuse — a single funny sentence excusing another delay
// at a game studio. Writes exactly that one sentence, and nothing else,
// to /output/entry.txt. No network, no randomness, no input files.
// The file holds the sentence alone, with no trailing newline, so the
// output is exactly 138 characters: one clean sentence, punch at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The game is delayed again because our lead writer finished the ending, read it back, and has been crying in the parking lot since Tuesday.";

// The gate requires 1 to 200 characters; fail loudly instead of writing
// an entry the judge would never see.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
