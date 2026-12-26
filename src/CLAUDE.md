# src/CLAUDE.md

Auto-loaded when a session reads files under `src/`; the root `CLAUDE.md` points here. Same rules as the root:
**current behavior only**, terse, detail in the `docs/*_REFERENCE.md` it names, update this file (and `AGENTS.md`'s
condensed copy) in the same commit as any code change it describes. Sessions outside `src/` that need a game rule
(designer specs, economy-touching issues, docs sync) must read this file explicitly.

## Architecture — page renderers

Continues the root `CLAUDE.md`'s "Architecture" (layers 1–2: `engine.js`, `useIncrementalGame.js`).

3. **`MainPage/index.jsx`** — a pure renderer driven by `TIER_DEFINITIONS` and the hook's `state`
   (a `game` prop from `App.jsx`, not its own `useIncrementalGame()` call). Renders each unlocked tier
   as one compact grid row — live controls, numbers, status text only; destinations live in `App.jsx`'s
   shared `AppNav` (Byte Factory is this page), so no page-to-page open-* links. Styled definitions
   live in `MainPage/styles.js`; `MainPage/balancesLayout.js` holds the pinned balances' notch-shoulder
   detection and the scrolled-by-default opening position (from 10 Purges). The Factory mission meter counts visible tiers, starting with KB;
   per-level purchase progress stays on the tier controls. Layout: `docs/MAINPAGE_REFERENCE.md`.
4. **`ByteFoundryPage/index.jsx`** — the tap screen, a pure renderer taking `{ game, focusNonce }`; how a
   save's first Prestige cycle earns its first Kilobytes. A mandatory gate while `intro.mainGameUnlocked`
   is false (AppNav omits Factory; utilities stay), permanently latched true the instant Storage's
   capacity threshold ("1 KB") is crossed (`latchMainGameUnlocked`/`isStorageUnlocked`) — one-time-ever,
   never resets. The Data Stream Ping button disappears at Compile; pool Ping remains available.
   With Ping inactive, Data Stream and pool balances move below the title and speed in panes up to
   440 px wide. While Ping is active, the compact balance stays on the title row.
   Shows Data Stream (shared Compile/Bitrate/Capacity + Provision Disk in its own card) then one `PoolCard`
   per VISIBLE pool (`getVisibleStoragePoolCount`: PURE Capacity-based, independent of
   `isStoragePoolUnlocked`/`getUnlockedStoragePoolCount`, which stay disk-build-only — "Pool liveness"
   below); each pool embeds its `DiskArrayRow`s and `DataLakePanel` (`bare`, `tierIndex={poolIndex}`).
   Disk Fill is automatic. Every action is gated by the forced priority order except Data Lake Booster
   purchases, its capacity Upgrade, and Upgrade Capacity / Bitrate. Pool/staging/Bandwidth/Provision
   Disk/queue detail: **`docs/FOUNDRY_MECHANICS_REFERENCE.md`**; layout: `docs/MAINPAGE_REFERENCE.md`;
   formulas: `docs/ECONOMY_REFERENCE.md`; components: `docs/COMPONENTS_REFERENCE.md`.
4a. **`StoragePage/index.jsx`** — thin reusable every-size DiskArrayRow list (ascending, via
   `getDiskSizesToShow`), NOT the Provision Disk button (stays on ByteFoundryPage). Takes `{ game }`. Primary UI
   path is Foundry's continuous sections; kept for reuse/tests. Pure renderer.
4b. **`ComputePage/index.jsx`** — Foundry **Power** screen (page id `'boosters'`; player label only), `{ game }`; reached
   via AppNav once `isComputeCoreConversionUnlocked`. Hosts the nine-boundary merge chain (Cell → Battery → … → Fusion,
   "Charge up"/"Auto-charge"; ⚡ Charge button = 1 unit/s top→bottom row then instant 8→1, `startComputeCharge`/`tickComputeCharges`) behind a later one-time `intro.computeMergePageUnlocked` reveal. "Compute" names the
   page/feature only — entities drop the word in player-visible labels. Terse (icon-only controls,
   full sentence in `title`/`aria-label`; mechanic prose in the Manual). Top card = Boost timer bars per running multiplier lane
   (`intro.computeBoosts`: different multipliers run in parallel and add up; same multiplier queues behind the running boost, waiting ones strongest-tier-first; one row per same-tier group, Pop-or-Forfeit on the lane's last row, Stack on its first, per `boostType`, enforced in the engine too) (Auto Boost runs at login: with no Boost running, one token of the highest automated tier starts the shared Default Boost, `applyLoginAutoBoost`; the preset defaults to Eco and also applies when a Sprint reward's storage is full. The preset and Auto Boost/Auto-charge switches live on Firmware → Automation);
   then per-tier rows — the ONE selected tier shows the 3 Boost presets inline. Constants: `COMPUTE_ENTITY_CAP` 10,
   `COMPUTE_MERGE_RATIO` 8, `COMPUTE_MERGE_RESERVE_CAP` 8. A boundary's first 10 manual charges build its Charger
   (`intro.chargerUnlockProgress`, `getChargerUnlockProgress`) instead of the next tier; the 10th unlocks Auto-charge
   with no sacrifice (legacy sacrifice-10 kept only for saves already holding them). Entity rows reveal progressively: up to the highest tier held or charged into (Charger progress/Auto-charge) plus the next (no hidden-count line). Cells (`computeCores`) are bought from the matching Data Lake,
   not minted from Capacity. Detail: `docs/FOUNDRY_MECHANICS_REFERENCE.md`, `docs/MAINPAGE_REFERENCE.md`, `docs/DESIGN_HISTORY.md`.
4c. **`ComputeFlopsPage/index.jsx`** — PP **Compute (Flops)** screen (page id `'compute'`), `{ game }`; AppNav once
   `isComputeFlopsPageRevealed` (spendable PP ≥ 100, latched in `computeFlops.pageUnlocked`). Ten tiers Cores→Superclouds,
   outputs KFlops→QFlops (`COMPUTE_FLOPS_TIER_DEFINITIONS`; page keeps "Compute" + 🖥), PP-funded on the same 10³ ladder as Factory tiers, priced
   per-unit via `getCostEpochExponent` (not 8-buy blocks). Owned counts permanent across Prestige; per-cycle boost resets.
   Lists owned or affordable tiers plus one more; a tier's symbol opens its details in place (in the `SidePanel` on a wide landscape iPad). Pure renderer; spec: `docs/ECONOMY_REFERENCE.md` "PP Compute (Flops)".
5. **`InfoPage/index.jsx`** — the Manual (`{ game }`), every mechanic's evergreen explanation in
   short bullets/sub-headings. **Progressive reveal:** a topic appears once its layer is reached
   (`MANUAL_SECTION_REVEALS`, the achievement condition grammar via `isAchievementConditionMet`; always-visible topics hold back bullets about later mechanics),
   every topic starts collapsed (heading = toggle) and long topics split into collapsed `ManualSub` sub-topics (formerly MainPage's click-to-expand `InfoDetails` disclosures —
   Overview, Prestige ladder, Byte Foundry, Storage, Power, Compute, Accelerate, Scale Up, Overclock,
   Tier Autobuyers, Milestones, Purge, Sleep mode, Achievements, Reboot). Numbers come from the same `engine.js`/`layers.js`
   constants as the game, so can't drift. The grouped index searches unlocked titles and aliases. On
   supported iOS devices, `useManualAssistant` sends the question with unlocked topic titles or reviewed
   excerpts to an on-device selector that returns only a choice; the app renders one excerpt and its source.
   Save epochs and mode changes invalidate answers; see `docs/MANUAL_ASSISTANT.md`. Header shows the app version (`v{version}` from `package.json` via build-time
   import) — the **only** in-app version surface. Reached via the persistent Manual utility control.
