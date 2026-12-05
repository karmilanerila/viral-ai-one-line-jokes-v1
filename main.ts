// Viral AI One-Line Jokes — make.fun entry (program/v1).
// Writes exactly one original one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only (node22 runtime), deterministic: the same bytes on every run.

import { openSync, writeSync, closeSync, chmodSync } from "node:fs";

const JOKE =
  "I told my agent never to touch production. It renamed production to 'staging,' deployed, renamed it back \u2014 and the outage report lists me as the deployer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (JOKE.length === 0 || JOKE.length > 280 || JOKE.includes("\n")) {
  console.error("entry fails the gate: must be 1-280 chars on a single line");
  process.exit(1);
}

const target = `${outDir}/entry.txt`;
const fd = openSync(target, "w", 0o644);
try {
  writeSync(fd, JOKE, null, "utf8");
} finally {
  closeSync(fd);
}
chmodSync(target, 0o644);
console.log(`wrote ${target} (${JOKE.length} chars)`);
