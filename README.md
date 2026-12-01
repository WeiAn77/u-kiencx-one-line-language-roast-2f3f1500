# Rust Rejected My Personality

Entry for the make.fun competition `u-kiencx-one-line-language-roast-2f3f1500`.

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no network, no randomness,
no input) writes exactly one original one-line joke to `/output/entry.txt`,
with a built-in self-check that the line is 1–160 characters, a single line,
and not only white space.

## The joke

> Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree and no friends.

Setup: Rust rejected my code. Payoff: it rejected my personality too — the borrow checker is a code reviewer with a law degree and no friends.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
