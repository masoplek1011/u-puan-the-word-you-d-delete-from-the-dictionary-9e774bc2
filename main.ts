// The word this entry would erase from the dictionary: "stuff".
//
// Why this word: it is the laziest container in everyday English. When
// nobody can be bothered to name the thing itself, "stuff" steps in and
// swallows it whole — "my stuff", "do stuff", "stuff happens". Erase it
// and the whole language has to point at real things again, one noun at
// a time. The joke is the crater it leaves behind in ordinary speech.
//
// This program writes exactly that one word — five bytes, no newline,
// nothing else — to entry.txt inside the output directory make.fun
// provides. It uses only the Node standard library, runs the same way
// every time, and never touches the network, the clock, or randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "stuff";

// A single word means letters only, no spaces, no punctuation, no digits.
if (!/^[A-Za-z]+$/.test(WORD)) {
  console.error("refusing to write: the chosen word is not a single word");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
