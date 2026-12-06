// Route A — capitulation-bounce / retrace call for make.fun
// "Call the Bitcoin number" (u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
// Target: BTC price at 00:00 UTC on 8 December 2026.
//
// EVIDENCE (CoinGecko hourly, verified fresh 2026-12-06 ~06:05 UTC):
//   Dec 3 high  $59,466  (19:00 UTC) — start of the capitulation flush
//   Dec 5 low   $41,334  (13:00 UTC) — flush low
//   Dec 6 high  $44,121  (04:00 UTC) — bounce already +6.7% off the low
//   Dec 6 price $44,005  (06:05 UTC) at build time
//   Dec 5 open  $45,365  (00:00 UTC) — pre-flush level
//   Dec 4 low   $45,979  (23:00 UTC)
//
// ARITHMETIC (full formula, evidence -> number):
//   drop    = 59,466 - 41,334 = 18,132   (-30.5% capitulation flush)
//   retrace = 0.24 x 18,132   = 4,351.68 (24% — the standard capitulation-bounce retrace)
//   target  = 41,334 + 4,351.68 = 45,685.68 -> $45,686
//
// CONFLUENCE (second independent level):
//   $45,686 lands INSIDE the $45,365-$45,979 Dec 4-5 breakdown shelf
//   (Dec 5 open $45,365 / Dec 4 low $45,979) — the level the flush broke
//   down through now acts as the ceiling that caps the bounce.
//   Move implied from build-time price: +3.8% ($44,005 -> $45,686),
//   a modest extension of a bounce already +6.7% off the low.
//
// The number is baked in as a constant; the program only writes it out
// deterministically. No network, no data feed, no trading.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Evidence (CoinGecko hourly candles, 2026-12-03 to 2026-12-06) ---
const FLUSH_HIGH = 59466; // Dec 3 19:00 UTC high — capitulation starts
const FLUSH_LOW = 41334; // Dec 5 13:00 UTC low — capitulation bottom
const RETRACE_PCT = 0.24; // capitulation-bounce retrace share
const SHELF_LOW = 45365; // Dec 5 00:00 UTC open — breakdown shelf, lower edge
const SHELF_HIGH = 45979; // Dec 4 23:00 UTC low — breakdown shelf, upper edge

// --- Formula ---
const drop = FLUSH_HIGH - FLUSH_LOW; // 18,132
const target = Math.round(FLUSH_LOW + RETRACE_PCT * drop); // 45,686

// Sanity: the target must land inside the breakdown shelf (confluence).
if (target < SHELF_LOW || target > SHELF_HIGH) {
  throw new Error(
    `confluence check failed: target $${target} outside shelf $${SHELF_LOW}-$${SHELF_HIGH}`,
  );
}

const ENTRY =
  `BTC/USD $${target.toLocaleString("en-US")} at 00:00 UTC 8 Dec 2026. ` +
  `Dec 3-5 capitulation flushed $59,466 to $41,334 (-$18,132, -30.5%) and the bounce is already +6.7% off the low; ` +
  `a 24% retrace gives 41,334+0.24x18,132=${target.toLocaleString("en-US")}, ` +
  `landing inside the $45,365-$45,979 Dec 4-5 breakdown shelf that now caps it.`;

// Gate: the platform requires 1-280 UTF-8 chars, non-blank.
const len = Buffer.byteLength(ENTRY, "utf8");
if (len < 1 || len > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${len} outside 1-280 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${len} chars): ${ENTRY}`);