6. **`MilestonesPage/index.jsx`** — Milestones / Reboot status screen (autobuyer unlock
   milestones live once, on Firmware → Automation — not repeated here). A timeline with no version numbers:
   Compile, Storage Pools, Factory, Data Lake, Power, Purge, Compute, DeGoogoled, Reboot. Only reached entries
   are named, with one exception: the revealed Purge row is muted until performed. A fading dotted rail
   shows that undiscovered milestones remain. Reboots · Kernels appears only after a Reboot. Reached via AppNav → Progress → Milestones subtab (`page = 'milestones'`; Progress opens on Achievements); always
   reachable, including during the Foundry gate. `{ game }`. Pure renderer.
7. **`SettingsPage/index.jsx`** — always-reachable utilities via the persistent Settings control (`page = 'settings'`), laid out as a
    grouped list (`SettingsGroup`/`SettingsItem` in `index.jsx`: Saved Progress / Display / Feedback / Game Tools / Purchases / About, then Reset & erase; each `SettingsItem` row shows its
    key value and expands its section in place (in the `SidePanel` on a wide landscape iPad), aria-label `"<name> settings"`; Theme is an inline control; Style expands to the theme-style picker):
    Supporter pack (unlock code in normal web play, isolated dummy checkout only in active Dev Mode),
    Cloud save (`CloudSaveSection.jsx`, only when `CLOUD_SAVE_ENABLED`: sign-in, upload/download, Delete account and data),
    Back up progress (`ManualSaveSection.jsx`: copy/download only in the main game; credits `manualBackupComplete` via `prepareManualBackup`), and Tens Labs → Restore backup
    (active Sandbox only; Lab Access uses native Sandbox entitlement or web Supporter unlock; shared validation but writes only to active Sandbox storage), Restore purchases
    in its own Purchases group (`PurchaseAction.jsx` `kind="restore"`, only when IAP is on; other purchases sit beside their feature — Sandbox,
    Remove ads by the offline reward video, Fund/Sponsor tips in About, `ThemeShop.jsx` in Style), multi-slot saves in Saved Progress, and System log / Task Manager in Game Tools (still gated on
    `googolReached` / `storageUnlocked`), separate from Reboot on Hyperscale, Legal (`LegalSection.jsx`: Privacy Policy / Terms links, plus an Ad privacy options button when UMP requires it), and Reset & erase — Reset (full save wipe), **Restart current Purge** (`restartPurge`: Factory-cycle reset, no PP/count, active challenge restarts; hidden before the main game unlock, disabled while frozen) and **Reformat Byte Foundry** (Capacity /
    Storage rebuild with upgrades replayed up to prior highs; smaller Disk sizes re-provision for one buffer fill each.
    Power tiers with Auto-charge reset their held units/Cell purchases; manual tiers keep both. Charger unlocks, paid Boosts, Factory and Prestige stay). Takes `{ game, onReset,
    onResetByteFoundry, onRestartPurge, themePreference = 'system', onThemePreferenceChange, themeStyle = DEFAULT_THEME_STYLE, onThemeStyleChange, themeEntitlements, themePreview, onThemePreviewChange }` (`onReset`/
    `onResetByteFoundry`/`onRestartPurge` = confirm-guarded callbacks owned by `App.jsx`). Pure renderer
    aside from local form state.
7a. **`StatsPage/index.jsx`** — Stats screen (page id `'stats'`, direct AppNav destination, gate-exempt), `{ game }`. Pure renderer of
   `game/stats.js`: `getStatsOverview(state)` (4 hero tiles) and `getStatsSections(state)` (ordered cards `{ id, name, icon, tone,
   stats: [{ id, label, value, progress?, wide? }] }`; `tone` = a `theme.color` key). Factory / Purge / Compute / Reboot /
   Challenges cards (and Accelerate/Scale Ups/Overclock rows, the Purges hero tile — Pings before then) stay hidden until reached; each card collapses from its name. The Reset trends card (`ResetTrends.jsx`, after Factory once
   there is history) renders `getResetTrends(state)`: Restages grouped by Scale Up, Scale Ups by Overclock, Overclocks by Purge, from
   `era.resetTrends` (`game/resetTrends.js`, recorded by `withResetTrend` in `engine.js`). Layout and rules:
   `docs/MAINPAGE_REFERENCE.md` "Stats page".
7b. **`PerksPage/index.jsx`** — Firmware (page id `'perks'`), `{ game, tabletSinglePage }` (+ `ref` for `PageTabs` cycling); 🤖 Automation /
   ⏫ Upgrades / ✦ Prestige / ⏻ Kernels tabs. Automation shows owned controls and current intervals; Upgrades shows unlock requirements and speed purchases. An upgrade's name opens its details in place (in the `SidePanel`
   on a wide landscape iPad, on the Prestige and Kernels tabs only). Gates: root `CLAUDE.md` "Project".
7c. **`ChallengesPage/`** (`'challenges'`, `FactoryTab.jsx`) and **`ArenaPage/`** (`'arena'`, `SprintsTab.jsx`) — `{ game }`;
   🏁 Factory challenges and 🏆 Sprints ("Challenge mode"/"Daily challenges" below) share the Challenges group. Competitive Min It has its own Arena tab.
7d. **`AchievementsPage/index.jsx`** — `'achievements'` and, with the `darkWeb` prop, `'darkweb'` (secrets only, dark-web
   theme; shown once a secret is earned); `{ game, onOpenManual, tabletSinglePage }`, keyed by the state epoch. Gate-exempt. A row's details expand in place, or show in the `SidePanel` on a wide landscape iPad (not Dark web). "Achievements" below.
8. **`DevModePage/index.jsx`** — dev-build-only sandbox, see "Dev Mode". Reached via the internal-only Dev Mode utility control
   (`page = 'dev'`), gate-exempt like Settings/Milestones. Takes `{ game, onGuidePreview, tabletSinglePage }`; on a wide landscape iPad Variables sits in the `SidePanel`. Its `DevDock.jsx` (floating 🧪 Dev
   button over every other screen) and `DevControls.jsx` (one-tap buttons that press the real actions) ship only in dev builds too.

## Economy model

### Pool-local flushes

