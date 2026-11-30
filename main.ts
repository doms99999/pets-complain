import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: One Line, One Laugh — a dog's grievance, in the dog's voice.
// Angle: the human leaves "for five minutes" and comes home smelling of
// another dog. The joke lands on the echo — five minutes, another dog.
// Fresh (not walks/dinner/vacuum), particular to one dog's day, tight.
const LINE =
  "He leaves for five minutes and comes back smelling like another dog. Five minutes. Another dog.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 140 characters,
// not only white space, on a single line. Fail loudly instead of writing
// an out-of-gate entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back what was written: the entry must be byte-identical to the line,
// with no trailing newline or encoding surprise from the sandbox.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
