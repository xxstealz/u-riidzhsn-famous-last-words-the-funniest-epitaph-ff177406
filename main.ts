// Famous Last Words: The Funniest Epitaph
// Writes one tombstone epitaph to /output/entry.txt.
// Gate: UTF-8 text, 1-150 characters, not whitespace-only, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EPITAPH =
  "Here lies me. I died as I lived: on hold with customer service.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...EPITAPH].length;
if (chars < 1 || chars > 150) {
  throw new Error(`epitaph must be 1-150 characters, got ${chars}`);
}
if (EPITAPH.trim().length === 0) {
  throw new Error("epitaph must not be whitespace-only");
}
if (EPITAPH.includes("\n") || EPITAPH.includes("\r")) {
  throw new Error("epitaph must be a single line");
}
if (EPITAPH !== EPITAPH.trim()) {
  throw new Error("epitaph must not have leading or trailing whitespace");
}

writeFileSync(join(outDir, "entry.txt"), EPITAPH, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
