# Economy model reference

**Section index** (grep `^#` for the live headings; read a section, never the whole file):
- Pool-local reset loop — per-pool flush, Data Lake Booster auto-buy
- The (configurable) purchase block size and tier levels — cost/milestone levels, growing block size
- Buy max mode — full-level Factory buys, single-level ladder repeat
- Adding a new tier — one `TIER_DEFINITIONS` entry
- Byte Foundry — tap/Compile, pool Capacity/Bandwidth, Capacity/Bitrate upgrades, auto-convert, Disks, Data Lakes, Power, Compute Boost, forced priority order
- Tier production tickspeed — per-tier cadence, multipliers floored
- Offline progress — sleep-mode simulation, 50% after 10 minutes
- PP Compute (Flops) — KFlops→QFlops, PP-funded Factory boosts
- Prestige Points, autobuyer unlock, and the tickspeed multiplier — PP award, Overflow, automation unlock
- Daily challenges (epic #1062) — three seeded Factory-only Trials: Daily (UTC date), Weekly (ISO week), Monthly (UTC month)
- Challenge mode (epic #1037, engine slice #1038) — F1–F25 Factory challenges, levers, gates
- Achievements (epic #1046, basic slice) — registry, Reclamation bonuses, Quetta broke
- Reboot and Kernels (#407) — Era ascension, Kernels, autobuyer milestones, Accelerate
- Prestige and the Googol freeze — `PURGE_THRESHOLD` freeze, Overflow exception
- Scale Up — cheaper soft-reset walking the tier ladder
- Overclock — last-tier completed-level soft-reset
- Prestige info is hidden until first prestige — first-run PP UI hiding
- Reset — full save wipe vs Reformat Byte Foundry
- Game state shape — persisted fields
- Key engine functions (`src/game/engine.js`) — signature/purpose table
- Constants (`src/game/layers.js`) — `layers.js` constants
- Upgrade Capacity / Upgrade Speed — split Data Stream upgrades, Reformat auto-provision

## Pool-local reset loop

At a pool's terminal state (9/9/9 disks, full lake, and next Booster cost above lake capacity), the
pool becomes eligible to reset — reaching that state only unlocks the "🗜 Flush Pool" button
(`isStoragePoolFlushAvailable`/`flushStoragePool` in `engine.js`); the player must click it, it
never fires on its own. Its Storage contents, buffer, and lake are emptied, while Booster
progress and earlier reset rewards remain. Capacity grows by 1,000 lake units per reset. Disk
containers then re-provision free and automatically at the pool's base Bandwidth (× pool tap bonus), one disk at a time;
new provisioning in later pools is locked until 9/9/9 is restored, without cancelling later work
already underway. Completed rebuilds continuously auto-buy affordable Boosters from their own lake. A local
recovery display shows actual read/write-cache work (or why the next fill is waiting), and one
segment per restored disk. Shell provisioning and previously rebuilt disk spending do not advance
or reduce this count. Disk slots are fungible, so a new ordinal is proven only when that many
same-size disks are full at once (recorded at the fill commit, before Factory can spend them), or
when the existing shell gate proves all predecessors were full. The final empty shell is not
completion. Older in-progress flushes use their live full disks and proven predecessor shells;
completed or unmarked older rebuilds do not get a speculative meter. The meter clears when all
27 fills are proven, without changing the existing provisioning gate or resource priority.
The first reset permanently fixes lake speed at 50%; reset two onward advances the existing normal
bandwidth ladder, dynamically bounded for non-final pools by half the next pool's bandwidth.

Referenced from `src/CLAUDE.md`'s Economy model section. Read this before touching
`src/game/engine.js`, `src/game/layers.js`, `TIER_DEFINITIONS`, or any economy/prestige/tickspeed
constant or formula — it's the full mechanic reference (cost/production formulas, the purchase
block size and level system, Prestige Points, the per-tier and global tickspeed multipliers, the
last tier's XP-funded tickspeed, Scale Up, Overclock, Reset, the complete game state shape, and the
engine function/constants tables).


There are 10 tiers, ids `tier01` through `tier10` (`TIER_DEFINITIONS` in `src/game/layers.js`), with
display names `Kilobytes` through `Quettabytes` (a byte-scale/computing theme — `Kilobytes`,
`Megabytes`, `Gigabytes`, `Terabytes`, `Petabytes`, `Exabytes`, `Zettabytes`, `Yottabytes`,
`Ronnabytes`, `Quettabytes`). `id` is a naming-agnostic key, fully decoupled from `name`/`symbol` — a
future re-theme only needs to touch `name`/`symbol`, never state keys, tests, or save data. **Bytes
are not a tier here at all** — they're produced entirely within the separate Byte Foundry pre-game
screen (see "Byte Foundry" below), which is what now hands a fresh save its first Kilobytes.
**Every tier is bought directly with the base currency, displayed as "Bits"** — `costResourceId` is
`MONEY_ID` (`'base'`) for all of them. Once owned, a tier produces the tier immediately below it
(`producesResourceId`), cascading production down the ladder. `tier01` (`Kilobytes`) costs Bits
but produces whole Bytes (`BYTES_ID = 'bytes'`, symbol `B`); `tickGame` credits each Byte as
`production × BITS_PER_BYTE` Bits. Bytes and Bits are ONE pool (`resources.base`): there is no
`resources.bytes`, and Accelerate, MoneyHero, Prestige, and tier Buys all spend/read the same balance. Higher tiers still produce the
tier below into both `resources` and `owned`.

Each tier's `baseCost` is a fixed PER-UNIT price, independent of block size: `1000^n` for `tier0n`
(one exponent higher than the tier's own 1-indexed position, since Bytes' old `1000^0 = 1` slot was
pulled out of this ladder) — `1E3` for `tier01` (Kilobytes), `1E6` for `tier02` (Megabytes), up through
`1E30` for `tier10` (Quettabytes). A clean ×1000 jump between every consecutive tier.

`baseCost` (and the epoch-scaled cost at higher levels, see `getTierCost`) is what a single purchase
costs — it does not depend on `blockSize` at all. A level's TOTAL cost (every purchase within it,
summed) is that fixed per-unit price times the CURRENT block size (`getTierQuantityCost`, see the
function table below) — so completing a level costs more once `blockSize` has grown (see "The
(configurable) purchase block size" below), even though the per-unit price itself never changes. At
the default block size (8), a tier's level-1 total is 8× its `baseCost` (8,000 for tier01/Kilobytes,
8,000,000 for tier02/Megabytes, … 8×10³⁰ for tier10/Quettabytes).

Tier01 is always available. A later tier is first recorded in `everUnlockedTierIds` only when the
predecessor's successful Scale Up occurs at raw level 3; merely reaching that level does not reveal
the successor. After a reset, a recorded tier re-reveals once its predecessor reaches raw level 2.
An owned quantity above zero or the tier's own purchase level above 1 also keeps old saves playable.
Ordinary Scale Up preserves earlier records and adds its target and successor, while a real Prestige
or Overclock resets the record to the fresh default (only tier01).

### The (configurable) purchase block size and tier levels

A tier's **level** (1-indexed, `state.purchaseLevels[tierId]`) is what drives its cost (`getTierCost`)
and its purchase-milestone production doubling (`getPurchaseMilestoneMultiplier`) — completing a
level means buying `getPurchaseBlockSize(state)` pieces of it, tracked directly alongside it in
`state.purchaseLevelProgress[tierId]` (0 up to, but not including, the current block size). Both
fields are incremented purchase-by-purchase in `buyTier`, **not** derived by dividing the tier's
lifetime `purchased` count by a fixed block size — the block size itself isn't fixed (see below), so
there's no single divisor that could reconstruct a level from a purchased count after the fact. This
supersedes an earlier design (`getTierLevel(purchased)`) that did derive level via division against a
hardcoded `PURCHASE_BLOCK_SIZE = 8` constant — see `docs/DESIGN_HISTORY.md`. `purchased` itself is
unaffected by this — it's still incremented on every purchase and still shown in the tier row's
Details disclosure as a lifetime-purchases figure, it just no longer drives cost/production scaling.

`getPurchaseBlockSize(state)` (`engine/tierCost.js`, re-exported by `engine.js`) is the single global block size every tier's current level
requires — not a hardcoded constant, so it can grow over the course of a run instead of staying fixed
forever. It starts at `DEFAULT_PURCHASE_BLOCK_SIZE` (`layers.js`, `8`) and grows by
`PURCHASE_BLOCK_SIZE_GROWTH_STEP` (`1`) every `PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS` (`100`)
levels the **last tier** (not any other tier, and not a global total) completes — the same
"flagship" progress marker `getScaleUpRequirement`/`isLastTierTickspeedXpUnlocked` already key off.
Because every earlier tier must already be unlocked (and
hence permanently latched via `everUnlockedTierIds`) by the time the last tier is reachable at all, a
later block-size increase never retroactively changes an already-unlocked tier's own unlock
threshold — it only affects whatever level a tier currently happens to be working toward. Both
`purchaseLevels` and `purchaseLevelProgress` reset to their fresh defaults (level 1, progress 0) for
every tier on Prestige and Scale Up, same as `owned`/`purchased` — which also resets
`getPurchaseBlockSize` back down to `DEFAULT_PURCHASE_BLOCK_SIZE`, since it's derived from the last
tier's own (now-reset) level.

`getTierBulkQuantity`/`getTierQuantityCost`/`getTierAffordableQuantity` all take a tier's level,
the current block size, and its level progress as explicit parameters (rather than a tier and a
purchased count) — see the function table below. `getPurchaseMilestoneMultiplier` takes a level
directly too. The "every 10th level is a bigger 10x milestone instead of 2x" mega-cadence in
`getPurchaseMilestoneMultiplier` is **independent** of the block size — it always spans 10 levels,
regardless of how many purchases make up any one of them.

`getScaleUpRequirement(state)` — how many levels the current scale-up target tier (see "Scale Up"
below) must reach for the *next* Scale Up — is likewise expressed as a level target (level 3 before the final tier, then 3/6/9/… on the final tier)
rather than a lifetime-purchased-count threshold, since how many purchases a given level boundary
corresponds to now depends on the current block size, while the level number itself doesn't.

Saves must already carry `purchaseLevels`/`purchaseLevelProgress` in the current schema —
`storage.js`'s `mergeState` only fills missing fields from fresh defaults and does not derive levels
from legacy `purchased` counts.

### Buy mode (player labels Bytes = `level` / Bits = `single`)

A per-device UI preference (`storage.js` `loadBuyUnitPreference`/`saveBuyUnitPreference`, key `tens_buy_unit_mode`, not game
state; hook `buyUnitMode`/`setBuyUnitMode`, read via `buyUnitModeRef`). **Bytes** (code `level`, default): a manual Factory Buy fills up to the level
boundary (and Buy max may buy full levels). **Bits** (code `single`): a manual Factory tier Buy is `buyTierQuantity(tierId, 1)` and overrides Buy max for
that button; tier autobuyers get `AUTOBUYER_UNIT_BATCH` (`'unit'`) as `autobuyerBatchSize`, so each attempt buys ONE unit at the same
interval (a block of `getPurchaseBlockSize` units takes that many attempts) and the speed-upgrade bulk-level path is skipped. Other ladders
(tickspeed, Compute Flops, …) are unaffected.

For the hidden Buy mode achievement, the save-local `buyModesTried` counter is a two-bit mask (Bytes = 1, Bits = 2). Only explicit selections of the two visible modes set the bits; loading the device-local preference, switching saves, or repeatedly selecting one mode cannot complete it. Its reward is fictional, with no production effect or star.

### Buy max mode

`isBuyMaxUnlocked(state)` — true once the `buyMaxRush` achievement is earned, or the legacy permanent `buyMaxUnlocked` flag is set. Unlocked by the `buyMaxRush` achievement (`BUY_MAX_RUSH_CLICKS` 10 same-button clicks on any screen within `BUY_MAX_RUSH_WINDOW_MS`; `recordRapidClick` fed by `App.jsx`'s click listener via `actions.recordButtonClick`); legacy `buyMaxUnlocked` saves keep it.
Saves that bought it with PP under the old rule keep it. Firmware's reveal (`isPerksPageRevealed`) now also opens for an unlocked Buy max (Challenges keeps the narrower `isChallengesPageRevealed`). The toggle itself is a per-device UI preference
(`storage.js`'s `loadBuyMaxPreference`/`saveBuyMaxPreference`, key `tens_buy_max_mode`), not game
state, so no reset path needs to carry it; `useIncrementalGame` exposes `buyMaxMode`/`setBuyMaxMode`
and picks each manual action's max variant only while the mode is on AND unlocked for the state being
updated. Autobuyers and offline progress are unaffected.

- **Factory tiers** — `buyTierMaxLevels(tierId)` (same-reference no-op while frozen) buys only FULL levels, each from zero progress,
  re-reading price/block size after every level. If the tier has partial progress, or not even one
  full level is affordable, the click falls back to the ordinary `buyTierQuantity` fill, so a partial
  level never shares a click with full levels. `getTierMaxLevelsPreview(state, tierId)` returns
  `{ levels, cost }` for the Buy button (`levels: 0` → show the normal single-level preview).
- **Single-level ladders** — `repeatPurchaseMax(action)` chains a one-level purchase action until it
  returns the same reference: per-tier tickspeed, Accelerate, Compression, Auto Purge level, Flops tiers.
- `BUY_MAX_ITERATION_CAP` (1024, `layers.js`) bounds both loops (only reachable with an Infinity
  balance — every ladder's costs rise exponentially).

### Adding a new tier

Add one entry to `TIER_DEFINITIONS` in `src/game/layers.js` — needs a naming-agnostic `id` (next in the
`tier0N`/`tierNN` sequence), `name`, `symbol`, `baseCost`, `costResourceId: MONEY_ID`,
`producesResourceId` set to the previous tier's `id`, and `baseTickSpeedSeconds` set to the next integer
in the sequence (`tierIndex + 1` seconds — a hypothetical 11th tier would be `11`, since tier01 itself
is `1`; see "Tier production tickspeed" below). No other file should need changing.

### Byte Foundry

The tap-to-earn screen (`ByteFoundryPage`) every fresh save must pass through ONCE before the main
game (`tier01`/Kilobytes onward) is reachable — a one-time-ever gate (see `latchMainGameUnlocked`
below), not a per-cycle one. State lives in `state.intro` (see "Game state shape" below); constants
live in `layers.js`'s `INTRO_*` block (see "Constants" below). Its bit balance ("Memory")/capacity/
tickspeed/production multiplier are an entirely separate currency pool from Money (`resources.base`)
until the manual/auto conversions into `owned` Kilobytes described below — nothing here touches the
main game's economy directly.

**Two halves, permanence-wise (see step 7 and `purgeGame`'s table row below):** "Memory"
(`bits`) is KEPT across a real Prestige (Reboot still zeroes it); tier01's own
`purchaseLevels`/`purchaseLevelProgress`, reset like every other tier's own purchase progress (see
`purgeGame`'s table row below), purely as a side effect of that general reset. The main-game-
unlock gate (`mainGameUnlocked`) does NOT reset with it any more — see `latchMainGameUnlocked`
below, a permanent, one-time-ever latch. The Byte generator itself and every upgrade to it —
`byteCreated`/`capacity` — plus **Disks** (`disks`/`disksBuiltTotal`/`diskCache`/`diskBuild`,
see step 8 below) and **Compute Cores/Nodes** (`computeCores`/`computeNodes`, see step 9 below) are
**permanent**, carried over unchanged exactly like an unlocked autobuyer. So the
very first cycle plays out the full loop below from scratch and passes through the gate exactly
once; every cycle after that starts with Factory already reachable, no gate replay, and whatever
capacity/speed/rate/banked Storage was already built refilling Memory far faster than the first
time.

**`latchMainGameUnlocked`** (`state → state`) keeps the main game locked until Storage is live
at 1 KiB and a disk has finished provisioning. An empty built disk counts; an armed build or
partial pass does not. The latch reconciles existing disk state at tick entry and takes effect
on the tick that completes the first disk. Storage, Provision Disk, and the Kibi, not Kilo badge
appear at 1 KiB independently. A new save’s Foundry continues filling and provisioning before
Factory opens, without spending inputs on automatic Factory conversion or cache pulls.
`purgeGame` and `buildEraIntroReset` (Reboot) both carry
`mainGameUnlocked` forward from `state` unchanged (`state.intro?.mainGameUnlocked ??
initial.intro.mainGameUnlocked`) instead of resetting it — the same "preserve if already true"
pattern `resetByteFoundry` already used (see its own table row) and `computeMergePageUnlocked`
already uses across Reboot.

Nothing here ever fully "freezes" — there is no `completed`-style flag, and no cap either.
Tap/Combine/Speed/Convert all stay live indefinitely, every cycle.

**First-run upgrade costs (#1296).** For Capacity, use the previous rung's Bitrate, floored at
the starting 1 B/s. With `basis = max(1 B, current Capacity / 2)`, the bit cost is
`ceil(8 × sqrt(basis in Bytes) × (10 + 3.5 × log2(basis in Bytes)))`. Bitrate itself costs six
seconds of current base Bitrate, rounded up to a whole bit. Funding is still streamed into one
running upgrade at a time. The timed costs fall back to Capacity and Bitrate basis respectively
after the permanent 1 KiB unlock.

**The loop:**

#### Tap, Compile and Data Stream

1. **Ping** (`tapIntroBit`) supplies one bit at a time before Compile, capped at the Buffer size.
   Compile removes the Data Stream button and its later tap target: automatic generation funds
   the Data Stream and upgrades from then on. The reducer's legacy post-Compile branches are not
   exposed by gameplay; a saved Data Stream bonus can still decay normally. Successful Storage
   pool Pings remain available after Compile and advance Ping achievements.
2. Once `bits` reaches `INTRO_BYTE_COMBINE_COST` (8) and `byteCreated` is still false, **Combine into a
   Byte** (`combineIntroByte`) is a one-time action: consumes those 8 bits, sets `byteCreated: true`,
   and keeps Buffer (`intro.capacity`) on the shared Capacity doubling ladder up to the FINAL pool's
   own end bound (`isMemoryCapacityAtCap` — `getStoragePoolMemoryBounds(getStoragePoolCount()).endBits`,
   unconditionally the last pool, never any one pool's own — see "Pool liveness is Capacity-only" in
   CLAUDE.md and point 4 below for why this must stay final-pool-only rather than any earlier pool's
   own bound, e.g. `getStoragePoolMemoryBounds(1).endBits` = `INTRO_CAPACITY_CAP_BITS`) — creating the
   single persistent Byte generator (a flag, not a counter — there is only ever one, and it's
   permanent — see above). Mid-Sacrifice-ladder saves from before #506 are normalized on load via
   `normalizePoolMemoryCapacity`.
3. Once `byteCreated`, the Byte passively produces bits (`tickIntroProduction`, called from `tickGame`
   before anything else): a CONTINUOUS `getIntroProductionRate(intro)` bits/sec × real elapsed
   seconds (derived from Capacity via `getDataStreamSpeedBytesPerSecond` — see point 5 below), so at
   the starting values this is exactly 1 B/sec. Bits are capped at `capacity`; any amount a
   capacity cap actually clips is not banked forward, same rule tapping follows.
#### Pool Memory Capacity and Bandwidth

4. **Pool Memory Capacity.** **Standing rule: non-binary (SI-clean or decade-power) transforms are
   for storage-pool-scoped values only — from 1 KiB on, `intro.capacity` itself keeps doubling plainly in binary**
   (below 1 KiB it multiplies by `INTRO_OPENING_CAPACITY_STEP` = 10, `getNextIntroCapacity`: 1 B → 10 B → 100 B → 1 KiB), since it's also
   the Data Stream tile's own balance/capacity figure. Two earlier attempts got this wrong by sharing
   one raw value between both displays — a shared value using the switchover sequence directly (which
   broke the Data Stream tile's binary display, e.g. a would-be-clean "2 KiB" reading "1.953 KiB"
   instead), then a plain-binary-only revert (which broke pool Capacity/Bandwidth's own SI
   cleanliness instead) — see `docs/DESIGN_HISTORY.md` for the full back-and-forth. The current
   mechanic decouples the two entirely:
   - From 1 KiB on, `intro.capacity` doubles by a plain `×2` (`INTRO_CAPACITY_DOUBLING_STEP`) per Capacity
     purchase (below it, ×10) —
     **unclamped** to any pool boundary (`upgradePoolCapacity` no longer clamps it). It can and does
     grow past a pool's own SI ceiling once that ceiling is reached; further purchases just keep
     doubling it in the background until a higher pool unlocks and needs the growth. This is the
     value the Data Stream CARD's own balance/Buffer display renders, in **binary units**
     (`B`/`KiB`/`MiB`/…, step 1024 via `MEMORY_BINARY_UNIT_STEP` —
     `getMemoryUnit`/`formatBitsInNearestUnit`), and it always lands on a clean binary figure.
   - Each Storage pool derives its OWN Capacity (`getStoragePoolCapacity`) from that same doubling
     count N via a DECADE-POWER-OF-10 ladder — deliberately coarser than Bandwidth's own finer
     SI-clean sequence below — 1 KB, 10 KB, 100 KB (pool 1's own ceiling), and so on
     for higher pools: `getDecadePowerEquivalentBits(rawBits)` finds
     `N = round(log2(rawBits / BITS_PER_BYTE))` (the SAME ROUNDED log2 `getSiCleanEquivalentBits`
     below computes — not a discrete doubling-comparison search, so floating-point drift from
     chained purchases/Compute Boosts/prestige bonuses can't misclassify a value that's
     mathematically meant to sit exactly on a doubling boundary as one step off), then the decade
     exponent as `Math.floor(N * Math.log10(2))` — multiplying a modest integer by a precise
     constant stays far more numerically stable at large N than taking `log10` of an already-huge
     raw byte value directly — and returns `10 ** decadeExponent` Bytes. Capacity therefore holds
     FLAT within a decade (still exactly "1 KB" at 2×, 4×, or 8× the doubling count that first
     crossed into it) and jumps straight to the next decade the instant `intro.capacity` crosses
     it — no intermediate steps (2 KB, 4 KB, …) in between, unlike Bandwidth's finer sequence. Since
     `log10(2)` is irrational, `N * log10(2)` is never exactly an integer for `N > 0`, so — unlike
     the SI-clean sequence below, which WAS deliberately constructed to land exactly on
     floating-point decade boundaries — there's no analogous "which side of the boundary" ambiguity
     this decade-power ladder needs to guard against with rounding instead of flooring. The
     result is clamped to that pool's own start/end window (`getStoragePoolMemoryBounds`) — pool 1:
     `INTRO_STARTING_CAPACITY` … `INTRO_CAPACITY_CAP_BITS`; each pool's end bound is
     `(BITS_PER_BYTE * POOL_CAPACITY_SI_STEP ** (poolIndex + 1)) / DISK_BUILD_COST_MULTIPLIER`,
     itself always a power of 10 times 100 (pool 1 → 100 KB, pool 2 → 100 MB, pool 3 → 100 GB, …;
     10x smaller than a plain `POOL_CAPACITY_SI_STEP ** (poolIndex + 1)` bound would give, now that
     Provision Disk's cost is paid in `DISK_BUILD_COST_MULTIPLIER` passes rather than one lump sum —
     see the "Disks" section below), so clamping never fights the decade-power ladder. Each decade
     step exactly matches the FACE VALUE of the disk-build one step behind it (e.g. crossing into
     "10 KB" Capacity funds a single Provision Disk funding PASS toward a 1 KB disk, not that disk's
     own 80,000-bit full `getDiskCost`) — deliberate, not coincidental, so a pool's buffer is always
     exactly far enough ahead to fund its own next disk's pass the moment `intro.capacity` crosses
     that threshold. This is the value
     Storage pool cards (`PoolCard` in `ByteFoundryPage`) render, in **SI units** FIXED to that
     pool's own unit (`formatDiskSizeInPoolUnit`, never `formatDiskSize`'s auto-nearest-unit pick)
     — e.g. 14 doublings from the 1-Byte start renders "16 KiB" on the Data Stream card but a plain
     "10 KB" on the pool card (10^4 Bytes, the decade step that doubling count falls into), not a
     finer "16 KB"/"16.384 KB" reading. See `docs/DESIGN_HISTORY.md` for the full account, including
     why this ladder is deliberately separate from Bandwidth's own finer one below.
   - Each pool's Bandwidth (`getStoragePoolBandwidth`) simply follows the SAME raw production rate
     the Data Stream tile's own rate figure uses (`getIntroProductionRate`), run through the finer
     `getSiCleanEquivalentBits` transform (its OWN closed-form helper, distinct from Capacity's
     decade-power one above, though both share the same `N = round(log2(...))` doubling-step
     calculation) — it matches the raw rate up
     to 64 B/s, then diverges (125 instead of 128, repeating every decade — e.g. a raw
     256 B/s rate reads as a clean 250 B/s). `(that pool's own Capacity in Bytes) ** getDataStreamSpeedExponent(intro)` (starts at 0.5, moves 10% toward 1.0 at pool boundaries and 10% toward the next pool exponent inside each pool, with the two within-pool steps upgraded by that pool's first two flushes (Flush Pool); the same exponent caps the Data Stream's own Speed against its Capacity) is only a
     GUIDELINE for the bandwidth's lower/upper bounds, not the formula itself — a small early pool's
     Bandwidth (and every rate derived from it: disk/cache fill and build speeds, Data Lake overflow
     pacing) could otherwise run far ahead of what its own tiny Memory window could plausibly move
     through — so `getStoragePoolBandwidth` computes `min(rawRate, Capacity ** e)` in raw terms
     FIRST, then applies the SI-clean transform once to that bounded value; the power bound still acts
     as the real throughput ceiling once a pool's own (now fixed, maxed) Capacity can't keep up with
     an ever-growing rate, but the number shown is always the SI-clean equivalent, never a raw power
     remainder.
   - `isMemoryCapacityAtCap` — the predicate `isMemoryCapacityUpgradeAvailable`/
     `upgradePoolCapacity` actually gate on — compares the FINAL pool's (`getStoragePoolCount()`)
     OWN derived Capacity (`getStoragePoolCapacity`) against that pool's `endBits`, not raw
     `intro.capacity`, since the raw value no longer self-limits. Deliberately NOT the highest
     disk-build-unlocked pool's own end bound — that would silently re-couple Capacity growth to
     disk-build progress (a pool's own end bound always sits well below the NEXT pool's own
     visibility threshold, so Capacity could then never actually outrun disk-build — see
     `docs/DESIGN_HISTORY.md` for the incident this fixes). `getStoragePoolCapacity` already reads
     `0` for a pool whose own Capacity threshold hasn't been reached yet, so comparing against the
     final pool unconditionally is safe: the check reads false for every pool short of the last,
     then compares the final pool's own derived Capacity against its own end bound once Capacity has
     grown enough to reach it.
   `capacityUpgradeQueued` / `capacityUpgradeProgress` carry the running Upgrade Data Stream and
   the historical Compute-token wipe; `normalizePoolMemoryCapacity` (load normalization) no longer
   clamps `intro.capacity` to any pool boundary — only sanitizes a missing/negative value to a floor
   of 0 — for the same reason `upgradePoolCapacity` doesn't.
4a. **Foundry fill multiplier** (`foundryFillCurve.js`) — `s^(1 − 2·fill)`, with
   `s = getFoundrySpeed(intro)`. The selected speed defaults to the live pool count, with a 1×
   ceiling through KB. New selections use whole-number steps. Existing fractional settings stay
   active until replaced. Each pool uses `s = getPoolFoundrySpeed(intro, poolIndex)` for its buffer.
   A pool follows the Data Stream unless it has a saved override, capped at the current live pool
   count. Overrides and Data Stream settings share a cooldown and survive Purge, Reformat and Reboot.
   The multiplier applies to primary Data Stream and pool-buffer delivery.
   Disk and upgrade draws, Data Lake overflow, and Compute pacing continue to use the base rates.
   `getFillCurveDelta` and `getFillCurveSeconds` integrate the same curve used by delivery and ETA.
   Cooldown achievements measure live Staging fills and regular player actions. Purge preserves
   measurements along with Staging. See `docs/FOUNDRY_MECHANICS_REFERENCE.md` for the precise thresholds.
   - A manual tap on the Data Stream (once Storage pools are revealed at 1 KiB — point 1 above) or
     on a specific pool's own Memory buffer tile (`tapPoolBuffer(poolIndex)`) adds
     `FILL_MULTIPLIER_TAP_BONUS_PERCENT` (5) to that ONE Data Stream/pool's own bonus
     (`intro.dataStreamTapBonusPercent` / `intro.poolTapBonusPercents[poolIndex]`) — never any other
     pool's, and never the Data Stream's when a pool is tapped or vice versa. `tickFillMultiplierDecay`
     (run once per tick, ahead of every consumer) drains every live bonus back toward 0 at
     `FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND` (1) percentage point per second — no full-buffer
     reset. Post-reveal taps always grant the bonus, full buffer or not.
   - **A Ping bonus speeds both the buffer’s refill and its consumers ×(1 + bonus%):**
     - Data Stream (`getDataStreamTapMultiplier`): passive Data Stream production and the running Upgrade Capacity / Upgrade Speed drain
       (`tickCapacityUpgradeDrain`/`tickSpeedUpgradeDrain`, `getRunningUpgradeDraw`). Pool Bandwidth allocations use untapped base rates.
     - Pool (`getPoolTapMultiplier`): its Staging refill and the Provision Disk draw (`tickQueuedDiskBuild`), the read-cache →
       disk flush countdown (`tickDiskAutoFill` Pass 3), write-cache merge segment/flush countdowns
       (`tickDiskWriteCache`), the lower-size rebuild (`getLowerRebuildDiskSeconds`) and the Data Lake
       drain and full-buffer overflow to the Data Lake (never both in one interval);
       `getComputeMergeDurationSeconds` reads the static flush duration.
   - The stored tap bonus is its OWN value, clamped to 0..`FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT`
     (100): `tapIntroBit`'s post-reveal branch and `tapPoolBuffer` no-op once the stored bonus is
     already at that cap, and each tap adds `min(BONUS_CAP, prior + FILL_MULTIPLIER_TAP_BONUS_PERCENT)` (5).
   - Both Ping bonus fields, unlike paid `computeBoosts`, reset to 0/`{}` on every
     real Prestige, Reboot, and Reformat Byte Foundry, but are carried through Scale Up/Overclock
     untouched (the whole `intro` object passes through those unchanged either way).
   - `intro.bits` is no longer always an integer as a result — `tickIntroProduction`'s own per-tick
     delivery is now continuous (`getDataStreamEffectMultiplier` is rarely exactly 1); every existing
     consumer of `intro.bits` only ever compares (`>=`/`<`) or subtracts/floor-divides it, so this is
     safe.
   - `ByteFoundryPage` shows the live multiplier as the EFFECTIVE Speed/Bandwidth figure (the Data Stream's is
     `getDataStreamDeliveredRate`, so it includes any Compute Boost; base × multiplier — for a
     pool the base is `getPoolAvailableFillRate`, its Bandwidth limited by the Data Stream rate left after earlier
     pools, never the theoretical Bandwidth, and unaffected by any lake drain;
     truncated to 3 significant digits by `formatSpeedText`), tinted red (10%)
     → blue (100%) → green (1000%+) by `getSpeedColor`; the old center-grow
     multiplier bar and its lake-overflow-rate mode were removed (see `docs/DESIGN_HISTORY.md`). Each tile
     (the Data Stream's and every pool's `FillableStatCard`/`PoolTile`) has a `TileHeader` holding the
     `TitleRow` (title left, Speed/Bandwidth right) and a `CapacityBonusRow` ("max N" Capacity left, a narrow
     centered tap-bonus bar, `+NN% 👆` right — bar and text only while a tap bonus is active, exposing
     `role="progressbar"`/`aria-valuetext`, `aria-valuemax` `FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT`). The
     `BalanceText` (balance only, no "/ capacity") is absolutely centered in the `TileHeader`: perfectly
     centered, larger, with the Speed also vertically centered when no bonus is active; top-aligned at the
     normal size when the bonus bar shows. Each pool's own Memory buffer tile is a real tap
     target (`PoolTile` + stretched `PoolTapButton`, calling `tapPoolBuffer(poolIndex)`; never disabled — a tap at
     the bonus cap is simply a no-op). Expand/collapse is the "<symbol> Pool" title alone
     (`PoolTitleToggle`, a real `<button>` with `aria-expanded`; the tap target is a separate stretched
     `PoolTapButton` behind the readouts, so the two never nest and the tap can't block the title).
#### Upgrade Data Stream (Capacity / Bitrate)

5. **Upgrade Data Stream** (`queueIntroSpeedUpgrade` for Bitrate, `queueIntroCapacityUpgrade` for Capacity; the single consolidated upgrade button —
   replacing the former paired "Speed ×2"/Invest ladder and "Capacity ×2" actions, now removed).
   **Capacity is the only purchased progression variable**: the upgrade costs exactly the current
   capacity (a full Buffer, drained on purchase) and doubles `intro.capacity`
   (`INTRO_CAPACITY_DOUBLING_STEP`). Speed is purely *derived* from the Speed basis (`intro.speedCapacity`, falling back to Capacity) — never
   priced directly — via `getDataStreamSpeedBytesPerSecond(basisBits)` = `(basisBytes) ** e` B/s, with `e = getDataStreamSpeedExponent(intro)` =
   `1 - 0.5 * 0.9 ** (poolBoundaries + earnedArraySteps) * (1 - plainGain) ** (unearnedArraySteps)` (`plainGain` = 1% base, 2% / 3% at Reclamation I / II, see `getReclamationArrayStepGain`) (base 0.5, pool-boundary gap factor 0.9, within-pool gap factor 0.99, earned step gap factor 0.9; all counts limited to the disk-size steps already unlocked), so each Speed upgrade multiplies Speed by 2^e (×1.41 at the base). At e = 0.5: 1 B → 1 B/s, 1 KiB → 32 B/s, 1 MiB → 1 KiB/s. `intro.unlockedDiskSteps` (default 1) gates the Disk ladder: `getMaxActiveDiskLadderStep` = min(pool-reachable step, unlocked steps), so a full unlocked array reads as exhausted and blocks Provision Disk. `isDiskSizeUnlockAvailable` surfaces the **Reformat: unlock <size> Disks** button; `unlockNextDiskSizeByFoundryReset` runs `resetByteFoundry` (the convenience replay rebuilds prior highs from the Data Stream) and adds one step. Steps persist across Prestige and Reformat Byte Foundry, reset to 1 on Reboot, and `normalizePoolMemoryCapacity` grandfathers old saves up to the highest built size. At all 30 sizes, e ≈ 0.8416 with no Compact Pool upgrades and ≈ 0.97645 after all 20 (a pool's first two flushes; strictly below 1); those upgrades immediately boost existing rates and are retained after Reformat/Purge/Reboot while disk-size unlocks still reset on Reboot. Legacy saves with live lake.resetCount earn corresponding rewards on load; resets erased by previous Reformat/Reboot are no longer recoverable.
   `getIntroProductionRate(intro)` returns that derived speed × `getBitrateGainBits(intro)` (2^`intro.bitrateGainLevel`, 1–8; a brand-new save starts at 1 so 1 Byte gives 1 bit/s, saves without the field run at 8 = `BITS_PER_BYTE`) bits/sec — the
   displayed base Speed. `getDataStreamDeliveredRate` is the instantaneous 📶 reading;
   `tickIntroProduction` integrates the fill curve via `getFillCurveDelta` rather than multiplying
   that reading by `elapsedSeconds`. **Sits OUTSIDE
   the forced priority order entirely** (see "Forced priority order" below) — a deliberate reversal
   of an earlier version that ranked it last, behind Disk Fill/Provision Disk/Compute; see
   `docs/DESIGN_HISTORY.md`. `isMemoryCapacityUpgradeAvailable(state)` is simply
   `isPoolCapacityUpgradeAvailable(state)` — a full Buffer, the Combine prerequisite met, and not
   already at cap — with no dependency on any other action's own availability.
#### Transfer-block UI removal and auto-convert

6. **`ByteFoundryPage` no longer renders any manual transfer-block UI** (removed — see
   `docs/DESIGN_HISTORY.md`): the always-on auto-convert below (`tickIntroAutoInvest`) is now the
   sole path from Data Stream bits to `tier01` units, with no click required and no per-cycle cap.
   `isIntroConversionUnlocked`/`INTRO_CONVERSION_UNLOCK_CAPACITY` still exist as pure exports (still
   tested) but no longer gate anything in the UI — nothing calls them any more. Neither
   `convertIntroBitsToKilobytes` nor `tickIntroAutoInvest` touches `mainGameUnlocked` any more — see
   `latchMainGameUnlocked` above for the capacity-threshold trigger that replaced it.
   `convertIntroBitsToKilobytes` itself is otherwise unchanged, still exported, and still the
   function `tickIntroAutoInvest` calls internally (see step 7) — only its one manual UI trigger and
   its `mainGameUnlocked` side effect were removed.
7. Conversion spends straight out of `intro.bits`, `getIntroKilobyteConversionCost(state)` bits per
   Kilobyte unit granted — **tier01's own CURRENT per-unit level cost** (`getTierCost(TIER_DEFINITIONS[0],
   state.purchaseLevels?.[tier01] ?? 1)`), the exact same value `getDiskSize`/
   `isDiskRedeemable` already key off (step 8), not the fixed `INTRO_BITS_PER_KILOBYTE_CONVERSION`
   (8000) rate directly — `getIntroKilobyteConversionCost` is `BITS_PER_BYTE × getTierCost(...)`. At a
   fresh cycle's starting level this works out to exactly 8000 bits (`BITS_PER_BYTE` × tier01's own
   `baseCost` of 1000, matching `INTRO_BITS_PER_KILOBYTE_CONVERSION`), but it grows in lockstep with
   tier01's own price from then on — 80,000 once tier01 reaches level 2, and so on — so a conversion's
   real value never falls behind what tier01 itself currently costs. (An
   earlier version stayed flat at `INTRO_BITS_PER_KILOBYTE_CONVERSION` forever, undervaluing a
   conversion once tier01's price had grown past it — see `docs/DESIGN_HISTORY.md`.)
   **There is no per-cycle cap on how many conversions can happen.** (An earlier design
   capped a shared, running `bitsTransferredThisCycle` total at one `getPurchaseBlockSize(state) *
   INTRO_BITS_PER_KILOBYTE_CONVERSION`'s worth per real Prestige cycle — see `docs/DESIGN_HISTORY.md`
   for why that was wrong and removed.) `convertIntroBitsToKilobytes` is a no-op only when `intro.bits <
   getIntroKilobyteConversionCost(state)` — insufficient Memory, nothing else.
   `tickIntroAutoInvest` (called from `tickGame`, every tick) converts one
   `getIntroKilobyteConversionCost(state)`-bit unit **as soon as it's affordable** — live, block by
   block, exactly like a manual click, not just once a whole `getPurchaseBlockSize(state)`-sized
   batch accumulates at once. (An earlier version waited for that whole batch before converting
   anything at all, mirroring the autobuyer "wait until affordable, then fire once" convention — but
   since this runs every tick regardless of whether a full batch is available, in practice it just
   made the transfer-block row look permanently stuck on block 1 — pinned at 100% since `bits` kept
   climbing past 1000 — for the entire time Memory climbed toward the full batch, with blocks 2+
   never activating until the batch completed and the whole level rolled over invisibly within that
   same tick; see `docs/DESIGN_HISTORY.md`.) Each call converts every complete unit the current
   balance affords, capped at `getTierBulkQuantity`'s own "at most one level's worth per call" bound
   — the same safety cap the tier autobuyers themselves use — so a jump spanning more than one
   level's worth of units (e.g. a big offline-progress catch-up second) completes the rest on a later
   tick instead of looping unboundedly in one call. `tickDiskAutoFill` (step 8) runs first, ahead
   of `tickIntroAutoInvest`, within `tickGame` — see the `tickGame` table row below — so a Disk
   array the player has already built and is waiting to fill gets first claim on fresh Memory, rather
   than being starved by it being auto-converted directly into Kilobytes first. Every real
   `purgeGame` call keeps Memory (`bits`) — see the intro
   above — along with tier01's `purchaseLevels`/`purchaseLevelProgress`, purely as a side effect of
   that general per-tier reset. `mainGameUnlocked` is NOT part of that reset any more — it's
   permanent (see `latchMainGameUnlocked` above), so once a save's very first cycle has built a disk, every real Prestige after that starts with Factory already
   reachable, no gate replay. The generator itself
   (byteCreated/capacity) carries over regardless, same as always, making every cycle after
   the first a fast pit-stop rather than a full replay. `scaleUpGame`/`overclockGame` are intra-cycle
   soft resets, not new cycles, and still carry the whole `intro` object through completely
   untouched, Memory included. A full Reset also restarts the intro from true scratch (via
   `createInitialGameState()`'s fresh defaults for every field, generator and the `mainGameUnlocked`
   latch included — the ONE place `mainGameUnlocked` still genuinely goes back to `false`).
#### Disks

8. **Disks** (`disks: { [capacityBits]: currentlyFullCount }`, `disksBuiltTotal:
   { [capacityBits]: cumulativeBuiltCount }`, `diskCache: { [capacityBits]: bitsStaged }`,
   `diskProvisionPasses: { [capacityBits]: passesCollected }`,
   `diskBuild: null | { size, remainingSeconds, totalSeconds }`) live as continuous sections on
   `ByteFoundryPage` once
   `isStorageUnlocked(state)`, i.e. `intro.capacity >= INTRO_DISK_UNLOCK_CAPACITY` (8,192 bits,
   "1 KiB" in Memory's own binary display scale — a later reveal than step 6's own 8000-bit
   `isIntroConversionUnlocked` gate, and deliberately equal to pool 1's own
   `getPoolCapacityUnlockThresholdBits(1)`, so the whole Storage section and pool 1's card reveal at
   the same instant, with pool 1 already showing a clean "1 KB" Capacity — see
   `docs/DESIGN_HISTORY.md`). Provision Disk and every shown
   size's DiskArrayRow
   appear on that same Foundry screen (no second-level Storage tab; the thin `StoragePage` wrapper
   remains for reuse/tests). A Disk is a genuine storage **medium**, not a
   one-shot pre-paid item: building one only constructs a permanent, EMPTY container (after a real
   build TIME — see below); Memory then auto-fills any empty container as it accumulates — via that
   array's own cache first (see below), smallest size first — and pulling a full disk into its
   matching tier level empties it again, returning it to the fillable pool — disks are reusable, not
   single-use. **Byte Foundry funds Byte Factory pull-based and has no proactive knowledge of Byte
   Factory state at all** — see the "Redemption is a fixed, permanent one-to-one mapping" and
   "Pulling is now fully automatic" subsections below for the full mechanic (issue #571; this
   replaced an earlier push/manual-redeem design — see `docs/DESIGN_HISTORY.md`).

   `getDiskSize(state)` walks a gapless Byte power-of-ten ladder —
   `DISK_LADDER_BASE_SIZE_BITS * DISK_LADDER_SIZE_MULTIPLIER^(n-1)` for step 1, 2, 3, … (real,
   Byte-accurate bits — a real "1 KB" disk is 8000 bits; then 10 KB, 100 KB — see
   `getDiskLadderSizeBits` / issue #368), advancing to the next size once `DISK_ARRAY_LADDER_CAP`
   (9 — the array's own always-full cache substitutes for what would have been a 10th disk) disks
   have *ever* been built at the current one, read from `disksBuiltTotal` (a cumulative
   counter `pullDiskForCurrentLevel` never decrements, so the ladder only ever advances; deliberately decoupled
   from `tier01`'s CURRENT level — see `docs/DESIGN_HISTORY.md`). An earlier ladder walked
   `tier01`'s level-cost sequence and skipped sizes whenever cost-epoch exponents jumped (100 KB →
   10 MB, never 1 MB); that blocked the intended "10 MB Memory → build 1 MB disks → redeem Tier02
   L1" path. `getDiskSize` advances through the currently unlocked pools using
   `getMaxActiveDiskLadderStep(state)` (three sizes per pool) — a 1 MB disk belongs to pool 2 and
   becomes available once all three pool-1 arrays are complete. Earlier pools remain as compact
   summaries while the largest unlocked pool is expanded. `isDiskLadderExhaustedForActivePools`
   becomes true only after pool 10's largest array is fully built.

   > **Updated (2026-11): Provision Disk is buffer-funded at a FIXED speed.** The paragraphs below describe the
   > earlier whole-pass installment model; the current rules: `provisionDisk` only ARMS the build
   > (`intro.diskBuildQueued`) and `tickQueuedDiskBuild(elapsedSeconds)` each tick draws up to
   > `elapsed × getStoragePoolBandwidth × getPoolTapMultiplier` bits (the pool's BASE Bandwidth × its tap bonus — never the fill multiplier, re-read every
   > tick so a mid-build Speed/Capacity upgrade raises the pace immediately) out of the pool buffer, minus the read
   > cache's own claim (`getPoolCacheReservationBits`), banking them as fractional passes in
   > `intro.diskProvisionPasses[size]`. The buffer still refills at the fill-multiplied pace, so an empty buffer
   > stalls the build (nothing lost) and a full one never speeds it past the fixed speed. A disk completes
   > (`disksBuiltTotal[size]` +1, empty container, queue disarmed — the next disk needs a click) when passes reach
   > `getDiskProvisionPassesRequired`. Progress is never lost: Disk Fill outranking it, an empty buffer or an offline
   > pool only pause it. Provision Disk is OFFERED once the pool is live and its buffer capacity can hold one pass
   > (`getPoolBufferCapacity >= size`); it outranks Compute only while ARMED
   > (`isProvisionDiskInProgress`). The Foundry-reset replay arms the same build, replay-owned
   > (`diskBuildQueuedByReplay`), stopping at `getDiskReplayPassAllowance`. The post-Foundry-reset rebuild has no provisioning cost: each disk
   > draws exactly one fill (`size` bits) from the buffer at base Bandwidth × pool tap bonus (`tickAutoProvisionLowerDiskSizes`); while it is pending its pool counts as provisioning-in-progress, so the Data Lake drain waits. UI: the disk being built is drawn as
   > a radial violet glowing circle (rebuilds amber) in `DiskArrayRow`.
   **Provision Disk** (`provisionDisk`) spends `getDiskCost(state, size) = size *
   getDiskProvisionPassesRequired(state, size)` bits total, already **in bits** (`size`, from
   `getDiskSize`, is already Byte-accurate, so no further `BITS_PER_BYTE` conversion is needed here —
   an earlier "kilobit"-scaled version of this ladder needed one, and priced a real 1 KB array's
   build cost wrong as a result — see `docs/DESIGN_HISTORY.md`). `getDiskProvisionPassesRequired`
   scales by ORDINAL, not a flat constant: `N` for the array's Nth disk (1 for its very first disk, 2
   for its second, …), capped at `DISK_BUILD_COST_MULTIPLIER` (10) as a defensive guard — though
   `DISK_ARRAY_LADDER_CAP` (9) means the ordinal itself never actually reaches it any more (the
   ladder always advances to the next size once `DISK_ARRAY_LADDER_CAP` disks are built), so a real
   1 KB (8000-bit) array's FIRST disk costs just 8,000 bits ("1 KB") to build, its LAST (9th) costs
   72,000 bits ("9 KB") — the array's own cache economically substitutes for what would have been a
   10th, most-expensive disk (see `docs/DESIGN_HISTORY.md`). That total is paid in `getDiskProvisionPassesRequired(state,
   size)` installments — "passes" — of exactly `size` bits each (`intro.diskProvisionPasses`,
   `getDiskProvisionPassesCollected`), as fractional passes: `provisionDisk` only ARMS the build (`intro.diskBuildQueued`), and each tick
   `tickQueuedDiskBuild` draws bits from the pool buffer at the pool's base Bandwidth × its tap bonus into
   `intro.diskProvisionPasses[size]` (see the Updated note above); the queue disarms when the disk completes, so only
   STARTING a new disk's build needs a click. Passes are permanent progress — they survive a real Prestige (see the
   "Disks" permanence note above) and are only cleared for that size once the final pass lands. Every pass is spent out of the disk's own
   POOL's local buffer (`intro.poolBuffers`, `getPoolBufferBits`/`getPoolBufferCapacity`), not the
   shared Data Stream Buffer directly — see the "Pool buffers" entry further down. Once the final
   bits are drawn, `tickQueuedDiskBuild` increments `disksBuiltTotal[size]` in that SAME tick — the container immediately
   exists, empty, ready for `tickDiskAutoFill` — with no further, separate timed construction
   afterward. An earlier version DID impose a real TIMED countdown here (`intro.diskBuild = { size,
   remainingSeconds, totalSeconds }`, `totalSeconds = getProvisionDiskBaseSeconds(state, size) *
   ordinal` scaled by that pool's own Bandwidth and the disk's ordinal, ticked down by
   `tickProvisionDisk`) even AFTER the pass-funding split above started making the passes themselves
   take real time to bank — duplicating a wait already spent funding it, since gathering N passes at
   a pool's rate already takes exactly `N × (size / rate)` seconds, the identical formula the removed
   timer used. Removed — see `docs/DESIGN_HISTORY.md`'s "Provision Disk's post-funding build timer
   duplicated the wait already spent funding it" entry. `intro.diskBuild`/`tickProvisionDisk` and the
   IO lockout below remain, purely to finish out a countdown a save from before that change may still
   be carrying — `provisionDisk` itself never creates one any more. While a legacy `diskBuild` IS
   still set, **every IO operation against that size's own array stays disallowed** — "the array
   rebuild": `tickDiskAutoFill` skips it (other sizes still fill normally), `isDiskPullEligible` is
   false for it (so `tickDiskPull` skips it too) — until `tickProvisionDisk` (called from `tickGame`
   right after `tickIntroProduction` and before `tickDiskAutoFill`, unconditionally, a no-op when no
   legacy build is in flight) counts its `remainingSeconds` down to 0 and increments
   `disksBuiltTotal[size]` itself. Ranked third in the
   forced priority order (below Disk Fill and Bandwidth, above Compute/Memory — see "Forced priority
   order" below): `isProvisionDiskTurnAvailable(state)` is `provisionDisk`'s own actual gate, a no-op
   whenever a pull-eligible Disk Fill or an affordable Bandwidth claim is currently available even if
   this size's own build cost is affordable. Unlike the `isStorageUnlocked` reveal gate above,
   `provisionDisk` itself has never required that threshold — only the nav button's own reveal does
   — so `isProvisionDiskAvailable` (the base predicate, ignoring priority) checks only a live pool
   (`getStoragePoolBandwidth > 0`) whose buffer capacity can hold one pass — not buffer contents. Funding is drawn
   from the buffer's SPENDABLE remainder, not its raw balance: `getPoolCacheReservationBits(state, poolIndex)`
   (however many bits the pool's own read cache still needs to reach full) is subtracted first, so
   the read cache always keeps first claim over Provision Disk funding and can keep actively filling
   even while a build is queued — `tickQueuedDiskBuild` applies this reservation before drawing from the buffer; see `docs/DESIGN_HISTORY.md`.

   **Migration — orphaned tenth-disk passes.** A save written before `DISK_ARRAY_LADDER_CAP` dropped
   from 10 to 9 (see `docs/DESIGN_HISTORY.md`) can carry `disksBuiltTotal[size] === 9` with
   `diskProvisionPasses[size] > 0` — partial funding toward what used to be that size's 10th disk.
   Under the new cap that array already reads as complete at 9, so `getDiskSize` will never return
   `size` again and those passes would otherwise sit forever as dead state — bits the player already
   spent, with nothing to show for them. `normalizePoolMemoryCapacity` (run on every load) detects
   any `diskProvisionPasses[size]` entry where `disksBuiltTotal[size] >= DISK_ARRAY_LADDER_CAP`,
   refunds its bit-value (`passes × size`) into that size's owning pool's own buffer — capped at
   `getPoolBufferClampCeilingBits`, same as any other over-buffer-capacity source, never
   manufactured past it — and clears the stale entry. This can only ever fire once per affected
   save: live play never reaches that combination (`provisionDisk` clears a size's passes the
   instant its final pass lands), so it's purely a one-time migration for pre-existing saves.

   **Pool buffers.** Every bit-costing Storage action for a pool — Provision Disk's own build cost
   above, and the read-cache fill-from-Memory pass below — spends from that pool's own small local
   buffer (`intro.poolBuffers[poolIndex]`), never the shared Data Stream Buffer (`intro.bits`)
   directly. `tickPoolBufferFill(elapsedSeconds)` tops each unlocked pool's buffer up from
   `intro.bits`, ascending (pool 1 first): each pool reserves fill-rate up to its own Bandwidth cap
   (`getStoragePoolBandwidth`) off the top of the Data Stream's raw production rate
   (`getIntroProductionRate`), and whatever remains — the "leftover speed" — is what's available to
   the next pool; a pool's own reservation counts against the shared rate whether or not it
   currently has room to use all of it, so an earlier pool's cap always determines how much
   throughput a later one can ever see. The actual transfer is a real bit move out of `intro.bits`,
   bounded by `elapsedSeconds`, the pool's own remaining buffer room, and whatever `intro.bits`
   holds — never instant. No-op below `isStorageUnlocked` (Storage isn't revealed yet — pool 1 is
   otherwise always structurally "unlocked," so without this gate bits would silently start
   siphoning into an invisible buffer from the very start of a cycle). Called from `tickGame` AFTER
   `tickIntroAutoInvest` (tier01's own bootstrap conversion) and Queued Capacity, so pool funding
   never competes (except a player-armed disk build in the KB-pool phase, which takes up to half the stream)
   with unlocking the main game or a Capacity doubling already in flight — a buffer
   topped up this tick isn't visible to that same tick's own cache fill (which runs earlier in the
   pipeline) until the next tick, imperceptible at `TICK_RATE_MS`.
   `getPoolBufferCapacity(state, poolIndex)` — the buffer's own ceiling — equals
   `getStoragePoolCapacity(state, poolIndex)` exactly, not some smaller fraction: since Capacity now
   advances in the same decade-power-of-10 steps the disk-build costs themselves sit on (see "Pool
   Memory Capacity" above), each Capacity step is EXACTLY the cost of the disk one step behind it
   (e.g. Capacity reaching "10 KB" funds a 1 KB disk's own 80,000-bit cost exactly), so any
   meaningfully smaller buffer ceiling would leave that disk permanently unaffordable, even fully
   topped up. See `docs/DESIGN_HISTORY.md` for the full derivation (the original, broken
   `/MEMORY_BINARY_UNIT_STEP` fraction this replaced, and the later decade-power ladder that made
   this relationship exact rather than approximate).
   `ByteFoundryPage`'s pool summary shows this buffer as a small `PoolBufferMeter` bar (label
   "Memory") alongside the Bandwidth/Capacity stats, always visible (not just when expanded).

   **The read cache.** Only the pool's own smallest disk size — the one whose `getDataLakeSubSize`
   sub-slot is `DATA_LAKE_SUB_SIZES[0]` (×1), the rung that actually touches Memory directly — ever
   keeps a `diskCache[size]` (0..size bits) at all (see `isDiskReadCacheEligible`); every larger size
   in the same pool fills exclusively via the write cache below, which never reads or writes
   `diskCache`/`diskReadCacheFlush`. Running both mechanisms on every size used to be pure
   redundancy — two fill paths pouring into the same container — so `tickDiskAutoFill` now scopes
   its own three passes (below) to eligible sizes only, and self-heals a save still carrying a stale
   `diskCache`/`diskReadCacheFlush` entry for a now-ineligible size by refunding it straight back
   into that size's own POOL BUFFER (not the shared `intro.bits`, which is what originally funded
   the cache in the first place) the next time it runs. Where it applies, the cache is a permanent always-full
   reserve — split into `DISK_CACHE_BLOCK_COUNT` (8) equal blocks, each holding
   `size / DISK_CACHE_BLOCK_COUNT` bits (e.g. a 1 MB array → 8 × 1 Mb), totaling one disk's own
   capacity. A size becomes cache-eligible the instant its own pool unlocks — pre-filling from that
   pool's buffer even before any disk of that size has ever been built, so it's already full (or
   filling) by the time the player's first disk of that size exists (see
   `docs/DESIGN_HISTORY.md`'s "Read cache pre-fills on pool unlock, reinstated" entry) — not gated
   on `disksBuiltTotal[size] > 0` the way flushing a full cache INTO a disk still is (below). Steady
   state is full; gaps appear only right after a level-1 cache pull (see `tickDiskLevelOneCachePull`
   below), a completed read-cache→disk flush, or while no disk of that size exists yet for a
   pre-filled cache to eventually flush into. When all 8 blocks are full, a disk exists to receive
   them, and no tier claim blocks ladder use at that size (`isDiskRedeemable` is false), `tickDiskAutoFill`
   starts a timed flush into one empty disk — a DISK filling FROM a cache — duration
   `getDiskReadCacheFlushSeconds` = one block ÷ (`getIntroProductionRate` ×
   `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER`, 2) (fixed for that flush in
   `intro.diskReadCacheFlush[size]`). Flush **pauses** while a tier claim matches; cancels if the
   array goes mid-build or no empty container remains. On completion the full cache empties into
   the disk. Its OTHER player-facing funding use — automatic now, not player-facing at all in the
   sense of a click — is the pool's smallest size's own tier level 1: see
   `tickDiskLevelOneCachePull` below, which is the only path any level past 1 ever had into this
   cache retired (a cache never funds a level with existing progress, nor any level past 1).
   `tickDiskAutoFill(elapsedSeconds)(state)` runs three ascending passes every tick over
   read-cache-eligible sizes only (unconditional, no toggle, skipping mid-build sizes): (1) refill
   the eligible size's read cache toward full as a **timed transfer** from its pool buffer, at most
   `elapsedSeconds × getStoragePoolBandwidth × CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER` (5) `× getPoolTapMultiplier`
   bits per call, limited by what the buffer holds (continuous — `diskCache` may hold a partial block; a
   0-elapsed call refills nothing) — skips it while mid-flush; the pool buffer's own fill is not throttled
   by it; (2) start a flush when
   `diskCache[size] >= size`, an empty container exists, no write-cache merge is active, and
   `isDiskRedeemable` is false; (3) count down an in-flight flush (pause on tier match) and complete
   into one disk. Leftover Memory stays as its ordinary balance.

   **The write cache (pool-funded by default; expedited from smaller disks on click).** Every size above
   its pool's smallest fills through `intro.diskWriteCache[size]` (empty at rest). `tickDiskWriteCache(elapsedSeconds)`
   starts a merge whenever that array has a built-but-empty disk (`canStartDiskWriteCacheMerge` — no
   source-array condition; the pool's smallest size has no write cache, so a merge never crosses a pool) and
   COLLECTS from the pool buffer: each tick it draws `min(buffer − getPoolCacheReservationBits, remaining)` into
   `merge.collectedBits`, smallest target size first — so the pool's fill order is read cache, then write caches
   ascending. Lower disks are NOT consumed by default. **Expedite** (`expediteDiskFill(size)`, gated by
   `isDiskFillExpediteAvailable` — an empty disk of a write-cache size, not already expedited/flushing; the
   player clicks that empty disk in `DiskArrayRow`) sets `merge.expedite`, which strengthens the fill three ways:
   (1) **queue jump** — expedited merges draw the pool buffer before every non-expedited write cache (the read
   cache keeps its reservation); (2) **parallel smaller disks** — the merge also consumes full smaller disks of
   the same pool, every one it still needs at once, largest first while each fits
   (`pickDiskWriteCacheTransferSizes`), each a timed transfer in `merge.transfers` (`[{ size, remainingSeconds,
   totalSeconds }]`; a legacy single `transferSize` converts via `getDiskWriteCacheTransfers`) of that disk's size
   ÷ (pool Bandwidth × `CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER`, 5) that decrements the disk on completion; the
   buffer draws first, capped at target − collected − the in-flight transfers' sizes so the sources never
   overshoot; transfers start only for what the buffer could not cover and are all dropped (disks kept) once the
   buffer covers the whole remaining need, so expediting is never slower than the default fill; (3) **faster
   flush** — its flush runs at `CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER` (5) instead of 2. Each transfer
   **pauses** only while its size has an active tier claim (`isDiskRedeemable`; `isDiskWriteCacheCollectPaused`
   is true while every transfer is paused); stranded status never blocks anything. `segmentsCollected` =
   ⌊collectedBits ÷ sourceSize⌋ (`sourceSize` = the size one step below, the 1/`DISK_LADDER_SIZE_MULTIPLIER`
   segment unit); a legacy merge without `collectedBits` converts `segmentsCollected × sourceSize`. At
   `DISK_LADDER_SIZE_MULTIPLIER` (10) segments the flush runs — target size ÷ (pool Bandwidth ×
   `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER`, 2; 5 when expedited) (`getDiskWriteCacheFlushSeconds`) — then credits one full
   disk and clears the merge (and its expedite flag). Collect and flush only advance while the target has an
   empty disk, so banked bits are never lost. Tap bonus speeds both countdowns. A legacy cross-pool merge
   already flushing completes; one still collecting is cancelled, its collected disks returned up to the source
   array's built count and any excess credited, clamped, to that pool's buffer.
   `tickGame`'s storage pipeline runs
   `tickDiskAutoFill` → `tickDiskWriteCache` → `tickDiskAutoFill` so the read cache claims the pool buffer
   before write caches, and a smaller disk an expedited transfer just emptied can start refilling the same tick. The second `tickDiskAutoFill` uses
   `elapsedSeconds = 0` so in-flight read-cache flush countdowns are not applied twice per
   `tickGame` tick (first pass advances them; second only refills / starts new flushes).

   **Redemption is a fixed, permanent one-to-one mapping — one tier+level per disk size.** Each
   disk-ladder step corresponds, forever, to exactly one (tier, level) pair: the tier is whichever
   main-game tier shares that step's Data Lake grouping (`getDataLakeTierIndex` — steps 1–3
   (1 KB/10 KB/100 KB) → tier01/Kilobytes, steps 4–6 (1 MB/10 MB/100 MB) → tier02/Megabytes, and so
   on — the same KB/MB/GB/… naming both `TIER_DEFINITIONS` and `DATA_LAKE_TIER_LABELS` already
   share), and the level is that step's own POSITION (1st/2nd/3rd) within that tier's 3-step group
   (`getDataLakeSubSize`'s position — the internal `getDiskRequiredTierLevel` helper). The internal
   `getMatchingTierForDiskSize` helper looks up that fixed tier for `capacityBits` and returns it
   only while `purchaseLevels[tier.id]` CURRENTLY equals exactly that required level — not yet
   there, or already past it, and it returns `undefined` either way.
   `isDiskRedeemable(state, capacityBits)` is true whenever it returns a tier;
   `getDiskRedeemTierName(state, capacityBits)` exposes that tier's display `name` (or `null`) for
   the UI, e.g. "Redeems 1 10 KB disk for 1 free Megabyte." This replaced an earlier design where a
   disk redeemed into "whichever tier's CURRENT per-unit cost happened to exactly match its size
   right now" (an earlier, tier01-only version even used `<=`, letting an old, smaller disk redeem
   long after that tier's real price had grown past it) — reading `TIER_DEFINITIONS` live by price
   coincidence needed its own tie-break rule for when more than one tier's cost happened to match,
   and could permanently strand a disk if a matching tier's own autobuyer completed more than one
   level in a single tick (a banked attempt budget catching up after a broke/paused stretch),
   jumping its price straight past a disk's exact size without it ever exactly matching mid-tick.
   The fixed mapping has no coincidence to jump past: a disk whose tier has already moved beyond its
   required level simply stays full and unredeemable for the rest of the cycle — nothing destroys
   it; it just sits idle until the next real Prestige resets purchase levels and reopens its
   redemption window (an earlier version liquidated such stranded disks straight into Bits instead;
   removed per the maintainer's explicit instruction — see `docs/DESIGN_HISTORY.md`) rather than
   waiting for a price to cycle back through an exact value. See `docs/DESIGN_HISTORY.md`.

   **Pulling is now fully automatic — Byte Foundry has no proactive knowledge of Byte Factory state
   at all, it simply supplies when asked and otherwise minds its own business** (issue #571; this
   replaced an earlier design where a manual Redeem button, and a separate per-tier-autobuyer-gated
   auto-redeem, pushed a disk's contents into the Factory — see `docs/DESIGN_HISTORY.md`). A disk
   only ever funds a level from a **clean, zero-progress start**: `isDiskPullEligible(state,
   capacityBits)` is true only when a disk of that size is currently FULL, that size's array isn't
   mid-build, its fixed corresponding tier is currently at exactly the required level
   (`isDiskRedeemable`), **and** that level's own `purchaseLevelProgress` is exactly `0` — a level
   already partway funded (by money, an autobuyer, or an earlier cache pull) is never later topped
   off by a disk; the disk simply waits for that tier's next fresh level. The private
   `pullDiskForCurrentLevel(capacityBits)` reducer (invoked only from `tickDiskPull` below, never
   from a UI click) empties one matching full disk (`disks[capacityBits] -= 1` — NOT
   `disksBuiltTotal`, which is untouched, so the emptied disk re-enters the fillable pool for
   `tickDiskAutoFill` to fill again later) and grants the level's WHOLE purchase block
   (`getPurchaseBlockSize(state)` — always the full block, since `isDiskPullEligible` already
   guarantees zero progress) via the same `grantTierUnits` helper described below — bypassing
   `isProductionFrozen`/`isTierUnlocked`/cost entirely, and deliberately bypasses
   `convertIntroBitsToKilobytes`/`tickIntroAutoInvest` (step 7) entirely too: a disk's contents came
   from Memory via `tickDiskAutoFill` already, not a further bit-to-Kilobyte conversion at pull
   time. `tickDiskPull(state)` — called from every branch of `tickGame`, frozen or not (bypasses the
   production freeze, same as the intro-bits bootstrap conversion does), right after
   `tickDiskAutoFill` each tick (so a disk filled THIS tick can also pull the same tick) and after
   every other per-tick automation including a possible automatic Scale Up, so it always sees every
   tier's truly final level for the tick — pulls the smallest pull-eligible size each tick (a pull
   can itself advance a tier's level, which can in turn change which OTHER sizes now match, so a
   further eligible disk just gets picked up on a later tick, imperceptibly fast at the tick loop's
   ~10Hz cadence). Immediately after a successful pull, `tickDiskAutoFill` runs again so the emptied
   container can refill from read cache (and Memory can top up any read-cache gap) the same tick
   (scoped to a real pull change — a no-op pull pass does not pull leftover Memory into caches ahead
   of Bandwidth/Invest under Forced Priority).

   **The level-1 cache fallback.** `tickDiskLevelOneCachePull(state)` generalizes tier01's own
   pre-Storage-unlock bootstrap (`convertIntroBitsToKilobytes` — untouched, drawing from `intro.bits`
   before any pool/cache exists at all) to every tier's own level 1, once its matching pool exists:
   for every tier currently sitting at level 1 with no fresh disk pull-eligible this tick (covering
   both "no disk built yet" and "a disk exists but this level already has progress"), it spends
   whole units straight out of that tier's own pool's smallest-size `diskCache` — the same cache a
   read-cache flush draws a disk from — at the tier's current per-unit cost, capped at as many whole
   units as the cache affords AND the level's own remaining requirement (`grantTierUnits`, same
   bypass rationale as the disk pull above). Never applies past level 1 — a tier's 2nd/3rd
   disk-funded levels only ever pull from a whole disk, never cache; the cache is a fallback for the
   tier's own entry point only, not an ongoing substitute for a disk (see `docs/DESIGN_HISTORY.md`).
   Runs right after `tickDiskPull` in `tickStorage`, every tick, frozen or not, same as the disk
   pull.

   Both `tickDiskPull` and `tickDiskLevelOneCachePull` are **fully automatic and unconditional** —
   there is no manual Redeem button, no cache-release-to-Bits control, no per-tier autobuyer gate,
   and no per-cycle throttle at all (the retired `redeemDisk`/`releaseDiskCacheBlock` UI actions and
   the retired `tickDiskAutoRedeem`/`isDiskAutoRedeemEligible`/`isDiskManualRedeemAvailable`/
   `isDiskCacheBlockReleasable`/`isDiskCacheBlockAutoReleaseEligible`/
   `isDiskCacheBlockManualReleaseAvailable`/`diskAutoRedeemedSizes` predicates and field are all gone
   with no replacement — see `docs/DESIGN_HISTORY.md`). Disks are **never lost**: nothing here ever
   expires, decays, or gets spent implicitly — only a pull ever empties one, and it's immediately
   eligible to be auto-filled again. `getDiskSizesToShow` drives Foundry's continuous, purely
   status-display `DiskArrayRow` list (every size ever reached plus the current offer — see
   `docs/COMPONENTS_REFERENCE.md`). `getRelevantDiskSizesForFoundry` remains available for the
   narrower matching-size subset (plus always the highest shown size — issue #389). Disk circles
   always render all `DISK_ARRAY_LADDER_CAP` slots in one row.

   `disks`/`disksBuiltTotal`/`diskCache`/`diskBuild`/`diskWriteCache`/`diskReadCacheFlush` are all
   **PERMANENT**, carried through `purgeGame` unchanged exactly like the Byte generator itself —
   a disk already FULL when Prestige fires stays full, its contents intact even though Memory
   itself resets to 0, letting banked-up Disks give a fresh cycle a head start; an in-flight
   write-cache merge or read-cache flush survives too, including an expedited one whose smaller-disk
   transfer is paused because that disk's size has an active tier claim (a real Prestige resetting purchase levels is, in fact,
   exactly what clears that claim again — see "Stranded disks are never destroyed" above and
   `docs/DESIGN_HISTORY.md` for the Devin Review finding that caught these two fields still
   resetting unconditionally). There
   is no `diskAutoRedeemedSizes` any more (the old auto-redeem throttle was removed along with the
   manual/autobuyer-gated funding model it belonged to — see `docs/DESIGN_HISTORY.md`), so no
   exception to carve out here.

#### Compute Cores / Nodes (Power)

9. **Compute Cores/Nodes** (`intro.computeCores`/`intro.computeCoresEverEarned`/`intro.computeNodes`,
   all PERMANENT, carried over every real Prestige exactly like the Byte generator/Disks above) —
   earlier versions of this mechanic gated conversion on every Disk array size being built and full
   at a fixed 10 MB cost, then on a dynamic, capacity-tied Memory flush ("Claim Core" — manual by
   default, or automated by sacrificing 10 Nodes), then on Data Lake deposits fed by depositing
   completed physical Storage Disks plus a live timed transfer off the raw Disk inventory
   (`startBoosterTransfer`/`tickDataLakeTransfers`) — all superseded (see
   `docs/DESIGN_HISTORY.md`) by the current mechanic: each Data Lake is now fed directly and
   continuously by its own matching Storage pool's OVERFLOW (production beyond that pool's Memory
   buffer once the buffer is completely full), entirely decoupled from Storage Disks, and
   `buyBooster(tierIndex)` spends a lake's own banked units instantly — no transfer, no
   waiting.

#### Data Lakes

#### Hierarchical lake disks

   **Hierarchical lake disks (#1087) — current mechanic; where the paragraphs below describe slot-by-slot
   lake-disk filling (`fillDataLakeDisks`, `getDataLakeCurrentFillSubSize`, `DATA_LAKE_OVERFLOW_SEGMENT_LIMIT`,
   a "virtual last unit"), this block wins.** A lake is one PERMANENT **1-unit buffer** (`dataLakes[n].fillBits`,
   0..`getDataLakeUnitBits` — the pool's smallest disk size, e.g. 1 KB) plus whole ×1/×10/×100 disks and ×1,000/×10,000/×100,000 Tape Drives. Pool input (`applyDataLakeOverflow`, via `tickDataLakePoolDrain` and the overflow
   branch of `tickPoolBufferFill`, start rule: only the START of filling toward the next Booster needs a full pool buffer — `dataLakes[n].acquiring`
   is then set and cleared by `buyBooster`; while set, filling never waits for pool fullness, only for pool balance,
   so a Booster's acquisition time is predictable; an in-progress buffer fill is never interrupted) feeds only the buffer, at most one unit per call. Moving data onward is
   always a TIMED transfer (`dataLakes[n].lakeTransfer = { target, movedBits }`, `tickDataLakeTransfers`,
   run each tick right after the Booster buy step): with a full buffer and nothing in flight,
   `getDataLakeNextTransferTarget` picks the LARGEST size whose slot is free and whose lower ladder is exactly
   full (`depositedUnits ≡ size−1 (mod size)`), else ×1: buffer → ×1 disk; 9×1 + buffer → ×10; 9×10 + 9×1 +
   buffer → ×100; the same nine-of-each-smaller-size rule continues into each Tape Drive. Without a larger
   free slot the data remains banked in smaller media. Starting consumes the sources at once (buffer
   → 0, lower media removed from `depositedUnits`) into the transfer, which carries exactly `target`
   units until it lands. Data
   is conserved at every instant (`getDataLakeBalanceUnits` = disks + buffer fraction + in-flight `target`).
   Rates are the established Storage ones, ×pool Bandwidth ×`getPoolTapMultiplier`: buffer → ×1 at
   `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER` (2), consolidations at `CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER`
   (5); pool → buffer stays at `getDataLakeSpeedMultiplier` (10% + 10%/Flush + 5% each at Reclamation III/IV).
   All sizes below ×100,000 use the corresponding decimal digit; the largest holds ⌊units/100,000⌋.
   Slot rows open at Flush 1, 10 and 100 (max lake level required), with lower slots retained for consolidation.
   The lake's actual capacity remains 1,000 + 1,000 per Flush at max level. It caps the bank even when
   the physical slots could hold more; the last unit at full capacity stays in the buffer. Saves preserve
   banked units, buffer and in-flight transfers. Existing banks of ten or more ×1,000 drives are represented by
   equivalent larger denominations on load, without losing units. **Booster spending** (`buyBooster`) pays with WHOLE
   disks before Tape Drives unlock, or whole Tape Drives plus any exact amount from the combined staging meter
   after unlock. A full buffer counts as one more ×1 unit; in-flight data is never spendable. If the
   exact cost is not available the lake simply keeps
   filling until one exists (a lone ×10 disk cannot pay 3; three ×1 disks can, and the ×10 is untouched). Ones are
   spent before the buffer. Purchases are made one at a time; the buffer's partial fill and any in-flight
   transfer are untouched. The buy step runs BEFORE transfers each tick so a full buffer can pay a
   Booster before being committed to a move. Manual conversion (`fillDataLakeManually`) feeds only the buffer,
   up to the bits still needed (in-flight data counts as banked), and is unavailable for a cost above
   `getDataLakeReachableUnits`. Capacity upgrade and Flush empty the lake, buffer and transfer; Flush also
   needs a full buffer and no transfer in flight. Collapsed lake readout:
   `getDataLakeBoosterProgressPercent` = `min(100, balance ÷ next cost × 100)` (floored; 100 only once exactly payable;
   0/invalid cost → 100; `isDataLakeBoosterCostReachable` false → stays under 100). Saves: `normalizePoolMemoryCapacity`
   re-seats old lakes idempotently (units above the disk slots → full buffer; legacy partial-slot `fillBits` →
   whole units into disks, sub-unit remainder → buffer); a missing `lakeTransfer` reads as null.
   **Pool disks:** every disk fill draws straight from its pool buffer (expedited: plus smaller disks in parallel) and lands
   the instant it is funded (`tickDiskWriteCache`; no write-cache flush stage, `flushTotalSeconds` 0).

   **Pool feed.** `tickPoolBufferFill`'s overflow branch and `tickDataLakePoolDrain` hand pool bits to
   `applyDataLakeOverflow`, which fills the lake's 1-unit buffer (`fillDataLakeBuffer`; at most one unit per call,
   unconsumed bits return to the caller's balance) at the pool Bandwidth × `getDataLakeSpeedMultiplier` (10% +
   10% per Flush); `getDataLakeOverflowRatePercent` reports that percentage. The disk breakdown is
   `decomposeDataLakeUnits`/`getDataLakeDiskCounts` (see the block above) — the earlier slot-by-slot fill,
   mixed-radix residue rules and "virtual last unit" were removed (`docs/DESIGN_HISTORY.md`).

   **Manual vs. automatic fill.** A lake fills MANUALLY, capped at just enough for its own next
   Booster, until its matching Storage pool is entirely COMPLETE (`isStoragePoolFullyBuilt(state,
   poolIndex)` — every one of that pool's three ladder sizes fully built at `DISK_ARRAY_LADDER_CAP`);
   only once complete does it switch to filling AUTOMATICALLY from that pool's buffer overflow.
   **Exception — the direct pool drain:** independent of completion, `tickDataLakePoolDrain` also
   fills the lake automatically from its pool's buffer whenever `isDataLakePoolDrainAvailable`
   (every BUILT disk full, no build in progress in that pool, lake has an open slot).
   **Start rule (all fill paths, `isDataLakeDiskFillStartAllowed`):** the FIRST start of a Booster acquisition needs
   the pool buffer completely full; that sets `acquiring` (cleared by `buyBooster`/Flush/upgrade), after which starts
   no longer wait for fullness but still need every built disk full, no provisioning in the pool, and more than the
   read cache's reservation in the buffer. A buffer fill under way (`0 < fillBits < unit`) is never interrupted; the
   drain and a manual step each move at most one buffer unit.
   `isDataLakeManualFillAvailable(state, tierIndex)` requires `isDataLakePoolReady` AND
   `!isStoragePoolFullyBuilt`, at least one more unit needed for the next Booster
   (`getBoosterPurchaseCost - getDataLakeDepositedUnits > 0`), that the next Booster's cost is
   actually REACHABLE at the lake's current capacity level (see `getDataLakeManualFillBitsNeeded`
   below — a lake fully maxed at its own capacity level has nothing left for manual fill to do until
   the matching Storage array unlocks the next level via Scale Out, so the button hides rather than
   offering a dead click; the SAME hide applies when every remaining slot at this level, even fully
   completed, still wouldn't reach the Booster's cost — filling toward an unreachable target would
   only be erased the moment Scale Out fires, since `doubleDataLakeCapacity` resets both
   `depositedUnits` and `fillBits` to 0 rather than carrying banked units into the new level), and
   a non-empty pool buffer that satisfies the start rule above (`isDataLakeDiskFillStartAllowed`:
   completely full to start a lake disk, anything at all once one is under way — this replaced an
   earlier "at least one unit banked" threshold). `fillDataLakeManually`
   spends directly from that pool's buffer — the SAME source `tickPoolBufferFill`'s overflow branch
   would otherwise use — via
   `getDataLakeManualFillBitsNeeded(state, tierIndex, neededUnits)`: a private helper that walks
   forward slot-by-slot (mirroring `fillDataLakeDisks`' own loop) to find the EXACT number of
   additional bits needed, accounting for whatever partial `fillBits` progress is already banked
   toward the currently-open slot — deliberately NOT a naive `neededUnits *
   getDataLakeUnitBits(tierIndex)` estimate, since a slot only ever deposits its own WHOLE sub-size
   at once (1, 10, or 100): reaching even 1 more needed unit still requires paying that ENTIRE open
   slot's own full cost whenever its sub-size exceeds `neededUnits` (e.g. an open ×100 slot with
   only 1 more unit needed), and the naive per-unit estimate both overspent when partial progress
   already covered most of a smaller slot and could underpay (funding nothing at all) against a
   larger one — see `docs/DESIGN_HISTORY.md`. The actual spend is `min(bitsNeeded, bufferBits, what completes the current lake disk)`,
   passed through the same `fillDataLakeDisks` deposit helper the automatic path uses, so the
   disk-square breakdown stays exact either way and an underfunded spend still banks real, permanent
   `fillBits` progress rather than losing anything. `tickPoolBufferFill`'s automatic overflow branch now requires
   `isStoragePoolFullyBuilt(state, poolIndex)` in addition to `isDataLakePoolReady` (previously just
   the latter) — so a pool that has built its ×1 disk but not yet its ×10/×100 sizes only ever fills
   its lake through `fillDataLakeManually`, never automatically. `fillDataLakeManually` is no longer
   a standalone UI action of its own (no more dedicated Fill button) — `tickDataLakeAutoConvert`
   (see "Buying Boosters" below) is its only caller now, driving it one step per tick while a lake's
   own `autoConvertActive` flag is set. Like Buy, `isDataLakeManualFillAvailable`/
   `fillDataLakeManually` sit entirely OUTSIDE the forced priority order — arbitrated purely on their
   own eligibility. `isDataLakeBoosterUnlocked`
   follows the SAME condition: Boosters become buyable the instant a disk exists for that pool, not
   once the lake ITSELF has ever completed a disk (an earlier design — the very first disk the lake
   completed, always its own ×1 slot since fill order is smallest-first, permanently latched a
   stored `boostersUnlocked` flag; that stored flag is still read as a fallback OR — for old-save
   compatibility, since `disksBuiltTotal` is itself permanent and monotonic, no separate latch/state
   field was needed for the new condition — but no longer what SETS it going forward). Unlike
   `depositedUnits`, which can drop back down once a Booster is bought, neither condition ever
   re-clears. `DataLakePanel`'s Buy button (see "Buying Boosters" below) only ever shows for an
   unlocked lake; before that, the same slot shows the plain next-cost figure as inert status text.
   Its own `LakePoolTile` (above) stays visible even before unlock, though — the section showing
   nothing at all before the first real Storage disk read as "no idea what it did in between" once
   the tile then appeared already mid-fill; see `docs/DESIGN_HISTORY.md`.

   **Capacity ladder** (`getDataLakeCapacity(state, tierIndex)`, `getDataLakeCapacityLevel`,
   `doubleDataLakeCapacity(tierIndex)` — the function/predicate names still say "doubling" even
   though the ladder itself no longer is one, see below) is the one intentional, explicit cap on a
   lake's `depositedUnits`: `getDataLakeCapacity` looks up
   `DATA_LAKE_CAPACITY_BY_LEVEL[getDataLakeCapacityLevel(state, tierIndex)]` — a plain
   DECADE-POWER-OF-10 ladder, `[1, 10, 100, 1000]`, the SAME coarse shape pool Capacity itself uses
   (`getDecadePowerEquivalentBits` — see "Pool Memory Capacity" above) — starting at level 0 (1
   unit — "1 KB" for the KB lake, in that lake's own Byte-scale denomination) and permanently
   hard-capped at `DATA_LAKE_CAPACITY_MAX_LEVEL` (level 3 — 1,000 units, "1000 KB" for the KB lake)
   via `isDataLakeCapacityMaxed`. Unlike pool Capacity's raw continuously-doubled bit value, a
   lake's level is an explicit small integer (0–3) already tracked in state, so this lookup needs
   no float-precision handling — but IS vulnerable to an out-of-bounds `undefined` read if a saved
   `capacityLevel` predates this narrower array (see the migration note below).

   **Advancing is available once the CORRESPONDING Storage array for the current level is fully
   built** (`isDataLakeCapacityDoublingAvailable` — level 0's own array is the pool's smallest ×1
   disk size, level 1's is ×10, level 2's is ×100; `disksBuiltTotal[that size] >=
   DISK_ARRAY_LADDER_CAP` for the required array) — tying capacity growth to real Storage progress
   instead of the lake's own internal cost escalation. Two earlier conditions are superseded: "the
   next Booster's own cost would exceed what the lake could EVER hold at its current capacity" (let
   a lake demand an upgrade purely from its own cost curve, independent of whether the player had
   built anything in Storage yet), and before that "the lake is full," from before the overflow-fill
   mechanic replaced deposits — see `docs/DESIGN_HISTORY.md` for both. Executing still **drains
   whatever the lake CURRENTLY holds** (`depositedUnits`/`fillBits` both reset to 0, not necessarily
   from a full balance) — the same "requires a full Buffer, drains it" shape Memory's own Capacity
   ×2 ladder uses, just paid in the lake's own banked units instead of Buffer bits.
   `getDataLakeCapacityDoublingCost` (display-only — the REAL amount that will actually drain right
   now, `depositedUnits × getDataLakeUnitBits(tierIndex)`, not the level's own full capacity, since
   the lake need not be full when this fires) feeds the button's own tooltip; no code path spends it
   out of `intro.bits`. **No longer part of the forced priority chain at all**
   (`isDataLakeCapacityDoublingTurnAvailable` is now exactly `isDataLakeCapacityDoublingAvailable`,
   nothing else) — Upgrade is always immediately clickable the instant its own array completes,
   regardless of what else is currently available (Disk Fill, Speed, Provision Disk, Compute), the
   same "always available the instant affordable" posture Buying Boosters already had; removed per
   the maintainer's explicit request — see `docs/DESIGN_HISTORY.md`. **No longer mutually exclusive
   with Booster-buying by construction** — that guarantee held only under the old cost-based
   condition; a lake CAN simultaneously afford its next Booster and have its next array already
   complete — `DataLakePanel` still repurposes ONE button slot between the two, always preferring
   Upgrade whenever its own array is complete (there is no more "available but not its turn"
   window to arbitrate against Buy — the earlier adversarial-review finding this section used to
   describe, about a disabled Upgrade hiding an immediately-clickable Buy, no longer has a scenario
   to occur in; see `docs/DESIGN_HISTORY.md`).

   **Migration.** A save written under an older, longer capacity ladder can carry a `capacityLevel`
   above the current array's own bounds — left unclamped, `getDataLakeCapacity` would index past
   the array and return `undefined`, breaking every downstream comparison against it. A save
   written under the earlier deposits-shaped schema (`deposits`/`transfers` fields instead of
   `depositedUnits`/`fillBits`/`boostersUnlocked`/`autoConvertActive`) simply reads those new fields as
   absent — every getter falls back (`?? 0`/`?? false`), so an old save loads as a fresh, empty,
   locked lake at whatever `capacityLevel` it already had (clamped as below), with no dedicated
   migration step needed since every new field is a scalar with a safe zero-value default.
   `normalizePoolMemoryCapacity` (run on every load, see "Pool Memory Capacity" above) clamps any
   `dataLakes[tier].capacityLevel` found above `DATA_LAKE_CAPACITY_MAX_LEVEL` back down to it, and
   also clamps `depositedUnits` down to whatever capacity that (possibly just-clamped) level allows
   (resetting `fillBits` to 0 alongside), the same "clamp a value a since-changed formula can no
   longer support" pattern `poolBuffers` entries already get.

   **Buying Cells** (`buyBooster(tierIndex)`) — funded ONLY from that lake's own banked units, no
   other resource involved, so — unlike Disk Fill/Speed/Provision Disk/Compute Boost — this isn't
   part of the forced priority order at all; it's always available the instant it's affordable
   (`isBoosterPurchaseAvailable` — `isDataLakeBoosterUnlocked` AND room under the matching
   compute-ladder entity's own effective cap (`getComputeEntityFieldRoom` — `COMPUTE_ENTITY_CAP`, or
   the extended `COMPUTE_ENTITY_AUTO_MERGE_CAP` once that tier's own outbound merge boundary has
   auto-merge unlocked — see "Compute" below) AND `depositedUnits >= getBoosterPurchaseCost`). The
   nth Booster ever bought at a tier costs n units
   (`getBoosterPurchaseCost` — simply `purchased + 1`, with no transfer queue to
   count alongside it). The cost may exceed current lake capacity; that unreachable cost is the
   pool-local reset wall. Buying spends the cost off `depositedUnits`, resets `fillBits` to 0 (the
   disk that was mid-fill before the spend may no longer be the lake's own open slot afterward, so
   any in-progress fill is discarded rather than carried forward inconsistently), increments
   `purchased`, and grants 1 of the matching compute-ladder entity instantly — no transfer, no
   waiting. A `quantity` request is capped to whatever room is actually left under the entity's own
   effective cap, and a lake whose entity is already full is a same-reference no-op regardless of how
   much is banked — purchasing PAUSES at the cap instead of minting past it (see
   `docs/DESIGN_HISTORY.md` for the earlier, reverted "Data-Lake-limited, not inventory-capped"
   behavior this replaces); it resumes automatically once the entity is spent back down (a merge, a
   Compute Boost activation/stack — forfeit doesn't touch the field, and reclaim moves the other way,
   refunding a token back onto it). `isBoosterEntityAtCap` is the UI-facing mirror of this gate,
   letting `DataLakePanel`'s cost control say "entity full" instead of "not enough banked" when
   that's the actual reason.

#### One-shot auto-convert

   **One-shot auto-convert** (`intro.dataLakes[tier].autoConvertActive`,
   `startDataLakeAutoConvert(tierIndex)`/`isDataLakeAutoConvertStartAvailable`/
   `tickDataLakeAutoConvert` in `engine.js`) replaced an earlier persistent Auto/Manual toggle
   (`toggleDataLakeAutoBuy`/`tickDataLakeAutoBuy`/`autoBuyEnabled` — see `docs/DESIGN_HISTORY.md`).
   `DataLakePanel` shows a single "🏷️ `<cost>`" control per lake (in place of the old separate
   Fill/Buy/Auto-Manual row): clicking it calls `startDataLakeAutoConvert`, which buys immediately
   (`buyBooster(tierIndex, 1)`) if already affordable, or — same-reference no-op below
   `isDataLakeAutoConvertStartAvailable` (unlocked, not already converting, room under the entity's
   own effective cap) — otherwise sets `autoConvertActive` true. `tickDataLakeAutoConvert` (called
   from `tickGame` right after `tickPoolBufferFill`, so a Booster this same tick's overflow just
   funded can convert the same tick) then, per active lake: clears the flag with no purchase if the
   entity filled up some other way in the meantime (e.g. a merge from the tier below) and has no
   more room; otherwise buys exactly 1 and clears the flag the instant affordable
   (`isBoosterPurchaseAvailable`); otherwise calls `fillDataLakeManually` once — the SAME mechanism a
   standalone Fill click always used — to make one tick's worth of progress and tries again next
   tick. The net effect: one click "fully automates the sequence to fill up and then convert it into
   a Booster, then stop" — always exactly 1 conversion per activation, never a persistent bulk
   auto-buy loop until the lake's `boosterAuto` latch is set. Once the matching Storage pool reaches 9/9/9 (latched as `dataLakes[n].boosterAuto` for the whole Era —
   kept through pool reset, Reformat Byte Foundry and Prestige; only Reboot clears it),
   `DataLakePanel` permanently renders the next cost as an inert label instead of a conversion
   button, and `tickDataLakeAutoConvert` buys each affordable Booster automatically even when
   `autoConvertActive` is false. It stops naturally when the entity is full or the next cost is
   above lake capacity.

   **Stranded disks are never destroyed.** A disk whose own fixed corresponding tier has moved past
   the level it requires (see "Disks always take priority" above) simply stays full and
   unredeemable BY THAT TIER for the rest of the cycle — its slot doesn't recycle back to empty, and
   nothing converts it to Bits. It sits exactly as built until the next real Prestige resets purchase
   levels and reopens that size's redemption window — UNLESS an expedited write cache consumes it first: a
   stranded disk still has one real, non-destructive use left (feeding a larger disk the player
   expedited, via `tickDiskWriteCache`, above), stranded status never blocking it — even when that larger
   size is ALSO already stranded, since the progress is Prestige-permanent either way (merges never
   leave the disk's own pool — see pool isolation above). An earlier version ("idle disk liquidation") swept such stranded,
   fully-built disks straight into `intro.bits` instead once the Foundry had nothing higher-priority
   to do; this was removed per the maintainer's explicit instruction — destroying a
   disk the player actually built, just because an unrelated tier's own (much faster) autobuyer
   happened to outrun Storage's pace, was surprising and unwanted, especially since a long offline
   catch-up made it easy to trigger. See `docs/DESIGN_HISTORY.md`.

   `ComputePage` (page
   id `'boosters'`) reveals once Buffer reaches `INTRO_COMPUTE_CORE_UNLOCK_CAPACITY` (400,000
   bits, "50 KB" SI — half of pool 1's Memory Capacity end bound
   `INTRO_CAPACITY_CAP_BITS`; historically one Sacrifice doubling short of that hard cap —
   `isComputeCoreConversionUnlocked`). Capacity grows through full-Buffer Capacity ×2 doublings,
   so Boosters unlock when the corresponding capacity threshold is reached. Every
   successful tier-1 Booster also increments
   `intro.computeCoresEverEarned`, a lifetime
   counter tracked alongside `computeCores` but never decremented by spending
   (`activateComputeBoost`) or merging (`mergeComputeCoresIntoNode`/`startComputeCoresMerge` and the
   other merges below) — see the reveal-latch paragraph further down for why this exists as a
   separate field from `computeCores` itself.

   Every compute-ladder entity (`computeCores` through `computeMegacomputers`) is capped at
   `COMPUTE_ENTITY_CAP` (10) everywhere it can grow — both the merge functions below (Core → Node
   included, each capping its own output gain at whatever room remains under the cap, leaving
   surplus input unconverted rather than letting the output exceed it) AND the Data Lake Booster
   path itself (`buyBooster`, any of the ten tiers — see "Buying Boosters" above, which now pauses
   purchases at the cap instead of minting past it) — EXCEPT for tier 1 through 9's own entity once
   its OUTBOUND merge boundary has auto-merge unlocked, where the effective cap rises to
   `COMPUTE_ENTITY_AUTO_MERGE_CAP` (18 — see "Once a boundary's auto-merge is unlocked..." below for
   what the "extra" 8 held past 10 represents). Nothing is ever lost while capped; it simply waits for
   the player to spend an entity down via a future spending mechanic.

   Power has its own dedicated screen, `ComputePage` (page id `'boosters'`) — reached via AppNav's
   Power item, which stays hidden until `isComputeCoreConversionUnlocked(state)`; always enabled
   once revealed (same permanent, voluntarily-revisitable posture). `ComputePage` shows both counts
   (as `N/10`); Compute Boost below is the first mechanic that actually spends Cells.

   **Charging Cells upward** (`intro.computeNodes`/`computeClusters`/`computeNetworks`/`computeGrids`/
   `computeFabrics`/`computeClouds`/`computeDatacenters`/`computeSupercomputers`/
   `computeMegacomputers`, all PERMANENT like `computeCores` above; see issues #280/#321) extends the
   ladder nine tiers: 8 Cells → 1 Battery, 8 Batteries → 1 Pack, 8 Packs → 1 Bank, 8 Banks → 1
   Generator, 8 Generators → 1 Turbine, 8 Turbines → 1 Plant, 8 Plants → 1 Grid, 8 Grids → 1
   Reactor, 8 Reactors → 1 Fusion (`COMPUTE_MERGE_RATIO = 8`, the same ratio as
   `COMPUTE_CORES_PER_NODE` above, but a separate constant since this chain is conceptually
   distinct). Player-visible entity names are `Cell`/`Battery`/`Pack`/…; the `compute`-prefixed
   field/function names (`computeCores`, `computeNodes`, …) are internal identifiers, unrelated to
   what the player sees. Cell → Battery is an ordinary boundary in this chain, same shape as the
   other eight — obtaining Cells themselves (via `buyBooster`, described above) is entirely
   separate from charging them.

   **Before a boundary's auto-merge is unlocked** (below), merging it is a manual, player-clicked,
   INSTANT action — `mergeComputeCoresIntoNode`/`mergeComputeNodesIntoCluster`/
   `mergeComputeClustersIntoNetwork`/`mergeComputeNetworksIntoGrid`/`mergeComputeGridsIntoFabric`/
   `mergeComputeFabricsIntoCloud`/`mergeComputeCloudsIntoDatacenter`/
   `mergeComputeDatacentersIntoSupercomputer`/`mergeComputeSupercomputersIntoMegacomputer` in
   `engine.js`, all built off the same `mergeComputeEntities(inputField, outputField, autoFlagField)`
   factory. **Charges build the Charger first:** while the boundary's `chargerUnlockProgress` is below
   `COMPUTE_ENTITY_CAP` (10), each complete group of `COMPUTE_MERGE_RATIO` adds 1 to that progress and
   produces NO output (no output room needed); the call stops at the 10th, which sets the auto flag (see
   "auto-merge" below). Only in the legacy state (progress full, flag unset) does a call instead convert
   every complete group into 1 of the output entity, capped at whatever room remains under
   the output's effective cap (`COMPUTE_ENTITY_CAP`, 10, or `COMPUTE_ENTITY_AUTO_MERGE_CAP`, 18, once the output tier's own outbound auto-merge is unlocked — `getComputeFieldEffectiveCap`, so a lower merge fills that tier's reserve), leaving surplus input unconverted — a same-reference no-op below one full
   group of 8, or once the output is already at cap. Nothing yet spends a Megacomputer — it's the top
   of the chain today (see issue #280's "Out of scope").

   **Once a boundary's auto-merge is unlocked, merging it fully transitions to a timed RESERVE POOL**
   (issue #321) — for BOTH manual and automatic triggering — and the instant function above becomes
   a permanent same-reference no-op for that boundary (`mergeComputeEntities`'s own first-line guard:
   `if (state.intro?.[autoFlagField]) return state`), an engine-level guard, not just a UI one (see
   "Security notes" in CLAUDE.md). Each boundary gets a same-sized second pool of
   `COMPUTE_MERGE_RESERVE_CAP` (8, same value as `COMPUTE_MERGE_RATIO` — a merge always consumes
   exactly one full group) slots alongside the entity's own `COMPUTE_ENTITY_CAP` (10) normal slots —
   "18 slots" total per boundary (`COMPUTE_ENTITY_AUTO_MERGE_CAP`). **Unlike an earlier version, the
   reserve is modeled with no separate count field of its own and fills GRADUALLY, not atomically**:
   `getComputeReserveHeld(state, tierIndex)` derives how much of it is filled straight from the live
   entity count — `clamp(held - COMPUTE_ENTITY_CAP, 0, COMPUTE_MERGE_RESERVE_CAP)` — so it grows 1 at
   a time as `buyBooster`/a lower-tier merge keeps crediting the same field past its primary 10 slots
   (see "Every compute-ladder entity..." above for the extended cap this relies on), rather than
   moving 8 out of the input in one atomic pull the moment it hits 10 (the earlier, reverted
   behavior — see `docs/DESIGN_HISTORY.md`). WHILE a merge is actually in flight
   (`timerField > 0`), `getComputeReserveHeld` instead reads as fully committed
   (`COMPUTE_MERGE_RESERVE_CAP`) regardless of the live count, which has by then already dropped back
   toward 10 and may be accumulating the NEXT batch — only the timer field distinguishes "the current
   in-flight batch" from "the next batch already forming." A single countdown-timer field per
   boundary (`intro.computeCoresMergeRemainingSeconds`/`computeNodesMergeRemainingSeconds`/… — 0 =
   idle, > 0 = merging, all PERMANENT, carried through a real Prestige unchanged rather than being
   cancelled, since an in-flight merge represents already-committed tokens) is still all the persisted
   state a merge itself needs. An AUTOMATIC merge (`startComputeMergeReserve`, called from
   `tickComputeMergeBoundary`) instantly moves `COMPUTE_MERGE_RATIO` (8)
   tokens out of the input entity and starts the timer at that boundary's live duration from
   `getComputeMergeDurationSeconds`: `COMPUTE_MERGE_RATIO` (8) × the time one of the input tier's
   own pool's SMALLEST disks takes to fill (Cores → pool 1, Nodes → pool 2, …), i.e.
   `8 × getDiskReadCacheFlushSeconds(state, smallestDiskBits)` — one read-cache flush fills one
   whole disk. The pool's ×10/×100 disks never count, so
   the timer does not escalate within a pool, and there is no boundary-to-boundary multiplier. 0
   (merge unavailable) while that pool has no Bandwidth. Snapshotted at merge start, but each tick
   (`tickComputeMergeBoundary`) clamps an in-flight timer down to the current live duration: it
   shrinks if the pool's Bandwidth grows, and never lengthens. This also brings down timers
   snapshotted under the old, longer formula. There is no merge-duration upgrade (removed, #755).
   `tickComputeMergeReserveTimer` counts an in-flight merge's remaining duration down every
   tick (frozen or not, same posture as every other Byte Foundry mechanic) and, on completion, grants
   1 of the output entity (capped at its effective cap, but never lowering a count that grew past it
   mid-merge) and clears the timer, freeing
   the reserve for the next merge. There are two ways to merge on an automated boundary: the AUTO-trigger
   (`tickAutoMergeCoresIntoNode`/…, called every tick from `tickGame`'s `AUTO_MERGE_TICKERS`
   pipeline, lowest tier first) only fires once the input reaches the FULL extended cap
   (`COMPUTE_ENTITY_AUTO_MERGE_CAP`, 18 — not just the primary 10) — a deliberately stricter bar so
   automation only ever mops up an entity the player has let fill all the way past its primary slots;
   the instant 8→1 merge (`startCompute*Merge` → `instantComputeMergeAtBoundary`, now engine-only — the UI uses ⚡ Charge, below — gated by
   `isComputeCoresMergeStartAvailable`/…; `isComputeMergeStartAvailableAtBoundary(state,
   boundaryIndex)` is the index-keyed mirror) fires at the lower `COMPUTE_MERGE_RATIO` (8) threshold
   and is INSTANT — 8 input → 1 output, no timer — independent of any in-flight auto-merge and of the
   live duration; a same-reference no-op only below 8 held or once the output (plus the 1 an in-flight
   automatic merge still owes) would reach its effective cap — so it can never void that merge's
   committed inputs. The auto-trigger is a no-op while its own merge is in flight or the output is capped.

   **Auto-charge automation** (code: auto-merge) (see issues #316/#321): each of the 9 manual merges above can be
   permanently automated, one tier boundary at a time. **Primary route (#1141 follow-up):** a boundary's
   first `COMPUTE_ENTITY_CAP` (10) manual charges (`mergeCompute*Into*`) build its Charger instead of
   producing an output unit — each adds 1 to `intro.chargerUnlockProgress[autoFlagField]`
   (`getChargerUnlockProgress`, 0..10; needs no output room; permanent through Purge and Reboot like the
   flags) and the 10th sets the auto flag, with no sacrifice; a multi-group click stops at the unlock.
   **Legacy route** (kept for saves already holding the output): `enableAutoMergeCoresIntoNode`/
   `enableAutoMergeNodesIntoCluster`/`enableAutoMergeClustersIntoNetwork`/
   `enableAutoMergeNetworksIntoGrid`/`enableAutoMergeGridsIntoFabric`/`enableAutoMergeFabricsIntoCloud`/
   `enableAutoMergeCloudsIntoDatacenter`/`enableAutoMergeDatacentersIntoSupercomputer`/
   `enableAutoMergeSupercomputersIntoMegacomputer` (each built off a shared `enableAutoMerge`
   factory, gated by the matching `isAutoMerge*UnlockAvailable` predicate) sacrifice exactly
   `COMPUTE_ENTITY_CAP` (10) — NOT the field's entire live count — of that merge's own OUTPUT
   entity — e.g. `enableAutoMergeCoresIntoNode` spends 10 Nodes, `enableAutoMergeNodesIntoCluster`
   spends 10 Clusters, leaving any excess intact if that output entity's OWN outbound boundary
   already has auto-merge unlocked and it's currently holding up to `COMPUTE_ENTITY_AUTO_MERGE_CAP`
   (18) via its own gradually-filling reserve — spending the whole live count there would silently
   destroy reserve progress the player hadn't converted yet (see `docs/DESIGN_HISTORY.md`) — to
   permanently flip a matching boolean flag (`intro.autoMergeCoresIntoNode`/
   `autoMergeNodesIntoCluster`/…, all PERMANENT, defaulting `false`, carried over every real Prestige
   like every other compute-ladder field). This is what actually switches that boundary over to the
   reserve system described above: the automatic merge is timed; the player's ⚡ Charge (`startComputeCharge`/`tickComputeCharges`, state `intro.computeChargeSeconds`, one unit per `COMPUTE_CHARGE_TRANSFER_SECONDS` from the top row into the bottom row, then an instant 8→1) is the manual path.

   **`ComputePage` renders the ladder as a merge chain** (#1141): one node per tier — `COMPUTE_ENTITY_CAP` (10)
   held-count dots (always `min(held, 10)/10`; growth past 10 shows as Charger reserve fill) and the node's Charger
   status (`🔓 n/10` while charges build it, `🔌 n/8` reserve / gold `⏳` countdown once automated) — joined by a link
   carrying that boundary's 8→1 Charge up (pre-unlock) or ⚡ Charge pill. Obtaining Cells happens on Foundry's
   `DataLakePanel`, not here; Fusion has no link below it. Full layout and aria contract: `docs/MAINPAGE_REFERENCE.md`
   (Power page).

   A new, permanent, one-time reveal latch, `intro.computeMergePageUnlocked` (defaults `false`,
   never re-clears once set, carried over unchanged by every real Prestige exactly like the
   counters themselves), gates the merge-chain section of `ComputePage` itself (every counter past
   Nodes + the eight merge buttons) — the page as a whole already reveals earlier, via
   `isComputeCoreConversionUnlocked` above, so this is a second, later latch nested inside the same
   page rather than a separate page/nav link: before it flips, `ComputePage` shows only the
   Cores/Nodes counts and Compute Boost, exactly as it did before this merge chain existed. The
   latch flips true (inside `latchComputeMergePageIfNeeded`, called from `buyBooster`'s
   instant-grant path — the only place it ever changes) the instant `intro.computeCoresEverEarned` — the lifetime
   counter above — reaches `COMPUTE_CORES_PER_NODE` (8) for the first time. This is deliberately a
   **separate field** from the live `computeCores` balance, not just a post-increment check on it:
   `computeCores` is spent by
   `activateComputeBoost` and drained by merging into a Node (`mergeComputeCoresIntoNode`/
   `startComputeCoresMerge`), so a player who spends a
   Boost before ever holding 8 Cores at once (earn 3, spend 3, earn 5 more — never above 3 live at
   any moment, but 8 total earned) would never trip a check against the live balance at all, even
   though they've obviously earned enough. `computeCoresEverEarned` only ever increases, so merging
   Nodes back down, spending a Core on a Boost, or hitting `COMPUTE_ENTITY_CAP` with no room left to
   convert into can never re-hide or prevent the merge section once it's genuinely been earned.
   Saves must already include `intro.computeCoresEverEarned` in the current schema — `mergeState`
   does not backfill it from live balances on load.
#### Compute Boost

10. **Compute Boost** (`intro.computeBoosts = { [boostType]: { queue: [tierIndex, …], remainingSeconds } }`,
   run-scoped — reset to `{}` on every real Prestige, unlike the Cells/Batteries/… spent from; Scale Up/Overclock
   carry it). Each preset (`COMPUTE_BOOST_PRESETS`) is its own multiplier **lane**. Lanes of different
   multipliers run **in parallel and their multipliers add up** on whatever they cover; boosts of the same
   multiplier **queue** inside their lane — `queue[0]` is the running head (countdown `remainingSeconds`), the rest
   wait their full duration and are kept in descending funding-tier strength; a running head is never preempted.
   A boost's multiplier and duration are the preset's own whichever compute-ladder tier funds it; the funding tier
   (1 = Cell … 10 = Fusion, `getComputeBoostTierField`) only sets breadth: the first N Factory tiers / pools.
   Coverage helpers (all read only each lane's running head): `getComputeBoostMultiplier(intro)` (Memory/Data
   Stream: every running lane summed, 1 idle), `getFactoryTierBoostMultiplier(intro, tierNumber)` (1-based; summed
   multipliers of lanes covering that tier, else 1 — used by `tickGame`), `getComputeBoostPoolMultiplier(intro,
   poolIndex)` (1 + summed `poolBonusPercent`/100 of covering lanes), `getComputeBoostCoveredTierCount(intro)`
   (broadest head). `getComputeBoostLanes(intro)` is the reader (`[{ type, queue, remainingSeconds }]` in preset
   order); it also reads a pre-lane save (`computeBoostType`/`TierIndex`/`Stacks`/`RemainingSeconds`, pooled
   timer) as one lane, and every write drops those legacy keys. Ordinary manual and automatic Purges preserve all paid lanes, queues and remaining timers.
   Actions (all curried reducers, same-reference no-op when invalid; each enforces its own gate):
   `activateComputeBoost(boostType, tierIndex)` starts the lane or queues behind its head (needs a valid
   preset/tier, 1 token of that tier, lane length < `COMPUTE_BOOST_MAX_STACKS` (10), and its forced-priority
   turn `isComputeBoostTurnAvailable` — Disk Fill > Provision Disk > Compute Boost); `stackComputeBoost(boostType)`
   = activate at the lane head's tier; `reclaimComputeBoost(boostType)` (Pop; `canReclaimComputeBoost` = a boost
   waits) refunds the weakest queued boost, uncapped; `forfeitComputeBoost(boostType)` (`canForfeitComputeBoost` =
   nothing queued) cancels the running one with no refund (UI confirms); `tickComputeBoost(elapsedSeconds)` counts
   every lane's head down each tick (frozen or not), handing over to the next queued boost with any overshoot
   carried, clearing an emptied lane. Auto Boost (`applyLoginAutoBoost`) runs at login (game opened in
   `computeInitialGame`, a save switched to, or a visible return after a background gap in the tick loop): with
   no lane running, one token of the highest automated tier holding one (`getLoginAutoBoostTier`) starts
   the shared Default Boost (Eco, 10 h, unless the player chooses another preset); paused via `intro.computeAutoBoostEnabled`. UI (`BoostTimerBar` per lane, `ComputePage`
   presets): `docs/MAINPAGE_REFERENCE.md`; rationale: `docs/DESIGN_HISTORY.md` "Compute Boost lanes".
11. `ByteFoundryPage` doesn't disappear once `intro.mainGameUnlocked` is true — it becomes a
   permanent, voluntarily-revisitable screen instead, reachable at any time via AppNav's Foundry
   tab. Since `mainGameUnlocked` is now a one-time-ever
   permanent latch (`latchMainGameUnlocked` above), this transition from mandatory gate to
   voluntary screen happens (at most) exactly once per save, on its very first cycle — never again
   on any later Prestige or Reboot. Nothing about it goes read-only when reached this way —
   Tap/Speed/Storage stay just as interactive as on the mandatory gate, and the always-on
   auto-convert keeps working too — there's no per-cycle cap to exhaust (see
   docs/MAINPAGE_REFERENCE.md's "Byte Foundry page" section for the render-level detail).

#### Forced priority order

**Forced priority order.** The recurring "upgrade" actions above — Disk Fill (step 8) >
Provision Disk (step 8) > Compute (step 10) — are ranked in a fixed
order. Whenever ANY action ranked above a given
one is currently available, that lower one is disabled, both in the UI (its button shows disabled,
with a tooltip) and in the engine reducer itself (a defensive no-op — same "engine re-validates"
posture as every other action). Each action's own plain base predicate — `isDiskFillAvailable`,
`isProvisionDiskAvailable`, `isComputeUpgradeAvailable` (all `state → bool`,
see the function table below) — is composed into a "turn"-suffixed predicate
(`isProvisionDiskTurnAvailable`/`isComputeBoostTurnAvailable`/
`isComputeUpgradeTurnAvailable`) that folds the priority order in on top; those turn predicates are
what the actual reducers (`provisionDisk`/`activateComputeBoost`)
gate on, and what `ByteFoundryPage`/`StoragePage`/`ComputePage` mirror for each button's `disabled`
prop. Combine into a Byte (a one-off bootstrap step) sits outside this forced order entirely, and so
does the ten-tier merge chain (Core → Node → Cluster → Network → Grid → Fabric → Cloud → Datacenter
→ Supercomputer → Megacomputer) — every `mergeCompute*Into*` function gates only on `canMerge`
(enough of the input entity, room under the output's effective cap), never on whether a
higher-ranked action is currently available. **`isMemoryCapacityUpgradeAvailable` (Upgrade Data
Stream) also sits entirely OUTSIDE this order** — it's simply `isPoolCapacityUpgradeAvailable(state)`,
with no dependency on `isDiskFillAvailable`/`isProvisionDiskAvailable` at all, so the Data Stream's
own growth never waits on Storage or Compute; this is a deliberate reversal of an earlier version
that ranked it lowest in the chain — see `docs/DESIGN_HISTORY.md`. Data Lake Booster purchases
(`buyBooster`) and manual Data Lake fill (`fillDataLakeManually`) are likewise outside the order,
arbitrated purely on their own eligibility. Disk Fill itself (`isDiskFillAvailable`,
and the fully-automatic `tickDiskPull`/`tickDiskLevelOneCachePull` reducers it gates) is never
blocked by anything — top priority, unaffected by Provision Disk or Compute.

Both `convertIntroBitsToKilobytes` and `tickIntroAutoInvest` grant free tier units via an internal
`grantTierUnits(tierId, quantity)` helper (not exported) — it mirrors `buyTier`'s
`owned`/`resources`/`purchased`/`purchaseLevels`/`purchaseLevelProgress` bookkeeping exactly (so a
granted unit advances level/block-progress and counts toward `getPurchaseMilestoneMultiplier`
identically to a manual purchase) but skips the cost check/deduction entirely, since these two callers
pay from the intro's own bit pool, not `tier01`'s `costResourceId`.

`ByteFoundryPage` renders a single **Data Stream** tile, filling toward Buffer the same
gradient way every button on this page already does (`progressFill`, reused directly on the tile
itself via a `FillableStatCard = styled(StatCard)` wrapper): `bits / capacity`, both scaled into the
largest unit that comfortably fits `capacity` — raw bits before the Byte generator exists
(`byteCreated`; before that, Buffer is always exactly 8 bits/1 Byte, so there's nothing to
meaningfully denominate in yet — a fractional Byte reads worse than the raw count for a range this
small), then B/KiB/MiB/…/QiB by 1024 each step once it does, extending `TIER_DEFINITIONS`' own
`KB`..`QB` symbols with an "i" (pool Memory Capacity end bounds are evenly divisible by
`BITS_PER_BYTE`, so this never loses precision at the Byte boundary). Capacity always renders in its
own unit (picked off `capacity` itself). The balance and Capacity share one centered `BalanceText`
line — see "Fill-based Speed/Bandwidth multiplier" above. The balance shares that
SAME unit as long as doing so wouldn't floor it to a nonzero fraction below 1 (e.g. "0.488 KiB") — a
balance never reads in a coarser unit than its own Buffer. When it WOULD floor below 1 in the shared
unit, the balance instead self-sizes into its own finer unit (`getMemoryUnit` applied to the balance
itself, the same self-sizing `formatBitsInNearestUnit` already uses below) — e.g. "30.031 KiB"
alongside a "1 MiB" capacity, rather than a bare "0.488 KiB" fraction. The balance suffix is omitted
before the slash only when both sides use the same unit; a distinct finer unit remains explicit.
Only when even that
self-sized unit still floors below 1 — a genuinely sub-Byte balance, since neither unit ladder
defines anything smaller than a whole Byte — does it fall back to a raw `"N bit(s)"` count instead
(`formatMemoryBalanceValue` in `ByteFoundryPage/index.jsx`; see `docs/DESIGN_HISTORY.md` for both the
original "0.xyz elimination" fix and this later narrowing of it). Data Stream balance/Buffer (and the
pool Memory Capacity
start–end label once `byteCreated`) render in **binary** units — `B`/`KiB`/`MiB`/…/`QiB`, step 1024
(`getMemoryUnit`/`MEMORY_BINARY_UNIT_STEP`) — so `1 KiB = 1024 Bytes = 1.024 KB`, distinct from
Disks/Data Lake/caches, which stay on the original SI (step 1000) scale (see below). The unit
conversion (`floorToDecimals`, `MEMORY_AMOUNT_DECIMAL_PLACES` = 3 decimal places, further capped to fixed significant digits — 4 below 1,000, 5 from 1,000 up — via `getMemoryAmountDecimals`) floors rather than
rounds, the same never-overstate rationale as `formatCurrency` in `engine.js`: an Intl-rounded
8191/8192 bits would otherwise read as "1 KiB" one tick before it's actually full. A BALANCE
specifically (`formatMemoryBalanceValue`'s own `formatMemoryAmountStable` call, and a pool's own
`formatDiskSizeStable`) always shows all 3 of those decimal places — `Intl.NumberFormat` with
`minimumFractionDigits`/`maximumFractionDigits` both pinned to `MEMORY_AMOUNT_DECIMAL_PLACES` — rather
than `formatAmount`'s own default trimming (which every OTHER memory-scaled reading on the page
still uses, since Capacity/Bandwidth/a Disk's own size are mostly round and slow-changing, where a
forced ".000" would be noise): a balance changes nearly every tick, so trimming a trailing zero
would visibly change its own displayed width from one tick to the next for no real reason — "3.578"
then "5.6" reads as a bigger jump than "3.578" then "5.600" does, even though the underlying
precision never changed. A true zero is still exempt either way ("0 <unit>", not "0.000 <unit>").
See `docs/DESIGN_HISTORY.md`. Once `byteCreated`, the tile also shows the current production
rate. The Tap button itself carries no `$progress`/hidden progressbar of its own — the Data Stream
tile above already shows the identical bits/Buffer fill, so a second meter on the tap button would
just duplicate it.

Every Data Stream–denominated cost shown anywhere across ByteFoundryPage/StoragePage —
Upgrade Data Stream's own cost (the current capacity), and a Disk array's build cost
(`getDiskCost`) — renders in whichever binary `B`/`KiB`/`MiB`/…/`QiB` unit best fits that specific
amount (`formatBitsInNearestUnit`, an `engine.js` export — shared by both pages — reusing
`getMemoryUnit`/`formatMemoryAmount` directly, also both `engine.js` exports: `getMemoryUnit(bits,
true)` picks the unit that fits `bits` itself when called this way), the same binary scale Data
Stream Buffer uses, rather than a fixed unit that stops scaling once a cost crosses 1024 of it —
e.g. Speed's tier-5 cost (8,192 bits) reads "1 KiB", not "1,024 B", and a 1 KB Disk array's
80,000-bit build cost reads "9.765 KiB", not a raw unitless "80,000". A Disk's own *size*, in
contrast, renders through the separate, unchanged **SI** scale (`formatDiskSize`, backed by an
internal `formatBitsInNearestSiUnit` helper — no longer the same function as
`formatBitsInNearestUnit` now that Data Stream Buffer moved to binary units; see
`docs/DESIGN_HISTORY.md` for the earlier "kilobit" formatting bug this SI scale originally fixed,
back when both scales were still identical). Upgrade Data Stream renders its cost on a second line below the
button's symbol/label/multiplier (`MilestoneButtonContent`/`MilestoneCostLine`, a local two-line
layout — not `components/Button`'s single-row `ButtonContent`), in smaller/muted text, rather than
crammed inline in parentheses; a Disk array's build cost stays parenthesized inline in its own label
instead, since that button's label already names the array's *size* separately (see
`formatDiskSize` above) and the cost is the only other number on it. This is a display-only
convention — internal state always stores raw bit counts.

Disks' common Provision Disk button and every shown size's full DiskArrayRow stay on ByteFoundryPage itself as
continuous sections; the thin `StoragePage` wrapper remains for reuse/tests (see "Architecture" in
`CLAUDE.md`) — see docs/MAINPAGE_REFERENCE.md's "Byte Foundry page" and "Storage page" sections for
the render-level layout. The Provision Disk button itself renders in the Data Stream card's actions, directly below Upgrade
Data Stream, hidden only while `isStoragePoolRebuilding(state, diskPoolIndex)` — see "Architecture"
item 4 in `CLAUDE.md`. Auto-redeem has no standalone pause/resume control of
its own any more — it's gated per-matched-tier's own autobuyer instead, see the "Auto-redeem"
paragraph above.

### Tier production tickspeed

Each tier has its own **independent base tickspeed** — a plain `baseTickSpeedSeconds` field directly on
its `TIER_DEFINITIONS` entry (read via `getTierBaseTickSpeedSeconds` in `layers.js`), not derived from
tier order or a shared formula, though the current values happen to follow one (`tierIndex + 1`). It's
how often, in seconds, that tier delivers a single batch of production rather than continuously every
global tick (the global tick fires every `TICK_RATE_MS` — 100ms/10Hz — much finer than any tier's own
tickspeed). **Each tier's cadence increases by 1s down the list** — tier01=1s up through tier10=10s —
so later tiers deliver batches less often by design, offset by the tickspeed multipliers below rather
than by a faster base cadence. This ladder was tried once before the tickspeed-multiplier system
existed and reverted to a uniform 1s because nothing could compensate for the slowdown; see
`docs/DESIGN_HISTORY.md` for both that original revert and this reintroduction (`baseTickSpeedSeconds
= tierIndex + 1`, matching a fresh, empirically-validated `tierIndex`-relative 1s-10s ladder, not the
1s-11s range Bytes' since-removed presence as tier01 would imply).
Nothing structurally prevents the per-tier values from diverging from the `tierIndex + 1` pattern in the
future; it's a balance choice, not a constraint the field enforces. `MainPage` doesn't show this as an
averaged `/sec` rate — see "Production figure" below, and shows the base/effective values explicitly in
each tier row's collapsed-by-default Details disclosure — see docs/MAINPAGE_REFERENCE.md.

This base period is then shrunk by both tickspeed multipliers — the tier's own
(`getTickspeedProductionMultiplier`, from `tickspeedLevels[tierId]`) and the global one
(`getGlobalTickspeedProductionMultiplier`, from `globalTickspeedMultiplier`) — via
`getEffectiveTierTickSpeedSeconds(state, tierId) = getTierBaseTickSpeedSeconds(tierId) /
(tickspeedMultiplier × globalTickspeedMultiplier)`. **Both multipliers speed up how *often* a tier
delivers a batch, not how much lands in it** — see "Tickspeed multiplier"/"The global tickspeed
multiplier" below for the full mechanics (`docs/DESIGN_HISTORY.md` covers why this replaced an earlier
design that scaled the delivered amount instead).

The mechanism lives entirely in `tickGame` (`engine.js`): `state.tierProductionAccumulators` banks
fractional seconds per tier, incremented by `elapsedSeconds` every tick. Once a tier's accumulator
reaches its own effective tickspeed (`getEffectiveTierTickSpeedSeconds`), `tickGame` delivers `floor(owned
× (whole effective periods elapsed) × getPrestigeProductionMultiplier(purge.count, unlocked) ×
getPurchaseMilestoneMultiplier(purchased))` — multiplying by the *count* of completed periods, not
elapsed seconds, and with **neither tickspeed multiplier appearing in this credit formula at all** (they
already did their work by shrinking the period, which is what grows the completed-period count) — and
banks any leftover remainder. In the running app, `elapsedSeconds` is `TICK_RATE_MS / 1000` (0.1) per
live tick (a throttled timer, such as a hidden tab's ~1 Hz one, credits its real gap); during offline-progress replay, `applyOfflineProgress` calls `tickGame(1, …)` once per
simulated second instead. A tier with effective tickspeed *N* accumulates without producing until *N*
seconds' worth of `elapsedSeconds` have banked, then delivers exactly one tick's worth — a slowdown vs.
producing every second at the un-shrunk base value, or a speedup once tickspeed multipliers shrink *N*
below 1s. Because ticks arrive in fractional (0.1s) increments, `tickGame` nudges threshold comparisons
by a `TICK_ACCUMULATION_EPSILON` (`1e-9`) constant to absorb IEEE-754 drift; the same epsilon applies to
the autobuyer and Auto Purge attempt-budget threshold checks.

#### Multiplier outcomes are floored

`owned` and `resources` are integer-valued by construction, so a production credit must itself always
be an integer. Of the factors in a tier's production credit (`owned × ticksElapsed × multiplier ×
scaleUpMultiplier × getPurchaseMilestoneMultiplier(purchased) × …` — the real product also carries the challenge-production, Compute Boost and Flops factors, and `multiplier` is
`getPrestigeProductionMultiplier(purge.count, unlocked)` (flat `1` until the speed bonus is bought, else ×(1 + 0.1 × Purge count)) times the playtime bonus times the Achievement-star bonus `getAchievementProductionMultiplier` (1 + 0.01 × stars) times the Trial streak bonus `getDailyStreakMultiplier` (1 + 0.01 × streak + 0.02 × Checkpoints)),
`owned`/`ticksElapsed` are already integers, but the other factors can be fractional — `getPurchaseMilestoneMultiplier` once Level power achievements raise its base (see its own row above), `getPrestigeProductionMultiplier` (×(1 + 0.1 × Purge count), once
bought; else `1`), the Achievement-star bonus, the Flops boost, and challenge production (which can be below 1, so a small credit can floor to 0); `getTierScaleUpMultiplier` is a power of 2 outside a `scaleUpPower` lever. The whole credit is floored. **Neither tickspeed multiplier appears in this formula** — `getTickspeedProductionMultiplier`
(`1.1^(level - 1)`) and `getGlobalTickspeedProductionMultiplier` (compounding, with a milestone level
using a bigger step — see its own row above) are instead divided into
the *period* `ticksElapsed` counts against (see `getEffectiveTierTickSpeedSeconds`/"Tier production
tickspeed" above), so their effect on the eventual total is unchanged but arrives via more completed
periods rather than a bigger per-period credit. `tickGame` wraps the whole product in `Math.floor(...)`
before crediting it — it can zero a small credit only when a factor is below 1 (challenge production, e.g. Half Duplex 0.5 with a single owned unit); `getPrestigeProductionMultiplier`
is always ≥ 1. `MainPage`'s displayed `+X` production preview mirrors this same `Math.floor(...)`.
Rate-accumulator constants (`getAutoPurgeAttemptRate`, and cost-scaling values like
`getAutobuyerUnlockCost`/`getGlobalTickspeedMultiplierCost`/
`getTickspeedMultiplierCost`) are unaffected — cost values are always already integers, and attempt-rate
multipliers are process bookkeeping (an intentionally-banked fractional budget), not a resource total
shown to the player.

#### Production figure (tick-progress ring removed)

Each tier row's `+X` production figure (first line of the row's details disclosure) is the raw per-delivery credit (`owned ×
getPrestigeProductionMultiplier(purge.count) × getPurchaseMilestoneMultiplier(purchased)`, **not** divided by
tickspeed, and **not** multiplied by either tickspeed multiplier — see "Multiplier outcomes are floored"
above) — "how much lands each time the tier's (tickspeed-shrunk) period completes," not a per-second
average. A tier's tickspeed level and the global tickspeed multiplier change how *often* this figure
lands, never its value — the tier row's `⚙ +N%` badge and the Global Tickspeed card are where
that speed bonus is actually surfaced (see "Tickspeed multiplier"/docs/MAINPAGE_REFERENCE.md).
`getTierProductionProgressPercent`/`getEffectiveTierTickSpeedSeconds` (and the former's
`previousAccumulator`/`elapsedSeconds` "just delivered" detection) remain in `engine.js` with unit tests
as read-only accessors, currently unused by `MainPage` (see `docs/DESIGN_HISTORY.md` for why the ring UI
`getTierProductionProgressPercent` used to drive was removed).

### Offline progress

Time away from the game is simulated when the page is reopened, capped at the save's Sleep mode cap
`getMaxOfflineSeconds(state)` of real elapsed time before any speed reduction is applied:
`SLEEP_MODE_BASE_CAP_SECONDS` (4 h) + `SLEEP_MODE_CAP_STEP_SECONDS` (4 h) × `sleepModeCapLevel` (0–5,
permanent, survives Purge/Reboot), never above `MAX_OFFLINE_SECONDS` (24 h). Levels are bought with
`buySleepModeCapUpgrade` for `SLEEP_MODE_CAP_UPGRADE_COSTS` (4, 40, 400, 4,000, 40,000 PP;
`getSleepModeCapUpgradeCost(level)` → null at max) on Firmware → Prestige. `getOfflineEffectiveSeconds`/
`getOfflineRewardBonusSeconds` take the cap as an optional second argument (default 24 h); the hook
passes it and stores it on the `offlineProgress` summary (`capSeconds`); the rewarded-video top-up passes that
same cap to `applyOfflineRewardBonus(elapsed, batch, capSeconds)` so an upgrade bought in between can't enlarge it. A short absence — at or below
`OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS` (10 minutes) — is simulated at **100% speed**, as if
the screen had been on the whole time, and never surfaces the "Resumed from sleep" notice (there's nothing
notable to report). Only once the (capped) elapsed duration exceeds that threshold does the entire
duration get scaled down to **50% speed** (`OFFLINE_PROGRESS_SPEED_MULTIPLIER = 0.5`) and the notice
appear — see `getOfflineEffectiveSeconds` in `engine.js`. `getOfflineEffectiveSeconds`/
`applyOfflineProgress` (`engine.js`) replay `tickGame(1, autobuyerBatchSize)` once per *simulated*
second — not one lump-sum call — so autobuyers get the same one-purchase-attempt-per-tick cadence
they'd have had live, at whichever speed applies. Since `tickGame` unconditionally drives
`tickIntroProduction`/`tickProvisionDisk`/`tickIntroAutoInvest`/`tickDiskAutoFill`/`tickDiskPull`
(the Byte Foundry) alongside the main-game tiers on every call, the same speed and threshold apply to
the entire game — Byte Foundry and main game alike — with no separate wiring needed. This replay
granularity is independent of `TICK_RATE_MS` — `applyOfflineProgress` always passes `elapsedSeconds = 1`
regardless of live tick rate. `storage.js`'s `saveGameState` stamps a separate `tens_last_save_timestamp`
localStorage key with `Date.now()` on every save; `loadLastSaveTimestamp` returns `null` if missing (no
prior save, or predates this feature) — a `null` timestamp skips offline progress entirely rather than
guessing. `clearGameState` (via `resetGame`) removes this key too.

`game/gameSession.js`'s `computeOfflineCatchUp` is the single place that decides whether to surface
the notice: it always folds the simulated progress into `state` once `getOfflineEffectiveSeconds`
clears a single tick, but only builds an `offlineProgress` summary object (which
`OfflineProgressNotice` renders) when `elapsedRealSeconds` exceeds the full-speed threshold — otherwise
it returns `offlineProgress: null`, so a short gap updates the game state silently.

Offline progress is detected two ways, both in `useIncrementalGame.js`, both replaying through the
identical `computeOfflineCatchUp`/`applyOfflineProgress` path above:

- **Mount-time (`computeInitialGame` in `game/gameSession.js`).** Runs once, before the first render, comparing `Date.now()`
  against `loadLastSaveTimestamp()`. This is the only path that can ever run when there was no prior
  React tree at all — a real page load or PWA cold start (the app was actually closed/killed).
- **Live tick loop (mid-session).** The `setInterval` tick effect tracks the real wall-clock time of
  its own most recently processed tick in a local closure variable. On every firing — whether the
  `setInterval` itself, or a `visibilitychange` listener that runs the identical check immediately
  when `document.visibilityState` becomes `'visible'` (so a resume doesn't have to wait for the
  interval's own next scheduled firing) — it compares `Date.now()` against that stored time. A gap
  bigger than `BACKGROUND_TICK_GAP_THRESHOLD_SECONDS` (2 seconds — comfortably past ordinary
  `setInterval` scheduling jitter, which stays within tens of ms) is replayed via
  `applyOfflineProgress` as a **functional** `setState` update (so an update queued just before it — e.g. `claimOfflineAdReward` as a rewarded video closes — is built on, not overwritten), surfacing a fresh summary only past the full-speed threshold (a short gap leaves any notice already showing in place), instead of an ordinary `tickGame(TICK_RATE_MS / 1000, …)` call; anything
  smaller runs the ordinary tick, unchanged from before — including while the tab is hidden, so a
  throttled ~1 Hz background timer still progresses the game; `addActivePlaySeconds` is applied only
  when `document.visibilityState === 'visible'`. Both the interval and the visibilitychange
  listener call the exact same function, and the tracked time is only ever restamped *after* that
  call's own tick/catch-up work finishes, never at entry — a large catch-up replays
  `applyOfflineProgress` one simulated second at a time (up to `MAX_OFFLINE_SECONDS` worth), which can
  itself take real wall-clock time to compute on a slow device, and stamping at entry would let a
  slow replay's own processing time be mistaken for a further background gap by whichever call runs
  next. Safe specifically because this function is synchronous and JS is single-threaded — two calls
  can never overlap, so the next one only ever starts after the previous one has fully returned and
  already restamped the tracked time. (The gap catch-up is a functional `setState`, which React may defer to render when another update is already queued — e.g. a rewarded claim — so in that one case a slow replay's processing time can be counted once more as a small extra gap.)

  This second path exists because mobile browsers and installed-PWA hosts routinely throttle or fully
  suspend a backgrounded tab's `setInterval` timer without ever tearing the page down (unlike a true
  close/kill) — so the one-shot mount-time check above silently misses that entire gap: the app just
  resumes ticking forward from wherever it left off once foregrounded again, with no catch-up and no
  notice. This was a real, user-reported bug (offline progress "not working" despite being away for
  hours) before this second detection path existed. Because of it, `offlineProgress` is **not**
  actually one-shot per app lifetime — a single mount can produce a fresh `offlineProgress` object
  (and re-show the "Resumed from sleep" notice) any number of times across a session, once per detected
  gap; `components/OfflineProgressNotice` re-arms its own countdown/fade timing via an effect keyed
  on the   `offlineProgress` object reference (not a one-time lazy initializer) to handle this.

**Rewarded-video bonus (ads builds only).** When the "Resumed from sleep" notice shows a reduced-speed
catch-up and rewarded ads are available (`services/monetization`, `ADS_ENABLED`), it offers
**▶ 100% speed**. A completed video calls `useIncrementalGame`'s `claimOfflineAdReward(summary)`, which
replays `getOfflineRewardBonusSeconds(elapsedRealSeconds)` more simulated seconds
(`applyOfflineRewardBonus` — the capped elapsed time minus what `getOfflineEffectiveSeconds` granted),
so the absence ends up simulated at 100% speed. One claim per summary object (tracked in a `WeakSet`,
and the summary is replaced with `rewardClaimed: true`); it still pays out if the notice was dismissed
during the video. Owning remove-ads grants it without a video. No change to the 50% default or to
web builds.

### PP Compute (Flops)

A separate top-level screen (nav **Compute**, page id `'compute'`, `ComputeFlopsPage`) from the
Foundry **Power** screen (label only) (nav **Power**, page id `'boosters'`, `ComputePage` — Cells/charge/Boost).
Ten PP-funded tiers **KFlops → QFlops** (`COMPUTE_FLOPS_TIER_DEFINITIONS` in `layers.js`, ids
`flop01`…`flop10`), each 1:1 with a Factory tier via `boostsTierId`. Constants:

- `COMPUTE_FLOPS_REVEAL_PP = 100` — nav item appears once spendable PP first reaches this (latched in
  `computeFlops.pageUnlocked` via `latchComputeFlopsPageUnlocked` / `isComputeFlopsPageRevealed`).
- `COMPUTE_FLOPS_FIRST_TIER_COST_PP = 1E3` … `COMPUTE_FLOPS_LAST_TIER_COST_PP = 1E30` — same 10³
  triangular ladder as `TIER_DEFINITIONS` `baseCost`.
- `COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC = 0.0001` — each owned unit adds 0.01%/real-second to
  that tier's cumulative boost on the matching Factory tier (linear in owned count).

**Buying:** `buyComputeFlopsTier(flopId, quantity = 1)` spends PP from `purge.points` at the
tier's current per-unit price, buying up to `quantity` units in one call. Unlike Factory tiers (same
`getTierCost`, but Factory tiers use the per-tier `getTierCostExponent` series while Flops — no tier id — fall back to `getCostEpochExponent`; and a Factory level advances only after each 8-purchase block),
Flops uses **one cost epoch per owned unit** — the price for the next purchase is
`getComputeFlopsTierCost(flopTier, owned)` = `getTierCost({ baseCost: flopTier.baseCostPP },
owned + 1)`. `getComputeFlopsAffordableQuantity(flopTier, ownedCount, spendable, requestedQuantity)`
walks the escalating per-unit price and returns `{ affordable, totalCost }` — however many of
`requestedQuantity` the `spendable` balance actually covers (a partial fill when it covers fewer than
requested, not all-or-nothing) and their combined cost; `buyComputeFlopsTier` spends `totalCost` and
credits `affordable` units in one state update, and no-ops (same state reference) when `affordable`
is 0. Owned counts live in `computeFlops.owned` and are **permanent across Prestige** (carried by
`purgeGame`).

**Ticking:** `tickComputeFlops(elapsedSeconds)` runs inside `tickGame` (after intro/disk/compute-core
ticks, before autobuyers). For each Flops tier with owned &gt; 0, adds
`owned × COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC × elapsedSeconds` to
`computeFlops.cumulativeBoost[boostsTierId]`. Also latches page unlock when PP threshold is met.

**Production:** `getComputeFlopsTierProductionMultiplier(state, tierId)` returns
`1 + cumulativeBoost[tierId]` (hyperscalers accrue into `cumulativeBoost` in `tickComputeFlops`, below), multiplied into each tier's
production batch in `tickGame`.

**Display:** `getComputeFlopsTotal(state)` computes the weighted hero total
**E = k + 10M + 100G + 1000T + … + 10⁹Q** — each Flops tier's `cumulativeBoost` on its matching
Factory tier multiplied by `10^tierIndex` (KFlops = 10⁰ … QFlops = 10⁹). `formatComputeFlopsTotal`
renders the hero line; per-tier rows show `N owned · <Factory tier> ×<live multiplier, 4 decimals>`.
Production multipliers remain `(1 + cumulativeBoost[tierId])` with no tier weighting.

**Prestige:** `purgeGame` keeps `computeFlops.owned` and `pageUnlocked`; resets
`cumulativeBoost` to fresh zeros (per-cycle boost, permanent ownership).

Gate-exempt alongside Boosters/Manual/More (`GATE_EXEMPT_PAGES` includes `'compute'`).

### Prestige Points, autobuyer unlock, and the tickspeed multiplier

Prestiging awards **Prestige Points (PP)**, a permanent, cumulative currency (`purge.points`) that
never resets and stacks across every future prestige (see `docs/DESIGN_HISTORY.md` for why this
replaced direct production doubling). `getPrestigePointsAwarded(money, doublePpLevel, unbounded)` requires Money ≥
`PURGE_THRESHOLD` (1 Googol Bytes in Bits); below that it returns 0. Otherwise it awards
`floor(powers / powersPerPp) × ppPerPower`, where `powers` is the money's ACTUAL Bytes exponent (not the excess over
Googol) held at 100 until Overflow mode (`unbounded` = `isOverflowModeUnlocked`, after which it grows without bound) and
`powersPerPp` starts at `PRESTIGE_POWERS_PER_PP_BASE` (64): 100/64 = 1 PP at Googol, then 100/32 = 3, 6, 12, 25, 50, 100 after
Compression levels 1–6 (`prestigeDoublePpLevel`; cost `10^(level+1)` PP via `buyPrestigeDoublePp`), then PP-per-power doubles
per level (level 7 = 200). `purgeGame` adds newly-awarded points on top of any already-unspent balance.

Until Overflow mode is unlocked, reaching `PURGE_THRESHOLD` freezes production until Prestige
(`isProductionFrozen`). `isOverflowModeUnlocked` becomes true once Auto Purge is bought and its
interval is upgraded to `OVERFLOW_MODE_MAX_INTERVAL_SECONDS` (1 s) or faster — production then
continues past 1 Googol Bytes and Prestige is voluntary to claim accumulated PP. The latch is stored
permanently on `purge.unboundedUnlocked` (set by `purgeGame`/`eraGame` once the condition holds;
never cleared by Reboot — full save Reset only). No Purge-count grandfathering: only the interval condition latches it.

### Daily challenges (epic #1062)

`src/game/dailyChallenges.js`. Three **Sprints** (player label, formerly Trials; code keeps "daily"/`Trial`): Daily 10 min per UTC date, Weekly 1 h per ISO week (UTC, Monday start), Monthly 10 h per UTC month. Results/definitions are keyed by period id (`getPeriodId`: `YYYY-MM-DD` / `YYYY-Www` / `YYYY-MM`, never colliding), so one `results` map holds all three. **Rewards** (no points; once per `(period, format)` win, paid by `reconcileDaily`, paid set `daily.rewarded`): Daily → 1 unit of the highest automated Power tier (tier 1 when none, `getRewardTier`), Weekly → 1 unit one tier higher, Monthly → permanent +10% Factory speed. Booster rewards store first. A full tier spends the reward via the shared Default Boost (Eco until changed); a full lane defers payment without losing the receipt. **Streak:** `getDailyStreak` = +1 per Daily won, −10 per missed Daily (floor 0, counted from the first win), repaired dates (`repairDailyStreak`: the open run of consecutive missed days is repaired all at once or not at all, for 1 + 2 + … + n Checkpoints — a 4-day gap costs 10 — and only until the next Daily is won; `DAILY_STREAK_FORFEIT_DAYS` 10 missed in a row forfeit the streak for good: no repair, the next win starts a new streak) neutral, in-progress date pending; main-game speed ×(1 + `DAILY_STREAK_BONUS_PER_DAY` 0.01 × streak + `DAILY_CHECKPOINT_BONUS` 0.02 × unspent checkpoints + 0.10 × Monthly speed wins) via `getDailyStreakMultiplier` (uncapped; runs never receive it). **Checkpoints from streaks:** `DAILY_STREAK_CHECKPOINT_RUN` (10) unbroken Dailies won earn one (`getDailyStreak` `run`/`milestones`); ANY missed date, repaired or not, restarts the count, as does earning one. Earned ones pay immediately (`daily.streakPaid`); legacy Monthly Checkpoints remain spendable. Each definition is derived on the device from `(periodId, formatId, DAILY_GENERATOR_VERSION)` with a seeded PRNG and memoised (generation simulates; ~130–180 ms per definition). A run is an isolated Factory-only game; it is won when its objective metric reaches `def.objective.target` — at a step for the amount objectives, or at the purchase / Overclock itself for the level ones (`playDailyRun` settles after the action).

**Auto-pause (per Sprint, default off).** In the Arena, open a Sprint's details and turn on its Auto-pause to pause that Sprint’s clock and Factory when you leave its run, including when the app is in the background. The tile says **Resume** when paused and **Continue** when running. At its Daily, Weekly or Monthly UTC reset, an unfinished Sprint automatically resumes without counting the paused time, and can no longer be paused or restarted. Finish it, or forfeit it to open the new Sprint immediately.

Each definition has these seeded parts (plus its automations, below):

1. **Modified conditions** — `modifierCount` (1–2) distinct levers from `DAILY_MODIFIER_POOL` (`production` ×0.25/0.5/2/4, `clockSpeedPower` ^0.5/0.75/1.5/2, `scaleUpPower` ^0.5/0.75/1.5/2, `costMultiplier` ×0.1/0.5/5/25). They are the same run-wide levers Factory challenges use: the run's game carries them as `runLevers`, which `engine.js`'s `getChallengeLever` reads when no Factory challenge is active (the main save never has that field). `def.conditions` holds the player-facing labels.
2. **Seeded progress** — the sweeping bot plays a seeded warm-up (`warmupSeconds` per format: 4–6 h / 2–4 h / 0–1 h, in 30 s steps) under those conditions and with the run's automations, and the run starts from the state right after the warm-up's **last Scale Up / Overclock** (the fresh state if it never reset). The multipliers built so far are kept, the ladder is fresh and nothing produces yet, `def.headStart` = `{ scaleUps, overclock }`. **Seeded starting balance** — `def.startBytes` = a seeded `DAILY_START_MANTISSAS` value (1, 2 or 5) × a seeded power of ten from the format's `startExponent` range (10^3–10^9 for 10 min and 1 h, 10^3–10^8 for 10 h), so 1,000 B up to 5e9 B; it is granted again by every Scale Up / Overclock / Restage inside the run, and the warm-up plays with it too.
3. **Seeded objective with a calculated target** — the bot then plays the run itself while every objective metric is tracked (`run.metrics`, one number per key):

   | Kind (`DAILY_OBJECTIVE_KINDS`) | Key | Metric | Example label | Weight |
   |---|---|---|---|---|
   | `balance` | `balance` | peak balance in Bytes this run (the starting balance is counted from the start, and a reset's re-grant is measured around, so neither is progress) | Reach a balance of 1e20 B | 2 |
   | `own` | `own:<tierId>` | peak units of that tier owned this run | Own 2e16 Petabytes | 1 per tier |
   | `levels` | `levels:<tierId>` | peak completed levels of that tier this run | Complete 7 levels of Gigabytes | 1 per tier |
   | `clock` | `clock` | peak Accelerate level this run | Reach Accelerate level 15 | 2 |
   | `overclock` | `overclock` | final-tier completed level an Overclock was claimed at in this run | Overclock at 8 QB levels | 3 |

   The bot's metrics are read at half the limit and at a seeded step after it, no later than the format's `botCeilingSeconds`. An objective is *viable* when the bot advanced it between those two moments; its target is the later value — as is for the level kinds, rounded **down** to the fewest significant digits (1–4) that still exceed the half-limit value for the amount kinds (`balance`, `own`). One viable objective is drawn by weight (`def.objective` = `{ key, kind, target, label }`). So the reference bot wins in `[limit / 2, botCeilingSeconds]` by construction, whatever the objective (in practice strictly after half the limit, since the target exceeds the half-limit value):

| Format | Limit | Step | Bot must win in |
|--------|-------|------|-----------------|
| 10 min | 600 s | 1 s | 5 min – 9 min |
| 1 h | 3,600 s | 5 s | 30 min – 50 min |
| 10 h | 36,000 s | 120 s | 5 h – 8 h |

The ceilings and the bot's time are internal (`getDailyChallengeValidation`, never stored in a definition or shown to players).

**Automations per format** (`DAILY_AUTOMATIONS`: the engine's own tier autobuyers, tier tickspeed autobuyers, Auto Accelerate / Scale Up / Restage / Overclock, at their base intervals; `def.automations` lists the keys a run has; all on at the start except a format's `startPaused` ones):

| Format | `automations` | The run has | Reference bot |
|--------|---------------|-------------|---------------|
| 10 min | `mix` | a seeded subset — Kilobytes autobuyer always, each other tier autobuyer 65%, the tickspeed autobuyers as a block 50%, each global one 50%; never all of them | sweeps every step |
| 1 h | `buying` | every tier autobuyer + Auto Accelerate; tickspeed, Scale Up, Restage and Overclock are manual | sweeps every step |
| 10 h | `all` | everything; Auto Scale Up / Restage / Overclock start **paused** (`startPaused`) | acts only at check-ins (`checkInSeconds` 12,600 = 3.5 h: at 0, 3.5 h and 7 h) |

A soft reset fired by an automation re-grants the starting balance just like a manual one (`settleGame` detects any reset by `getResetSignature`), and an Overclock claimed by Auto Overclock counts for the Overclock objective. The run header has a switch per automation the run has (`playDailyRun(…, 'automation', { key, enabled })`).

**Reference bot.** *Sweep* (`DAILY_BOT_ACTION_ORDER`): takes everything on offer — Accelerate, tiers top-down, Scale Up, Overclock — until nothing changes; per-tier tickspeed and Restage are left alone. In the 10-minute and 1-hour formats it sweeps before every step. *Check-in plans* (10 h, `DAILY_CHECK_IN_PLANS`): the bot only releases (switches on) or holds (switches off) the reset automations at check-ins; each of the seven whole-run plans (release all three at the start; release Scale Up + Restage and never / at 3.5 h / at 7 h Overclock; release all then hold Overclock from 3.5 h, or hold Scale Up and Overclock from 7 h; release Overclock + Restage only) is simulated once with every metric tracked, and an objective takes the plan that leaves it highest. `getDailyChallengeValidation().plan` is that plan as `[{ step, actions }]`.

**Band — discard and regenerate.** The reference bot's winning time must lie in 5–9 min / 30–50 min / 5–8 h (`[limit / 2, botCeilingSeconds]`). The target is built to land there, and `buildDailyCandidate` also checks the simulated time explicitly: a candidate outside the band is discarded and the next attempt generated.

**An untouched run achieves nothing.** The target must exceed what a run nobody touches (automations only, as they start) reaches by the full limit — in every format. That is why the 10-hour run's reset automations start paused: with everything running, an untouched run was near-optimal and got two more hours than the bot's ceiling, so on 56 of 60 days nothing the player did mattered.

**Peaks survive automatic resets.** Metrics are read from `game.runPeaks` (highest balance, owned units, purchase levels and Accelerate level; `engine.js` `mergeRunPeaks`). Inside `tickGame` the peaks are sampled from the state just before Auto Restage / Scale Up / Overclock run, so a level or amount an autobuyer reached still counts when a reset wiped it in the same step; `dailyChallenges.js` raises them again after every step and action, before a reset's re-grant. A run starts with fresh peaks taken from its starting state, so nothing reached in the warm-up counts; the starting balance is the first balance peak, but it is never progress because an untouched run holds at least that much. The main save never has `runPeaks`.

**Independent of the player.** A definition and its starting state depend only on (period id, format, generator version). Nothing is read from the main save — no Purge count, Purge Points, speed bonus, automation unlocks or intervals — so every player gets the same challenge on the same footing (asserted in `dailyChallenges.test.js`). The only tie to the main game is the unlock (first Purge).

**Stepping:** a run advances only in whole `stepSeconds`, live (`tickDailyRuns`, remainder carried) and in the simulation alike, so live play of the same actions reproduces the simulated time exactly (asserted in `dailyChallenges.test.js`, by sweeping or by replaying the plan). **Run UI and actions:** a run is played on the Factory page component itself (`MainPage`, fed the run's game and actions that route to `playDailyRun`), so it offers every Factory action — `RUN_ACTIONS`: `buyTier`, `tierTickspeed`, `clockSpeed`, `scaleUp`, `overclock`, `restage`, `automation`. Purge does nothing in a run, and the page's pinned progress bar shows the run's objective instead of Purge (`game.goal`, an optional `{ percent, label, ariaLabel }` on MainPage's `game` prop).

**Rejection:** a candidate is dropped when no objective is viable (the bot's progress stalled after a soft reset) or the bot's balance passes `DAILY_MAX_TARGET_BYTES` (1e80 — clear of the Purge freeze); the next attempt index is folded into the seed, up to `DAILY_MAX_GENERATION_ATTEMPTS` (8), then a fixed fallback (no modifiers, no head start, no automations, 10,000 B, the first viable objective in list order read at the ceiling, sweeping bot) is used.

**Progress:** `getRunProgress` = `log10(value) / log10(target)` for the amount objectives, `value / target` for the level ones (display only — a run is *won* on reaching the target, else *expired* at the limit). A stored run whose `generatorVersion` differs from the current one is dropped without a result.

**Sweep:** `node scripts/simulate-daily-challenges.mjs --days 60` (exit 1 if any definition is out of band; `--date YYYY-MM-DD` prints one day's definitions and validation records). 60 dates from 2026-11-16: all in band; fallbacks 0 / 0 / 2; bot medians 5.9 min / 37 min / 6.3 h; about 130–180 ms per definition.

#### Implementation summary (moved from src/CLAUDE.md)

State `daily` (`runs[formatId]`, `results[periodId][formatId]`) survives every reset but a full Reset; logic in `src/game/dailyChallenges.js` (`generateDailyChallenge`/`getDailyChallengeValidation(periodId, formatId)`, `startDailyRun`/`restartDailyRun(formatId, nowMs)`, `forfeitDailyRun(formatId)`, `tickDailyRuns(nowMs)`, `playDailyRun(formatId, actionName, arg, nowMs)`, `getDailyStreak(state, nowMs)`/`repairDailyStreak(nowMs)`, `getPeriodId`/`getMsUntilNextPeriod(formatId, nowMs)`; none reads the clock itself). Three **Sprints** (player label, formerly Trials; code identifiers keep `daily`/`Trial`), one per cadence (`DAILY_FORMATS[].cadence`): Daily 10 min (period id = UTC date), Weekly 1 h (ISO week `YYYY-Www`, Monday start), Monthly 10 h (`YYYY-MM`); a definition's `dateId` holds its period id. Wins pay rewards, once per (period, format) (`DAILY_REWARDS`, `reconcileDaily`, paid set `daily.rewarded`; a booster reward's tier is fixed when the win is first seen, `daily.rewardTiers`, so a waiting reward never pays a later tier; saves from before Trial rewards get no retroactive booster pay — `mergeState` marks their old Daily/Weekly wins paid): Daily → 1 unit of the highest automated Power tier (`getHighestAutomatedComputeTier`, tier 1 when none; `getRewardTier`), Weekly → 1 unit one tier higher, Monthly → permanent +10% Factory speed. Daily and Weekly boosters store first, otherwise spend using the Default Boost. When both are full, the pending reward retries without requiring player input. There are no Trial points. Streak (`getDailyStreak`): +1 per Daily won, −10 per missed Daily (floor 0, from the first win), `daily.repairs` dates neutral (`repairDailyStreak(nowMs)`: the open run of consecutive missed days is repaired ALL at once or not at all, for 1 + 2 + … + n Checkpoints — a 4-day gap costs 10 — and only until the next Daily is won (`getDailyStreak` `repair`); `DAILY_STREAK_FORFEIT_DAYS` (10) missed in a row forfeit the streak for good, no repair, the next win starts anew; `actions.dailyRepair()`); a date with a run in progress is pending. `DAILY_STREAK_CHECKPOINT_RUN` (10) unbroken Dailies won earn a Checkpoint (`run`/`milestones`; any missed date, even repaired, restarts the count) paid immediately (`daily.streakPaid`), with a receipt on the tenth Daily win. Snapshots `daily.streak`/`daily.checkpoints` feed main-game speed ×(1 + 0.01 × streak + 0.02 × unspent checkpoints + 0.10 × Monthly speed wins) (`getDailyStreakMultiplier`, a `tickGameCore` factor beside the star bonus; runs never get it; offline catch-up refreshes the snapshot first via `tickDailyRuns`). Seeded by period + format + `DAILY_GENERATOR_VERSION` (bump it whenever generator data, the reference bot, or engine behavior it simulates changes — an engine diff can silently invalidate every definition), each with `DAILY_MODIFIER_POOL` levers (run game's `runLevers`, read by `getChallengeLever`), seeded progress, a seeded `startBytes`, real engine automations (`DAILY_AUTOMATIONS`) and a seeded objective (`DAILY_OBJECTIVE_KINDS`, tracked in `run.metrics` from `runPeaks`) whose target is calculated from a reference bot. A run is an isolated Factory-only game played on the real Factory page (`SprintsTab`'s `RunView` renders `MainPage` with the run's game; actions → `actions.dailyPlay`). Hard rules: the bot's time must land in 5–9 min / 30–50 min / 5–8 h or the candidate is discarded; a definition reads nothing from the main save; an untouched run does not reach the target. Sweep: `scripts/simulate-daily-challenges.mjs`. Behind `DAILY_CHALLENGES_FEATURE` + first Purge; UI = the Arena destination (`pages/ArenaPage`, page id `'arena'`, shown once `isDailyChallengesAvailable`; `SprintsTab.jsx`); tiles show cadence, duration and the next reset plus available reward, live progress/time with Resume when paused or Continue when running, or the settled outcome and best time; an unopened tile's Open button pulses until opened for the current period (per-device `tens_sprints_opened`, `game/sprintOpenedStorage.js`); rewards read `🎁 1 <reward>`; the header reads `🔥 Streak n (+x% speed)` and, with unspent Checkpoints, their own `(+y% speed)`; a settled tile also offers ↻ Replay (confirm-guarded for the Monthly); Open/Details presents the objective, conditions, reward and state-appropriate actions (Start/Replay, or confirm-guarded Restart/Forfeit). The live Factory header opens the same sheet; `getDailyAttentionCount(state, nowMs)` contributes one routine Arena nav action per unattempted current Sprint. Running Sprints, optional replays, and automatic rewards do not count. Deferred: server time, fetched definitions, server-confirmed results, Antimatter, leaderboards (#1063–#1072). Detail: `docs/ECONOMY_REFERENCE.md` "Daily challenges".

### Hackathon ladder (epic #1374, engine and problem runs)

`src/game/hackathon.js` (pure; time-dependent functions take `nowMs`), behind `HACKATHON_FEATURE` (off until problems and UI ship) + `isDailyChallengesAvailable`. The hook gates the competitive clock, actions and reporting to supported actual native builds: web/PWA, including web Dev Mode, cannot participate and any existing records are preserved unchanged. Solo Sprints remain available on web. Constants in `layers.js`: `HACKATHON_LEVELS` 10, `HACKATHON_GROUP_SIZE` 100, `HACKATHON_PROBLEMS_PER_WEEK` 7, `HACKATHON_POINTS_AT_REFERENCE` 100, `HACKATHON_PRACTICE_MIN_LEVEL` 8, `HACKATHON_PRACTICE_PER_WEEK` 5, `HACKATHON_SKILL_SPAN_DECADES` 0.4, `HACKATHON_RIVAL_JITTER` 0.02 (log10 units: ×10^±0.02 ≈ ±4.7%), `HACKATHON_RESULT_HISTORY_WEEKS` 10, `HACKATHON_PROBLEM_FORMAT_ID` `'10m'`.

- **Levels 0–10** (maintainer, 2026-12-05): every player starts at **level 0** (`clampLevel` range 0–10). `getWeekMove(level, points, weekId)` settles a week: no score (0 points) drops any level to 0; a scoring week lifts level 0 to 1 (every scorer qualifies, unranked) and moves levels 1+ by rank in the group, floored at 1. With `HACKATHON_RIVALS` off the 99 rivals score 0 (maintainer: the player only gains), so any score ranks 1st and moves up a level (L10 stays). `rank` is null for an empty week and for level 0.
- **Rival movement** (`getMovementBands(level)`, `getLevelAfterRank(level, rank)`; levels 1–10 only, `rivalLevel`): at level n the top (10 − n) × 10 move up, the bottom (n − 1) × 10 move down, the middle 10 stay (group of 100). L1 has no down band, L10 no up band. One level per week at most.
- **Problems**: one per UTC day (`getTodayProblemId(nowMs)`), playable only on its day — no catch-up; a day's unused attempts lapse at midnight, and a run still going at midnight ends there and is scored as it stands. `seenDay` (the latest UTC day seen, set by `tickHackathon`) is a high-water mark: a clock set back can't reopen an earlier day's problem for an attempt or Practice. `getAttemptsAllowed(level)` = 11 − level per problem (11 at L0, 10 at L1 … 1 at L10); the best attempt counts.
- **Practice** (from level 8): `getPracticeLeft(state, nowMs)` = 5 per ISO week (`practice: { weekId, used }`; unused runs lapse at the weekly reset), `startHackathonPractice(nowMs)` spends one; Practice records nothing and never affects the ladder.
- **Score**: an attempt scores `getAttemptPoints(effectiveSeconds, referenceSeconds)` = 100 × reference-bot time / effective time (`getEffectiveSeconds`: the winning time, or for an unfinished run `limitSeconds / progress`, with progress measured from the run's own start — never extrapolated from the time played, so ending early never pays and any unfinished run scores below a win; none = 0 points). The week's score (`getWeekPoints`) is the sum of each problem's best; an unplayed problem adds 0.
- **Problem runs**: `getHackathonProblem(dateId)` = the Daily Sprint generator (`HACKATHON_PROBLEM_FORMAT_ID`: 10 minutes, 1 s steps) seeded in the `'hackathon'` namespace (`generateNamespacedChallenge`), so `{ def, startGame, referenceSeconds = validation.botSeconds }`. The same problem at every level (difficulty comes from the rivals); Practice plays the exact same problem. One run at a time in `hackathon.run` (a tracked run from `dailyChallenges.js` — `createTrackedRun`/`advanceTrackedRun`/`playTrackedRun` — plus `problemId`, `practice`, `startValue`, `referenceSeconds`). `startHackathonRun(nowMs, { practice })` spends an attempt (or Practice run) on today's problem; `playHackathonRun(actionName, arg, nowMs)` takes the Sprint run actions; `finishHackathonRun(nowMs)` ends it now. `getHackathonReferenceSeconds(state, problemId)` = the reference bot's winning time, visible to every joined player (the same at every level; null when unavailable or not joined). A run also ends on winning, at its limit, or at the end of its UTC day; an attempt then records `getHackathonRunPoints(run)` on its own problem (timestamp clamped into its day on both sides, so a clock set back or forward can't lose it), Practice records nothing, and `lastRun` = `{ problemId, practice, won, seconds, points }`. A run from another `DAILY_GENERATOR_VERSION` is dropped (the attempt stays spent). **Time sync** (maintainer): every start, attempt or Practice, needs a fresh sync with the game's host. `services/timeSync` `syncTime()` sends an uncached HEAD to `SITE_URL` through `CapacitorHttp` in the native app, and reads the `Date` header to get `{ ok, offsetMs }`, or `{ ok: false, reason: 'offline' | 'timeout' | 'invalid' }` after a 5 s timeout. `recordHackathonTimeSync(offsetMs, syncedAtMs)` stores `clock: { offsetMs, syncedAt }`. `startHackathonRun` requires `hasFreshTimeSync` (within `HACKATHON_TIME_SYNC_MAX_AGE_MS`, 60 s) and uses it up, even when the start is then refused (a run already active, nothing left to spend). Only the start is pinned to host time: a device-clock change during a live run still moves it. The hook keeps the offset of this session's last successful sync and runs `tickHackathon`, play and finish only once it has one (device time + that offset); until then the Hackathon clock waits. It syncs in the background once `needsHackathonClock(state)` (available, or joined) holds, retrying every 60 s, and drops the offset to re-sync whenever the device clock jumps more than 5 s against the monotonic clock (`performance.now()`) between ticks. So a device clock that is ahead at launch, or moved later in one step, can't advance the `seenDay`/`settledAt` high-water marks. Known gaps (rare, need deliberate tooling): many sub-5 s steps add up undetected, and a jump during an in-flight sync skews that sync by half the jump. The stored `clock.offsetMs` is informational; the hook ticks on its session offset. `actions.hackathonStart` captures the save (slot, Dev Mode, Sandbox fork, and a generation bumped by every wholesale state replacement: reset, slot erase, import, cloud apply, Dev state load) before syncing and resolves `{ ok: false, reason: 'save_changed' }` without starting if it changed meanwhile. A load keeps a sane offset but never the sync. `actions.hackathonStart` is async: it first needs the platform’s Game Center or Play Games account (`ensureArenaAccount`, a sign-in that gives up after `SIGN_IN_TIMEOUT_MS`; without one it resolves `{ ok: false, reason: 'account_required' }` before syncing; Dev Mode is not exempt), then syncs, then starts, and resolves to the sync result (`'save_changed'` if the save changed during either wait). `tickHackathon(nowMs)` = join → advance/end the run → settle, so a Sunday-night run is recorded before its week settles; the hook calls it every second (`useIncrementalGame`, beside the Sprints' clock) and exposes `actions.hackathonStart({ practice })`/`hackathonPlay(actionName, arg)`/`hackathonFinish()`.
- **Stationary share** (`getStationaryShare(n)`): C(9, n − 1)/512 — the balance point of the rule (flow up from n equals flow down from n + 1). `getLevelSkillBand(n)` = the cumulative shares below and through n, so higher levels draw stronger rivals.
- **Rivals** (behind `HACKATHON_RIVALS`, **off** — maintainer 2026-12-05: kept for later, not used; with them off the rivals score 0; a loaded `rank: null` stays null) (`getRivalPoints(weekId, level)`): 99 week totals, sorted best first, deterministic per (week, level). Quantiles are stratified evenly over the level's band; a rival's time multiplier is `getSkillTimeMultiplier(q)` = 10^(0.4 × (½ − q)) (median = the reference bot; 0.63×–1.58× its time), and each of its 7 problems scores 100 / (multiplier × seeded 10^(±0.02)). `getPlayerRank`: 1 + rivals with strictly more points (the player wins ties).
- **Weeks**: ISO, Monday 00:00 UTC (`getWeekId`, `getWeekStartMs`, `getMsUntilNextWeek`) — the Weekly Sprint's boundary.
- **State** `hackathon` = `{ level, joinedWeek, joinedAt, settledAt, problems: { [dateId]: { attempts, bestPoints } }, practice: { weekId, used }, results: { [weekId]: { level, rank, outcome, points } }, run, lastRun, seenDay, clock }` (`normalizeHackathonState` drops a structurally unplayable `run`, and on load drops week instants outside 2020–2100 and snaps them to week starts; survives every reset but a full Reset). `joinHackathon(nowMs)` joins at L0 in the current week (an unjoined save normalizes to L0); `startHackathonAttempt(problemId, nowMs)` spends an attempt (refused while a past week is unsettled, for any problem but today's, or with none left); `recordHackathonAttempt(problemId, points, nowMs)` keeps the best finite score, today's problem only; `settleHackathon(nowMs)` settles every finished week since `settledAt` in order (an empty week = 0 points → level 0), drops settled problems, prunes results to 10 weeks, jumps a gap of more than 20 weeks exactly (level 0: every skipped week was empty), and treats `settledAt` as a high-water mark: after a clock rollback nothing settles, and attempts stay refused, until the clock passes it again; a week already in `results` is never settled twice.

### Challenge mode (epic #1037, engine slice #1038)

**F1 for help.** F1 Half Duplex teaches the first clear in the regular Factory. A small, contextual
hint starts with Foundry supplying Kilobytes, points out Scale Up and Megabytes, and returns when Purge
can finish the run. Other challenges and F1 replays do not show the guide. The F1 rules, Googol
target, rewards, and existing achievement unlocks are unchanged.

### Achievements (epic #1046, basic slice)

Registry in `layers.js`: `ACHIEVEMENT_GROUPS` (id/name/`boostArea`, unused), `ACHIEVEMENT_DEFINITIONS` (id, name, group, `short` requirement, `shortBonus` reward (mandatory — test-enforced, with a shrinking list of ids still awaiting a reward), data `condition`, `secret`, `platformDependent`; optional `trigger` (long requirement), `bonus` (full reward), `details` (Manual-only fine print, reached from the row's ⓘ; texts stay ≤ 48 characters, nuance goes here) — the ⓘ shows only once the Manual's Achievements topic is revealed (`storageUnlocked`), `rewardReplaces` (a kind shared by series levels whose reward replaces the previous one, e.g. Reclamation's `diskStep`; display-only), `progressLabel` (e.g. "Best": labels the progress in the row and hides the bare badge number); `getAchievementProgress` also resolves `anyOf` through its first inner condition with progress), `ACHIEVEMENT_BY_ID`; groups First session / Foundry (5 Reclamation achievements: compact 1/3/6/8/all 10 distinct pools; I/II: plain within-pool exponent step 1% → 2%/3% (replaces, no stack); III/IV: +0.05 each to every lake's speed multiplier; V (grand): Bitrate syncs to Capacity — `getSpeedBasisBits` = Capacity, `isSpeedUpgradeArmable` false, one Upgrade does both (`isBitrateSyncedToCapacity`); level = `getReclamationLevel(intro)`) / Tier ladder / Early Factory (event-only triggers otherwise deferred) / Level power (10, +0.05 level multiplier each); Tier ladder's first step, Kilo-what? (`tier01Bought`), adds 0.1 to the 1.0 level multiplier base (`STARTER_LEVEL_MULTIPLIER_BONUS`). **`ACHIEVEMENTS_FEATURE.enabled`** (mutable; on in every build) gates detection, the More entry and the page. State `guides: { seen, catalog, openingScene?, missions? }` (Guide screens, `src/game/guides.js`) survives gameplay resets, excluding a full Reset. `missions: { active, done{id:true} }` is the once-each mission record (`src/game/missions.js`: `recordMissionShown`, `isMissionDone`); a shown mission is done once another replaces it, while Reboot and Purge (the first Purge, and each later run's Purge from 10^95 Bytes) interrupt without ending it. The optional scene exists only during the new-game prologue and is removed once acknowledged. Legacy `skipAll` is ignored. Full-screen guides are presentation-only and do not award resources or invoke gameplay actions. State `achievements: { earned{id:true}, counters{pings} }`, carried through Purge/Scale Up/Overclock/Reboot/Reformat/Flush; only a full Reset clears; `mergeState` forward-fills. `engine.js`: `isAchievementConditionMet` (at-least checks against current state), `detectAchievements` (run after every `tickGame`, `tapIntroBit` and `buyTickspeedMultiplier`; returns the same state when nothing new), `getCompletedAchievementGroups`, `isAchievementEarned`, `getAchievementProgress(state, condition)` (`{ current, target }` for counter/`clockSpeedLevel`/`tierLevel`/`poolsCompacted` with min > 1 (not the `maxFirstOverclock` record counter), Capacity as doublings from `INTRO_STARTING_CAPACITY` for `storageUnlocked`; null for one-shot events), `getAchievementReward(def)` (`bonus ?? shortBonus` or null — stars are score, not a reward), `getAchievementLongRequirement` (`trigger ?? short`), `getAchievementShortRequirement`/`getAchievementShortReward` (very short `short`/`shortBonus` forms for collapsed rows and toasts, falling back to the long text). `tapIntroBit` increments the lifetime Ping counter. Pool-reset achievements are the first functional bonuses: `intro.poolExponentBonuses[poolIndex]` records 0/1/2 permanent upgrades, each awarded by a successful `flushStoragePool` call and recognized by `intro.poolExponentBonuses` (the Reclamation achievements read it as `condition.kind = 'poolsCompacted'`). These survive Reformat, Purge and Reboot and only clear on full Reset. The first replaces that pool's 1×→10× disk-size step's gap multiplier 0.99 with 0.9; the second replaces its 10×→100× step; Quetta broke (`quettaSpent`) is the second functional bonus (it gates the last tier's level credit); Level power achievements (`levelPower1`–`10`, `condition.kind = 'tierLevel'`: each tier completes `getLevelPowerAchievementLevel` levels (5 for tiers 1–5, then 6, 7, 8, 9, 10; `purchaseLevels ≥ N+1`)) each add 0.05 to the per-level production multiplier base via `getLevelMultiplierBase` (1.0 base, 1.1 once Kilo-what? is earned, 1.6 with all ten); **Overclock step** (`overclockStep1`–`3`, group `overclockStep`) each take 1 off the Overclock step (4 → 1), via lifetime counters recorded by `overclockGame`: *Patient Overclock* (`maxFirstOverclock` ≥ `PATIENT_OVERCLOCK_ACHIEVEMENT_LEVEL` 6 — the first claim of a Purge at 6+ completed last-tier levels), *Overclock fast* (`acceleratelessOverclocks` — Purge after reaching Overclock readiness with at most ten Scale Ups in each stretch, including before Purge (Head Start counts; Accelerate is allowed)) and *Beyond Googol* (`overflowDeepOverclock` — a claim at `OVERFLOW_OVERCLOCK_ACHIEVEMENT_LEVEL` 12+ completed levels while Overflow mode/DeGoogol is unlocked). The three are strictly ordered — *Overclock fast* only counts once *Patient Overclock* is earned, and *Beyond Googol* once *Overclock fast* is — so a later one is never held without the earlier. The counters are recorded at the qualifying Overclock or Purge, so they are NOT retroactive for existing saves, and claims made inside a challenge count exactly like any other (a valid, deliberately unhinted strategy — no player-facing text may mention challenges for achievements); `mergeState` fills `accelerateBoughtThisCycle` for older saves as true when they are already mid-cycle; other achievement bonuses remain placeholders.

**Spoiler reveal (display-only):** groups carry `reveal` (a condition; null = always) and a definition may override it with its own `reveal`. `isAchievementRevealed(state, def)` is true when the achievement is earned, or its reveal condition holds and — for a later `ACHIEVEMENT_SERIES` step — the previous step is earned; otherwise the Achievements page shows only the name — also for hidden series levels and a series' "Next:" (omitted when that name is already the row's title) — never the requirement/reward/progress (a `secret` one still reads `???` for the name). Reveals must latch, so per-cycle facts are OR-ed with the earned achievement recording them via the display-only condition kinds `anyOf` (`conditions`) and `achievementEarned` (`id`); also `computeFlopsPageUnlocked` and `rebootReached` (`era.count > 0` ∨ eligible ∨ Overflow mode). Detection never reads reveals. The Achievements page lists a whole group only once its `reveal` holds or any member is revealed/earned (so unreached layers leak no group or achievement names, and the star total counts visible groups only). The Manual reuses the same grammar (`MANUAL_SECTION_REVEALS` in `InfoPage`).

**Effect rewards (#1349, PR 1 of 8):** a definition's `effect: { kind, value }` feeds `getAchievementEffect(state, kind)` = `ACHIEVEMENT_EFFECT_KINDS[kind].base` improved by each earned matching effect (`combine` 'min' or 'max', so a replacing series keeps its best step); derived from `achievements.earned`, no save field. Trial runs (`state.runLevers`) and `ACHIEVEMENTS_FEATURE` off read the base (maintainer decision: Trials ignore achievement rewards). Live kinds: `pingDecay` — base `FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND` 1 %/s, Ping of Death 0.5 (`PING_OF_DEATH_DECAY_RATE`; Hello, World unlocks the Byte Generator without modifying Ping decay), read by `tickFillMultiplierDecay` for the Data Stream and every pool; `pingTap` — base `FILL_MULTIPLIER_TAP_BONUS_PERCENT` 5, Press any key (third Ping step, `PRESS_ANY_KEY_PINGS` 1024 Pings) 10 (`PING_ACHIEVEMENT_TAP_BONUS_PERCENT`; the 100% cap is unchanged), read by `tapIntroBit` and `tapPoolBuffer`. These Ping values are QoL (the bot taps at the cap), so no sim re-run.
**Secrets → reward carriers (#1349):** Remind me later, Look ma, no hands, Oh, it's still a clicker game! and Kernel panic are secrets in the Dark web group (fictional reward text, no star). Their planned rewards ride on Hibernate (24 h in one real absence; `longestSleepHours` from `applyOfflineProgress`, also used by Nap at 4 h, Siesta at 8 h, and Sweet Dreams at 16 h), DevOps (`allGlobalAutomations`), Press any key (above) and Broadband (`BROADBAND_REFORMATS` 5 Reformats); Hibernate, DevOps and Broadband rewards land in later #1349 PRs.

**Star bonus:** each star adds `ACHIEVEMENT_STAR_PRODUCTION_BONUS` (0.01) to production, additively (`getAchievementProductionMultiplier` = 1 + 0.01 × stars, a factor of `tickGameCore`'s multiplier beside the Purge-count and playtime bonuses; also applies in challenges). **#1051 slice (effect-free apart from stars):** groups `power`, `firstPurge`, `latePurge`, `reboot` (`boostArea` `power`/`purgePoints`/`purgePoints`/`kernels`). Triggers: Power user = Power page unlocked; Batteries included = a Battery (or any higher compute entity) exists; Turbo button = first `burst` Boost; Stack Overflow = a lane reaching `COMPUTE_BOOST_MAX_STACKS` queued boosts; Cold fusion = a Fusion exists. Lifetime Purges = max(`counters.purges`, `purge.count`); Just Googol it = money ≥ `PURGE_THRESHOLD` or any Purge/Reboot; Remind me later = a Purge available and unclaimed for strictly more than `REMIND_ME_LATER_SECONDS` (one hour) of uninterrupted visible play. After DeGoogoled the window restarts at 10% or more growth in the projected award, using the claim formula `getPrestigePointsAwarded` and the payout at the start of the current window. It tracks pending PP rather than banked PP. The window is cleared on session reload, while hidden or offline, and when the Purge ceases to be available. Challenge completions are excluded. Previously earned flags carry forward; Look ma, no hands = a counted Purge while `manualPurchaseThisCycle` is false (manual tier Buys only; Accelerate etc. do not mark it; not yet verified that a full cycle can finish on autobuyers alone); Oh, it's still a clicker game! = a Ping with every tier autobuyer unlocked; Zip bomb = `getPrestigePowersPerPp` ≤ 1; while (true) = Auto-Purge owned at ≤ `OVERFLOW_MODE_MAX_INTERVAL_SECONDS`; It's not a bug = Overflow mode and money ≥ `PURGE_THRESHOLD`; The cloud is just someone else's computer = `computeFlops.owned.flop10` ≥ 1 (Supercloud read as the last Flops tier). Reboot: Kernels counted at each Reboot (`getEonsAwarded`), Kernel panic = two Reboots within `KERNEL_PANIC_WINDOW_SECONDS` of `activePlaySeconds`. Not yet registered: the Storage and Data Lakes group (Cloud Nine's "9/9/9" and the Hot swap / Great Lakes engine checks are unresolved). **Secrets** (group `secrets`, reveal `secretsEarned` ≥ 1, so listed only once one is earned; display-only fictional rewards): RTFM = counter `manualLinks` ≥ 1, bumped by `withManualLinkOpened` when an achievement's ⓘ opens the Manual. Secret achievements earn no stars (`getAchievementGroupStars` skips `secret` defs). UI-fed via the hook's `recordEasterEgg` → `withEasterEggCounter` (session tallies reset on a state replacement): Dark mode enjoyer = `themeSwitches` ≥ `SECRET_THEME_SWITCHES` (10) in one session; Flashbang = light theme chosen in `SECRET_FLASHBANG_HOURS` [22, 6); Night owl = local hour in `SECRET_NIGHT_OWL_HOURS` [2, 4); Web crawler = every AppNav destination except Dev Mode in one session; 402 Payment Required = `SECRET_PAYMENT_REQUIRED_TAPS` (10) taps on a disabled Buy in one session; Are you sure? [y/N] = a cancelled confirmation; Ctrl+Alt+Del = Task Manager opened; I have read and agree to the Terms = back within `SECRET_TERMS_SKIM_MS` (3 s) of opening the Terms. Secrets may read the device clock (no reward). 404 Not Found = activating the fictional onion address on the Dark Web (`darkWebAddressTapped`); it displays an inline 404 without navigating or making a network request. The Code Is a Lie = tapping Cheat Codes under Manual → Overview → Troubleshooting (`manualCheatCodesOpened`), which reports “No cheat codes found.” without changing settings. Old 404 unlocks are retained; the old counter grants no new achievement. Onion routing = `secretsEarned` ≥ `SECRET_ONION_LAYERS` (10) — the ten other secrets. `mergeState` seeds `counters.kernelsEarned` from the Kernel balance at load (legacy saves), so spending Kernels first cannot lower the lifetime count.

Registry in `layers.js`: `CHALLENGE_DEFINITIONS` (id/short code, `layer`, `target`, `codename`, `automation: {kind: 'global'|'tierAutobuyer'|'tierTickspeed', key}`, `effect`, `rule`, `goal`), `CHALLENGE_BY_ID`; this slice defines F21–F25 (`SCOPE_CREEP_PURGE_GOAL` = 10^120 Bytes in Bits, retuned by #1043). Every definition may carry `levers` (run-wide, active only in that challenge): `production` × all tier output, `clockSpeedPower` / `scaleUpPower` raise the Accelerate / per-tier Scale Up multiplier to a power (<1 weakens), `costMultiplier` × every Factory tier purchase's cost (the Foundry's automatic Kilobytes conversion, `getIntroKilobyteConversionCost`, is deliberately not repriced; `getChallengeLever`/`getChallengeProductionMultiplier`/`getChallengeClockSpeedMultiplier`/`getScaleUpStepMultiplier` in `engine.js` / `engine/challenges.js`, shared with MainPage's previews; `describeLevers` appends them to `rule`). Per-challenge values: F1 clock 0.85; F2 scaleUp 0.9; F3 cost ×3; F4 clock 0.85; F6 scaleUp 2, clock 1.5 (6 tiers); F7 cost ×3; F9 scaleUp 0.85; F11 clock 0.4; F12 scaleUp 0.75; F13 cost ×10; F14 scaleUp 0.65 + cost ×3; F15 clock 0.75 + cost ×10; F16 cost ×20; F17 production ×0.5 + clock 0.75; F18 scaleUp 0.6; F19 clock 0.25; F20 production ×0.5 + scaleUp 0.75 + cost ×3; F23 cost ×250; F21 cost ×30; F24 scaleUp 0.5 + clock 0.5 + cost ×40; F25 clock 0.5 + cost ×30; F5/F8/F10/F22 none. F5 Hard Refresh clears owned Petabytes and their resource count every 10 seconds of active challenge time (including offline replay). Production credit is floored, so `production` < 1 rounds a single owned unit down to 0 per delivery (as F1 already did for Kilobytes). Balance targets (#1043 sim, `scripts/simulate-challenges.mjs`): challenge run 1×–2× a normal run for F1–F10, 2×–10× for F11–F20, 10×–100× for F21–F25; `ADDRESS_SPACE_TIER_COUNT` = 6 (Exabytes is the top tier; with `scaleUpPower` 2 and `clockSpeedPower` 1.5). F9 Bit Rot: `getBitRotCorruption` divides by `BIT_ROT_DISK_RELIEF` (10) per Disk ladder size unlocked beyond the first (`getUnlockedDiskSteps`, which survives Foundry resets), a deliberately unmentioned dependency on the Foundry — at the first size (cap 1e6) the bot never completes, from the second size on it completes, but at 0.67× on the sim career (under its 1×–2× band; see the balance table below); Scale Up/Overclock restart the grace period (`restartBitRotGrace`). `scripts/simulate-challenges.mjs --foundry-step K` seeds a Foundry at ladder size K. **`LIVE_CHALLENGE_IDS`** (a Set; all 25 live) is the only rollout switch: a challenge gates upgrades and can be entered only while live; an active-but-not-live id is ignored. State `challenges: { active, activeSeconds, completed{id:true}, bestSeconds{id}, enteredCount, exitedCount }` — completions/best times/counts survive Purge and Reboot; `eraGame` clears `active`; Scale Up/Overclock/Reformat keep it; a full Reset clears all.

Engine: `getActiveChallenge`, `isChallengeCompleted`, `isChallengeUnlocked` (target automation owned AND `purge.count` ≥ `getChallengeUnlockPurges(def)` = `CHALLENGE_UNLOCK_PURGE_MULTIPLIER` (5) × the automation's unlock Purge — F1 at 5 … F10 at 50, F11 at 55 … F20 at 100, F21 at 40 … F25 at 640; a completed or active challenge stays unlocked, e.g. after Reboot resets `purge.count`), `getPurgeGoalBits` (active goal or `PURGE_THRESHOLD`; used by `isProductionFrozen`, `purgeGame`, the Overflow-mode auto-Purge branch and MainPage's `canPurge`), `enterChallenge(id)`/`exitChallenge` (start a separate Factory cycle or restore the paused cycle; no PP/Purge count/System-log entry; invalid calls return the same state), `autoCompleteChallenges` (run from `storage.js` `mergeState` on every load: any live challenge whose automation holds a speed level is marked completed, no best time). `purgeGame` at the goal inside a challenge records completion + best time and clears `active`; the first completion awards the ordinary PP/count/history; a repeat awards no PP/count. Either completion restores the paused Factory cycle. The first genuine repeat win earns Broken Pencil (one normal achievement star, no PP); a prior timed win is required, so a grandfathered completion alone does not count. Its separate Factory Challenges group has no completion bonus and leaves the Late Purge group unchanged. `tickGame` wraps `tickGameCore` to advance `activeSeconds` (so offline replay counts). **Gate:** `buyAutobuyerIntervalUpgrade`, `buyTierTickspeedIntervalUpgrade`, `buyAutomationIntervalUpgrade` return the same state while the target automation has a live, uncompleted challenge (costs unchanged). **Rules:** F21 `clockSpeedDisabled` (`buyGlobalTickspeedMultiplier` no-op; `getEffectiveTierTickSpeedSeconds` ignores Accelerate + Overclock), F22 `scaleUpNoDoubling` (`getTierScaleUpMultiplier` = 1), F23 `restageDisabled` (`consumeXpForLastTierTickspeed` no-op), F24 `overclockDisabled` (`overclockGame` no-op), F25 `raisedGoal`. Hook actions: `actions.enterChallenge(id)`, `actions.exitChallenge()`. UI: `pages/ChallengesPage/FactoryTab.jsx` (the Challenges page + `ChallengeStartDialog`), inline 🏁 start control on Global Automation rows until completed, `components/ChallengeBanner` on Factory (Exit hidden until the title is tapped; `components/ChallengeExitButton`, confirm-guarded, is shared with the Challenges page's detail panel), rule-disabled controls on MainPage get a challenge note; helpers in `game/challengeUi.js`.
Challenges achievements (group `factoryChallenges`, #1053): eight triggers use the `challengeMilestone` condition kind (`isChallengeMilestoneMet`; `check`: `entered`, `exited`, `completed` + `id`, `completedRange`, `completedAbove`, `runRefreshes`, `bitRotLoss`), read from the persisted `challenges` record so existing saves earn them on load; `enterChallenge`/`exitChallenge` run `detectAchievements`. Effects/group boost wait on #1052.

The per-save `challenges.pausedFactory` checkpoint holds Factory resources, tier levels and automation budgets, Scale Up/Overclock/Accelerate, XP, cycle clocks, cumulative Flops boost and paid Power queues/timers. It survives a reload without earning offline catch-up, and is restored once on exit or completion. Shared Foundry and career rewards remain live. Reboot discards the active Challenge and its checkpoint; older in-progress Challenges without a valid checkpoint return to a fresh cycle. The in-game unlock notice announces new live Challenges once per session and links to their list without starting one.

**Balance table (#1043, 2026-11-24, dt 10 s, 3-cycle career Foundry, achievements the career earns left on; challenge ÷ normal run):** F1 1.77, F2 1.23, F3 1.75, F4 1.09, F5 1.00, F6 1.02, F7 1.73, F8 0.99, F10 1.03, F11 1.16, F12 1.49, F13 6.85, F14 2.96, F15 7.05, F16 9.92, F17 1.98, F18 2.00, F19 1.21, F20 4.73, F21 10.97, F22 13.79, F23 85.19, F24 13.64, F25 13.55. F9 never completes on the career's minimal Foundry (one Disk size); with `--foundry-step 2`/`3` it completes at 0.67/0.62 — F9 needs a Foundry with at least two Disk ladder sizes, and even then is under its 1×–2× band (pending maintainer decision). Under-band F11/F12/F19 (and F5/F8/F10 near 1.0) left for maintainer decision.

#### Implementation summary (moved from src/CLAUDE.md)

State `achievements` (`earned`, lifetime `counters.pings`) survives every reset but a full Reset; registry `ACHIEVEMENT_GROUPS`/`ACHIEVEMENT_DEFINITIONS` in `layers.js`; `detectAchievements` runs after each tick/Ping; `AchievementsPage` (page id `'achievements'`, Progress subtab) renders them. Rows show requirement progress (`getAchievementProgress(state, condition)` → `{ current, target }`, null for one-shot events (any threshold of 1) and for the `maxFirstOverclock` record counter) and the reward (`getAchievementReward(def)` = `bonus ?? shortBonus` or null — stars are not a listed reward, their production bonus is global; earned rewards turn `good`); collapsed rows/toasts use the short `short`/`shortBonus` text via `getAchievementShortRequirement`/`getAchievementShortReward`; the unlock toast shows the reward line. Ordered steps of one entity (`ACHIEVEMENT_SERIES`: Ping, Bitrate gain, Reclamation (5 levels: flush 1/3/6/8/all 10 distinct pools), tier First purchase, Accelerate, Level power, Overclock step) collapse into one leveled row — display-only, each step keeps its own id/earned flag/toast; the row's visible title is the latest earned step's witty `name` (else the first step's; the toggle's aria-label is `"<title>, <series> details"`, other aria-labels keep the series name) and every level line leads with its own `name`; flat segments (one per step: earned / next / later) sit as a short strip at the right of the title (or Next) line while collapsed and as a full-width bar under it while expanded (`SeriesSegments`); groups are cards (`StatCard`, like Firmware's categories) with the small-caps heading inside, rows split by hairlines; the heading shows the latest earned witty name (definition order; not on a collapsed finished group), `n/m` and a small chevron on the right; the whole heading toggles the group (aria-label `"<group>[ · <latest>] · <n/m> group"`), open by default only while in progress (some but not all earned; fixed when the group is first shown, so a new unlock never opens or closes it; `App.jsx` keys the page by `achievementBaseline.epoch`, so a slot switch/import/reset/Dev Mode load starts fresh defaults) — untouched and finished groups start collapsed; a collapsed group with progress shows a thin `good` progress bar (earned/total) under its heading; a group that is a single series (Foundry/Reclamation, Level power, Overclock step) merges with it — the row has no title, its toggle reads `Next: <step>` (`All N levels` once done) with the short requirement on the line under it; the header is centered (title, then `n/m stars · +p%`) over a star bar; every row has one anatomy (`Line`): the bold name, then the short `◎` requirement (progress at its end: `· 3/10`, `· Best: 6/10`; `withProgress`) before completion, or the short `🎁` reward (`good` colour) after it (the requirement if it has no reward yet); tapping the name shows the long requirement (`getAchievementLongRequirement` = `trigger ?? short`) and the full reward (hanging indent under the symbol column); each row starts with a Settings-style status tile (`StatusTile`: ✓ earned — `role="img"` `done` —, 🔒 not revealed yet, ? hidden secret, ○ not yet; a merged series shows its levels reached; any series ✓ once done); the right slot holds the series segments; an expanded series lists every level as an identical tappable mini-row (`✓`/`○`/`🔒` + `n. name` + the same requirement-or-reward rule), a past level's reward is not repeated once a later earned level replaces it (`rewardReplaces`, e.g. Reclamation's Disk step; `isRewardSuperseded`) — stacking rewards stay, and a finished series counts identical ones (`Lake speed +5% ×2`), a reward shared by every level is stated once after the levels, and a finished series shows the rewards in force; every definition must carry `group`, `name`, `short` and `shortBonus` (`bonus` = optional full reward text, `trigger` = optional long requirement), enforced by a test whose list of reward-pending ids may only shrink; rows keep definition order — an earned row stays in place, marked ✓ (`role="img"`, aria-label `done`); counts read `n/m`, a finished series shows only its bar; an **Up next** card atop the page lists the 3 revealed, unearned, non-secret achievements with partial progress toward a target > 1, most complete first (`getUpNext`); activating a shortcut opens its group, series if applicable, and full details, then scrolls and focuses the exact entry without counting as a title disclosure; long series (>4 levels, e.g. First purchase) list one short line per level. **Spoiler reveal** (`isAchievementRevealed(state, def)`, display-only): an unearned achievement whose `reveal` condition (its own, else its group's `ACHIEVEMENT_GROUPS[].reveal`; null = always) doesn't hold yet — or a series step whose previous step is unearned — shows its name only (also for hidden series levels and "Next:"), never its requirement/reward/progress (secret ones still read `???` for the name). Reveals latch (per-cycle facts OR-ed with the earned achievement via display-only kinds `anyOf`/`achievementEarned`); extra kinds `computeFlopsPageUnlocked`, `rebootReached` (Reboot, eligibility or Overflow mode). **Stars** (derived, never stored; `getAchievementGroupStars`/`getAchievementStars`): 1 per earned non-secret achievement + a completion bonus when every member is earned (normally 10% of the group's stars, rounded up; Factory Challenges uses `completionBonusRate: 0`); total shown atop the page; a completed group's count adds its completion bonus (`+N star(s)`), no per-group star counts. Each star adds `ACHIEVEMENT_STAR_PRODUCTION_BONUS` (0.01) to production, additive: `getAchievementProductionMultiplier(state)` = 1 + 0.01 × stars, a factor in `tickGameCore`'s `multiplier` beside the Purge-count and playtime bonuses. `components/AchievementToasts` (mounted in `App.jsx`) toasts each newly earned id — a configurable 3–15 s, in 1 s steps (default 10 s) visible once shown (8 s for secrets), 0.25 s stagger, max 5 at once, held while the tab is hidden, offline unlocks announced via the hook's `achievementBaseline` `{ epoch, earned }` (epoch bumps on every wholesale state replacement — slot switch, import, reset, Dev Mode — which rebaselines silently and drops queued toasts). Whole feature behind `ACHIEVEMENTS_FEATURE.enabled` (on in every build). The 5 Foundry **Reclamation** achievements (`reclaim1`–`5`, `RECLAMATION_POOL_THRESHOLDS`, condition `poolsCompacted`) — flushing 1/3/6/8/every distinct pools; rewards are `RECLAMATION_LEVEL_REWARDS` applied from `getReclamationLevel(intro)` (derived from `poolExponentBonuses`, so they apply at once and need only `intro`): I/II replace the 1% plain within-pool exponent step with 2%/3% (`getDataStreamSpeedExponent`; Flush-Pool-upgraded steps stay 10%), III/IV each add +0.05 to EVERY lake's speed multiplier (`getReclamationLakeSpeedBonus` in `getDataLakeSpeedMultiplier`); V (every pool, the grand reward) syncs Bitrate to Capacity (`isBitrateSyncedToCapacity`/`getSpeedBasisBits`): Speed derives from Capacity itself, `isSpeedUpgradeArmable` is false so Upgrade Bitrate disappears from the UI, and one Upgrade doubles both; an in-flight Bitrate bar is refunded when V is earned. `tickIntroProduction` credits whole bits below 1 KiB Data Stream Capacity and whole Bytes from 1 KiB. Sub-unit production carries between ticks, but the first switch to Bytes discards the pending bit carry. **Bitrate gain** (`bitrateGain1`–`3`, group `firstSession`, condition `introCapacity` at 10/100/1000 B, `BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS`): Bitrate = Bytes^exponent × 2^`intro.bitrateGainLevel` bits/s (`getBitrateGainBits`); a brand-new save starts at level 0 (1 bit/s for 1 Byte), `detectAchievements` syncs the level monotonically (never lowers it), and saves lacking the field load at full level 3 (`storage.js` `mergeState`), so only new saves get the slow start. Without V the split Upgrade Capacity / Upgrade Bitrate stays the default. The per-pool Bitrate exponent upgrades are NOT achievements: Flush Pool itself sets `intro.poolExponentBonuses` (a pool's first two flushes upgrade its two within-pool steps; retained across Reformat/Purge/Reboot). Legacy `poolNNResetI/II` earned flags in old saves still backfill that map on load. **Quetta broke** is the first achievement bonus: it gates the last tier's per-level credit (see Scale Up paragraph below). **Level power** (`levelPower1`–`10`, group `levelPower`): completing that many levels on each tier (`getLevelPowerAchievementLevel`: 5 for tiers 1–5, then the tier number 6–10; condition `purchaseLevels ≥ N+1`) adds `LEVEL_POWER_ACHIEVEMENT_BONUS` (0.05) to the per-level production multiplier base, which starts at `PURCHASE_MILESTONE_MULTIPLIER_BASE` (1.0), rises to 1.1 once Kilo-what? (`tier01Bought`, the first Kilobytes purchase, `STARTER_LEVEL_MULTIPLIER_BONUS` 0.1) is earned, and reaches 1.6 with all ten (`getLevelMultiplierBase(state)` feeds `getPurchaseMilestoneMultiplier(level, base)`). **Overclock step** (`overclockStep1`–`3`): Patient Overclock (first Overclock of a Purge at 6+ completed last-tier levels), Overclock fast (Purge after reaching Overclock readiness with at most ten Scale Ups in each stretch, including before Purge (Head Start counts; Accelerate is allowed)) and Beyond Googol (an Overclock at 12+ levels after DeGoogol) each take 1 off the Overclock step (`getOverclockRequirementStep`: `OVERCLOCK_REQUIREMENT_STEP` 4 → 1); strictly ordered — each only counts once the previous is earned. **Achievement design rule:** earning an achievement through a challenge's modified rules is a valid strategy, and some achievements may even be trivial in a challenge but extremely hard/impossible in the normal game — never mention or hint at this in any player-facing text (trigger/bonus strings, Manual, toasts, changelog). **#1051 groups (effect-free apart from stars):** `power`, `firstPurge`, `latePurge`, `reboot` (25 achievements; the Storage group is not yet registered). **Dark web** (secret group, id `secrets`; its own Progress subtab — page id `'darkweb'`, `AchievementsPage darkWeb`, rendered as a Tor-style onion window — `torTheme` overrides the theme with the incognito violet palette and monospace in both modes, `OnionWindow` frame, 🧅 tab, interactive fictional `DARK_WEB_ADDRESS`, count `n/m leaks` —, listed in `ProgressTabs` via `showDarkWeb` only once a secret is earned; the Achievements tab omits it; Remind me later, Look ma, no hands, Oh, it's still a clicker game! and Kernel panic became secrets — their planned rewards moved to Hibernate (`firstPurge`, counter `longestSleepHours` ≥ 24, tracked before payout caps; legacy cap-based Hibernate moves to Nap on load; the 24 h Hibernate can then be earned separately), DevOps (`latePurge`, condition `allGlobalAutomations`: the four global automation flags + `autoPurge` set), Press any key and Broadband (`reboot`, `reformats` ≥ `BROADBAND_REFORMATS` 5)): secret achievements show distinct fictional reward text in earned rows and unlock toasts; no resources or effects are granted; group reveal `secretsEarned` ≥ 1 (condition kind: count of earned `secret` defs); RTFM (`rtfm`) — an achievement's ⓘ opened the Manual (`withManualLinkOpened` → counter `manualLinks`, via the hook's `openManualLink`); UI-fed secrets go through the hook's `recordEasterEgg(key, value)` (`withEasterEggCounter`, a max-counter) from `App.jsx` — Dark mode enjoyer (`themeSwitches` ≥ `SECRET_THEME_SWITCHES` in one session), Flashbang (`flashbang`, light theme chosen in `SECRET_FLASHBANG_HOURS` [22, 6)), Night owl (`nightOwl`, local hour in `SECRET_NIGHT_OWL_HOURS` [2, 4), checked each minute while visible, never under `navigator.webdriver`), Web crawler (`webCrawler`, every AppNav destination but Dev Mode opened as a page or utility sheet in one session), 402 Payment Required (`unaffordableTaps` ≥ `SECRET_PAYMENT_REQUIRED_TAPS`: pointerdowns on a disabled button labelled `Buy…`), Are you sure? [y/N] (`confirmCancels`: `ConfirmDialog`'s Cancel/Escape or a native `window.confirm` answered No, both firing `CONFIRM_CANCELLED_EVENT`; `trackNativeConfirm` wraps `window.confirm` at App import) — and from SettingsPage: Ctrl+Alt+Del (`taskManagerOpened`, Task Manager item opened) and I have read and agree to the Terms (`termsSkimmed`, `LegalSection`: hidden and back within `SECRET_TERMS_SKIM_MS` of the Terms tap). Session tallies reset on a wholesale state replacement or Sandbox toggle. Secrets may read the device clock (they carry no reward; epic #1046). 404 Not Found (`darkWebAddressTapped`) is triggered by the fictional onion address on the Dark Web; it displays an inline 404 without navigation. The Code Is a Lie (`manualCheatCodesOpened`) is triggered by Cheat Codes under Manual → Overview → Troubleshooting and displays “No cheat codes found.” Existing 404 unlocks are preserved; the legacy `cheatCodesTapped` counter does not unlock the new achievement. Title Deed (`titleDeed`) tracks the first deliberate opening of a title that reveals its description or details (Factory and Compute rows, Factory action titles, Firmware upgrades, individual Achievements, or Manual topics). Closing, navigation, and programmatically opened descriptions never count. Lorem Ipsum (`loremIpsum`) is tied to deliberately opening The space between buttons under Manual → Overview → Troubleshooting. The nested topic is available by browsing only; neither it nor the filler is indexed by Search or Ask AI. Both use max-counters and grant only fictional rewards. Write that down! (`writeThatDown`, counter `manualBackupMade`) is earned on a successful manual clipboard copy or an initiated local file download in Back up progress. The exported snapshot predates the achievement; clipboard fallback, Dev Mode, Sandbox and cloud transfers do not earn it. An asynchronous copy only credits the progress that provided the snapshot while it is still active. Onion routing (`onionRouting`, `secretsEarned` ≥ `SECRET_ONION_LAYERS` = 10 other secrets). Tear One (`tearOne`) tracks deliberate openings of three distinct, earned Dark Web rows within one visit. Closing or reopening the same row adds no progress. Partial progress stays in the current visit, survives a pane swap, and resets when neither pane shows Dark Web or the save is replaced; completion alone records `darkWebLeaksRead`. It grants only a fictional reward; its optional unlock flavor is shown in the secret toast. Two other secrets: **Blink of an eye** requires a successful Factory or Speed Up autobuyer upgrade that reduces its interval to at most 100 ms (bulk-only upgrades do not count); **This message will self-destruct in 5 seconds** requires explicitly choosing 5 s in Settings → Feedback → Achievement notifications. Secret toasts use an incognito card at the same configured duration as regular toasts (docs/COMPONENTS_REFERENCE.md `AchievementToasts`). New condition kinds in `isAchievementConditionMet` are state-based "at least" checks; event triggers record lifetime `achievements.counters` through `bumpAchievementCounter` (`purges`, `reformats`, `kernelsEarned`, `quickReboots`/`lastRebootPlaySeconds`, `quickScaleUps`/`lastScaleUpPlaySeconds`, `turboBoosts`, `maxBoostStack`, `automatedPings`, `handsFreePurges`, `overflowPurges`, `manualLinks`) from thin wrappers at the end of `engine.js` and from `tickGame`/`tickGameCore` (Overflow, Remind me later) (`purgeGame`, `eraGame`, `resetByteFoundry`, `activateComputeBoost` wrap `*Core` functions). `getLifetimePurges` = max(counter, `purge.count`). `mergeState` seeds `kernelsEarned` from the Kernel balance on load. Cycle-scoped `manualPurchaseThisCycle` is set by the hook's manual Buy via `withManualPurchaseMark`, reset by Purge/Reboot, carried through Scale Up/Overclock; saves lacking it count as manual when they show any purchase or any Scale Up / Overclock / Accelerate history. `KERNEL_PANIC_WINDOW_SECONDS` is 3600 s of `activePlaySeconds`. Remind me later tracks the current pending Purge in `purge.remindMeLaterWait` and requires over one hour of uninterrupted visible play. After DeGoogoled, reaching 10% projected PP growth from the start of the window starts a new one. The window resets on reload, when the game is hidden, or when a reset interrupts the pending Purge. Earned flags still survive. **Effect rewards (#1349):** a definition's optional `effect: { kind, value }` feeds `getAchievementEffect(state, kind)` — the `ACHIEVEMENT_EFFECT_KINDS[kind].base` improved by every earned match ('min'/'max'); derived, never stored; Trial runs (`state.runLevers`) and the feature off read the base. Kinds so far: `pingDecay` (base 1 %/s → Ping of Death 0.5 %/s, `PING_OF_DEATH_DECAY_RATE`, read by `tickFillMultiplierDecay`), `pingTap` (Press any key, the third Ping step at `PRESS_ANY_KEY_PINGS` 1024 → `PING_ACHIEVEMENT_TAP_BONUS_PERCENT` 10 per Ping, `tapIntroBit`/`tapPoolBuffer`); the Manual reads the live values. Other achievement bonuses remain deferred (#1349's landing order). Revealed single rows follow the same rule (short requirement before, short reward after; expanding shows the long requirement and full reward, kept terse). Every requirement and reward text fits one line (≤ 48 characters, test-enforced); nuance goes in optional per-definition `details` (default null), shown only in the Manual's Achievements topic (`achievements section`, entry id `manual-<id>`), filtered by `isAchievementRevealed` so it never spoils. A revealed row with `details` shows a tiny ⓘ after its name (`InfoButton`, aria-label `"<name> in the Manual"`); `App.jsx` `openManualEntry` records RTFM and opens the Manual with `InfoPage focus={ section, anchor, nonce }` (topic open, entry scrolled into view). Detail: `docs/ECONOMY_REFERENCE.md` "Achievements".

**Moore's Law (#1051, Early Factory, effect-free):** two successful manual Scale Ups (Auto Scale Up never counts) within `MOORES_LAW_WINDOW_SECONDS` (18) of `activePlaySeconds`; `scaleUpGame` records `lastScaleUpPlaySeconds` ('set') and bumps `quickScaleUps` ('max') via `recordQuickScaleUp`. A refused Scale Up records nothing.


Maintainer note: the first deliberate opening of an earned Dark Web leak’s details records `firstDarkWebLeakOpened` in the save-local achievement counters.

### Reboot and Kernels (#407)

**Era** is the meta-prestige layer above ordinary Prestige. **Kernels** are the meta currency (display
"1 Kernel", "2 Kernels"). Reboot is **voluntary** — no production freeze at the threshold.

**Eligibility:** `isEraEligible(state)` when unspent `purge.points >= ERA_ELIGIBILITY_PP`
(`GOOGOL` — 1 Googol PP balance, not lifetime earned).

**Award:** `getEonsAwarded(state)` returns `EON_AMPLIFIER_AWARD_BASE ** eonAmplifierLevel` (10^L: 1, 10, … 1e9).

**On `eraGame` — resets:** full Foundry (generator upgrades, Data Stream balance, Disks, Data Lakes,
compute ladder entities), ordinary Factory cycle (same fields as `purgeGame`),
`purge.points`/`count`/`prestigeDoublePpLevel` → 0, `computeFlops.owned` → 0,
`computeFlops.cumulativeBoost` fresh. Keeps `intro.byteCreated` if already combined, but resets
`intro.capacity` to `INTRO_STARTING_CAPACITY` with the rest of the Foundry wipe; the Capacity ×2
ladder remains available up to the FINAL pool's own end bound (`isMemoryCapacityAtCap`), same as any
other cycle — not any one pool's own. Like Reformat, Reboot keeps unlocked disk sizes and merges
pre-reset highs into `intro.foundryResetCaps` so Capacity, Bitrate, disks and Lake upgrades rebuild
through existing buffer-funded replay. It carries no live disks, balances, or in-flight rebuild work. Does NOT reset
`intro.mainGameUnlocked` (the gate — see `latchMainGameUnlocked` above) — a much bigger reset than an
ordinary Prestige, but still never re-gates the main game once it's ever been revealed.

**On `eraGame` — persists:** automation unlocks + pause flags (except Compression level, which resets),
tier/tickspeed autobuyer milestone objects, `purge.unboundedUnlocked`, museum, `era.count` (+1),
Kernels balance (+ award), hyperscalers, Kernel upgrade levels, Flops autobuyer unlock flags,
`computeFlops.pageUnlocked`, `intro.mainGameUnlocked`.

**Flops autobuyer milestones:** Era *N* free-unlocks the *N*th Flops tier's autobuyer
(`getFlopsAutobuyerUnlockEra`, applied in `eraGame` via `applyFlopsAutobuyerMilestones`).
`tickComputeFlopsAutobuyers` runs inside `tickGame` after `tickComputeFlops`; each enabled,
unlocked tier accumulates a per-tier `computeFlopsAutobuyerAttemptBudgets` balance by
`elapsedSeconds` every tick and, once it reaches 1, converts the whole floored attempt count into a
single batched `buyComputeFlopsTier(flopId, attempts)` call (via `getComputeFlopsAffordableQuantity`)
rather than one purchase per attempt — a large elapsed gap (e.g. offline progress) buys every
affordable unit in one state update instead of looping. Any attempts left unaffordable simply stay
banked in the budget for a later tick, same end result as buying one at a time.

**Hyperscalers:** `buyHyperscaler` spends escalating Kernels (`HYPERSCALER_EON_COST_BASE` ×
`HYPERSCALER_EON_COST_MULTIPLIER^owned`). Each adds permanent rate via
`getHyperscalerFlopsBoostRate` (per second); `tickComputeFlops` adds `rate × elapsedSeconds` to EVERY
tier's per-cycle `cumulativeBoost` (even with no Flops owned), so the boost builds up over a cycle
(~+36%/h each) until the next Purge, Scale Up or Overclock (all three reset `cumulativeBoost`); there is no fixed production term. Hyperscaler Efficiency levels add
`HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL` per hyperscaler.

**Kernel shop (#414, Systems → Hyperscale, shown once `era.count ≥ 1` or Kernels > 0):**
`EON_UPGRADE_DEFINITIONS` (cost = `costBase × costGrowth^level`): Hyperscaler Efficiency 1·10^L Kernels,
cap 10; Kernel Amplifier 10·10^L, cap 9; Auto Hyperscaler (`AUTO_HYPERSCALER_EON_COST` 100, one-time,
`autoHyperscalerUnlocked` + pause `autoHyperscalerEnabled`) — `tickAutoHyperscaler` in `tickGame` buys every
affordable hyperscaler. `buyEonUpgrade(id)`/`canBuyEonUpgrade`/`getEonUpgradeCost`/`getEonUpgradeLevel`/
`isEonUpgradeMaxed`, `buyAutoHyperscaler`, `setAutoHyperscalerEnabled`; invalid buys return the same state.
`mergeState` clamps saved levels to `[0, maxLevel]`. Shop pacing is unmeasured: `simulate-run-times`' `reboot-simulation.mjs` (greedy PP policy, no Overflow-mode lever) measured it only partially (see DESIGN_HISTORY "Kernel shop").

**Auto Purge conditions:** `autoPurgeSettings` `{ targetPpExponent (0–`AUTO_PURGE_MAX_PP_EXPONENT`), minSeconds
(`AUTO_PURGE_MIN_SECONDS_OPTIONS`), bestMultiplier (`AUTO_PURGE_BEST_MULTIPLIER_OPTIONS`) }`, 0 = off, permanent. `isAutoPurgeReady`
gates both Auto Purge firing sites in `tickGame` (after Money ≥ Purge goal and the attempt budget): `minSeconds` ≤
`purge.cycleSeconds` (advanced by the exported `tickGame` wrapper during production or automation; reset by every Purge/Reboot).
When production is frozen and Auto-Purge is inactive, the achievement can still track the pending Purge without advancing this clock.
The other conditions are Overflow-only: pending award ≥ 10^`targetPpExponent` and ≥ `bestMultiplier` ×
`purge.highestAward` (largest award since the last Reboot, kept by `resetFactoryCycle`). `setAutoPurgeSetting(key, value)`;
invalid/unchanged = same state. UI: Firmware → Automation, under the Global Automation rows (steppers).

**Hook:** `actions.eraAscend()` / `actions.buyHyperscaler()` / `setComputeFlopsAutobuyerEnabled`
in `useIncrementalGame.js`. UI trigger deferred to #411. `mergeState` also calls
`applyFlopsAutobuyerMilestones` on load so `era.count` backfills Flops autobuyer unlocks.

Unspent PP has no passive production effect (the speed bonus is a Purge-count formula, below).
Active uses follow. Tier autobuyer unlock and the tier tickspeed autobuyer are **not** among them
any more — they unlock automatically at a prestige-count milestone instead (see
"Tier autobuyer/tier-tickspeed-autobuyer milestones" below), spending no PP at all.

- **Active — Purge speed bonus (PP tutorial):** `buyPrestigeSpeedBonus(state)` spends `PRESTIGE_SPEED_BONUS_UNLOCK_COST` (1) PP once to
  set `prestigeSpeedBonusUnlocked` (permanent, survives Reboot; never granted for free — `speedBonusGrandfathered` is an inert legacy field). `getPrestigeProductionMultiplier(purgeCount, unlocked)` =
  ×`(1 + 0.1 × Purge count)` once bought (×1.1 at 1, ×2 at 10, ×11 at 100, ×101 at 1,000), else flat ×1 — applied uniformly to every tier in `tickGame`.
  Firmware → Prestige shows a tutorial callout and a Speed bonus row first, until bought.
- **Active — Factory Tuning:** two optional PP upgrades under Firmware → Prestige. Scale Up Tuning adds 0.5 to the base multiplier per owned level (×2 through ×5; six levels, from 10 PP, ×10 per level). Overclock Tuning adds +1% per Overclock level per purchase (from +10% to +20%; ten levels, from 50 PP, ×10 per level). Neither affects payout formulas or applies in isolated Factory runs. Both survive resets and reloads.
- **Active — Playtime bonus:** `buyPlaytimeBonus(state)` spends `PLAYTIME_BONUS_UNLOCK_COST` (100) PP once to set
  `playtimeBonusUnlocked`; `getPlaytimeProductionMultiplier(state)` = `1 + PLAYTIME_BONUS_PER_HOUR (0.01) * activePlaySeconds / 3600`,
  multiplied into `tickGame`'s production multiplier. `activePlaySeconds` only grows via `addActivePlaySeconds`, called by the live
  tick loop in `useIncrementalGame` while `document.visibilityState === 'visible'` — never by offline/background catch-up, and never
  by hidden-tab ticks (throttled background timers still run `tickGame`). Both fields survive Purge/Scale Up/Overclock/Reboot.
- **Active — Buy max (achievement) / Sleep mode cap (4–40,000 PP):** see "Buy max mode" and "Offline progress".
- **Active — Cache Warm (20 PP):** `buyCacheWarm` sets permanent `cacheWarmUnlocked`; `applyCacheWarm` then starts every Purge, Scale Up, Overclock, challenge exit, Restart current Purge and Reboot with level 1 complete for free for the tier of the highest Storage pool being filled (highest pool live by Capacity) (no Bits spent; not inside challenges).
- **Active — Compression:** `buyPrestigeDoublePp(state)` permanently spends `getPrestigeDoublePpUpgradeCost(level)`
  PP (`10^(level+1)` — 10, 100, 1_000, …) to increment `prestigeDoublePpLevel`. Not blocked
  by production freeze. Halves powers-per-PP through level 6, then doubles PP-per-power.
- **Active — Autobuyer interval:** `buyAutobuyerIntervalUpgrade(tierId)` permanently spends PP
  (`getAutobuyerIntervalUpgradeCost(level, tierId)` (and `getTierTickspeedIntervalUpgradeCost(level, tierId)`) = `siCleanSeriesCost(AUTOBUYER_INTERVAL_UPGRADE_BASE_COST (10), level)` — the base is a rung (×10^k) of the SI-clean ladder 1,2,4,…,64,125,250,500 × 1000^floor(rung/10) and the cost advances `level` rungs, so costs follow the series — 10 PP first level, 125 changeover at 1,250; tier tickspeed 100 → 12,500; × tier number: tier *n* pays *n*× — 10, 20, 30 … PP first level)
  to multiply that tier's autobuyer interval (base `getAutobuyerBaseIntervalSeconds` = tier N → N s, autobuyer only, independent of tickspeed/manual buys) by `AUTOBUYER_INTERVAL_MULTIPLIER` (0.9) per level in
  `autobuyerIntervalLevels[tierId]`, floored at `AUTOBUYER_MIN_INTERVAL_SECONDS` (10 ms; max level
  `getAutobuyerIntervalMaxLevel(tierId)`, e.g. 44 for tier01, 66 for tier10). `tickGame` accrues attempt budget at
  `elapsedSeconds / getAutobuyerIntervalSeconds(state, tierId)`. Needs the autobuyer unlocked; kept
  through Prestige/Scale Up/Overclock/Era. UI: the tier's row on Firmware → Automation → Tier Autobuyers.
- **Active — Automation interval chains:** `AUTOMATION_INTERVAL_CONFIG` (`speedUp` 8 PP/1 s, `scaleUp`
  16 PP/64 s, `restage` 32 PP/128 s, `overclock` 32 PP/256 s, `purge` 64 PP/1024 s) and `TIER_TICKSPEED_INTERVAL_CONFIG`
  (100 PP/16 s per tier). Cost = the series rung of baseCost advanced `level` rungs (`siCleanSeriesCost`; ladder 1, 2, 4, …, 64, 125, 250, 500 × 1000 per ten; 10/100 bases use the 10×/100× variant); the per-tier chains multiply that by the tier number;
  interval = baseSeconds × 0.9^level, floor 10 ms. `buyAutomationIntervalUpgrade(key)` /
  `buyTierTickspeedIntervalUpgrade(tierId)` (state: `automationIntervalLevels`,
  `tierTickspeedIntervalLevels`, permanent). Each automation accrues a run-scoped budget
  (`automationAttemptBudgets`, `tierTickspeedAttemptBudgets`, `autoPurgeAttemptBudget`) at
  elapsed ÷ interval via `runIntervalAutomation`; a no-op attempt clamps the bank to 1. Auto Purge
  unlocks by Purge count (below); its speed chain is bought separately (same Firmware → Automation row, once active). **Auto Overclock**
  is pausable via `autoOverclockEnabled`.
- **Tier autobuyer order:** KB → QB by default. **Jump the Queue** permanently moves tiers with
  zero owned units first, retaining KB → QB within each group. A tier counts toward the achievement
  when a successful manual Buy takes it from zero to positive owned units and its autobuyer is
  unlocked. A lower tier must already own units, be revealed and have its autobuyer enabled and
  able to afford an attempt from the pre-purchase Bits balance. Check one unit in Bits mode or
  the remainder of the current level in Bytes mode, regardless of the attempt timer. Three distinct
  tiers earn the reward. The tier mask lives in lifetime achievement counters and defaults to zero
  on older saves. Daily runs retain their fixed zero-owned-first rule to preserve generated targets.
- **Active — Autobuyer bulk (past the speed floor):** a tier's autobuyer buys ONE whole level (all 8
  blocks) per attempt, only when fully affordable; with partial level progress it completes the rest
  of that level, again only when the whole remainder is affordable (`canAffordRestOfTierLevel`) — never
  a partial purchase (Buy max mode is ignored by autobuyers; `autobuyerBatchSize === AUTOBUYER_UNIT_BATCH` (`'unit'`, Buy mode Bits) makes each attempt buy exactly ONE unit via `buyTierQuantity(tier, 1)` at the same interval and skips the bulk-level path; any other value — including the default — keeps whole-level attempts).
  The tier's PP **speed upgrades** (`buyAutobuyerIntervalUpgrade`, ×0.9 interval per level) continue past the
  10 ms floor (`getAutobuyerIntervalMaxLevel`): each extra level doubles how many FULL levels one attempt may buy
  (`getAutobuyerBulkLevels` = 2^extra: 1, 2, 4, … up to `2^AUTOBUYER_BULK_MAX_EXTRA_LEVELS` = 1024 =
  `BUY_MAX_ITERATION_CAP`; `getAutobuyerSpeedUpgradeMaxLevel` = floor level + 10). It is only an
  upper limit: `buyTierUpToLevels` buys as many whole clean levels as are affordable up to it (zero level
  progress required), otherwise falls back to a single level. Permanent across Prestige/Scale Up/Overclock/Era.
- **Global automations unlock by Purge count, not PP.** `GLOBAL_AUTOMATION_UNLOCK_PURGES` (`layers.js`;
  `getGlobalAutomationUnlockMilestone(key)`): Accelerate 8, Scale Up 16, Restage 32, Overclock 64, Purge 128.
  `applyAutobuyerMilestones` (run by `purgeGame`) sets `autoGlobalTickspeed`/`autoXpTickspeed`/`autoScaleUp`/
  `autoOverclock`/`autoPurge` (→ 1) when `purge.count` reaches each, spending no PP and never revoking. The
  PP-funded part is only each chain's interval upgrades (`AUTOMATION_INTERVAL_CONFIG[key].baseCost` first level:
  Accelerate 8, Scale Up 16, Restage 32, Overclock 32, Purge 64) (Restage costs 32 PP and starts at 128 s); tier autobuyer / tier tickspeed
  chains start at 10·n PP / 100·n PP for tier *n* (10×/100× of the series, × tier number) (`AUTOBUYER_INTERVAL_UPGRADE_BASE_COST` / `TIER_TICKSPEED_INTERVAL_CONFIG.baseCost`).
  The old `buyAutoScaleUp`/`buyAutoOverclock`/`buyAutoPurge`/`buyTickspeedAutobuyer`/`buyXpTickspeedAutobuyer`,
  `getAutomationUnlockCost` and `XP_TICKSPEED_AUTOBUYER_UNLOCK_COST` were removed.
- **Active — Auto Scale Up:** `autoScaleUp = true` at Purge 16. Once unlocked, `tickGame` calls `scaleUpGame` on its interval timer
  (see "Automation interval chains") whenever `autoScaleUpEnabled` is also true. Final-tier requirements
  progress 3, 6, 9, and so on, so an automatic claim at level 3 leaves Overclock available at level 5
  before the next Scale Up. Permanent.
- **Active — Auto Overclock:** `autoOverclock = true` at Purge 64; `tickGame` then calls `overclockGame` on its timer
  (pausable via `autoOverclockEnabled`). Permanent.
- **Active — Auto Accelerate (Accelerate):** `autoGlobalTickspeed = true` at Purge 8; `tickGame` then calls `buyGlobalTickspeedMultiplier` on
  its interval timer (re-validating eligibility internally) whenever `autoGlobalTickspeedEnabled` is also
  true. Only automates the *clicking*. Permanent.
- **Active — Auto Purge:** `autoPurge` goes `null` → 1 at Purge 128; cadence comes from the interval chain (base 1024 s). Once active and
  `autoPurgeEnabled` is also true, `tickGame` accumulates a global `autoPurgeAttemptBudget` every
  tick (frozen or not) by `getAutoPurgeAttemptRate(state) * elapsedSeconds`
  (`1 / getAutomationIntervalSeconds(state, 'purge')`) — but the completed attempt (budget ≥ 1) only
  calls `purgeGame` once Money has *also* reached `PURGE_THRESHOLD`. While production is frozen
  (`isProductionFrozen`), the attempt banks past 1 rather than losing it. Once Overflow mode is unlocked
  (`isOverflowModeUnlocked`), a separate end-of-tick branch fires Auto Purge while production
  keeps running. `state.autoPurge` is permanent; `autoPurgeAttemptBudget` resets to 0 on every
  prestige, same as `autobuyerAttemptBudgets`.

The global tickspeed multiplier itself (`buyGlobalTickspeedMultiplier`, see below) is *not* one of
these PP-spent active uses, despite superficially mirroring Auto Purge's null/level pattern — it's
Money-funded instead, with its own unlock prerequisite (owning the second tier) unrelated to Prestige
Points at all. Only its *automation toggle*, Auto Accelerate, unlocks by Purge count (above).

#### Tier autobuyer/tier-tickspeed-autobuyer milestones

Unlike every other automation above, a tier's unit-buying autobuyer and its own tickspeed autobuyer
are **not PP purchases at all** — they unlock automatically once `purge.count` reaches a
per-tier milestone, no PP spent, no button to click:

- `getAutobuyerUnlockMilestone(tierId) = AUTOBUYER_UNLOCK_MILESTONE_START + tierIndex *
  AUTOBUYER_UNLOCK_MILESTONE_STEP` (`1`, `1`) — tier01 unlocks its autobuyer at Purge 1,
  tier02 at 2, … tier10 at 10. An unrecognized tier id is treated
  as index 0.
- `getTierTickspeedAutobuyerMilestone(tierId) = TIER_TICKSPEED_AUTOBUYER_MILESTONE_START + tierIndex
  * TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP` (`11`, `1`) — tier01's own tickspeed autobuyer unlocks
  at Purge 11, tier02 at 12, … tier10 at 20 — later than the unit-buying
  autobuyer above, reflecting that it's a further-out convenience layered on top.
- `applyAutobuyerMilestones(state)` is the pure function that actually does the unlocking: for every
  tier whose milestone is met by `state.purge.count` and isn't already unlocked, it sets
  `autobuyers[tierId] = 1` and/or `tierTickspeedAutobuyer[tierId] = true`. Never revokes anything
  already unlocked (by this or the historical PP-cost path some saves may still carry), and returns
  the same state reference if nothing newly qualifies — safe to call repeatedly since
  `purge.count` only ever grows. Called from `purgeGame` right after incrementing `count` (so
  the very prestige that crosses a milestone unlocks it immediately).
- `getAutobuyerUnlockCost(tierId)` still exists (`AUTOBUYER_UNLOCK_BASE_COST * (tierIndex + 1)`,
  `AUTOBUYER_UNLOCK_BASE_COST = 1` — 1 PP-equivalent for the first tier, up through 10 for the
  10th/last) but is no longer an actual purchase cost — it's kept purely as the pricing benchmark
  the PP-purchase price scale. `getTierTickspeedAutobuyerCost` and `TIER_TICKSPEED_AUTOBUYER_COST_MULTIPLIER` were
  removed entirely — nothing else needed that formula once the tier tickspeed autobuyer itself
  stopped costing PP.
- Surfaced once, on Firmware → 🤖 Automation's "Tier Autobuyers" category (`pages/PerksPage`): one `TierPair`
  card per tier, ⚙ tickspeed half left / 🤖 autobuyer half right (the Factory row's own positions); each half
  shows a dimmed `🔒 {milestone}` `MilestoneBadge` plus a
  `role="progressbar"` (`aria-valuenow = min(purge.count, milestone)`) while pending, then the pause Switch + speed upgrade once reached. `MilestonesPage` no longer repeats this.

#### Pause/resume for the global automations

Each of the automations above (Auto Scale Up, Auto Accelerate, Auto Overclock,
Auto Purge — and Auto Restage, via `autoXpTickspeed`/`autoXpTickspeedEnabled`/
`setAutoXpTickspeedEnabled`, same convention) splits "has this ever been bought" (the permanent fields documented above —
`autoScaleUp`/`autoGlobalTickspeed`/`autoPurge`, all unaffected by this
feature) from a separate, independently toggleable "is this currently allowed to act" bit:
`autoScaleUpEnabled`/`autoGlobalTickspeedEnabled`/`autoOverclockEnabled`/`autoPurgeEnabled`
(`layers.js`/`engine.js`), each defaulting to `true` the moment its parent automation is bought and
**itself also permanent** — never reset by Prestige or Scale Up, since pausing is a standing player
preference, not run-scoped state (`purgeGame`/`scaleUpGame` carry them through unchanged, the
same way they already carry `autoScaleUp`/`autoGlobalTickspeed`/`autoPurge`
through). `setAutoScaleUpEnabled(enabled)`/`setAutoGlobalTickspeedEnabled(enabled)`/
`setAutoPurgeEnabled(enabled)` (all `state → state`) are
unconditional — **not** gated by `isProductionFrozen`, since toggling a preference isn't a purchase and
should always be possible — and each is a no-op (returns the same state) if its automation hasn't been
bought yet (nothing to enable/disable before that). `tickGame` gates each automation's existing per-tick
behavior on its `...Enabled` flag in addition to the existing unlock check (`?? true` for a save
predating this feature — see `storage.js` below): a paused automation behaves exactly as if it had
never been bought, for automation purposes only — the level/PP already spent are untouched, and (for
Auto Purge) the manual Prestige button keeps working regardless. Pausing Auto Purge stops both its
per-tick `autoPurgeAttemptBudget` accumulation and its automatic `purgeGame` firing, not just the
firing. Each owned row on Firmware → 🤖 Automation renders a pause/resume `components/Switch` (`aria-pressed`)
beside an icon status (`"<name> active|paused"`) for each of the five global automations once bought.

#### Pause/resume for per-tier automations

The same "unlocked vs. enabled" split above applies independently to the two **per-tier** automations
— the unit-buying autobuyer (`autobuyers[tierId]`) and the tier tickspeed autobuyer
(`tierTickspeedAutobuyer[tierId]`) — via two new permanent per-tier state fields,
`autobuyersEnabled`/`tierTickspeedAutobuyerEnabled` (`engine.js`'s `createInitialGameState`, both
defaulting to `true` for every tier). `setAutobuyerEnabled(tierId, enabled)`/
`setTierTickspeedAutobuyerEnabled(tierId, enabled)` (both `state → state`) follow the exact same
convention as the four global setters above: unconditional (not gated by `isProductionFrozen`), and a
no-op if that tier's corresponding automation hasn't been unlocked/bought yet (`autobuyers[tierId] ==
null` / `!tierTickspeedAutobuyer[tierId]`). `tickGame` gates the per-tier unit-autobuyer
purchase-attempt loop on `autobuyersEnabled[tier.id] ?? true` in addition to its existing
`autobuyers[tier.id] != null` check — while paused, the whole per-tier reduce step is skipped, so the
attempt budget (`autobuyerAttemptBudgets[tier.id]`) stops accumulating too, exactly like the global
automations' own paused behavior; manual Buy is unaffected. The tier tickspeed self-upgrade loop is
gated the same way on `tierTickspeedAutobuyerEnabled[tier.id] ?? true`, alongside its existing
`tierTickspeedAutobuyer[tier.id]` check; manual `buyTickspeedMultiplier` is unaffected. (The last
tier's XP-funded Restage is not driven by this per-tier loop; it has its own global automation, Auto
Restage — `autoXpTickspeed`/`autoXpTickspeedEnabled` — see "The last tier's XP-funded tickspeed".)
`purgeGame`/`scaleUpGame` carry both fields through unchanged, same permanence as
`autobuyers`/`tierTickspeedAutobuyer` themselves. 
`autobuyersEnabled`/`tierTickspeedAutobuyerEnabled` keys from fresh defaults (`true` for every tier)
but does not transform legacy save formats. See "Unit autobuyer status (Factory view, per tier)" above and `docs/MAINPAGE_REFERENCE.md`'s "Firmware page" — every toggle renders in its automation's row on Firmware → 🤖 Automation.

XP (`purge.xp`) has otherwise been removed from the UI — see `docs/DESIGN_HISTORY.md`; the
underlying earning mechanic (`checkMilestones`) awards 1 XP per new power of ten of **Bytes** (`getXpMilestoneExponent` = exponent of Bits ÷ 8), not of Bits. Its one exception is
"The last tier's XP-funded tickspeed" below, where it's spent directly.

#### Tickspeed multiplier

Not to be confused with "Tier production tickspeed" above (though the two now compose directly — see
there) — the **tickspeed multiplier** is a Money-funded, per-tier level where each level speeds up how
*often* that tier delivers a production batch by another 10%, with no effect on the size of any single
batch and no effect on autobuyer purchase-attempt frequency (see `docs/DESIGN_HISTORY.md` for why
frequency and production were decoupled, and why this factor now shrinks the delivery period instead of
scaling the delivered amount). It's tracked in its own `state.tickspeedLevels[tierId]` field (default 1,
the baseline no-bonus level, for every tier — see "Game state shape" below), buyable by default from the
moment the tier itself unlocks — no autobuyer unlock or PP prerequisite of any kind; only the
*automatic* self-upgrading of this level is PP-gated (see `tierTickspeedAutobuyer` above).

- `getTickspeedMultiplierBaseCost(tierIndex) = 10 ** (TICKSPEED_MULTIPLIER_BASE_EXPONENT - tierIndex)`
  (`TICKSPEED_MULTIPLIER_BASE_EXPONENT = 10`) — 10^10 for tier index 0, down to 10^1 for index 9.
- `getTickspeedMultiplierCost(tierId, targetLevel) = getTickspeedMultiplierBaseCost(tierIndex) **
  (targetLevel - 1)` — the resource cost, in that tier's own resource, to reach `targetLevel`: level 1
  (the free baseline) costs nothing, the first real purchase (level 1 → 2) costs exactly the tier's base
  cost itself, and each level after that multiplies by another factor of the base. Money-funded only —
  `getAutobuyerUnlockCost` (above) no longer reuses this ladder; it has its own much smaller, independent
  PP formula.
- `getTickspeedProductionMultiplier(level) = (1 + TICKSPEED_PRODUCTION_STEP) ** (level - 1)`
  (`TICKSPEED_PRODUCTION_STEP = 0.1`) — level 1 is baseline ×1; `null`/level ≤ 1 also treated as ×1. Despite
  its name, this factor is no longer multiplied directly into a production credit — see
  `getEffectiveTierTickSpeedSeconds` below, which divides it into the tier's base tickspeed instead.
- `buyTickspeedMultiplier(tierId)` spends the tier's own resource to raise `tickspeedLevels[tierId]` by
  1 — requires only that the tier itself be unlocked and `available >= cost + 1` (not just `>= cost`,
  since paying the exact cost would zero out the tier's own generator count), except the last tier,
  which may spend to exactly 0. Called both manually and
  — for every tier whose tier tickspeed autobuyer is bought (`tierTickspeedAutobuyer[tier.id]`) —
  automatically by `tickGame`, once per tick, whenever affordable. Emptying QB is not a stall by itself (lower tiers rebuild it);
  a 0 balance alone does not earn Quetta broke — only a manual Restage clicked at 0 owned QB does (`restageManually`, below).
- Every tier (including the last) spends the full `getTickspeedMultiplierCost`; `getTickspeedMultiplierRequirement` is `cost + 1` (keeps one generator) — except the last tier, whose requirement is `cost` (it may spend to exactly 0; Restaging manually there earns the Quetta broke achievement).

#### The global tickspeed multiplier

The Bytes-priced, Bits-funded global **Accelerate** track speeds up every tier’s delivery
frequency. Each level compounds the same 1% step; Overclock scales that step.

- Normal Factory first reveals Accelerate at 1,000 B (8,000 bits). Its reveal persists through
  spending, restarts and resets; an existing acknowledged guide or prior activation counts.
- `getGlobalTickspeedMultiplierCost(state)` charges 1,000 × 10^currentLevel Bytes, treating
  not-yet-bought as level zero. Megahertz myth (buy level 10) permanently changes the base to 10 B,
  including future resets. The button, progress bar, nav dot, and manual and automated purchases
  use the same state-based price; the reducer spends `cost × BITS_PER_BYTE`.
- Factory challenges and seeded Sprints/Hackathons retain their original first-KB-level unlock
  and 10 B ladder for run balance. As with other achievements, Factory challenge gameplay may
  earn the normal-save discount; a seeded Sprint or Hackathon progresses separately.
- `getGlobalTickspeedProductionMultiplier(level, overclockLevel = 0)` returns
  `(1 + GLOBAL_TICKSPEED_PRODUCTION_STEP * getOverclockMultiplier(overclockLevel)) ** level`.
  `null` is level 0 (×1); every level uses exactly the same step (no milestone bonuses).
- `buyGlobalTickspeedMultiplier(state)` spends Bytes (plus the mirrored Bits) to raise the level by 1 — a no-op if
  `isProductionFrozen`, if `isGlobalTickspeedMultiplierUnlocked` is false, or if there aren't enough
  Bytes. `state.globalTickspeedMultiplier` (the level) **resets to `null` (not-yet-bought) on both a
  real Prestige (`purgeGame`) and Scale Up (`scaleUpGame`)** — the same run-scoped reset the
  per-tier `tickspeedLevels` gets, since both are funded from balances prestige/Scale Up
  already wipe; unlike every other automation toggle/level in this section, which both leave
  untouched; see "Scale Up" below. The `autoGlobalTickspeed` automation toggle itself still carries over
  unchanged, so a Prestige or Scale Up with Auto Accelerate already bought just starts re-buying
  the level back up from scratch once Money allows.
- Clicking is optional: once Auto Accelerate is unlocked (Purge 8, see "Global automations unlock by Purge count" above), `tickGame` calls
  `buyGlobalTickspeedMultiplier` automatically every tick, so the level climbs on its own whenever
  Money allows — the manual button still works identically either way, since
  `buyGlobalTickspeedMultiplier` itself doesn't know or care whether it was called by a click or by
  `tickGame`.

#### The last tier's XP-funded tickspeed

A **separate** upgrade from the last tier's own resource-funded tickspeed level (which stays buyable
the whole time — see "Tickspeed multiplier" above). Once the **last tier**
(`TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1]`, read structurally) has been the target of a
successful Scale Up this cycle (`isLastTierTickspeedXpUnlocked` — with 10 tiers, exactly the run's 10th
Scale Up; maintainer-confirmed as "first Restage after 10 Scale Ups, then 10% additional XP each time"),
a **Restage** card appears on
MainPage below the Accelerate card (sharing its `SpeedCardsRow`). XP (`purge.xp`) is otherwise absent from the UI — this is
its one purpose.

- `isLastTierTickspeedXpUnlocked(state) = (state.scaleUpTierCounts?.[lastTier.id] ?? 0) >= 1` — revealing
  the last tier is not enough. Reset with `scaleUpTierCounts` on Prestige/Overclock.
- `state.lastTierXpConsumed` (run-scoped, default `0`) — cumulative XP spent this run; reset to 0 by
  Prestige and Scale Up (same as `purge.xp`). Never reduced by consumption itself.
- `getLastTierXpTickspeedMultiplier(xpConsumed) = (1 + LAST_TIER_XP_TICKSPEED_STEP) ** xpConsumed`
  (`LAST_TIER_XP_TICKSPEED_STEP = 0.01`; 37 XP = `1.01^37` ≈ ×1.446). `getEffectiveTierTickSpeedSeconds`
  multiplies it **on top of** the last tier's `getTickspeedProductionMultiplier(tickspeedLevels[lastTierId])`
  (and the global multiplier) — composing, not replacing.
- `getLastTierXpTickspeedMinConsumption(xpConsumed) = max(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR,
  ceil(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT * xpConsumed))` (10%, floor 1) — the minimum a
  single consumption must spend.
- `consumeXpForLastTierTickspeed(amount)` spends `amount` XP, adds it to `lastTierXpConsumed`, and
  resets every tier *except* the last's `owned`/`resources` to 0 plus Bits (`resources[MONEY_ID]`) to 0
  (`purchased`/levels untouched; the last tier's own counts untouched). No-op if not unlocked, if the
  last tier's own `owned` is 0 (nothing to speed up — see `docs/DESIGN_HISTORY.md`), if `amount` isn't a
  positive integer, is below the minimum, exceeds unspent XP, or production is frozen.
- `restageManually(amount)` — the player's Restage (MainPage button via the hook's `consumeXpForLastTierTickspeed`
  action, and the Daily-run `restage` action): requires a last-tier purchase since the last reset
  (`hasPurchasedRestageTier`), then allows the same consumption at any owned balance. Restaging at 0
  owned QB wipes every tier and Bits with nothing left producing — the real stall — and increments the lifetime
  `achievements.counters.emptyRestages` (only while `ACHIEVEMENTS_FEATURE.enabled`), earning **Quetta broke**
  (`quettaSpent`, `condition: { kind: 'counter', key: 'emptyRestages', min: 1 }`), whose regardless-of-balance credit
  is the way out.
- **Automation: the Auto Restage** (`autoXpTickspeed`, unlocked at Purge 32 (no PP); permanent across
  Prestige/Scale Up/Overclock/Era like the other global automations). While bought and
  `autoXpTickspeedEnabled` (pause via `setAutoXpTickspeedEnabled`, same Firmware row), `tickGame` calls
  `consumeXpForLastTierTickspeed(purge.xp)` through `runGlobalIntervalAutomation(…, 'restage', …)` —
  at most once per `getAutomationIntervalSeconds(state, 'restage')` (128 s × 0.9^level, upgraded via
  `buyAutomationIntervalUpgrade('restage')`), after the Purge / Overclock / Scale Up resets and before the spends (it wipes lower tiers, so it is the smallest reset) — and
  no-ops until all of that function's guards pass. The last tier's tier tickspeed autobuyer is separate
  and always drives the ordinary `buyTickspeedMultiplier`.
- **MainPage**: the Restage card (`aria-label="restage panel"`) shows the current XP multiplier,
  XP consumed and the next minimum, plus a `🧬 {XP} XP` button (`variant="smart"`, behind a
  `window.confirm`) that spends the entire unspent XP balance via `restageManually`. Disabled until the first
  last-tier purchase since the last reset, while XP is below the minimum, when the active challenge blocks
  Restage, or while production is frozen. After the purchase, the tooltip and confirmation warn if the current
  last-tier balance is 0.

#### Multiplier overflow safety

`getLastTierXpTickspeedMultiplier` compounds `(1 + LAST_TIER_XP_TICKSPEED_STEP) ** xpConsumed` (see
above) against `lastTierXpConsumed`. `1.01 ** xpConsumed` overflows to `Infinity` around `xpConsumed ≈
71,333`; `lastTierXpConsumed` now resets to 0 on every Prestige/Scale Up (see `purgeGame`/
`scaleUpGame` above), which makes reaching that magnitude far less likely than when this guard was first
added (it would need a single run, between resets, to earn and spend that much XP), but the guard is
kept regardless as defense in depth — a sufficiently long single run could still in principle drive it
there. Dividing `getEffectiveTierTickSpeedSeconds`'s period by an `Infinity` multiplier would
give exactly `0`, and an unguarded `0` period corrupts `tickGame`'s accumulator math: `ticksElapsed =
accumulated / 0` becomes `Infinity`, and `accumulated - ticksElapsed * tickSpeed` becomes `Infinity * 0 =
NaN` — which, via `clampNonNegative` treating any non-finite value as `0`, permanently zeroes the
produced tier's `owned`/`resources` on every subsequent tick (not a one-off glitch; the `NaN` accumulator
never recovers on its own). `getEffectiveTierTickSpeedSeconds` guards against this by falling back to
`MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS` (`1e-9`) whenever the computed period is non-finite or `<= 0` —
see its own row in the function table below.

### Prestige and the Googol freeze

Reaching Money ≥ `PURGE_THRESHOLD` (`layers.js`, `= GOOGOL * BITS_PER_BYTE` = 8e100 — "1 Googol
Bytes," expressed in Bits since `resources[MONEY_ID]` is Bits-denominated and a Byte is `BITS_PER_BYTE`
(8) Bits) freezes the entire economy. `GOOGOL` (1e100) itself is unchanged and still exported —
`getPrestigePointsAwarded`/`getMoneyExponent`/`getPurgePercent` deliberately keep keying off
its own clean exponent rather than `PURGE_THRESHOLD`'s messier one (an 8x constant factor is
negligible at this scale — see `docs/DESIGN_HISTORY.md`); only the actual freeze/Prestige *trigger*
uses `PURGE_THRESHOLD`. `isProductionFrozen(state)` (`engine.js`) is the
single source of truth: once true, `tickGame` returns the same state unchanged *unless* Auto Purge is
bought, in which case it keeps accumulating `autoPurgeAttemptBudget` and calls `purgeGame` the
instant that budget crosses 1. Either way,
`buyTier`/`buyTierQuantity`/`buyTierMaxLevels`/`buyTickspeedMultiplier`/`buyGlobalTickspeedMultiplier`/`consumeXpForLastTierTickspeed`
all no-op while frozen for manual purchases; `purgeGame` is the only action able to change state.
`MainPage` reads `isProductionFrozen` to disable every other control while frozen.

How the Prestige control is presented depends on `purge.count` (times ever purged), not
`purge.points`:

- **First time ever** (`purge.count === 0`): a mandatory `FullScreenOverlay`
  (`role="dialog" aria-modal="true"`) replaces the entire page, explaining what Prestige does, with a
  single auto-focused Prestige button and no dismiss control.
- **From the 2nd time onward**: a `TopPurgeBar` (`position: fixed`, with a `TopPurgeBarSpacer`
  reserving the same height so it never overlaps the `Header` underneath) shows a compact reminder +
  Prestige button over the disabled page. The bar's `flex-wrap: wrap` lets its reminder sentence wrap
  to two lines on narrow viewports, so the spacer's height (and `StickyBalances`' stuck offset when
  scrolled, see "Balances" above) is measured live off the bar's own `offsetHeight` via a
  `ResizeObserver` (`topPurgeBarHeight` state) rather than assumed as a fixed single-line constant —
  a hardcoded height would silently let a wrapped two-line bar overlap the content below it. Falls back
  to a single-line default (60px, i.e. the old `3.75rem` constant) in environments without
  `ResizeObserver` (e.g. jsdom in tests).

There used to also be a bottom `PrestigeCard` (Factory view) mirroring the analogous informational
`ScaleUpCard` below — it carried no Prestige button of its own (the PP header display, `PpHeaderCard`,
see "Balances (top HUD)" above, already doubles as the Prestige button once `canPurge`), so it was
purely informational: prestige progress/award preview, purged count, unspent PP, and Auto Purge
status. It has been removed entirely as redundant with the `TopPurgeBar`/`FullScreenOverlay`/
PP-header-as-button ways to trigger and observe Prestige — none of that information had anywhere else to
go for it to lose. Auto Purge's current interval (terse inline `formatIntervalShort`, e.g. `1024s`) shows on its Firmware → 🤖 Automation Global Automation row, which also carries its speed upgrade and pause Switch. Global automations are sequential (each needs the previous one, in the UI and the engine).

### Scale Up

A more frequent, cheaper soft-reset than real Prestige, available well before Money reaches
`PURGE_THRESHOLD` and, unlike every other soft/hard reset in the game, relevant from the very
first cycle — its gate walks through the tier ladder one tier at a time rather than sitting only on
the last tier. `state.scaleUpTargetTierIndex` (0-indexed into `TIER_DEFINITIONS`, starting at 0) is
the tier Scale Up is currently measured against — `getScaleUpTargetTier(state)` reads it directly,
clamped to the last tier's own index once reached (there's no tier past it to keep targeting).
`getScaleUpRequirement(state)` is **completed levels of the current target tier**. Each of the first
ten Scale Ups requires 3 completed levels on its target (the last unlocked tier); after all tiers
receive their first claim, repeated final-tier claims require 6, 9, 12, … completed levels
(completed levels = `purchaseLevels − 1`). This requirement
is separate from tier re-reveal: a predecessor reaching a level does not itself reveal a new tier —
only a successful `scaleUpGame` records the successor in `everUnlockedTierIds`. After a reset, a tier
already unlocked by a previous Scale Up within the same Overclock re-reveals when its predecessor
reaches **2 completed levels** (`purchaseLevels >= 3`). Each claim increments the per-tier Scale Up
count for the target and every earlier tier, producing the first-final-tier distribution
×1024, ×512, ×256, ×128, ×64, ×32, ×16, ×8, ×4, ×2; later final-tier claims double all ten again.

Because `scaleUpTargetTierIndex` only ever advances when Scale Up itself fires, a deferred Scale Up (Auto Scale Up off, or just not clicked) never permanently misses
its moment: it simply becomes available the instant its current target tier's own level (reset to 1
the last time Scale Up fired, or still whatever it organically grew to if Scale Up hasn't fired even
once this cycle) climbs past the requirement, however that happened to occur.

`scaleUpGame`'s reset pattern otherwise mirrors `purgeGame`'s, with two deliberate asymmetries:
`state.intro` (the Byte Foundry screen's own state — see "Byte Foundry" below) is carried over
completely untouched by Scale Up (and Overclock, below), Memory included — an intra-cycle soft
reset, not a new cycle — while a real Prestige keeps Memory (`bits`) and
never re-gates the Foundry, while still keeping the
Byte generator and its upgrades permanent (see "Byte Foundry" below and `purgeGame`'s row in the
function table). The second asymmetry: **`everUnlockedTierIds` preserves earlier records and adds the claimed target
and its successor** — unlike `purgeGame`/`overclockGame`, which reset the record to tier01. A
recorded successor re-reveals after the reset when its predecessor reaches 2 completed levels
(`purchaseLevels >= 3`); first-time recording happens only on the successful Scale Up. An already-unlocked autobuyer stays permanently active (its flag is untouched) and every tier's
`tickspeedLevels`/`purchaseLevels`/`purchaseLevelProgress` entries reset to their baseline (1/1/0
respectively), same as `owned`/`purchased` — resetting `purchaseLevels` also resets
`getPurchaseBlockSize` back down to `DEFAULT_PURCHASE_BLOCK_SIZE`, since it's derived from the last
tier's own level. `tierTickspeedAutobuyer`/`autoPurge`/
`autoScaleUp`/`autoGlobalTickspeed` (the automation toggles) all carry over
unchanged — but **`globalTickspeedMultiplier` (the level itself) resets to `null`**, same as its own
behavior across a real Prestige (see "The global tickspeed multiplier" above) — so neither a
repeatedly-Scale-Up'd nor a repeatedly-Purged run can keep stacking it for free.
`lastTierXpConsumed`/`purge.xp` reset to 0 the same way (see "The last tier's XP-funded tickspeed"
above) — everything XP-related is run-scoped, not permanent meta-progression. `purge.highestMilestone`
(the Bytes-exponent watermark `getXpMilestoneExponent` / `checkMilestones` grants further XP against) resets to the fresh initial
value here too, same as `purgeGame` — otherwise a fresh run (money reset to `MONEY_STARTING_AMOUNT`)
would earn no XP at all until money climbed back past wherever the previous run's peak left off. Unlike
`purgeGame`: `purge.points`/`count` are passed through completely untouched (Scale Up doesn't
award/spend PP) — also refuses while `isProductionFrozen`.
`scaleUpCount` and `scaleUpTierCounts` are run-scoped, NOT permanent: `scaleUpGame` increments the
aggregate count and each eligible tier's own count on every activation, but
**`purgeGame`/`overclockGame` reset them back to 0** — a real Prestige/Overclock is the bigger,
rarer reset, and Scale Up's per-tier multipliers are rebuilt from scratch each cycle;
`scaleUpTargetTierIndex`
and `everUnlockedTierIds` reset alongside it (via the same `...initial` fallback, no explicit
override needed in either function), so the tier ladder has to be re-earned from tier one again too.
`autoScaleUp` (the automation toggle deciding *whether* Scale Up fires automatically) is unaffected by
this and still carries over permanently, so a player who already bought it doesn't need to re-buy it
after a Prestige — it just starts re-accumulating `scaleUpCount`/`scaleUpTargetTierIndex` from 0 on
the next cycle. Can fire without a manual click once Auto Scale Up is bought.

`MainPage` surfaces this as a `ScaleUpCard` (cyan accent; Factory view only), rendered directly below
`TierList` sharing a `SpeedCardsRow` with `OverclockCard` (once revealed; both full-width rows below the tiers; Restage stacks under Accelerate above them) — `GlobalTickspeedCard` renders separately at the top of the Game
view (stacked with Restage once revealed), since it's the one control relevant before the last tier is even reachable (see "Global Tickspeed
card" in docs/MAINPAGE_REFERENCE.md). Unlike `OverclockCard` (still gated on `overclockEverRevealed`,
the last tier having ever been unlocked — see docs/MAINPAGE_REFERENCE.md), `ScaleUpCard` is always
shown — relevant from the very first cycle, well before the last tier even exists. The button
(the default `Button` size, same as the other three feature cards) shows `⏩ {targetTier.symbol} {completed}/{required}` (the 🏭 ×2 effect sits beside the card name, plus `· 🔓 TB` when the current target's successor is the Terabytes tier (`scaleUpUnlocksTB`))
— naming the target tier's symbol inline so it's always clear *which* tier's completed levels the
requirement is measured against (via `getScaleUpTargetTier`), not always the last tier's. The
requirement is already in completed levels; the displayed current count is
`state.purchaseLevels[targetTier.id] − 1`. Enabled once the raw engine requirement is met and disabled
while frozen — no `window.confirm` guard, since this is beneficial not destructive. Auto Scale Up shows
no status on Factory (no "Auto"/"Paused" chip); buying and pausing it live only on Firmware → Automation.

### Overclock

A second, rarer soft-reset than Scale Up, gated purely on the **last tier's completed level count**
(`purchaseLevels[lastTier.id] − 1`). `getOverclockRequirement(state)` requires **5 completed levels**
for the first claim; after each claim, the next requirement is the actual completed-level count the
previous claim was taken at plus `getOverclockRequirementStep(state)` — `OVERCLOCK_REQUIREMENT_STEP` (4) minus 1 per earned Overclock step achievement (`overclockStep1`–`3`), never below 1 — persisted as
`overclockLastClaimCompletedLevels`, so the threshold is dynamic, not a fixed ladder
(e.g. at step 4, claiming at 7 makes the next available at 11; claiming that at 11 → 15). The 5 is only a
minimum — the player may keep leveling before claiming. A claim sets the **Overclock level**
(`getOverclockLevel(state)` = `overclockLastClaimCompletedLevels`) to the whole completed-level count
reached; it **replaces** the previous value — nothing is banked or accumulated, so the multiplier
depends only on the final-tier level reached at the latest claim. For saves predating that field,
`getOverclockLevel` falls back to the old banked `overclockCount` (the field itself no longer exists
in new state).
`overclockGame` (`engine.js`) does everything `scaleUpGame` does EXCEPT keeping tiers permanently
unlocked — full resources/owned/purchased/tickspeedLevels/purchaseLevels/purchaseLevelProgress
reset, `globalTickspeedMultiplier` reset to `null`, `lastTierXpConsumed`/`purge.xp`/
`purge.highestMilestone` reset, every automation toggle (`tierTickspeedAutobuyer`/`autoPurge`/`autoScaleUp`/
`autoGlobalTickspeed`) carried over unchanged, `purge.points`/`count` passed through untouched —
**plus three differences**: unlike `scaleUpGame`, it does NOT carry `everUnlockedTierIds` through —
Overclock is the steeper reset and fully relocks every tier beyond the first, same as `purgeGame`
(so `scaleUpTargetTierIndex` also resets to 0 here, same as `purgeGame`, rather than being
incremented); it resets `scaleUpCount` and every `scaleUpTierCounts` entry back to 0 (wiping Scale
Up's per-tier multipliers back to their 1x baseline) instead of incrementing them; and it *sets*
`overclockLastClaimCompletedLevels` to the last tier's whole completed-level count (also the base of
the next requirement) — a late claim simply gets the higher level. Refuses
while `isProductionFrozen`, same as `scaleUpGame`.

The reward is **not** a separate multiplier stacked alongside the (Money-funded) global tickspeed
multiplier — it permanently raises that multiplier's own per-level growth rate instead, and it does so
*multiplicatively*, compounding with every level claimed.
`getOverclockMultiplier(overclockLevel) = (1 + OVERCLOCK_MULTIPLIER_STEP) ** overclockLevel`
(`OVERCLOCK_MULTIPLIER_STEP = 0.1`) is the growth factor: ×1 before any claim, ×1.1^L after a claim
taken at L completed final-tier levels. `getGlobalTickspeedProductionMultiplier(level, overclockLevel = 0)` applies that factor to the
single shared step and returns `(1 + GLOBAL_TICKSPEED_PRODUCTION_STEP *
getOverclockMultiplier(overclockLevel)) ** level`. Milestone levels use the same step. Because the
boosted rate is folded directly into the *existing* global tickspeed multiplier,
`getEffectiveTierTickSpeedSeconds` needs no separate third factor for Overclock — it still divides by
just the per-tier/XP-funded multiplier and the global tickspeed multiplier, and the latter's own value
already reflects whatever Overclock has done to it. A direct consequence: **Overclock has no effect at
all** while the global tickspeed multiplier is still at level 0/not yet bought — there's no level for the
boosted step to compound over — and any level already bought before an Overclock claim retroactively
compounds at the new, higher rate from then on, exactly like every other level (the boosted rate isn't
scoped to "levels bought after this point").

Two things distinguish this from the very first version of this mechanic, which also folded Overclock
into the global tickspeed track's own step (see `docs/DESIGN_HISTORY.md` for the full back-and-forth,
including a standalone-multiplier detour that was tried and then reverted back to folding): the step
now grows **multiplicatively** (×1.1 per level, compounding: 1% → 1.1% → 1.21% → …) rather than
additively (a flat percentage point added per activation), and the boost now applies to the
**same single per-level step at every level**; milestones remain UI/progression markers only.

`overclockLastClaimCompletedLevels` (the Overclock level) sits one rung above `scaleUpCount` in the reset hierarchy (Prestige > Overclock >
Scale Up): it's run-scoped like `scaleUpCount`, but **survives an ordinary Scale Up** (`scaleUpGame`
explicitly carries it over unchanged — see `scaleUpGame`'s own return object) rather than resetting on
every soft-reset the way `scaleUpCount` does. It resets to `null` only on a real Prestige (`purgeGame`
doesn't list it among its carried-over fields, so it falls through to `createInitialGameState()`'s
default, same mechanism `scaleUpCount` itself uses there). `overclockGame` replaces it with the last
tier's current completed-level count (same event that resets `scaleUpCount`). There is no PP-funded "Auto
Overclock" automation (unlike Scale Up's `autoScaleUp`) — Overclock is meant to be a deliberate,
occasional player decision given how much it costs the run (wiping Scale Up's bonus along with
everything else).

`MainPage` surfaces this as an `OverclockCard` (orange accent; Factory view only), rendered directly below
the tier list below Scale Up in the same `SpeedCardsRow` (#1137) (see "Scale Up"
above) — not grouped with `GlobalTickspeedCard`, which renders separately at the top of the Factory view.
Gated on `overclockEverRevealed` (see docs/MAINPAGE_REFERENCE.md), the same
progressive-disclosure pattern as the Scale Up card. The button (the default `Button` size) shows `⚡ {symbol} {completed}/{required}` — e.g. `⚡ QB 7/12` (the final tier's completed levels vs. the requirement); the fixed
per-level effect `🌐 +10%/lvl` sits beside the card name (no computed total rate). Like Scale Up, Overclock displays the raw one-based
engine level and requirement with a `-1` offset so both numbers indicate completed purchase levels;
the fill bar uses those same displayed values. Enabled once the raw engine requirement
is met and disabled while frozen — no `window.confirm` guard, same rationale as Scale Up (beneficial,
not destructive).

### Prestige info is hidden until first prestige

Prestige Points don't exist as a concept for the player until `isFirstRun` (`purge.count === 0`) is
false, so `MainPage` keeps every PP-related display/control out of the page during the first run:

- The top-level PP display `StatCard` doesn't render until `!isFirstRun` (`purge.count > 0`); the
  Firmware AppNav item appears once `isPerksPageRevealed` (first Prestige, any Reboot, a Power Auto-charge, or an unlocked Buy max — so it
  stays reachable after an Era resets the Prestige count to 0).
- Once that page is reachable, every purchase on it shows immediately — no separate "reveal one by
  one" teaser gate. The only exceptions are real prerequisites: Global Automation is a
  chain: Auto Accelerate → {Auto Restage, Auto Scale Up} (both open once Accelerate is owned, either order)
  → Auto Overclock (needs both) → Auto Purge (`autoPurge`) — engine-enforced. Every tier's Firmware → Automation rows (milestone badge until owned) are always listed.
- The sticky PP header display (`PpHeaderCard`, unspent PP + production-speed suffix once
  `isPrestigeSpeedBonusUnlocked(state)`) only renders once `!isFirstRun`.

The one exception is the first-ever `FullScreenOverlay` (shown the moment Money first reaches
`PURGE_THRESHOLD`),
whose body text does explain what PP are — the introduction of the mechanic at exactly the moment it
becomes relevant. This is a `MainPage`-only presentation choice — `engine.js` computes/stores PP
identically regardless of `purge.count`.

### Reset

The "↺ Reset current game…" button (`resetGame`, wipes the active save and starts a fresh game) is
always rendered in Settings → Reset & erase. It gates the actual `resetGame()` call behind a native
`window.confirm(...)` prompt (`buildResetActiveSlotConfirmMessage`). Cancelling leaves state
untouched. On acceptance, alongside `resetGame()`, the App handler navigates back toward the default
page (`'game'`, which the Foundry gate then overrides until `mainGameUnlocked`).

**"↺ Restart current Purge…"** (`restartPurge`, hidden until `intro.mainGameUnlocked`, disabled and engine no-op while `isProductionFrozen`) runs the shared `resetFactoryCycle(state, false)` + Cache Warm behind `buildRestartPurgeConfirmMessage`: no PP, no Purge count, no System-log entry, no achievement counters. An active challenge stays active with `activeSeconds` and `run` reset.

A further Danger-zone control, **"↺ Reformat Byte Foundry…"**, calls `resetByteFoundry` (also behind
`window.confirm` via `buildResetByteFoundryConfirmMessage`). It replaces `state.intro` with a fresh
`createInitialGameState().intro` — Data Stream balance → 0, Buffer → `INTRO_STARTING_CAPACITY`,
Compile, Bitrate, Disks and lake contents restart. Power tiers with their outbound Auto-charge
unlocked reset their held units, in-flight charges and purchase count. The others keep their held
units and next Cell price, independent of lake auto-buy. Charger unlocks and progress, Power reveal,
lifetime counters and paid-for Boosts survive. Capacity doublings to restore the recorded high
do not wipe Power, even if the last doubling rounds an old off-ladder high up. Later expansions
still apply the normal wipe. Reformat records replay targets in
`intro.foundryResetCaps` (Compile, Bitrate, disk highs, Capacity and lake highs).
`tickFoundryResetConvenience` (from `tickGame`, after Disk auto-fill) then auto-presses Combine,
   bit-funded Speed / Invest, and Provision Disk whenever their normal turn gates allow, capped at those
highs — Combine leaves Capacity on its doubling ladder; Capacity ×2 remains available up to the
FINAL pool's own end bound (`isMemoryCapacityAtCap`), not any one pool's own. Its Provision Disk step just ARMS the ordinary buffer-funded build (`provisionDisk`) and marks it replay-owned
(`intro.diskBuildQueuedByReplay = true`), so `tickQueuedDiskBuild` stops at the pre-reset boundary
(`getDiskReplayPassAllowance` — a fully pre-earned run of completed disks, now partially paid toward the next one) instead of
treating it as an unrestricted manual continuation. `normalizePoolMemoryCapacity`'s own
load-time `diskBuildQueued` auto-arm (see below) sets the same flag under the identical condition,
so reloading a save mid-replay can't reach the same gap via the save-load path instead.
`intro.mainGameUnlocked` is preserved when already true. Every non-`intro` field (Tiers, Prestige,
automations, …) is left unchanged. Unlike full Reset, it does not clear the save slot. Both
Danger-zone actions stay disabled while production is frozen at the Prestige threshold.

### Game state shape

`era.resetTrends` (optional; `game/resetTrends.js`) holds the run history of Restages, Scale Ups and Overclocks behind Stats → Reset trends.
It has no gameplay effect, survives every reset but a full Reset, and is absent until the first one is recorded. Shape: that file's header;
rules: `docs/MAINPAGE_REFERENCE.md` "Stats page".

```js
{
  resources:  { base: 10, tier01: 0, … },        // amount owned per resource id (keyed by costResourceId/MONEY_ID;
                                                  // 'base' is MONEY_ID, displayed as "Bits")
  owned:      { tier01: 0, tier02: 0, … },       // generator count per tier id (drives production)
  purchased:  { tier01: 0, tier02: 0, … },       // lifetime purchase count per tier id — display/back-compat
                                                  // only now; no longer drives cost scaling or production
                                                  // doubling (see purchaseLevels/purchaseLevelProgress below)
  purchaseLevels: { tier01: 1, tier02: 1, … },   // current level per tier id (1-indexed) — drives cost
                                                  // (getTierCost) and the purchase-milestone production
                                                  // doubling (getPurchaseMilestoneMultiplier). Tracked
                                                  // directly, incremented purchase-by-purchase in buyTier,
                                                  // NOT derived from `purchased` via division — the block
                                                  // size a level requires can change over a run (see
                                                  // getPurchaseBlockSize), so there's no fixed divisor to
                                                  // derive a level from after the fact. Resets to 1 for
                                                  // every tier on Prestige and Scale Up, same as owned/purchased
  purchaseLevelProgress: { tier01: 0, tier02: 0, … }, // how many of the current level's pieces are already
                                                  // bought — 0 up to (but not including) whatever
                                                  // getPurchaseBlockSize(state) currently is; reaching that
                                                  // value completes the level (see buyTier), resetting this
                                                  // back to 0 and advancing purchaseLevels[tierId] by 1.
                                                  // Resets to 0 for every tier on Prestige and Scale Up
  autobuyers: { tier01: null, tier02: null, … }, // null = not yet unlocked (see
                                                  // applyAutobuyerMilestones — a free, permanent,
                                                  // prestige-count-milestone-triggered unlock, no PP
                                                  // cost and no Money-funded activation path); once
                                                  // unlocked, a plain truthy flag —
                                                  // its value no longer means anything beyond "unlocked"
                                                  // (see tickspeedLevels below for the actual tickspeed
                                                  // level, tracked independently). An unlocked tier
                                                  // self-buys units automatically every tick; never reset
                                                  // by prestige/Scale Up
  autobuyersEnabled: { tier01: true, tier02: true, … }, // permanent per-tier flag, default true: whether
                                                  // this tier's unit-buying autobuyer (once unlocked, see
                                                  // autobuyers above) currently acts — split "unlocked"
                                                  // from "enabled" the same way the global automations'
                                                  // own *Enabled fields do (see "Pause/resume for
                                                  // per-tier automations" below). Meaningless (a no-op to
                                                  // toggle, see setAutobuyerEnabled) while
                                                  // autobuyers[tierId] is still null. Never reset by
                                                  // prestige/Scale Up
  tickspeedLevels: { tier01: 1, tier02: 1, … },  // per-tier level for that tier's own
                                                  // Money-funded tickspeed multiplier (see
                                                  // getTickspeedProductionMultiplier/buyTickspeedMultiplier
                                                  // — speeds up delivery frequency, not the amount
                                                  // delivered) — starts at 1 (baseline, no speed bonus) and
                                                  // is buyable from the moment the tier itself is unlocked,
                                                  // with no PP prerequisite and no bearing from autobuyers
                                                  // above. Resets to 1 for every tier on Prestige and Scale
                                                  // Up, same as owned/purchased
  autobuyerAttemptBudgets: { tier01: 0, tier02: 0, … }, // fractional purchase-attempt budget per tier accumulated
                                                          // each tick at a flat rate of 1 (independent of
                                                          // tickspeed level) and drained
                                                          // by 1 per successful autobuyer purchase — see tickGame
  tierTickspeedAutobuyer: { tier01: false, tier02: false, … }, // permanent per-tier flag: whether this
                                                          // tier's own tickspeed multiplier upgrades
                                                          // itself automatically — unlocked automatically
                                                          // at its own (later) prestige-count milestone
                                                          // (see applyAutobuyerMilestones/tickGame), no PP
                                                          // cost, no autobuyer-unlock prerequisite,
                                                          // never reset by prestige
  tierTickspeedAutobuyerEnabled: { tier01: true, tier02: true, … }, // permanent per-tier flag, default
                                                          // true: whether this tier's tier tickspeed
                                                          // autobuyer (once bought, see
                                                          // tierTickspeedAutobuyer above) currently acts —
                                                          // split "unlocked" from "enabled" the same way
                                                          // autobuyersEnabled splits from autobuyers above
                                                          // (see setTierTickspeedAutobuyerEnabled). Never
                                                          // reset by prestige/Scale Up
  tierProductionAccumulators: { tier01: 0, tier02: 0, … }, // fractional seconds banked per tier toward its next
                                                          // production batch, incremented every tick by
                                                          // elapsedSeconds and drained once it crosses that
                                                          // tier's getTierBaseTickSpeedSeconds — see "Tier
                                                          // production tickspeed" above. Resets to 0 on every
                                                          // prestige, same as autobuyerAttemptBudgets
  autoPurge: null,                                    // permanent GLOBAL level (not per-tier — only one to
                                                          // buy/upgrade), null = not yet bought: how many times
                                                          // PP have been spent to make Prestige automatic and
                                                          // faster (see applyAutobuyerMilestones/tickGame) — never reset
  autoPurgeSettings: { targetPpExponent: 0, minSeconds: 0, bestMultiplier: 0 }, // permanent; Auto Purge conditions (0 = off), carried through Purge/Scale Up/Overclock/Reboot
  autoPurgeEnabled: true,                             // permanent GLOBAL flag, default true: whether
                                                          // Auto Purge (once bought — see autoPurge above)
                                                          // currently acts — split "unlocked" from "enabled" so
                                                          // pausing doesn't lose the level/PP invested (see
                                                          // setAutoPurgeEnabled/tickGame, "Pause/resume for
                                                          // the global automations" above). Meaningless
                                                          // (a no-op to toggle) while autoPurge is null; never
                                                          // reset by Prestige/Scale Up, same permanence as
                                                          // autoPurge itself
  globalTickspeedMultiplier: null,                       // RUN-SCOPED GLOBAL level (not per-tier — only
                                                          // one to buy/upgrade, mirroring autoPurge
                                                          // above), null = not yet bought: how many times
                                                          // Money (not PP) has been spent on the global
                                                          // tickspeed multiplier, speeding up EVERY tier's
                                                          // delivery frequency by another 1% per level, not
                                                          // the amount delivered (see
                                                          // getGlobalTickspeedProductionMultiplier/
                                                          // buyGlobalTickspeedMultiplier) — reset to null by
                                                          // both a real Prestige and Scale Up (see
                                                          // purgeGame/scaleUpGame/"Scale Up" above), same
                                                          // as tickspeedLevels — unlike every other
                                                          // permanent automation toggle/level in this state
                                                          // shape, which both leave untouched
  autoPurgeAttemptBudget: 0,                          // fractional Auto Purge attempt budget, accumulated
                                                          // every tick (frozen or not) by
                                                          // getAutoPurgeAttemptRate(autoPurge) once bought
                                                          // — see tickGame. Resets to 0 on every prestige, same
                                                          // as autobuyerAttemptBudgets
  scaleUpCount: 0,                                       // RUN-SCOPED total count of Scale Up activations;
                                                          // display/history only, while the per-tier counts below
                                                          // drive production.
                                                          // Never reset by Scale Up itself (it's the thing being
                                                          // incremented), but IS reset to 0 by a real Prestige,
                                                          // unlike every permanent flag/level around it — see
                                                          // "Scale Up" below
  scaleUpTierCounts: {},                                 // RUN-SCOPED activation counts keyed by tier id;
                                                          // getTierScaleUpMultiplier applies 2^count to each tier.
                                                          // Scale Up increments the target tier and every earlier tier;
                                                          // Prestige and Overclock reset all entries to zero.
  scaleUpTargetTierIndex: 0,                             // RUN-SCOPED index into TIER_DEFINITIONS Scale Up
                                                          // currently targets (see getScaleUpTargetTier/
                                                          // getScaleUpRequirement/scaleUpGame below) — climbs by
                                                          // exactly 1 on every activation, unconditionally;
                                                          // deliberately unbounded (not clamped to the last tier),
                                                          // final-tier requirements progress 3, 6, 9, and so on. Reset to 0 by a real Prestige/Overclock,
                                                          // same as scaleUpCount and everUnlockedTierIds — see
                                                          // "Scale Up" below
  overclockLastClaimCompletedLevels: null,               // RUN-SCOPED (but Scale-Up-surviving) Overclock level: the
                                                          // last tier's completed levels at the latest claim
                                                          // (null before the first). Replaced — never accumulated — by
                                                          // each claim (overclockGame). Scales the global tickspeed
                                                          // multiplier's per-level step by
                                                          // (1 + OVERCLOCK_MULTIPLIER_STEP) ** level
                                                          // (getOverclockMultiplier), and the next requirement is
                                                          // level + getOverclockRequirementStep (4 → 1). Never reset by Scale
                                                          // Up — only by a real Prestige — see "Overclock" below
  computeAutoChargeEnabled: true,                        // permanent pause switch for ALL Power Auto-charge boundaries (Firmware → Automation);
                                                          // paused = no NEW timed reserve merge starts (in-flight finishes; instant merge unaffected)
  autoXpTickspeed: false,                                // permanent GLOBAL flag: Auto Restage unlocked (Purge 32); survives Prestige/Scale Up/Overclock/Era
  autoXpTickspeedEnabled: true,                          // permanent pause/resume preference for Auto Restage
  autoScaleUp: false,                                    // permanent GLOBAL flag: Auto Scale Up unlocked (Purge 16) — eligible Scale Up
                                                          // claims automatic at every target, including the final tier
                                                          // (see applyAutobuyerMilestones)
  autoScaleUpEnabled: true,                              // permanent GLOBAL flag, default true: whether Auto
                                                          // Scale Up (once bought) currently acts — split from
                                                          // autoScaleUp the same way autoPurgeEnabled splits
                                                          // from autoPurge above (see setAutoScaleUpEnabled/
                                                          // tickGame). Never reset by Scale Up or prestige
  autoGlobalTickspeed: false,                            // permanent GLOBAL flag: Auto Accelerate unlocked (Purge 8) — the
                                                          // (Money-funded) global tickspeed multiplier upgrade
                                                          // itself automatically every tick once affordable (see
                                                          // applyAutobuyerMilestones) — never reset by Scale Up or
                                                          // prestige
  autoGlobalTickspeedEnabled: true,                      // permanent GLOBAL flag, default true: whether the
                                                          // Auto Accelerate (once bought) currently
                                                          // acts — split from autoGlobalTickspeed the same way
                                                          // autoPurgeEnabled/autoScaleUpEnabled split from
                                                          // their own parent flags above (see
                                                          // setAutoGlobalTickspeedEnabled/tickGame). Never reset
                                                          // by Scale Up or prestige
  lastTierXpConsumed: 0,                                 // RUN-SCOPED GLOBAL counter: cumulative total XP
                                                          // spent via consumeXpForLastTierTickspeed within the
                                                          // current run — each XP spent compounds another 1%
                                                          // into the last tier's own delivery frequency (see
                                                          // getLastTierXpTickspeedMultiplier). Reset to 0 by
                                                          // both Prestige and Scale Up (see purgeGame/
                                                          // scaleUpGame), same as purge.xp below — never
                                                          // reset by consumeXpForLastTierTickspeed itself
                                                          // (only grows within a run)
  lastTierLevelCreditTimer: 0,                           // RUN-SCOPED seconds banked toward the next last-tier
                                                          // (QB) level credit (see getLastTierLevelCreditIntervalSeconds).
                                                          // Reset by Purge / Scale Up / Overclock / Reboot.
  accelerateBoughtThisCycle: false,                       // CYCLE-SCOPED: an Accelerate level was bought this Purge cycle
                                                          // (carried through Scale Up/Overclock, reset by Purge/Reboot);
                                                          // retained for compatibility; no longer gates Overclock Fast.
  manualPurchaseThisCycle: false,                         // CYCLE-SCOPED: a manual Buy this Purge cycle (hook's `withManualPurchaseMark`); reset by Purge/Reboot, carried through Scale Up/Overclock; legacy saves infer it from purchase/Scale Up/Overclock/Accelerate history
  everUnlockedTierIds: { tier01: true, tier02: false, … }, // RUN-SCOPED per-tier record. A successful Scale Up
                                                          // preserves earlier records and adds its target and
                                                          // successor. Recorded successors re-reveal at predecessor
                                                          // raw level 2; first-time recording requires the claim.
                                                          // Prestige and Overclock reset this to tier01 only.
  purge:   { xp: 0, points: 0, count: 0, highestMilestone: 1, cycleSeconds: 0, highestAward: 0, remindMeLaterWait: null }, // cycleSeconds: seconds since last Purge (resets on Purge/Reboot); highestAward: max PP award since last Reboot (Purge keeps the max, Reboot resets)
                                                          // remindMeLaterWait: current visible-play wait, cleared on load.
                                                          // xp is earned via money milestones (see
                                                          // checkMilestones); its one use is funding
                                                          // consumeXpForLastTierTickspeed (see "The last
                                                          // tier's XP-funded tickspeed" above) — otherwise
                                                          // still absent from the rest of the UI. RUN-SCOPED,
                                                          // unlike points/count below — both purgeGame and
                                                          // scaleUpGame reset it to 0, same as
                                                          // lastTierXpConsumed;
                                                          // points is the spendable Prestige Point balance
                                                          // (earned via purgeGame, spent on Firmware
                                                          // automations / Compression / Compute Flops —
                                                          // see "Prestige Points, autobuyer unlock, and the
                                                          // tickspeed multiplier") — permanent, never reset by
                                                          // Scale Up, only added to by purgeGame;
                                                          // count is the number of times ever purged (renamed
                                                          // from the old `level` field), driving first-run UI
                                                          // and getPrestigeProductionMultiplier (1 + 0.1 × count once bought
                                                          // ); prestige itself
                                                          // is gated on Money ≥ PURGE_THRESHOLD, not xp or points.
                                                          // highestMilestone (the Bytes-exponent watermark
                                                          // getXpMilestoneExponent / checkMilestones grants further xp against) resets
                                                          // to the fresh default on purgeGame (consistent
                                                          // with Money itself resetting) but is left untouched
                                                          // by scaleUpGame — a pre-existing asymmetry, unrelated
                                                          // to xp's own reset above
  computeFlops: {                                         // PP Compute (Flops) screen — see "PP Compute (Flops)"
                                                          // above. pageUnlocked latches true once PP >= reveal;
                                                          // owned counts permanent across Prestige; cumulativeBoost
                                                          // per Factory tierId resets each Prestige cycle
    pageUnlocked: false,
    owned:      { flop01: 0, … flop10: 0 },
    cumulativeBoost: { tier01: 0, … tier10: 0 },
  },
  intro: {                                                // the Byte Foundry screen's own state — see "Byte
                                                          // Foundry" below. A currency pool entirely separate
                                                          // from resources.base until the manual/auto
                                                          // conversions into owned Kilobytes. TWO GROUPS:
                                                          // "Memory" (bits) is KEPT through
                                                          // a real Prestige (in the same object as
                                                          // resources/owned — see purgeGame); the Byte
                                                          // generator itself and every upgrade to it
                                                          // (byteCreated/capacity) are PERMANENT,
                                                          // carried over unchanged like an unlocked autobuyer.
                                                          // mainGameUnlocked is ALSO now PERMANENT (see
                                                          // latchMainGameUnlocked above) — a one-time-ever
                                                          // latch, never reset by purgeGame or Era
                                                          // ascension, only by a full Reset.
                                                          // No manual transfer UI exists any more — only the
                                                          // always-on auto-convert, driven by tier01's own
                                                          // purchaseLevels/purchaseLevelProgress (see
                                                          // "purchaseLevelProgress" below), which reset like
                                                          // every other tier's on prestige, same as any other
                                                          // tier — no field of its own here.
                                                          // scaleUpGame/overclockGame carry the whole object
                                                          // through completely untouched either way
                                                          // (intra-cycle soft resets, not new cycles). A full
                                                          // Reset restarts everything, generator included
                                                          // (createInitialGameState called directly, nothing
                                                          // carried over). Nothing here ever fully "freezes" —
                                                          // there is no completed-style flag, and no cap either.
    bits: 0,                                              // Data Stream balance — tappable/producible,
                                                          // capped at Buffer. Was always an integer before the
                                                          // fill-based Speed multiplier (point 4a above) made
                                                          // tickIntroProduction's own per-tick delivery
                                                          // continuous; can be fractional now. Kept through Prestige (Reboot zeroes it).
                                                          // `tickIntroProduction` delivers continuously now
                                                          // (rate × elapsed), so no accumulator field exists.
    capacity: 8,                                          // PERMANENT. Data Stream Buffer / pool Memory
                                                          // Capacity. Starts at INTRO_STARTING_CAPACITY;
                                                          // remains on the doubling ladder across Combine /
                                                          // load / Era when byteCreated, clamped only if
                                                          // it exceeds the active pool ceiling.
                                                          // Displayed in binary units (B/KiB/MiB/…), not SI
    byteCreated: false,                                   // PERMANENT. One persistent Byte generator — a
                                                          // flag, not a counter (only ever one)
    mainGameUnlocked: false,                              // PERMANENT — a one-time-ever latch (see
                                                          // latchMainGameUnlocked above), never reset by
                                                          // purgeGame or Reboot. True the instant
                                                          // Storage's own capacity threshold is crossed
                                                          // (isStorageUnlocked) — drives App.jsx's page
                                                          // routing gate. NOT a freeze flag — the Byte
                                                          // Foundry stays fully interactive well past this
                                                          // point
    capacityUpgradeQueued: false,                         // Upgrade Capacity running; tickCapacityUpgradeDrain pulls into capacityUpgradeProgress.
    capacityUpgradeProgress: 0,                           // Bits accumulated toward the upgrade (cost = capacity).
                                                          // Survives Prestige; cleared by Reset Byte
                                                          // Foundry / Era, by a completed upgrade,
                                                          // and on load only if it can never fire.
    disks: {},                                            // PERMANENT. { [capacityBits]: count } of
                                                          // currently-FULL Disks of that size — see
                                                          // tickDiskAutoFill/pullDiskForCurrentLevel. A full
                                                          // disk's contents ride through a real Prestige
                                                          // untouched, and Memory (bits) is kept too
    disksBuiltTotal: {},                                  // PERMANENT. { [capacityBits]: cumulative count }
                                                          // of every disk ever built (constructed) at that
                                                          // size, full or empty — pulling never decrements
                                                          // this; drives getDiskSize's one-way ladder
                                                          // advance. Empty count = builtTotal - disks
    diskCache: {},                                        // PERMANENT. { [capacityBits]: bits currently
                                                          // held } in that size array's always-full
                                                          // cache. Steady full; empties on completed
                                                          // read-cache → disk flush or a level-1 tier's
                                                          // automatic cache pull. See tickDiskAutoFill.
                                                          // 0..size, conceptually split into
                                                          // DISK_CACHE_BLOCK_COUNT (8) equal blocks for
                                                          // display — see tickDiskLevelOneCachePull
    diskReadCacheFlush: {},                               // PERMANENT. Carried through a real Prestige
                                                          // unchanged, same as diskBuild below.
                                                          // { [sizeBits]: { remainingSeconds, totalSeconds } }
                                                          // while a read-cache → disk flush is in flight.
                                                          // Duration at start = one block ÷ production rate.
    diskBuild: null,                                      // PERMANENT. null when no array is currently
                                                          // mid-build, otherwise { size, remainingSeconds,
                                                          // totalSeconds } for the one disk array build in
                                                          // progress — see provisionDisk/tickProvisionDisk.
                                                          // Only one size is ever buildable at a time.
                                                          // While set, every IO operation against that
                                                          // size's array is disallowed ("the array rebuild")
    diskProvisionPasses: {},                              // PERMANENT. { [capacityBits]: passes banked } toward
                                                          // that size's next disk — FRACTIONAL; each pass is
                                                          // exactly `size` bits drawn from the pool buffer at the
                                                          // pool's base Bandwidth × tap bonus (tickQueuedDiskBuild).
                                                          // getDiskProvisionPassesRequired (N for the Nth disk)
                                                          // passes complete a disk; cleared for that size then.
    diskBuildQueued: false,                               // PERMANENT. true while a Provision Disk build is ARMED
                                                          // (provisionDisk / queueDiskBuild): tickQueuedDiskBuild
                                                          // draws from the pool buffer every tick while it is
                                                          // Provision Disk's turn; clears when the disk completes
                                                          // (or a replay cap is reached). Outranks Compute only
                                                          // while armed (isProvisionDiskInProgress).
    diskWriteCache: {},                                   // PERMANENT. Carried through a real Prestige
                                                          // unchanged, same as diskBuild above.
                                                          // In-flight upward merges; empty at rest.
                                                          // See tickDiskWriteCache.
    dataLakes: { … },                                     // PERMANENT across real Prestige (see purgeGame).
                                                          // One lake per storage denomination (KB … QB), fed by
                                                          // that pool's own overflow (see tickPoolBufferFill):
                                                          // { depositedUnits, fillBits, purchased,
                                                          // boostersUnlocked, autoConvertActive, capacityLevel,
                                                          // boosterAuto (era-long auto-buy latch) }.
                                                          // Reboot resets with the
                                                          // rest of the Foundry via buildEraIntroReset
                                                          // (...initial.intro) — see "Reboot" above
    computeCores: 0,                                      // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or the
                                                          // extended COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the
                                                          // Core -> Node boundary's own auto-merge is unlocked (see
                                                          // getComputeEntityEffectiveCap/getComputeReserveHeld) —
                                                          // buyBooster now pauses purchases at whichever cap
                                                          // currently applies (an earlier version let it push past
                                                          // this uncapped, Data-Lake-limited rather than
                                                          // inventory-capped; reverted — see
                                                          // docs/DESIGN_HISTORY.md). Granted by
                                                          // buyBooster (tier 1) — spending that tier's
                                                          // Data Lake's own banked units, instantly. Spent 1 at a
                                                          // time by activateComputeBoost below
    computeCoresEverEarned: 0,                            // PERMANENT, UNCAPPED lifetime counter — incremented
                                                          // alongside computeCores by every successful tier-1
                                                          // Booster (always instant), but never
                                                          // decremented by spending/merging.
                                                          // computeMergePageUnlocked below gates on this, not the
                                                          // live computeCores balance
    computeNodes: 0,                                      // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Node ->
                                                          // Cluster boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeCoresIntoNode (pre-unlock,
                                                          // instant, 8 computeCores -> 1) or by a completed Core ->
                                                          // Node reserve merge post-unlock (see issue #321). Also
                                                          // the input to mergeComputeNodesIntoCluster below
    computeClusters: 0,                                   // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Cluster ->
                                                          // Network boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeNodesIntoCluster (8
                                                          // computeNodes -> 1), itself the input to
                                                          // mergeComputeClustersIntoNetwork below
    computeNetworks: 0,                                   // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Network ->
                                                          // Grid boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeClustersIntoNetwork (8
                                                          // computeClusters -> 1), itself the input to
                                                          // mergeComputeNetworksIntoGrid below
    computeGrids: 0,                                      // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Grid ->
                                                          // Fabric boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeNetworksIntoGrid (8
                                                          // computeNetworks -> 1), itself the input to
                                                          // mergeComputeGridsIntoFabric below
    computeFabrics: 0,                                    // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Fabric ->
                                                          // Cloud boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeGridsIntoFabric (8
                                                          // computeGrids -> 1), itself the input to
                                                          // mergeComputeFabricsIntoCloud below
    computeClouds: 0,                                     // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Cloud ->
                                                          // Datacenter boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeFabricsIntoCloud (8
                                                          // computeFabrics -> 1), itself the input to
                                                          // mergeComputeCloudsIntoDatacenter below
    computeDatacenters: 0,                                // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the Datacenter ->
                                                          // Supercomputer boundary's own auto-merge is unlocked.
                                                          // Incremented by mergeComputeCloudsIntoDatacenter (8
                                                          // computeClouds -> 1), itself the input to
                                                          // mergeComputeDatacentersIntoSupercomputer below
    computeSupercomputers: 0,                             // PERMANENT, capped at COMPUTE_ENTITY_CAP (10), or
                                                          // COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once the
                                                          // Supercomputer -> Megacomputer boundary's own auto-merge
                                                          // is unlocked.
                                                          // Incremented by mergeComputeDatacentersIntoSupercomputer
                                                          // (8 computeDatacenters -> 1), itself the input to
                                                          // mergeComputeSupercomputersIntoMegacomputer below
    computeMegacomputers: 0,                              // PERMANENT, capped at COMPUTE_ENTITY_CAP (10) — top of
                                                          // the merge chain, no outbound boundary of its own, so no
                                                          // extended-cap exception applies here.
                                                          // Incremented by
                                                          // mergeComputeSupercomputersIntoMegacomputer (8
                                                          // computeSupercomputers -> 1). Top of the merge chain
                                                          // today — nothing spends a Megacomputer yet (see #280)
    computeMergePageUnlocked: false,                      // PERMANENT, one-time reveal latch for ComputePage —
                                                          // never re-clears once true. Flips inside
                                                          // latchComputeMergePageIfNeeded (called from
                                                          // buyBooster) the
                                                          // instant computeCoresEverEarned (above, not the live
                                                          // computeCores balance) first reaches
                                                          // COMPUTE_CORES_PER_NODE (8)
    chargerUnlockProgress: {},                            // { [autoFlagField]: 0..10 } charges toward each boundary's Charger (getChargerUnlockProgress); permanent
    autoMergeCoresIntoNode: false,                        // PERMANENT — each flipped once by the 10th charge (above) or the matching
    autoMergeNodesIntoCluster: false,                     // enableAutoMerge* action (sacrifices exactly
    autoMergeClustersIntoNetwork: false,                  // COMPUTE_ENTITY_CAP (10) held units of that
    autoMergeNetworksIntoGrid: false,                     // merge's OWN output entity, not its whole live
    autoMergeGridsIntoFabric: false,                      // count — see getComputeEntityEffectiveCap above),
    autoMergeFabricsIntoCloud: false,                     // permanently switching that boundary's merging over
    autoMergeCloudsIntoDatacenter: false,                 // to the reserve-pool system below (automatic = timed,
    autoMergeDatacentersIntoSupercomputer: false,         // manual tap = instant) — see issues #316/#321. The OLD instant
    autoMergeSupercomputersIntoMegacomputer: false,       // merge function becomes a permanent no-op for that
                                                          // boundary once its flag flips true
    computeChargeSeconds: {},                             // RUN-SCOPED manual Charge progress per boundary ({ [boundaryIndex]: seconds }); dropped by Purge/Reboot/Reformat, nothing is spent until its merge
    computeCoresMergeRemainingSeconds: 0,                 // PERMANENT — carried through a real Prestige unchanged
    computeNodesMergeRemainingSeconds: 0,                 // (not run-scoped like computeBoosts
    computeClustersMergeRemainingSeconds: 0,              // below), since an in-flight merge represents already-
    computeNetworksMergeRemainingSeconds: 0,              // committed tokens that shouldn't be lost to a Prestige
    computeGridsMergeRemainingSeconds: 0,                 // transition — it just keeps counting down seamlessly.
    computeFabricsMergeRemainingSeconds: 0,               // 0 = idle, > 0 = a reserve merge in flight for that
    computeCloudsMergeRemainingSeconds: 0,                // boundary — see startComputeMergeReserve/
    computeDatacentersMergeRemainingSeconds: 0,           // tickComputeMergeReserveTimer and issue #321
    computeSupercomputersMergeRemainingSeconds: 0,
    computeBoosts: {},                                    // Preserved on regular manual/Auto-Purge,
                                                          // carried through untouched by Scale Up/Overclock.
                                                          // { [boostType]: { queue: [tierIndex, …], remainingSeconds } }
                                                          // — see activateComputeBoost/tickComputeBoost
    dataStreamTapBonusPercent: 0,                         // Resets on real Prestige, Reboot and Foundry Reformat.
                                                          // Data Stream's own decaying production and upgrade-drain Ping bonus —
                                                          // see point 4a above / tapIntroBit / tickFillMultiplierDecay
    poolTapBonusPercents: {},                             // Same reset posture as the Data Stream Ping bonus. { [poolIndex]:
                                                          // decaying tap bonus } — see tapPoolBuffer above
  },
}
```

`owned[tierId]` and `resources[tierId]` for the same tier id always move together — buying a tier, producing
it via the tier above's tick, an autobuyer's automatic purchase, and spending it on that tier's own autobuyer
upgrade all update both by the same amount. They represent "how many generators you have" and "how much of
that tier's resource you can spend" respectively, which happen to be the same number by design. `purchased`
is separate: still incremented on every purchase, but no longer used to scale cost or drive
production doubling directly (see "The (configurable) purchase block size and tier levels" above) —
`state.purchaseLevels[tierId]`/`state.purchaseLevelProgress[tierId]` do that now, tracked directly
rather than derived from `purchased`. Production still doubles every time a tier completes another
level (`getPurchaseMilestoneMultiplier` — every 10th such level is a bigger ×10 milestone instead) —
the same boundary where `getTierCost`'s cost-epoch exponent steps up, regardless of whether those
purchases were manual or automatic.

### Key engine functions (`src/game/engine.js`)

| Function | Signature | Purpose |
|----------|-----------|---------|
| `isBuyMaxUnlocked` | `state → boolean` | Buy max mode unlock: `buyMaxRush` achievement earned, or legacy `state.buyMaxUnlocked` |
| `recordRapidClick` / `resetRapidClicks` | `(rush, key, nowMs) → { rush, hit, count }` / `() → rush` | Pure same-button click-run tracker for the Click fast achievement; `withRapidClickBest(count)` records the best run in counter `maxRapidClicks` (≥ `BUY_MAX_RUSH_CLICKS` earns it) |
| `buyCacheWarm` / `applyCacheWarm` / `getCacheWarmTier` | `state → state` / `state → tier` | 20 PP one-time `cacheWarmUnlocked`; `applyCacheWarm` completes level 1 of `getCacheWarmTier(state)` — the tier of the highest Storage pool being filled: the highest pool live by Data Stream Capacity (`getVisibleStoragePoolCount`), with or without disks; pool N ↔ tier N; at least tier01; independent of the disk-unlock chain, so it is unaffected by earlier pools being incomplete or flushed — free, revealing it, after `purgeGame`/`scaleUpGame`/`overclockGame`/`exitChallenge`/`eraGame` (only when the reset fired) and on purchase (owned/purchased += remaining block, level → 2) after `purgeGame`, `exitChallenge`, `restartPurge`, `eraGame` and on purchase; no-op inside a challenge or past level 1 |
| `getMaxOfflineSeconds` / `getSleepModeCapLevel` / `getSleepModeCapUpgradeCost` / `buySleepModeCapUpgrade` | see "Offline progress" | Sleep mode cap: 4 h + 4 h × `sleepModeCapLevel` (0–5), costs 4/40/400/4,000/40,000 PP |
| `isPerksPageRevealed` | `state → boolean` | Firmware AppNav reveal — `isChallengesPageRevealed` (`purge.count >= 1 \|\| era.count >= 1`, or any Auto-charge bought) or `isBuyMaxUnlocked`; PerksPage then shows each tab/category only once usable |
| `buyTierMaxLevels` | `tierId → state → state` | Buy max for a Factory tier: every affordable FULL level from zero progress; partial progress / no affordable full level falls back to `buyTierQuantity`; no-op while frozen |
| `getTierMaxLevelsPreview` | `(state, tierId) → { levels, cost }` | What one `buyTierMaxLevels` click would buy (`levels: 0` when it would fall back) |
| `repeatPurchaseMax` | `action → state → state` | Chains a one-level purchase action until it returns the same reference (cap `BUY_MAX_ITERATION_CAP`) |
| `createInitialGameState` | `() → state` | Fresh state derived from `TIER_DEFINITIONS`; `resources` is pre-populated with every `costResourceId`/`producesResourceId`, not just money |
| `getTierCost` | `(tier, level) → number` | Returns the fixed PER-UNIT price: `baseCost * 10^(getTierCostExponent(tier, epoch) - 1)`, epoch = `level - 1` — each level multiplies `baseCost` by 10 raised to (that level's cost-epoch exponent − 1): 1, 2, 3 for epochs 0, 1, 2 on every Factory tier, then growing by a per-tier spacing that starts at tierNumber (tier01 1 … tier10 10) and rises by 1 after every `TIER_COST_SPACING_GROWTH_LEVELS` (10) increments at the same spacing (— see `getTierCostExponent`). This price is independent of `blockSize` entirely — no division happens anywhere in it, so the result is always an exact integer. A level's TOTAL cost (every purchase within it, summed) is this per-unit price times whatever `blockSize` is in effect (see `getTierQuantityCost`) — the total that scales with block size, not the per-unit price. Takes the tier's current LEVEL directly (`state.purchaseLevels[tierId]`), not a lifetime purchased count. See `docs/DESIGN_HISTORY.md` for the multiplier-form-vs-`baseCost^exponent` and per-unit/level-total design history, and for the full cost-epoch exponent-sequence history (triangular, then Fibonacci, then, for objects without a Factory tier id, the shared linear-increment sequence of `getCostEpochExponent`). Deep epochs still eventually overflow to `Infinity`, which is safe — an infinite cost is simply never affordable |
| `getTierCostExponent` | `(tier, epoch) → number` | Cost-epoch exponent for a FACTORY tier (id in `TIER_DEFINITIONS`): epochs 0, 1, 2 → 1, 2, 3 for every tier (first two increments +1, +1), then with `k = epoch − 2` increments, `g = floor(k / 10)`, `r = k mod 10`: `3 + tierNumber × k + 10 × g(g−1)/2 + g × r` — the per-level spacing starts at tierNumber and grows by 1 after every 10 increments at the same spacing. Any object without a Factory tier id (the Flops tiers' `{ baseCost }`) falls back to `getCostEpochExponent`. Replaces the shared quadratic series for Factory tiers (it made levels 13–15 cost ×10^11–13 each, a ~20-day tail to the first Purge) — see `docs/DESIGN_HISTORY.md` |
| `getCostEpochExponent` | `epoch → number` | The shared exponent series, now used by the Flops tiers (and as the fallback for non-Factory-tier cost objects); Factory tiers use `getTierCostExponent`. The exponent driving a cost epoch's multiplier: 1, 2, 3, 5, 8, 12, 17, 23, 30, … for epochs 0, 1, 2, 3, 4, 5, 6, 7, 8, … — each epoch's exponent grows over the previous one by a linear increment (1, 1, 2, 3, 4, 5, 6, …), computed iteratively; a negative epoch is clamped to 0. Matches the Fibonacci sequence it replaced through epoch 4, then grows quadratically rather than exponentially. Two earlier sequences: a triangular-number one (`1 + e*(e+1)/2`), then a Fibonacci one (1, 2, 3, 5, 8, 13, 21, …) — see `docs/DESIGN_HISTORY.md` |
| `getPurchaseBlockSize` | `state → number` | The purchase block size every tier's current level currently requires to complete — a single global value (not per-tier), read fresh from state rather than a hardcoded constant. Starts at `DEFAULT_PURCHASE_BLOCK_SIZE` and grows by `PURCHASE_BLOCK_SIZE_GROWTH_STEP` every `PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS` the LAST tier completes (see "The (configurable) purchase block size and tier levels" above). Supersedes an earlier `getTierLevel(purchased)` accessor that derived a level via division against a fixed block size — see `docs/DESIGN_HISTORY.md` |
| `getTierBulkQuantity` | `(blockSize, levelProgress, requestedQuantity) → number` | Caps a bulk purchase at the units remaining to complete the current level (`blockSize - levelProgress`), so every unit bought is the same price |
| `getTierQuantityCost` | `(tier, level, blockSize, levelProgress, requestedQuantity) → number` | `getTierCost(...) * getTierBulkQuantity(...)` |
| `getTierAffordableQuantity` | `(tier, level, blockSize, levelProgress, spendable, requestedQuantity) → number` | Further caps `getTierBulkQuantity` by what `spendable` can actually pay for — what `buyTierQuantity` will actually purchase |
| `getTierSpendableAmount` | `(state, tier) → number` | Balance of `tier.costResourceId` (always `MONEY_ID`, `'base'`) |
| `getTierPurchasedCount` | `(state, tierId) → number` | Lifetime purchases — display/back-compat only; no longer used for cost scaling (see `state.purchaseLevels`/`purchaseLevelProgress`) |
| `isProductionFrozen` | `state → bool` | `Money >= PURGE_THRESHOLD` AND DeGoogol is not unlocked (Auto Purge interval > `OVERFLOW_MODE_MAX_INTERVAL_SECONDS`, 1 s) — once true, `buyTier`/`buyTickspeedMultiplier`/most PP purchases become no-ops; `tickGame` either stays frozen or calls `purgeGame` automatically once Auto Purge's banked attempt budget crosses 1. Once `isOverflowModeUnlocked` — production continues and Prestige is optional |
| `tickGame` | `(elapsedSeconds, autobuyerBatchSize = 1, options?) → state → state` | First, unconditionally, `latchMainGameUnlocked` (see above — a no-op once already latched or before the first finished disk). Then runs the Byte Foundry's `tickIntroProduction`, then `tickDiskBuild`, then `tickDiskAutoFill`, then every `tickAutoMerge*(elapsedSeconds)` (issues #316/#321 — lowest tier first including Core → Node, see `AUTO_MERGE_TICKERS` — each both auto-starts a reserve merge and counts down any merge already in flight), then `tickComputeBoost(elapsedSeconds)` (counting an active Compute Boost's remaining duration down, unconditionally, alongside the rest of this pipeline), then `tickIntroAutoInvest`, in that order, unconditionally, before anything below (see "Byte Foundry" above) — `tickDiskBuild` counts down any in-progress disk array build (unconditional, bypasses nothing); `tickDiskAutoFill` then gets first claim on the Memory `tickIntroProduction` just delivered, ahead of `tickIntroAutoInvest`'s own direct bit-to-Kilobyte conversion — a Disk array the player has already built isn't starved of Memory it's waiting to be filled with; `tickDiskAutoFill` has no dependency on tier01's level so running it this early costs nothing (unlike `tickDiskPull`/`tickDiskLevelOneCachePull`, which still run last — see their own table rows below). Compute Cores are no longer minted from Data Stream Capacity at all — they're bought instantly with a Data Lake's own banked units via `buyBooster`; `tickDataLakeAutoConvert` (advancing every lake with `autoConvertActive` — the one-shot flag `startDataLakeAutoConvert` arms, see "One-shot auto-convert" above) runs right after `tickPoolBufferFill` (whose own overflow branch is what feeds the lakes — see "Data Lakes" above), so a Booster that tick's overflow just funded can convert the same tick, though it only cascades through `AUTO_MERGE_TICKERS` (which runs earlier in the pipeline, right after `tickFoundryResetConvenience`) starting the NEXT tick — a one-tick lag, imperceptible at `TICK_RATE_MS`. `tickIntroProduction` short-circuits to a same-reference no-op before `byteCreated`, and `tickIntroAutoInvest` once `bits` can't cover even one more `getIntroKilobyteConversionCost(state)` unit; neither ever fully freezes, and neither is capped (`tickIntroAutoInvest` is capped per-call at one tier01 level's worth, not overall — see its own table row). If `isProductionFrozen`: when `autoPurge` isn't bought OR `autoPurgeEnabled` is false (paused — see "Pause/resume for the global automations" above), short-circuits (returns the same state, unchanged); otherwise accumulates `autoPurgeAttemptBudget` by `getAutoPurgeAttemptRate(autoPurge) * elapsedSeconds` and, once that crosses 1 (with `TICK_ACCUMULATION_EPSILON` tolerance), calls `purgeGame` immediately (purgeGame's own reset zeroes the budget back out) — otherwise returns the state with just the updated budget. Otherwise (not frozen) runs autobuyers lowest-tier-first (KB → QB), with zero-owned tiers grouped first after Jump the Queue is earned or under the fixed Daily rules (every tier competes for the same Bits balance), then produces resources for every unlocked tier — but only once its `tierProductionAccumulators[tier.id]` (incremented by `elapsedSeconds` this tick) crosses that tier's own `getEffectiveTierTickSpeedSeconds(state, tier.id)` — the tier's base tickspeed shrunk by both tickspeed multipliers (with the same epsilon tolerance); when it does, delivers `floor(owned × (whole effective periods elapsed) × multiplier × scaleUpMultiplier × getPurchaseMilestoneMultiplier(level) × computeBoostMultiplier)` in one batch — `computeBoostMultiplier` is `getComputeBoostMultiplier(intro)` for tier01 specifically and `1` for every other tier (see "Compute Boost" above) — note neither tickspeed multiplier appears in this credit formula, since they already did their work by shrinking the period the "whole effective periods elapsed" count is measured against — where `multiplier` is `getPrestigeProductionMultiplier(purge.count, unlocked)` (`1 + log10(count)` from the 2nd Purge, ×1.1 at the 1st, once the 1 PP speed bonus is bought, else `1`), and `scaleUpMultiplier` is `getTierScaleUpMultiplier(state, tier.id)` — always ≥ 1 and scoped to that tier’s persisted claim count — and the result is floored so `owned`/`resources` stay integer-valued — and banks any leftover remainder for the next tick — then checks milestones, then — for every tier whose tier tickspeed autobuyer is bought (`tierTickspeedAutobuyer[tier.id]` — no dependency on `autobuyers[tier.id]` at all) and whose `tierTickspeedAutobuyerEnabled[tier.id] ?? true` is true (paused behaves exactly as if `tierTickspeedAutobuyer[tier.id]` were still false, see "Pause/resume for per-tier automations" in CLAUDE.md) — calls `buyTickspeedMultiplier(tier.id)` once more automatically, no-op if unaffordable (edge-triggered on affordability, not scaled by `elapsedSeconds`), (including the last tier; XP consumption has its own Auto Restage), and — if `autoPurge` is bought and `autoPurgeEnabled` is true — accumulates `autoPurgeAttemptBudget` here too, scaled by `elapsedSeconds` (the clock runs continuously regardless of frozen state, but can only ever fire from the frozen branch above). `globalTickspeedMultiplier` needs no per-tick accumulation of its own — unlike Auto Purge's attempt budget, it's just a permanent level read via `getGlobalTickspeedProductionMultiplier` inside `getEffectiveTierTickSpeedSeconds` each tick, changed only by the player's own `buyGlobalTickspeedMultiplier` clicks or — once `autoGlobalTickspeed` is bought (unlocked at Purge 8, see `applyAutobuyerMilestones`) and `autoGlobalTickspeedEnabled` is true — by `tickGame` calling `buyGlobalTickspeedMultiplier` automatically every tick right after the per-tier tickspeed self-upgrade step (both are spends and run after the reset automations), the same edge-triggered convention, re-validating its own eligibility internally each time. For each non-`null` (unlocked) autobuyer whose `autobuyersEnabled[tier.id] ?? true` is also true (a paused tier is treated exactly like "never unlocked" here, including skipping this budget accumulation — see "Pause/resume for per-tier automations" in CLAUDE.md), accumulates a fractional purchase-attempt budget (`autobuyerAttemptBudgets[tier.id] + elapsedSeconds` — a flat rate, independent of tickspeed level) and fires one purchase attempt (via `buyTierQuantity`) per whole unit of budget (with the same epsilon tolerance), carrying any fractional remainder into the next tick. If a purchase can't be afforded, the loop stops *without* spending the already-accumulated attempt — it stays banked. The effective per-iteration batch size is `autobuyerBatchSize`, except for a "smart" tier (`smartAutobuyer[tier.id]`) still on its very first level (`purchaseLevels[tier.id] === 1`), which uses 1 instead — above 1 (`Number.MAX_SAFE_INTEGER` in the running app, see `useIncrementalGame`'s `BUY_QUANTITY`) each attempt only buys once the tier can afford the *entire* current cost block up to that size. In the reset phase (see **Reset priority** below), if `autoScaleUp` is bought and `autoScaleUpEnabled` is true, calls `scaleUpGame` (edge-triggered, re-validating its own eligibility internally), including at the final tier; requirements 3, 6, 9, and so on leave Overclock available at level 5 between the first two automatic claims. **Reset priority:** within a tick every reset automation runs before any spend, and bigger resets before smaller ones — DeGoogol Auto-Prestige (Purge) > Auto Overclock > Auto Scale Up > Auto Restage — then the spends (tier tickspeed autobuyers, Auto Accelerate). Two automations therefore never conflict in one tick: the bigger reset wipes the state and later ones re-validate against it. `runPeaks` is sampled before the resets and re-attached afterwards. |
| `getIntroProductionRate` | `intro → number` | Byte Foundry: current bits/sec, `getDataStreamSpeedBytesPerSecond(intro.speedCapacity ?? intro.capacity) * getBitrateGainBits(intro)` — derived from Capacity (see point 5 above), never independently upgraded. This is the DISPLAYED base Speed — see point 4a above. `tickIntroProduction` integrates the curve via `getFillCurveDelta` rather than multiplying this by the instantaneous `getDataStreamEffectMultiplier`. Used by `tapIntroBit`'s pre-reveal branch and the passive-production display |
| `getDataStreamSpeedBytesPerSecond` | `basisBits → number` | Byte Foundry: derived Speed in Bytes/sec — `(basisBits / 8) ** exponent` (`exponent` defaults to `DATA_STREAM_SPEED_EXPONENT_BASE`, 0.5; callers pass `getDataStreamSpeedExponent(intro)`). `0` for non-positive input |
| `getFillMultiplierPercent` | `(fillFraction, speed) → percent` | `100 × speed^(1 − 2·fill)`, with fill clamped to 0–1. |
| `getFillCurveSeconds` | `(start, end, cap, unmultipliedRate) → seconds \| null` | Closed-form time to move a buffer from `start` to `end` along that curve; null when not filling. `getBufferSecondsToFull` is the start→cap wrapper |
| `getFillCurveDelta` | `(start, cap, unmultipliedRate, elapsedSeconds) → amount` | Inverse of `getFillCurveSeconds`: bits added in `elapsedSeconds`, capped at `cap − start`. Used by `tickIntroProduction` and `tickPoolBufferFill` (upgrade drains run linearly at base Speed × `getDataStreamTapMultiplier`) |
| `getDataStreamFillFraction` | `intro → number` | `min(1, bits / capacity)`, or 0 if `capacity <= 0` |
| `getDataStreamBaseMultiplierPercent` | `intro → percent` | `getFillMultiplierPercent(getDataStreamFillFraction(intro))` |
| `getDataStreamMultiplierPercent` | `intro → percent` | `getDataStreamBaseMultiplierPercent(intro)` — fill-based value only; what `ByteFoundryPage` displays next to Speed |
| `getDataStreamTapMultiplier` | `intro → factor` | `1 + (intro.dataStreamTapBonusPercent ?? 0) / 100` — applied to passive production and the Upgrade Capacity / Bitrate drains |
| `getDataStreamEffectMultiplier` | `intro → number` | `getDataStreamMultiplierPercent(intro) / 100` — instantaneous scale; `tickIntroProduction` integrates the curve via `getFillCurveDelta` instead of multiplying this by `elapsedSeconds` |
| `getPoolBufferFillFraction` | `(state, poolIndex) → number` | `min(1, getPoolBufferBits / getPoolBufferCapacity)`, or 0 if that pool's buffer capacity is 0 |
| `getPoolBaseMultiplierPercent` | `(state, poolIndex) → percent` | `getFillMultiplierPercent(getPoolBufferFillFraction(state, poolIndex))` |
| `getPoolTapBonusPercent` | `(state, poolIndex) → percent` | `state.intro.poolTapBonusPercents[poolIndex] ?? 0` |
| `getPoolMultiplierPercent` | `(state, poolIndex) → percent` | `getPoolBaseMultiplierPercent(...)` — the fill-based value only (Compute Boost and Ping are applied separately); what `ByteFoundryPage` displays next to that pool's own Bandwidth |
| `getPoolTapMultiplier` | `(state, poolIndex) → factor` | `1 + getPoolTapBonusPercent(...) / 100` — applied to Staging refill and the pool's consumers: Provision Disk draw, read-cache flush countdown, write-cache merge countdowns, lower-size rebuild draw, Data Lake drain |
| `getPoolEffectMultiplier` | `(state, poolIndex) → number` | `getPoolMultiplierPercent(...) / 100 × getComputeBoostPoolMultiplier × getPoolTapMultiplier` — instantaneous scale; `tickPoolBufferFill` integrates the curve via `getFillCurveDelta` |
| `tapPoolBuffer` | `poolIndex → state → state` | Adds `FILL_MULTIPLIER_TAP_BONUS_PERCENT` (5), clamped to `FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT` (100), to `intro.poolTapBonusPercents[poolIndex]` only. No-op for a locked/invalid pool, or once that pool's stored tap bonus is already at `FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT` (100) |
| `tickFillMultiplierDecay` | `elapsedSeconds → state → state` | Decays `intro.dataStreamTapBonusPercent` and every entry of `intro.poolTapBonusPercents` by `FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND * elapsedSeconds`, floored at 0 (no full-buffer reset). Run once per tick (`tickGame`), ahead of every consumer |
| `tapIntroBit` | `state → state` | The Foundry UI calls this for one-bit Pings only before Compile. Legacy reducer branches below storage add roughly one second of base production; with storage they add a production and upgrade-drain bonus. Successful calls advance Ping achievements. |
| `combineIntroByte` | `state → state` | Byte Foundry: one-time — consumes `INTRO_BYTE_COMBINE_COST` (8) bits, sets `intro.byteCreated = true`. No-op once already created or below cost |
| `isDiskFillAvailable` | `state → bool` | Byte Foundry forced-priority base predicate (not a reducer), ranked HIGHEST: true whenever any built Disk, of any size, is currently pull-eligible right now (`isDiskPullEligible` — full, matching its tier's current level, AND that level at zero progress; deliberately does NOT fire for a disk that's merely `isDiskRedeemable` but blocked by partial level progress, since that disk isn't going anywhere this tick regardless). Never itself blocked by anything below it in the order |
| `isDiskPullEligible` | `(state, capacityBits) → bool` | Byte Foundry Disks: the base "is there something to pull right now" check both `isDiskFillAvailable` and `pullDiskForCurrentLevel` share — true only when a disk of that size is currently FULL, that size's array isn't mid-build, its fixed corresponding tier is currently at exactly the required level (`isDiskRedeemable`), **and** that level's own `purchaseLevelProgress` is exactly `0` — a disk only ever funds a level from a clean, zero-progress start |
| `isProvisionDiskAvailable` | `state → bool` | (Buffer-funded fixed-speed build, 2026-11: needs a live pool whose buffer capacity can hold one pass — NOT buffer bits in hand; see the Updated note under Provision Disk.) Earlier definition: Byte Foundry forced-priority base predicate for the common Provision Disk operation: no in-flight `intro.diskBuild`, active ladder remains, and that size's own pool buffer — MINUS `getPoolCacheReservationBits` (see its own row below), so the read cache always keeps first claim — covers at least ONE funding pass (`size` bits) — not the current ordinal's own whole `getDiskCost` |
| `isProvisionDiskInProgress` | `state → bool` | True while a Provision Disk build is ARMED (`diskBuildQueued`) and Provision Disk is available — the only state in which it outranks Compute Boost (a merely startable, or disarmed part-way, build does not). |
| `getPoolCacheReservationBits` | `(state, poolIndex) → bits` | Byte Foundry Disks: however many more bits that pool's own smallest-size read cache still needs to reach full (8 blocks) — subtracted from `getPoolBufferBits` before checking/spending against it in `tickQueuedDiskBuild`, so the cache keeps actively filling (via `tickDiskAutoFill`) even while a Provision Disk build is queued, rather than Provision Disk claiming the whole buffer first. `0` for a locked/invalid pool or once the cache is already full |
| `isProvisionDiskTurnAvailable` | `state → bool` | Byte Foundry forced-priority composite (not a reducer): `isProvisionDiskAvailable(state) && !isDiskFillAvailable(state)` — `provisionDisk`'s own gate |
| `isComputeUpgradeAvailable` | `state → bool` | Forced-priority base predicate (not a reducer): `isComputeCoreConversionUnlocked(state)` AND some preset whose lane is NOT running is `canActivateComputeBoost` from some tier. No production caller. |
| `isComputeBoostTurnAvailable` | `(state, boostType, tierIndex) → bool` | Forced-priority composite: `canActivateComputeBoost(state, boostType, tierIndex)` AND Disk Fill and Provision Disk are not available/in progress. `activateComputeBoost`'s actual gate. |
| `isStackComputeBoostTurnAvailable` | `(state, boostType) → bool` | Forced-priority composite: `canStackComputeBoost(state, boostType)` AND nothing ranked above Compute is available. |
| `isComputeUpgradeTurnAvailable` | `state → bool` | Forced-priority composite: some (preset, tier) is `isComputeBoostTurnAvailable`. |
| `isMemoryCapacityUpgradeAvailable` | `state → bool` | **Upgrade Data Stream** predicate: simply `isPoolCapacityUpgradeAvailable(state)` — a full Buffer, the Combine prerequisite met, and not already at cap. Sits OUTSIDE the forced priority order entirely (no dependency on `isDiskFillAvailable`/`isProvisionDiskAvailable` — a deliberate reversal of an earlier version that did depend on them, see `docs/DESIGN_HISTORY.md`); drains the Buffer (cost = current capacity) and doubles `intro.capacity` |
| `isMemoryCapacityAtCap` | `state → bool` | `getStoragePoolCapacity(state, finalPoolIndex) >= getStoragePoolMemoryBounds(finalPoolIndex).endBits` (`finalPoolIndex = getStoragePoolCount()` — the LAST pool, unconditionally, never the highest disk-build-unlocked or capacity-visible pool) — compares the final pool's own decade-power DERIVED Capacity, not raw `intro.capacity`. Deliberately final-pool-only: gating on any earlier pool's own end bound would re-couple Capacity growth to that pool's own unlock state, capping it well before it could ever reach a LATER pool's own visibility threshold — see `docs/DESIGN_HISTORY.md` |
| `getVisibleStoragePoolCount` | `state → number` | Pure Capacity-based pool LIVENESS count — pool 1 always counts; pool N (N ≥ 2) counts once `intro.capacity >= getPoolCapacityUnlockThresholdBits(N)`, regardless of disk-build progress. Drives pool-card visibility, `getStoragePoolBandwidth`/`getStoragePoolCapacity`, `tapPoolBuffer`, `tickPoolBufferFill`'s loop bound, `normalizePoolMemoryCapacity`'s buffer clamp, `tickDiskAutoFill`'s read-cache eligibility, and `getPoolCacheReservationBits`. Deliberately INDEPENDENT of `isStoragePoolUnlocked`/`getUnlockedStoragePoolCount` (disk-build-only, unchanged) — see "Pool liveness is Capacity-only" in CLAUDE.md and `docs/DESIGN_HISTORY.md` for why a shared primitive was tried once and reverted |
| `isStoragePoolFullyBuilt` | `(state, poolIndex) → bool` | True once every one of that pool's three ladder sizes (×1/×10/×100) has all `DISK_ARRAY_LADDER_CAP` (9) disks built. Drives BOTH the disk-provisioning pool-to-pool chain (`isStoragePoolUnlocked(state, poolIndex+1)` requires `isStoragePoolFullyBuilt(state, poolIndex)`) AND the Data Lake manual-vs-automatic fill split (see "Data Lakes" above) |
| `normalizePoolMemoryCapacity` | `state → state` | Clears a queued Capacity upgrade (`capacityUpgradeQueued`) only if it can never fire (no byte yet, or Capacity at cap) — a running upgrade (flag + progress) survives a reload — and sanitizes a missing/negative `intro.capacity` to a floor of 0 (does not clamp `intro.capacity` to any pool boundary — only `getStoragePoolCapacity`'s own derived value does that). Also runs on every load: clamps EVERY pool actually present in `intro.poolBuffers` — not just currently Capacity-visible ones — down to `getPoolBufferClampCeilingBits` (that pool's live `getPoolBufferCapacity` if visible, else its fixed "entry Capacity" — the same derivation evaluated at that pool's own `getPoolCapacityUnlockThresholdBits`, i.e. what it will read the MOMENT it becomes visible; a save from before Capacity-only pool liveness existed could hold a real buffer in a pool that isn't visible yet, and clamping it to 0 there would needlessly destroy legitimate progress rather than just bounding it — see `docs/DESIGN_HISTORY.md`), and clamps each `intro.dataLakes[tier].capacityLevel` down to `DATA_LAKE_CAPACITY_MAX_LEVEL` if a save predates the Data Lake ladder's own narrowing (prevents an out-of-bounds `DATA_LAKE_CAPACITY_BY_LEVEL` read) — then also clamps that lake's own `depositedUnits` down to whatever capacity the (possibly just-clamped) level allows, resetting `fillBits` to 0 alongside. Also auto-arms `intro.diskBuildQueued` when the currently-offered disk size has a genuine partial `intro.diskProvisionPasses` entry (a save whose partially funded disk was left disarmed) with no build in progress and the flag not already set — but only when `getDiskReplayPassAllowance` says that size isn't sitting exactly at an active `foundryResetCaps` ceiling, so reloading mid-Reset-Byte-Foundry-replay can't resume funding past what the replay was ever entitled to hand out for free. Marks `intro.diskBuildQueuedByReplay` true only when this specific arm is cap-restricted (a finite allowance), so `tickQueuedDiskBuild`'s own provenance check keeps enforcing it |
| `getPoolBufferClampCeilingBits` | `(state, poolIndex) → bits` (private) | A pool's buffer ceiling regardless of Capacity-visibility: `getPoolBufferCapacity` for a currently-visible pool, else that pool's fixed "entry Capacity" — `getStoragePoolCapacityAtRawCapacity` (the shared, ungated derivation `getStoragePoolCapacity` itself calls after its own visibility check) evaluated at the SYNTHETIC capacity value `getPoolCapacityUnlockThresholdBits(poolIndex)`, i.e. exactly what that pool will read the moment it's revealed. Deliberately NOT the live `state.intro.capacity` fed through that same formula while still far below threshold — `intro.capacity` only ever grows in `×2` doublings from a power-of-two-Bytes start, so it always lands exactly on every pool's own unlock threshold on the way up, making that pool's entry Capacity a fixed value independent of how far below threshold the CURRENT capacity sits; using the live value instead would floor to the PREVIOUS pool's own end bound whenever capacity is still low, wrongly truncating a legitimate legacy balance that would fit fine once the pool is actually revealed. Also deliberately NOT the pool's absolute structural `getStoragePoolMemoryBounds(poolIndex).endBits` (an earlier, reverted version of this clamp) — see docs/DESIGN_HISTORY.md for the incident that caught both directions. Used by `normalizePoolMemoryCapacity`'s migration clamp and by `tickDiskAutoFill`'s read-cache self-heal refund — both can touch a not-yet-visible pool's buffer, and using the visibility-gated `getPoolBufferCapacity` (which reads 0 pre-visibility) there would wrongly destroy legitimate legacy progress instead of just bounding it |
| `getStoragePoolMemoryBounds` | `(poolIndex?) → { startBits, endBits }` | Per-pool SI Capacity windows (`layers.js`); pool 1's end is the documented `INTRO_CAPACITY_CAP_BITS` alias |
| `getStoragePoolCapacity` | `(state, poolIndex) → bits` | A pool's own decade-power Capacity — `0` for a not-yet-visible/locked/invalid pool, else delegates to the shared, ungated `getStoragePoolCapacityAtRawCapacity(rawCapacityBits, poolIndex)` (private helper: `getDecadePowerEquivalentBits(rawCapacityBits)` clamped to that pool's `getStoragePoolMemoryBounds` window) called with the LIVE `intro.capacity`. `getPoolBufferClampCeilingBits` above calls the same shared helper with a SYNTHETIC capacity value instead, for a not-yet-visible pool |
| `getStoragePoolBandwidth` | `(state, poolIndex) → bits/sec` | A pool's own throughput — `getSiCleanEquivalentBits(min(rawProductionRate, (getStoragePoolCapacity(...) in Bytes) ** getDataStreamSpeedExponent(intro)) in bits)`: the raw rate follows its OWN finer SI-clean transform (distinct from Capacity's decade-power one), with `Capacity ** e` only bounding the RAW value before that transform is applied (a guideline for bounds, not the formula). `0` for a locked/invalid pool. This is the DISPLAYED Bandwidth — see point 4a above. `tickPoolBufferFill` integrates the curve via `getFillCurveDelta`; `getPoolEffectMultiplier` is the instantaneous reading |
| `isStoragePoolFlushAvailable` | `(state, poolIndex) → bool` | Pool-local reset eligibility: 9/9/9 disks, a completely full Data Lake, and the next Booster costing more than that lake can hold. Reaching this only unlocks `DataLakePanel`'s "🗜 Flush Pool" button — it never fires on its own |
| `flushStoragePool` | `poolIndex → state → newState` | The manual reset action itself, only ever invoked from that button's `onClick`; a no-op (same-reference return) whenever `isStoragePoolFlushAvailable` is false |
| `getDecadePowerEquivalentBits` | `rawBits → bits` (private) | `N = round(log2(rawBits / BITS_PER_BYTE))` (the SAME doubling-step calculation `getSiCleanEquivalentBits` below uses), then `decadeExponent = floor(N * log10(2))`, returning `10 ** decadeExponent` Bytes — a single closed-form computation. Used ONLY by `getStoragePoolCapacity`, not Bandwidth. `log10(2)` is irrational, so `N * log10(2)` is never exactly an integer for `N > 0` — unlike the SI-clean sequence below, which was deliberately constructed to land exactly on decade boundaries, there's no analogous boundary ambiguity here to guard against with rounding instead of flooring. Non-finite input returns `0`; values below 1 Byte pass through unchanged |
| `getSiCleanEquivalentBits` | `rawBits → bits` (private) | `N = round(log2(rawBits / BITS_PER_BYTE))`, then `SI_CLEAN_LOCAL_SEQUENCE[N % 10] * 1000 ** floor(N / 10)` — a closed-form computation, not an iterative walk of `getNextSiDoubledValue` (which would drift at very large N — see "Pool Memory Capacity" above). Used ONLY by `getStoragePoolBandwidth` now — `getStoragePoolCapacity` uses the separate `getDecadePowerEquivalentBits` above instead (see `docs/DESIGN_HISTORY.md`); a rounded log2 (not a discrete search) avoids floating-point drift misclassifying a value right at a doubling boundary. Non-finite input returns `0`; values below 1 Byte pass through unchanged |
| `getNextSiDoubledValue` | `bits → bits` | The next term in the SI-clean switchover sequence 1, 2, 4, 8, …, 64, 125, 250, 500, 1000, … Bytes — doubles normally except once per decade of ten doublings, where a value's mantissa (after stripping factors of 1000) lands on exactly 64, going to 125 instead of 128. Exported and directly tested as the reference definition of the sequence, but NOT what `getStoragePoolBandwidth` actually calls at runtime (it uses the closed-form `getSiCleanEquivalentBits` instead — see its own row above; `getStoragePoolCapacity` doesn't use this sequence at all any more, see `getDecadePowerEquivalentBits` above) — nor is it used by the Data Lake capacity ladder, whose own `DATA_LAKE_CAPACITY_BY_LEVEL` moved off this same SI-clean shape onto a plain decade-power-of-10 one (`[1, 10, 100, 1000]`, a hardcoded array, not computed via this function) to match `getStoragePoolCapacity`'s own derivation |
| `pickIntroCapacityMilestone` | `state → state` | **Upgrade Data Stream** click: starts the upgrade (`queueIntroCapacityUpgrade`). `tickCapacityUpgradeDrain` then pulls min(Buffer, base Speed × `getDataStreamTapMultiplier`) per tick into `intro.capacityUpgradeProgress`; reaching `intro.capacity` raises it (`getNextIntroCapacity`; unclamped; Speed derived — `getDataStreamSpeedBytesPerSecond`). No outflow is paused |
| `getReclamationLevel` | `intro → 0..5` | Reclamation level: how many of `RECLAMATION_POOL_THRESHOLDS` (1/3/6/8/10 distinct pools with `poolExponentBonuses` ≥ 1) are met; drives `RECLAMATION_LEVEL_REWARDS` without needing `achievements`. |
| `getReclamationLakeSpeedBonus` | `state → number` | Sum of the earned levels' `lakeSpeed` (0.05 at III, 0.05 at IV), added to every lake in `getDataLakeSpeedMultiplier`. |
| `settleObsoleteSpeedUpgrade` | `state → state` | Reclamation V: an in-flight Bitrate bar is moot — clears it and refunds its bits to the Buffer (clamped to Capacity); called from `tickSpeedUpgradeDrain`; same reference when V isn't earned or no bar runs. |
| `isBitrateSyncedToCapacity` / `getSpeedBasisBits` | `intro → boolean` / `intro → bits` | Reclamation V: Bitrate syncs to Capacity (basis = Capacity, otherwise `speedCapacity ?? capacity`); `isSpeedUpgradeArmable` is then always false. |
| `isSpeedUpgradeArmable` | `state → boolean` | Upgrade Speed gate: no upgrade running, byte created, and the doubled Speed basis still fits within Capacity (so base Speed ≤ Capacity^e). |
| `getSpeedUpgradeCostBits` | `intro → number` | Upgrade Speed cost: the current Speed basis in bits — exactly the Capacity at which that Speed is the cap, so it equals the Capacity upgrade cost when Speed is at its cap. |
| `queueIntroSpeedUpgrade` / `tickSpeedUpgradeDrain` | `state → state` / `elapsedSeconds → state → state` | Arm / drain the Speed bar (base Speed × `getDataStreamTapMultiplier`, from the Buffer; same as the Capacity bar); on fill `speedCapacity` doubles. |
| `isMemoryCapacityUpgradeArmable` | `state → bool` | Upgrade Data Stream can be started: byte combined, not already running, not at cap |
| `queueIntroCapacityUpgrade` | `state → state` | Sets `intro.capacityUpgradeQueued = true` and zeroes the progress bar (same-reference no-op when not armable) |
| `areStoragePoolDisksFull` | `(state, poolIndex) → bool` | Every BUILT disk of the pool's three sizes is full (`disks[size] >= disksBuiltTotal[size]`); unprovisioned slots don't count |
| `isStoragePoolProvisioningInProgress` | `(state, poolIndex, armedOnly = false) → bool` | A started, unfinished build in the pool: partial `diskProvisionPasses` on one of its sizes, `diskBuildQueued` on its current `getDiskSize`, a legacy `diskBuild`, or a pool-local reset rebuild. Merely being able to provision doesn't count With `armedOnly` (passed by the lake drain and manual-fill gates while `acquiring`) part-funded `diskProvisionPasses` of a DISARMED build are ignored, so a dormant build cannot freeze an acquiring lake; an armed/queued build, rebuilds and legacy builds still count. |
| `isDataLakePoolDrainAvailable` | `(state, poolIndex) → bool` | Pool-buffer priority (disk filling > provisioning in progress > lake): `isDataLakePoolReady` AND the lake buffer has room AND — to START a fill — the pool buffer is full for the first start of a Booster acquisition, or (while `acquiring`) every built disk is full, no ARMED build is in progress and the buffer exceeds the read-cache reservation; a fill under way (`0 < fillBits < unit`) only needs a non-empty pool buffer. |
| `tickDataLakePoolDrain` | `(elapsedSeconds, preFillState?) → state → state` | For every visible pool where `isDataLakePoolDrainAvailable`: moves bits from that pool's own buffer (minus `getPoolCacheReservationBits` when starting a disk; the whole buffer mid-disk) into its Data Lake via `applyDataLakeOverflow` at `getStoragePoolBandwidth × getPoolTapMultiplier × getDataLakeSpeedMultiplier`, at most to the current lake disk's completion. A lake the overflow branch already fed this tick (differs from `preFillState`) is skipped. Runs in `tickGame` right after `tickPoolBufferFill` so lakes keep filling while an Upgrade Data Stream is running |
| `clearIntroCapacityUpgradeQueue` | `state → state` | Clears a running upgrade (flag + progress), returning the progress bits to the Buffer; used internally (cap reached). Exposed as `actions.clearIntroCapacityUpgradeQueue` but no UI calls it. Same-reference no-op when not running |
| `eraseAllComputeTokens` | `state → state` | Zeros every `COMPUTE_BOOST_TIER_FIELDS` balance, clears active Boost fields, and zeros in-flight merge timers. Does **not** touch permanent auto-claim/auto-merge unlocks or `computeCoresEverEarned`/`computeMergePageUnlocked` |
| `restartPurge` | `state → state` | Settings → Reset & erase: Factory-cycle reset with no PP/count/log entry (+ Cache Warm outside a challenge); an active challenge restarts its run. Same reference before the main game unlock or while frozen |
| `resetByteFoundry` | `state → state` | Settings → Reset & erase: fresh `intro` (Data Stream Buffer/upgrades/Disks reset; only Auto-charge Power tiers reset), records `foundryResetCaps` high-water marks. Preserves `mainGameUnlocked` when already true. Leaves every non-`intro` field untouched |
| `tickFoundryResetConvenience` | `state → state` | While `foundryResetCaps` is set: auto-press Combine, queue the cheapest pending Capacity / Speed upgrade through the ordinary progress-bar mechanism (`queueIntroCapacityUpgrade` / `queueIntroSpeedUpgrade`, one at a time, increasing cost; the bar pulls at a constant 1× Speed like any other upgrade, ahead of the other consumers), Provision Disk up to those caps, and Data Lake Booster buys / capacity upgrades up to the recorded lake highs (all affordable Boosters are bought first, since an upgrade empties the lake; the upgrade waits until the Booster target is met, the entity is at its cap, or the next Booster cost exceeds lake capacity) (sizes below the newest unlocked one re-provision with no provisioning cost — one buffer fill per disk — instead, via `tickAutoProvisionLowerDiskSizes`). Its Provision Disk step just ARMS the ordinary buffer-funded build (`provisionDisk`) marked replay-owned (`diskBuildQueuedByReplay`), so `tickQueuedDiskBuild` stops at the pre-reset high-water mark (`getDiskReplayPassAllowance`). Same-reference no-op when caps are inactive or nothing is eligible. |
| `getDiskReplayPassAllowance` | `(state, size) → number` | How many more passes toward `size`'s in-progress disk an active `foundryResetCaps` replay may still fund — `Infinity` unless `size` sits exactly at the boundary between a fully pre-earned run of completed disks and a next disk only partially paid before the reset, in which case `max(0, passesCap - passesCollected)`. Used by `normalizePoolMemoryCapacity`'s load-time `diskBuildQueued` auto-arm and by `tickQueuedDiskBuild` when `diskBuildQueuedByReplay` is set. |
| `isIntroConversionUnlocked` | `state → bool` | Byte Foundry predicate (not a reducer): `intro.capacity >= INTRO_CONVERSION_UNLOCK_CAPACITY` (8000). No longer wired into any UI (the manual transfer-block row it used to gate was removed — see `docs/DESIGN_HISTORY.md`) — kept as a pure, tested export only |
| `isStorageUnlocked` | `state → bool` | Byte Foundry predicate (not a reducer): `intro.capacity >= INTRO_DISK_UNLOCK_CAPACITY` (8,192 bits, "1 KiB" in Memory's own binary display scale, equal to pool 1's own `getPoolCapacityUnlockThresholdBits(1)`) — reveals Foundry's Provision Disk control and continuous DiskArrayRow sections |
| `getMemoryUnit` | `(capacityBits, byteCreated) → { symbol, divisor } \| null` | Byte Foundry Memory Capacity's own **binary** unit ladder (`engine.js`, shared by ByteFoundryPage/StoragePage): the single B/KiB/MiB/…/QiB unit (step `MEMORY_BINARY_UNIT_STEP`, 1024) a `bits`/`capacity` pair should both render in, sized off `capacityBits`; `null` before `byteCreated` (nothing to denominate in yet — render raw bits). Distinct from `getSiByteUnit` (internal, SI/step-1000, backs `formatDiskSize`) |
| `formatMemoryAmount` | `(bits, unit) → string` | Byte Foundry (`engine.js`): formats `bits` in `unit` (from `getMemoryUnit` or `getSiByteUnit`), floored to ≤3 decimals and 4 (<1,000) / 5 (≥1,000) significant digits (`1,011.1 MiB`); falls back to a raw `"N bit(s)"` string when `unit` is `null`, and ALSO when `unit` is given but the floored value would be a nonzero fraction below 1 (e.g. `0.5`/`0.003`) — never renders a "0.xyz `<unit>`" string with no significant digit before the decimal; a floored value of exactly `0` still renders as `"0 <unit>"` (no fraction to hide). See `docs/DESIGN_HISTORY.md` |
| `formatBitsInNearestUnit` | `bits → string` | Byte Foundry (`engine.js`): `formatMemoryAmount(bits, getMemoryUnit(bits, true))` — any Data Stream–denominated cost (Speed / Disk build) in whichever **binary** unit best fits that specific amount |
| `getIntroKilobyteConversionCost` | `state → number` | Byte Foundry: `BITS_PER_BYTE * getTierCost(TIER_DEFINITIONS[0], purchaseLevels.tier01 ?? 1)` — `BITS_PER_BYTE` times tier01's own CURRENT per-unit level cost, the exact same underlying value `getDiskSize`/`isDiskRedeemable` key off (before the `BITS_PER_BYTE` scaling). Exactly `INTRO_BITS_PER_KILOBYTE_CONVERSION` (8000) at a fresh cycle's level 1, growing in lockstep with tier01's own price from then on. An earlier version stayed flat at `INTRO_BITS_PER_KILOBYTE_CONVERSION` forever — see `docs/DESIGN_HISTORY.md` |
| `convertIntroBitsToKilobytes` | `state → state` | Byte Foundry: spends `getIntroKilobyteConversionCost(state)` bits (tier01's own CURRENT per-unit level cost, not the fixed `INTRO_BITS_PER_KILOBYTE_CONVERSION` rate) from `intro.bits`, grants 1 free `TIER_DEFINITIONS[0]` (Kilobytes) unit via the internal `grantTierUnits` helper — bypasses `isTierUnlocked`/`isProductionFrozen` entirely (separate currency pool). No-op only below cost — **no per-cycle cap**. Does NOT touch `mainGameUnlocked` (see `latchMainGameUnlocked` below for that). No UI trigger of its own any more (the manual transfer-block row was removed — see `docs/DESIGN_HISTORY.md`); called once per unit by `tickIntroAutoInvest` below |
| `latchMainGameUnlocked` | `state → state` | Byte Foundry: the sole place `mainGameUnlocked` is ever set `true`. No-op once already true, before Storage opens, or while no disk has finished provisioning. Reconciles at tick entry and after provisioning. Capacity doubling opens Storage independently |
| `tickIntroProduction` | `elapsedSeconds → state → state` | Byte Foundry: passive production begins after Compile. Integrates `getFillCurveDelta` at `getIntroProductionRate × getComputeBoostMultiplier × getDataStreamTapMultiplier`, including pending production in the curve but not in the spendable balance. Credits whole bits below 1 KiB Capacity and whole Bytes at or above it. The current mode carries its unfinished credit (`intro.bitsRemainder` or `intro.byteCreditRemainder`, both measured in bits); switching to Bytes or resetting the Foundry discards unfinished credit. When fractional spending leaves less than one unit of room, the next full unit fills only the available headroom; overflow is not banked. Instantaneous Bitrate and transfer/debit math are unchanged. |
| `tickIntroAutoInvest` | `state → state` | Byte Foundry: auto-convert convenience — loops `convertIntroBitsToKilobytes` (behaves identically to a manual click; neither touches `mainGameUnlocked` — see `latchMainGameUnlocked`), converting one `getIntroKilobyteConversionCost(state)`-bit unit at a time (tier01's own CURRENT per-unit cost, re-read every iteration since a completed unit can itself advance tier01's level mid-call — not the fixed `INTRO_BITS_PER_KILOBYTE_CONVERSION` rate) as soon as it's affordable, live rather than waiting for a whole `getPurchaseBlockSize(state)`-sized batch (an earlier version did the latter — see `docs/DESIGN_HISTORY.md`). Capped per call at `getTierBulkQuantity(getPurchaseBlockSize(state), purchaseLevelProgress[tier01], Number.MAX_SAFE_INTEGER)` — at most one tier01 level's worth of units — the same safety bound the tier autobuyers themselves use, so an extreme balance can't loop unboundedly in one call; a bigger jump finishes on a later tick. **No per-cycle cap**, unlike an earlier design |
| `getDiskSize` | `state → number` | Walks the gapless Byte power-of-ten ladder and advances after each size's 9 built disks (`DISK_ARRAY_LADDER_CAP`); the active limit is `getMaxActiveDiskLadderStep(state)`, which grows as derived pools unlock |
| `isDiskLadderExhaustedForActivePools` | `state → bool` | True only when the largest size in pool 10 is fully built; completing earlier pools derives the next pool and extends the ladder |
| `getDiskProvisionPassesRequired` | `(state, size) → number` | Byte Foundry Disks: passes required to fund the CURRENT disk at `size` — `N` for the array's Nth disk (1 for its first, 2 for its second, …), read from `disksBuiltTotal` at call time — the more passes required, the longer funding naturally takes at the pool's own rate, now the only time cost a build imposes (see `provisionDisk`) — capped at `DISK_BUILD_COST_MULTIPLIER` (10) |
| `getDiskCost` | `(state, capacityBits) → number` | Byte Foundry Disks: `capacityBits * getDiskProvisionPassesRequired(state, capacityBits)`, already in bits (`capacityBits`, from `getDiskSize`, is already Byte-accurate — no further `BITS_PER_BYTE` conversion needed, unlike an earlier "kilobit"-scaled version of this ladder — see `docs/DESIGN_HISTORY.md`): a real 1 KB (8000-bit) array's first disk costs 8,000 bits, its last (9th, `DISK_ARRAY_LADDER_CAP`) costs 72,000 bits — the array's own cache substitutes for what would have been a 10th, most-expensive disk (see `docs/DESIGN_HISTORY.md`). Pays only for the empty container — not what fills it. Paid in `getDiskProvisionPassesRequired(state, capacityBits)` installments (see `getDiskProvisionPassesCollected`/`provisionDisk` below), not all at once |
| `getDiskProvisionPassesCollected` | `(state, size) → number` | Byte Foundry Disks: passes already paid (`intro.diskProvisionPasses[size] ?? 0`) toward the CURRENT ladder offer's build cost — each pass is exactly `size` bits, `getDiskProvisionPassesRequired(state, size)` passes fund the full `getDiskCost` total. Always 0 once funding completes and the disk is built |
| `formatDiskSize` | `bits → string` | Byte Foundry Disks: an alias for the internal SI-only `formatBitsInNearestSiUnit` helper (**not** `formatBitsInNearestUnit`, which is binary-unit — Storage stays SI even though Memory Capacity moved to binary; see `docs/DESIGN_HISTORY.md`). Disk sizes are real, Byte-accurate bit counts, rendered on the same B/KB/MB/…/QB SI scale disks have always used — no separate "kilobit" formatting scale (see `docs/DESIGN_HISTORY.md` for that earlier bug and its fix) |
| `formatDiskSizeInPoolUnit` | `(bits, poolIndex) → string` | Formats `bits` in `poolIndex`'s own FIXED SI unit (KB for pool 1, MB for pool 2, … — reuses the internal `SI_BYTE_UNIT_SYMBOLS`/`SI_BYTE_UNIT_SCALE` pool `formatDiskSize` shares), never auto-converting up to the next unit even once the value reaches 1000x this one — used for a Storage pool's or Data Lake's own CAPACITY (`PoolBalanceText`'s `capacity` in `ByteFoundryPage`, `capacitySize`/`nextCostSize` in `DataLakePanel`), which legitimately can reach that boundary (a maxed KB Data Lake's own capacity is exactly 1000 KB) where `formatDiskSize` would misleadingly read "1 MB" |
| `formatPoolBalance` / `formatPoolBalanceStable` | `(bits, poolIndex) → string` | A Storage pool's own buffer BALANCE (`PoolBalanceText`'s `balance` in `ByteFoundryPage`) — unlike `formatDiskSizeInPoolUnit` above, self-sizes to a FINER SI unit (via the internal `getSiByteUnit`) whenever `bits` sits below `poolIndex`'s own fixed-unit divisor, rather than pinning to that fixed unit and tripping `formatMemoryAmount`'s "genuinely sub-unit" raw-bits fallback — a buffer spends most of its life below its pool's own fixed unit while filling toward capacity (e.g. "398.375 KB" while a MB Pool's capacity reads "1 MB", not the raw-bits "3.187e6 bits"). Falls back to `formatDiskSizeInPoolUnit`'s own fixed unit once `bits` reaches it (so it still reads in the pool's own unit near/at capacity), and only degrades to a raw bit count for a genuinely sub-Byte balance, same as `formatMemoryAmount` elsewhere. The `Stable` variant is `formatMemoryAmountStable`'s fixed-decimal counterpart, for a ticking balance |
| `getDiskSizesToShow` | `state → number[]` | Byte Foundry Disks: every size worth showing, ascending — every size ever built (`intro.disksBuiltTotal`), any size still held (`intro.disks`, covers a save/seed missing a matching built-total entry), whatever `getDiskSize` currently offers (even at 0 built, so its row/goal is visible before the first one is built), PLUS each capacity-visible pool's own smallest (read-cache-eligible) size via `getDataLakeUnitBits` — a pool can go Capacity-live well ahead of the disk-provisioning chain reaching it, and `tickDiskAutoFill` already pre-fills/consumes that pool's own read cache the instant it's visible, so this ensures that activity always has a row to render against (see `docs/DESIGN_HISTORY.md`). Shared by Foundry's continuous DiskArrayRow sections and the thin `StoragePage` wrapper |
| `getRelevantDiskSizesForFoundry` | `state → number[]` | Helper: every size from `getDiskSizesToShow` whose own fixed corresponding tier is currently at that size's required level, plus always the highest shown size even when unmatched (issue #389), ascending. Foundry UI now lists every `getDiskSizesToShow` size as continuous sections; this helper remains for callers that want the narrower matching subset |
| `provisionDisk` | `state → state` | (2026-11: only ARMS the buffer-funded fixed-speed build when `isProvisionDiskTurnAvailable`; `tickQueuedDiskBuild(elapsedSeconds)` does the work.) Earlier definition: Common Byte Foundry Provision Disk operation: requires `isProvisionDiskTurnAvailable`, then collects as many WHOLE `size`-bit passes as that size's own POOL buffer (`intro.poolBuffers`, not the shared Data Stream Buffer directly) currently affords, capped at whichever is smallest of the buffer's own affordability, however many of `getDiskProvisionPassesRequired`'s own total remain (clamped at 0, so a stale over-collected count self-heals rather than going negative), and `maxPasses` — banking a partial installment in `intro.diskProvisionPasses[size]` when fewer than the full remaining requirement lands — and, on a partial installment, auto-arming `intro.diskBuildQueued` (always with `intro.diskBuildQueuedByReplay` reset to `false` — correct for its two direct callers, a manual click or `queueDiskBuild`'s own arm; its two OTHER callers, `tickFoundryResetConvenience` and `tickQueuedDiskBuild`, each re-mark it `true` on their own result when appropriate — see there) so the remaining passes fire themselves as the buffer refills, with no further click needed. Once the final pass lands, clears that counter, resets both queue flags, and increments `disksBuiltTotal[size]` in this SAME call — no separate timed construction any more (an earlier version set a persisted `intro.diskBuild` timer instead, duplicating the wait already spent funding the passes — see `docs/DESIGN_HISTORY.md`; `provisionDisk` itself never populates that field any more). `maxPasses` is passed only by `tickFoundryResetConvenience` and `tickQueuedDiskBuild` (both via `getDiskReplayPassAllowance`), never by a manual click |
| `tickProvisionDisk` | `elapsedSeconds → state → state` | Counts down the persisted `intro.diskBuild` timer and, on completion, increments that size's cumulative built count and clears the timer; unconditional in `tickGame`, but a no-op for any build `provisionDisk` starts today — only relevant to finish out a countdown a save from before this change may still be carrying |
| `queueDiskBuild` | `state → state` | Arms `intro.diskBuildQueued` directly — for committing to a build when `provisionDisk` can't start it yet (Disk Fill outranks it, pool offline/too small); the build then draws from the pool buffer as soon as it can. Called by `ByteFoundryPage`'s Provision Disk click whenever `provisionDisk` isn't turn-available. Same-reference no-op while a legacy `diskBuild` is in flight, a smaller size is being rebuilt, or the ladder is exhausted. |
| `clearDiskBuildQueue` | `state → state` | Clears `intro.diskBuildQueued`. Same-reference no-op when already false. Implemented/tested but not wired to any UI control (same posture as `queueIntroCapacityUpgrade`) |
| `tickQueuedDiskBuild` | `(elapsedSeconds = 0) → state → state` | Advances an ARMED Provision Disk build: on Provision Disk's turn (`isProvisionDiskTurnAvailable`) draws up to `elapsed × getStoragePoolBandwidth × getPoolTapMultiplier` bits (base speed × pool tap bonus, re-read each tick) from the pool buffer minus `getPoolCacheReservationBits`, banking them as fractional passes in `diskProvisionPasses[size]`; completes one disk per call (`disksBuiltTotal[size]` +1, queue disarmed). A replay-owned arm is capped by `getDiskReplayPassAllowance`. Same-reference no-op when not armed, not its turn, or nothing could be drawn. |
| `getPoolBufferCapacity` | `(state, poolIndex) → number` | Byte Foundry Storage: a pool's own local buffer ceiling — equals `getStoragePoolCapacity(state, poolIndex)` exactly (see the "Pool buffers" entry below for why the fraction is 1, not smaller) |
| `getPoolBufferBits` | `(state, poolIndex) → number` | Byte Foundry Storage: how much of that ceiling is currently banked — `state.intro.poolBuffers[poolIndex] ?? 0` |
| `getDataStreamDeliveredRate` | `intro → number` | Instantaneous bits/s the Data Stream tile's 📶 figure shows: `getIntroProductionRate` × `getComputeBoostMultiplier` × `getDataStreamEffectMultiplier` × `getDataStreamTapMultiplier`. `tickIntroProduction` integrates the curve via `getFillCurveDelta` instead of multiplying this by `elapsedSeconds` |
| `getRunningUpgradeDraw` | `intro → { kind, cost, progress, multiplierPercent, rate } \| null` | The running Upgrade Capacity/Speed bar's draw: base Speed × `getDataStreamTapMultiplier` (`multiplierPercent` = 100 × that factor), mirroring `tickCapacityUpgradeDrain`/`tickSpeedUpgradeDrain`; null when none runs |
| `getPoolAvailableFillRate` | `(state, poolIndex) → number` | Raw bits/s actually available to a pool's buffer: `min(getStoragePoolBandwidth, Data Stream raw rate − earlier pools' Bandwidth)` — the allocation `tickPoolBufferFill` uses and the base of the pool tile's ⚡ figure |
| `tickPoolBufferFill` | `elapsedSeconds → state → state` | Byte Foundry Storage: tops up every unlocked pool's own local buffer from `intro.bits`, ascending (pool 1 first) — each pool reserves fill-rate up to its own RAW Bandwidth cap off the top of the Data Stream's RAW rate (this reservation/leftover bookkeeping is unaffected by the fill-based multiplier — point 4a above), leftover goes to the next pool; the actual bit transfer for each pool is `getFillCurveDelta` on that reserved rate × pool Compute Boost × its local Ping bonus, further bounded by the pool's own remaining buffer room and `intro.bits` itself. No-op below `INTRO_DISK_UNLOCK_CAPACITY` (Storage isn't revealed yet). Called from `tickGame` AFTER `tickIntroAutoInvest`/Queued Capacity each tick, so pool funding never competes with the main-game-unlock gate or a Capacity doubling in flight |
| `tickDiskAutoFill` | `(elapsedSeconds = 0) → state → state` | Byte Foundry Disks: three ascending passes over every known size (skipping mid-build — `intro.diskBuild?.size`): (1) refill each size's **read cache** toward full as a timed transfer from its own POOL BUFFER — at most `elapsedSeconds × pool Bandwidth × CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER` (5) `× getPoolTapMultiplier` bits, limited by the buffer (continuous, partial blocks allowed; 0 elapsed refills nothing) — skips sizes mid-flush; (2) start a timed flush into one empty disk when `diskCache[size] >= size`, no write-cache merge, and `isDiskRedeemable` is false — duration `getDiskReadCacheFlushSeconds` (one block ÷ (that pool's Bandwidth × `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER`, 2)); (3) count down `intro.diskReadCacheFlush` (pause on tier match) and complete into one disk. Same-reference no-op when nothing changed. Called from `tickGame` before `tickDiskWriteCache` with real elapsed (advances flushes) and after it with `0` elapsed (start flushes only — avoids double-countdown; Pass 1's refill is time-based and skips), and again after a successful `tickDiskPull` with 0 elapsed — unconditional, bypasses `isProductionFrozen` |
| `getDiskReadCacheFlushSeconds` | `(state, size) → number` | Duration for a new read-cache → disk flush (a DISK filling FROM a cache): `(size / DISK_CACHE_BLOCK_COUNT) / (getStoragePoolBandwidth(state, getPoolIndexForDiskSize(size)) * DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER)` |
| `getDiskReadCacheFlush` / `getDiskReadCacheFlushFill` / `isDiskReadCacheFlushPaused` | helpers | In-flight flush lookup, 0..1 progress fill, and whether tier match is currently pausing the countdown |
| `tickDiskWriteCache` | `elapsedSeconds → state → state` | Byte Foundry Disks write caches (every size above its pool's smallest): starts a merge whenever the array has an empty disk; collects from the pool buffer after the read cache's reservation, expedited targets first, then the rest, each smallest first; an expedited merge (`expediteDiskFill`) also consumes every smaller full disk of the same pool it still needs, all in parallel (`merge.transfers`, largest first that fits, each timed at `CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER`, pausing only on its size's tier claim; their sizes are reserved from the pool draw); then flushes into one disk at `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER` (`CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER` when expedited). Collect/flush wait while the target has no empty disk. Called from `tickGame` between the two `tickDiskAutoFill` passes |
| `expediteDiskFill` / `isDiskFillExpediteAvailable` / `isDiskFillExpedited` | `size → state → state` / `(state, size) → bool` | Expedite an empty write-cache-size disk: Staging queue jump, parallel smaller-disk transfers alongside the pool buffer, landing as soon as funded (click on the empty disk in `DiskArrayRow`); outside the forced priority order |
| `isDiskRedeemable` | `(state, capacityBits) → bool` | Byte Foundry Disks: true whenever `capacityBits`' own FIXED, PERMANENT corresponding tier (via the internal `getMatchingTierForDiskSize`/`getDiskRequiredTierLevel` helpers — the tier sharing that disk-ladder step's Data Lake grouping, `getDataLakeTierIndex`, and that step's 1st/2nd/3rd position within its 3-step group as the required level) is CURRENTLY sitting at exactly that required level (`purchaseLevels[tier.id] ?? 1 === requiredLevel`) — a genuine one-tick-only EXACT match, same as before, but now against a fixed (tier, level) pair rather than a live price comparison (superseded the earlier "whichever tier's current per-unit cost happens to coincidentally match its size" design — see `docs/DESIGN_HISTORY.md`). Does NOT also require zero progress (unlike `isDiskPullEligible` above) — used by write-cache/read-cache-flush pause logic and UI display, where "tier match" alone (regardless of progress) is the relevant fact. A tier already past its required level, or not yet there, makes the disk simply wait, full and untouched, until the tier's level matches again — which only happens after the next real Prestige resets purchase levels (see "Data Lakes" above) |

| `pullDiskForCurrentLevel` | `capacityBits → state → state` (private, invoked only from `tickDiskPull`) | Byte Foundry Disks: no-op unless `isDiskPullEligible`; otherwise decrements `intro.disks[capacityBits]` (removing the key entirely once it reaches 0 — `intro.disksBuiltTotal[capacityBits]` is untouched, so the disk re-enters the fillable pool) and grants `getPurchaseBlockSize(state)` free units of that fixed tier via `grantTierUnits` — always the FULL block, since `isDiskPullEligible` already guarantees zero progress (an earlier `redeemDisk` design granted `getPurchaseBlockSize(state) - progress` instead, back when a partial-progress level was still poolable by a disk — see `docs/DESIGN_HISTORY.md`) — completing the tier's WHOLE current level in one shot, not a single unit — bypasses `isProductionFrozen`/`isTierUnlocked`/cost entirely, and deliberately bypasses `convertIntroBitsToKilobytes`/`tickIntroAutoInvest` too (a disk's contents came from Memory via `tickDiskAutoFill`, not a further bit-to-Kilobyte conversion at pull time) |
| `tickDiskPull` | `state → state` | Byte Foundry Disks: no-op unless there's a pull-eligible size (`isDiskPullEligible`). Pulls the SMALLEST eligible size each call via `pullDiskForCurrentLevel` — fully automatic and unconditional, no autobuyer gate, no per-cycle throttle ("Byte Foundry does not know about Byte Factory at all — it simply supplies if asked and otherwise minds its own business," issue #571; this replaced the earlier autobuyer-gated `tickDiskAutoRedeem`/manual `redeemDisk` design — see `docs/DESIGN_HISTORY.md`). Called from every branch of `tickGame`, frozen or not (bypasses the production freeze, same as `pullDiskForCurrentLevel` itself), at the very end, after every other per-tick automation (including `tickDiskAutoFill`, which runs much earlier, right after `tickDiskBuild` — see the `tickGame` row above — and a possible automatic Scale Up), so it always reacts to every tier's truly final level for the tick — a disk filled earlier the same tick can still pull the same tick |
| `getDiskSizeForTierLevel` | `(tierIndex, level) → capacityBits or null` (private) | Byte Foundry Disks: the forward inverse of `getDiskRequiredTierLevel`/`getDataLakeTierIndex` (size → tier+level) — given a main-game tier's own 1-based Data Lake `tierIndex` and one of its three levels (1/2/3), the disk-ladder size that tier+level pair fixes to, or `null` when no such size exists. Used by `tickDiskLevelOneCachePull` to find "my own level 1's disk size" without scanning every built disk size the way `getMatchingTierForDiskSize`'s own reverse direction does |
| `tickDiskLevelOneCachePull` | `state → state` | Byte Foundry Disks: generalizes tier01's own pre-Storage-unlock bootstrap (`convertIntroBitsToKilobytes` — untouched, drawing from `intro.bits` before any pool/cache exists at all) to every tier's own level 1, once its matching pool exists. For every tier currently at level 1 with no fresh disk pull-eligible this tick (`isDiskPullEligible` false for its own level-1 disk size — covering both "no disk built yet" and "a disk exists but this level already has progress"), spends whole units straight out of that tier's own pool's smallest-size `diskCache` at the tier's current per-unit cost, via `grantTierUnits` (same bypass rationale as `pullDiskForCurrentLevel`) — capped at as many whole units as the cache affords AND the level's own remaining requirement (`getPurchaseBlockSize(state) - purchaseLevelProgress`); also cancels any `intro.diskReadCacheFlush` entry already in flight for that same size (Devin Review finding — a preserved flush after a level reset would otherwise block that size's cache refill for its whole remaining duration, then complete with too little cache left to produce a disk). Never applies past level 1 — a tier's 2nd/3rd disk-funded levels only ever pull from a whole disk, never cache (see `docs/DESIGN_HISTORY.md`). Called right after `tickDiskPull` in `tickStorage`, every tick, frozen or not |
| `isComputeCoreConversionUnlocked` | `state → bool` | Byte Foundry Power predicate (not a reducer): `intro.capacity >= INTRO_COMPUTE_CORE_UNLOCK_CAPACITY` (400,000 — 50 KB SI) — drives whether AppNav shows the Power item (`ComputePage`, page id `'boosters'`) at all. Unrelated to Disks entirely (earlier versions gated on Disk array fullness, then on a dynamic Memory flush — see `docs/DESIGN_HISTORY.md`) |
| `mergeComputeCoresIntoNode` / `mergeComputeNodesIntoCluster` / `mergeComputeClustersIntoNetwork` / `mergeComputeNetworksIntoGrid` / `mergeComputeGridsIntoFabric` / `mergeComputeFabricsIntoCloud` / `mergeComputeCloudsIntoDatacenter` / `mergeComputeDatacentersIntoSupercomputer` / `mergeComputeSupercomputersIntoMegacomputer` | `state → state` | ComputePage merge chain (issues #280/#321), each built off a shared `mergeComputeEntities(inputField, outputField, autoFlagField)` factory: player-triggered only, never called from `tickGame`. A permanent same-reference no-op once that boundary's own `autoFlagField` has ever flipped true (merging then moves to the auto-merge slots: the automatic merge is timed (`startComputeMergeReserve`), a manual tap is instant (`startCompute*Merge`)); otherwise same-reference no-op below one full group of `COMPUTE_MERGE_RATIO` (8) of the input, or once the output is already at its effective cap (`getComputeFieldEffectiveCap` — 10, or 18 once the output's own outbound auto-merge is unlocked); otherwise converts every complete group into the output, capped at remaining room, leaving surplus input unconverted |
| `startComputeCoresMerge` / `startComputeNodesMerge` / `startComputeClustersMerge` / `startComputeNetworksMerge` / `startComputeGridsMerge` / `startComputeFabricsMerge` / `startComputeCloudsMerge` / `startComputeDatacentersMerge` / `startComputeSupercomputersMerge` | `state → state` | Instant merge on an automated boundary (engine-only; the UI's manual path is ⚡ Charge), each `instantComputeMergeAtBoundary(boundaryIndex)`: INSTANT — moves `COMPUTE_MERGE_RATIO` (8) of the input straight into 1 of the output, no timer, regardless of an in-flight auto-merge or the live duration (the timed path is only `tickAutoMerge*`'s auto-trigger at `COMPUTE_ENTITY_AUTO_MERGE_CAP` (18)). Same-reference no-op while that boundary's auto-merge isn't unlocked, the input is below 8, or the output plus the 1 an in-flight automatic merge still owes has reached its effective cap. `isComputeCoresMergeStartAvailable`/`isComputeNodesMergeStartAvailable`/… are each a plain UI mirror of the same gate |
| `tickAutoMergeCoresIntoNode` / `tickAutoMergeNodesIntoCluster` / `tickAutoMergeClustersIntoNetwork` / `tickAutoMergeNetworksIntoGrid` / `tickAutoMergeGridsIntoFabric` / `tickAutoMergeFabricsIntoCloud` / `tickAutoMergeCloudsIntoDatacenter` / `tickAutoMergeDatacentersIntoSupercomputer` / `tickAutoMergeSupercomputersIntoMegacomputer` | `elapsedSeconds → state → state` | Auto-merge + reserve-timer automation (issues #316/#321), each built off a shared `tickComputeMergeBoundary(elapsedSeconds, inputField, outputField, autoFlagField, timerField, boundaryIndex)` factory: (0) clamps an in-flight timer down (never up) to the live `getComputeMergeDurationSeconds`, skipped while that is 0; (1) auto-starts a reserve merge (`startComputeMergeReserve`, at the stricter `COMPUTE_ENTITY_AUTO_MERGE_CAP` (18) auto-trigger threshold, not the manual `COMPUTE_MERGE_RATIO` (8)) if the matching `intro.autoMerge*` flag is set and the input has reached the full extended cap; (2) counts an in-flight merge's timer down by `elapsedSeconds` (`tickComputeMergeReserveTimer`), granting 1 of the output entity and clearing the timer on completion. Called from `tickGame`'s `AUTO_MERGE_TICKERS.reduce`, each invoked as `tick(elapsedSeconds)(state)`, lowest tier first (Core → Node included), so one tick can cascade both auto-triggering and completion up multiple tiers in a row |
| `enableAutoMergeCoresIntoNode` / `enableAutoMergeNodesIntoCluster` / `enableAutoMergeClustersIntoNetwork` / `enableAutoMergeNetworksIntoGrid` / `enableAutoMergeGridsIntoFabric` / `enableAutoMergeFabricsIntoCloud` / `enableAutoMergeCloudsIntoDatacenter` / `enableAutoMergeDatacentersIntoSupercomputer` / `enableAutoMergeSupercomputersIntoMegacomputer` | `state → state` | Auto-merge automation (issues #316/#321), each built off a shared `enableAutoMerge(outputField, autoFlagField)` factory: no-op below the matching `isAutoMerge*UnlockAvailable` gate; otherwise sacrifices exactly `COMPUTE_ENTITY_CAP` (10) — not the field's entire live count, which can independently sit as high as `COMPUTE_ENTITY_AUTO_MERGE_CAP` (18) if that output entity's own outbound boundary already has auto-merge unlocked — of that merge's own OUTPUT entity, and permanently sets the matching `intro.autoMerge*` flag true — which is what actually switches that boundary over to the reserve-merge system (automatic merge timed via `startComputeMergeReserve`, manual tap instant via `startCompute*Merge`) |
| `isAutoMergeCoresIntoNodeUnlockAvailable` / `isAutoMergeNodesIntoClusterUnlockAvailable` / `isAutoMergeClustersIntoNetworkUnlockAvailable` / `isAutoMergeNetworksIntoGridUnlockAvailable` / `isAutoMergeGridsIntoFabricUnlockAvailable` / `isAutoMergeFabricsIntoCloudUnlockAvailable` / `isAutoMergeCloudsIntoDatacenterUnlockAvailable` / `isAutoMergeDatacentersIntoSupercomputerUnlockAvailable` / `isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable` | `state → bool` | Whether the matching `enableAutoMerge*` action would do anything: `COMPUTE_ENTITY_CAP` (10) of the OUTPUT entity held AND the matching `autoMerge*` flag isn't already true |
| `getComputeBoostTierMultiplier` | `(boostType, tierIndex) → number` | Byte Foundry Compute Boost (issue #326): `preset.multiplier` (identical for every tier; the tier index only sets how many Factory tiers it covers) — 0 for an invalid `boostType` or an out-of-range `tierIndex` (not 1-`COMPUTE_BOOST_TIER_FIELDS.length`) |
| `getComputeBoostTierDurationSeconds` | `(boostType, tierIndex) → number` | Byte Foundry Compute Boost: `preset.durationSeconds` (identical for every tier). 0 for invalid inputs |
| `getComputeBoostCoveredTierCount` | `intro → number` | Broadest running lane head's funding tier (1-based): Factory tiers/pools 1..N it covers; 0 with no boost. |
| `getComputeBoostMultiplier` | `intro → number` | Memory/Data Stream multiplier: every running lane's preset multiplier summed; 1 with no boost. |
| `canActivateComputeBoost` | `(state, boostType, tierIndex) → bool` | Predicate: real preset, valid tier, ≥1 token of that tier's field, lane length < `COMPUTE_BOOST_MAX_STACKS`. |
| `canStackComputeBoost` | `(state, boostType) → bool` | The lane is running and `canActivateComputeBoost` holds at its head's tier. |
| `activateComputeBoost` | `(boostType, tierIndex) → state → state` | Needs `isComputeBoostTurnAvailable`; spends 1 token of that tier and starts the lane, or queues behind its head in descending-tier order (never preempting). |
| `stackComputeBoost` | `boostType → state → state` | Needs `isStackComputeBoostTurnAvailable`; `activateComputeBoost(boostType, head tier)`. |
| `tickComputeBoost` | `elapsedSeconds → state → state` | Same-reference no-op while idle; counts every lane's head down, handing over to the next queued boost (overshoot carried) and clearing emptied lanes. |
| `canReclaimComputeBoost` | `(state, boostType) → bool` | Pop is possible: `getUnusedComputeBoostStacks(state, boostType) > 0` (boosts queued behind the running one). |
| `reclaimComputeBoost` | `boostType → state → state` | Pop: no-op without a queued boost; else refunds 1 token of the weakest queued boost's tier (uncapped) and removes it. |
| `canForfeitComputeBoost` / `forfeitComputeBoost` | `(state, boostType) → bool` / `boostType → state → state` | Forfeit the running boost with no refund; only while nothing is queued in that lane. |
| `getComputeBoostLanes` / `getComputeBoostLane` | `intro → lanes[]` / `(intro, boostType) → lane \| null` | Active lanes `{ type, queue, remainingSeconds }` in preset order; reads pre-lane saves as one lane. |
| `getFactoryTierBoostMultiplier` | `(intro, tierNumber) → number` | 1-based Factory tier: summed multipliers of running lanes whose head covers it, else 1. |
| `buyTier` | `(tierId) → state → state` | Returns the same state if `isProductionFrozen`; otherwise validates unlock + affordability, deducts cost, increments `owned`/`purchased` by 1; single-unit purchase, not called by the UI or `buyTierQuantity` |
| `buyTierQuantity` | `(tierId, quantity) → state → state` | Returns the same state if `isProductionFrozen`; otherwise buys up to `quantity` units (capped at the cost-block boundary via `getTierBulkQuantity`), stopping early if a unit becomes unaffordable; used both by the manual "Buy" button (always `quantity` `Number.MAX_SAFE_INTEGER`, see `useIncrementalGame`'s `BUY_QUANTITY`) and by `tickGame`'s autobuyer loop — the two purchase paths are identical, a tier's tickspeed multiplier level has no effect on how much a purchase costs or how many units it grants |
| `applyAutobuyerMilestones` | `state → state` | Also unlocks the five global automations at `GLOBAL_AUTOMATION_UNLOCK_PURGES` (8/16/32/64/128; run on load too). For every tier whose `getAutobuyerUnlockMilestone(tierId)`/`getTierTickspeedAutobuyerMilestone(tierId)` is met by `state.purge.count` and isn't already unlocked, sets `autobuyers[tierId] = 1` and/or `tierTickspeedAutobuyer[tierId] = true` — no PP spent, no cost check at all. Never revokes anything already unlocked; returns the same state reference if nothing newly qualifies. Called from `purgeGame` (right after incrementing `count`) |
| `buyTickspeedMultiplier` | `(tierId) → state → state` | Returns the same state if `isProductionFrozen` or if the tier itself isn't unlocked yet (`isTierUnlocked`) — no autobuyer-unlock prerequisite at all; otherwise upgrades `tickspeedLevels[tierId]` from N to N+1 — always by spending the tier's own resource via `getTickspeedMultiplierCost(tierId, N + 1)`. Each level speeds up that tier's own delivery frequency by another 10% (via `getTickspeedProductionMultiplier`, divided into `getEffectiveTierTickSpeedSeconds` — see "Tier production tickspeed" in CLAUDE.md), without changing the amount delivered per batch, how often the autobuyer attempts a purchase, how each individual purchase is paid for/batched, or manual Buy. Since `resources[tierId]` and `owned[tierId]` move together, a call (non-last tiers) requires `available >= cost + 1`, not just `available >= cost` — paying the exact cost would zero out the tier's own generator count (and its production), so the last unit is reserved and the call is a no-op until at least 1 would remain afterward; the MainPage tickspeed button's `disabled` state mirrors this same `+ 1` threshold. Also called automatically by `tickGame` for every tier whose tier tickspeed autobuyer is unlocked (`tierTickspeedAutobuyer[tier.id]`, via `applyAutobuyerMilestones`), including the last tier regardless of its XP unlock. **Last tier:** requirement is `cost` (may spend to 0; a spend to 0 never earns Quetta broke by itself — only a manual Restage at 0 QB does, see `restageManually`) |
| `isGlobalTickspeedMultiplierUnlocked` | `state → bool` | `owned[TIER_DEFINITIONS[1].id] >= 1 \|\| globalTickspeedMultiplier != null` — gates the global tickspeed multiplier's *initial* activation on owning at least 1 of the second tier; once active it stays true regardless of tier02's current owned count |
| `buyGlobalTickspeedMultiplier` | `state → state` | Returns the same state if `isProductionFrozen`, if `isGlobalTickspeedMultiplierUnlocked` is false, or if `resources[MONEY_ID]` is below `getGlobalTickspeedMultiplierCostBits(currentLevel)`; otherwise activates (`null` → 1) or upgrades (level N → N+1), spending those Bits (no PP involved) — a single global upgrade track, not per-tier, compounding every tier's production by another 1% per level |
| `setAutoScaleUpEnabled` | `enabled → state → state` | Unconditional (not gated by `isProductionFrozen`) and a no-op if `autoScaleUp` is still falsy; otherwise sets `autoScaleUpEnabled` to `!!enabled`, pausing/resuming `tickGame`'s automatic `scaleUpGame` call without touching `autoScaleUp` itself — see "Pause/resume for the global automations" above |
| `setAutoGlobalTickspeedEnabled` | `enabled → state → state` | Same convention as `setAutoScaleUpEnabled`, gating `autoGlobalTickspeed` instead — a no-op if `autoGlobalTickspeed` is still falsy |
| `setAutoPurgeEnabled` | `enabled → state → state` | Same convention as `setAutoScaleUpEnabled`, gating `autoPurge` instead — a no-op if `autoPurge` is still `null` |
| `setAutobuyerEnabled` | `(tierId, enabled) → state → state` | Same convention as `setAutoScaleUpEnabled`, gating that tier's `autobuyersEnabled[tierId]` instead — unconditional, not gated by `isProductionFrozen`, and a no-op if `autobuyers[tierId]` is still `null` (not yet unlocked). `tickGame` treats a paused tier's autobuyer exactly like "never unlocked" for automation purposes, including its attempt-budget accumulation — see "Pause/resume for per-tier automations" in CLAUDE.md |
| `setTierTickspeedAutobuyerEnabled` | `(tierId, enabled) → state → state` | Same convention as `setAutobuyerEnabled`, gating that tier's `tierTickspeedAutobuyerEnabled[tierId]` instead — a no-op if `tierTickspeedAutobuyer[tierId]` is still falsy |
| `getLevelMultiplierBase` | `state → number` | `PURCHASE_MILESTONE_MULTIPLIER_BASE` (1.0) + `STARTER_LEVEL_MULTIPLIER_BONUS` (0.1) once `STARTER_LEVEL_MULTIPLIER_ACHIEVEMENT_ID` (Kilo-what?, first Kilobytes) is earned + `LEVEL_POWER_ACHIEVEMENT_BONUS` (0.05) per earned Level power achievement (ten, one per tier once it completes `getLevelPowerAchievementLevel` levels: 5 for tiers 1–5, then 6–10), rounded to 1e-6; `LEVEL_POWER_MAX_MULTIPLIER` (1.6) with all ten. |
| `getPurchaseMilestoneMultiplier` | `(level, base = PURCHASE_MILESTONE_MULTIPLIER_BASE) → number` | `levelsCompleted = level - 1`, `megaBlocks = floor(levelsCompleted/10)`, `regularBlocks = levelsCompleted - megaBlocks`; returns `base ** regularBlocks * PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE ** megaBlocks` (`base` = `getLevelMultiplierBase(state)`, 1.0 before Kilo-what?, then 1.1–1.6; mega = `10`) — multiplies a tier's own passive production at every completed level, the same boundary where `getTierCost`'s cost-epoch exponent steps up, **except** every 10th such level contributes a 10x factor instead of the regular `base`x for that one level, compounding into the rest (e.g. level 21 at base 1.5 → `1.5^18 * 10^2` ≈ 147,000, not `1.5^20`; at base 1.1 → `1.1^18 * 10^2` ≈ 556) — this "every 10th level" mega cadence is independent of the (now variable) block size and stays a fixed 10 regardless of level size. Takes the tier's current LEVEL directly, not a lifetime purchased count. Applies uniformly regardless of whether those purchases were manual or via an autobuyer |
| `getTierScaleUpMultiplier` | `(state, tierId) → number` | `SCALE_UP_MULTIPLIER_BASE ** scaleUpTierCounts[tierId]` — the stacking production multiplier earned by that tier from Scale Up claims made while it was unlocked |
| `getScaleUpTargetTier` | `state → tier` | `TIER_DEFINITIONS[min(max(scaleUpTargetTierIndex, 0), TIER_DEFINITIONS.length - 1)]` — the tier Scale Up's own requirement is currently measured against; clamped to the last tier once `scaleUpTargetTierIndex` reaches or passes it |
| `getScaleUpRequirement` | `state → number` | 3 completed levels of the current target tier for each of the first ten claims; then 6, 9, 12, … completed final-tier levels for repeated claims. |
| `getOverclockRequirement` | `state → number` | 5 completed final-tier levels for the first claim; afterward, `getOverclockLevel(state) + getOverclockRequirementStep(state)`. |
| `getOverclockRequirementStep` | `state → number` | `max(1, OVERCLOCK_REQUIREMENT_STEP − earned Overclock step achievements)`. |
| `getOverclockLevel` | `state → number or null` | The Overclock level this run: `overclockLastClaimCompletedLevels`, or the legacy banked `overclockCount` when that field is absent and > 0; `null` before the first claim. Each claim replaces it — nothing accumulates. |
| `getOverclockMultiplier` | `overclockLevel → number` | `(1 + OVERCLOCK_MULTIPLIER_STEP) ** overclockLevel` (`OVERCLOCK_MULTIPLIER_STEP = 0.1`) — Overclock's own growth factor: ×1 before any claim, ×1.1^L after a claim taken at L completed final-tier levels (nothing accumulates across claims). Folded into `getGlobalTickspeedProductionMultiplier` below (scales its single per-level step) — not a standalone factor |
| `getTickspeedMultiplierBaseCost` | `tierIndex → number` | `10 ** (TICKSPEED_MULTIPLIER_BASE_EXPONENT - tierIndex)` — 10^10 for the first tier (index 0), decreasing by a power of ten per subsequent tier, down to 10^1 for the 10th/last tier (index 9); an out-of-range index is clamped into range rather than throwing |
| `getTickspeedMultiplierCost` | `(tierId, targetLevel) → number` | `getTickspeedMultiplierBaseCost(tierIndex) ** (targetLevel - 1)` — the resource cost, in that tier's own resource, to reach `targetLevel`: level 1 costs `base^0 = 1` (the free baseline, never actually charged), level 2 costs exactly the tier's base cost (`base^1`), level 3 costs `base^2`, and so on. Money-funded only — unrelated to `getAutobuyerUnlockCost` (below). For the last tier this is the owned *requirement*; it spends `getTickspeedMultiplierSpend` |
| `getTickspeedMultiplierSpend` | `(tierId, targetLevel) → number` | Amount `buyTickspeedMultiplier` deducts: `getTickspeedMultiplierCost` (every tier) |
| `getTickspeedMultiplierRequirement` | `(tierId, targetLevel) → number` | Owned count needed to buy: `max(cost, spend + (last tier ? 0 : 1))` — `cost + 1` except the last tier, which is `cost` (Quetta broke) |
| `getAutobuyerUnlockCost` | `tierId → number` | `AUTOBUYER_UNLOCK_BASE_COST * (tierIndex + 1)` — no longer an actual PP cost (a tier's autobuyer unlocks for free at a prestige-count milestone instead, see `getAutobuyerUnlockMilestone`/`applyAutobuyerMilestones` below); kept only as the pricing benchmark `getSmartAutobuyerCost` multiplies: 1 through 10 across the ten tiers; an unrecognized tier id is treated as index 0 |
| `getAutobuyerUnlockMilestone` | `tierId → number` | `AUTOBUYER_UNLOCK_MILESTONE_START + tierIndex * AUTOBUYER_UNLOCK_MILESTONE_STEP` (`1`, `1`) — the number of purges required before a tier's unit-buying autobuyer unlocks automatically: n for the nth tier (1 … 10); an unrecognized tier id is treated as index 0 |
| `getTierTickspeedAutobuyerMilestone` | `tierId → number` | `TIER_TICKSPEED_AUTOBUYER_MILESTONE_START + tierIndex * TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP` (`11`, `1`) — the number of purges required before a tier's own tickspeed autobuyer unlocks automatically: n + 10 for the nth tier (11 … 20) |
| `getTickspeedProductionMultiplier` | `level → number` | `1.1 ** (level - 1)` (`TICKSPEED_PRODUCTION_STEP = 0.1`; `null`/never-unlocked and level ≤ 1 all treated as the baseline ×1, no bonus); despite the name, this factor is no longer multiplied into a production credit directly — `getEffectiveTierTickSpeedSeconds` divides it into the tier's base tickspeed instead, so it speeds up delivery frequency rather than delivery size |
| `getAutoPurgeAttemptRate` | `state → number` | `1 / getAutomationIntervalSeconds(state, 'purge')` — attempts per second (base interval 1024 s, ×0.9 per speed level) |
| `getGlobalTickspeedMultiplierCost` | `state → number` | Bytes cost to activate or upgrade Accelerate: 1,000 × 10^currentLevel, with a 10 B base after Megahertz myth or in isolated runs; doubles the exponent each level (100, 1000, …) |
| `getGlobalTickspeedProductionMultiplier` | `(level, overclockLevel = 0) → number` | `(1 + GLOBAL_TICKSPEED_PRODUCTION_STEP * getOverclockMultiplier(overclockLevel)) ** level`; every level uses the same step and milestones add no bonus |
| `getPrestigePointsAwarded` | `(money, doublePpLevel = 0, unbounded = false) → number` | 0 below `PURGE_THRESHOLD`; otherwise `floor(powers / getPrestigePowersPerPp(doublePpLevel)) * getPrestigePpPerPower(doublePpLevel)` where `powers` = the Bytes exponent (`getMoneyExponent(money / BITS_PER_BYTE)`), held at 100 unless `unbounded` — 100/64 = 1 PP at Googol, 100/32 = 3 after one Compression (powers-per-PP halves through level 6, then PP-per-power doubles) |
| `getPrestigePowersPerPp` | `doublePpLevel → number` | `PRESTIGE_POWERS_PER_PP_BASE / 2^min(level, log2(64))` — 64 down to 1 |
| `getPrestigePpPerPower` | `doublePpLevel → number` | `2^max(0, level - log2(64))` — 1 until level 7, then 2, 4, … |
| `getPrestigeDoublePpUpgradeCost` | `currentLevel → number` | `10^(currentLevel + 1)` PP |
| `buyPrestigeDoublePp` | `state → state` | Spends `getPrestigeDoublePpUpgradeCost(prestigeDoublePpLevel)` PP and increments `prestigeDoublePpLevel`; not blocked by production freeze |
| `isOverflowModeUnlocked` | `state → boolean` | `purge.unboundedUnlocked` OR (Auto Purge bought AND its interval ≤ `OVERFLOW_MODE_MAX_INTERVAL_SECONDS`, 1 s) |
| `isEraEligible` | `state → boolean` | `purge.points >= ERA_ELIGIBILITY_PP` (1 Googol PP balance) |
| `getEonsAwarded` | `state → number` | `EON_AMPLIFIER_AWARD_BASE ** eonAmplifierLevel` Kernels awarded on Reboot |
| `eraGame` | `state → state` | Requires `isEraEligible`; meta-prestige reset/carry per "Reboot and Kernels" above; same-reference no-op when ineligible |
| `getHyperscalerFlopsBoostRate` | `state → number` | Permanent hyperscaler Flops rate (0.01%/s each at base, +efficiency levels) |
| `buyHyperscaler` | `state → state` | Spends escalating Kernels; increments `hyperscalerCount`; no-op if unaffordable |
| `buyEonUpgrade` / `buyAutoHyperscaler` / `tickAutoHyperscaler` | `id → state → state` / `state → state` | Kernel shop buys + auto-buy tick (see "Kernel shop" above) |
| `applyFlopsAutobuyerMilestones` | `state → state` | Unlocks Flops autobuyers free at Era milestones; called from `eraGame` |
| `setComputeFlopsAutobuyerEnabled` | `(flopId, enabled) → state → state` | Pause/resume a unlocked Flops autobuyer |
| `getPrestigeProductionMultiplier` | `(purgeCount, unlocked = true) → number` | `1 + 0.1 × Purge count` when `unlocked`, else `1`. Companion `isPrestigeSpeedBonusUnlocked(state)` (the stored flag); `buyPrestigeSpeedBonus` is the 1 PP purchase. |
| `purgeGame` | `state → state` | Requires Money ≥ `PURGE_THRESHOLD`; resets resources/owned/purchased, every tier's `tickspeedLevels`/`purchaseLevels`/`purchaseLevelProgress` entries back to their baseline (1/1/0 — no speed bonus, level 1, no progress; resetting `purchaseLevels` also resets `getPurchaseBlockSize` back to `DEFAULT_PURCHASE_BLOCK_SIZE`), `globalTickspeedMultiplier` back to `null` (not-yet-bought — same reset `scaleUpGame` does), `scaleUpCount`/every `scaleUpTierCounts` entry/`scaleUpTargetTierIndex` back to 0 (run-scoped — Scale Up's aggregate count, per-tier multipliers, and tier-ladder progress do NOT survive a real Prestige and must be rebuilt from scratch each cycle), `purge.xp`/`lastTierXpConsumed` back to 0 (run-scoped, like resources/owned/purchased), and `everUnlockedTierIds` back to the fresh default (only the first tier true — so every tier beyond the first relocks exactly as it always has, same as owned/purchased), KEEPS `intro.bits` ("Memory"; shared with challenge enter/exit/completion and the Bit Rot restart; only Reboot zeroes it); `purchaseLevels`/`purchaseLevelProgress` still reset for every tier above, tier01 included, while keeping `intro.mainGameUnlocked` (the gate — now PERMANENT, see `latchMainGameUnlocked`), `intro.capacity`/`intro.byteCreated`/`intro.byteCreated`/`intro.capacity` (the permanent Byte generator) and `intro.computeCores`/`intro.computeCoresEverEarned`/`intro.computeNodes`/`intro.computeClusters`/`intro.computeNetworks`/`intro.computeGrids`/`intro.computeFabrics`/`intro.computeClouds`/`intro.computeDatacenters`/`intro.computeSupercomputers`/`intro.computeMegacomputers`/`intro.computeMergePageUnlocked`/`intro.autoMergeCoresIntoNode`/`intro.autoMergeNodesIntoCluster`/`intro.autoMergeClustersIntoNetwork`/`intro.autoMergeNetworksIntoGrid`/`intro.autoMergeGridsIntoFabric`/`intro.autoMergeFabricsIntoCloud`/`intro.autoMergeCloudsIntoDatacenter`/`intro.autoMergeDatacentersIntoSupercomputer`/`intro.autoMergeSupercomputersIntoMegacomputer`/`intro.computeCoresMergeRemainingSeconds`/`intro.computeNodesMergeRemainingSeconds`/`intro.computeClustersMergeRemainingSeconds`/`intro.computeNetworksMergeRemainingSeconds`/`intro.computeGridsMergeRemainingSeconds`/`intro.computeFabricsMergeRemainingSeconds`/`intro.computeCloudsMergeRemainingSeconds`/`intro.computeDatacentersMergeRemainingSeconds`/`intro.computeSupercomputersMergeRemainingSeconds` (issue #321 — an in-flight reserve merge's timer is PERMANENT too, carried through unchanged rather than cancelled, since it represents already-committed tokens) PERMANENT, carried over from `state` unchanged (see "Byte Foundry" below) — a real Prestige keeps Memory and never resets the main-game-unlock gate itself once it's ever latched, and never the generator from scratch either; keeps autobuyer *unlock* flags, and `smartAutobuyer`/`tierTickspeedAutobuyer`/`autobuyersEnabled`/`tierTickspeedAutobuyerEnabled`/`autoPurge`/`autoScaleUp`/`autoGlobalTickspeed`/`autoScaleUpEnabled`/`autoGlobalTickspeedEnabled`/`autoPurgeEnabled` unchanged (permanent, including the Auto Purge *level*, the Auto Purge Autobuyer, and each automation's pause/resume preference, both global and per-tier; `autoScaleUp` is the automation *toggle* only — it carries over even though the aggregate `scaleUpCount` and per-tier multipliers reset), resets `autoPurgeAttemptBudget` to 0 (like `autobuyerAttemptBudgets`), adds `getPrestigePointsAwarded(money)` on top of any already-unspent `purge.points`, increments `purge.count` by 1 (both permanent, unlike `xp`). Since `owned` resets, this also disengages the last tier's XP-funded tickspeed mechanic (`isLastTierTickspeedXpUnlocked` is a live check — see "The last tier's XP-funded tickspeed" in CLAUDE.md) — with nothing banked to re-engage with either, since `lastTierXpConsumed` was just wiped along with it. Called either by the player's manual click or automatically by `tickGame` when Auto Purge's attempt budget fires |
| `scaleUpGame` | `state → state` | Requires the target tier's completed levels (`purchaseLevels − 1`) to reach `getScaleUpRequirement(state)` and not `isProductionFrozen`; resets resources/owned/purchased/tierProductionAccumulators/autobuyerAttemptBudgets/autoPurgeAttemptBudget/tickspeedLevels/purchaseLevels/purchaseLevelProgress (every tier back to baseline)/`globalTickspeedMultiplier` (back to `null`)/`purge.xp`/`lastTierXpConsumed` (both back to 0, same as `purgeGame`) exactly like a fresh `createInitialGameState` — resetting `purchaseLevels` also resets `getPurchaseBlockSize` back to `DEFAULT_PURCHASE_BLOCK_SIZE`, undoing any in-run growth — unlike `purgeGame`/`overclockGame`, keeps `intro` completely untouched (an intra-cycle soft reset, not a new cycle — see "Byte Foundry" below), autobuyer *unlock* flags, and `smartAutobuyer`/`tierTickspeedAutobuyer`/`autobuyersEnabled`/`tierTickspeedAutobuyerEnabled`/`autoPurge`/`autoScaleUp`/`autoGlobalTickspeed`/`autoScaleUpEnabled`/`autoGlobalTickspeedEnabled`/`autoPurgeEnabled` unchanged (mirrors `purgeGame`'s reset pattern, including now resetting `globalTickspeedMultiplier`/`purge.xp`/`lastTierXpConsumed` the same way; see "The global tickspeed multiplier" above), **and also `overclockLastClaimCompletedLevels` via `getOverclockLevel(state)`** (carried over unchanged, including a legacy save's `overclockCount` fallback — see "Overclock" below) — and **`everUnlockedTierIds`, preserving earlier records and adding the claimed target and successor** (unlike `purgeGame`/`overclockGame`, which reset the record to tier01 — see "Scale Up" above) — and — same as `purgeGame` — disengages the last tier's live-checked XP-funded tickspeed mechanic with nothing banked to re-engage with — leaves `purge.points`/`count`/`highestMilestone` untouched — unlike `purgeGame`, it doesn't award or spend Prestige Points — increments aggregate `scaleUpCount` and `scaleUpTargetTierIndex` by 1 unconditionally, and increments the target tier and every earlier tier's `scaleUpTierCounts` entry. Called either by the player's manual click or automatically by `tickGame` when Auto Scale Up is bought |
| `overclockGame` | `state → state` | Requires the last tier's completed levels (`purchaseLevels − 1`) to reach `getOverclockRequirement(state)` and not `isProductionFrozen`; resets everything `scaleUpGame` resets, the same way, keeps the same permanent flags/levels `scaleUpGame` keeps — **plus three differences**: unlike `scaleUpGame`, does NOT carry `everUnlockedTierIds` through (fully relocks every tier beyond the first, same as `purgeGame` — so `scaleUpTargetTierIndex` also resets to 0 here rather than being incremented); resets `scaleUpCount` and every `scaleUpTierCounts` entry back to 0 (wiping Scale Up's per-tier multipliers); and sets `overclockLastClaimCompletedLevels` (the Overclock level — replaced, never accumulated) to the last tier's whole completed-level count at claim time ( — completed level 5 initially and at least 3 above the previous claim thereafter, with a catch-up jump when the player is ahead of the bare minimum) instead of leaving it untouched. Leaves `purge.points`/`count`/`highestMilestone` untouched, same as `scaleUpGame` — doesn't award or spend Prestige Points. See "Overclock" below |
| `isTierUnlocked` | `state → tier → bool` | First tier always unlocked; later tiers require a Scale-Up record plus predecessor raw level 2. Owned quantity above zero or the tier's own purchase level above 1 are old-save compatibility fallbacks; predecessor level 3 alone never records or reveals a tier |
| `getMoneyExponent` | `money → number` | `floor(log10(money))`, floored to 0 below 1 — money's order of magnitude in Bits. Used by `getPurgePercent` / `getPrestigePointsAwarded`, not by XP |
| `getXpMilestoneExponent` | `moneyBits → number` | `getMoneyExponent(moneyBits / BITS_PER_BYTE)` — XP milestones count powers of ten of Bytes (the headline unit), not Bits. What `checkMilestones` tracks |
| `getPurgePercent` | `money → number` | `getMoneyExponent(money) / log10(GOOGOL) * 100`, rounded and clamped to `[0, 100]` — GOOGOL is exponent 100, so this reads as a whole percent equal to the money exponent itself |
| `getNextBytePowerProgressFraction` | `moneyBits → number` | Progress `0–1` toward the next power-of-ten Bytes: `(moneyBits / BITS_PER_BYTE) / 10^(floor(log10(bytes))+1)`, clamped to `[0, 1]` — legacy balance-based scale (MainPage's bar now uses `getCostScaledBytePowerFraction`) |
| `getCostScaledBytePowerFraction` | `(moneyBits, costBits) → number` | MainPage's bar: `min(1, bytes / 10^ceil(log10(costBytes)))`, where `costBits` is the cheapest next level's cost (full block) across unlocked tiers (`getBarScaleCostBits`). Costs only rise within a run, so the scale doesn't drop needlessly; a newly unlocked cheaper tier may lower it. Resets with the tier levels |
| `getEffectiveTierTickSpeedSeconds` | `(state, tierId) → number` | `getTierBaseTickSpeedSeconds(tierId) / (tickspeedMultiplier × getGlobalTickspeedProductionMultiplier(globalTickspeedMultiplier, getOverclockLevel(state) ?? 0))` — a tier's actual production period once both tickspeed multipliers have shrunk it; always `<=` the base value, since both multipliers are always `>= 1`. `tickspeedMultiplier` is `getTickspeedProductionMultiplier(tickspeedLevels[tierId])` times, for the last tier only, `getLastTierXpTickspeedMultiplier(lastTierXpConsumed)` (see "The last tier's XP-funded tickspeed" in CLAUDE.md). Overclock has no separate third factor here — its effect is already folded into the global tickspeed multiplier itself via that function's own `overclockLevel` parameter (see "Overclock" below). If the division result is non-finite or <= 0 (a sufficiently large multiplier overflowing to `Infinity` in double-precision float — reachable in principle within a single run before the next Prestige/Scale Up resets `lastTierXpConsumed` — would otherwise divide the period down to exactly 0), returns `MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS` (`1e-9`, module-private in `engine.js`) instead — a pure numerical-safety floor, not a balance constant; see "Multiplier overflow safety" below for why an unguarded 0 period corrupts state. Used by both `tickGame` and `getTierProductionProgressPercent` so the two never disagree about what "one period" means for a tier |
| `isLastTierTickspeedXpUnlocked` | `state → bool` | `(scaleUpTierCounts[lastTierId] ?? 0) >= 1` — whether the last tier has EVER been the target of a successful Scale Up this cycle (a one-time-per-cycle latch, not a live read of its current owned count); once true it stays true for the rest of the cycle, revealing the separate Restage upgrade below Accelerate (above the tier list) regardless of how the last tier's own owned count fluctuates afterward. Only turns back off once a Prestige/Overclock resets `scaleUpTierCounts` |
| `getLastTierXpTickspeedMultiplier` | `xpConsumed → number` | `(1 + LAST_TIER_XP_TICKSPEED_STEP) ** xpConsumed` (`LAST_TIER_XP_TICKSPEED_STEP = 0.01`) — compounds 1% per cumulative XP ever consumed via `consumeXpForLastTierTickspeed`, the same multiplicative form every other tier's own tickspeed multiplier uses (37 XP consumed = `1.01^37` ≈ ×1.446, not a flat +37%) |
| `getLastTierXpTickspeedMinConsumption` | `xpConsumed → number` | `max(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR, ceil(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT * xpConsumed))` (`LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT = 0.1`, floor `= 1`) — the minimum a single `consumeXpForLastTierTickspeed` call may spend, growing alongside the cumulative XP already consumed this way |
| `setAutoXpTickspeedEnabled` | `enabled → state → state` | Pause/resume `autoXpTickspeedEnabled`; no-op until bought |
| `consumeXpForLastTierTickspeed` | `amount → state → state` | Returns the same state if `isProductionFrozen`, if not currently `isLastTierTickspeedXpUnlocked`, if the last tier's own current `owned` is 0 (nothing left to speed up), if `amount` isn't a positive integer, if it's below `getLastTierXpTickspeedMinConsumption(lastTierXpConsumed)`, or if there isn't enough unspent XP; otherwise spends `amount` from `purge.xp`, adds it to `lastTierXpConsumed`, and resets every tier *except the last one*'s `owned` (and matching `resources`) count to 0 plus the Money balance (`resources[MONEY_ID]`) to 0 — `purchased` and the last tier's own `owned`/`resources` are untouched (see "The last tier's XP-funded tickspeed" in CLAUDE.md). Called manually (the Restage card's "🧬 {XP} XP" button, below Accelerate) and by `tickGame` once the Auto Restage is bought and enabled — both pass the entire current XP balance |
| `getTierProductionProgressPercent` | `(state, tierId, previousAccumulator?, elapsedSeconds = 1) → number` | `state.tierProductionAccumulators[tierId] / getEffectiveTierTickSpeedSeconds(state, tierId) * 100`, rounded and clamped to `[0, 100]` — how far that tier's accumulator has filled toward its next delivery. If the optional `previousAccumulator` crosses the tier's effective tickspeed once `elapsedSeconds` is added (with the same `TICK_ACCUMULATION_EPSILON` tolerance `tickGame` uses), returns 100 instead. `elapsedSeconds` defaults to `1`. Currently unused by `MainPage` |
| `formatAmount` | `value → string` | Locale-formatted integer below `EXPONENTIAL_NOTATION_THRESHOLD` (10,000 — plain digits up to 9,999; the mantissa truncates, never rounds up); scientific notation at/above as a hand-built `${mantissa}e${exponent}` (e.g. `6.5e13`) via `formatScientific`: the mantissa is truncated to 3 decimals (never rounded up) after a `1e-12` relative nudge that absorbs float error, so a computed `10 ** k` reads `1ek`, not `9.999e…` — see `docs/DESIGN_HISTORY.md`) — used for non-money amounts (owned/purchased counts, and per-tier per-tick production amounts, except a tier producing the base currency which uses `formatCurrency` instead so the row stays consistent with every other Money display) |
| `formatCurrency` | `value → string` | Full comma-grouped string below `EXPONENTIAL_NOTATION_THRESHOLD`, suffixed with `RESOURCE_SYMBOL(MONEY_ID)` (`b`), floored (never rounds up); exponential notation at/above the same threshold, same lowercase-`e` exponent marker as `formatAmount` (e.g. `6.5e13 b`) — EXCEPT when the exponential-range mantissa is exactly `BITS_PER_BYTE` (8), an exact whole-Byte figure at a clean power of ten (e.g. `8e6` bits = `1e6` Bytes exactly), which renders converted to Bytes instead (`1e6 B`, `RESOURCE_SYMBOL(BYTES_ID)`) rather than the arbitrary-looking bit count — `PURGE_THRESHOLD` (`8e100`) is a real live example. Used for every Money amount (costs, production rates), except `MainPage`'s own headline balance readout once it grows large enough — see `formatMoneyBalance` below. See `docs/DESIGN_HISTORY.md` |
| `formatMoneyBalance` | `value → string` | `MainPage`'s `MoneyHero` headline balance only: below `MONEY_BYTES_DISPLAY_THRESHOLD` (8000 bits — module-scoped in `engine/format.js`, not exported; exactly 1000 Bytes, the same Byte-scale threshold `formatDiskSize`'s SI scale considers "1 KB") renders identically to `formatCurrency`; at/above it, converts into whole Bytes (`÷ BITS_PER_BYTE`, floored, same never-overstate rounding `formatCurrency` itself uses) and renders with a trailing `B` instead of `b`, exponential notation at/above the same `EXPONENTIAL_NOTATION_THRESHOLD` (applied to the converted Byte count). Below the threshold a Bytes reading would round to 0 or read as an unhelpfully tiny fraction, so Bits stays the more legible unit until there's at least a full Byte's worth of KB to show. Every other Money display in the app keeps using `formatCurrency` unchanged |
| `getOfflineEffectiveSeconds` | `(elapsedRealSeconds, capSeconds = MAX_OFFLINE_SECONDS) → number` | Caps `elapsedRealSeconds` at `min(capSeconds, MAX_OFFLINE_SECONDS)` (callers pass `getMaxOfflineSeconds(state)`), then floors it as-is (100% speed) if at or below `OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS`, otherwise scales the entire capped duration by `OFFLINE_PROGRESS_SPEED_MULTIPLIER` (50%) before flooring — the number of simulated 1-second ticks `applyOfflineProgress` will replay |
| `applyOfflineProgress` | `(elapsedRealSeconds, autobuyerBatchSize = 1) → state → state` | Replays `tickGame(1, autobuyerBatchSize)` once per simulated second from `getOfflineEffectiveSeconds` |
| `formatOfflineDuration` | `totalSeconds → string` | `"1h 2m"` / `"1m 30s"` / `"45s"` (hours+minutes only above an hour, minutes+seconds only above a minute) — used to summarize the offline-progress notice's elapsed/simulated durations |
| `RESOURCE_SYMBOL` (`layers.js`) | `resourceId → string` | Returns the matching tier's `symbol`, `'b'` (lowercase — the base currency's "Bits" symbol) fallback for `MONEY_ID`/unknown ids |
| `getTierBaseTickSpeedSeconds` (`layers.js`) | `tierId → number` | Reads that tier's own independent `baseTickSpeedSeconds` field (1s for tier01, increasing by 1s per tier up to 10s for tier10) — how often (in seconds) `tickGame` batches that tier's production instead of delivering it continuously every tick. An unrecognized tier id falls back to 1s |

### Constants (`src/game/layers.js`)

- `MONEY_ID = 'base'` — naming-agnostic id of the base/root resource, fully decoupled from its display
  name/symbol ("Bits" / `b`), same rationale as each tier's own `id`
- `MONEY_STARTING_AMOUNT = 1` — a fresh save starts with 1 Bit. Also seeds `purge.highestMilestone`
  via `getXpMilestoneExponent(MONEY_STARTING_AMOUNT)` at `0` — the first XP point is earned when
  Bytes first reach 10 (80 Bits; exponent 1 > watermark 0)
- `GOOGOL = 1e100` — kept as a clean exponent for the exponent-based formulas
  (`getPrestigePointsAwarded`/`getMoneyExponent`/`getPurgePercent`) to key off; no longer
  the live prestige/freeze trigger itself (see `PURGE_THRESHOLD` below)
- `BITS_PER_BYTE = 8` — the Byte Foundry intro's own bits-per-Byte conversion rate (see "Byte Foundry"
  below)
- `PURGE_THRESHOLD = GOOGOL * BITS_PER_BYTE` (8e100) — the actual money balance required to
  prestige/freeze — "1 Googol Bytes," expressed in Bits since `resources[MONEY_ID]` is
  Bits-denominated. An 8x constant factor is negligible at `GOOGOL`'s scale, which is why the
  exponent-based formulas above deliberately keep keying off `GOOGOL` itself rather than this
  messier value — see `docs/DESIGN_HISTORY.md`
- `TICK_RATE_MS = 100` — the global tick fires every 100ms (10Hz); `elapsedSeconds` per live tick is
  `TICK_RATE_MS / 1000 = 0.1`. Every real-world-time-based rate (autobuyer/Auto Purge attempt budgets)
  is explicitly scaled by `elapsedSeconds` in `tickGame` so real-world cadence is unaffected by this
  value — changing it only changes update granularity/animation smoothness, not game speed.
  `TICK_ACCUMULATION_EPSILON = 1e-9` (exported from `engine/core.js`, not re-exported by the `engine.js` barrel) is a related tolerance
  constant absorbing floating-point drift from repeatedly summing a fractional `elapsedSeconds`
- `OFFLINE_PROGRESS_SPEED_MULTIPLIER = 0.5` — offline progress past the full-speed threshold below runs at 50% of normal speed, for the entire game (both the main-game tiers and the Byte Foundry — see "Offline progress" above)
- `OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS = 600` (10 minutes) — real elapsed time at or below this runs offline progress at 100% speed with no notice shown; only beyond it does `OFFLINE_PROGRESS_SPEED_MULTIPLIER` apply
- `MAX_OFFLINE_SECONDS = 86400` (24 hours) — cap on real elapsed time counted toward offline progress
- `PRESTIGE_SPEED_BONUS_UNLOCK_COST = 1` — PP cost of the one-time Purge speed bonus (`PRESTIGE_SPEED_BONUS_PER_PURGE = 0.1`, added per completed Purge)
- `TICKSPEED_MULTIPLIER_BASE_EXPONENT = 10` — exponent driving the (Money-funded) tickspeed multiplier's per-tier base cost (see `getTickspeedMultiplierBaseCost`): 10^10 for the first tier, down to 10^1 for the 10th/last tier
- `TICKSPEED_PRODUCTION_STEP = 0.1` — each tickspeed multiplier level speeds up a tier's delivery frequency by another 10%, not the amount delivered (see `getTickspeedProductionMultiplier`/`getEffectiveTierTickSpeedSeconds`)
- `AUTOBUYER_UNLOCK_BASE_COST = 1` — no longer an actual PP cost (see `getAutobuyerUnlockCost`'s doc above) — kept only as the price scale of PP purchases: 1 through 10 across the ten tiers
- `AUTOBUYER_BULK_MAX_EXTRA_LEVELS = 10` (`floor(log2(BUY_MAX_ITERATION_CAP))`, so bulk tops out at exactly 1024) — how many speed-upgrade levels past the 10 ms interval floor each double an autobuyer attempt's bulk limit (see `getAutobuyerBulkLevels`).
- `AUTOBUYER_UNLOCK_MILESTONE_START = 1` / `AUTOBUYER_UNLOCK_MILESTONE_STEP = 1` — how many purges a tier's unit-buying autobuyer requires before it unlocks automatically (see `getAutobuyerUnlockMilestone`): 1 for the first tier, up through 10 for the 10th/last, one tier per prestige across the first 10
- `TIER_TICKSPEED_AUTOBUYER_MILESTONE_START = 11` / `TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP = 1` — how many purges a tier's own tickspeed autobuyer requires before it unlocks automatically (see `getTierTickspeedAutobuyerMilestone`): 11 for the first tier, spacing out by 1 more per tier after that, up through 20 for the 10th/last — later than the unit-buying autobuyer above, since it's a further-out convenience
- `CHALLENGE_UNLOCK_PURGE_MULTIPLIER = 5` — a challenge unlocks at 5× its automation's unlock Purge (`getChallengeUnlockPurges`)
- `GLOBAL_TICKSPEED_PRODUCTION_STEP = 0.01` — the uniform per-level compounding rate for the global tickspeed multiplier; milestone levels use the same rate. The global tickspeed multiplier's *cost* (`getGlobalTickspeedMultiplierCost`, see the engine functions table above) is Money-funded, not PP-funded — it has no dedicated cost constant here, using an inline `10 ** (level + 1)` formula against `resources[MONEY_ID]` instead
- `DEFAULT_PURCHASE_BLOCK_SIZE = 8` — the purchase block size a tier's level 1 (the very start of a run) requires to complete — only the *default/starting* value, not a fixed constant used throughout the game; the effective, current block size is computed at runtime by `getPurchaseBlockSize(state)` and can grow over a run (see the two constants below). Supersedes an old fixed `PURCHASE_BLOCK_SIZE = 8` constant that every level-dependent formula used directly — see `docs/DESIGN_HISTORY.md`
- `PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS = 100` — every this many levels the LAST tier completes, the (global, shared-by-every-tier) purchase block size grows by `PURCHASE_BLOCK_SIZE_GROWTH_STEP` (see `getPurchaseBlockSize`)
- `AUTOBUYER_INTERVAL_UPGRADE_BASE_COST = 100` — first-level PP cost of every tier autobuyer speed chain (doubling ladder on top)
- `BUY_MAX_ITERATION_CAP = 1024` — safety cap on purchases one Buy-max click can chain (see "Buy max mode")
- `PURCHASE_BLOCK_SIZE_GROWTH_STEP = 1` — the amount the block size grows by every `PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS`
- `PURCHASE_MILESTONE_MULTIPLIER_BASE = 1.0` — the starting regular per-completed-level production multiplier, compounding (see `getPurchaseMilestoneMultiplier`/`getLevelMultiplierBase`; Kilo-what? adds `STARTER_LEVEL_MULTIPLIER_BONUS = 0.1` and Level power achievements raise it to `LEVEL_POWER_MAX_MULTIPLIER` = 1.6). `TIER_COST_SPACING_GROWTH_LEVELS = 10`, `LEVEL_POWER_ACHIEVEMENT_BONUS = 0.05`, `LEVEL_POWER_ACHIEVEMENT_MIN_LEVEL = 5` + `getLevelPowerAchievementLevel(tierNumber)` (= max(5, tierNumber)), `LEVEL_POWER_ACHIEVEMENT_TIER_NUMBERS` (1–10) in `layers.js`. Earlier values: `1.1`, then `1.25`, raised to shorten a fresh run's time to first Prestige, then `1.0` with Level power, then briefly a flat `1.1` (2026-12-12)
- `PURCHASE_MILESTONE_MEGA_MULTIPLIER_BASE = 10` — every 10th level uses this larger factor instead of `PURCHASE_MILESTONE_MULTIPLIER_BASE` for that one level, compounding into the rest (see `getPurchaseMilestoneMultiplier`) — this "every 10th level" cadence is independent of the (now variable) purchase block size and stays fixed at 10
- `SCALE_UP_MULTIPLIER_BASE = 2` — per-eligible-tier activation production multiplier base for Scale Up (see `getTierScaleUpMultiplier`/`scaleUpGame`, "Scale Up" above) — no PP unlock needed (the production speed bonus is a separate Purge-count formula, `getPrestigeProductionMultiplier`)
- `OVERCLOCK_MULTIPLIER_STEP = 0.1` — per-level growth factor for Overclock's own reward (see `getOverclockMultiplier`/`getGlobalTickspeedProductionMultiplier`/`overclockGame`, "Overclock" above) — each claimed level multiplies the global tickspeed multiplier's single per-level step by a further ×1.1, folded directly into that existing track's own step rather than a separate multiplier stacked alongside it; unconditional, no PP unlock needed
- `OVERCLOCK_REQUIREMENT_STEP = 4` — the starting completed-level growth required between Overclock uses (Overclock step achievements reduce it to a minimum of 1); the first use has a fixed 5-completed-level floor (`getOverclockRequirement` reads `overclockLastClaimCompletedLevels`, falling back to `overclockCount` for older saves)
- `LAST_TIER_XP_TICKSPEED_STEP = 0.01` — each XP consumed via `consumeXpForLastTierTickspeed` within the current run compounds another 1% into the last tier's own delivery frequency (see `getLastTierXpTickspeedMultiplier`) — the separate Restage upgrade (below Accelerate above the tier list, available once `isLastTierTickspeedXpUnlocked`), which stacks with that tier's own tickspeed level
- `LAST_TIER_LEVEL_CREDIT_BASE_PERIOD_SECONDS = 10`, `LAST_TIER_LEVEL_CREDIT_MIN_PERIOD_SECONDS = 0.01` — once the Quetta broke achievement (`quettaSpent`, tier ladder group) is earned, `tickGame` credits the last tier (QB) exactly 1 unit every `getLastTierLevelCreditIntervalSeconds(purchaseLevels − 1) = 10 / (1 + log10 levels)` s (10 s at 1 level, 5 s at 10, 3.33 s at 100; floor 10 ms, unreachable at any finite level count) into `resources`/`owned`, regardless of its balance; elapsed-seconds timer in `lastTierLevelCreditTimer`
- `LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT = 0.1` — a single `consumeXpForLastTierTickspeed` call must spend at least this fraction of the XP already consumed this way (see `getLastTierXpTickspeedMinConsumption`), so repeat consumptions can't trickle in one XP at a time forever
- `LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR = 1` — the practical minimum consumption before any XP has been consumed this way, since `LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT` alone computes 0 at that point

**Byte Foundry** (see its own section below for the full mechanic):
- `INTRO_STARTING_CAPACITY = 8` — starting Buffer / pool Memory Capacity start bound (1 Byte)
- `FIRST_RUN_PRODUCTION_MULTIPLIER = 10` — Kilobytes output in the first Factory run only (`isFirstFactoryRun`: Factory opened by a built disk, no Scale Up, Overclock, Purge or Reboot, not a Challenge/tournament/daily run; derived, nothing saved — `guides.missionUses` keeps it off after an Overclock or a restarted Purge, `foundryResetCaps` keeps it on through a Reformat; Sandbox and online saves follow their own state like a main save). While it holds, `isCapacityUpgradeHeldForBitrate` keeps Upgrade Capacity disabled until Bitrate catches up (UI gate; the Foundry reset replay is unaffected)
- `INTRO_OPENING_CAPACITY_STEP = 10` — Capacity multiplier below 1 KiB; `getNextIntroCapacity` lands exactly on 1 KiB rather than leave a sliver. `pourStoredBitsIntoUpgrade` (opening only) moves stored bits into a newly started upgrade; `installStarterDisk`/`isStarterDiskAvailable` give the first disk free; `getMoneyPerSecond` is KB income at current multipliers (Buy wait time)
- `INTRO_CAPACITY_DOUBLING_STEP = 2` — Capacity ×2 doubling multiplier per purchase; `upgradePoolCapacity` multiplies `intro.capacity` by this directly, unclamped (no longer capped to a pool's own end bound — see "Pool Memory Capacity" above). Deliberately plain binary doubling, since `intro.capacity` also drives the Data Stream tile's own binary display; each Storage pool derives its OWN decade-power Capacity from this same doubling count separately (`getStoragePoolCapacity`/`getDecadePowerEquivalentBits`, see `POOL_CAPACITY_SI_STEP` below and `docs/DESIGN_HISTORY.md` for the two earlier, reverted attempts at sharing one raw value between both displays)
- `getNextSiDoubledValue(bits)` — the next term in the SI-clean switchover sequence 1, 2, 4, 8, …, 64, 125, 250, 500, 1000, … Bytes (doubles normally except once per decade of ten doublings, where a value's mantissa — after stripping factors of 1000 — lands on exactly 64, and it goes to 125 instead of 128). Exported and directly tested as the reference definition of the sequence, but NOT what `getStoragePoolBandwidth` actually calls at runtime — iterating it N times drifts at very large N (its own mantissa-stripping check loses reliability well past `Number.MAX_SAFE_INTEGER`, reachable within a single Era at pool 8+), so it instead uses a private closed-form helper (`getSiCleanEquivalentBits`: `SI_CLEAN_LOCAL_SEQUENCE[N % 10] * 1000 ** floor(N / 10)`) that's exact for any reachable N; `getStoragePoolCapacity` doesn't use this sequence at all any more — see its own `getDecadePowerEquivalentBits` in "Pool Memory Capacity" above and `docs/DESIGN_HISTORY.md`
- `POOL_CAPACITY_SI_STEP = 1000` — the base each pool's own Capacity end bound is a power of (`(BITS_PER_BYTE * POOL_CAPACITY_SI_STEP ** (poolIndex + 1)) / DISK_BUILD_COST_MULTIPLIER`), so pool boundaries land on clean SI values (pool 1 → 100 KB, pool 2 → 100 MB, pool 3 → 100 GB, …) rather than the binary powers a raw doubling ladder would naturally produce — see `docs/DESIGN_HISTORY.md` for the derivation. Divided by `DISK_BUILD_COST_MULTIPLIER` (10x smaller than a plain power of `POOL_CAPACITY_SI_STEP` would give) since a pool's buffer only ever needs to hold one Provision Disk funding pass (the disk's own face value), not the disk's whole build cost — see "Disks" below
- `INTRO_CAPACITY_CAP_BITS = 800,000` (exactly 100 KB SI) — documented pool-1 Capacity ceiling alias ONLY, not the live cap on Capacity growth itself; `getStoragePoolMemoryBounds` is authoritative for any pool's own bound, and the actual growth ceiling (`isMemoryCapacityAtCap`) is unconditionally the FINAL pool's own end bound, not pool 1's or any other single pool's
- `MEMORY_BINARY_UNIT_STEP = 1024` — Data Stream CARD's own balance/Buffer binary display-unit ladder step (`getMemoryUnit`) — `1 KiB = 1024 Bytes`; Disks/Data Lake/caches (and, since `POOL_CAPACITY_SI_STEP`, each pool's own Capacity end bound VALUE) stay on the SI (1000-based) scale — this step now governs display rounding on the Data Stream card only, not where a pool's Capacity ceiling itself lands
- `INTRO_BYTE_COMBINE_COST = INTRO_STARTING_CAPACITY` (8) — one-time cost, in bits, to combine the first 8 tapped bits into the Byte generator
- `INTRO_BITS_PER_KILOBYTE_CONVERSION = 8000` — `BITS_PER_BYTE` times Kilobytes' own real `baseCost` (1E3 Bits) in `TIER_DEFINITIONS`; the actual live conversion cost is `getIntroKilobyteConversionCost(state)` (`BITS_PER_BYTE` times tier01's CURRENT per-unit level cost, which equals this constant only at a fresh cycle's level 1 and grows from there) — this constant itself is now only used as the (fixed) `INTRO_CONVERSION_UNLOCK_CAPACITY` threshold below and as a test fixture
- `INTRO_CONVERSION_UNLOCK_CAPACITY = INTRO_BITS_PER_KILOBYTE_CONVERSION` (8000) — capacity threshold at which the manual convert action becomes available
- `FILL_MULTIPLIER_TAP_BONUS_PERCENT = 5` — how much a manual tap on the Data Stream (post-reveal) or a pool's own Memory buffer adds to that one Data Stream/pool's own decaying bonus (`tapIntroBit`/`tapPoolBuffer`)
- `FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND = 1` — how fast that bonus decays back toward the fill-based value alone (`tickFillMultiplierDecay`)
- `INTRO_DISK_UNLOCK_CAPACITY = BITS_PER_BYTE * MEMORY_BINARY_UNIT_STEP` (8192) — capacity threshold ("1 KiB" in Memory's own binary display scale — `getMemoryUnit`, distinct from a Disk's own SI-scaled size, `getDiskSize`) at which `ByteFoundryPage`'s whole Storage section becomes visible (`isStorageUnlocked`) — a later reveal than `INTRO_CONVERSION_UNLOCK_CAPACITY`'s own 8000-bit gate, deliberately equal to pool 1's own `getPoolCapacityUnlockThresholdBits(1)` so Storage and pool 1's card reveal simultaneously, and exactly the threshold `tapIntroBit`'s reveal-mode switch checks via `isStorageUnlocked(state)` directly — NOT `getVisibleStoragePoolCount(state) >= 1`, which pool 1's own always-live special case would satisfy well before this threshold (see "Pool liveness is Capacity-only" in CLAUDE.md) — so Storage's reveal and the fill-based-multiplier tap mode (point 4a above) still switch on at the same moment, just via the correct predicate
- `DISK_BUILD_COST_MULTIPLIER = 10` — Byte Foundry Disks: a defensive CAP on how many `size`-bit funding passes a single disk can ever require (`getDiskProvisionPassesRequired`) — the array's Nth disk needs N passes, but `DISK_ARRAY_LADDER_CAP` (9) means the ordinal itself never actually reaches this cap any more (the array's last, 9th disk needs only 9 passes); an earlier version paid every disk this many passes flat, regardless of ordinal (see `docs/DESIGN_HISTORY.md`)
- `DISK_ARRAY_LADDER_CAP = 9` — Byte Foundry Disks: how many disks can ever be built at the buildable ladder's current size before it advances to the next size (see `getDiskSize`) — tracked via the cumulative, never-decremented `intro.disksBuiltTotal`; the array's own always-full cache substitutes for what would have been a 10th disk
- `DISK_CACHE_BLOCK_COUNT = 8` — Byte Foundry Disks: a disk array's own cache (`intro.diskCache`, see `tickDiskAutoFill`) is split into this many equal blocks, each holding `size / DISK_CACHE_BLOCK_COUNT` bits, purely for display (`formatCacheSize`) — the pool's smallest size's cache also funds its own tier's level 1 automatically in bulk units, not by these display blocks (see `tickDiskLevelOneCachePull`)
- `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER = 2` — Byte Foundry Disks: every DISK filling FROM a cache runs at this multiple of the owning pool's own Bandwidth (`getStoragePoolBandwidth` — the Byte Foundry production rate, hard-capped per pool at `(getStoragePoolCapacity(state, poolIndex) / BITS_PER_BYTE) ** getDataStreamSpeedExponent(state.intro) * BITS_PER_BYTE` — the current exponent operates on Capacity converted to Bytes, with the result converted back to bits/sec, so a pool with a small Capacity window can lag behind the raw rate once production outgrows it; Storage pools display this figure in SI units). A fresh disk's own funding passes (`provisionDisk`) bank at 1x that same capped rate — no separate multiplier of its own, since 1x is the rate itself
- `CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER = 5` — a read cache (an array's disk buffer) filling FROM its pool buffer (`tickDiskAutoFill` Pass 1) runs at this multiple of the pool's Bandwidth (was an unused 10; refills used to be instant, PR #879).
- `CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER = 5` — Byte Foundry Disks: an expedited write cache's transfer of each smaller full disk (`getDiskWriteCacheSegmentSeconds`) and its flush run at this multiple of the pool's Bandwidth — faster than `DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER` (2), the default flush rate (see `tickDiskWriteCache`)
- `INTRO_COMPUTE_CORE_UNLOCK_CAPACITY = INTRO_CAPACITY_CAP_BITS / INTRO_CAPACITY_DOUBLING_STEP = 400_000` — Byte Foundry Compute Cores: Buffer / pool Memory Capacity threshold (50 KB SI, half of pool 1's end bound — historically one Capacity doubling short of the cap) at which Boosters/`ComputePage` becomes visible — scales automatically with `INTRO_CAPACITY_CAP_BITS` (10x smaller since the pool-Capacity-ceiling shrink); unrelated to Disks (see `isComputeCoreConversionUnlocked`). Capacity reaches this threshold through the full-Buffer doubling ladder rather than a Combine snap (subject to other gates)
- `COMPUTE_CORES_PER_NODE = 8` — Byte Foundry Compute Cores: how many Compute Cores 1 Compute Node costs via the separate, unrelated `latchComputeMergePageIfNeeded`/`computeCoresEverEarned` lifetime-counter bookkeeping (NOT the Core → Node merge boundary below, which reuses the same ratio via `COMPUTE_MERGE_RATIO` instead)
- `COMPUTE_ENTITY_CAP = 10` — Byte Foundry Compute Cores: maximum permanent balance of any compute-ladder entity (`computeCores`/`computeNodes`/`computeClusters`/`computeNetworks`/`computeGrids`/`computeFabrics`/`computeClouds`/`computeDatacenters`/`computeSupercomputers`/`computeMegacomputers`) whose own outbound merge boundary doesn't yet have auto-merge unlocked (or, for `computeMegacomputers`, always — no outbound boundary of its own) — see every `mergeCompute*Into*` function/the reserve-timer system below. Merges INTO an entity respect that entity's own effective cap (`getComputeFieldEffectiveCap`), so a lower-tier merge can fill its reserve
- `COMPUTE_ENTITY_AUTO_MERGE_CAP = COMPUTE_ENTITY_CAP + COMPUTE_MERGE_RESERVE_CAP` (18) — the effective per-entity cap for tiers 1-9 once THEIR OWN outbound merge boundary has auto-merge unlocked (`isComputeEntityAutoMergeUnlocked`/`getComputeEntityEffectiveCap`) — the primary 10 slots plus the boundary's own gradually-filling 8-slot reserve. Also the auto-trigger threshold for starting a reserve merge (`tickAutoMerge*`, via `tickComputeMergeBoundary`), stricter than the manual `COMPUTE_MERGE_RATIO` (8) a player's instant manual merge uses (`startCompute*Merge`)
- `COMPUTE_MERGE_RATIO = 8` — ComputePage merge chain (issues #280/#321): how many of one compute-ladder entity merge into 1 of the next tier up (Cell → Battery → Pack → Bank → Generator → Turbine → Plant → Grid → Reactor → Fusion) — the manual-trigger threshold either for the old instant merge (pre-unlock) or for the instant manual merge on the auto-merge slots (post-unlock, via `startCompute*Merge`) — see every `mergeCompute*Into*` function and `startComputeMergeReserve`
- `COMPUTE_MERGE_RESERVE_CAP = 8` — issue #321: size of the 8-slot reserve pool a boundary gains once its auto-merge is unlocked, alongside the entity's own `COMPUTE_ENTITY_CAP` (10) normal slots — "18 slots" total per boundary (`COMPUTE_ENTITY_AUTO_MERGE_CAP`). Same value as `COMPUTE_MERGE_RATIO` (a merge always consumes exactly one full group) but a separate constant since it denotes the reserve pool's own capacity, not a conversion ratio. Modeled with no persisted count field of its own — `getComputeReserveHeld` derives how much is filled straight from the live entity count instead (see "Once a boundary's auto-merge is unlocked..." above)
- `COMPUTE_MERGE_BOUNDARIES` — per-boundary metadata (`inputField` / `outputField` / `autoFlagField` / `timerField` / `label`); boundary `i`'s merge duration is keyed off Storage pool `i + 1` (see `getComputeMergeDurationSeconds`)
- `COMPUTE_BOOST_PRESETS = { burst: { multiplier: 32, durationSeconds: 60 }, standard: { multiplier: 8, durationSeconds: 600 }, sustain: { multiplier: 2, durationSeconds: 3600 } }` — Byte Foundry Compute Boost: base (tier 1 / Core) strength/duration tradeoffs; activating spends 1 token of whichever compute-ladder tier the player arms (Cell through Fusion — see `COMPUTE_BOOST_TIER_FIELDS` / issue #326), not always a Core — higher tiers scale multiplier by `COMPUTE_BOOST_TIER_POWER_STEP` (4) per step; duration stays at the base preset (issue #363) — see `activateComputeBoost`/`getComputeBoostTierMultiplier`/`getComputeBoostMultiplier`
- `COMPUTE_BOOST_MAX_STACKS = 10` — Compute Boost: max boosts per multiplier lane (the running one plus those queued behind it).
- `FILL_MULTIPLIER_TAP_BONUS_PERCENT` and `FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND` govern the separate ping bonus.
- `canDiskSizeFeedWriteCache(size)` (`engine.js`) — false for each pool's largest disk size (no larger size in its pool can consume it when expedited); gates `DiskArrayRow`'s stranded-disk tooltip

### Upgrade Capacity / Upgrade Speed

Two Byte Foundry upgrades replace the single "Upgrade Data Stream"; only one runs at a time (both buttons give way to one status bar). `intro.speedCapacity` is the Speed basis (absent = follows Capacity, which is how pre-split saves load; the first Capacity upgrade materializes it). Capacity upgrades raise `intro.capacity` (`getNextIntroCapacity`) and leave Speed alone (unless Reclamation V syncs Bitrate to Capacity: `getSpeedBasisBits` = Capacity, `isSpeedUpgradeArmable` false, and Speed replay is skipped). Speed derives from `speedCapacity` via `getDataStreamSpeedBytesPerSecond`; an Upgrade Speed doubles that basis and costs `getSpeedUpgradeCostBits` (the current basis). Base Speed is capped at Capacity^0.75: an upgrade is armable only while the doubled basis still fits within Capacity, so Speed trails Capacity by at most one doubling. With both upgrades alternated, each upgrade at Capacity C takes about C^0.25 s (cost ÷ Speed), so reaching the 128 QiB cap takes on the order of 38 years of uninterrupted play at 0.75 (hand model; boosts shorten it). 0.8 would take about a year; the plan is to start at 0.75 and let later upgrades raise the exponent. `speedUpgradeQueued`/`speedUpgradeProgress` mirror the Capacity pair. Speed survives Prestige and Foundry-reset replay (`captureFoundryUpgradeCaps.speedCapacity`), and resets with Capacity on Reboot.

**Smaller sizes after a Reformat (auto-provisioning, one fill per disk).** `getPresentedDiskSize` is the newest unlocked size (`getDiskLadderSizeBits(intro.unlockedDiskSteps)`, shown immediately even before its pool is reachable); `isLowerDiskSizePending` is true while `getDiskSize` (the smallest incomplete array) is smaller than it. In that state `tickAutoProvisionLowerDiskSizes` (in `tickStorage`, before `tickQueuedDiskBuild`) rebuilds the smallest incomplete array with no provisioning cost, one disk at a time: each disk costs exactly ONE fill — `size` bits drawn from the pool buffer (minus `getPoolCacheReservationBits`) at `getStoragePoolBandwidth × getPoolTapMultiplier` (BASE Bandwidth × pool tap bonus, never the fill multiplier), so it takes `size / (Bandwidth × tap)` while the buffer keeps up and stalls (progress kept) when it is empty; progress in `intro.lowerRebuild = { size, progress }` and landing FULL (a drained built disk is refilled before a new one is built; a long/offline `elapsedSeconds` completes several disks in one call). The older `getLowerRebuildSummary` helper estimates aggregate recovery with projected future bandwidth and no staging stalls, but the Foundry tile now shows only this disk’s live refill and whole completed disks at the current size. It shows no live timer while the current disk is blocked. It skips while that pool (or an earlier one) is rebuilding, during a legacy `diskBuild`, or before the Byte exists. While pending, `isProvisionDiskAvailable`/`queueDiskBuild` (hence `provisionDisk`, `tickQueuedDiskBuild`) are no-ops and `tickFoundryResetConvenience` skips its paid Provision Disk branch, so nothing is ever paid twice. `ByteFoundryPage` keeps manual provisioning disabled until the lower sizes recover; its lower count uses disks already restored, never a count of disks still full.

**Replay order.** After a Reformat `tickFoundryResetConvenience` replays Capacity and Speed upgrades up to their prior highs in order of increasing cost (Capacity costs the current Capacity, Speed its current basis; Speed is prioritised while armable, so it reaches the "needs Capacity" state before a Capacity upgrade is chosen): when no upgrade is running, the next pending, armable one is started through the ordinary progress-bar queue (`queueIntroCapacityUpgrade`/`queueIntroSpeedUpgrade`), so it is paid from the Data Stream by the usual drain; one at a time.


### Bitrate gain and credit units

`intro.bitrateGainLevel` (0–3, created at 0 only by `createInitialGameState`; a save lacking it loads at 3 in `storage.js` `mergeState`, so only brand-new saves start slow) sets the Bitrate scale `2^level` bits per root-Byte. Three `firstSession` achievements (`bitrateGain1`–`3`, condition `introCapacity`, `BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS` = 10/100/1000 B) each add one level; `detectAchievements` syncs the level monotonically, and `getBitrateGainBits` also counts thresholds the current Capacity already meets (covers the tick before the sync). The level is kept through Reformat, Purge and Reboot like `poolExponentBonuses`; only a full Reset clears it. Timed Capacity/Bitrate upgrade costs use the same gain, so upgrade durations don't change. Uncredited bit and Byte production are stored separately (see `tickIntroProduction`). A legacy save already at 1 KiB Capacity or above cannot spend an old bit remainder. Full pace (8 bits per root-Byte) is reached at the 1 KiB doubling, which is exactly the pre-change sqrt(Bytes) B/s pace.


### Scale Up Head Start

Firmware → Prestige. Each of the ten levels costs `30 × 10^n` PP, where `n` is the level already bought (30, 300, 3,000 … 30,000,000,000 PP; 33,333,333,330 PP total). A purchase does not change the current run. A normal fresh Factory ladder after Purge, Overclock, Restart, Reboot, or returning from a Factory challenge applies the first `n` Scale Up claims' tier records, production multipliers and next requirement. Resources and purchases follow the normal reset rules; the head start does not award PP, XP or completed purchase levels. Tiers still reappear as their predecessors reach two completed levels, as after ordinary Scale Ups. It does not reapply on Scale Up or affect Factory challenges, Sprints or events. Ownership survives gameplay resets and defaults to zero on old saves.

### Purge Dividend

Ten Prestige Firmware levels. The 0x10 milestone grants **level 1 (10%) free at 16 lifetime Purges**.
Level 2 costs 100 PP, level 3 costs 10,000 PP, and the remaining upgrades multiply the cost by 100 each, up to
**level 10 (100%) for 1e18 PP**. New players first gain access at the milestone. Existing paid levels are kept
without a refund and can still upgrade at the new prices. Reaching the milestone or loading an eligible legacy
save starts the Dividend without retroactive PP. Track the shortest timed normal
Factory Purge and the best PP-per-second rate independently, including manual, automatic, and offline-assisted
finishes. Each shortest-Purge interval pays that rate × the interval in seconds × the purchased percentage,
rounded down to whole PP. A sub-1 PP payout credits nothing; no discarded fraction carries into later intervals.
Offline batches round each interval separately. Legacy fractional PP balances are rounded down on load (and on each payout); float noise just below a whole number snaps up instead (`floorPurgeDividendPayout`).
For example, 2 PP/s and a 20s record gives 4 PP every 20s at level 1; a 10s record with the same rate gives 2 PP
every 10s. This uses the simulated game clock; no new Purge, record or achievement is credited. Challenge and
timed-event runs do not pay or set records.

Normal resets and reloads retain accrual within the unfinished payout interval and its elapsed fraction. Reboot keeps the upgrade
level and clears the records and timer. Existing saves start measuring at their next normal Purge, so a partly measured cycle does not create a record.
This upgrade does not change Compression or the Reboot threshold.


### Min It (Minute to Win It)

The person who creates a room code referees the Game Center peer match. A random shared seed chooses
a mid-Purge Factory position (funded units, completed levels, partial purchases and earlier resets), high
production multipliers, and one target: peak held balance, owned generators in a selected tier, levels
completed during the round, highest Accelerate level, or total Bytes produced.
The Factory is isolated from campaign saves and has no autobuyers. Ten visible action buttons share a
budget of ten successful moves. Unaffordable buttons are disabled. An invalid, unaffordable or no-op
command does not spend a tap, even if it reaches the referee after the displayed balance changes. Buy
actions select from full levels, single generators, global Accelerate and tier-specific speed according to the seed.
The 250 ms simulation advances to the common 60-second cutoff, including once taps run out. Peak balance
includes the amount held before spending. The referee compares the target's full engine number, not UI
rounding. Peers replay the final trace of accepted moves and show the same result. Equal peaks tie; an all-forfeit room
with fewer than two finishers has no winner, and host loss voids the round.

Each installation starts with one attempt, then refills one per elapsed hour to a maximum of ten. The
balance is anchored to TENS host time and lives outside numbered saves. A match spends one attempt when
its shared clock really starts, no matter the result; lobby waiting/canceling and developer practice do not.
The balance is not synchronized between installations. No victory boost, streak reward or automatic rematch.

A labelled bot can be played in a solo duel, or the creator can fill available seats in a friends group with
labelled bots. Their deterministic decisions follow the same ten taps and deadline. Bot matches spend the
same attempt. The solo bot engine does not require Game Center; the attempt bank still needs host time.
