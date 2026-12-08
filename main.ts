// Viral AI One-Line Jokes — entry program (Node 22, stdlib only).
//
// Deterministic: no randomness, no clock, no network at run time.
// Writes one original one-line joke to <outputDir>/entry.txt
// (default output dir is /output, matching the competition harness).
// The joke is a fixed string literal embedded below.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI assistant is so confident it will explain, in perfect detail, something it invented five seconds ago.";

const outputDir = process.argv[2] ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE + "\n", "utf8");
