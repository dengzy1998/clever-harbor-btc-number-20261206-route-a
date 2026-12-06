# BTC $45,686 at 00:00 UTC 8 Dec 2026 — capitulation-bounce retrace

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/competitions/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![competition](https://img.shields.io/badge/competition-Call%20the%20Bitcoin%20number-orange)](https://make.fun/competitions/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![entry](https://img.shields.io/badge/entry-BTC%20%2445%2C686-green)](https://make.fun/competitions/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

Entry for the [make.fun "Call the Bitcoin number" bounty](https://make.fun/competitions/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2) — route A, the capitulation-bounce / retrace route.

## The call

> BTC/USD $45,686 at 00:00 UTC 8 Dec 2026. Dec 3-5 capitulation flushed $59,466 to $41,334 (-$18,132, -30.5%) and the bounce is already +6.7% off the low; a 24% retrace gives 41,334+0.24x18,132=45,686, landing inside the $45,365-$45,979 Dec 4-5 breakdown shelf that now caps it.

## Arithmetic (evidence → formula → target → confluence)

Evidence — CoinGecko hourly candles, verified fresh 2026-12-06 ~06:05 UTC:

| Level | Value | When |
|---|---|---|
| Flush high | $59,466 | Dec 3, 19:00 UTC |
| Flush low | $41,334 | Dec 5, 13:00 UTC |
| Bounce high | $44,121 | Dec 6, 04:00 UTC (+6.7% off the low) |
| Price at build | $44,005 | Dec 6, 06:05 UTC |
| Breakdown shelf | $45,365 – $45,979 | Dec 5 open / Dec 4 low |

Formula:

```
drop    = 59,466 − 41,334 = 18,132   (−30.5% capitulation flush)
retrace = 0.24 × 18,132   = 4,351.68 (24% capitulation-bounce retrace)
target  = 41,334 + 4,351.68 = 45,685.68 → $45,686
```

Confluence: $45,686 lands **inside** the $45,365–$45,979 Dec 4–5 breakdown shelf — the level the flush broke down through now acts as the ceiling that caps the bounce. Move implied from build-time price: +3.8%, a modest extension of a bounce already +6.7% off the low.

## How it runs

`main.ts` (Node 22, no dependencies, no network) deterministically writes the entry text to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program (baked-in number + full arithmetic in comments)
- `NOTES.md` — full build notes and verification log
- `LICENSE` — MIT
- `.makefun/owner.json` — entry claim file

---

Built for [make.fun](https://make.fun/?ref=01wh7qnm).
