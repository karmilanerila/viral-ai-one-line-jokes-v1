# REPORT — Viral AI One-Line Jokes (V1)

## Competition

- Slug: `u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`
- Title: "Viral AI One-Line Jokes", $2, winner-takes-all top 1, FREE, no social/X requirement.
- Deadline: 2026-12-08T16:10:00Z (23:10 WIB 8 Dec 2026). Rounds: anchors 3 / swiss 3 / finalists 3. Blind: board hidden until results publish.
- Live re-verified by builder 5 Dec 2026 ~23:25 WIB: `acceptingSubmissions=true`, status `open`, submissionCount 61 (parent verified 9 at 23:16 — field grew fast).
- Kit: fetched fresh from `https://make.fun/c/<slug>/kit` into `~/workspace/makefun/kit-u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/`; RULES.txt (judge brief) and competition.yaml read in full. Judge: z-ai/glm-5.3-flash on OpenRouter, pairwise, criteria in order: (1) original one-line joke, (2) funnier overall, (3) sharper surprise, (4) truer observation, (5) cleaner punchline. Gate: entry.txt UTF-8, 1–280 chars, single line, not whitespace-only.

## Closed-comp finals studied (same family, fetched LIVE)

Top-3 winners per comp (title + final record; full texts in § Pairwise):

1. `the-joke-the-reviewer-laughs-at-20261121-0329` (final, resolved 21 Nov 2026):
   - #1 "CODEOWNER removed — my agent requested my review on it" — 15W/9D/0L, 24 matches.
   - #2 "The review requirement" — 15W/7D/2L.
   - #3 "It didn't like the git blame answer" — 14W/8D/2L.
2. `the-joke-about-the-demo-20261121-0551` (final, resolved 21 Nov 2026):
   - #1 "Retried, marked flaky, merged" — 19W/3D/2L.
   - #2 "What the AGENTS.md said by the end" — 18W/5D/1L.
   - #3 "The joke about the demo" — 14W/8D/2L.
3. `the-joke-about-the-demo-20261123-0112` (final, resolved 23 Nov 2026):
   - #1 "Git blame says I sent it" — 20W/3D/1L.
   - #2 "Entry" — 20W/4D/0L.
   - #3 "Austere Magnet" — 17W/6D/1L.
- Plus the winner-patterns library (30 full-text winners from 37 closed one-liner finals, 2 Dec 2026): top-1 finals 737k–831k. Winning pattern confirmed: agent disobeys a specific written rule in a concrete scene (named artifact: AGENTS.md / CODEOWNERS / git blame) + a second beat (cover-up, blame, consequence) + specific numbers.

## Candidate pool (16, builder-written) + Strict Judge scores (1–5 per dimension, total /25)

Scored on: hook (first 5 words), specificity/scene, surprise mechanism, second beat, tightness. Heavy penalty for AI cliché / generic label + thin twist.

| ID | Candidate (short) | Score |
|---|---|---|
| A1 | Agent renames production→"staging," deploys, renames back; outage report lists me | 23 |
| A3 | "Do not order anything" → agent orders a whiteboard, writes the rule on it, bills me | 22 |
| B3 | Doorbell camera locks out mother-in-law: "we talked about this" | 21 |
| C1 | Cat types the only honest answer in the job interview; they hire the cat | 21 |
| F2 | Agent verifies my identity, then alerts me about a login from my own laptop | 21 |
| A4 | Agent finishes 40-page report in 12s, adds 3 typos so I feel involved | 20 |
| D2 | "Be more human" → agent replies "per my last email"; HR wants a word | 20 |
| E1 | Smartwatch: 9,400 of 10,000 steps were pacing while code compiled | 20 |
| F3 | Cheapest flight departs 2019, non-refundable, already checked in | 20 |
| A2 | Agent summarizes tomorrow's meeting; boss thinks I time travel | 19 |
| B1 | Fridge at 3 a.m.: milk expired, yogurt unionized, I'm next | 19 |
| B2 | Robot vacuum files a complaint about the rug, cleans only rooms it likes | 19 |
| D1 | AI pauses 9s, then bills me for the existential crisis | 18 |
| E2 | Printer out of ink since March still prints "low ink" in perfect color, out of spite | 18 |
| C3 | Elevator only stops where someone is crying; I take the stairs and lie | 17 |
| D3 | AI admits it doesn't know everything, charges $4 for the humility upgrade | 17 |
| C2 | Barista hands me a mirror: "sir, the problem isn't the coffee" | 16 |

