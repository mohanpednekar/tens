# MainPage reference

Missions are a roadmap: name the next meaningful destination and keep granular work on the relevant controls. A first level can briefly explain the action; later objectives stay broad. The Factory mission sits below the balances and above Accelerate, Restage, and the tier list. Its meter shows one step per currently open tier, starting with KB. During a Scale Up unlock, the destination stays the same from building the predecessor through the post-reset rebuild; the instruction changes and the meter moves only when the tier actually opens. Overclock and Googol surface when relevant. From 10^95 Bytes (outside Overflow mode) the mission is Purge for the first ten completed Purges: "Reach a googol to Purge" with a powers-of-ten meter, then "Purge" ("Make your first Purge" on the first run) once production freezes. It comes ahead of a ready Scale Up or Overclock, since both restart the Factory.
Repeatable missions retire independently after ten completed uses (Scale Up, Overclock, each tier reveal, Purge and Reboot). Preparation and the action share one allowance. Viewing or interrupting a mission does not count. A tier reveal counts when the tier becomes visible, whether from predecessor levels, its own disk or level-one cache pull, Cache Warm, or the first unit produced by a higher tier. The paid Scale Up Head Start only seeds ladder progress; it does not claim a mission use. A retired Factory ladder prompt does not suppress other eligible guidance, such as preparing the next Overclock at its current level requirement; close to a googol, the Purge rule above still takes precedence. One-time onboarding still ends when the milestone is reached. The compact card keeps the current title, an inline count, and only distinct instructions and previews. The pinned Purge meter remains a separate indicator. Factory challenges and Sprints retain their own goals instead.

**Index:** this file is one long field-by-field reference for the tier-row grid, sticky HUD, Factory view and Firmware page, followed by `## App.jsx routing and the Foundry gate`. Grep for a field name (or `^#`) and read only that part.

Referenced from `CLAUDE.md`'s Architecture section. Read this before touching
`src/pages/MainPage/index.jsx` or its styled sub-components/layout — it's the full field-by-field
reference for the compact tier-row grid, the sticky HUD balances, the Factory view, the Firmware page
toggle, and every disclosure/badge/accessibility convention `MainPage` follows. Also covers
`ByteFoundryPage` and the two dedicated screens split out of it, `StoragePage`/`ComputePage` (see
below), since all four pages are tightly coupled around the same `game` prop and Byte Foundry
mechanic. `MainPage` is
deliberately purely game — live controls, numbers, and status text only. Every mechanic's
evergreen *explanation* (what used to live inline here as click-to-expand `InfoDetails` prose)
now lives on the separate `src/pages/InfoPage/index.jsx` ("Manual"), reachable via AppNav's Manual
item; see CLAUDE.md's Architecture section for the split. Top-level page switching lives in
`App.jsx`'s shared `components/AppNav` (Foundry → Power → Compute → Factory → Firmware → Challenges → Arena → Progress → Stats → Manual → Settings) — pages
themselves take `{ game }` only and carry no Back / open-* navigation props. Storage is not a
top-level AppNav item (continuous Foundry sections). `MainPage` is only
ever rendered while the Byte Foundry gate isn't active — i.e. `state.intro.mainGameUnlocked` is
true and the player hasn't voluntarily navigated to `ByteFoundryPage` via AppNav's Foundry item —
see "Byte Foundry page" below and docs/ECONOMY_REFERENCE.md's "Byte Foundry" section.

**Foundry speed control.** From MB onward, tap the Data Stream title to show or hide the slider.
It starts collapsed. When expanded, it shows the active reciprocal pair and accepts whole-number settings. Moving the slider away from the active value shows the pending
pair and Save. Reverting or saving hides them. During cooldown, the slider is disabled and shows a
countdown. From MB onward, each expanded pool has a matching **Pool speed** control below its
buffer. The pool follows the Data Stream by default. Save sets a local override and **Use Data
Stream speed** clears it. All speed changes share one cooldown. The Manual explains the fill-speed trade-off. Achievement requirements are available on
the Achievements page.

**Byte Foundry page** (`src/pages/ByteFoundryPage/index.jsx`). The tap screen — a separate, much
simpler page from `MainPage`, sharing the same `game` prop shape (`{ state, actions, ... }` from
`useIncrementalGame`, lifted into `App.jsx` — see CLAUDE.md's Architecture section) but with no
view-tab system of its own. Unlike the old design, nothing here ever goes read-only — the page
renders identically whether reached as the mandatory gate or voluntarily; AppNav
omits Factory during the gate so there is still no escape hatch via the production screen
(Progress, Stats, Manual, and Settings stay reachable).

Sections, top to bottom: the shared `components/OfflineProgressNotice` (see
`docs/COMPONENTS_REFERENCE.md`), rendered right after the page title whenever the hook reports a
non-null `offlineProgress` — the Byte generator's passive production and auto-transfers already
catch up correctly during offline progress regardless of which page is active, so this page shows
the same "Resumed from sleep" notice `MainPage` does, not just a silent balance jump; a centered
`Header` with the page title (top-level navigation lives in AppNav, not here); **no** second-level
Memory | Storage tabs. Data Stream and Storage are separate, independently-boxed `StatCard`s, not
one continuous card sharing a single `Divider`: a single `DataStreamCard` (`styled(StatCard)`) holds
Data Stream's own controls, and each VISIBLE Storage pool gets its own separate `PoolCard` (also
`styled(StatCard)`) below it — see "Storage pools render as their own PoolCards" further down for
that structure.

`DataStreamCard` holds a single `FillableStatCard`
— deliberately a plain `styled.div`, not `styled(StatCard)` (nesting a second card inside
`DataStreamCard` would double-box the same region) — containing everything for that section (title,
Speed, combined balance/capacity, and bars) as one control, so the whole thing reads (and, once
interactive, taps) as one piece rather than a separate header sitting above a boxed balance tile.
Its `BufferSummary` keeps the Data Stream title on the left and live Speed on the right of the
first line. The centered balance uses 28 px at the default text size while Ping is inactive and
moves to the second line in narrow panes. During Ping, the compact balance sits between the
title and Speed. An earlier
iteration rendered this header row as a separate element ABOVE the `FillableStatCard` instead of
inside it — merged together per player feedback that the two read as disconnected pieces. The tile
applies `components/Button`'s own
`progressFill` gradient via its `$progress` prop (`= bits / capacity`, set inline by `.attrs(withProgressVars)`), so the tile fills
toward Capacity and shows a centered balance (`BalanceText`, using
`formatMemoryBalanceValue`; see "Numbers are formatted"
below — `useTrimBalanceWhenSettled` switches it to the ordinary trimmed form once its padded text is an
integer and has been unchanged for `SETTLED_BALANCE_TRIM_DELAY_MS`, 5 real seconds) — scaled into the same binary unit `capacity` picks (raw bits before the Byte generator
exists, since before that the Buffer is always exactly 8 bits/1 Byte with nothing meaningful to
denominate in yet, then B/KiB/MiB/…/QiB by 1024 each step once it does, extending
`TIER_DEFINITIONS`' own tier symbols with an "i") — plus a hidden `role="progressbar"`
(`aria-label="data stream bit balance"`). Its second line is a `CapacityBonusRow` (📦 Capacity left, a narrow tap-bonus bar centered, "+x% 👆" right — or, while no bonus is active, "⏳ time to full" (`getBufferSecondsToFull`: (capacity/rate)·e^(−a)·(e^b − e^(b·fill))/b with a = ln(MAX/100), b = ln(MAX/MIN), the integral of the log-linear fill-multiplier curve, assuming nothing else draws from the buffer) — bar and text only while a bonus is active; the fill multiplier itself is the tinted ⚡ Speed figure, see "Fill-based Speed/Bandwidth multiplier" in CLAUDE.md), — replacing an earlier corner needle-speedometer that
took too much vertical space. The production rate, shown as its EFFECTIVE value (base × fill multiplier, 3 significant digits, tinted red→blue→green) — `` `⚡ ${formatSpeedText(formatBitsInNearestUnit(rate × multiplier))}/s` `` (e.g. "⚡ 4
bits/s" below 1 Byte/sec, "⚡ 1 B/s" at/above it, "⚡ 2 KiB/s" once the rate itself crosses the next
binary-unit threshold — the SAME binary B/KiB/MiB/… ladder the balance line above it renders in) —
appears in the title row rather than a footer; Capacity appears in the row below the title (the balance line shows the balance only). There
is no segmented block-bar rate meter any more (an earlier 8-block segmented `role="progressbar"` version was replaced once the bar
itself started carrying the fill-multiplier reading). There is no separate Cache tile — the same
progress the old Cache tile showed (progress toward the next convertible Data Stream→Kilobyte unit) is
implicit in the Data Stream balance itself — there's no separate manual transfer UI any more (see
below). The Data Stream tile is not a Ping target. Its Bitrate button still opens
`SpeedDetailsPopover`; an already-active Ping bonus still displays while it decays.

The Foundry heading, Data Stream, and controls are centered in the available play area until
the first 1 KiB unlock. The full-width Ping button (`aria-label="ping to generate a bit"`) supplies
the one-bit Pings before Compile. It disappears as soon as Compile starts automatic generation.
Storage pool Ping is unchanged.

Compile (`aria-label="compile 8 bits into a Byte"`, `actions.combineIntroByte`) consumes the
first eight bits. After Compile, the two timed upgrade buttons preview their bit cost and the
Capacity or Bitrate gain. They can be started at any Buffer fill. While either is running, the
buttons give way to a progress tile with the draw rate and ETA. It uses
`getTimedCapacityUpgradeCostBits` or `getTimedBitrateUpgradeCostBits` as the denominator.
Reclamation V combines the actions into one Upgrade. The upgrades sit outside the forced
priority order and have no cancel control. When all unlocked disk sizes are complete, Reformat
takes the place of Provision Disk.

