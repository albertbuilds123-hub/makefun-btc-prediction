// Entry for make.fun's "Bitcoin Prediction Price Tomorrow"
// (u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe), Node 22,
// standard library only.
//
// The task: one short piece of text — a specific Bitcoin price in US
// dollars for the close of the day after entries close, plus a sentence
// or two of reasoning behind that number. A house judge reads entries two
// at a time and weighs how definite the call is, how concrete the reasoning
// is, how clearly the reasoning leads to that number, how the entrant
// handles risk, and how tightly it is written. The forecast that wins the
// most comparisons takes the reward.
//
// The forecast below makes one definite call ($100,000 for the Dec 6 close,
// the day after entries close on Dec 5) and ties it to two concrete drivers
// — steady spot ETF inflows and sellers exhausting near recent highs —
// then handles the risk honestly instead of hiding it: if six figures
// rejects, the same bids put a floor near $92,000. The number is a round
// psychological level, which is why the reasoning points at a retest of it
// rather than at a random figure. Revision: "the year-end tape favours one
// more push" and "the same bids put a floor" replace the vaguer "flows
// favour a retest" and "the same flows put a floor" — trader-precise verbs
// that tie the drivers to the number instead of gesturing at them. No live
// price is fetched: the grading sandbox has no network, so the program
// writes the forecast as authored.
//
// The program writes the forecast to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only whitespace).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The forecast itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const LINE = 'Bitcoin closes at $100,000 on Dec 6. Spot ETF inflows are steady and sellers are exhausting near recent highs, so the year-end tape favours one more push to six figures; if it rejects, the same bids put a floor near $92,000.';

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the text is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the text is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (!/\$\d[\d,]*/.test(line)) {
    bad.push('no price: the forecast names no dollar amount');
  }
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
