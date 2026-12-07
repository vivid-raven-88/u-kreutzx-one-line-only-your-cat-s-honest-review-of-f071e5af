// One Line Only: Your Cat's Honest Review of You — a single line, max 120 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I trained you to freeze for three hours when I nap on your arm; one star off for having a job that ends my shift.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`line must be 1-120 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
console.log(`${line.length} characters`);
