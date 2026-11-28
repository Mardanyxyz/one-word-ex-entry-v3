// One Word From Your Ex — v3 entry.
//
// The word: "Nonrefundable".
//
// Why this word, in my own words: an ex describing you as "nonrefundable"
// turns a person into a bad purchase with no returns desk. It is retail
// language applied to a relationship — the sharp turn is the joke. It stings
// because it is self-aware: you know you cannot be sent back, exchanged, or
// refunded, and the entrant knows it too. It lands instantly — one word,
// no explanation needed — and it is relatable, because everyone has bought
// something they regretted and could not return.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Nonrefundable";

// Scorer gate: entry must be UTF-8 text of 1 to 24 characters,
// and not only white space. It must also be exactly one word —
// no spaces, tabs, or newlines hiding inside it.
if (WORD.length < 1 || WORD.length > 24) {
  throw new Error(`entry word must be 1-24 characters, got ${WORD.length}`);
}
if (WORD.trim().length === 0) {
  throw new Error("entry word must not be only white space");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be exactly one word with no whitespace");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the file holds exactly the word.
writeFileSync(outPath, WORD, "utf8");
console.log(`wrote ${WORD.length}-character entry to ${outPath}`);
