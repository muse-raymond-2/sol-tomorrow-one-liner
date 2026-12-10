// sol-tomorrow-one-liner
// One sentence, one exact SOL/USD call for tomorrow, one catalyst.
// Entry for make.fun bounty u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4
//
// How the grader runs it: the repository is mounted read-only at /bot, the
// working directory is /, and /output is an empty writable directory. The
// sealed gate reads /output/entry.txt (UTF-8, 1-200 characters, not only
// whitespace), so that is where the line goes. On a local run without a
// writable /output, the line is written to entry.txt next to this file
// instead, so `node main.ts` can be verified by hand.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The call. Spot context at build time (2026-12-10 evening CST): SOL ~$59.70,
// down ~2% on the day, two failed reclaims of $62, 24h range $59.50-$63.25,
// trading below its major daily moving averages. The sharp call is bearish:
// the $59.50 shelf gives way and price slides into the empty pocket below.
const LINE =
  "SOL closes tomorrow at $57.85 as the second failed $62 reclaim hands control to sellers, who flush price through the $59.50 shelf into the empty $58.50-$57.50 pocket with no bid wall.";

function writeLine(text: string): string {
  const targets: string[] = [];
  try {
    mkdirSync("/output", { recursive: true });
    targets.push("/output/entry.txt");
  } catch {
    // No writable /output here; local fallback only.
  }
  targets.push(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));
  let lastError: unknown = null;
  for (const target of targets) {
    try {
      writeFileSync(target, text, "utf8");
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

writeLine(LINE);
// The line itself is the whole output; stdout carries it, stderr stays empty.
console.log(LINE);
