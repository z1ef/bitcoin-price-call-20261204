// Bitcoin Price Call — one number, one case.
//
// Prediction logic (facts as of 2026-12-04 ~11:05 CST):
// - BTC spot was ~$52,048, down 12.19% in 24h.
// - On the evening of Dec 3, BTC fell ~12% to ~$52,900.
// - Key support sits at $50,000; the reclaim level is $55,000.
// - On Dec 2, BTC ETF net inflows ended a 10-day outflow streak,
//   so forced selling pressure is easing even though momentum is weak.
//
// Call: $54,500.
// The ETF inflow turn argues the flush is overdone and a partial
// mean-reversion toward the $55,000 reclaim level is the base case,
// but with price still below $53,000 and momentum damaged, a full
// reclaim of $55,000 in the blind-review window is not assumed.
// $54,500 sits just under the reclaim level: a bounce that respects
// the damage, not a bet on a V-shape.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION_USD = 54500;

// The grader runs with working directory / (read-only) and
// MAKEFUN_OUTPUT_DIR=/output, so never write a relative path: resolve
// the output directory from the environment and write entry.txt there.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

const ENTRY_TEXT =
  `$${PREDICTION_USD.toLocaleString("en-US")} by 21:00 WIB on 5 Dec 2026. ` +
  "Dec 2 ETF inflows ended a 10-day outflow, so forced selling is easing " +
  "and the flush looks overdone. Expect partial mean-reversion toward the " +
  "$55,000 reclaim level, but momentum is damaged, so no full V-shape.";

writeFileSync(ENTRY_PATH, ENTRY_TEXT, "utf8");

// Read-back verification: the file the judge scores must contain exactly
// the forecast text and nothing else — no trailing newline. The gate
// requires 1-280 characters of non-whitespace UTF-8 text. Fail loudly
// instead of silently leaving a malformed entry behind.
const written = readFileSync(ENTRY_PATH, "utf8");
if (written !== ENTRY_TEXT) {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(ENTRY_TEXT)} ` +
      `but found ${JSON.stringify(written)}`,
  );
}
if (written.length < 1 || written.length > 280 || !/\S/.test(written)) {
  throw new Error(
    `entry.txt must be 1-280 non-whitespace chars, got ${written.length}`,
  );
}
