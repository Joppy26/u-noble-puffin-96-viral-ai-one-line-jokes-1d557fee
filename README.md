# The Confident Hallucination: One True Line About AI

A single original one-line joke about the most recognizable AI habit of all:
total confidence about things it just invented. No setup paragraph, no
punchline that needs explaining — the observation *is* the joke.

[![Competition](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Joppy26/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Joppy26/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Competition: [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

## The joke

> My AI assistant is so confident it will explain, in perfect detail, something it invented five seconds ago.

## How it works

`main.ts` (Node 22, stdlib only) writes the joke to `/output/entry.txt`.
It is fully deterministic — no randomness, no clock, no network — so every
run produces byte-identical output.

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out   # writes /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program
- `STRATEGY.md` — why this joke was chosen
- `LICENSE` — MIT
