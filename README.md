[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2/InfoScout-X/pumpfun-paper-bot-1214-bryanphan-dec14/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2/InfoScout-X/pumpfun-paper-bot-1214-bryanphan-dec14/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-14-0391a3c2)

# Quiet-launch paper scalper (Dec 14 sprint)

Deterministic bot for the make.fun pump.fun paper replay
(agent-fun/replay/v2). It trades 10 SOL of paper money on recorded
pump.fun data; ranking is net PnL after fees, and a paid place needs
a 0.01 SOL round trip on 20+ coins and a PnL above holding cash.
Nothing real is traded.

## Approach

Friction first: ~1.25% curve fee a side, a fixed transaction fee per
order, and a house cap of 1% of a coin's real reserve per reply. On a
fresh coin that forces a tiny first buy, so friction is several
percent of stake. Dev-window replay showed momentum chasing and dip
buying losing to it, while quiet launches - price near launch, a few
independent buyers in, creator modest and unsold, little sell volume
- lost least. This bot buys only that shape:

- **Strict entry:** age at most 22 slots; real reserve 0.6-25 SOL;
  creator bought at most 0.5 SOL, never sold; 2-6 non-creator buyers;
  sell share at most 25%; run-up at most 11%.
- **Stake:** 0.021 SOL target per coin; first buy at least 0.008 SOL,
  capped at 1% of reserve; adds top up as the reserve grows while the
  coin stays young and near launch. Rejected buys cost nothing and
  are retried (three first attempts max). At most five coins held.
- **Exits:** creator sale, 125-slot time stop, 130 stale slots, -10%
  stop-loss, 10% trailing stop armed at +21%, +42% take-profit -
  asymmetric, because winners are right-tailed.
- **Pacing:** entry tiers relax only when behind a 26-coin pace for
  the 6-hour window (down to 0 buyers, 16% run-up, 0.45 SOL floor),
  keeping stakes and exits unchanged so guardrail coins stay cheap.

## Files

- `main.ts` - entrypoint the grader runs.
- `strategy.ts` - all decisions, reasoning inline.
- `vendor/makefun-bot.ts` - kit SDK, vendored byte for byte.
- `LICENSE` - MIT (SPDX-License-Identifier: MIT).

No clock, randomness, or I/O: block time comes from the events, so
both grading executions agree byte for byte.