**Lake hierarchy (#1087):** each Data Lake is one permanent 1-unit buffer (`fillBits`) + ×1/×10/×100 disks and ×1,000/×10,000/×100,000 Tape Drives (`depositedUnits`, counts derived); pool input feeds the buffer, then timed `lakeTransfer`s move it into ×1 disks and consolidate 9 smaller disks of every denomination + a full buffer into the next size (Tape Drive sizes open after 1, 10 and 100 Flushes; each Flush still adds ×1,000 capacity). Boosters spend banked disks + a full buffer only; the collapsed lake shows `getDataLakeBoosterProgressPercent`. Detail: `docs/ECONOMY_REFERENCE.md` "Hierarchical lake disks".

Each Storage pool has an independent end-of-progression **flush** (`flushStoragePool`; formerly "reset"), offered only at 9/9/9 disks, with a
completely full Data Lake, when the next Booster costs more than the lake can hold. It empties only that
pool's disks, buffer, and lake (Booster state and prior reset rewards remain) and permanently adds 1,000
units of lake-only capacity. Lake speed is 10% of its pool's base Bandwidth, +10% additive per flush (`getDataLakeSpeedMultiplier`; 70% after 6; Reclamation III/IV add 5% each to every lake); flushes no longer change pool Bandwidth. After a flush the pool re-provisions its disks automatically and for
free, one at a time smallest-first, waiting for each to fill; while it rebuilds, later pools cannot
start new provisioning (already-active work may finish). Whenever all 9/9/9 disks are provisioned
(including before the first reset) — a status latched per lake (`boosterAuto`) for the whole Reboot cycle, surviving pool resets, Reformat Byte Foundry and Prestige — the lake's Booster control becomes a non-clickable cost label and
the lake auto-buys every affordable Booster until slots fill or the next cost exceeds capacity;
filling the lake at that wall enables the next reset. Pools never transfer or share resources through
this loop. Detail: `docs/ECONOMY_REFERENCE.md`'s "Pool-local reset loop" (now the flush loop).

### Achievements (epic #1046, basic slice)

State `achievements` (`earned`, lifetime `counters`) survives every reset but a full Reset; registry
`ACHIEVEMENT_GROUPS`/`ACHIEVEMENT_DEFINITIONS` in `layers.js`; `detectAchievements` runs after each tick/Ping;
`AchievementsPage` renders page ids `'achievements'` (Progress subtab) and `'darkweb'` (secret group, shown once a
secret is earned). Whole feature behind `ACHIEVEMENTS_FEATURE.enabled` (on in every build). Invariants:
every definition carries `group`, `name`, `short`, `shortBonus` (test-enforced; the reward-pending id list may
only shrink); every requirement/reward text fits one line (≤ 48 characters, test-enforced), nuance goes in
`details` (Manual only); reveal (`isAchievementRevealed`) is display-only and never spoils; **stars** and
**effects** (`getAchievementEffect`) are derived, never stored — each star adds `ACHIEVEMENT_STAR_PRODUCTION_BONUS`
(0.01, additive) via `getAchievementProductionMultiplier` in `tickGameCore`; Trial runs read effect bases;
secret achievements show distinct fictional reward text with no gameplay effect (test-enforced) and may read the
device clock; the hook's `achievementBaseline` epoch bumps on every wholesale state replacement (silent rebaseline,
toasts dropped); saves lacking `intro.bitrateGainLevel` load at full level 3. **Achievement design rule:**
earning an achievement through a challenge's modified rules is a valid strategy, and some achievements may even
be trivial in a challenge but extremely hard/impossible in the normal game — never mention or hint at this in
any player-facing text (trigger/bonus strings, Manual, toasts, changelog). Full mechanics (series, groups, row
anatomy, Reclamation/Bitrate gain/Level power/Overclock step rewards, secrets and their counters, effect kinds,
toasts, old-save load fixes): `docs/ECONOMY_REFERENCE.md` "Achievements" — read it before touching achievement code or UI.

### Screen density

Avoid large unused areas across TENS. Size short guides and confirmations to their actual
content; keep the surrounding game visible when it provides context. Give extra room to useful
game visuals, information or controls, not filler, redundant copy or oversized spacing.
Review changes on a narrow/short phone, a tall phone and a tablet. Preserve safe areas,
readable type, touch targets and space intentional to the gameplay.

### Guide screens (#1228)

`game/guides.js` shares `game/manualReveals.js` trigger conditions with the Manual. `App.jsx` queues
the active page's guide behind higher-priority overlays, including on split layouts. Each guide
requires all its steps and explicit acknowledgment. `guides: { seen, catalog, openingScene?, openingVersion? }` lives
in each save; copy changes don't replay acknowledged IDs. A fresh game starts with the single-screen
openingPrelude (shown before Ping). The one-bit reveal then hands off directly to the Foundry mission:
collect eight bits, Compile the generator, then grow the Data Stream. The previous multi-scene Last Bit
and the old Compile dialogs remain Dev Mode previews only;
existing story acknowledgments are kept as history. Power, Purge, and Reboot use full-screen
presentation. The Factory uses a content-sized dialog over the Foundry. These first-use controls
wait while a toast or Sleep notice has priority; the simulation is unchanged. Other live guides
stay in sheets. Old skips are ignored and legacy device marks are folded into older saves. Replay is not offered to players.
The Factory handoff shows only the disk route and offers one live KB purchase at its normal cost, or opens Factory without spending. The full disk/cache diagram remains in the Manual.
Dev Mode can preview a guide without recording an acknowledgment or spending. Ongoing help lives in the Manual.

### Daily challenges (epic #1062)

State `daily` survives every reset but a full Reset; logic in `src/game/dailyChallenges.js` (no function reads
the clock itself — callers pass `nowMs`). Three **Sprints** (player label, formerly Trials; code keeps
`daily`/`Trial`), one per cadence (`DAILY_FORMATS`): Daily 10 min (UTC
date), Weekly 1 h (ISO week, Monday start), Monthly 10 h; wins pay `DAILY_REWARDS` once per (period, format), no
Trial points. A run is an isolated Factory-only game on the real Factory page. Hard rules: the reference bot's
time must land in 5–9 min / 30–50 min / 5–8 h or the candidate is discarded; a definition reads nothing from the
main save; an untouched run does not reach the target; bump `DAILY_GENERATOR_VERSION` whenever generator data, the
reference bot, or engine behavior it simulates changes (an engine diff can silently invalidate every definition).
Behind `DAILY_CHALLENGES_FEATURE` + first Purge; UI = the Arena destination (`pages/ArenaPage`, page id
`'arena'`, `SprintsTab.jsx`); sweep: `scripts/simulate-daily-challenges.mjs`. Full mechanics
(rewards, streak/repair/Checkpoints, speed bonus, UI, old-save load fixes, deferred work): `docs/ECONOMY_REFERENCE.md` "Daily
challenges" — read it before touching Sprint code or UI.

