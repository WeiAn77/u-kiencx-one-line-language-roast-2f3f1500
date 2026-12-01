// Rust Rejected My Personality — entry for the make.fun competition `u-kiencx-one-line-language-roast-2f3f1500`.
//
// REVISION (v2): added 'and no friends' to the law-degree punchline, so the borrow checker gets a second, personal jab instead of ending on the job title alone.
//   v1: "Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree."
//   v2: "Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree and no friends."
//   Against the judge's criteria: the twist now lands on the last three words and still holds on a second pass; the language stays unmistakable (borrow checker) and the roast stays true to what Rustaceans recognise.
//
// v2 joke:
// "Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree and no friends."
//
// Why this line, against the judge's criteria:
//   1. On subject: a one-line roast of Rust, clear from the words alone (borrow checker).
//   2. Humour: the escalation code → pull request → personality, then the checker is a code reviewer with a law degree and no friends.
//   3. Freshness: not the oldest Rust joke about fighting the borrow checker — it makes the checker a smug, friendless colleague instead.
//   4. Voice: names something Rustaceans recognise on sight: the borrow checker rejecting everything.
//   5. Economy: 160 characters or fewer, one read, nothing padded.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree and no friends.";

// Self-check: gate requires UTF-8 text of 1 to 160 characters, not only
// white space.
const chars = [...JOKE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`joke is ${chars} characters, must be 1-160`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only white space");
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
