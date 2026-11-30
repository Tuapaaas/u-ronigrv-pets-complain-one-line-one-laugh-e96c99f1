// Pets Complain: One Line, One Laugh — entry program.
// Writes one line, in a cat's voice, complaining about its human,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He spent $200 on my bed. I sleep in the box, on the receipt, out of spite.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters
// (counted in code points), not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
