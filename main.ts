// The Best Meal You Ever Had — one sentence, at most 200 characters.
// The program writes exactly that sentence to /output/entry.txt.
// It validates the entry first: one sentence, 1-200 characters,
// not only whitespace, ending with a single period.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My grandmother's rendang simmered for six hours until the beef fell apart, and I ate it with my fingers on the kitchen floor, too impatient for a plate.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (!LINE.endsWith(".") || LINE.endsWith("..")) {
  throw new Error("entry must end with a single period");
}
if (LINE.split(/[.!?]/).filter((s) => s.trim()).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
