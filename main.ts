import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one typo: one to fix it, 45 to confirm the fix didn't spawn a second typo one layer up, and one to argue the typo was load-bearing.";

const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1..200 code points, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() === "") {
  throw new Error("entry must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
console.log(`length: ${length}`);
