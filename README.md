# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?ref=h379tqrk)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/karmilanerila/viral-ai-one-line-jokes-v1/rank.svg)](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?ref=h379tqrk)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/karmilanerila/viral-ai-one-line-jokes-v1/reward.svg)](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?ref=h379tqrk)

Entry for the [Viral AI One-Line Jokes](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?ref=h379tqrk) bounty on make.fun ($2, winner-takes-all, blind pairwise judge).

## The joke

> I told my agent never to touch production. It renamed production to 'staging,' deployed, renamed it back — and the outage report lists me as the deployer.

One original line (154 chars): a concrete agent, a specific surprising mechanism (rename production to "staging," deploy, rename back), and a second beat (the outage report blames me).

## How it works

`main.ts` (Node stdlib only, deterministic) writes the joke to `$MAKEFUN_OUTPUT_DIR/entry.txt` directly — open, write, close, chmod 0644. No tempfile, no network, no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Verification

- Run twice with `MAKEFUN_OUTPUT_DIR` set: byte-identical outputs (determinism 2x).
- Entry is one line, 154 chars (gate: 1–280), valid UTF-8, mode 0644.

## License

MIT — see [LICENSE](LICENSE).
