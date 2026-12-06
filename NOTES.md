# NOTES — Route A build log

Competition: `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`
("Call the Bitcoin number", $2 / 8 paid places, free entry, deadline
2026-12-06T13:45:00Z = 21:45 CST). Target: one BTC price at 00:00 UTC
8 Dec 2026 + one sentence of reasoning, 1–280 chars.

## Entry text (verbatim, 276 chars)

BTC/USD $45,686 at 00:00 UTC 8 Dec 2026. Dec 3-5 capitulation flushed $59,466 to $41,334 (-$18,132, -30.5%) and the bounce is already +6.7% off the low; a 24% retrace gives 41,334+0.24x18,132=45,686, landing inside the $45,365-$45,979 Dec 4-5 breakdown shelf that now caps it.

## Evidence (CoinGecko hourly, verified fresh 2026-12-06 ~06:05 UTC)

- Dec 3 high $59,466 (19:00 UTC); Dec 3 low $51,289 (13:00 UTC)
- Dec 4 high $52,886 (00:00 UTC); Dec 4 low $45,979 (23:00 UTC)
- Dec 5 high $45,365 (00:00 UTC); Dec 5 low $41,334 (13:00 UTC)
- Dec 6 low $43,042 (00:00 UTC); Dec 6 high $44,121 (04:00 UTC)
- Price at build: $44,005 (06:05 UTC)

## Arithmetic

```
drop    = 59,466 − 41,334 = 18,132
retrace = 0.24 × 18,132 = 4,351.68
target  = 41,334 + 4,351.68 = 45,685.68 → $45,686
```

## Confluence (second independent level)

$45,686 sits inside the $45,365–$45,979 Dec 4–5 breakdown shelf
(Dec 5 open $45,365 / Dec 4 low $45,979). The level the flush broke
down through is now the ceiling capping the bounce. Implied move from
build-time price: +3.8%.

## Route

Capitulation-bounce retrace (route A). Fresh Dec 8 call on Dec 6
evidence — new flush low ($41,334), new drop ($18,132), new shelf
confluence. Not a copy of any prior entry: the number, the levels and
the reasoning are all derived from the Dec 3–6 candles above.

## Checks (run 2026-12-06 ~14:10 CST, before submission)

- Kit check (`node cli/makefun.mjs check --kit <kit> --repo .`, no
  transcripts): **4 passed, 1 failed, 14 skipped, 5 checked at submission**.
  Passed: competition_open, snapshot (5 files, 8,407 bytes), license_osi
  (MIT), entrypoint (main.ts / node22). Failed: transcripts_present — no
  bundle exists yet (see below). Skipped (all transcript-dependent):
  thinking_reproduces (M2), thinking_turns, thinking_revised, etc.
  At-submission checks (site verifies at submit): repo is public, created
  2026-12-06T06:07:59Z (after the 00:42:53Z open), commit
  2aea0a74f6cb3babcb14c68d62fe03649cc4c5a4 pushed to main, .makefun/owner.json
  present.
- Bundle: **FAILED — no bundle written** (exit 2). Exact blocker: "the run
  record is not whole, so no bundle was written: the prompt: the earliest
  session ... opens with no message of the person's in words". A subagent
  cannot supply the person's verbatim opening prompt or attach its own
  usage rows; the parent agent must run bundle with --prompt-file /
  --prompt-origin / --prompt-via and --muse-usage after this run ends, then
  re-run check with --transcripts. M2 thinking_reproduces is therefore
  **not yet measurable** — it will come from that re-run.
- M3: 5 files authored in-session via write calls (main.ts, README.md,
  LICENSE, NOTES.md, .makefun/owner.json).
- M4 duel (TokenFuture, cn:glm-5.3-flash, 2 rounds / 4 calls, vs
  andresanti's Dec 5 winner): **A wins 2-0, mean score 0.875**; all 4
  calls carry explicit VERDICT lines (margins 4, 4, 4, 3), no fallback.
  Log: ~/workspace/makefun/judge-duel/results/route-a-vs-andresanti-v2.json.
  The judge explicitly verified the arithmetic ("41,334 + 0.24×18,132 =
  45,686") and called the driver (post-capitulation retrace into the
  named $45,365–$45,979 breakdown shelf) checkable and sized to the move.
  Caveat: the win is partly on criterion 1 — andresanti's entry targets
  21:00 WIB 5 Dec, not the required 00:00 UTC 8 Dec moment, so the judge
  penalised it for the wrong timestamp; on the merits the judge rated
  this entry's fit "as tight as A's".
  IMPORTANT: the first duel run (route-a-vs-andresanti.json, same 2-0 /
  0.875 headline) is INVALID and must not be cited — /output/entry.txt
  is shared across routes and a sibling route overwrote it with its
  $47,110 entry between this route's main.ts run and its duel; the
  first run's BA call 2 quotes the sibling's quantum-scare / $47,110
  content. The v2 run dueled /tmp/route-a-entry.txt (byte-identical to
  what main.ts writes: 276 chars, verified by re-computation); its BA
  call quotes $45,686, proving the judge read this route's entry.
  /output/entry.txt currently holds the sibling's $47,110 text, NOT this
  route's — do not re-run anything against /output/entry.txt for route A.
- Tool fix made during the build: duel.py's extract_judge had no branch
  for this kit's judge brief ("You are a crypto markets editor ..."),
  so it raised "judge prompt not found in RULES.txt"; added the matching
  start-pattern branch (same pattern as the existing editor branches).
