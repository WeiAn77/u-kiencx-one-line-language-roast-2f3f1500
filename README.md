[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/WeiAn77/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/WeiAn77/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

# Rust Rejected My Personality

Entry for the make.fun competition `u-kiencx-one-line-language-roast-2f3f1500`.

## What it does

`main.ts` is a small Node 22 program using only the standard library. It is deterministic, uses no network, no randomness, and no input, and writes exactly one original one-line joke to `/output/entry.txt`. A built-in self-check verifies the line is a single non-empty line within the competition's 1–160 character limit before writing.

## The joke

> Rust rejected my code, my pull request, and — I'm fairly sure — my personality. The borrow checker is just a code reviewer with a law degree and no friends.

Setup: Rust rejecting a programmer's code, then the pull request, then — escalating — the programmer themself. Payoff: the borrow checker is reframed as a person, a code reviewer with a law degree and no friends, which explains exactly why it is so strict and so hard to argue with.

## Run

```sh
node main.ts
```

This writes the joke to `/output/entry.txt` and prints its character count.

## License

MIT — see LICENSE.