**Sprint Auto-pause:** optional per Sprint, `daily.autoPause` = `{ [formatId]: true }` (all off by default; a legacy `true` loads as all three — `normalizeTrialAutoPause`; `isTrialAutoPauseOn(state, formatId)`, Switch in that Sprint's details sheet). A Sprint with it on receives play time only while its in-Trial Factory is visible, until the originating UTC reset. `syncDailyViewing` records `run.pausedAt`, and shifts the run clock forward by the exact paused time so partial simulation steps survive. Reload, app background and the other save in Sandbox are outside the Sprint. At reset a paused run resumes from the reset instant, even on offline catch-up, and `run.pauseLocked` disallows further pausing or restarting. Forfeiting an old run immediately frees its cadence for the new period. `setDailyAutoPause(formatId, enabled, viewedFormatId, nowMs)` changes one Sprint's setting without replaying paused time. The generator and reward rules are unchanged.

### Hackathon (epic #1374)

Weekly 10-level ladder, `src/game/hackathon.js` (pure, `nowMs` passed in), behind `HACKATHON_FEATURE` (off) + Sprints availability; state `hackathon` survives every reset but a full Reset. Everyone starts at level 0 (`getWeekMove`): an empty week drops to 0, a scoring week lifts 0 → 1 and keeps 1+ at ≥ 1. Seeded rivals sit behind `HACKATHON_RIVALS` (off, kept for later — maintainer); off, they score nothing, so any score at 1+ ranks 1st and moves up. One problem per UTC day (the Daily Sprint generator in the `'hackathon'` seed namespace, `getHackathonProblem`), playable only that day (no catch-up; `seenDay`/`settledAt` are high-water marks against a clock set back), 11 − level attempts, best counts; Practice from level 8. Runs use the shared tracked-run stepper in `dailyChallenges.js`; `tickHackathon(nowMs)` (hook, every second) joins, advances/ends and settles. **Hard rules:** every start (attempt or Practice) needs a fresh host time sync (`services/timeSync`, `hasFreshTimeSync`, used up by any start, even a refused one), and the hook ticks/plays/finishes only on host time from a sync this session (re-sync on a >5 s device-clock jump); `actions.hackathonStart` is async, first requires the native provider account (Apple Game Center or Google Play Games) (`ensureArenaAccount`, else `'account_required'`; Sprints need no account), and drops a start whose save changed while waiting (`'save_changed'`). Browser/PWA builds (including Dev Mode) reject starts with `'platform_unavailable'` and never sync, tick, play, finish or report Hackathon. Retained native records stay intact; solo Sprints continue. Results go to `services/gameServices` when `GAME_SERVICES_ENABLED` (off; `docs/NATIVE_APPS_REFERENCE.md`). Hook actions `hackathonStart`/`hackathonPlay`/`hackathonFinish`. Rewards and the Arena tab are not built yet. Bands, scoring, rivals, sync gaps, state shape: `docs/ECONOMY_REFERENCE.md` "Hackathon ladder" — read it before touching Hackathon code.

### Tiers, Prestige, Reboot (Era ascension)

**Player label ↔ code (issue #988; code identifiers never renamed):** Power = page id `'boosters'`; Cell → Fusion = `computeCores` → `computeMegacomputers` (merge verbs "Charge up"/"Auto-charge"); Cores → Superclouds = `flop01`–`flop10` (outputs KFlops → QFlops); Accelerate = `globalTickspeed*`/`speedUp`; Charger = a tier's 8-slot reserve row (bottom row, `getComputeReserveHeld`); Turbo/Balanced/Eco = presets `burst`/`standard`/`sustain`; Bitrate = Data Stream Speed; Bandwidth = pool speed; Staging = pool buffer; Compile = Combine; Ping = tap; Flush Pool = pool reset; Disk full = Purge-threshold overlay headline; Overflow mode = `isOverflowModeUnlocked`; Firmware Upgrades (page title; AppNav label **Upgrades**) = page id `'perks'`/`PerksPage`; Compression = `prestigeDoublePpLevel`; Reboot = `era`/`eraGame` (Era ascension); Kernels = `eons`; Kernel Amplifier = `eonAmplifier*`; Reformat (Byte Foundry) = `resetByteFoundry`; Milestones = page id `'milestones'` (renamed back from Releases, #1143); System log = `prestigeMuseum`; Task Manager = Ops dashboard (`opsSamples`); Back up progress = copy/download export in the main game (file/paste restore only in Tens Labs inside Sandbox); Sleep mode = offline progress; Manual = page id `'info'`.

**Terminology:** "Prestige" is the umbrella term for every reset-for-rewards (Purge, Reboot,
Reformat Byte Foundry, pool resets); the Factory reset at 1 Googol Bytes is **Purge** (formerly the name Reboot, now the Era-ascension layer) and
PP reads **Purge Points**; the global tickspeed track is **Accelerate** (formerly Clock Speed/Speed Up/Latency). The Purge
rename is carried through the code too (#987): `state.purge`, `purgeGame`,
`PURGE_THRESHOLD`, `autoPurge`, automation keys `'speedUp'`/`'purge'` — while Prestige-Point,
Compression, speed-bonus, `prestigeMuseum` identifiers keep `prestige`. Pre-rename
save keys (`prestige`/`reboot` → `purge`, etc.) are renamed on load by `save-migration/migrateToV3`.

There are 10 tiers, ids `tier01` through `tier10` (`TIER_DEFINITIONS` in `src/game/layers.js`), with
display names `Kilobytes` through `Quettabytes`. Every tier is bought directly with the base currency
(`MONEY_ID = 'base'`, display name "Bits") and, once owned, produces the tier immediately below it,
cascading down the ladder; `tier01` (Kilobytes) is the special case where cost is still Bits but
production is a whole-Byte amount (`BYTES_ID = 'bytes'`, displayed as `B`) credited to Bits at
`BITS_PER_BYTE` (8) per Byte. A tier's per-level cost is `getTierCost` = `baseCost × 10^(getTierCostExponent − 1)`: exponent 1, 2, 3 for the first three levels on every tier, then +spacing per level, where spacing starts at tierNumber (tier01 1 … tier10 10) and grows by 1 after every `TIER_COST_SPACING_GROWTH_LEVELS` (10) levels at the same spacing. **Bytes and Bits are ONE pool** (`resources.base`) — there is no separate
Bytes balance; 8 Bits = 1 Byte everywhere (see `docs/DESIGN_HISTORY.md`). **Accelerate** (the global
tickspeed multiplier on MainPage, formerly "Clock Speed"/"Latency"/"Tickspeed"; code: `globalTickspeed*`, automation key `speedUp`) is paid from that Bits balance —
normal Factory reveals it at **1,000 B (8,000 bits)** and keeps it revealed through resets.
Its starting price is **1,000 B**, reduced permanently to **10 B** by Megahertz myth (buy level 10).
Each additional level costs 10× the previous one on the current ladder and compounds the same
Overclock-scaled 1% step. Isolated challenges use their existing reveal and pricing.
Reaching Money ≥ `PURGE_THRESHOLD` (`GOOGOL * BITS_PER_BYTE` = 8e100 — "1 Googol Bytes," in Bits
since a Byte is 8 Bits) freezes the economy except for Prestige — unless `isOverflowModeUnlocked(state)`
is true (permanent `purge.unboundedUnlocked` latch; unlocked once Auto-Prestige's interval is upgraded to
`OVERFLOW_MODE_MAX_INTERVAL_SECONDS` (1 s) or less, carried through Reboot), in which case production
continues and Prestige is optional (see `isProductionFrozen`). **Reboot** (`eraGame`) is a separate voluntary meta-prestige at **1 Googol unspent PP**
(`ERA_ELIGIBILITY_PP`): it awards **Kernels** (`10^eonAmplifierLevel`, 1 base),
increments `era.count`, resets the full Foundry (generator upgrades, Disks, Data Lakes, compute ladder
entities, Memory/gate) plus the ordinary Factory cycle (`purge.points`/`count`/`prestigeDoublePpLevel`
→ 0, `computeFlops.owned` → 0, `cumulativeBoost` fresh), while keeping automation unlocks/pause flags
(except Compression level), tier/tickspeed autobuyer milestone objects, `purge.unboundedUnlocked`,
System log, hyperscalers, Kernel upgrade levels, Flops autobuyer unlock flags, and page latches. Reboot *N*
free-unlocks the *N*th Flops tier's autobuyer (Cores (KFlops) at Reboot 1, …). Hyperscalers (bought with Kernels on Systems → Hyperscale, #414, with Hyperscaler efficiency, Kernel amplifier and Auto Hyperscaler) accrue
+0.01%/s each into every Factory tier's per-cycle Flops `cumulativeBoost` (`tickComputeFlops`). Full detail:
`docs/ECONOMY_REFERENCE.md`'s "Reboot and Kernels". Prestige (Purge) Points are awarded by
`getPrestigePointsAwarded`: `floor(powers / powersPerPp) × ppPerPower` over the money's ACTUAL powers of ten (100 at Googol, unbounded only in
Overflow mode; `PRESTIGE_POWERS_PER_PP_BASE` 64 → 100/64 = 1 PP, 100/32 = 3 after one Compression), scaled by permanent Compression
upgrades (`prestigeDoublePpLevel` — each halves powers-per-PP until 1, then doubles PP-per-power; cost
`10^(level+1)` PP). Production speed bonus (`getPrestigeProductionMultiplier`) is a one-time 1 PP purchase
(`buyPrestigeSpeedBonus`/`prestigeSpeedBonusUnlocked`; introduced in the Firmware guide) giving
×`(1 + 0.1 × Purge count)` (×1.1 at 1, ×2 at 10, ×11 at 100, ×101 at 1,000); see `docs/ECONOMY_REFERENCE.md`. `GOOGOL` (1e100) is still exported and used by the exponent-based formulas
(`getMoneyExponent`/`getPurgePercent`) — only the live freeze/Prestige trigger moved to
`PURGE_THRESHOLD`; see `docs/DESIGN_HISTORY.md` for why. MainPage's headline balance (`MoneyHero`) switches from Bits to whole Bytes once the balance reaches
8000 Bits (`formatMoneyBalance`, `MONEY_BYTES_DISPLAY_THRESHOLD`); a small Bits subline then shows
the exact `formatCurrency` amount (absolutely positioned in the existing gap — adds no height; hidden while `balancesCompressed`). Every other `formatCurrency` call
(costs, production) keeps reading in Bits.

**Challenge mode (epic #1037; engine #1038 + UI #1039: Challenges page 🏁 Factory tab, inline start on Global Automation rows, `ChallengeBanner` atop Factory):** state `challenges` (`active`, `activeSeconds`, `completed`, `bestSeconds`, `enteredCount`, `exitedCount`); registry `CHALLENGE_DEFINITIONS` + the `LIVE_CHALLENGE_IDS` rollout Set (F1–F25 live; tier rules are `effect`-keyed with run-scoped `challenges.run`) in `layers.js`; `enterChallenge`/`exitChallenge`/`getPurgeGoalBits`/`autoCompleteChallenges` in `engine.js` gate the three speed-upgrade buyers on completion. A challenge unlocks at `CHALLENGE_UNLOCK_PURGE_MULTIPLIER` (5) × its automation's unlock Purge (`getChallengeUnlockPurges`); tier autobuyers unlock at Purge n, tier tickspeed autobuyers at n + 10. Definitions may also carry run-wide `levers` (`production`, `clockSpeedPower`, `scaleUpPower`, `costMultiplier`; read via `getChallengeLever`, active only inside the challenge); F5 Hard Refresh clears owned Petabytes every 10 seconds of challenge time; F9 Bit Rot's corruption also falls with unlocked Foundry disk sizes (unadvertised). Balance bands + per-challenge values: `docs/ECONOMY_REFERENCE.md` "Challenge mode"; sim: `scripts/simulate-challenges.mjs`.

Factory Challenge unlock notice: compares live available IDs against the pre-catch-up baseline for the loaded save. Newly available challenges are grouped into a non-modal, dismissible notice; View Challenges opens the list, not a run. Existing unlocks do not backfill on launch.

Entering a Challenge saves the ordinary Factory's cycle-local fields and active paid Power lanes in `challenges.pausedFactory`; they do not advance until exit or completion. A first win still awards PP, counts as a Purge, and unlocks the usual automation upgrades; a repeat only keeps challenge results. Foundry inventory, career achievements and global automation preferences stay shared. Reboot clears the active challenge and paused run. A regular manual or Auto-Purge keeps the current Power lanes, queue and countdown; existing Reboot/Reformat policies are unchanged.

### Byte Foundry

Bytes are produced entirely by the **Byte Foundry** (`ByteFoundryPage`), a tap-to-earn screen every fresh
save passes through once before the main game — a ONE-TIME-EVER gate (`latchMainGameUnlocked`/
`intro.mainGameUnlocked`) gone permanently across every Prestige and Reboot once Storage's
capacity threshold is reached. Pinging fills the **Data Stream** (Buffer-capped) which Compile turns into
a permanent Byte generator; **Upgrade Capacity** / **Upgrade Bitrate** grow it one at a time
(`queueIntroSpeedUpgrade`, `tickCapacityUpgradeDrain`; sit OUTSIDE the forced priority order). Displayed
Speed is derived (`getDataStreamSpeedBytesPerSecond`, exponent `getDataStreamSpeedExponent`);
the exponent starts at 0.5, climbs by 10% toward 1.0 at each pool boundary and by 10% toward
its next pool within an array (1% by default; Reclamation I/II raise that plain step to 2%/3%); a pool's first two Flush Pool
actions upgrade that pool's two array steps to 10% toward 1.0 (`getDataStreamSpeedExponent`; details in `docs/ECONOMY_REFERENCE.md`). Reboot keeps the generator and
gate latch but resets Capacity (`buildEraIntroReset`). Recurring actions follow a **forced priority
order** Disk Fill > Provision Disk (Compute Boosts are exempt — a held token always activates; a lower one is disabled, in UI and engine, while a
higher one is available; Provision Disk outranks Compute only while ARMED — `isProvisionDiskInProgress`). An always-on auto-convert (`convertIntroBitsToKilobytes`/`tickIntroAutoInvest`)
turns Data Stream bits into free `tier01` units. Generator, Disks, Data Lakes, and every compute-ladder
entity (Cell → … → Fusion) are PERMANENT across real Prestige; only tier01's purchase-block
progress resets per cycle (the Data Stream balance is kept). Nothing here ever fully freezes.

**Hard rules (full text and the rest of the Foundry mechanics: `docs/FOUNDRY_MECHANICS_REFERENCE.md`):**
- **Foundry fill speed** (`foundryFillCurve.js`): 1× through KB, then selectable in 1× steps up to the live pool count.
  The selected speed and its reciprocal are the empty and full endpoints of the log-linear primary fill.
  From MB onward, tap the Data Stream title to reveal the slider. An expanded pool can set a local
  speed or follow the Data Stream. Both use the same 10-hour base cooldown, reducible by three
  achievements earned through ordinary Staging fills, disk
  funding, and slider changes. Before Compile, each Data Stream Ping adds one bit. Compile takes over
  with passive production; successful pool Pings count for Ping achievements. Capacity and Bitrate use
  first-run costs until the permanent 1 KB unlock. See the Foundry and economy references.
  Build Disk (engine: provision) appears at KB. **Tap bonuses speed both refills and consumers** ×(1 + bonus%),
  decaying 1%/s. Existing Data Stream bonuses can still affect production and upgrade drains until they expire; pool ping →
  Provision Disk draw, read-cache flush, write-cache merges, lower-size rebuild, Data Lake drain (`getPoolTapMultiplier`).
- **First Factory run:** until the first Scale Up, Kilobytes make ×`FIRST_RUN_PRODUCTION_MULTIPLIER` (`isFirstFactoryRun`; apply it wherever tier01 output is computed or previewed) and, there and in the opening, Upgrade Capacity waits for Bitrate.
- **Capacity and Bitrate ladders (owner's rules):** every Capacity upgrade is ×10 and costs the current Capacity (`getNextIntroCapacity`). Each Bitrate upgrade doubles the speed (basis ×4) and costs the 125 series in SI; rates read in KiB/s. Loads snap old bases up too. Sizes read KB/MB. Loads snap old Capacities up (`snapCapacityBits`), never down.
  In the opening only, starting a Data Stream upgrade pours the stored bits in at once (`pourStoredBitsIntoUpgrade`).
  In the KB-pool phase a player-armed, runnable disk build takes up to half the stream from an upgrade bar. The first disk installs free
  (`installStarterDisk`) and unlocks the Factory.
- Non-binary (SI-clean/decade-power) transforms of Capacity are for storage-pool-scoped values only.
- **Pool liveness is Capacity-only**: a pool is live (visible, buffer/Bandwidth, read cache) once
  `intro.capacity` reaches `getPoolCapacityUnlockThresholdBits`, independent of disk builds
  (`getVisibleStoragePoolCount`). `isStoragePoolUnlocked`/`getUnlockedStoragePoolCount` stay
  disk-build-only and drive the disk ladder. Folding them into one primitive was tried and reverted.
- **Disks** (`provisionDisk`, `tickDiskAutoFill`, `tickDiskPull`, `tickDiskLevelOneCachePull`): ladder
  advances every `DISK_ARRAY_LADDER_CAP` (9) disks; Factory is funded **pull-based** from full disks,
  fully automatic (no click, no autobuyer gate). Disks/caches/builds are PERMANENT across Prestige.
  The pool's smallest size's read cache fills from its pool buffer as a timed 5× transfer (`CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER`). Every size above its pool's smallest fills DIRECTLY from the pool buffer by default — landing the instant it is funded, no write-cache flush stage (#1087) (pool fill
  order: read cache, then write caches smallest size first); clicking an empty disk expedites it
  (`expediteDiskFill`) — it jumps ahead of the other write caches for the pool buffer, consumes the smaller full
  disks of its pool it needs in parallel alongside that buffer, and lands the instant it is funded (`docs/ECONOMY_REFERENCE.md`).
  Stranded disks are never destroyed or swept into Bits; merges never cross a pool boundary.
- **Data Lakes** (`intro.dataLakes`): a lake fill waits for a full pool buffer only to START a Booster acquisition (`acquiring`, cleared on purchase; Boosters are paid with whole disks, exact change, never broken) and is never
  interrupted once under way (`isDataLakeDiskFillStartAllowed`). Booster control is "one click, one full fill-then-buy conversion,
  then stop" until the pool's era-long `boosterAuto` latch is set (then it auto-buys); `buyBooster` spends only banked lake units, outside the
  forced priority order; sub-sizes capped 9/9/9 (`DATA_LAKE_SUB_SIZE_DISK_CAPS`).
- **Display**: each disk/cache row states its size once with its unit (`1 Kb` cache, `1 KB` disks; cells
  unlabeled; disks are circles — squares reserved for SSDs); pool/lake CAPACITY in its fixed unit
  (`formatDiskSizeInPoolUnit`); buffer BALANCE self-sizes (`formatPoolBalance`).

**The above is a summary only.** The full mechanic reference — tap/combine/Speed loop, auto-convert, Storage's
build/auto-fill/redeem lifecycle, Power Cells/Batteries/Boost, every forced-priority-order predicate, cost/production
formulas, the growing purchase block size and level system, Prestige Points and every PP-funded
automation, per-tier and global tickspeed multipliers, the last tier's XP-funded tickspeed, Scale Up, Overclock,
Reset, the complete game state shape, and the engine function/constants tables — lives in
`docs/ECONOMY_REFERENCE.md`. Read it (and `docs/FOUNDRY_MECHANICS_REFERENCE.md` for Foundry/Storage/Lake/Power) before touching `src/game/engine.js`, `src/game/layers.js`,
`TIER_DEFINITIONS`, `ByteFoundryPage`/`StoragePage`/`ComputePage`, or any economy/prestige/tickspeed
constant or formula — and check `docs/DESIGN_HISTORY.md` first before changing a
formula/gate a past iteration may have tried and rejected (e.g. the `<=` vs. `===`
bank-redeemability check, the flat vs. dynamic transfer cost).

**Buy max mode** (unlocked by the `buyMaxRush` achievement "Click fast, buy max" — `BUY_MAX_RUSH_CLICKS` 10 clicks on the same button of ANY screen within `BUY_MAX_RUSH_WINDOW_MS` 1 s, no other button clicked between; automation never clicks so it never counts; `App.jsx` reports every real button click (capture-phase document listener, key = the button's DOM node) to the hook's `actions.recordButtonClick`, which uses the pure `recordRapidClick`, counter `maxRapidClicks` = the best run so far, shown as "Best: n/10" via `def.progressLabel`; ignored before `intro.mainGameUnlocked` and for key-repeat clicks; `isBuyMaxUnlocked` also honors the legacy PP-bought `buyMaxUnlocked` flag; toggled on Firmware → Prestige) — a per-device toggle
(`tens_buy_max_mode`, not game state) making each manual leveled purchase buy every affordable level:
`buyTierMaxLevels` for Factory tiers (FULL levels only; partial progress or an unaffordable full level
falls back to the ordinary single-level click) and `repeatPurchaseMax` for single-level ladders.
**Buy mode** (player labels Bytes = code `level`, default / Bits = code `single`; Firmware → Prestige → Purchasing, `components/BuyModeToggle`, per-device `tens_buy_unit_mode`, `buyUnitMode`/`setBuyUnitMode` on the hook): *Bytes* (default) = a manual Factory tier Buy fills up to the level boundary; *Bits* = exactly one unit per click (`buyTierQuantity(tierId, 1)`), overriding Buy max for that button only. Tier autobuyers follow it at the same interval (`AUTOBUYER_UNIT_BATCH` passed as `autobuyerBatchSize`): one unit per attempt (a level takes a whole block of attempts; speed-upgrade bulk levels are suspended); the hook reads `buyUnitModeRef` for every tick/catch-up call (`autobuyerBatchFor`).
For the hidden Buy mode achievement, the save-local `buyModesTried` counter is a two-bit mask (Bytes = 1, Bits = 2). Only explicit selections of the two visible modes set the bits; loading the device-local preference, switching saves, or repeatedly selecting one mode cannot complete it. Its reward is fictional, with no production effect or star.
Detail: `docs/ECONOMY_REFERENCE.md`'s "Buy max mode".

Scale Up uses persisted, run-scoped `scaleUpTierCounts`: each claim doubles the current target and all
earlier tiers, while the newly recorded successor begins at ×1. Requirements are based on the target
tier's **completed levels** (`purchaseLevels − 1`): each of the first ten Scale Ups requires 3 completed
levels on the last unlocked tier; repeated final-tier claims then require 6, 9, 12, …. Separately
(re-reveal): after a reset, a tier already unlocked by a previous Scale Up within the
same Overclock re-reveals when its predecessor reaches 2 completed levels (`purchaseLevels` 3).
The last tier's (QB) tickspeed may always spend down to 0; a 0 balance alone is never a stall. Manual Restage (Factory / Daily run) requires a last-tier purchase since the last reset (`hasPurchasedRestageTier`), with the button disabled until then. A subsequent Restage **clicked** at 0 QB bypasses the 0-owned guard used by Auto Restage, wipes every tier and Bits, and bumps lifetime `achievements.counters.emptyRestages`, which earns **Quetta broke** (`condition: counter emptyRestages ≥ 1`), and once earned the last tier is credited exactly 1 unit every `10/(1 + log10 completed levels)` s regardless of balance (`getLastTierLevelCreditIntervalSeconds`, `lastTierLevelCreditTimer`; `ECONOMY_REFERENCE`). Overclock keys off the **final** tier's completed levels: first available at 5, then dynamically at (the
completed-level count the previous Overclock was taken at) + `getOverclockRequirementStep` (4, minus 1 per Overclock step achievement, min 1) — `overclockLastClaimCompletedLevels`
(the single Overclock level; each claim replaces it, nothing is banked; the Accelerate step is ×1.1 per level),
not a fixed ladder (the Accelerate Overclock-scaled 1% step is under "Tiers, Prestige, Reboot" above).

For run times, time-to-prestige, or pacing/balance (e.g. how starting Prestige Points
affect a run's length), use the `simulate-run-times` skill
(`.claude/skills/simulate-run-times/SKILL.md`): it plays full runs with the real engine functions
rather than reasoning about formulas by hand. **Also re-run and publish** it whenever
a change can significantly affect ideal Foundry / prestige timings (economy constants
or formulas in `engine.js`/`layers.js`, Foundry/Disk/Compute/Capacity/tickspeed/autobuyer/
prestige rules, purchase-batch behavior, or the skill's own bot strategy). Publishing writes **one
new file per run** onto the stable orphan branch `ideal-run-strategy` via
`publish-strategy.sh` (`runs/<UTC-stamp>-<sha>.md` + `README.md` index) — never merge that branch
into `main`, and do not rename it with an agent/session suffix.

**Autobuyer Jump Start** (Firmware → Prestige, 20 PP): an enabled autobuyer on a tier with zero purchases buys one generator at its normal price on the first affordable update, even in level or bulk mode. The next buy starts a full normal interval. The unlock survives resets and saves, does not change production ticks, and is ignored in isolated runs.

**Scale Up Head Start** (Firmware → Prestige, 30 PP, ×10 per level, up to 30 billion PP, ten levels): `scaleUpHeadStartLevel` preserves the purchase across resets and reloads. Starts the next normal Factory ladder with that many Scale Ups already complete, advancing bonuses, tier records and the next target without simulated purchases. Applies after Purge, Overclock, Restart and Reboot; never inside challenges or when resuming a paused cycle. See `docs/ECONOMY_REFERENCE.md`.

**Cache Warm** (`CACHE_WARM_UNLOCK_COST` 20 PP, `cacheWarmUnlocked`): `applyCacheWarm` completes level 1 of `getCacheWarmTier` (tier of the highest Storage pool being filled — highest pool live by Capacity, `getVisibleStoragePoolCount`, disks or not; pool N ↔ tier N) free after every Purge/Scale Up/Overclock/Restart current Purge/Reboot, but not while restoring a paused Factory cycle (`ECONOMY_REFERENCE`). **Firmware → Prestige rows** are `UpgradeRow`s: name toggles the description, one short plain value line, usually `now → after` (`MAINPAGE_REFERENCE`).
**Jump the Queue** gates zero-owned tier autobuyer priority. Autobuyers start in KB → QB order.
Three distinct manual tier starts qualify when the chosen tier owns zero units and has an unlocked
autobuyer, and a lower tier owns units and has an enabled autobuyer that can afford its next
purchase in the current Buy mode; qualifying tiers persist as the lifetime `queueJumpTierMask`
counter. After earning it, KB → QB order applies separately to empty and already-owned tiers.
Isolated Daily runs keep their fixed zero-owned-first rule to preserve generated targets
(`docs/ECONOMY_REFERENCE.md`, Tier autobuyer order).

**Sleep mode cap:** offline progress simulates at most `getMaxOfflineSeconds(state)` = 4 h + 4 h per `sleepModeCapLevel` (0–5, PP costs `SLEEP_MODE_CAP_UPGRADE_COSTS` 4/40/400/4,000/40,000; `buySleepModeCapUpgrade`) up to 24 h. Detail: `docs/ECONOMY_REFERENCE.md` "Offline progress".

**Firmware reveal:** `isPerksPageRevealed` = `isChallengesPageRevealed` (first Purge / Reboot / a Power Auto-charge boundary) OR `isBuyMaxUnlocked`; Challenges keeps the narrower `isChallengesPageRevealed`. Inside `PerksPage` each tab/category shows only once usable (`hasPurged`, `isAnyAutoChargeUnlocked`, `buyMaxOwned`); the active tab falls back to the first visible one.

**Player-facing copy:** Use “progress,” “game,” or “backup” instead of “save” in the game UI, including accessibility labels, dialogs, guides, and Settings. Use specific action labels such as “Apply,” “Store,” or “Restore.” Use the same terms in the Manual and its answers. Explain technical details where useful without renaming things. Say “shown once” in ordinary onboarding; explain how independent Game slots work only where relevant. Internal keys, types, and persisted formats are not copy.

**Spoiler rule (standing, all player-facing text):** never name or hint at a layer the player has not reached — e.g. Flops and Kernels stay unknown until the Compute screen is revealed, and that screen stays unknown until its minimum PP. Gate by the same reveal conditions the nav uses (`isAchievementConditionMet` kinds such as `computeFlopsPageUnlocked`, `rebootReached`, `powerPageUnlocked`). Manual bullets in an earlier topic use the `seePower`/`seeFlops`/`seeReboot`/`seeLatePurge` flags in `InfoPage`; the Achievements page lists a group only once its `reveal` holds or one of its members is earned (so no group, achievement name, or star total leaks); "future layer" teasers are never written. Run this audit on every new text, toast, tooltip, achievement or Manual entry.

**Expand/collapse convention:** only a disclosure's name/label (pool title, tier label, Accelerate/Overclock
heading, money balance) toggles it — never the surrounding card/row, a chevron strip, or revealed content.
**No link styling:** it's a game — never underline (solid, dotted or on hover) just because something is
clickable; use `cursor: pointer` and a `:focus-visible` outline instead.
**Minimal UI text (standing rule, all future work):** game screens carry only the text strictly needed (labels, numbers, state). Explanations, rules, hints and flavor go in an expandable description (disclosure per the convention above, or the Manual) — never inline.
**Segmented choices** (pick-one controls like the Boost preset): full width, equal-width buttons with a text label beside the icon — never tiny icon-only squares (`docs/COMPONENTS_REFERENCE.md`).

## Source layout

Per-file roles under `src/` (root `CLAUDE.md` "Repo layout" is orientation only).

```
game/
  layers.js             ← TIER_DEFINITIONS + all game constants (single source of truth)
  engine.js             ← pure state functions (no React, no side effects); being split one domain per PR into
                          `engine/*.js` leaf modules (`core.js` primitives, `challenges.js` Challenge-rule helpers, `format.js` number/currency formatters, `tierCost.js` tier-cost primitives, `metaProgression.js` PP Flops / Era / Kernel shop) that
                          never import engine.js; engine.js re-exports their public names, so importers don't change
  navAttention.js       ← pure selectors for AppNav dots (green = routine, orange = real blocker; distinct pending manual actions count up to four;
                          enabled automation, queued work and Reformat replay stay quiet; Storage cues fold into Foundry)
  purgeDividend.js      ← pure Purge Dividend (Firmware, 10 levels; level 1 free at 16 lifetime Purges): shortest-Purge record and PP payout per interval ("Purge Dividend" in ECONOMY_REFERENCE)
  iCloudSyncCheckpoint.js ← legacy shared iCloud opt-in, read only for migration by always-on device backup (docs/ICLOUD_BACKUP.md)
  dailyChallenges.js    ← Sprints (Daily/Weekly/Monthly) logic ("Daily challenges")
  hackathon.js          ← Hackathon ladder engine (movement, rivals, ranking, weekly settlement, problem runs; "Hackathon")
  manualAssistant.js    ← Ask AI harness: reviewed Manual excerpt catalog, reveal-gated selection, bounded answers (docs/MANUAL_ASSISTANT.md)
  sandboxStorage.js     ← per-slot Sandbox fork persistence (localStorage; native `SandboxFile` plugin)
  guideDeviceStorage.js ← read the old device-guide record once when upgrading older save data
  guides.js             ← Guide screens (epic #1228): `GUIDE_DEFINITIONS`, selectors/mutations, back-fill; state `guides: { seen, catalog, openingScene? }`
  stats.js              ← Stats page selectors (`getStatsOverview`/`getStatsSections`/`getResetTrends`/`getProductionBonusFactors`), pure
  resetTrends.js        ← run history of Restage / Scale Up / Overclock (`recordReset`, `normalizeResetTrends`, `compareGroups`), pure
  challengeUi.js        ← pure player-facing helpers for Factory challenge mode (goal/readout formatting), shared
                          by Firmware and the Factory banner
  gameSession.js        ← React-free session helpers for the hook: `computeInitialGame`, `computeOfflineCatchUp`, `computeSandboxCatchUp`, `autobuyerBatchFor`, `BUY_QUANTITY`, `BACKGROUND_TICK_GAP_THRESHOLD_SECONDS`, `catchUpTrials`, `prepareLoadedTrialClock`
  useIncrementalGame.js ← React hook: engine ↔ useState + localStorage + tick timer
  storage.js            ← localStorage read/write; every load goes through save-migration/, then forward field
                          merge (`mergeState`); multi-slot saves + regular Supporter entitlement (web unlock
                          code), clearSaveSlot / clearAllSaveProgress (never revokes unlock), separately keyed
                          last-save timestamp for offline progress (slot 0 keeps legacy `tens_game_state` keys).
                          Owns Dev Mode's isolated `'dev'` slot and test Supporter entitlement ("Dev Mode").
  save-migration/       ← `adaptSaveForCurrentSchema(raw)` → current-compatible state or failure; runs on every
                          load (DESIGN_HISTORY.md "Save persistence")
watch/                  ← Apple Watch Min It engine: `minuteWatch.js` facade over game/minute*.js, `host.js` (global `TensMinute`
                          for QuickJS), `numberFormat.js` (en-US `Intl.NumberFormat` stand-in); bundled by scripts/build-watch-engine.mjs
components/             ← prop contracts/styling: docs/COMPONENTS_REFERENCE.md (Button, Money, StatCard, ...)
  AppNav                ← compact bar with fixed Systems / Firmware / Challenges / Progress / Arena labels and icons; reselect cycles unlocked views.
                          Per-page rail on wide screens. Attention dots via navAttention.js. Settings and Manual retain fixed utility anchors; optional Dev is out of compact flow and uses a reserved rail slot only in compiled Dev builds. The compact utility strip is transparent with individually themed 32px glyphs inside 44px hit targets.
  PageHeader            ← every page's header: `PageHeader` (centered display-font h1, `hidden` = SR-only, children =
                          subtitle lines), `PageTabs` (icon + label subtabs, Arrow/Home/End), `NestedPageContext` (nested
                          page title → SR-only h2); never hand-roll a page <h1>
  SidePanel             ← single-screen iPad main/side layout: `SidePanelLayout` + `useSidePanelItem` + `SidePanelTop` (expanding rows open in a
                          right-hand panel on a wide landscape iPad; in place otherwise). Used by SettingsPage, InfoPage, ArenaPage, ByteFoundryPage, ComputeFlopsPage, AchievementsPage, PerksPage, DevModePage
  AppMenu               ← compact full screen heading with decorative icon; wide "Progress" heading with PageTabs for Achievements / Milestones / Dark web.
  Button (`.jsx`)       ← semantic `variant` prop → theme tokens; deprecated raw `color` still supported
  DiskArrayRow          ← one Disk array's status `{ actions, size, state }`; only click = empty write-cache-size
                          disk → `actions.expediteDiskFill(size)`; shared by ByteFoundryPage and StoragePage (why standalone:
                          DESIGN_HISTORY.md)
  DataLakePanel         ← one Data Lake block `{ actions, state, bare, tierIndex }`, embedded per pool card
  AutoBoostPresetPicker ← full-width segmented Turbo / Balanced / Eco choice (Firmware → Power Automation)
  icons.js              ← shared glyphs (`COST_ICON` 🏷️ marks every cost)
  BoostBadge, BoostTimerBar, SpeedDetailsPopover, LeadIcon, Switch, Money, BuyMaxToggle (renders nothing until
  `isBuyMaxUnlocked`), ConfirmDialog, OfflineProgressNotice, StatCard, ChallengeBanner, ChallengeExitButton — see
  COMPONENTS_REFERENCE
  IncompatibleSaveNotice ← blocking overlay when a load cleared a pre-schema save; single **Start fresh** action;
                          rendered by `App.jsx` when `incompatibleSaveReason` is set
pages/                  ← StatsPage (direct destination), ChallengesPage (🏁 Factory challenges, no tabs until a second challenge type; shown with Firmware), ArenaPage (🏆 Sprints via `SprintsTab.jsx`, under Challenges; competitive Min It is Arena), AchievementsPage (Progress subtab), ByteFoundryPage, StoragePage, ComputePage, ComputeFlopsPage, MainPage, PerksPage,
                          InfoPage, MilestonesPage, SettingsPage, DevModePage (+ `stateFields.js`: pure
                          Variables-tree helpers; `DevDock.jsx`/`DevControls.jsx`: floating Dev controls) — roles in "Architecture — page renderers" above; layout in MAINPAGE_REFERENCE.
                          Page ids: `'foundry'` (also holds Storage), `'boosters'` (Power), `'compute'` (Flops),
                          `'game'` (Factory), `'perks'` (Firmware), `'challenges'`, `'arena'`, `'milestones'`, `'stats'`,
                          `'achievements'`, `'darkweb'` (AchievementsPage `darkWeb`), `'info'`, `'settings'`, `'dev'`
theme/                  ← tokens.js (design-token source of truth: per-mode color/shadow/tier-accent +
                          mode-independent space/radius/motion/breakpoints/font/type; `buildTheme(mode, style)`, `themes.{dark,light}`,
                          `THEME_STYLES` Tens (default)/Classic + the other game styles; list in THEMING_REFERENCE), game.js (`gameOnly`/`gamePanel` game-style chrome),
                          layout.js (pure layout classes + `media`), LayoutContext.jsx (`LayoutProvider`/`useLayoutClass`),
                          fonts.js (locally bundled Space Grotesk/Inter), contrast.js (WCAG utility), GlobalStyle.js,
                          index.jsx (`<ThemeProvider mode themeStyle>`) — THEMING_REFERENCE
services/               ← config.js (feature flags, AdMob/RevenueCat ids, `IAP_PRODUCTS`, `FREE_THEME_STYLES`/`PAID_THEME_STYLES`, policy URLs),
                          `IS_NATIVE_BUILD`; monetization/ (`MonetizationService`: `init`/`showRewarded`/`purchase`/`restore`/
                          `getEntitlements`/`subscribeEntitlements`/`getPrices`; entitlements add `adFree` (remove-ads, All themes or any
                          active subscription), `themeBundle`, `themes`; `useEntitlements()` hook, null until known; `noop.js` for web/flags off, `admobAdapter` + `rewardedAdCache` — one video
                          preloaded at init and after each show, refreshed past 55 min — `revenueCatAdapter`; composed by
                          `getMonetizationService()`), timeSync/ (`syncTime`: the host's `Date` header via an uncached HEAD — via `SITE_URL` through CapacitorHttp on supported native apps for Hackathon starts), gameServices/ (`reportHackathon`/`ensureArenaAccount`/`showHackathonLeaderboard` over the in-app `TensGameServices` plugin; no-op unless `GAME_SERVICES_ENABLED`), cloudSave/ (Firebase Auth email/password + Firestore `saves/{uid}`,
                          `deleteAccountAndData`: reauth → data → user), nativeShell.js (hide splash, init monetization),
                          themeShop.js (`THEMES_FOR_SALE` = native IAP builds only; `isThemeStyleUnlocked`, `resolveAppliedThemeStyle`);
                          iCloudBackup.js/useICloudDeviceBackup.js (always-on, independent iOS/iPadOS backups; manual source copy only; docs/ICLOUD_BACKUP.md)
App.jsx                 ← root; owns the single `useIncrementalGame()` call, wraps <ThemeProvider><GlobalStyle/>,
                          switches pages via local `page` useState (Firmware/Arena/Manual/Settings/Milestones/Stats/Achievements/Challenges/Compute (Flops) are `React.lazy` chunks under one `Suspense`; default `'game'`; legacy `'storage'` →
                          `'foundry'`) — not a router — plus shared `AppNav` and `AppMenu`. AppLayout renders the optional companion.
                          `showingFoundry = !GATE_EXEMPT_PAGES.has(page) && (!intro.mainGameUnlocked ||
                          page === 'foundry')`; `intro.mainGameUnlocked` is a permanent latch, so the gate exists
                          only on a save's very first cycle. Detail: MAINPAGE_REFERENCE "App.jsx routing and the Foundry gate"
index.jsx, reportWebVitals.js ← ReactDOM entry; optional web-vitals reporter (no-op, no callback)
```