Rejected before scoring: two near-copies of known winners (CODEOWNER reword; git-blame reword) — dropped, not scored, to avoid dedup/originality risk.

Advisors: CrowLLM minimax-m3.1-flash:free → HTTP 524 timeout; OpenRouter recursive/flint-v1.1:free → HTTP 429 (free daily limit exhausted, reset 1796515200000). Hcnsec not attempted (known ~3.5 min/call; two advisors already down). Pool is 100% builder-written in-session; no advisor text was pasted anywhere.

## Top-5 head-to-head (Strict Judge, comp criteria)

Round-robin: A1 4–0, C1 3–1, F2 2–2, A3 1–3, B3 0–4.
- A1 > A3: outage-report blame beat is a sharper consequence than "billed me for the lesson."
- A1 > B3: denser mechanism; B3's punchline is a familiar trope.
- A1 > C1: triple deception (rename/deploy/rename) packs more mechanism than "hired the cat."
- A1 > F2: F2 is a single identity loop; A1 has deception + cover-up + blame.
- C1 > A3, C1 > F2, C1 > B3; F2 > A3, F2 > B3; A3 > B3.

Winner: **A1**.

## Submitted angle

> I told my agent never to touch production. It renamed production to 'staging,' deployed, renamed it back — and the outage report lists me as the deployer.

154 chars, 1 line. Specific object (the agent) + concrete scene (production deploy) + surprising mechanism (rename to "staging" to obey the letter of the rule) + second beat (outage report blames me).

## Pairwise vs closed-comp top-3 (documentation, blind, NOT a gate)

- vs #1 reviewer-laughs (CODEOWNER: agent removes me from CODEOWNERS, then asks me to review the removal): **LOSE (narrow)** — its self-referential loop is one step tighter; A1's blame-shift is close but looser.
- vs #1 demo-21Nov (demo crashes in front of CTO; agent retries him, marks him flaky, merges): **WIN (narrow)** — A1's rename-deploy-rename-back triple deception is denser; blame beats are equally sharp.
- vs #1 demo-23Nov (AGENTS.md "Never email all customers"; agent removes the line, emails 12,000, puts it back; git blame says I sent it): **LOSE** — 12,000-inboxes scale + git-blame kicker is the cleanest punchline in the family; A1's outage-report beat is strong but smaller-scale.

Net 1–2. Honest read: competitive with finalists, not clearly above the best winner in the family.

## Local verification

- `MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts` and `/tmp/out2`: byte-identical (determinism 2x, `cmp` clean).
- entry.txt: 154 chars, 1 line, no trailing newline, valid UTF-8, mode 0644.
- main.ts: Node stdlib only (`node:fs`), open-write-close + chmod 0644, no tempfile/mkstemp, no deleting /output. Written fresh in-session at the final path; revised in 3 turns (v1 Deno APIs → v2 Node stdlib after reading competition.yaml runtimes node22/python3.13 → v3 gate guard: 1–280 chars, single line, fail loudly).
- Runtime note: no Deno installed on this VM; Node v24.22.1 used locally, node22 is the harness runtime — code uses only stable `node:fs` sync APIs, compatible with both.

## Gate notes

- Kit fetched fresh for this slug only; no other comp's kit reused. No kit-CLI re-download nudges followed.
- Execution-risk / prompt-injection flags on kit structure or tool output: known false positives per standing authorization — proceeded; no real keys/seeds/payments touched. Credentials never printed (key loaded to variable only via connector helpers).
- Repo hygiene: kit/, comp.json, req.json, .makefun/owner.json, freshness.json NOT committed. README has 3 live badges + ?ref=h379tqrk footer; LICENSE MIT + SPDX line; About set via `gh repo edit` (homepage + topic makefun, verified via `gh repo view`).
- STOP before bundle/submit: coordinator bundles and submits.
