# Foundry Mechanics Reference

The first Ping opens the Byte Generator and awards Hello, World. Its toast announces the unlock; the short story beat asks the player to fill it. Ping supplies the first eight bits; Compile starts automatic production.

After the Compile guide, the current mission shows the next Data Stream Capacity step (×10, `getNextIntroCapacity`) on the path to 1 KiB. The mission meter counts finished Capacity upgrades toward 1 KiB; partial upgrade funding remains on the upgrade control, and Bitrate upgrades do not advance the count. At 1 KiB the game awards **Kibi, not Kilo** and unlocks Storage Pools. The mission then asks the player to provision their first disk; completing that disk unlocks the Factory and shows how Storage funds it. A Reformat keeps the badge but the pools resume operating only when their Capacity is restored. When Upgrade Bitrate is available, the mission points out that it speeds up Capacity upgrades. No reward is introduced. Each mission is shown once while it is new: it is recorded as done after another mission replaces it, and a done mission is not shown again.

Full prose reference for the Byte Foundry / Storage / Data Lake / Boosters mechanics and the
`ByteFoundryPage` / `ComputePage` architecture entries. **Moved verbatim out of `CLAUDE.md`** (which
keeps a terse summary plus the hard rules) to cut per-session context cost; this file is the detailed
current-behavior source for those areas. Formula/field detail also lives in `ECONOMY_REFERENCE.md`;
UI layout in `MAINPAGE_REFERENCE.md`; rationale in `DESIGN_HISTORY.md`. Update this file in the same
commit as any change to the mechanics it describes.

At the first Storage reveal the first disk installs free on one tap (`installStarterDisk`, only before the Factory and before any disk was ever built), which latches the Factory open. Starting an upgrade in this opening pours the stored bits in at once; later, a player-armed disk build in the KB-pool phase takes up to half the stream from an upgrade bar. The Build Disk card explains that the pool funds the build and a
built disk fills from Foundry data. The Factory reveal and Manual then show how a full disk funds a
matching, untouched Factory level and refills.

## Architecture 4 — `ByteFoundryPage/index.jsx`

