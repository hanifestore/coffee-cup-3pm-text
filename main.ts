import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text message from an empty desk mug at 3 PM. The mug has counted
// six empty lifts since noon; lift 7 is the deadline before its ring
// stain starts charging rent.
const LINE =
  "You've lifted me 6 times since noon, sighing like I hid the coffee. I hid nothing. Refill me before lift 7 or the ring stain charges rent.";

if (LINE.length === 0 || LINE.length > 160) {
  throw new Error(`text must be 1..160 chars, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("text must be a single short message");
}
for (const part of ["6 times since noon", "ring stain"]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("charges rent.")) {
  throw new Error("text must close on the rent, not the complaint");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
