# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/jempola/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/jempola/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A [make.fun](https://make.fun) entry: one 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026.

## The call

> BTC/USD $50,900 at 21:00 WIB 5 Dec. The 3 Dec quantum-fear crash ran $59,640 to $50,855, and $3.58B of exchange inflows show holders still rushing to sell, so the bounce stalls under $55,250 and the low gets retested. Wrong if BTC closes above $55,250.

## Why this number

- **The crash:** on 3 December 2026 BTC fell from $59,640 to $50,855 (-12%) after US quantum-encryption warnings, with $2.64B of liquidations and $1.9B of longs forced out.
- **The supply overhang:** exchange inflows hit 67,848 BTC ($3.58B) — holders moving coins to sell, not to hold.
- **The level:** $55,250 is half the crash range ($50,855–$59,640); a bounce that cannot reclaim it stays a dead-cat bounce, and the Dec 3 low gets retested.
- **The risk:** a daily close back above $55,250 breaks the call — stated in the entry itself.

## How it runs

`main.ts` (Node 22, stdlib only, no network, no clock, no randomness) writes the forecast to `/output/entry.txt` and self-checks the 1–280 character gate.

Run it:

```sh
node main.ts
```

Built for [make.fun](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) — referral code `9fsyewfc`.
