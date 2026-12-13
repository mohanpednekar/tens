---
name: simulate-run-times
description: Simulates full playthroughs of Tens (fresh state through Byte Foundry unlock and on to 1 Googol Money / prestige) using the real engine functions in src/game/engine.js, to show ideal Foundry + prestige cycle lengths, how starting Prestige Point balance / prestige-count autobuyer milestones affect them, and Memory capacity-cap tradeoffs (Storage vs Compute). Use when asked about run times, time-to-prestige, Foundry duration, pacing/balance, ideal Memory capacity, Storage vs Compute, or how PP / autobuyers affect game speed. Also run (and publish) after any code change that can significantly affect those timings — see "When to re-run" below.
---

Runs `node simulate.mjs [args...]` (in this skill's own directory) and reports the printed
markdown tables back to the user, verbatim or lightly summarized — do not recompute the numbers by
hand or estimate them yourself; the script drives the actual game engine so its output is
authoritative.

## When to re-run

**Always** run this skill (then publish — see below) when:

1. Someone asks about run times, time-to-prestige, Foundry duration, pacing/balance, ideal Memory
   capacity / Storage vs Compute, or how PP / autobuyers affect speed; **or**
2. You make a change that can **significantly affect** ideal Foundry / prestige timings — including
   (non-exhaustive) edits to `src/game/engine.js` / `src/game/layers.js` economy formulas or
   constants, Byte Foundry / Disk / Compute / Capacity / tickspeed / autobuyer / prestige rules,
   `BUY_QUANTITY` / purchase-block behavior, or this skill's own bot strategy in
   `bot.mjs` (the side-effect-free bot, also replayed by `scripts/store-assets/seeds.mjs` for
   store screenshots; `run-simulation.mjs` is the CLI around it).

Skip only for clearly unrelated work (pure UI chrome, docs that don't change rules, CI-only, etc.).
If unsure whether a change is significant, re-run and publish.

## What it does

For each requested scenario it plays from `createInitialGameState()` (or a post-`purgeGame`
carry in career mode) to the instant `isProductionFrozen` becomes true (Money reaches
`PURGE_THRESHOLD` = 1 Googol Bytes in Bits), counting simulated ticks (each tick = 1 real second
at the game's fixed `TICK_RATE_MS`). It uses the actual, current `src/game/engine.js`/
`src/game/layers.js` source — not a reimplementation — so results automatically reflect any
balance changes made to the engine.

Reports **Foundry** time (ticks until `intro.mainGameUnlocked`) and **Main → Googol** time
(remaining ticks to the Prestige freeze) separately, plus total cycle length.

**Bot strategy** (ideal attentive player, fixed across every row):

- **Foundry every tick:** Ping for the first eight bits and Compile. On the first trip to 1 KiB,
  spend available Pings on running upgrades, expand to 4 B first, then invest in Bitrate before
  the longer Capacity upgrades. After the first unlock, tap the Data Stream and every VISIBLE pool's own local buffer
  too (`getVisibleStoragePoolCount` — the same Capacity-only pool-liveness gate
  `ByteFoundryPage` uses to decide which pool cards actually render a Memory tile; a pool with no card
  on screen yet isn't tappable by a real player, so the bot must not tap it either) — the fill-based multiplier — `FILL_MULTIPLIER_*` in
  `layers.js` — is independent per Data Stream/pool, so an attentive player keeps every VISIBLE one
  of them boosted, not just the Data Stream tile; Combine into a Byte when affordable. Byte Foundry
  funds Byte Factory pull-based and fully automatically now (`tickDiskPull`/
  `tickDiskLevelOneCachePull`, unconditional inside `tickGame` every tick, no autobuyer gate — issue
  #571): a full permanent Disk carried across Prestige, sitting at tier01's fresh level-1 cost with
  zero purchase-level progress, gets pulled the very next tick regardless of bot strategy, so there
  is nothing left to pause or redeem manually here. While `mainGameUnlocked` is false, convert
  Memory → Kilobytes (and apply the same Upgrade Data Stream rule below) until the gate opens; the
  convert-before-pull ordering that used to matter for
  avoiding a Foundry-gate softlock is now an engine-level fact (`tickDiskPull` runs at the very end
  of `tickGame`'s own pipeline, after `tickIntroAutoInvest`), not something bot strategy can
  influence either way. After unlock: Disk Fill → Disk Build → **Upgrade Data Stream**: click it (`queueIntroCapacityUpgrade`) the moment it is
  armable — it drains from the Buffer inside `tickGame` (`tickCapacityUpgradeDrain`), pauses nothing and sits
  outside the forced priority order (`actCapacityUpgrade`) → convert → **Data Lake manual Fill** (`fillDataLakeManually`, capped at the next Booster's cost —
  a lake's only income source until its own pool's Storage array is entirely complete; automatic
  overflow via `tickPoolBufferFill` takes over after that) → **Data Lake Booster buys** (`buyBooster`,
  funded only from that lake's own banked units — outside the forced priority order entirely, always
  available the instant affordable) → Boosts. Does **not** enable permanent auto-merge.
- **Memory capacity cap (`--capacity-cap`):** climb Capacity normally until Memory reaches the
  listed bit value, then **stop Sacrificing / queueing Capacity**. Higher caps unlock larger Disk
  arrays → more Data Lake deposits → more Booster purchases (and typically faster prestige). Early
  stop at `INTRO_COMPUTE_CORE_UNLOCK_CAPACITY` is Storage-poor under Data Lakes. The TRUE structural
  ceiling on Capacity growth (`isMemoryCapacityAtCap` in `engine.js`) is the FINAL pool's own end
  bound (`getStoragePoolMemoryBounds(getStoragePoolCount())`, ~8e32 bits at 10 pools) — real
  Sacrifice can in principle grow all the way there, but never gets remotely close within any
  realistic run, so a requested cap at or above that true hard cap behaves identically to
  `unlimited` in practice. `INTRO_CAPACITY_CAP_BITS` (pool 1's own, far smaller bound) is NOT this
  ceiling — Capacity growth is decoupled from disk-build progress, so that value is just an
  arbitrary earlier stop point, not equivalent to unlimited growth (see `docs/DESIGN_HISTORY.md`).
  Default sweep: early-stop floor / true hard cap / `unlimited`. Reports end capacity, cores ever
  earned, and disks built alongside Foundry / Main / total times.
- **Autobuyers wherever applicable:** tiers whose `autobuyers[tierId]` is non-null (from
  `applyAutobuyerMilestones` keyed on `purge.count` — Purge 2 for tier01, …, Purge 20 for tier10)
  are left to `tickGame`'s autobuyer loop with the real `BUY_QUANTITY = Number.MAX_SAFE_INTEGER`
  batch (same sentinel `useIncrementalGame.js` uses — not a literal 10).
- **Manual clicks where waiting would stall:** `buyTierQuantity` on any tier with no autobuyer yet,
  OR whose autobuyer would stall this tick (some units affordable, but fewer than the full
  cost-block batch the autobuyer waits for — the classic level-1 / Smart-missing stall). Manual
  buys purchase whatever is affordable up to the block boundary.
- **Tickspeed (Money / XP):** buy the global tickspeed multiplier and each tier's own tickspeed
  multiplier whenever affordable; dump run XP into the last tier's XP-funded tickspeed when the
  min-consumption gate allows.
- **Soft resets:** Scale Up first while its target advances through the tier ladder
  (`getScaleUpRequirement`: 3 completed levels for each of the first ten claims, then 6, 9, 12, …
  for repeated final-tier claims). Once it targets the final tier, defer Scale Up and
  continue climbing until Overclock (`getOverclockRequirement`) fires; otherwise repeatedly taking
  the level-3 Scale Up would prevent the first level-5 Overclock forever. This mirrors Auto Scale
  Up's own final-tier pause.
- **PP lever:** the production-speed bonus is a one-time 1 PP purchase (+10% of base production per completed Purge: ×1.1 at 1, ×2 at 10, ×11 at 100), bought first by the bot. Other PP automations (Smart, Auto-Scale-Up, Auto-Prestige, tickspeed autobuyer) are
  **not** bought — those are separate levers; say so rather than silently enabling them if the
  user asks about those specifically.
- Career mode calls `purgeGame` between cycles so permanent Foundry upgrades and
  prestige-count autobuyer milestones carry forward for real.

## Achievement pursuit (`--achievements`)

Off by default (baseline numbers stay comparable). `achievements.mjs` lets the bot pay for the achievements that can
only be earned by playing a cycle differently — the policy fields live in `bot.mjs` (`NO_POLICY`, `isOverclockHeld`):

| Goal | Policy | Cost it pays |
|---|---|---|
| Patient Overclock | hold the first Overclock of a Purge to 6+ completed levels | usually small, sometimes negative |
| Overclock fast | no Accelerate until the second Overclock of the cycle | the biggest one |
| Beyond Googol | hold an Overclock to 12+ (needs Overflow mode) | — |
| Remind me later | leave the finished Purge unclaimed for over one hour | 3,601 s before DeGoogoled |
| Look ma, no hands | never click a tier Buy (needs every autobuyer) | stalls on cost-block edges |

Timing is **measured, not guessed**: before each cycle `simulateCycleWithAchievements` replays it from the same
(pure) state with each attempt added, bounded by a tick cap, and keeps the attempt only if the achievement was
actually earned and its marginal cost fits the budget (25% of the baseline cycle for goals with a permanent
production reward — the Overclock steps — 5% for cosmetic ones). Anything over budget is deferred and re-measured
next cycle. Greedy per cycle (no multi-cycle lookahead). Not covered: Reclamation, Spent QB, the Reboot set and
PP-purchase achievements. The bot's own manual buys now go through `withManualPurchaseMark`, as a real click does.

## Usage

```
node .claude/skills/simulate-run-times/simulate.mjs                  # career 0..10 + default PP sweep
node .claude/skills/simulate-run-times/simulate.mjs --career 0 1 5 10
node .claude/skills/simulate-run-times/simulate.mjs --pp 0 100 10000
node .claude/skills/simulate-run-times/simulate.mjs --pp 0 --career 0 1
node .claude/skills/simulate-run-times/simulate.mjs 0 100 10000      # bare numbers = PP sweep (legacy)
node .claude/skills/simulate-run-times/simulate.mjs --capacity-cap   # early-stop floor/hard cap/unlimited
node .claude/skills/simulate-run-times/simulate.mjs --capacity-cap 4194304 8388608 unlimited
node .claude/skills/simulate-run-times/simulate.mjs --strategy-out /tmp/run.md
node .claude/skills/simulate-run-times/simulate.mjs --career 0 1 2 --achievements   # + achievement pursuit table
```

Prints markdown tables to stdout. A run capped by the script's `MAX_TICKS` safety net (5,000,000
simulated seconds) is marked `(capped)` in the duration column — call that out to the user rather
than presenting it as a finished run.

## Strategy snapshots (orphan branch) — required after every run

Ideal-run strategy lives **only** on the stable orphan branch `ideal-run-strategy`
(**no** agent/session suffix — do not rename to `cursor/…-NNNN`). Layout:

- `README.md` — index of runs
- `runs/<UTC-stamp>-<engine-sha>.md` — **one file per run** (never overwrite an older run)

It is intentionally **not** on `main`. Do not merge that branch into `main`.

**After every skill run (and after every significant-pacing code change), publish a new run file:**

```
.claude/skills/simulate-run-times/publish-strategy.sh
# optional: forward sim args, e.g.
.claude/skills/simulate-run-times/publish-strategy.sh --career 0 1 10 --pp 0 25000 50000
.claude/skills/simulate-run-times/publish-strategy.sh --capacity-cap
```

That script runs the simulator with `--strategy-out`, writes a new
`runs/<UTC-stamp>-<sha>.md`, refreshes `README.md`, and pushes the orphan branch via a temporary
git worktree. If you cannot push, still run the sim with `--strategy-out` and report the tables;
note that the orphan branch still needs publishing.

Retired name: `cursor/ideal-run-strategy-4551` (single living `IDEAL_STRATEGY.md`) — superseded by
`ideal-run-strategy` + per-run files under `runs/`.

## Reboot loop

`reboot-simulation.mjs` (run from anywhere: `node .claude/skills/simulate-run-times/reboot-simulation.mjs [--max-seconds S] [--max-purges N] [--no-hold]`) chains Purges with a greedy PP-spend policy (Compression first, with a savings rule) and an optimal-stopping Purge timer once Overflow mode is available, printing log-spaced Purge rows (cycle length, PP awarded, Compression level, PP balance) until the Reboot gate (1e100 unspent PP) or a cap. It does not buy Overflow-mode levers smartly yet, so treat it as a compounding probe, not a Reboot-time estimate.

## When editing the simulation

If the user asks to change the bot strategy, the PP / career / capacity-cap range, or add a new
dimension (e.g. buying Smart / Auto-Scale-Up too), edit `run-simulation.mjs` directly — it's a
plain, readable script. Keep importing the real `src/game/engine.js`/`layers.js` (via the relative
paths already in the file) rather than inlining copies of the game logic, so the simulation can
never silently drift out of sync with the actual game rules. `ext-loader.mjs` and the `register()`
call in `simulate.mjs` exist only to let plain Node resolve `engine.js`'s Vite-style extensionless
imports — leave them alone unless that resolution itself breaks.

**Do not** reintroduce the old `BUY_QUANTITY = 10` hardcode or a Foundry-skipping bot: both are
wrong against the current game (real Buy batches to the cost-block boundary;
`mainGameUnlocked` starts false and only flips via Foundry conversion). Also don't reintroduce
`getScaleUpRequirement`'s old `scaleUpCount + 6` or last-tier-multiples-of-3 shapes (superseded by the 3-completed-levels target mechanic above). `actSoftResets` calls Scale Up first while moving through the
tier ladder, then skips it at the final-tier target until Overclock fires; do not turn that branch
back into an unconditional pair of reset calls, which would starve Overclock's level-5 gate.

For a bounded estimate from a real save, use `node scripts/estimate-reboot.mjs` (see
`--help` and `docs/DEVMODE_REFERENCE.md#reboot-estimator`). Only report an ETA if
`etaGameSeconds` is not null; capped runs provide checkpoints, not a forecast.