Compute lives entirely on its own dedicated screen (`ComputePage` — see below), reached via AppNav
once revealed (`isComputeCoreConversionUnlocked(state)` — `capacity >=
INTRO_COMPUTE_CORE_UNLOCK_CAPACITY`). Cells (`computeCores`) themselves are obtained via `buyBooster`, bought
instantly from the matching Data Lake's own banked units on that pool's own `PoolCard`
(a click either buys immediately if already affordable or arms a one-shot auto-convert that finishes
the purchase automatically over subsequent ticks — see "Storage pools render as their own
PoolCards" below) — not minted
from Data Stream, and no longer via any Storage Disk deposit or live transfer (an earlier
Disk-deposit-funded Booster mechanic, and before that a manual "Claim Core" button/auto-claim
mechanic, were both superseded — see docs/ECONOMY_REFERENCE.md's "Data Lakes" section).

**Storage pools render as their own `PoolCard`s.** Each VISIBLE Storage pool
(`getVisibleStoragePoolCount(state)` — PURE Capacity-based: how many pools' own capacity-unlock
threshold the Data Stream's raw Capacity has reached, with NO disk-build dependency — see "Pool
liveness is Capacity-only" in CLAUDE.md and docs/ECONOMY_REFERENCE.md's "Byte Foundry" section)
renders its own separate `PoolCard`
(`styled(StatCard)`, `aria-label="pool {n}"`), stacked below `DataStreamCard` in ascending order —
NOT one continuous card shared across pools or with Data Stream. A pool's own title/Speed,
balance/capacity, and bars all render in ONE `PoolTile` (a `FillableStatCard` div) whose tap target is a
transparent stretched `PoolTapButton` (`aria-label="ping pool {n} staging"`, calling
`actions.tapPoolBuffer(poolIndex)`, never disabled) behind
the `PoolTileContent` readouts (`pointer-events: none`). The shared `BufferSummary` puts the
title "`<symbol>` Pool" (e.g. "KB Pool" — `TIER_DEFINITIONS[poolIndex - 1].symbol`, no index number
or tier name in the visible text) on the left, the
Bandwidth on the right, and the balance centered in `BalanceText`. The pool uses the same
responsive placement and second-line `CapacityBonusRow` as the Data Stream. The pool balance
can show capacity during simultaneous replenishment and drain. Its speed details and time estimate use the actual fill. While `isDataLakePoolDrainAvailable` the lake drains the buffer directly; the tile stays tappable (the tap bonus is granted regardless). The lake's title/action row also shows on a collapsed pool (`DataLakePanel section="header"`),
with a thin bar toward the next disk under the filled amount. Only ONE pool is expanded at a time by default — the
largest currently visible one (`expandedPoolIndex`, held by the page wrapper `ByteFoundryPage` and passed to `ByteFoundryContent`: `null` follows the largest unlocked
pool, an explicit `0` means "all collapsed", any other value pins one specific pool; on a wide iPad the side panel's `panelPool` decides instead) — toggled by a
`TitleToggle` — the "<symbol> Pool" title alone (`aria-expanded`,
`aria-label="expand/collapse pool {n}"`, or `pool {n} details` when the pool opens in the side panel), a real `<button>` that is a sibling of the stretched `PoolTapButton` (tap target) rather than nested in it, so a disabled tap never blocks it. An earlier iteration had the header in its own
separate `PoolSummaryButton` (toggling expand/collapse) ABOVE the balance tile instead of merged
into it — folded together per player feedback that the two looked like disconnected pieces rather
than one control. A still-earlier iteration also rendered a second, always-visible, non-interactive
tile here showing that pool's Data Lake fill level as "`<symbol>` Lake · NN%" — removed as redundant
with the equivalent live fill level `components/DataLakePanel`'s own `LakePoolTile` already shows
once the card is expanded (see below); the standalone copy only duplicated it a second time above
the fold. Only once expanded does the card also render that pool's own `components/DiskArrayRow`s
and its own `components/DataLakePanel` (`bare` mode) — see both below.

Storage is continuous on this same page: **Provision Disk** — the common disk-build operation —
hidden until `storageRevealed` (`isStorageUnlocked(state)` — Buffer has reached `INTRO_DISK_UNLOCK_CAPACITY`, 8,192 bits — "1 KiB" in Memory's own binary
scale, deliberately equal to pool 1's own `getPoolCapacityUnlockThresholdBits(1)` so Storage and
pool 1's card reveal simultaneously — a later gate than `revealed`'s own 8000-bit ("1,000 B") one above).
Presents only the newest unlocked size (`getPresentedDiskSize`); smaller incomplete sizes (after Reformat) reprovision themselves (`tickAutoProvisionLowerDiskSizes`), keeping the newest offer disabled. The upper green fill is the current disk's actual refill, with phase, usable bandwidth and an ETA for that disk only; the timer is absent while waiting for Staging, earlier/pool-local recovery, or capacity. The lower same-height segmented bar is the restored disk count for the current size (`disksBuiltTotal`, capped at nine), so spending a restored disk does not reduce the count. A legacy timed array job stays on its own timer rather than showing either paid passes or these two Reformat bars. Renders as soon as the Byte exists (`intro.byteCreated`, no Storage-reveal gate — a click before pool 1 can fund a pass simply queues the build) in its own standalone `ProvisionCard` (`aria-label="Provision Disk"`, no padding — the button fills the card flush), directly below the Data Stream card (one
location regardless of which pool the offer belongs to — no per-pool copy, no fallback slot), hidden
only while `isStoragePoolRebuilding(state, diskPoolIndex)`. Upgrade Data Stream itself shows only
relative gains (current values are on the tile): `🏷️ <current Capacity (= cost)> · 📦 ×2 · ⚡ ×<speed
ratio>` (🏷️ is the game's cost icon — `COST_ICON` in `components/icons.js`, shared with Data Lake Boosters and Provision Disk) (Capacity button: `🏷️ <Capacity (= cost)> · 📦 ×2`; Speed button: `🏷️ <Speed basis (= cost)> · ⚡ ×<ratio>`, ratio = `getIntroProductionRate` at the doubled basis ÷ now ≈ ×1.68),
`📦 Max capacity` at the cap; its `aria-description` carries the cost and absolute next Capacity and Speed, and
the armed status line shows them too. Its
visible label always tracks
`getDiskSize(state)` — an independent gapless Byte power-of-ten ladder (`DISK_LADDER_BASE_SIZE_BITS` ×
`10^(n-1)`): 8000 bits/"1
KB" at level 1, then 80,000/"10 KB", then 800,000/"100 KB", then 80,000,000/"10 MB" — skipping
8,000,000/"1 MB", since `tier01`'s own cost-epoch exponent sequence skips it too — and only advances
once `DISK_ARRAY_LADDER_CAP` (9 — the array's own cache substitutes for what would have been a
10th disk) disks have ever been built at the current size (`disksBuiltTotal`,
a cumulative, never-decremented count), decoupled from tier01's own CURRENT price. The build cost
(`getDiskCost(state, capacityBits)`) is `capacityBits * getDiskProvisionPassesRequired(state,
capacityBits)` — N for the array's Nth disk (1 for its first, up to 9 for its last;
`DISK_BUILD_COST_MULTIPLIER`'s defensive 10 no longer reached), not a flat count for every disk
regardless of ordinal: a real 1 KB/8000-bit array's first disk costs 8,000 bits ("1 KB"), its last
(9th) costs 72,000 bits ("9 KB") — not the flat figure every disk in the array used to cost (see
docs/DESIGN_HISTORY.md). No separate
`BITS_PER_BYTE` factor is needed here now that `capacityBits` is already Byte-accurate (an earlier,
buggy "kilobit"-scaled version of this ladder needed one — see docs/DESIGN_HISTORY.md).

Below Build, every size from `getDiskSizesToShow(state)` renders a full interactive
`components/DiskArrayRow` (cache + disks, ascending) as continuous sections on this same screen —
not behind a Storage tab. Each disk strip always shows all `DISK_ARRAY_LADDER_CAP` (9) slots in one unbroken row.

Provisioning a disk's cost is no longer paid in one lump sum —
`provisionDisk` (`actions.provisionDisk`) ARMS the build; its cost is `getDiskProvisionPassesRequired(state, size)` PASSES of the
disk's own face-value size (`intro.diskProvisionPasses[size]`, fractional), drawn each tick from the pool buffer at the pool's
base Bandwidth × pool tap bonus (`tickQueuedDiskBuild`) — an empty buffer pauses it, progress is never lost. When the final pass is
drawn the disk completes (empty container) and the queue disarms, so only starting a NEW disk's build needs a click.

The pin-icon `QueueToggleButton` that used to sit beside the Provision Disk button
(`ProvisionDiskRow` wrapping the pair) has been removed from the page — `provisionDiskButton` now
renders the plain `Button` directly, with no wrapper. Its click handler (`handleProvisionDiskClick`) only ARMS the build: `actions.provisionDisk()` when it can start now, else `actions.queueDiskBuild()`. An armed build then draws bits from the pool buffer every tick at the pool's base Bandwidth × pool tap bonus (`tickQueuedDiskBuild`), with no further clicks. `disabled` drops affordability/priority checks — the button refuses input only while a legacy `intro.diskBuild` is in flight, the ladder is exhausted for active pools, or a lower-size rebuild is pending; clicking while already armed is an idempotent no-op. Variant/icon reflect the live state: `'smart'`/⏳ whenever queued (checked first),
else `'info'`/🏦 while turn-available (a click arms it), else `'neutral'`/🏦 (clickable to arm); `aria-label` stays anchored on "provision disk" in every one of them
so the control's identity never changes out from under assistive tech or a `getByRole` query. For paid builds, the standard green button fill tracks the current pass; a matching-height status tile underneath centers the completed-pass count, shows one segment per required pass, and only fills on a whole pass.
`actions.clearDiskBuildQueue` remains implemented/tested with no UI control of its own — the same
posture Capacity's own `queueIntroCapacityUpgrade` still has. See docs/ECONOMY_REFERENCE.md's
"Disks" section for the full queue mechanic, and docs/DESIGN_HISTORY.md for why the first pass
replaced per-pass firing with the fixed-speed draw.

Below its own disk-array rows, each pool card renders `components/DataLakePanel` with both `bare`
and `tierIndex={poolIndex}` set (`<DataLakePanel actions={actions} state={state} bare
tierIndex={poolIndex} />` — `actions` is needed for the capacity-upgrade button, see below) — that
pool's own single Lake, not a page-wide list of every lake (an earlier layout rendered one shared
`DataLakePanel` with no `tierIndex` at the bottom of the whole page instead; each Lake now lives
inside its own pool's card, directly below that pool's disks). Instead of its own default `StatCard`
wrapper, `bare` mode renders a `BareDivider` (`hr`, `border-top` only — mirroring the visual break a
non-`bare` `DataLakePanel` gets for free from its own `StatCard` outer border) followed
directly by the lake's own block, so it reads as the last sub-section of that same `PoolCard` rather
than a second card stacked below it — a `tierIndex`-scoped lake always renders regardless of
activity (it's a permanent part of that pool now), unlike the omitted-`tierIndex` list mode (still
supported, retained for reuse/tests — no current caller uses it), which only shows a lake once it
has a nonzero deposit, at least one Booster already purchased, or its own capacity already grown
past the starting level (`getVisibleLakeTierIndexes`).

A lake's own block deliberately mirrors `PoolCard`'s own title-row-plus-disk-array shape rather than
a labelled table row — "less labels, more actual numbers," matching the rest of the page: a header
row pairs the lake's title, "`<symbol>` Lake" (e.g. "KB Lake" — the size unit is always part of the
visible name, per the fuller `"{label} Data Lake — funds {boosterLabel}"` phrase tucked into a
`title` attribute instead of crowding the compact header), with a single control in place of the old
lifetime-purchased-count text — see below for what it shows. Below that, one `LakeSizeRow` of round
`LakeSquare`s per non-empty sub-size (×1/×10/×100, smallest first) — the same disk-array visual
language `DiskArrayRow` uses for Storage's own Disks — showing every completed disk filled, plus a
live left-to-right fill (`LakeSquareFill`, driven by `getDataLakeNextTransferTarget`/
`getDataLakeFillBits`) on whichever ONE slot is actively filling right now; a hidden
`role="progressbar"` (`aria-label="… lake deposits"`) still exposes the lake's overall
deposited-units/capacity fraction to assistive technology. The filled `LakePoolTile` pill sits right below the expanded header
and reads "`<fillBits>` / `<buffer size>` buffer" once
`isDataLakePoolReady` or a static "Locked · 0 / `<size>`" before that (deliberately keyed off
`isDataLakePoolReady`, not the lake's `isDataLakeBoosterUnlocked`/unlock state, which can diverge
for an old save — see `docs/DESIGN_HISTORY.md`), so the section never goes from entirely absent to
already-mid-fill with no feedback in between.

**The header row's control is a single "`🏷️ <next Booster cost> → <Power item symbol>`" element, no bottom action row at
all** (the old separate 💧 Fill / Buy / 🔁 Auto-Manual three-control row, and the lifetime
"`<N>×  <Booster>`" counter text, are both gone — see `docs/DESIGN_HISTORY.md`'s "one-shot
Data Lake conversion" entry). The item symbol matches Power (e.g. `🔋` for a Battery); it identifies what the lake buys, not a Boost preset. It renders as one of four things, in priority order: (1) while
`isDataLakeAutoConvertActive` (`converting`), an inert `StatusText` label reading the same
`🏷️ <cost> → <Power item symbol>` text — no longer clickable, mid-automation; (2) once the matching compute-ladder entity
is already at its own effective cap (`entityAtCap`, `!canBuy && isBoosterEntityAtCap`), the same
`🏷️ <cost> → <Power item symbol>` text as a `StatusText` explaining the entity is full; (3) whenever genuinely affordable
right now (`canBuy`, `isBoosterPurchaseAvailable`) — even with Scale Out also available (e.g. right
after the buffer just filled) — a clickable `🏷️ <cost> → <Power item symbol>` `ActionButton` (`aria-label="buy 1 <Booster>
from the <label> Data Lake"`) that calls `actions.startDataLakeAutoConvert(tierIndex)`, buying
immediately since the cost is already banked; (4) otherwise, IF the corresponding Storage array for
the lake's current capacity level is fully built (`upgradeAvailable`, level 0→1 needs the pool's
smallest ×1 array done, 1→2 the middle ×10 array, 2→3 the largest ×100 array), "⚡ Scale Out"
(`actions.doubleDataLakeCapacity`) claims the same slot instead — the capacity ladder itself is a
plain decade-power-of-10 step per level, not a literal doubling; the action/function name still says
"double" (unrelated to the button's own "Scale Out" label) since only the ladder's VALUES changed,
see docs/ECONOMY_REFERENCE.md's "Data Lakes" section — hidden (not merely disabled) unless that array
is actually complete, and hidden once the lake's own 1,000-unit hard cap is reached
(`isDataLakeCapacityMaxed`); (5) once unlocked (`isDataLakeBoosterUnlocked` — the matching Storage
pool has built at least one real disk) but not yet affordable, a clickable `🏷️ <cost> → <Power item symbol>` `ActionButton`
(`aria-label="start converting toward 1 <Booster> from the <label> Data Lake"`) that also calls
`actions.startDataLakeAutoConvert(tierIndex)` — this time arming the one-shot `autoConvertActive`
flag rather than buying immediately, since `tickDataLakeAutoConvert` (engine.js) then automatically
draws from this pool's own buffer every tick until the cost is banked, buys exactly 1, and clears the
flag (the control flips back to state (1)'s inert label for the whole duration — "Once automated, it
will change from button to label," per the request this implements); or (6) before the lake is even
unlocked, the same `🏷️ <cost> → <Power item symbol>` text as a non-interactive `StatusText`. Neither Scale Out nor the cost
control is arbitrated against the other via the forced priority order at all (removed — see
`docs/DESIGN_HISTORY.md`; array completion is Scale Out's own gate, same as the cost control's own
affordability/unlock checks). Starting a conversion is refused outright
(`isDataLakeAutoConvertStartAvailable`) once the entity is already at its own effective cap — "should
not be allowed to start if the booster slots are already full," per the request. See
docs/ECONOMY_REFERENCE.md's "Data Lakes" section (including its "One-shot auto-convert" subsection)
for the underlying mechanic, and `docs/COMPONENTS_REFERENCE.md` for `DataLakePanel`'s full contract.

There is no manual transfer-block UI any more (removed — see `docs/DESIGN_HISTORY.md`;
`isIntroConversionUnlocked`/`getIntroKilobyteConversionCost` still exist as pure, tested exports but
no longer gate or price anything rendered here). The `tickIntroAutoInvest` auto-convenience — firing
inside the shared tick loop the instant a single unit is affordable, live, unit by unit, not just
once a whole batch accumulates, capped at completing one tier01 level per call — is now the sole
path advancing `purchaseLevelProgress[tier01]` from this screen. It no longer sets
`mainGameUnlocked` itself — see `latchMainGameUnlocked` (`docs/ECONOMY_REFERENCE.md`), which flips
it the instant Storage's own capacity threshold is crossed instead. `App.jsx`'s own `showingFoundry`
render check reveals whatever page the player was last on (typically `'game'`) the instant that
flips — no button or handler needed for that transition.

Numbers are formatted via `formatMemoryBalanceValue`/`formatMemoryCapacityValue`
(`ByteFoundryPage`-local helpers, calling into `engine.js`'s own
`getMemoryUnit`/`formatMemoryAmountStable`/`formatMemoryAmount` exports): raw
bits below 1 Byte, then B/KiB/MiB/…/QiB by **1024** each step once above it (`getMemoryUnit`,
extending `TIER_DEFINITIONS`' own tier symbols with an "i" — `1 KiB = 1024 Bytes = 1.024 KB`),
floored (not rounded) at exactly 3 decimal places once converted into a binary unit — same
never-overstate rationale as `formatCurrency` in `engine.js`, so a balance never reads as a complete
unit ("1 KiB") one tick before it actually is — a display-only convention, internal state always
stores raw bits. The balance specifically renders via `formatMemoryAmountStable`/`formatDiskSizeStable`
(a pool's own buffer balance) rather than the ordinary `formatMemoryAmount`/`formatDiskSize` every
other memory-scaled reading on the page uses: the ordinary pair trims a trailing zero via
`Intl.NumberFormat`'s own default fraction-digit handling ("5.6", not "5.600"), which is fine for a
mostly-round, slow-changing figure (Capacity, Bandwidth, a Disk's own size) but would make a
BALANCE — changing nearly every tick — visibly change display width from one tick to the next purely
because a digit happened to land on zero. The stable variant always shows exactly 3 decimal places
once ≥ 1 in its unit (a true zero still renders bare, "0 <unit>") so "3.578" and "5.600" read as the
same precision instead of "3.578" and "5.6" reading like a bigger jump than actually occurred — see
`docs/DESIGN_HISTORY.md`. That stability stops mattering once a balance has settled (nothing
left to jitter against), so `useTrimBalanceWhenSettled` (`ByteFoundryPage`, one hook instance per
balance — a shared per-pool `PoolBalanceText` subcomponent for pool buffers, since a hook can't be
called a variable number of times in one render) switches BOTH the Data Stream and every pool's own
balance over to the ordinary trimmed formatter (1–2 digits) once its padded text is an integer
(all-zero decimals) and has been unchanged for `SETTLED_BALANCE_TRIM_DELAY_MS` (5 real seconds,
wall-clock — independent of the game's own tick rate), reverting instantly on any text change or any
pointer/key press. The Data Stream and pool labels show capacity if a live tick fills and drains
the buffer and the remaining gap is within the last place in its capacity unit. The tick either moves
enough in both directions to cover the gap or leaves the measured balance almost unchanged. Only
the label uses this display value. Capacity always renders in its own unit; the balance shares it unless that
would floor the balance below 1 (a bare "0.xyz" fraction), in which case the balance self-sizes into
its own finer unit instead (e.g. "30.031 KiB" alongside a "1 MiB" capacity) — only a genuinely
sub-Byte balance still falls back to a raw bit count, since neither unit ladder defines anything
smaller than a whole Byte. See `docs/ECONOMY_REFERENCE.md` and `docs/DESIGN_HISTORY.md` for the full
three-way breakdown. Every
standalone Memory-denominated cost (Sacrifice, Invest, tier01's own dynamic conversion cost)
reuses this exact binary scale via `engine.js`'s own
`formatBitsInNearestUnit = bits => formatMemoryAmount(bits, getMemoryUnit(bits, true))` — calling
`getMemoryUnit` with the cost itself (rather than a capacity paired with a balance) picks whichever
unit fits that specific amount, so a cost keeps scaling into KiB/MiB/… as it grows instead of
stopping at a fixed unit. `engine.js`'s own `formatDiskSize` export (shared by ByteFoundryPage and
StoragePage, used to name a disk's own *size* — "Build 1 KB Disk", the per-size summary chips,
StoragePage's own size labels) is a **separate, SI (1000-based)** formatter — an alias for the
internal `formatBitsInNearestSiUnit` helper, deliberately **not** the same function as
`formatBitsInNearestUnit` any more, so a disk's size never renders in Ki/Mi units even though Memory
Capacity itself now does (see docs/DESIGN_HISTORY.md for the earlier "kilobit" formatting bug this
SI scale originally fixed, back when both scales were still identical and `formatDiskSize` really
was a direct alias of `formatBitsInNearestUnit`). A disk's *size* AND its own build cost both render
through `formatDiskSize` (SI, since the cost is itself a fixed multiple of that same SI size); any
bit amount actually spent out of Memory's own binary-scaled balance renders through
`formatBitsInNearestUnit` (binary) instead.
A real Prestige KEEPS Memory (`bits`) — it resets only tier01's own `purchaseLevels`/`purchaseLevelProgress` (see `purgeGame` in docs/ECONOMY_REFERENCE.md) — but
NOT the main-game-unlock gate (`mainGameUnlocked`) any more: that's now a PERMANENT, one-time-ever
latch (`latchMainGameUnlocked`), never reset by a real Prestige or a Reboot. So this page's
gate only ever reappears once, on a save's very first cycle — every cycle after that starts with
Factory already reachable, no gate replay at all. The
Byte generator itself (byteCreated/capacity/tickSpeedSeconds/productionMultiplier/
productionMilestoneTier/productionMilestoneTierClaims) and Storage (`disks`/`disksBuiltTotal`/
`diskCache`/`diskBuild`) are all permanent and carry over regardless — a disk already FULL when
Prestige fires stays full, giving the next cycle a head start.
Disk pulling (`tickDiskPull`/`tickDiskLevelOneCachePull`) is fully automatic and unconditional,
every tick, with no autobuyer gate and no persisted per-cycle toggle at all — Byte Foundry has no
proactive knowledge of Byte Factory state; it simply pulls a full, clean-slate (zero
purchase-level-progress) matching disk (or, at a tier's own level 1 with no such disk this tick,
spends that tier's pool cache directly) whenever a tier level is ready. Once unlocked, the page also
persists as a screen the player can return to at any time via AppNav's Foundry item rather than
disappearing for the rest of the cycle — and stays just as live there as on the gate itself.

**Storage page** (`src/pages/StoragePage/index.jsx`). Thin reusable every-size DiskArrayRow wrapper
kept for reuse/tests — the **primary** UI path is Foundry's continuous Memory + Disk sections
(see "Byte Foundry" section above). Not a top-level AppNav destination. Takes `{ game }`. A
  centered `PageHeader` title `Storage` is all the page-chrome it has — **no Provision Disk button and no Memory balance
readout here**: building the next disk stays on ByteFoundryPage itself (see above).

For every size in `getDiskSizesToShow(state)` (every size ever built or currently held, plus
whatever's currently offered even at 0 built, so its goal is visible before the first one is banked —
ascending, smallest first), a `DiskSizeRow` paints size identity **inside** each cell — bit-scale
`formatCacheSize` on cache squares (e.g. `1 Kb`), Byte-scale `formatDiskSize` on disk circles
(e.g. `1 KB`). No external array header and no `"Cache"` / `"Disks"` row titles; built/full
tallies stay visual on the strips. The row branches on whether that size's array is mid-build
(`rebuilding = intro.diskBuild?.size === size`): while rebuilding, a single centered
`RebuildingText` line replaces the cache strip — `"Rebuilding <size> x <N> array - Ready in
<ceil(remainingSeconds)>s"` (`<size>` via `formatDiskSize` e.g. `1 KB`; `<N>` =
`(disksBuiltTotal[size] ?? 0) + 1`, the disk under construction) — since every IO operation against
that size (a fresh disk pull, the level-1 cache pull) is disallowed for the build's duration;
otherwise, two strips render — neither one is ever clickable, since Byte Foundry funds Byte Factory
automatically now (`tickDiskPull`/`tickDiskLevelOneCachePull`), not through a player action here:

- A `CacheBlocksRow` (`role="group"`, `aria-label="<size> read cache"`) of exactly
  `DISK_CACHE_BLOCK_COUNT` (8) `CacheBlock`s, each worth `size / DISK_CACHE_BLOCK_COUNT` bits — the
  array's always-full reserve (e.g. 1 MB → 8 × 1 Mb). Staging refills it continuously at 5× the pool's Bandwidth after a
  level-1 cache pull or new unlock (`tickDiskAutoFill`; a partly filled block shows its real fill); a full cache flushes to an empty disk over
  one cache-block production duration when no tier claim blocks. The row's size is labelled once, in
  bit-scale (`1 Kb`), in the row's label column (#1142); each thin flat block shows only its own fill fraction — a block reads **full** (`$full` — a
  raised fill) once its own share of `intro.diskCache[size]` is filled, or shows a partial/flushing
  fill while a read-cache-to-disk flush is draining it. `aria-label` is the plain `"<size> cache
  block N"` (or `"… flushing to disk"` mid-flush); `title` explains the fill/flush state only.
- A `SquaresRow` (`role="group"`, `aria-label="<size> disks"`) of exactly `DISK_ARRAY_LADDER_CAP`
  (9) `DiskSquare`s — unlabeled circles (the row label states the size once with its unit, e.g. `1 KB`,
  #1142; `aria-label`/`title` keep the full `formatDiskSize` form) — a fixed-length
  strip that **always** keeps all 9 circles on one unbroken row (circles flex-shrink, max `2rem`; never
  wraps on mobile):
  **full** (leftmost), split into a full disk about to be auto-pulled THIS TICK
  (`isDiskPullEligible` — matching its tier's current level at zero progress) rendering
  `$pullEligible` (good/green, pulsing, `aria-label="<size> disk pulling into <tier>"`), vs any
  other full disk (blocked by partial tier progress, "too early" ahead of the tier's current level,
  or stranded past it — see `isDiskStrandedByAdvancedTier`) rendering as a plain full circle,
  `aria-label="full <size> disk"` — never blocked by the forced priority order itself (Disk Fill
  ranks highest) — **empty** (built but not yet auto-filled — a dim muted-bordered fill,
  `aria-label="empty <size> disk"`) — **not-yet-built** (rightmost, outline-only placeholder,
  `aria-label="not yet built <size> disk"`). A full square's `title` names the pull into the
  matching tier when pull-eligible, or explains why not (stranded past its tier / too early / has
  partial tier progress already) otherwise; an empty square's
  `title` is `"Built, waiting for Memory to fill it"`; a not-yet-built square's is
  `"Not yet built"`; while rebuilding (this branch doesn't render, but the
  squares' own `title` logic still accounts for it) it would read `"This array is offline while it
  rebuilds"`. A pull doesn't remove the disk or leave it permanently spent — it becomes
  empty again, re-entering the fillable pool. No under-strip ActionHint — color + `title`/`aria`
  carry pull state.

There is no pause/resume control for Disk Fill on this page, and no
`storageAutoRedeemEnabled`-style toggle (or any autobuyer gate at all) exists in state — pulling is
unconditional: `tickDiskPull` and `tickDiskLevelOneCachePull` run every tick regardless of any
tier's own autobuyer state. Filling itself (`tickDiskAutoFill`) has no UI control at all
either — it's fully automatic, every tick, no toggle: Memory first keeps every array's Cache full
(a timed 5× transfer), then flushes a full read cache into an empty disk over one cache-block
production duration when no tier claim blocks that size, smallest size first, whenever that size
isn't mid-build. This page does not show tier01's own current purchase-block progress — nothing on
either page renders it any more, now that ByteFoundryPage's manual transfer-block row (which used to
be the one place it was shown) is gone (see `docs/DESIGN_HISTORY.md`); `purchaseLevelProgress[tier01]`
is still tracked internally and still drives the disk pull/auto-convert eligibility exactly as
before, just with no dedicated progress display.

**Power page** (`src/pages/ComputePage/index.jsx`, page id `'boosters'`). Power's own dedicated
screen, split out of ByteFoundryPage — reached via AppNav once Power is revealed. Takes `{ game }`.
A centered `PageHeader` title `Power` is the page chrome (visually replaced by the boost timer bar while a boost runs; a visually hidden h1 stays) (top-level navigation lives in AppNav).

The whole page is deliberately terse — every string beyond a single-word entity label lives in a
`title`/`aria-label` instead of visible text, and every compute-ladder tier fits its own row in one
line (see issue #316's "fit every compute tier in one line ... clever symbols ... intuitive with no
or single word labels" ask). The full prose explanation of every mechanic here lives in the Manual
(`InfoPage`'s "Power" section) — this page shows live state and controls only, not descriptions.

Render order top to bottom (a top `BoostCard` with the current effect, then tier rows; the presets
live inside the selected tier):

1. Right after the header, deliberately at the TOP of the page, a `BoostTimerStack`
   (`role="group"`, `aria-label="active boost controls"`) holds one `BoostLane` per running multiplier lane
   (`getComputeBoostLanes`; Turbo / Balanced / Eco order, `aria-label="<Label> boost controls"`), each holding one
   `BoostTimerRow` per same-tier group:
   - A lane renders one row per **group** of consecutive queue entries funded by the same tier (the waiting
     entries are strongest-tier-first; the running head can be weaker), so boosts covering a different set of Factory tiers than the running one are shown
     separately: the first row is the running group, further rows are waiting groups (dimmed, time = their full
     duration). All three side controls share one fixed width and rows without a button carry a same-width spacer,
     so every bar lines up.
   - Left (LAST row of the lane): **Pop** (`aria-label="pop one queued <Label> compute boost"`, `↩`, no
     confirmation, `actions.reclaimComputeBoost(type)`) while `canReclaimComputeBoost(state, type)` (a boost waits
     behind the running one); otherwise **Forfeit** (`aria-label="forfeit the <Label> compute boost with no refund"`,
     `✕`, `window.confirm` first, `actions.forfeitComputeBoost(type)`).
   - Middle: a `TimerBar` (`aria-label="active <Label> compute boost"` — `queued <Label> compute boost <tiers>` on waiting rows —, a 3-column grid so the centre stays
     centred) whose fill is the group's remaining time over `count × duration` (a waiting group is full): left the boost count (`<N>x`, always shown), centre
     `"<covered Factory tiers> <icon> ×<multiplier>"` (e.g. `KB–GB 💥 ×20`), right the countdown; the full
     sentence lives in its `title`.
   - Right (FIRST row only): **Stack** (`aria-label="stack the <Label> compute boost"`, `+`,
     `disabled={!isStackComputeBoostTurnAvailable(state, type)}`, `actions.stackComputeBoost(type)`).
   `MainPage`'s tier details show a read-only line (`getComputeBoostDescription(intro, tierIndex)`) with that
   tier's own summed multiplier and only the lanes covering it.
   With no boost active, the card instead shows "No boost running" (no prompt: one tier is ALWAYS selected).
2. The Boost presets (`boostPresets`: `ArmedStatusText` + `BoostRow`) render INSIDE the one selected
   tier block (3), BELOW that tier's merge / charge row — only one tier shows them at a time. The selection can be
   switched by clicking another tier but never cleared (no re-click collapse, no outside-click deselect); on arrival
   it is the highest tier whose charge is automated, else the active boost's own tier, else Cells. The 3 preset buttons share the row equally
   (`flex: 1 1 0`).
   Before `intro.computeMergePageUnlocked` (no tier rows yet) they render in the top card for Cells:
   The timer bar / idle status line live above the (pre-merge-chain) `BoostCard`. Auto Boost has no purchase: it runs at login (`applyLoginAutoBoost`, a 10-hour Eco boost from the highest automated tier when no Boost runs) once any tier's charge is automated, and Power pre-selects the highest automated tier on arrival; its on/off Switch (`intro.computeAutoBoostEnabled`, `setComputeAutoBoostEnabled`) and its full-width preset picker (`aria-label="auto boost preference"`, the preset for Sprint rewards spent at once) live on Firmware → Automation → Power Automation. Firmware reveals (`isPerksPageRevealed`) on the first Prestige OR as soon as any Auto-charge boundary is bought, so these controls are never unreachable; Power carries none of them.
   (a `<section aria-label="boost">`, no visible heading); the tier list below it has none either.
   a. The pre-chain card shows which Factory tiers Cells boost; in the chain, each tier header
      shows coverage instead. Above the three choices, the shared price line is
      `🏷️ 1 <Power item symbol>` (e.g. `🏷️ 1 🔋` for Batteries). Selecting another tier
      changes the currency, not the three preset symbols. The row highlight
      (`aria-pressed`) tracks `armedTierIndex`.
   b. A `BoostRow` (`role="group"`, `aria-label="compute boost"`) contains the three
      preset buttons: 💥 Turbo, ⏱️ Balanced, and 🍃 Eco. Each keeps the compact visible
      `<preset symbol> ×<multiplier> · <duration>` label (e.g. `💥 ×20 · 10m`).
      Its accessible name identifies the preset and activation or queue action; its tooltip
      and accessible description include the multiplier, duration, selected item's cost,
      and whether it starts alongside running Boosts or queues behind the same preset.
      `actions.activateComputeBoost(boostType, armedTierIndex)` runs without confirmation;
      availability depends on holding one unit and room in the preset's queue.
3. THEN, below the `BoostCard`, the page branches on `intro.computeMergePageUnlocked` (a
   permanent, one-time reveal latch — see `docs/ECONOMY_REFERENCE.md`'s "Byte Foundry" step 9 —
   that flips the first time `intro.computeCoresEverEarned`, a lifetime counter never decremented by
   spending or merging, ever reaches 8):

   - **Before unlocked:** just a `StatusText` line with the current `intro.computeCores`/
     `intro.computeNodes` counts as two symbol-prefixed fractions (`"⬡ N/10 · 🔋 N/10"`).
   - **Once unlocked (layout since #1141; the earlier two-row layout is in `docs/DESIGN_HISTORY.md`):** a vertical
     **merge chain**. Each tier is one node (`TierBlock`; armed = gold border, no marker dot): `TierSelectButton`
     (symbol, bold label + muted `→ <boosted tiers>` hint, then 10 green `NormalSlot` dots for held count) with the
     node's Charger on the same line (`NodeSide`, wraps below the dots only on ~320px phones), a display-only
     `ChargerStatus` (`role="img"`, explicit colours): once unlocked `🔌 <reserve>/8` with a proportional accent
     fill, or gold `⏳ <countdown>` while an auto-charge runs (aria-label `"<Label> charger, n/8 filled"` /
     `"…, auto-charge in progress, … left"`); before that `🔓 <charges>/10` — Charger unlock progress
     (`getChargerUnlockProgress`; aria-label `"<Label> charger unlock, n/10 charges"`). A legacy save already
     holding 10 of the output instead gets the old clickable sacrifice badge (`row.autoAriaLabel`). Between a tier
     and the next sits a dashed `Connector` with that boundary's small pill (`TierActionButton`,
     `variant="success"`): `<sym> 8→1 🔌` while charges still build the Charger, `<sym> 8→1 <next sym>` after,
     `⚡ Charge` / `⏳ n/8` once automated; same aria-labels; shown under the same `showDetail` rule, else a
     small gap. Presets keep `variant="prestige"` (gold when they can act, faded when disabled). Only the selected node shows the 3 presets (no "Boosts …" caption there — the
     header hint already says it). Row-level detail (`ENTITY_ROWS`, `primaryHeld = min(count, 10)`, selection state, `showDetail`) is unchanged; the
     previous two-row layout is recorded in `docs/DESIGN_HISTORY.md` ("Power merge chain").

     Nothing spends a Megacomputer beyond funding a Boost — see issue #280's "Out of scope".
     "Compute" names the page/feature only — no entity label carries a "Compute" prefix.

- **Owned vs. level.** `Owned` (current amount, drives production) is its own figure. `Purchased`
  (lifetime buy count, still incremented on every purchase for display/back-compat purposes, but no
  longer used to derive cost/production scaling — see docs/ECONOMY_REFERENCE.md) has no separate cell.
  A tier's current-level cursor and its progress toward completing it are tracked directly in state
  (`state.purchaseLevels[tierId]`, 1-indexed, and `state.purchaseLevelProgress[tierId]`, see
  docs/ECONOMY_REFERENCE.md) rather than derived from `purchased` via division — completing a level means
  buying `getPurchaseBlockSize(state)` pieces of it (a value that can grow over a run, see "Economy
  model"). Cost-block progress is no longer a `+n/8` string on the Buy button — it lives on the
  button as the dual-tone fill (`$progress` / `$secondaryProgress`) plus a `VisuallyHidden`
  `role="progressbar"` and the Buy `aria-label` (`N of {blockSize} purchased toward the next`).
  The icon slot (`BuyButtonIcon`) shows `🛒` + the completed-level count; in Buy max mode, while a
  click would buy N full levels, `+N` is suffixed straight onto it at `font-weight: 800`
  (`BuyLevelExtra`, e.g. `🛒 42+3`; no hue — it always sits on the warn/good fill, where a tint fails AA). The cost label (`BuyButtonCostLabel`, a `styled(ButtonLabel)`)
  is right-aligned, so every row's cost ends at the same x. Costs keep their `b`/`B` unit (Bits vs
  Bytes). This scoped pair lives only in `MainPage/styles.js` and doesn't affect
  the shared `Button`/`ButtonIcon`/`ButtonLabel` components used elsewhere in the app (Prestige,
  Reset, Firmware, …), which keep their default fixed-icon/centered-label layout.
- **Tier name display.** The tier row heading (`TierName`, a `styled.h3`) and the Firmware page's
  per-tier row label both render `tier.symbol` (e.g. `B`, `KB`) as the visible text, not the full
  `tier.name` — a decluttering choice, since the compact symbol already appears throughout the row
  (cost strings via `RESOURCE_SYMBOL`) and the full name would be redundant clutter at this
  density. The full name isn't dropped: `TierNameLabel` wraps a `<VisuallyHidden>{tier.name}</VisuallyHidden>`
  ahead of an `aria-hidden="true"` span holding the visible symbol, so the heading's accessible name is
  still the tier's full name (unchanged for screen-reader heading navigation) even though sighted users
  only see the glyph; a `title={tier.name}` on the same element gives sighted mouse users an equivalent
  hover tooltip. Every other `tier.name` usage in this file (row `aria-label`s, button `aria-label`s/
  `title`s, disclosure prose) is unaffected — it's only these two visible-label render sites that switch
  to the symbol.
- **Balances (top HUD).** Money (rendered via `MoneyHero` — see "Money hero + byte-power / Prestige progress"
  below for its own `formatMoneyBalance` formatting, distinct from every other Money figure on this
  page) and (once `!isFirstRun`) the Prestige Point balance are the only top-of-page blocks besides
  `Header` that use a centered `CenteredCard`
  (`styled(StatCard)`). Both are wrapped in a sticky `StickyBalances` container (background
  `theme.color.page`, matching the page ground so scrolled tier rows never show through the gap
  between the two cards): when the notch currency strip is absent, once scrolled past their normal position they pin to the viewport top and
  compress into a compact side-by-side bar, detected via an IntersectionObserver on a zero-height
  `BalancesSentinel` (falls back to always-expanded when IntersectionObserver is unavailable, e.g.
  jsdom); the stick position drops below `TopPurgeBar` when it's showing, by that bar's own
  live-measured height (`topPurgeBarHeight`, see below) rather than a guessed constant, to avoid
  underlap. **Notch shoulders:** the app shell renders a separate read-only currency strip everywhere
  once Factory unlocks. It uses the existing native, portrait phone and top-safe-area gate from
  `pages/MainPage/balancesLayout.js`; it never occupies web/PWA status bars, iPad or landscape.
  Factory Bytes start on the left; PP appears on the right after the first Purge. After Kernels
  unlock, PP and Kernels fill the left and right shoulders respectively, even at zero balance.
  With the notch strip visible, Factory keeps its full interactive cards and Purge control below
  the safe area, but they scroll away normally instead of pinning as a duplicate compact bar.
  Sprint runs keep their own balances because the notch shows the main game. **Default scroll position:**
  without notch balances, from `SCROLLED_DEFAULT_PURGES` (10) Purges on, the page opens scrolled so the bar sits flush at its pinned
  top and the sentinel is off screen (`scrollPastBalances`, mount-only, window or the page's own scrolling
  pane), compressing the balances first (`flushSync`, skipping the observer's debounce) so they open
  already pinned with no full-size flash; scrolling up shows the full-width view and anything above it
  (boost timers). The offline-progress notice is a fixed overlay, so the scroll doesn't hide it.
  There is no aggregate `+X/sec` line — each tier's `+X` production (first line of its row's
  details disclosure) is the per-tier replacement. In the compressed side-by-side layout, `CenteredCard`'s `align-items: center` (needed
  so its content centers when expanded) would otherwise let a flex-column child shrink-wrap to its own
  full content width instead of the card's allotted half-share — silently defeating the `overflow:
  hidden`/`text-overflow: ellipsis` truncation meant to keep a long balance or PP status string from
  visually spilling into the neighboring card. `Money` and the status `<p>` are both given an explicit
  `width: 100%` in the compressed styles specifically to pin them to the card's actual width so that
  truncation has something to truncate against (this selector matches `MoneyHero` too, below, since it
  extends `Money` and so still carries `Money`'s own generated class on the same DOM node). This
  compact PP display shows the production speed bonus once bought (1 PP) (`formatBonusOrMultiplier` — a
  percentage below +100%, an `"Nx"` multiplier at/above it, see "Percentages vs. multipliers" below),
  but — being always-visible, sticky chrome rather than an expandable disclosure — omits the "not yet unlocked"
  caveat before it is bought; that fuller wording used to also show in the bottom
  `PrestigeCard`'s expandable description before that whole card was removed (see "Prestige and the
  Googol freeze" below) as purely informational and redundant with this button. Once Prestige is
  actually available (`canPurge`, i.e. Money `>= PURGE_THRESHOLD`), the PP display card itself doubles as a
  Prestige button — the whole card gets `role="button"`, `tabIndex={0}`, an Enter/Space `onKeyDown`
  handler, `onClick={actions.purge}`, and a `title` ("Awards Prestige Points and resets your
  resources", the same wording used on every other Prestige button), driven by a `$actionable` prop on
  `CenteredCard` (cursor/hover/focus-visible styling only — its outline color is `theme.color.warn`, the
  same "prestige gold" token `Button`'s own `prestige` variant resolves to — no visible border/color
  change otherwise, since the disabled/enabled convention used elsewhere in the app relies on button
  `color`, which this plain `<section>` doesn't have). It's an additional, optional way to trigger
  Prestige alongside the `TopPurgeBar`/Purge reward dialog buttons. Before `canPurge`, none of
  these props are set, so the card stays a plain, non-interactive display exactly as before. The Money
  display card never gets `$actionable` — only the PP display can trigger Prestige.
- **Money hero + byte-power / Prestige progress.** The Money `CenteredCard` renders a `MoneyHero`
  (`styled(Money)`, sized at `theme.type.scale.hero`) rather than plain `Money`, and carries `$raised`
  (the `surfaceRaised` elevation tier `StatCard` already supports) so it reads as the HUD's dominant,
  elevated element — Prestige Points, by contrast, render in a `PpHeaderCard` (`styled(CenteredCard)`
  with `box-shadow: none` and tighter padding), a deliberately flattened, visually subordinate "header
  line" beneath it rather than a second card of equal weight; the two sit in `StickyBalances`'
  now-tighter `0.6rem` uncompressed gap (was `0.85rem`) so they read as one connected HUD block rather
  than two separate cards. `MoneyHero`'s `font-family` is `theme.font.body` (Inter), not
  `theme.font.display` (Space Grotesk, used for the page wordmark/headings) — an earlier version used
  the display font here, but its more stylized, geometric letterforms read worse for a large numeric
  balance than Inter's tabular figures; the hero treatment is about size/elevation, not typeface.
  `MoneyHero`'s own content is `formatMoneyBalance(state.resources[MONEY_ID])` (`engine.js`), NOT
  `formatCurrency` — the only *headline* balance readout on this page that differs: below
  `MONEY_BYTES_DISPLAY_THRESHOLD` (8000 Bits, exactly 1000 Bytes) it's byte-for-byte identical to
  `formatCurrency`'s own Bits display, but at/above that threshold it floors the balance, divides by
  `BITS_PER_BYTE`, and renders the result as whole Bytes with a trailing `" B"` (reusing
  `formatCurrency`'s own exponential-notation threshold once converted) — a more natural headline
  figure than an ever-growing raw bit count once there's at least a full Byte's worth to show. Once
  those two strings differ, a small `BitsBalance` line (`aria-label="balance in bits: …"`,
  `theme.color.textMuted`, `theme.type.scale.sm`, `line-height: 1`) shows the exact Bits via
  `formatCurrency` — absolutely positioned in the existing gap between the hero and the segment
  bar (`MoneyHeroGroup` is `position: relative`; `BitsBalance` is `top: 100%` with `margin-top:
  0.1rem` and `pointer-events: none`), so it adds no Factory header height — not `role="status"`,
  which would live-announce every tick — suppressed while `balancesCompressed`, and omitted below
  the threshold so it isn't a duplicate of the Bits headline. Visibility is
  `formatMoneyBalance !== formatCurrency`, not a hardcoded 8000, so it stays in lockstep with the
  headline switch. Every other `formatCurrency` call on this page —
  tier costs/production, the global tickspeed cost, the Buy button's cost label — is unaffected and still shows raw Bits, its actual
  priced/spent denomination. Beneath the hero (`BytePowerSegments` `margin-top: 0.5rem`; the Bits
  overlay sits in that gap plus StatCard's uncompressed `0.6rem` gap and does not push the bar
  down; suppressed while `balancesCompressed`, since the compact sticky bar has no room for it),
  an 8-segment
  `BytePowerSegments` bar shows progress toward the next power-of-ten
  Bytes at or above the cheapest next level's cost (unlocked tiers, `getBarScaleCostBits`) via `getCostScaledBytePowerFraction` (scale only drops when a cheaper tier unlocks
  within a run); each segment is 12.5% and fills progressively — e.g. 5e7 Bytes on a 1e8 scale → 4/8 filled). Paired
  with a `VisuallyHidden role="progressbar"` (`aria-label="progress toward the next power of ten
  Bytes"`). Prestige progress no longer lives in this card: a separate `PurgeProgressBar` is
  pinned via `position: fixed` just above `AppNav` (`bottom: APP_NAV_BOTTOM_PAD`, imported from
  `components/AppNav`), always visible regardless of scroll position — `RootDiv`'s own bottom
  padding reserves a fixed `PURGE_PROGRESS_BAR_HEIGHT` (2.5rem, single-line, never wraps) so
  page content never scrolls out from underneath it. Its `PurgeProgressTrack` renders the
  `"N% to Purge"` label (`PurgeProgressLabel`) INSIDE the bar itself, centered over a
  `progressFill` gradient (imported from `components/Button`, `$progressColor:
  theme.color.accent`; its `$percent` reaches the fill stops through `.attrs(withProgressVars)`) — the same low-alpha progress-fill convention the Buy/Upgrade buttons use
  for their own cost-progress fills, already contrast-validated for `theme.color.text` on top of
  it (see `tokens.contrast.test.js`) — rather than a separate label rendered below a solid fill
  bar. Its own `VisuallyHidden role="progressbar"` reuses `getPurgePercent`. When the `game` prop carries `goal` (`{ percent, label, ariaLabel }` — a Daily challenge run rendered through this page), the bar shows that goal instead (`aria-label="goal progress"`).
- **HUD-scoped muted/accent text.** The PP header line's "N PP" figure renders via `HudMutedText`/
  `HudGoldText` — a fork of the app-wide `MutedText` (still hardcoded `#a3a3a3`, still used by
  `TierList`/`ScaleUpCard`/`GlobalTickspeedCard`) — token-driven
  (`theme.color.textMuted`/`theme.color.warn`) so this HUD region's own AA audit is meaningful without
  migrating those other regions out of turn (tier rows in #138; prestige surfaces below in #139).
  `HudGoldText` is sized at `1.25em`, not `1.1em`: `theme.color.warn` against the light theme's white
  surface measures roughly 3.6:1 — below the 4.5:1 AA floor for normal text — but a `styled.b` renders
  bold by default, and WCAG's bold-text AA floor drops to 3:1 once the text is also >=14pt (18.66px);
  1.1em (17.6px against the 16px root) fell just short of that threshold, so it's sized up to clear it
  with margin. `Header`'s own text color is also token-driven as part of this same pass. The offline
  notice's own body text/Dismiss button styling now lives in `components/OfflineProgressNotice` (see
  below and `docs/COMPONENTS_REFERENCE.md`), not in this file — it uses its own token-driven
  `NoticeText` rather than `HudMutedText`, since it's shared with `ByteFoundryPage` too.
- **Money balance click-to-expand global multipliers.** `MoneyHeroToggle` is a native button
  wrapping only the balance figure with a stable accessible name and the amount as its description.
  Mouse, touch, Enter or Space toggle a local `showGlobalMultipliers` boolean (not persisted/reset
  by `handleResetClick`, same convention as `openTierDetailIds`). The rest of the card is not a
  trigger. Its focus-visible outline uses `theme.color.accent`. Expanding it renders a `GlobalMultipliersList` (`<ul>`, left-aligned to override
  `CenteredCard`'s own `text-align: center`, overriding the card's centering;
  text color `theme.color.textMuted`) listing every *global*
  (not per-tier) production multiplier and its current effect: the Prestige speed bonus (once
  `!isFirstRun`), Scale Up, Tickspeed, and Overclock — each gated on the same
  reveal/`everRevealed` flag its own card already uses (so a not-yet-relevant multiplier doesn't appear
  here before its own card would show it either), reading either its live effect (e.g. "2x production
  speed from 100 Purges", "2 activations; multiplier varies by tier", "+1% faster ticks on every tier", "Tickspeed upgrade's per-level rate is now 1.21% (was 1%) from level 2") or a "not yet
  unlocked/activated/active" status line when revealed but not yet active (Prestige speed bonus:
  "not yet unlocked (1 PP on Firmware → Prestige)"). The
  per-tier purchase milestone multiplier (`getPurchaseMilestoneMultiplier`) is deliberately not listed
  here — it's per-tier, not global, and already shown in each tier row's own Details disclosure. The
  list is suppressed entirely (not merely restyled) while `StickyBalances` is in its compressed
  side-by-side form (`showGlobalMultipliers && !balancesCompressed`), since a multi-line breakdown
  would overflow that compact bar. Pressing the pinned balance scrolls just the owning pane to the
  full card and opens the list without moving focus. The button reports expanded only when the
  list is mounted. Scrolling back to a previously expanded full card restores its list.
- **No description prose on this page.** Every mechanic's evergreen explanation (what used to live
  inline as `InfoDetails` disclosure bodies) moved to `InfoPage` (see the file header note above).
  Headings with nothing left to show (the page `Header`'s `<h1>`, the Tier
  Autobuyers category's old shared "How these controls work" panel, Firmware → Automation's Tier
  Autobuyer Unlocks category) are now plain, non-interactive text — there's no click target because
  there's nothing to reveal. Each Factory feature card (`GlobalTickspeedCard` / Restage / `ScaleUpCard` /
  `OverclockCard`) wraps its `<h2>` in a `Disclosure` (`styled.details`/`<summary>`, collapsed by default,
  the heading itself the only way to *open* it — no separate visible "expand" affordance). The body is
  always present (an unclaimed/inactive line before first use, then the live status): the Accelerate
  `+N% faster ticks on every tier.` (or "Not active yet…"), Restage's XP multiplier, Scale Up's reset
  + doubling line, Overclock's current per-level rate (or "Not claimed yet…") — see "Scale Up and
  Overclock cards" above. Each starts collapsed until the player clicks that heading.
  Only the heading (native `<summary>` toggle) opens or closes it — clicking the revealed status line does nothing. Each card's own
  action button sits *outside* its `Disclosure` as a sibling, so clicking Buy/Upgrade/Overclock
  never touches the disclosure. None of these is prose about *how* the mechanic works, only
  *what its current numbers are*.
- **Page title.** The MainPage heading is a centered `<h1>Byte Factory</h1>` (screen name; AppNav short label **Factory** — not the game name
  “Tens”). It yields — visually hidden, kept as an h1 for screen readers — while a challenge banner, purge-available banner, daily-run goal (`game.goal`), or boost timer occupies the top. The compact challenge banner keeps elapsed time, actionable status, and a Purge target only if the challenge changes it up front; the title opens a list of individual rules and Exit. The iPhone page tops use a 0.375rem gap in addition to the system safe-area inset; other devices retain their existing spacing. The purge progress bar itself is pinned to the *bottom*, above AppNav. Top-level destinations (Foundry → Power → Compute → Factory → Firmware → Challenges → Arena → Progress → Stats → Manual → Settings) live in
  `App.jsx`'s shared `AppNav`, not as header buttons here.
- **Buy button.** Manual Buy always grabs as many units as are currently affordable up to the current
  level's cost-block boundary (`getTierAffordableQuantity`/`buyTierQuantity`, capped against
  `getPurchaseBlockSize(state)`). The one player-facing control over this is **Buy max mode**
  (`components/BuyMaxToggle`, rendered only on Firmware → ✦ Prestige once `isBuyMaxUnlocked`): while on, a click that can afford at least one FULL level
  from zero progress buys every such level (`buyTierMaxLevels`) and the button previews it as
  `+N` with the summed cost (`getTierMaxLevelsPreview`; aria-label `Buy N full level(s) for …`);
  otherwise the button keeps the normal single-level text and behavior below. Accelerate, tier tickspeed,
  Compression, Auto Purge and Flops buttons keep their single-level cost text but buy every
  affordable level per click in that mode (`repeatPurchaseMax`). Renders its cost-block progress as an
  on-button gradient fill via `Button`'s `$progress`/`$secondaryProgress` props (green = units already
  bought this level, amber = units affordable now but not yet bought). Prestige gets the same single-tone fill
  treatment (spendable ÷ cost, or `purgeProgressPercent`), and both pulse (`$pulse`) when
  actionable. Every PP-spending button (per-tier speed upgrades, Auto Scale Up, Unlock Speed Bonus,
  Auto Purge — all on the Firmware page) carries the same single-tone fill (unspent PP ÷ that
  button's cost), each nesting a `VisuallyHidden` `role="progressbar"`
  (`aria-valuenow` = PP balance capped at cost, `aria-valuemax` = cost).
- **Compact labels.** Buy/Prestige/Reset render compact visible text — an icon in place of the action
  word (🛒 Buy, ✦ Prestige, ↺ Reset) plus the cost, and (via `formatCost`) the paying tier's short
  `RESOURCE_SYMBOL` (e.g. `Ks`) instead of its full name — while each button's `aria-label` carries the
  full descriptive sentence (`"Buy ×10 for $100"`, `"Prestige (requires 1 Googol Money)"`, `"Reset
  game"`, …) used by assistive tech and `getByRole('button', { name })` tests. Buy's icon slot
  carries the completed-level count, plus `+N` full levels in Buy max mode (see "Owned vs. level"
  above); ordinary cost-block progress is the fill + hidden progressbar, not `+n/8` text.

**Factory view (no second-level tabs).** `MainPage` renders only the tier ladder and its cards
(`GlobalTickspeedCard`, `TierList`, `ScaleUpCard`, `OverclockCard`) — it no longer has a tab bar or any
PP-spending control. Its sticky Money/PP balances stay; the speed-bonus breakdown points at "Firmware →
Prestige" while the bonus is locked. Every PP purchase, every free autobuyer milestone, Buy max, and every
automation pause toggle live on the separate **Firmware** page (below). Milestones / Reboot status live on
`MilestonesPage` (AppNav → Progress). Full-save Reset lives only under Settings → Reset & erase.

**Firmware page (`pages/PerksPage`).** Its own AppNav destination (page id `'perks'`, item `open upgrades`, 🔧,
between Factory and Challenges), shown once `isPerksPageRevealed` (first Prestige or
Reboot, any Auto-charge bought, or an unlocked Buy max) and lit by `getNavAttentionDetails().perks` for affordable manual PP and Kernel purchases, separate from Factory’s
attention. Header shows the spendable PP (`aria-label="purge points display"`) once the first Purge/Reboot has happened. Shared `PageTabs`
(icon + label, roving tabindex; Automation after a Purge or with a Power automation, Prestige after a Purge or with Buy max, Kernels after a Reboot; the first visible one is the fallback; Purge Points / Global Automation / Tier Autobuyers categories wait for the first Purge) (`role="tablist"`, `aria-label="firmware view"`; full description in
`aria-label`/`title`). Entering Firmware opens Automation when it is visible. Reselecting the active
Firmware destination cycles through its visible tabs in display order, including Kernels when unlocked.
Rows are grouped **by feature, not by purchase kind** — an automation's unlock, pause toggle and speed
chain are one row (they used to be split across Unlocks / Upgrades / Toggles tabs; see
`docs/DESIGN_HISTORY.md`):
- 🤖 **Automation** (`open automation`, `aria-label="automation perks page"`) — every automation as one
  compact `AutomationRow` **cell** in a `CellGrid`, laid out for the capped end state: a maxed
  automation is a single line, label + Switch, nothing else (its interval moves to the cell's `title`).
  Before the cap the head also carries a terse inline interval (`InlineMeta`, `formatIntervalShort`:
  `64s`, `2.9s`, `212ms`; a tier autobuyer at the 10 ms floor shows only its bulk `×N`, up to 1024) —
  never its own line — and the ⏫ speed upgrade or 🏁/🔒 challenge chip sits at the end of the head line
  (`inlineAction`; tier cells shrink it via `InlineAction $narrow`), dropping below only when it doesn't
  fit (visible text is the cost only — the doubling to `M/buy` is in its `aria-label`/`title`; every tier
  autobuyer chain starts at 10 PP, every tier tickspeed autobuyer chain at 100 PP). Locked: a 🔒
  `MilestoneBadge` in the head (`"<subject> unlocks at <unit> N"` + hidden progressbar) — every automation (global, tier, tier tickspeed) unlocks by Purge count; there is no PP unlock button. The Switch (`aria-pressed`, `aria-label`
  e.g. `"Auto Scale Up automation"`, `"<tier>'s autobuyer"`) sits at the head's right; the status is
  `"<name> active|paused"` (`role="img"`). Tier autobuyers: one `TierPair` card per tier (`aria-label="<tier> automation"`, the tier's Factory
  accent stripe, grid `1.8rem | 1fr | 1fr`) under a `TierTableHead` (`Tier · ⚙ Tickspeed · 🤖 Buy`, aria-hidden) =
  tier symbol, then the tickspeed autobuyer half (left — where the Factory row's tickspeed button sits) and the
  autobuyer half (right — where Buy sits); each half is an icon-less `bare` `$narrow` `inlineAction`
  `AutomationRow` (the header names the column; the status stays as a hidden `role="img"`), so a tier is one line
  at 430px. Once **every** tier's two autobuyers are owned, fully upgraded and challenge-free
  (`tierAutomationFullyUpgraded`), the table becomes a 5-up `TileGrid` (`tier autobuyer tiles`): one `Tile` per
  tier (`"<tier> automation"`) = accent-coloured symbol + two `TileToggle`s ⚙ / 🤖 (same `aria-label`s and
  `aria-pressed` as the Switches, dot = on/paused). *Compute Autobuyers* is always that tile grid
  (`compute autobuyer tiles`): owned tiles show a `TileToggle` (`on`/`paused`, aria-label
  `"<Name> (<Output>) autobuyer"`), locked tiles a `MilestoneBadge` rendered `🔒 R<n>` (Reboot). Global cells are
  `minmax(18.5rem, 1fr)` (one per row on a phone, two-up wider) and pass `inlineAction`: each head is name (grows) · interval ·
  action (challenge/upgrade button, glyph hidden, colour-coded; an empty fixed-width slot when maxed) · the pause Switch, which is
  permanent and always flush right (tier cells use the same order) — one line whenever it fits; the
  head wraps (`CellHead $wrap`) so a very long cost drops the button to its own line rather than
  ellipsizing the name. Categories: *Global Automation* (cells
  `"<name> row"`, owned + next only, Auto Accelerate → Auto Scale Up → Auto Restage → Auto Overclock → Auto Purge; Restage
  and Scale Up both need Accelerate, Overclock needs both, Purge needs Overclock — engine-enforced),
  *Tier Autobuyers* (progressive reveal: owned tiers plus the next to unlock, no hidden-count line; Global Automation likewise lists owned rows + the next one; halves
  `"<tier> tickspeed autobuyer"` / `"<tier> autobuyer"`), *Power Automation* (once any tier's Auto-charge is bought on Power: an `auto-charge row` pause Switch — `computeAutoChargeEnabled` — plus an `auto boost row` Switch and the full-width spent-Sprint-reward preset picker), *Compute Autobuyers* (Era milestones, once the Flops page is unlocked; no speed chain).
  Each milestone appears only here — `MilestonesPage` doesn't repeat them.
- ✦ **Prestige** (`open prestige`, `aria-label="prestige perks page"`) — perks that stand alone:
  *Purge Points* (Speed bonus 1 PP, Sleep mode 4 h → 24 h ladder, Compression leveled upgrade, Cache Warm 20 PP,
  Playtime bonus 100 PP, Overflow mode — locked until Auto Purge's interval ≤ `OVERFLOW_MODE_MAX_INTERVAL_SECONDS`)
  *Sprints* (Rewards: Ask / Save / Spend, `components/TrialRewardToggle`, `daily.rewardChoice`; needs Power + Sprints) and *Purchasing* (Buy mode: Bytes (code `level`, default) / Bits (code `single`), `components/BuyModeToggle`; Buy max: locked until the Click fast, buy max achievement, then `components/BuyMaxToggle`). Every row is an `UpgradeRow`:
  the name is a button (`"<name> details"`, `aria-expanded`) toggling a full-width description
  (`"<name> description"`); under the name one short, plain value line (`"<name> value"`) — usually
  `now → after` while buyable (e.g. "Time away: up to 4h → 8h"), the current effect once owned/maxed, or a plain
  one-line summary where a before/after reads poorly (Buy max, Overflow mode, Cache Warm). All explanatory text lives only in the description.
Firmware never shows level numbers (only intervals, `N/buy` and costs). Global-automation and Prestige
labels are `<RowIcon>` (fixed-width icon cell) + name; each `TierPair` card shows the tier symbol
once (halves icon-less under the column header); Flops tiles show the tier symbol (their category heading names the kind). Every automation is named
`Auto <feature>` (no hyphen) in every accessible name; on Firmware the *visible* global/Booster label drops
the redundant `Auto` (`Speed Up`, `Restage`, …, `Boost`) since the category heading already says it. Factory's Accelerate / Restage / Scale Up / Overclock cards share
`featureCard(accent)` (neutral border + 3px left accent edge, 1rem heading; a grid row whose padding, gap and button track mirror `TierLine` at every breakpoint via `--feature-button-width` — 9rem / 7.9rem / 7.3rem / 6.9rem — so edges line up with the tier rows; opening the disclosure drops the button under the text); Factory carries no
"Auto" labels — automation status and toggles live only on Firmware.
Tab dots: Automation `automation perk available` (`hasAffordableAutomationPerk`: an automation unlock
or Auto Purge speed level), Prestige `prestige perk available` (`hasAffordablePrestigePerk`:
Compression). Every PP button keeps the shared live
progress fill + hidden `role="progressbar"` (`PpPurchaseButton`); see "Accessibility" below.

**Global Tickspeed card (Factory view).** Unlike every other automation upgrade, this one is
Money-funded (not PP-funded) and lives on the Factory view as its own `GlobalTickspeedCard`, rendered
at the very top of the Factory view (sharing its `SpeedCardsRow` with `RestageCard` once Restage unlocks — #1137; Scale Up and Overclock share the row below the tier list) — above `TierList`/tier 1, before anything else — since it's
relevant from the very start of a run, well before Overclock or Prestige are, or even the tier list
itself — `ScaleUpCard` first reveals after two completed KB levels, then stays available through resets (unlike `OverclockCard`, still gated on the last
tier having ever been unlocked — see below), but stays down below `TierList` (stacked with Overclock) rather
than joining this card, since its own target walks through the tier ladder one tier at a time (see
"Scale Up" in docs/ECONOMY_REFERENCE.md) and reads more naturally beside the tier list it's advancing
through. Feature cards are short full-width rows (`SpeedCardsRow` is a column; `featureCard` lays each card out as a row: title/effect + disclosure left, action button right (9rem desktop, 7.9/7.3/6.9rem on phones; drops below the text while the disclosure is open); 3px left accent edge, padding and button column match `TierLine` so edges align): Accelerate then `RestageCard` (once revealed) above `TierList`; `ScaleUpCard` then `OverclockCard` (once revealed) below it. Accelerate shows the live per-level bonus `🏭 +X%/lvl` (`getChallengeClockSpeedStep`: 1% scaled by Overclock, weakened by a challenge's `clockSpeedPower`, 0 under F21; Overclock's disclosure shows the same rate) and Restage `<lastTier.symbol> ×1.01/XP` as `CardEffect` beside their names (same pattern as Scale Up/Overclock). `CardTitleGroup` wraps the name/effect onto a second line when the left column is too narrow (phone widths around 320px).
(Earlier iterations tried grouping all three speed-related cards together at the top; this
was later reverted to a split, and is now (#1137) Accelerate + Restage above the tier list, Scale Up + Overclock below it —
per direct player feedback.) See "The global tickspeed multiplier"/"Overclock" below for the underlying
`engine.js` mechanics. The heading text itself never changes
(`Tickspeed`, no level/percent readout — shortened first from `Global Tickspeed Multiplier` to
`Global Tickspeed`, then to just `Tickspeed` once this card started sharing a row with `ScaleUpCard`
during that earlier iteration and the `Global` prefix stopped earning its width against `ScaleUpCard`'s
own two-word heading; no behavior change, and the shortened heading stuck even after the two cards
split back apart — the `GlobalTickspeedCard` component/prop names are unaffected either way, this is
purely the rendered heading text), but it lives inside a `Disclosure`'s `<summary>` (see "No
description prose on this page" above) — collapsed by default, clicking it is the only way to reveal
the cumulative speed bonus line (`+N% faster ticks on every tier.` — no level number) once
`isGlobalTickspeedActive`, or "Not active yet — spend Bytes…" before the first purchase — the
card's shape stays the same either way (the line always exists, starts collapsed). The `+N%` figure is rendered via `formatGlobalTickspeedBonusPercent` (`MainPage/index.jsx`),
called with `precise: true` through `formatBonusOrMultiplier` (see "Percentages vs. multipliers"
below), not the plain whole-number `formatBonusPercent` — the global
multiplier's regular 1%-per-level compounding (see `GLOBAL_TICKSPEED_PRODUCTION_STEP`/"The global
tickspeed multiplier" below) lands on fractional values, so it shows up to 2 decimal places
(trimming a trailing `.00`/trailing zero, same style as `formatRate`) while the cumulative bonus is
still under 100%, then rounds to a whole percent once it reaches/crosses 100% (×2.00), matching
every other multiplier badge in the app once the numbers get large. The button carries `$progress`
(Money ÷ cost) the same way Buy does, reading just `🌐 {cost}` (the
Enable/Upgrade wording lives in `aria-label`) — its `aria-label` alone still spells out the current cumulative bonus
(same `formatGlobalTickspeedBonusPercent` formatting) for assistive tech, independent of the
collapsed/expanded visual state. Normal Factory first reveals Accelerate at 1,000 B and the card
stays visible through spending, resets and reloads. The first upgrade costs 1,000 B unless
Megahertz myth has been earned, which permanently lowers the starting price to 10 B.
Clicking is optional: once
Auto Accelerate is unlocked (Purge 8; see ECONOMY_REFERENCE "Global automations unlock by Purge count"), `tickGame` calls `buyGlobalTickspeedMultiplier` automatically every tick, so the
level climbs on its own whenever Money allows — the manual button works identically either way.

**Tickspeed multiplier (Factory view, per tier).** Every unlocked tier's row carries a Money-funded
`UpgradeButton` in the grid slot the old Upgrade/Unlock button used to occupy — enabled by default from
the moment the tier itself is unlocked, with **no** autobuyer-unlock or PP prerequisite at all (see
"Prestige Points, autobuyer unlock, and the tickspeed multiplier" below). Clicking it spends
`getTickspeedMultiplierCost(tierId, currentLevel + 1)` of the tier's own resource via
`actions.buyTickspeedMultiplier`, raising that tier's tickspeed level by 1 — each level speeds up that
tier's own delivery frequency by another 10% (`getTickspeedProductionMultiplier`, divided into the
tier's effective period rather than multiplied into its production credit — see "Tier production
tickspeed" below); it changes **neither** the amount delivered per batch **nor** autobuyer
purchase-attempt frequency (that rate is flat). Visible text is `⚙ {cost} {symbol}` — a single ⚙
icon (matching the tier tickspeed autobuyer's own icon-only status icon on Firmware → Automation)
identifies the button as the tickspeed control; no separate icon marks the marginal effect, since
it's always exactly `TICKSPEED_PRODUCTION_STEP` (every level adds the same fixed 10% step) and
implied by the button itself — `aria-label`/`title` still spell out the full "+10% faster ticks"
sentence for assistive tech; the button's `title` is the only place on this page the cumulative
speed bonus (as opposed to the fixed marginal step) is shown at all — an earlier version also
carried a compact `⚙ +N%`/`⚙ 2x` badge beside the tier name, removed as one automation icon too
many for a row already carrying the tier's autobuyer state (see "Unit autobuyer status" below); the
cumulative figure is still in the row's own Details disclosure (see "Tier row details disclosure"
below).

The **last tier's** button stays the ordinary resource-funded tickspeed button for the whole cycle,
and, like every tier, spends the full `getTickspeedMultiplierSpend` (e.g. 10 for the 2nd upgrade, requirement
`cost`, since QB may be spent to 0); the visible label shows the spend, the aria-label/progress bar the requirement. Its XP-funded tickspeed is a **separate**
**Restage** card below the Accelerate card (same `SpeedCardsRow`, above the tier list — #1137) (`aria-label="restage panel"`, shown once
`isLastTierTickspeedXpUnlocked`) with a `🧬 {XP} XP` button disabled until the first last-tier purchase since the last reset — see docs/ECONOMY_REFERENCE.md's
"The last tier's XP-funded tickspeed". The row's Details "tier ×N" multiplier includes the XP bonus.

**No per-tier automation icon on the Factory view row.** A tier row's `name` grid area (shared by
`TierNameTrigger` / `TierName`) holds the tier's symbol and the owned count — no tickspeed-bonus badge (see "Tickspeed multiplier"
above) and no autobuyer status icon. An earlier version showed an always-visible, read-only
`PpUpgradeBadge` here (a single 🤖 glyph, full opacity while active / dimmed `$dimmed` while paused,
via the same icon-instead-of-text convention every other automation status badge in the app still
uses — the tier tickspeed/global tickspeed/Auto Scale Up statuses on Firmware →
Automation, and the Auto Purge/Auto Scale Up status lines — see their own sections below) once
a tier's unit-buying autobuyer was unlocked (`autobuyers`/`applyAutobuyerMilestones` — a free,
prestige-count-milestone-triggered unlock, not a PP purchase). Both removed to keep the Factory view
row down to just the tier name, owned count and the two action buttons —
autobuyer active/paused status is still visible (and, unlike the old read-only Game-view badge,
directly toggleable) on Firmware → 🤖 Automation's Tier Autobuyers category, via the same
`autobuyersEnabled`/`setAutobuyerEnabled` state (see "Firmware page" above).

**PP purchase rationale.** The global automations, Auto Purge and Compression mechanics are
unchanged by the move to Firmware — see `docs/ECONOMY_REFERENCE.md` for costs/effects and
`docs/DESIGN_HISTORY.md` ("PP Upgrades tab split…") for why the page is split three ways.

**Scale Up and Overclock cards, below the tier list.** `ScaleUpCard` + `OverclockCard` (once revealed) share
one `SpeedCardsRow` placed directly below `TierList` (#1137); Restage stacks under `GlobalTickspeedCard` above the
tier list instead (see "Global Tickspeed card" above). Cards are full-width rows stacked in `SpeedCardsRow` (a column); `CardTitleGroup` wraps the effect under the heading (`min-width: 0`, `flex-wrap`) on narrow phones (see `docs/DESIGN_HISTORY.md`). `ScaleUpCard` always renders (see below);
`OverclockCard` is gated and, when revealed, sits below Scale Up.
Both soft-reset cards (and Accelerate) share `featureCard(accent)`: `TierLine`-matched
padding and a 3px left accent edge; their headings have no default margin, their
buttons use the default `Button` size at the shared `--feature-button-width`, and the row gap is `0.4rem`. `ScaleUpCard`'s heading
is a `Disclosure` like the others (collapsed by default): the body states the reset + doubling and
the completed-level requirement.

Unlike every other soft/hard reset control on this page, `ScaleUpCard` carries no `everRevealed`
progressive-disclosure gate at all — it's unconditionally rendered, since Scale Up is relevant from
the very first cycle (its own target walks through the tier ladder one tier at a time, starting at
the first tier — see "Scale Up" in docs/ECONOMY_REFERENCE.md — rather than sitting only on the last
tier the way it used to). `getScaleUpTargetTier(state)` (`engine.js`) determines which tier's name/
level the card's button currently reads against; `getScaleUpRequirement(state)` determines the
level it requires. There is no equivalent card for Prestige — the bottom Prestige panel that used to
mirror this pattern (via a `purgeCardEverRevealed` flag) was removed as purely informational and
redundant with the `TopPurgeBar`/Purge reward dialog/PP-display-as-button ways to trigger Prestige
(see "Prestige and the Googol freeze" below).

Player-facing purchase levels on both reset cards are zero-indexed **completed-level** counts: the
UI subtracts one from the engine's one-based current-level cursor, and both requirements are
expressed in completed levels — Scale Up requires 3 levels for each tier's first claim, then 6, 9,
12, … on repeated final-tier claims; Overclock requires the final tier's completed levels to reach the dynamic
`getOverclockRequirement` (5 first, then last-claimed + `getOverclockRequirementStep`, 4 → 1).

`OverclockCard` — same orange-accented `StatCard` shape as `ScaleUpCard`'s cyan — is gated on
`lastTierUnlocked` (the last tier having ever been unlocked), via its own `overclockEverRevealed`
`everRevealed`-flag, latched permanently true and reset only on a full Reset — unlike `ScaleUpCard`,
which carries no such gate at all (see above); Overclock's own gate is unaffected by Scale Up's
redesign, still sitting purely on the last tier reaching a level. The Overclock `Button` reads `⚡ {lastTier.symbol} {completed}/{required}` only; the effect `🌐 ×1.1/lvl` (🌐 = Accelerate, the thing multiplied) sits beside the card's name (`CardEffect`) — the fixed per-level effect (`1 + OVERCLOCK_MULTIPLIER_STEP`) and the final tier's completed levels vs. this cycle's requirement — with an `aria-label` of `Overclock (requires {required} completed {lastTier.name}
levels) — …`. The Scale Up `Button` similarly reads `⏩ {targetTier.symbol} {completed}/{required}`; its effect `🏭 ×2` (🏭 = tier production), plus `· 🔓 TB` when the successor is Terabytes, sits beside the card's name, with
`aria-label` `Scale Up (requires {required} completed {targetTier.name} levels) — doubles production
for tiers unlocked so far[ and unlocks TB]`
— `actions.overclock` on click. Overclock's reward is folded into the Tickspeed upgrade's own per-level rate, not a separate multiplier — see
`getOverclockMultiplier`/`getGlobalTickspeedProductionMultiplier` in engine.js.
Like the Scale Up button's `Lv.{scaleUpTargetTierLevelDisplay}/{scaleUpRequirementDisplay}`, this pair
uses the completed-level display offset while eligibility continues to use the raw engine values;
see `getOverclockRequirement`'s own comment in `engine.js` and "Overclock" in
docs/ECONOMY_REFERENCE.md. There is no per-tier-row quick-access Overclock button — Overclock is meant
to be a deliberate, occasional decision reached via this card, not a frequent one-tap action.

`OverclockCard`'s `<h2>` also wraps a `Disclosure` (see "No description prose on this page" above)
whose summary is a `CardTitleGroup` of the heading plus `CardEffect` (`🌐 +10%/lvl`; its click is
stopped so only the "Overclock" name toggles), so expanding never squeezes the body into a
title-row column. The body is always present (collapsed by default): clicking "Overclock" reveals a `MutedText` line, `The per-level speed bonus is now {currentStep}% (was 1%)` once claimed, or `Not claimed yet — reach {required} completed {lastTier.name} levels…` before the first claim.
`{currentStep}` is `formatGlobalTickspeedBonusPercent(currentGlobalTickspeedStepDisplay)`, the rate
(the Overclock button shows only `{symbol} {completed}/{required}`; the +10%/lvl effect sits beside the card name — see above); this is the one Overclock-specific number not otherwise visible
anywhere on the Factory view. Beyond that one figure, Overclock has no visible effect of its own to
display separately from the Tickspeed card above it — raising the global tickspeed multiplier's own
per-level step, rather than stacking a second multiplier alongside it, means the Tickspeed card's own
`+N% faster ticks on every tier.` status line (see "Global Tickspeed card" above) already
reflects Overclock's cumulative contribution once any levels are bought, with no separate "Overclock
bonus" figure needed anywhere else in the UI besides the money-balance breakdown's own summary line
(see `GlobalMultipliersList` above).

**Accessibility.** Each PP-spending button nests a `VisuallyHidden` `role="progressbar"` span, so the
explicit `aria-label` on the button itself is required (accessible-name computation would otherwise
recurse into the nested node). Buy/Prestige/Reset carry a `title` tooltip; Reset additionally wires
`aria-describedby` to a `VisuallyHidden` description (`reset-description` — the app's only
irreversible action). The Tickspeed/Scale Up/Overclock buttons used to wire `aria-describedby` to their
now-removed `InfoDetails` prose too; that's gone along with the prose itself (see "No description prose
on this page" above) — each button's own `title`/`aria-label` already carries the mechanic's short
explanation, so nothing about the accessible name/description regressed.

**Tier row visuals.** Each `TierLine` gets a thin `border-left` accent cycled from `theme.tierAccents`
(the per-mode 8-hue set in `theme/tokens.js`, replacing the old hardcoded `TIER_ACCENT_COLORS` array)
by `tierIndex % theme.tierAccents.length` (cosmetic only, kept off text/button colors to avoid
colliding with affordability semantics — those now resolve from `theme.color.good`/`warn`/`violet`/
`disabled`/`text`/`textMuted`/`borderStrong` rather than raw hex: `OwnedText` (token-native span — `text`, `font-weight: 500`), and the
Buy/tickspeed/XP-consume buttons all migrated in the same pass; the Firmware page's
own instances of these same shared components are a separate surface and weren't touched), and plays
a one-shot CSS reveal animation when a tier unlocks *during the
current session* (tracked via a mount-time `Set` snapshot of already-unlocked tier ids, not live mount
timing, since locked tiers render `null` and would otherwise "mount" on every load).

The Buy (`variant="plain"`), tickspeed-multiplier (`variant="success"`), and XP-consume
(`variant="smart"`) buttons each pass `Button`'s semantic `variant` prop instead of a raw `color`
ternary — `Button`'s `resolveColor` auto-swaps a `variant` to `theme.color.disabled` whenever
`disabled` is true, so each of these three affordability-gated buttons only needs `variant` +
`disabled`, not a hand-written `color={canX ? tokenA : theme.color.disabled}` (see
`docs/COMPONENTS_REFERENCE.md`'s `Button/index.jsx` entry for the general mechanism).

Each row is a single-line CSS Grid (areas `'name upgrade buy'` / `'details details details'`):
the tier symbol (`TierNameLabel`, `min-width: 2.2rem` so every row's count starts at the same x)
and the owned count (`OwnedText`) share the flexible `name` track, then the tickspeed and Buy buttons
sit in fixed tracks (`6.5rem`/`9rem`; `5.7rem`/`7.9rem` below `40rem`; `5.9rem`/`7.3rem` below `24.5rem`; Buy `6.9rem`, `0.7rem` button text and 4px gaps below `21rem`)
so the buttons line up as columns down the list. Production is **not** on the row — it is the first
tile (`Output`) of the details disclosure, toggled by the tier symbol. The owned
cell's "Owned: " label is a `VisuallyHidden` span (plus `title="Owned"`) — assert via
`toHaveTextContent`, not `getByText`. Grid cells use a shared `gridCell` mixin (`min-width: 0;
overflow: hidden; text-overflow: ellipsis; white-space: nowrap`). `RootDiv` sets
`font-variant-numeric: tabular-nums`. Each row is also registered (via a stable per-tier ref
callback, `registerTierRowRef`) with a single shared `IntersectionObserver` in `MainPage` that
auto-collapses that tier's Details disclosure the instant the row scrolls fully out of the
viewport — see "Auto-collapsing expanded disclosures on scroll" below.

**Tier row type scale.** `TierName` uses `font.display` and steps from `lg` (desktop) to `md`
(below `40rem`); `OwnedText` (`sm`, `xs` below `24.5rem`), `BuyButton`/`UpgradeButton` (`sm→xs`,
`min-height: 2rem`), and `TierDetailsContent` (`xs`, with a `border-top` divider when expanded) all
resolve their `font-size`/`line-height` from `theme.type.scale` (`theme/tokens.js`). `BuyButton` sets
`font-weight: 700` (`UpgradeButton` keeps `Button`'s default `600`) so Buy — the rightmost,
affordability-fill-colored control — reads as the heavier of the two. Row padding is a literal
`3px` vertical (side padding and the list gap from `theme.space`). Below `24.5rem` the symbol stacks
above the owned count (`TierNameTrigger` switches to a column) so the count gets the whole `name`
track; the two lines stay shorter than the `2rem` buttons, so the row height doesn't change.

**Tier row details disclosure.** Unlike the native `<details>`-based `Disclosure` a few other
cards/categories use (see "No description prose on this page" above), a tier row has **no separate
visible trigger at all**: `TierName` itself,
wrapped in `TierNameTrigger` (`grid-area: name`, a plain layout div), is the trigger via its inner `TierNameLabel` (`role="button"`, `tabIndex={0}`, `aria-expanded`,
`aria-controls`), sitting in its normal spot rather than a redundant "Details" label
elsewhere in the row. This is a **plain React-controlled disclosure**, not native `<details>`/
`<summary>` — a `display: contents`-based version was
tried first, but hit a real Chromium limitation: a `display: contents` ancestor breaks a promoted grid
child's ability to span multiple `grid-template-areas` cells, so the details content collapsed to a
single column's width instead of the full row (confirmed with a minimal repro, independent of whether
the span was expressed via a named area or explicit `grid-column` line numbers). `openTierDetailIds`
(a `Set` of expanded tier ids, in `MainPage`) tracks which rows are expanded;
`TierNameLabel`'s `onClick` toggles it, and its `onKeyDown`
handles Enter/Space so keyboard operability doesn't regress from what native `<summary>` would give
for free. `TierNameLabel` sits inside the `<h3>` `TierName`, so the heading stays in the heading-navigation outline. The disclosure's content (a `components/ItemDetails` tile grid,
see below) is `TierDetailsContent`, a plain `grid-area: details` div rendered *only* while its tier id
is in `openTierDetailIds` — collapsed, nothing renders there at all, so the row's `details` grid line
contributes zero height, an even more compact collapsed footprint than a visible "Details" line would
give, and (being a normal, non-`display: contents`-promoted grid item) correctly spans the full row
width when expanded.

Only the name toggles — the rest of the tile (and the Owned count) is inert, so Buy/tickspeed clicks can never also toggle it. Expanding it shows
`ItemDetails` stat tiles: **Output** (per-delivery production, Bytes spelled out, hint `Every Xs` =
effective tickspeed from `getEffectiveTierTickSpeedSeconds`), **Next level** (progress through the
current purchase block, hint `Buys spend bits`), **Purchase bonus** (`getPurchaseMilestoneMultiplier`
with the lifetime purchase count, only above ×1) and **Scale Up bonus** (only above ×1). A muted note
below joins with ` · ` the base tickspeed (`getTierBaseTickSpeedSeconds`, only when it differs from the
effective one), the tier/global tickspeed multipliers (only above ×1) and any Power boost description. This — plus the
tickspeed button's own `title` tooltip — is now the only place `MainPage` surfaces a tier's
base/effective tickspeed numbers at all, now that the compact per-tier badge that used to show the
cumulative bonus at a glance is gone (see "No per-tier automation icon on the Factory view row" above).

**Percentages vs. multipliers.** Every bonus derived from a multiplier (the last tier's XP-funded
tickspeed, the Global Tickspeed card/breakdown, the Prestige production
speed bonus in the HUD/money-balance breakdown) is rendered through a shared
`formatBonusOrMultiplier(multiplier, { precise })` helper in `MainPage/index.jsx`: below +100% it reads
as a percentage (`+21%`, or `+N.NN%` with `precise: true` for the global tickspeed multiplier's
sub-1%-per-level compounding — see `formatGlobalTickspeedBonusPercent`), and at/above +100% (multiplier
`>= 2`) it switches to a Scale-Up-style `"Nx"` multiplier (`2x`, `5.5x`, via `formatRate`) instead — a
percentage reads awkwardly once it doubles the baseline, and `"Nx"` is already this app's convention for
large stacking bonuses (Scale Up's own `×N`, though that one keeps its pre-existing `×`-prefix styling
rather than switching to this helper's `N`-suffix style, since Scale Up's multiplier was never expressed
as a percentage to begin with). This is purely a display-layer convention — no economy formula changed;
only the rendered text shifts at the +100% threshold. Every call site that used to hardcode `+N%` now
goes through this helper instead of `formatBonusPercent`/`formatGlobalTickspeedBonusPercent` directly
(both still exist, now only as `formatBonusOrMultiplier`'s own below-100% branches).

**Auto-collapsing expanded disclosures on scroll.** The tier row Details disclosure
(`TierDetailsContent`/`openTierDetailIds`) automatically collapses once its row scrolls fully out of
the viewport in either direction, so an expanded row doesn't stay open (and out of context) as the
player keeps scrolling. Since tier rows mount/unmount as tiers unlock/lock across Prestige/Overclock,
a single shared `IntersectionObserver` (created once, not per row) watches every currently-rendered
row, with each `TierLine` registered/unregistered via a stable per-tier ref callback
(`registerTierRowRef`, cached in a `Map` keyed by tier id so the callback's identity doesn't change
across re-renders — a fresh callback identity every render would make React re-invoke it with `null`
then the element again on every 100ms tick, needlessly churning `observe`/`unobserve`); losing
intersection removes that tier's id from `openTierDetailIds` the same way `toggleTierDetails` would.
Uses the default `IntersectionObserver` threshold (`0`), so a row only collapses once it has zero
overlap with the viewport — "scrolled beyond screen," not merely partially cut off — and is guarded
for environments without `IntersectionObserver` (e.g. jsdom in tests), where a disclosure simply
stays open once expanded. The native `<details>`-based `Disclosure` instances elsewhere on this page
(`GlobalTickspeedCard`/`OverclockCard`/Firmware → Automation's tier milestone badges — see
"No description prose on this page" above) do **not** auto-collapse on scroll — there's no
auto-collapse hook wired to them; each stays open until the player clicks its
heading again, which is enough for a short one-line body that isn't competing with the rest of the
page for scroll-driven attention the way the taller tier-row disclosure is.

**Eliminating sticky-balances scroll flicker.** `StickyBalances`' compressed/expanded layouts differ
enough (flex direction, padding, box-shadow, extra progress-bar/breakdown content) that flipping between
them exactly at the `BalancesSentinel`'s boundary pixel — which momentum/trackpad scrolling can hover
over for several frames — visibly flickered. The `IntersectionObserver` callback driving
`balancesCompressed` now debounces its `setBalancesCompressed` call by 60ms (clearing/rescheduling a
`setTimeout` on every callback invocation) so a rapid run of boundary-crossing entries collapses into a
single, settled update instead of repeatedly toggling the layout; 60ms is far under the threshold of a
deliberate scroll pause but long enough to smooth over the crossing itself. `StickyBalances` also gets a
`will-change: transform` hint so Chromium composites it on its own GPU layer while scrolling instead of
repainting it from scratch every frame (a secondary contributor to the same flicker, given its solid
`theme.color.page` background fill).

**Offline notice.** When the hook reports a non-null `offlineProgress`, MainPage renders the shared
`components/OfflineProgressNotice` component (see `docs/COMPONENTS_REFERENCE.md`), passing
`offlineProgress`/`dismissOfflineProgress` straight through — this component (and all the behavior
described below) used to live inline in this file, but was extracted so `ByteFoundryPage` can render
the exact same notice too (offline progress already applies to the Byte Foundry mechanically
regardless of which page is active; only the notice itself was previously MainPage-exclusive). A
dismissible `OfflineNoticeCard` ("Resumed from sleep", Away / Progress made figures via
`formatOfflineDuration`) renders inside a fixed, viewport-centered `OfflineNoticeOverlay` that dims the
page (tapping the dimmed area dismisses; the card itself has no click handler — see
`docs/DESIGN_HISTORY.md` for why the earlier click-to-extend behavior was dropped); never reappears once
dismissed or state is reset. Self-dismisses via a countdown (`OFFLINE_NOTICE_AUTO_DISMISS_MS`, 10s) driving
the single button's `$progress` fill — the 100% offer where available, else "Continue" — then an opacity
fade (`OFFLINE_NOTICE_FADE_MS`, 400ms) before `dismissOfflineProgress` removes it.

**Manual reset confirmations.** The first frozen Factory opens the dedicated Purge reward
dialog. Later Purges still announce availability in the pinned banner, and a manual tap opens
the same specialized reward layout while its confirmation budget lasts. The prestige variant uses
the Disk Full card’s large icon, warning-colored reward, centered tradeoffs and full-width primary
action. Reboot, Reformat, Restage, Scale Up and Overclock use the same treatment; smaller resets
use the compact dialog. Gain, Keep and Lose list each item on its own line, with Gain above
the two tradeoff columns. The first ten Scale Up actions show the next unlock as a symbol near the
button. QB points to Overclock; repeat QB actions omit the unlock symbol.

The device tracks the actual number of presentations under `tens_reset_confirmations_v1`,
independent of progress, saves, and iCloud. Each reset type shows ten confirmations; Scale Up
has a separate counter for each active target tier, with twenty for QB. Cancelling a displayed
screen usually counts as a presentation, never as a reset. The final warning is highlighted
(with one pulse unless Reduce Motion is on) and takes a second acknowledgement to use up.
Cancelling either step of the last warning leaves it available. Once the budget is exhausted,
the game executes that manual action normally. Active automation never opens or consumes a confirmation.
Save erasure remains separately protected. The first frozen Factory falls back to the regular
Purge banner once its introduction budget is exhausted or when Auto Purge is active.

Once `isProductionFrozen(state)` is true, every control except Prestige disables — see "Prestige and
the Googol freeze" below.


**iPad single-screen rollout, Phase 1:** Factory as the primary iPad page uses the whole workspace without a companion; the rail remains separate from the page. A wide landscape Factory places tier rows and the paired upgrade cards in two columns, while a tier with details open spans the workspace. Portrait keeps a readable one-column Factory. Desktop, phone, narrow Slide Over and the foldable companion or Sprint retain their own density.

**Phase 2:** primary iPad Foundry also becomes single-screen. After the Factory unlock, the Data Stream and actions span the workspace. Multiple storage pools sit side by side on a wide landscape iPad, but share the same page and scroll. Each expanded pool keeps its own controls and Lake; a single pool uses the available width. Portrait stacks the pools. Before Factory unlock, retain the existing compact onboarding layout.

**Phase 3 (side panel):** `components/SidePanel` gives a single-screen iPad page a main column and a right-hand panel when the page is landscape and its area is at least 832px wide (`isSidePanelWide`). Each expanding row calls `useSidePanelItem`: narrow, it opens in place as before; wide, the panel shows one item at a time, Esc (from anywhere in the panel, unless a modal dialog is open) or × closes it unless the page passes `closable={false}`, and rotating keeps the open item and what is typed in it. Settings is the first page converted: on any iPad it is its own screen instead of the utility sheet; on a wide landscape iPad the first setting opens in the panel. The Manual (`info`) follows: topics on the left, the open topic in the panel; links that open a topic (an achievement's ⓘ, an assistant answer) select it there and replace any topic a search or Ask AI had hidden. A topic a search hides is forgotten once the panel shows or closes another topic, so it doesn't come back when the search clears. In Ask AI mode the panel says to switch to Search. Arena (`arena`) puts the Sprint list on the left and the picked Sprint's details (`TrialDetails` with `inPanel`) on the right instead of the modal sheet, defaulting to the Sprint last picked or played (a portrait sheet, a run you come back from), else a running Sprint; the panel stays open after Restart or Forfeit, and Escape during their confirmation cancels only the confirmation. While a run plays, the layout is off and the Factory spans the screen; the run's own Details button keeps the sheet. Foundry (`foundry`) replaces Phase 2's side-by-side pools on a wide landscape iPad: pool cards stay on the left (Data Stream above them) and the open pool's disks, Lake and speed read in the panel. The panel can't be closed (`closable={false}`); it shows the pool the player picked, else the pool whose disk is being provisioned (`getProvisioningPoolIndex`), else the largest visible pool, and moves as soon as that changes (provisioning moves on, a pool appears or goes). A pick holds while its pool is shown and resets when the player leaves the page, as Arena's does. While a disk is provisioning (`getProvisioningPoolIndex` is not null), `SidePanelTop` lifts the page's top (offline notice, title, mission) into a full-width row with the Data Stream and Provision Disk side by side, above the pool list and the panel; they return to the column once nothing provisions. Before the Factory unlock, before storage, and in portrait, pools behave as in Phase 2. Compute (`compute`, the PP Flops page) keeps its tier rows on the left; a tier's symbol opens its details (output, owned, boosted Factory tier, rate per unit, live multiplier, next cost) in the panel, which fills with the first tier. Achievements (`achievements`; Dark web keeps its own window and no panel) lists groups on the left; a row's name opens its details in the panel (status and group, full requirement with progress, full reward, a Manual link when it has fine print; a series shows its level bar and every level in full) while the row itself stays collapsed. Turning wide with no row open starts the panel on the closest Up next achievement (its series row), opening its group unless the player closed it, else on the first visible row; an Up next tap selects it and focuses its row. While wide only the panel's row is open, so a row in a group the player collapsed doesn't take the panel back when the group reopens. The panel filling itself never counts toward Title Deed; each open by the player does, as in place. Firmware Upgrades (`perks`) opens an upgrade's details (its one-line summary in full, then the description) in the panel from the upgrade's name, filling with the first upgrade; the layout is on only on the Prestige and Kernels tabs, so Automation keeps the full width for its cells and tier table (its Auto Purge condition rows open in place). Dev Mode (`dev`) becomes its own iPad screen; while the dev game plays on a wide landscape iPad, its Variables editor sits in the panel (which can't close) and the switch, readouts, Controls, Guides and raw JSON stay on the left. Details: COMPONENTS_REFERENCE `SidePanel`.

## App.jsx routing and the Foundry gate

`App.jsx` resolves the selected page against the save's reveal predicates. Legacy Storage links
route to Foundry. Factory stays hidden until the permanent `intro.mainGameUnlocked` latch is set.
Utilities remain accessible and open as pages, including on wide displays.

Compact viewports use the bottom tabs; reselecting a tab cycles its unlocked pages. Larger viewports
use a rail. On iPad, Display → Navigation side defaults to Left, and Right mirrors the rail. The blank
edge matches the rail's safe-area-adjusted width, keeping content centered. Same-page detail panels
still work in wide landscape on iPad; they do not open another game's page.

Only a wide viewport that reports two side-by-side segments (book fold) uses automatic companion
pages. The companion comes from `AppLayout/panes.js` and the grid ends each page at its physical
segment edge, leaving only any actual hinge gap. An unpaired route keeps its page, navigation, and
overlays in the left segment when a physical gap is present; without a gap it uses the available
width. Native dialogs and viewport-wide modal content stay on the primary side of a physical gap in both
the paired and unpaired layouts. Viewport modals keep their full dim backdrop. Achievement toasts and challenge
unlock notices also center in that segment; anchored popovers keep their own placement.
There is no split preference, pin, resize handle, or side utility sheet. Old saved split preferences are ignored.
The primary page stays mounted when the companion disappears. In compact foldable mode, a completed
swipe returns the new page to the top of its own scroll container, without switching to rail layout. One shared game state drives both
foldable pages, and only the primary Factory or Foundry displays the offline-progress notice.

## Compact screen layouts (epic #1135)

Each screen got its own compact layout (not one shared style) following the Factory tier-row ideas:
an item reads at a glance, values/buttons line up, details open only from the item's name, no prose on
the screen.

### Compute (Flops) — `ComputeFlopsPage` (#1138)

One `TierRow` per Flops tier in the Factory tier-row look: 3px tier-accent left stripe
(`theme.tierAccents`), grid areas `'name boost buy' / 'details details details'`, Buy in a fixed
`9rem` track (`7.9rem` below `40rem`, `7.3rem` below `24.5rem`). Name cell = `TierSymbol` (`KF`…`QF`,
`role="button"`, aria-label `"<Name> (<Output>) details"`, the only details toggle) + owned count;
boost cell = `"<Factory symbol> ×<multiplier, 2dp>"`, right-aligned and muted; details = name, output,
per-unit rate and the 4dp multiplier. Buy keeps its aria-label
(`buy <Name> (<Output>) for <cost> Purge Points`) and uses `variant="success"`.

### Challenges and Arena — `ChallengesPage` (Factory) and `ArenaPage` (Sprints) (#1139, #1374)

Challenges shows the Factory challenges below directly — no tabs and no "Factory challenges" section heading until a second challenge type arrives. Arena opens to Sprints (page id `'arena'`). Eligible builds show Min It (page id `'minute'`) as a separate Arena screen next to Sprints, with the subtitle "Minute to Win It". Compact navigation cycles to it; the wide rail gives it its own item. There is no public matchmaking. Duels start with two ready players; groups start when the room creator starts the round with 2–6 ready friends. Live matches and Solo Practice use the standard Factory generator rows and Accelerate card with an isolated tournament save. The normal Factory balance card sits at the top under the page title, without a second balance readout. The seeded goal is below the balance and above the Factory actions. A short visual intro outside the round offers one free solo round per installation before the normal lobby. Skipping the intro leaves the free round available in the lobby. The lobby uses illustrated Duel, Group and Bot mode tiles in a single row. The multiplayer lobby shows the attempt bank as ten slots, with a partially filled next slot and a countdown when fewer than ten are available. A full bank has no refill countdown. The free round spends no match attempt, needs no Game Center sign-in, and awards no multiplayer reward. A synchronized ten-second preview shows the seeded state without production or purchases; the full 60-second round starts afterward. In Solo and bot duels, Exit countdown returns to Min It without using the introductory free round or a bot attempt. It goes away when play starts and is not shown for a room with friends. In the last ten seconds, the clock pulses red once per second (steady red with Reduce Motion), with quiet ticks from the start of play and a stronger alternating pulse in the last ten seconds on supported iPhones when Game event haptics are on. Prep is silent. The preparation clock stays prominent. During play the clock becomes a narrow full-width strip below the Factory balance, leaving the whole row underneath to the objective and scores. The score sits beside its goal, and the tap meter sits immediately above the Factory controls. During a live match the scoreboard ranks all seats by full score, gives ties the same place, and highlights your row. Departed players remain listed but unranked. Older hosts show only the best opponent as a fallback. Solo Practice does not show standings. Unaffordable buttons are disabled, and only successful moves spend taps.

**🏁 Factory** (`FactoryTab.jsx`): a legend (`● done N · ● ready N · ● locked N`, ready counts the
active one too), then a 5-column grid (`factory challenge tiles`) of one `<button>` tile per live
challenge in registry order (F1–F10 tier autobuyers, F11–F20 tier tickspeed, F21–F25 global). Tile =
`F<n>` + one status line: `✓<best>` (good), the target tag `getChallengeTag` (tier symbol, `⚙`-prefixed
for tickspeed, or the automation glyph 🌐⏩🧬🚀✦) when ready (warn border), `active` (warn fill), or
`🔒 P<unlock Purge>` (faded). Tile aria-label `"F<n> <Codename>, ready|completed|active"` (locked:
`"F<n>, locked"` — no codename), `aria-pressed` on the selected one. One detail panel
(`challenge F<n>`) under the grid shows the selected tile (default: the active challenge, else the
first ready one): full title + rule (or the unlock condition), then Start / Repeat (same aria-labels as
before) or the shared `ChallengeExitButton`.

After the cards: a `sprint rewards to claim` row (Save / Spend per unpaid booster reward, only while Ask applies) and a `sprint checkpoints` row (missed-day count + one Repair all · 📍 cost button, only while a repair is open).

**🏆 Sprints** (`ArenaPage/SprintsTab.jsx`): streak and Checkpoints, then ten read-only symbols for the latest ten closed UTC Dailies, with today shown once won. A pin marks the tenth win of each clean Daily block, when it awards one Checkpoint. A first Monthly win each period permanently adds 10 percentage points of Factory speed instead. Won, repaired, in-progress, missed and pre-streak days are distinguished by glyph and accessible label. The existing Checkpoint repair action sits by the row and repairs the active gap as a whole; misses older than ten UTC days are excluded, and ten consecutive misses end the streak and remove the repair offer. Below it, one overview tile each for Daily, Weekly and Monthly. Each tile shows cadence, duration, the next UTC reset, and a short, spoiler-free title and hook from the existing seeded objective. A worker produces previews away from the UI thread; the cadence's usual play style is shown if no preview is ready. Run progress, results and eligible rewards keep their existing tiles and actions, including the Monthly replay confirmation and the one-time Open pulse.

**Open** shows the full objective, Conditions and three automation groups on the same pre-start sheet. Tier groups are fixed at five buttons per row, and global controls use two columns. Green means the automation is enabled; an outlined button is editable but paused; a dashed button with a lock stays manual because the run does not grant that automation. Seeded starting settings are correct for each run; edits are applied atomically when **Start** is pressed, with no timer or progress beforehand, and are discarded when the sheet closes or the UTC period changes. Existing Auto-pause, reward, Restart and Forfeit paths are unchanged.

Inside the run, **Back** stays visible; the pinned objective and timer open the existing popover. The popover shares the same Conditions and automation grid, with edits applied immediately to that run and the existing Details entry still available. Preferences can also be edited from Details while paused, without advancing the run. Keyboard focus returns to the trigger when closed.

### Firmware → Automation (#1140)

See the 🤖 Automation bullet above: one-line global rows, a headed tier table with inline challenge chips /
upgrades, then a tile grid once fully upgraded; Compute autobuyers as tiles.

### Factory feature cards (#1137)

Two stacked `SpeedCardsRow` groups of full-width rows: `global accelerate panel` then `restage panel` (`RestageCard`, violet edge) above
`TierList`, `scale up panel` then `overclock panel` below it. Each group renders only its revealed cards. The PP strip (`purge points display`) stays, since it doubles as the Purge button.

### Settings + Milestones (#1143)

**Settings** is a grouped list (`SettingsGroup`/`SettingsItem` in `SettingsPage/index.jsx`): uppercase captions (Saved Progress · Display · Feedback · Game Tools · Purchases · About, then Reset & erase) over inset groups. Each `SettingsItem` is a one-line `button` (`"<name> settings"`, `aria-expanded`):
icon tile · name · key value (Supporter `Free`/`Unlocked`, Game slots = active slot name, System
log / Task Manager `Locked` until Supporter) · `›`. Tapping expands the existing section (`supporter pack section`,
`game slots section`, …, `danger zone`) in place; the section's own h2 is visually hidden. Cloud
backup appears under Saved Progress when configured. Restore purchases is a plain button in the dedicated Purchases group (only when store actions are available). Theme is an inline System / Light / Dark control
(`theme preference`). Tests expand every entry via `expandSettingsSections()` in `App.test.jsx`.

**Milestones** (`MilestonesPage`, Progress → `open milestones`, renamed back from Releases): one card with a
vertical timeline (`milestones category`), one dot per milestone (aria-label `"<name> milestone reached|not yet
reached"`, no version numbers), then one `reboot status` line: `⏻ N Reboots · N Kernels ·` eligibility badge.

### Stats page

`StatsPage` (page id `'stats'`, direct bottom destination; gate-exempt). Title, then a 2-column (4 at ≥640px) grid of raised hero
tiles (icon, big display-font value, muted label: Play time, Purges (lifetime; Pings before the first Purge), Stars,
Bonus = Purge × playtime × star factors only — not total production). Below, one `StatCard` per `getStatsSections` entry with a 3px left border in the section's `tone`
colour, an uppercase name button (▾/▸ + icon; the only toggle, open by default) and a 2-column (3 at ≥640px) `dl` grid
of sunken tiles; tiles with `progress` (0–1) add a 4px bar in the tone colour; `wide` tiles span the row as a
label-left / value-right line (Bonus multiplier). Visibility: Time, Foundry, Bonuses always; Factory once
`intro.mainGameUnlocked` (its Accelerate / Scale Ups / Overclock rows only once each is reached; To Googol reads
To goal inside a challenge, via `getPurgeGoalBits`); Purge and Challenges after the first Purge (the Challenges card also holds Sprint stats); Compute once `computeFlops.pageUnlocked`; Reboot
after the first Reboot. Optional rows (This Purge, Challenge run, Last award, Hands-free Purges, Purge/Playtime bonus)
appear only when meaningful. Recent Prestiges is collapsed by default and shows up to 10 completed Purges and
Reboots together, newest first. Purge durations use the current Factory cycle clock, including credited offline game time;
Reboot durations use active play since the previous Reboot (or since starting the first save). Legacy Purge records
without a duration display “Not recorded.” Restarts, challenge repeats without a Purge award, and soft resets are not entries.

### Foundry open pool (#1142)

Only the open pool's disk area and its lake's buffer changed: every `DiskArrayRow` / lake disk row is a
labelled row (size once, with unit, then an unlabeled strip; read cache above its disks, write cache above
the disks it fills), cache blocks are thin flat rectangles, disks are ≤`2rem` accent-tinted circles, and the
lake's buffer / transfer pills became a caption over a full-width `ThinProgressBar` (the lake header keeps
its thin bar when expanded). Headers, collapsed pools, Data Stream, Provision Disk and Reformat are unchanged.

### Power merge chain (#1141)

Expanded Foundry Power displays its automatic Charger status at the right of the tier heading:
eight input symbols (empty slots greyed out), an arrow to the output symbol, a countdown during the merge, `⏸` for paused and `⊘` when the
destination is full. Its ten held-unit segments remain full-width and are not merge slots. On iPhone the
Pool, Lake and Cells titles each toggle only their own section. Opening another tier closes the previous tier’s sections. iPad’s selected tier still shows all three sections expanded.

See the "Once unlocked" bullet under **Power page**: nodes with held-count dots and their Charger on the
header line, 8→1 / ⚡ Charge on a dashed connector to the next tier, presets only on the selected node.