4. **`ByteFoundryPage/index.jsx`** — the tap screen (see "Economy model"), a pure renderer taking
   `{ game, focusNonce }`; how a save's first Prestige cycle earns its first Kilobytes (rationale:
   `docs/DESIGN_HISTORY.md`'s "Why Bytes was pulled out of the tier ladder in favor of the Byte Foundry
   intro"). A mandatory gate whenever `intro.mainGameUnlocked` is false (AppNav omits Factory during it;
   utilities stay). At 1 KiB, pool 1 and its Provision Disk control appear. Finishing the first disk
   permanently latches `mainGameUnlocked` (see `latchMainGameUnlocked` in `engine.js`). Existing
   unlocks carry forward; the gate never repeats. The
   standalone Data Stream Ping ends at Compile, not at Factory unlock. Pool Ping remains available.
   Compute lives on its own screen
   (4b); Storage's every-size detail (4a) is continuous sections on this Foundry screen (and the reusable
   `StoragePage` wrapper), not a separate AppNav item or tab. Data Stream owns the shared
   Compile/Bitrate/Capacity actions and the common Provision Disk control; Storage pools 1–10 are derived
   views over the one Data Stream, each with its own Bandwidth (`getStoragePoolBandwidth`, hard-capped at
   that pool's Capacity in Bytes ^ `getDataStreamSpeedExponent(intro)` — the same rising exponent as the Data Stream's own cap) and local buffer
   (`intro.poolBuffers[poolIndex]`, `getPoolBufferBits`/`getPoolBufferCapacity`) that every bit-costing
   Storage action for that pool — Provision Disk's build cost, the read-cache fill — spends from
   exclusively (`tickPoolBufferFill` tops it up from `intro.bits`, pool 1 first, after tier01's
   bootstrap conversion and Queued Capacity each tick; `getPoolBufferCapacity` equals the pool's
   Capacity, so a full buffer can always fund one `provisionDisk` pass of even its largest disk). One
   `PoolCard` renders per VISIBLE pool (`getVisibleStoragePoolCount` — PURE Capacity-based:
   `intro.capacity` reaching a pool's `getPoolCapacityUnlockThresholdBits`, pool 1 always counted, NO
   disk-build dependency — deliberately independent of `isStoragePoolUnlocked`/
   `getUnlockedStoragePoolCount`, which stay disk-build-only and drive the disk ladder's progression);
   see "Pool liveness is Capacity-only" and `docs/DESIGN_HISTORY.md`'s "Pool cards gated on a capacity
   threshold too" for why folding the two into one primitive was tried and reverted. Only the largest
   card is expanded by default. `components/DataLakePanel` (`bare`, `tierIndex={poolIndex}`) is embedded
   per pool below that pool's `components/DiskArrayRow`s (cache above disks) in the same disclosure
   (`docs/DESIGN_HISTORY.md`: "Pool titles simplified to `<symbol>` Pool; each pool's Data Lake moved
   inside its own card"). Disk Fill is fully automatic every tick (`DiskArrayRow` is a pure status
   display). Provision Disk is a single shared control (one disk ladder spans every pool) rendered in
   its own standalone "Provision Disk" card directly below the Data Stream card (hidden while the offer's pool is
   rebuilding); Upgrade Capacity / Speed preview their post-upgrade value
   (`docs/DESIGN_HISTORY.md`: "Provision Disk moved into the Data Stream card"). Each disk
   array shows every size from `getDiskSizesToShow`, all `DISK_ARRAY_LADDER_CAP` (9) slots in one row.
   The "queue next build" pin-icon toggle was removed from the UI, but the arm-on-click build queue stays wired
   and live (see "Disks"; `docs/MAINPAGE_REFERENCE.md`'s Provision Disk button section);
   `queueDiskBuild` arms a build directly when `provisionDisk` can't start it (called by ByteFoundryPage). Every action here or on
   either dedicated screen is gated by the forced priority order (see "Economy model") — Data Lake
   Booster purchases, its capacity Upgrade, and Upgrade Capacity / Speed are the three exceptions, each
   arbitrated on its own eligibility. Full UI layout: `docs/MAINPAGE_REFERENCE.md`; mechanic/formula
   detail (Bandwidth cap, buffer capacity, fill multiplier, disk ladder/build-pass):
   `docs/ECONOMY_REFERENCE.md`; component contracts (`DiskArrayRow`, `DataLakePanel`):
   `docs/COMPONENTS_REFERENCE.md`.

## Architecture 4b — `ComputePage/index.jsx`

4b. **`ComputePage/index.jsx`** — Foundry **Power** screen (label only) (page id `'boosters'`), taking `{ game }`.
   On iPhone and iPad, the same boost and Charger controls live inline as the Cells/Batteries/etc. section
   of each joined Pool/Lake/Power tier. The Lake retains its own identity and actions. On iPhone, opening
   a different tier closes the previous tier; sections within one tier can stay open independently.
   Landscape iPad lists compact tiers on the left, and shows all three sections plus disk work on the right.
   The standalone Power screen on other layouts is reached via AppNav once `isComputeCoreConversionUnlocked`. Also hosts the nine-boundary merge chain
   (Cell → Battery → Pack → Bank → Generator → Turbine → Plant → Grid → Reactor → Fusion —
   see "Economy model", issues #280/#316/#321), behind its own later, one-time
   `intro.computeMergePageUnlocked` reveal. "Compute" names the page/feature only — entities drop the word
   (`Cell`/`Battery`/…) in every player-visible label. Deliberately terse — icon-only controls, full sentence
   in `title`/`aria-label`; mechanic prose lives in the Manual (`InfoPage`). Render order: a top card with the
   Boost timer bars per running multiplier lane (Turbo ×20 / Balanced ×5 / Eco ×2), one row per group of
   same-funding-tier boosts (the running group first, waiting groups dimmed below): Pop (refund the last queued
   boost, no confirm) or, once nothing is queued, Forfeit (confirmed) on the lane's LAST row, Stack (queue another
   of the head's tier) on its FIRST row (`canReclaimComputeBoost`/`canForfeitComputeBoost`, per `boostType`) — or
   "No boost running".
   **Lanes** (`intro.computeBoosts = { [boostType]: { queue: [tierIndex…], remainingSeconds } }`): different
   multipliers run in parallel and their multipliers add up (`getComputeBoostMultiplier`,
   `getFactoryTierBoostMultiplier`, `getComputeBoostPoolMultiplier`); the same multiplier queues behind the running
   head (never preempted), the rest in descending funding-tier strength, max `COMPUTE_BOOST_MAX_STACKS` per lane
   (`activateComputeBoost(type, tier)` starts or queues; a finished head hands over, carrying overshoot). Pre-lane
   saves (`computeBoostType`/…) are read as one lane by `getComputeBoostLanes`), THEN the merge chain (#1141): one node per tier — `COMPUTE_ENTITY_CAP` (10) held-count dots (never above
   10/10, even once the entity has grown into its reserve), a `TierSelectButton` arming that tier (only the ONE armed
   node shows the 3 Turbo/Balanced/Eco presets, at that tier's own boost; a tier-N boost covers the first N Factory tiers,
   `getComputeBoostCoveredTierCount`), and the node's Charger status on the same line. **Charger unlock:** a boundary's
   first `COMPUTE_ENTITY_CAP` (10) manual charges (8→1, `mergeCompute*Into*`) build its Charger instead of the next
   tier (`intro.chargerUnlockProgress`, `getChargerUnlockProgress`, shown `🔓 n/10`; no output room needed) and the
   10th sets the auto flag with no sacrifice; saves already holding 10 of the output may still use the legacy
   sacrifice (`enableAutoMerge*`). Once unlocked the Charger shows its `COMPUTE_MERGE_RESERVE_CAP` (8) reserve
   (`getComputeReserveHeld`) as `🔌 n/8`, gold `⏳` while a timed auto-charge runs, and does not offer a manual action, even if Auto-charge is paused. Previously running
   charges from older saves can still finish. In the collapsed Foundry Power card, a Charge up shortcut sits
   below the held-unit meter only when that tier can charge manually. Fusion has no link below it. Cells (`computeCores`) come from buying them from the matching Data Lake on Foundry's `DataLakePanel`, not
   minted from Data Stream Capacity. Full button/gate/aria-label detail: `docs/MAINPAGE_REFERENCE.md`; render-order and
   Stack/Pop/Forfeit rationale: `docs/DESIGN_HISTORY.md`.

## Economy model — Byte Foundry (full text)

Bytes are no longer a purchasable tier — they're produced entirely by the **Byte Foundry**
(`ByteFoundryPage`, see "Architecture"), a tap-to-earn screen every fresh save must pass through once
before the main game (`tier01`/Kilobytes onward) is reachable — a ONE-TIME-EVER gate (see
`latchMainGameUnlocked`/`intro.mainGameUnlocked`): once the first disk is built, the gate
is permanently gone, across every future real Prestige and Reboot. Tapping accumulates bits into
the **Data Stream** (a Buffer-capped balance) that combines into a permanent, passively producing Byte
generator. Compile creates the generator without snapping Capacity; save load via
`normalizePoolMemoryCapacity` preserves current Capacity and only clamps when necessary. Reboot
keeps the generator (`byteCreated`) and the `mainGameUnlocked` latch but resets Capacity to
`INTRO_STARTING_CAPACITY` with the rest of the Foundry (`buildEraIntroReset`) — Capacity is rebuilt each
Era, Factory access never goes away again once earned. Production and storage grow via two **Upgrade Capacity** / **Upgrade Bitrate** actions, one at a time (`queueIntroSpeedUpgrade`; detail: `docs/ECONOMY_REFERENCE.md`'s "Upgrade Speed"): a click starts it (`isMemoryCapacityUpgradeArmable`, `intro.capacityUpgradeQueued`),
and from then on `tickCapacityUpgradeDrain` pulls from the Buffer at base Speed × the
Data Stream tap bonus (`getDataStreamTapMultiplier` — no fill multiplier) into `intro.capacityUpgradeProgress`, ahead of
every other consumer — nothing is paused or raced; when the bar
reaches its cost, `intro.capacity` doubles. After the first unlock the cost is current Capacity.
During the first trip to 1 KiB the costs follow the onboarding curve documented below. The run survives load and Prestige. While
running, the same button becomes an inert progress bar (no cancel; the tile is unchanged). Displayed Speed is *derived* from the Speed basis
(`getDataStreamSpeedBytesPerSecond`): it's `basisBytes ** e` B/s, capped at `Capacity^e`, where `e = getDataStreamSpeedExponent(intro)` = a sequence starting at 0.5: each new pool retains 90% of the remaining gap to 1.0; two within-pool disk-size unlocks each initially retain 99% of that gap (moving 10% toward the next pool exponent). That pool's first two successful Compact Pool resets each directly upgrade one of those within-pool steps to 90% gap retention (no achievement involved; 5 separate Reclamation achievements count pools compacted (1/3/6/8/all): I/II raise the plain within-pool step to 2%/3%, III/IV add +5% lake speed each, V (every pool, the grand reward) syncs Bitrate to Capacity: the Upgrade Bitrate button disappears and one Upgrade does both). The 20 upgrades are stored in `intro.poolExponentBonuses` and survive Reformat, Prestige, and Reboot; see `docs/ECONOMY_REFERENCE.md`. Provisioning a size beyond the unlocked ones needs a **Reformat** (`unlockNextDiskSizeByFoundryReset`/`isDiskSizeUnlockAvailable`; `resetByteFoundry` + one more step, convenience replay rebuilds prior highs); steps survive Prestige/Reformat Byte Foundry, reset on Reboot, and old saves are grandfathered in `normalizePoolMemoryCapacity`. Detail: `docs/ECONOMY_REFERENCE.md`. Later, Disks (`StoragePage`) and Compute Cells/Batteries/Compute Boost (`ComputePage`,
nav **Power**) unlock; a separate **PP Compute (Flops)** screen (`ComputeFlopsPage`, nav **Compute**)
unlocks at 100 PP — see Architecture 4c. Recurring "upgrade" actions are ranked in a fixed **forced
priority order** — Disk Fill > Provision Disk > Compute Boost — so a lower-ranked action is disabled (in **Boost pool bonus:** a boost also scales the buffer-fill speed of the Storage pools matching the Factory tiers it covers (pool N ↔ tier N) by `1 + poolBonusPercent/100` (`COMPUTE_BOOST_PRESETS`: +200% / +50% / +10%; `getComputeBoostPoolMultiplier`, applied in `getPoolEffectMultiplier` on top of the capped fill percent); covered pool cards glow.
the UI and in the engine reducer) whenever a higher one is available. **Upgrade Capacity / Speed themselves sit
OUTSIDE this order** (`isMemoryCapacityUpgradeAvailable`) — its growth never waits on Storage or Compute;
a deliberate reversal of an earlier version that ranked it lowest — see `docs/DESIGN_HISTORY.md`. An
always-on auto-convert (`convertIntroBitsToKilobytes`/`tickIntroAutoInvest`) turns Data Stream bits into
free `tier01` units at tier01's current per-unit cost every tick, with no manual trigger and no per-cycle
cap; neither function touches `mainGameUnlocked`. `ByteFoundryPage` no longer renders a manual
transfer-block row (removed — see `docs/DESIGN_HISTORY.md`): once Storage Pool cards appear, Disk pulls
(below) are the automatic path to tier units; before that (a save's first, still-gated cycle),
auto-convert alone carries the player through the gate. `convertIntroBitsToKilobytes` is still
exported/tested — only its one UI caller was removed. The generator, Disks, Data Lakes
(`depositedUnits`/`fillBits` / purchased Boosters / `autoConvertActive` / `capacityLevel`), and every
compute-ladder entity — Core, Node, Cluster, Network, Grid, Fabric, Cloud, Datacenter, Supercomputer,
Fusion (every tier past Battery mergeable manually, 8:1 per tier, once unlocked — "Compute" names the
page/feature only, not any entity) — are all permanent across every real Prestige, as is the
main-game-unlock gate once latched; only tier01's purchase-block progress resets (Data Stream balance is kept)
each cycle. Nothing here ever fully freezes — every action stays live indefinitely, every cycle.

**First trip to 1 KiB** (#1296). Before Compile each Ping produces exactly one bit, capacity
permitting. Compile removes the Data Stream Ping button and starts automatic production.
Upgrades draw from the Buffer over time. Capacity funding grows with the ladder. An optional
Bitrate upgrade takes roughly six seconds of current production and makes later jobs faster. The
one-time Factory latch ends this pacing, including on all later Foundry rebuilds.

**Foundry speed** (#1261).
Provision Disk is visible from KB. Primary fill stays at 1× through KB. From MB onward, tap the
Data Stream title to reveal the slider. It shows the active pair and accepts whole-number settings
from 1× to the number of live pools. Existing fractional Data Stream settings remain active until
replaced. The pending pair and Save appear when the slider differs from the active setting.
An expanded pool inherits the Data Stream setting until the player saves a pool override. Pool
overrides stay at the chosen value as more pools unlock. **Use Data Stream speed** clears that
pool's override. Every change uses the same Foundry speed cooldown. The Data Stream and each
pool fill at `s^(1 − 2·fill)` times their base rate using their effective selection. The speed display and isolated fill estimate use the
same curve. At 1×, fills are linear. A higher setting gets partial data quickly but takes longer
to finish an uninterrupted fill. Pings after KB still speed consumers, independent of fill speed.

`intro.foundrySpeedSelection` is null for the current maximum, including on older saves, or a fixed
numeric choice. Opening a new pool advances an active maximum. Save records
`intro.foundrySpeedSavedAtMs`. Purge keeps the preference, cooldown, and last speed adjustment. Reformat and Reboot
keep the preference and cooldown, and temporarily
clamp the effective setting to the live maximum. Full Reset clears both. Only a manual changed
selection restarts the cooldown. Achievement rewards shorten it immediately from the last save.

The cooldown achievements reward a visible benefit after applying a speed. There are no timing
comparisons or countdowns to manage beyond the ordinary shared slider cooldown. Earned stars
and cooldown rewards carry forward, including those earned under the old rules.

- **Steady Does It** (1 hour): apply 1× and let an affected Storage Pool fill.
- **Quick Start** (10 minutes): apply a faster speed to a pool, or to the Data Stream for a following pool, and let Staging reach 25%.
- **Local Control** (1 minute): apply a speed different from the Data Stream in a TB-or-larger pool;
  let its Staging fill at 1× or reach 25% at a faster speed.

Once Power is available, either the collapsed or expanded Data Lake title opens Power and preselects that Lake’s funding tier if its Power row is available; the price and other Lake controls keep their own actions. A collapsed pool card also shows its Data Lake title/action row (`DataLakePanel section="header"`; an
expanded pool renders the full lake). Tap-bonus headroom clamping: `docs/ECONOMY_REFERENCE.md`, `docs/MAINPAGE_REFERENCE.md`.

**Data Stream Buffer / pool Memory Capacity** — **standing rule: non-binary (SI-clean or decade-power)
transforms are for storage-pool-scoped values only; `intro.capacity` itself keeps doubling plainly in
binary** (IEC `KiB`/`MiB`/…, step 1024), since it's also the Data Stream tile's own balance figure —
two earlier attempts shared one raw value between both displays and got this wrong (see
`docs/DESIGN_HISTORY.md`). Each pool derives its OWN Capacity (`getStoragePoolCapacity`) from the same
doubling count via a DECADE-POWER-OF-10 ladder (1 KB, 10 KB, 100 KB, …, `getDecadePowerEquivalentBits`)
that holds flat within a decade and clamps to that pool's own bound; each decade step is sized to
exactly fund that step's own disk-build cost. Bandwidth follows a finer SI-clean switchover sequence
(`getSiCleanEquivalentBits` — 125 instead of 128 past 64 B/s, repeating every decade). The Data Lake
capacity ladder uses the same decade-power shape independently. `INTRO_COMPUTE_CORE_UNLOCK_CAPACITY`
sits at half of pool 1's end bound. Full formulas and constants: `docs/ECONOMY_REFERENCE.md`. Timed
compute merges (`getComputeMergeDurationSeconds`) take 8 fills of the input tier's own pool's smallest
disk at that pool's Bandwidth; there is no merge-duration upgrade.

**Pool liveness is Capacity-only, independent of disk-build progress.** A pool becomes live — visible,
with an active buffer/Bandwidth and usable read cache — the instant `intro.capacity` reaches its
`getPoolCapacityUnlockThresholdBits` (1024^N Bytes), via `getVisibleStoragePoolCount`, regardless of
earlier pools' build state. This is entirely separate from `isStoragePoolUnlocked`/
`getUnlockedStoragePoolCount` (disk-build-only — pool 1 always reachable, pool N+1 only once pool N's
three ladder sizes are ALL fully built), which still drives the disk ladder's progression (which size
Provision Disk offers): "to provision a disk, all possible disks of all smaller sizes must already be
provisioned — the disk prerequisites are pool to pool; the pool prerequisite is just the Data Stream
Capacity threshold." Folding the two into one shared primitive was tried once already and reverted
(a much wider blast radius than intended); see `docs/DESIGN_HISTORY.md`.

**Disks** (`intro.disks`/`disksBuiltTotal`/`diskCache`/`diskWriteCache`/`diskBuild`/
`diskProvisionPasses`/`diskBuildQueued`, `getDiskSize`/`getDiskCost`/`getDiskProvisionPassesCollected`/
`provisionDisk`/`tickDiskAutoFill`/`isDiskPullEligible`/`tickDiskPull`/`tickDiskLevelOneCachePull` in
`engine.js`) are a real storage medium, not tier01-only: a size's ladder (1 KB → 10 KB → 100 KB, …,
`DISK_LADDER_SIZE_MULTIPLIER`) advances every `DISK_ARRAY_LADDER_CAP` (9 — the array's always-full cache
substitutes for a 10th disk) disks built at that size, up to the highest size any unlocked pool can fund.
Active Provision Disk shows a green fill in its button for the current pass and a same-height segmented bar below it for complete passes only.
Waiting preserves both values. After Reformat, smaller-size automatic reprovisioning instead shows the current disk’s refill and the completed disks for that size. The lower count tracks disks that finished restoring, even if the Factory already spent one. Wait states preserve the current disk’s fill and do not show a live ETA. The legacy timer keeps its separate
aggregate display.

Provision Disk is **buffer-funded at a fixed speed**: its cost is `getDiskProvisionPassesRequired` passes of the disk's
own face-value size (N for the array's Nth disk, 1…9), banked as fractional passes in
`diskProvisionPasses[size]`. `provisionDisk` only ARMS the build (`diskBuildQueued`; `queueDiskBuild` arms it directly
even when it can't start yet); each tick `tickQueuedDiskBuild(elapsedSeconds)` (wired into `tickGame`) draws up to
`elapsed × getStoragePoolBandwidth × getPoolTapMultiplier` bits from the pool buffer — the pool's BASE Bandwidth × its tap bonus, never the fill multiplier,
re-read every tick so a Speed/Capacity upgrade applies at once. An empty buffer pauses it (nothing lost); a full one
never makes it faster. The disk completes (empty container) when the passes reach the requirement, with no separate
build-time delay, and disarms the queue — only starting a NEW disk's build needs a click. Provision Disk is offered once
the pool is live and its buffer capacity can hold a pass, and outranks Compute only while armed
(`isProvisionDiskInProgress`). `diskBuild`/`tickProvisionDisk` and every "IO blocked mid-build" guard remain solely to
finish a countdown an older save may still carry. The smallest size per pool has an always-full **read cache** (8
blocks) with first claim on that pool's buffer (`getPoolCacheReservationBits`, honoured by `tickQueuedDiskBuild`), so
it keeps filling while a build runs; every larger size fills via its own **write cache**, which draws from
the pool buffer by default (after the read cache, smallest size first) — lower disks are consumed only when
the player clicks an empty disk to expedite it (`expediteDiskFill`: it draws the pool buffer ahead of the other write caches (the read cache keeps
first claim), takes every smaller full disk of the same pool it still needs in parallel alongside the buffer — so not every
smaller disk is needed — and lands as soon as funded). Byte Foundry funds Byte Factory **pull-based**, with no proactive knowledge
of tier state: every tick `tickDiskPull` pulls one FULL, clean-slate (zero purchase-level progress) disk
into its fixed (tier, level) correspondence (`getDataLakeTierIndex` grouping) whenever that tier sits at
exactly the disk's required level, completing the tier's whole current purchase block in one shot;
`tickDiskLevelOneCachePull` then covers every tier still at its own level 1 with no fresh disk pull this
tick, spending its pool's smallest-size read cache directly (bulk units, capped at the level's remaining
requirement) — never past level 1, never atop a level with existing progress. Both are fully automatic,
with no player click and no autobuyer-unlock gate; the manual Redeem button and the old
cache-release-to-Bits control are gone (see `docs/DESIGN_HISTORY.md`). Disks, caches, and build state are
all PERMANENT across every real Prestige. Full cost/timing formulas and pull-eligibility rule:
`docs/ECONOMY_REFERENCE.md`.

**Data Lakes — current model (#1087; full spec in `docs/ECONOMY_REFERENCE.md`'s "Hierarchical lake disks"; where the
paragraph below describes slot-by-slot lake-disk fill or a "virtual last unit", the hierarchical model wins).** Every
lake has one permanent 1-unit buffer (its pool's smallest disk size; pool input feeds it first) and
×1/×10/×100 disks. **Tape Drives** add ×1,000, ×10,000 and ×100,000 sizes. They open after 1, 10 and
100 Flushes respectively; each Flush still adds exactly 1,000 units of capacity. Storage Pool
disks are unchanged. Nine units of each smaller denomination plus the full buffer consolidate into
the next size as a timed transfer. Once the staging meter is shown, its completed ordinary data can pay
the exact Booster cost without waiting for all 1,000 units; for example 350 pays 345 and leaves 5. Once the first Tape Drive is unlocked, the buffer and smaller
disks share one 1,000-unit meter in the UI; Tape Drives and their transfers stay separate. The last
unit at full capacity stays in the buffer. Booster spending uses only
banked disks plus a full buffer (in-flight data is untouched); the collapsed lake shows min(100, banked ÷ next cost)%.
Disks above a pool's smallest fill directly from the pool buffer with no write-cache flush stage (expedited disks also
take smaller disks in parallel and land as soon as funded). Boosters are paid with whole disks only, summing to the
exact cost; the lake keeps filling until exact change exists.

**Data Lakes** (`intro.dataLakes`, `DATA_LAKE_*` in `layers.js`, `fillDataLakeBuffer`/`buyBooster`/
`tickDataLakeAutoConvert` in `engine.js`) — ten permanent lakes (KB…QB), decoupled from Disk builds, gated
on the pool having built at least one real disk (`isDataLakePoolReady`; before that `DataLakePanel`'s fill
tile reads a static "Locked"). Its **Booster-conversion control fills MANUALLY, capped at just enough for
its next Booster, until its matching pool is entirely COMPLETE (`isStoragePoolFullyBuilt` — all three
ladder sizes fully built); only then does full-buffer OVERFLOW also fill it AUTOMATICALLY** from that
pool's buffer (`tickPoolBufferFill`'s overflow branch, same gate). Separately, the lake draws directly
from its pool's buffer at the pool's Bandwidth × its tap bonus (`tickDataLakePoolDrain`, right after
`tickPoolBufferFill`) under a fixed pool-buffer priority: disk filling > provisioning in progress > lake
filling. **Only the first start of a Booster acquisition needs a completely full pool buffer
(`isDataLakeDiskFillStartAllowed`, `acquiring`); later starts still need every built disk full, no provisioning and
buffer above the read-cache reservation; a buffer fill under way is never interrupted**: it keeps draining whatever the buffer
holds (read-cache reservation included) through empty disks, builds and a non-full buffer, and the drain
stops at each disk's completion. The drain additionally starts a disk only while every BUILT disk is full,
no build is in progress in that pool, the lake has
room, and the buffer holds more than the read cache's reservation (`isDataLakePoolDrainAvailable`; while
it applies, full-buffer overflow yields to it so a tick isn't credited twice; unprovisioned slots don't
block it, even before the pool is complete). It's independent of the Data Stream, so lakes keep filling while a running Upgrade Data Stream
pulls from the Data Stream. Manual fill (`fillDataLakeManually`/`isDataLakeManualFillAvailable`) spends
directly from that pool's buffer up to what the next Booster still needs — one lake disk per step, under the
same full-pool start rule — outside the forced priority order, same as Buy. Not a standalone UI action: `DataLakePanel` has a single "🏷️ `<cost>`" control that
buys immediately (already affordable) or arms `intro.dataLakes[tier].autoConvertActive`;
`tickDataLakeAutoConvert` then drives `fillDataLakeManually` one step per tick until affordable, buys
exactly 1, and clears the flag — "one click, one full fill-then-buy conversion, then stop," never a
persistent auto-buy loop (see `docs/DESIGN_HISTORY.md` for the reversal this replaces). While converting
the control is an inert label; starting is refused (`isDataLakeAutoConvertStartAvailable`) once the
matching compute-ladder entity is at its cap. (Superseded by the hierarchical model above:) overflow fills the lake's ×1/×10/×100 disks smallest-first,
one at a time, at the plain available rate — no artificial slowdown (an earlier tapered version was
removed, see `docs/DESIGN_HISTORY.md`). Each sub-size is capped at `DATA_LAKE_SUB_SIZE_DISK_CAPS` (9/9/9,
not 10/10/10 — mirroring `DISK_ARRAY_LADDER_CAP`'s 9), one unit short of each level's capacity
(1/10/100/1,000); the level's last unit fills through the lake's retained fill buffer, like a Storage
array's cache standing in for its 10th disk (`getDataLakeNextFillSubSize`/
`getDataLakeSlotRepresentableUnits`); a mixed-radix decomposition (`decomposeDataLakeUnits`) keeps the
disk-square breakdown exact with no leftover. Capacity is a purchasable decade-power ladder
(1/10/100/1,000 units, capped at level 3), advancing only once the CORRESPONDING Storage array size is
fully built. **Buying Cells** (`buyBooster`) spends only banked lake units — outside the forced
priority order, available the instant affordable — at a `purchased + 1` cost (capped once capacity-maxed)
and instantly grants 1 compute-ladder entity, up to its effective cap (`COMPUTE_ENTITY_CAP`, 10 — or
`COMPUTE_ENTITY_AUTO_MERGE_CAP`, 18, once that tier's outbound merge boundary has auto-merge unlocked, see
Architecture 4b); a same-reference no-op at cap. **Stranded disks are never destroyed, and an expedited
write cache may still consume them — even when the target is stranded too.** A disk whose tier already moved past its
required level sits full and un-pullable for the rest of the cycle; nothing sweeps it into Bits (an
earlier "idle disk liquidation" mechanic was removed per the maintainer's explicit instruction).
`tickDiskWriteCache`/`canStartDiskWriteCacheMerge`/`isDiskWriteCacheCollectPaused` never gate on stranded
status, source or target — feeding a larger disk is its one remaining productive use
(`disks`/`disksBuiltTotal`/`diskWriteCache` are Prestige-permanent, so nothing is wasted). **Pool
isolation:** no pool ever consumes anything from another — a merge never crosses a pool boundary
(`canStartDiskWriteCacheMerge` compares `getPoolIndexForDiskSize`; `canDiskSizeFeedWriteCache(size)` is
false for each pool's largest size and gates `DiskArrayRow`'s stranded-disk tooltip;
`tickDiskWriteCache` cancels a legacy in-flight cross-pool merge still collecting, returning collected
disks to the source array and any excess as clamped bits to the source pool's buffer; one already
flushing completes), so each pool's largest size ends its chain and the next pool's smallest size fills
only via its own read cache. The only thing that pauses an expedited transfer is an ACTIVE tier claim on
that smaller disk (Factory gets first crack at a disk it could pull this exact tick); see
`docs/DESIGN_HISTORY.md` for the two rounds of over-restriction this reverts. A stranded disk otherwise
waits for the next real Prestige to reopen its pull window. Full overflow-segment math, the
disk-breakdown mixed-radix proof, and every gating predicate: `docs/ECONOMY_REFERENCE.md`.

**Booster auto latch & lake replay.** `dataLakes[n].boosterAuto` latches (in `tickDataLakeAutoConvert`) the first time the pool is fully built (9/9/9); the lake then auto-buys every affordable Booster for the whole Era, through pool resets, `resetByteFoundry` (carried into the fresh lakes) and Prestige; only Reboot clears it. `foundryResetCaps.lakes[n] = { capacityLevel, purchased }` records lake highs, and `tickFoundryResetConvenience` rebuilds lake capacity and replays Booster buys for Power tiers with Auto-charge unlocked. Other Power tiers keep their units and purchase counts even when their lake has auto-buy; they wait for the next Cell at its existing price.

**Display conventions.** Disk/cache cells carry no text; each row states its size once, with its unit, in a
label column (`1 Kb` cache blocks, `1 KB` disks, `→ 10 KB` write cache — #1142); aria-labels/tooltips keep
unit-suffixed `formatDiskSize`. Disks are circles; squares are reserved for SSDs. A pool's/Data Lake's CAPACITY (and a lake's
balance) always renders in its own fixed unit (`formatDiskSizeInPoolUnit`) — a maxed KB lake reads
"1000 KB", never "1 MB". A pool's buffer BALANCE (`PoolBalanceText`) self-sizes below that unit
(`formatPoolBalance`/`formatPoolBalanceStable`, e.g. "398.3 KB / 1 MB"). Details:
`docs/ECONOMY_REFERENCE.md`.

**Smaller sizes after Reformat or Reboot (auto-provisioning, one fill per disk).** `getPresentedDiskSize` is the newest unlocked size (`getDiskLadderSizeBits(intro.unlockedDiskSteps)`, shown immediately even before its pool is reachable); `isLowerDiskSizePending` is true while `getDiskSize` (the smallest incomplete array) is smaller than it. In that state `tickAutoProvisionLowerDiskSizes` (in `tickStorage`, before `tickQueuedDiskBuild`) rebuilds the smallest incomplete array with no provisioning cost, one disk at a time: each disk costs exactly ONE fill — `size` bits drawn from the pool buffer (minus `getPoolCacheReservationBits`) at `getStoragePoolBandwidth × getPoolTapMultiplier` (BASE Bandwidth × pool tap bonus, never the fill multiplier), so it takes `size / (Bandwidth × tap)` while the buffer keeps up and stalls (progress kept) when it is empty; progress in `intro.lowerRebuild = { size, progress }` and landing FULL (a drained built disk is refilled before a new one is built; a long/offline `elapsedSeconds` completes several disks in one call). The older `getLowerRebuildSummary` helper estimates aggregate recovery with projected future bandwidth and no staging stalls, but the Foundry tile now shows only this disk’s live refill and whole completed disks at the current size. It shows no live timer while the current disk is blocked. It does not claim the pool buffer (`isStoragePoolProvisioningInProgress`) while capacity-blocked, so the pool's Data Lake keeps draining and the Foundry-reset replay keeps scaling out/buying Boosters for completed sizes. It skips (like Provision Disk, and `tickPoolResetReprovision`'s flush reprovision) until its own pool's Capacity (`getPoolBufferCapacity`) can hold one disk of that size, and while that pool (or an earlier one) is rebuilding, during a legacy `diskBuild`, or before the Byte exists. While pending, `isProvisionDiskAvailable`/`queueDiskBuild` (hence `provisionDisk`, `tickQueuedDiskBuild`) are no-ops and `tickFoundryResetConvenience` skips its paid Provision Disk branch, so nothing is ever paid twice. `ByteFoundryPage` keeps manual provisioning disabled until the lower sizes recover; its lower count uses disks already restored, never a count of disks still full.

**Replay order.** After Reformat or Reboot `tickFoundryResetConvenience` replays Capacity and Speed upgrades up to their prior highs in order of increasing cost (Capacity costs the current Capacity, Speed its current basis; Speed is prioritised while armable, so it reaches the "needs Capacity" state before a Capacity upgrade is chosen): when no upgrade is running, the next pending, armable one is started through the ordinary progress-bar queue (`queueIntroCapacityUpgrade`/`queueIntroSpeedUpgrade`), so it is paid from the Data Stream by the usual drain; one at a time.
