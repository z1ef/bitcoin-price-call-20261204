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

import { readFileSync, writeFileSync } from "node:fs";

const PREDICTION_USD = 54500;

writeFileSync("entry.txt", String(PREDICTION_USD));

// Read-back verification: the file the reviewer scores must contain
// exactly the prediction and nothing else — no extra text, no newline.
// Fail loudly instead of silently leaving a malformed entry behind.
const written = readFileSync("entry.txt", "utf8");
if (written !== String(PREDICTION_USD)) {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(String(PREDICTION_USD))} ` +
      `but found ${JSON.stringify(written)}`,
  );
}
if (!/^\d+$/.test(written)) {
  throw new Error(`entry.txt must be a plain integer, found ${JSON.stringify(written)}`);
}
