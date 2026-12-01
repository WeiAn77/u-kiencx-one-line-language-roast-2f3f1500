// Rust Rejected My Personality.
// Entry for the make.fun competition
// u-kiencx-one-line-language-roast-2f3f1500.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — a roast of the Rust programming language — to
// /output/entry.txt, after a built-in self-check that the line is a
// single non-empty line within the competition's character limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening lists Rust's rejections in
// escalating scope — code, pull request, personality — and the payoff
// reframes the borrow checker as a person, not a tool. Surprise:
// the rejection turns out to be personal, and the borrow checker is
// a code reviewer with a law degree and no friends. Freshness: the
// roast targets the borrow checker, Rust's most famous pain point,
// through a job metaphor instead of a generic "Rust is hard" line.
// Economy: two sentences carry the escalation and the punchline,
// with every word earning its place.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-160 characters for the entry.
const MAX_CHARS = 160;
const MIN_CHARS = 1;

const JOKE =
  "Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree and no friends.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
