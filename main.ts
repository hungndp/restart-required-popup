// Restart Required to Update: The Honest One-Line Popup
// Writes the single popup line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required: this update fixes an emoji nobody sends, takes 11 minutes, and Mara's payroll window closes in 4 — 63 coworkers get paid Monday, not Friday. [Restart & tell Mara]";

// Gate: one line, 1-199 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry line violates gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back verify: bytes on disk must be exactly the line plus one newline.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the intended line");
}
console.log(`wrote ${LINE.length}-char popup line to ${outPath}`);
