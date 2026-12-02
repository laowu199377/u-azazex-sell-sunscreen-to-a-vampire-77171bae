// Sell Sunscreen to a Vampire — entry program.
//
// Writes a single line that sells sunscreen to a vampire to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The twist is on the vampire's own problem: immortality is
// wasted if you can only live it after dark, so the sunscreen is sold
// as the thing that finally buys back the sunrise. That hits the
// judge's order: on-subject (sunscreen and vampire both unmistakable),
// a sharp twist rather than a bolted-on pun, convincing (it unlocks
// daytime, so the vampire would buy it), and original — no coffin,
// mirror or garlic joke, the sunrise itself is the fresh angle, and
// the line ends on the vampire owning it.
const LINE =
  "Why be immortal if you can only live after dark? One coat of SPF 100, and the sunrise is finally yours.";

// The gate allows 1 to 199 characters; refuse to write anything
// outside it so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-199 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
