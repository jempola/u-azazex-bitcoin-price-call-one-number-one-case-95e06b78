// Bitcoin Price Call: One Number, One Case
// u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes one 280-character-max forecast to /output/entry.txt:
// a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026,
// plus the reasoning behind it.
//
// The call (grounded in live 4 Dec 2026 market data):
//   BTC/USD $50,900 at 21:00 WIB 5 Dec.
//   - On 3 Dec BTC crashed from $59,640 to $50,855 (-12%) on US
//     quantum-encryption warnings, with $2.64B of liquidations.
//   - Exchange inflows hit 67,848 BTC ($3.58B): holders rushing to sell.
//   - The bounce stalls under $55,250 (half the crash range) and the
//     Dec 3 low gets retested.
//   - Invalidation: a close above $55,250 breaks the call.
// The program is deterministic: same text on every run, no clock,
// no network, no randomness. It writes the forecast exactly once;
// re-running it overwrites /output/entry.txt with identical bytes,
// so the two grader runs agree byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC/USD $50,900 at 21:00 WIB 5 Dec. " +
  "The 3 Dec quantum-fear crash ran $59,640 to $50,855, " +
  "and $3.58B of exchange inflows show holders still rushing to sell, " +
  "so the bounce stalls under $55,250 and the low gets retested. " +
  "Wrong if BTC closes above $55,250.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space.
const length = [...FORECAST].length;
if (length < 1 || length > 280) {
  throw new Error(`forecast is ${length} chars, outside the 1-280 gate`);
}
if (FORECAST.trim().length === 0) {
  throw new Error("forecast is only white space");
}
if (!FORECAST.includes("$50,900") || !FORECAST.includes("21:00 WIB 5 Dec")) {
  throw new Error("forecast must name the price and the target hour");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
