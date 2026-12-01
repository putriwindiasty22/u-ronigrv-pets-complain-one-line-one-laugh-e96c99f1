// Pets Complain: One Line, One Laugh — entry program.
//
// Writes a single one-line complaint, in a dog's voice, to /output/entry.txt.
// Gate: the file must be UTF-8 text of 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You filmed my sneeze, posted it, got two million likes, and my cut is still zero treats.";

// Fail loudly rather than ever writing a line the gate would refuse.
if (line.length < 1 || line.length > 140 || !line.trim()) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
