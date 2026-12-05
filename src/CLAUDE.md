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
   live in `MainPage/styles.js`. Layout: `docs/MAINPAGE_REFERENCE.md`.
4. **`ByteFoundryPage/index.jsx`** — the tap screen, a pure renderer taking `{ game, focusNonce }`; how a
   save's first Prestige cycle earns its first Kilobytes. A mandatory gate while `intro.mainGameUnlocked`
   is false (AppNav omits Factory; utilities stay), permanently latched true the instant Storage's
   capacity threshold ("1 KiB") is crossed (`latchMainGameUnlocked`/`isStorageUnlocked`) — one-time-ever,
   never resets. Once latched, the Data Stream tile itself is the tap target (`actions.tapIntroBit`).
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
   path is Foundry's continuous sections; kept for reuse/tests. Pure renderer ("engine re-validates, UI just
   mirrors it", like every page here).
4b. **`ComputePage/index.jsx`** — Foundry **Power** screen (page id `'boosters'`; player label only), `{ game }`; reached
   via AppNav once `isComputeCoreConversionUnlocked`. Hosts the nine-boundary merge chain (Cell → Battery → … → Fusion,
   "Charge up"/"Auto-charge"; ⚡ Charge button = 1 unit/s top→bottom row then instant 8→1, `startComputeCharge`/`tickComputeCharges`) behind a later one-time `intro.computeMergePageUnlocked` reveal. "Compute" names the
   page/feature only — entities drop the word in player-visible labels. Terse (icon-only controls,
   full sentence in `title`/`aria-label`; mechanic prose in the Manual). Top card = Boost timer bars per running multiplier lane
   (`intro.computeBoosts`: different multipliers run in parallel and add up; same multiplier queues behind the running boost, waiting ones strongest-tier-first; one row per same-tier group, Pop-or-Forfeit on the lane's last row, Stack on its first, per `boostType`, enforced in the engine too) (Auto Boost is automatic: one token per automated charge start, `autoBoostFromTier`; its Switch + preset, like Auto-charge's pause Switch `computeAutoChargeEnabled`, live on Firmware → Automation → Power Automation);
   then per-tier rows — the ONE selected tier shows the 3 Boost presets inline. Constants: `COMPUTE_ENTITY_CAP` 10,
   `COMPUTE_MERGE_RATIO` 8, `COMPUTE_MERGE_RESERVE_CAP` 8. A boundary's first 10 manual charges build its Charger
   (`intro.chargerUnlockProgress`, `getChargerUnlockProgress`) instead of the next tier; the 10th unlocks Auto-charge
   with no sacrifice (legacy sacrifice-10 kept only for saves already holding them). Entity rows reveal progressively: up to the highest tier held or charged into (Charger progress/Auto-charge) plus the next (no hidden-count line). Cells (`computeCores`) are bought from the matching Data Lake,
   not minted from Capacity. Detail: `docs/FOUNDRY_MECHANICS_REFERENCE.md`, `docs/MAINPAGE_REFERENCE.md`, `docs/DESIGN_HISTORY.md`.
4c. **`ComputeFlopsPage/index.jsx`** — PP **Compute (Flops)** screen (page id `'compute'`), `{ game }`; AppNav once
   `isComputeFlopsPageRevealed` (spendable PP ≥ 100, latched in `computeFlops.pageUnlocked`). Ten tiers Cores→Superclouds,
   outputs KFlops→QFlops (`COMPUTE_FLOPS_TIER_DEFINITIONS`; page keeps "Compute" + 🖥), PP-funded on the same 10³ ladder as Factory tiers, priced
   per-unit via `getCostEpochExponent` (not 8-buy blocks). Owned counts permanent across Prestige; per-cycle boost resets.
   Lists owned or affordable tiers plus one more. Pure renderer; spec: `docs/ECONOMY_REFERENCE.md` "PP Compute (Flops)".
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
   import) — the **only** in-app version surface. Reached via AppNav → Manual.
6. **`MilestonesPage/index.jsx`** — Milestones / Reboot status screen (autobuyer unlock
   milestones live once, on Firmware → Automation — not repeated here). A timeline with no version numbers:
   The first Kilobyte, Go Googol, Open Compute, DeGoogoled, First Reboot — reached ones plus the next; the Reboots · Kernels line only once Reboot is near (Overflow mode, eligibility or a Reboot). Reached via AppNav → Progress → Milestones subtab (`page = 'milestones'`; Progress opens on Achievements); always
   reachable, including during the Foundry gate. `{ game }`. Pure renderer.
7. **`SettingsPage/index.jsx`** — always-reachable utilities via the Settings destination in AppNav (`page = 'settings'`), laid out as a
    grouped list (`SettingsGroup`/`SettingsItem` in `index.jsx`: Game / Data / Display / Danger zone captions; each `SettingsItem` row shows its
    key value and expands its section in place, aria-label `"<name> settings"`; Theme is an inline control):
    Supporter pack (unlock code in normal web play, isolated dummy checkout only in active Dev Mode),
    Cloud save (`CloudSaveSection.jsx`, only when `CLOUD_SAVE_ENABLED`: sign-in, upload/download, Delete account and data), Backup / Restore
    (`ManualSaveSection.jsx`, always: copy/download/paste/file → `applyCloudSave`), Store
    (`StoreSection.jsx`, only when IAP is on), multi-slot saves, System log, Reboot
    (Reboots/Kernels display + confirm-guarded `actions.eraAscend()`), Appearance (theme preference), Task
    Manager (Reboot / System log / Task Manager rows hidden until `rebootReached` / `googolReached` / `storageUnlocked`), Legal (`LegalSection.jsx`: Privacy Policy / Terms links), and Danger zone — Reset (full save wipe), **Restart current Purge** (`restartPurge`: Factory-cycle reset, no PP/count, active challenge restarts; hidden before the main game unlock, disabled while frozen) and **Reformat Byte Foundry** (Capacity /
    Storage / Compute + upgrades wipe to scratch; Compile / Upgrade Capacity / Upgrade Bitrate
    convenience-auto up to prior highs; smaller Disk sizes re-provision with no provisioning cost (one buffer fill per disk); Factory + Prestige kept). Takes `{ game, onReset,
    onResetByteFoundry, onRestartPurge, themePreference = 'system', onThemePreferenceChange }` (`onReset`/
    `onResetByteFoundry`/`onRestartPurge` = confirm-guarded callbacks owned by `App.jsx`). Pure renderer
    aside from local form state.
7a. **`StatsPage/index.jsx`** — Stats screen (page id `'stats'`, direct AppNav destination, gate-exempt), `{ game }`. Pure renderer of
   `game/stats.js`: `getStatsOverview(state)` (4 hero tiles) and `getStatsSections(state)` (ordered cards `{ id, name, icon, tone,
   stats: [{ id, label, value, progress?, wide? }] }`; `tone` = a `theme.color` key). Factory / Purge / Compute / Reboot /
   Challenges cards (and Accelerate/Scale Ups/Overclock rows, the Purges hero tile — Pings before then) stay hidden until reached; each card collapses from its name. Layout:
   `docs/MAINPAGE_REFERENCE.md` "Stats page".
8. **`DevModePage/index.jsx`** — dev-build-only sandbox, see "Dev Mode". Reached via the Dev Mode destination in AppNav
   (`page = 'dev'`), gate-exempt like Settings/Milestones. Takes `{ game }`.

## Economy model

### Pool-local flushes

**Lake hierarchy (#1087):** each Data Lake is one permanent 1-unit buffer (`fillBits`) + ×1/×10/×100/×1000 disks (`depositedUnits`, counts derived); pool input feeds the buffer, then timed `lakeTransfer`s move it into ×1 disks and consolidate 9 smaller disks of every denomination + a full buffer into the next size (×1000 slots come only from Flush). Boosters spend banked disks + a full buffer only; the collapsed lake shows `getDataLakeBoosterProgressPercent`. Detail: `docs/ECONOMY_REFERENCE.md` "Hierarchical lake disks".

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

State `achievements` (`earned`, lifetime `counters.pings`) survives every reset but a full Reset; registry `ACHIEVEMENT_GROUPS`/`ACHIEVEMENT_DEFINITIONS` in `layers.js`; `detectAchievements` runs after each tick/Ping; `AchievementsPage` (page id `'achievements'`, Progress subtab) renders them. Rows show requirement progress (`getAchievementProgress(state, condition)` → `{ current, target }`, null for one-shot events (any threshold of 1) and for the `maxFirstOverclock` record counter) and the reward (`getAchievementReward(def)` = `bonus ?? shortBonus` or null — stars are not a listed reward, their production bonus is global; earned rewards turn `good`); collapsed rows/toasts use the short `short`/`shortBonus` text via `getAchievementShortRequirement`/`getAchievementShortReward`; the unlock toast shows the reward line. Ordered steps of one entity (`ACHIEVEMENT_SERIES`: Ping, Bitrate gain, Reclamation (5 levels: flush 1/3/6/8/all 10 distinct pools), tier First purchase, Accelerate, Level power, Overclock step) collapse into one leveled row — display-only, each step keeps its own id/earned flag/toast; the row's visible title is the latest earned step's witty `name` (else the first step's; the toggle's aria-label is `"<title>, <series> details"`, other aria-labels keep the series name) and every level line leads with its own `name`; flat segments (one per step: earned / next / later) sit as a short strip at the right of the title (or Next) line while collapsed and as a full-width bar under it while expanded (`SeriesSegments`); groups are cards (`StatCard`, like Firmware's categories) with the small-caps heading inside, rows split by hairlines; the heading shows the latest earned witty name (definition order), `n/m` and a small chevron on the right; the whole heading toggles the group (aria-label `"<group>[ · <latest>] · <n/m> group"`), open by default only while in progress (some but not all earned; fixed when the group is first shown, so a new unlock never opens or closes it; `App.jsx` keys the page by `achievementBaseline.epoch`, so a slot switch/import/reset/Dev Mode load starts fresh defaults) — untouched and finished groups start collapsed; a collapsed group with progress shows a thin `good` progress bar (earned/total) under its heading; a group that is a single series (Foundry/Reclamation, Level power, Overclock step) merges with it — the row has no title, its toggle reads `Next: <step>` (`All N levels` once done) with the short requirement on the line under it; the header is centered (title, then `n/m stars · +p%`) over a star bar; every row has one anatomy (`Line`): the bold name, then the short `◎` requirement (progress at its end: `· 3/10`, `· Best: 6/10`; `withProgress`) before completion, or the short `🎁` reward (`good` colour) after it (the requirement if it has no reward yet); tapping the name shows the long requirement (`getAchievementLongRequirement` = `trigger ?? short`) and the full reward (hanging indent under the symbol column); each row starts with a Settings-style status tile (`StatusTile`: ✓ earned — `role="img"` `done` —, 🔒 not revealed yet, ? hidden secret, ○ not yet; a merged series shows its levels reached; any series ✓ once done); the right slot holds the series segments; an expanded series lists every level as an identical tappable mini-row (`✓`/`○`/`🔒` + `n. name` + the same requirement-or-reward rule), a past level's reward is not repeated once a later earned level replaces it (`rewardReplaces`, e.g. Reclamation's Disk step; `isRewardSuperseded`) — stacking rewards stay, and a finished series counts identical ones (`Lake speed +5% ×2`), a reward shared by every level is stated once after the levels, and a finished series shows the rewards in force; every definition must carry `group`, `name`, `short` and `shortBonus` (`bonus` = optional full reward text, `trigger` = optional long requirement), enforced by a test whose list of reward-pending ids may only shrink; rows keep definition order — an earned row stays in place, marked ✓ (`role="img"`, aria-label `done`); counts read `n/m`, a finished series shows only its bar; an **Up next** card atop the page lists the 3 revealed, unearned, non-secret achievements with partial progress toward a target > 1, most complete first (`getUpNext`); long series (>4 levels, e.g. First purchase) list one short line per level. **Spoiler reveal** (`isAchievementRevealed(state, def)`, display-only): an unearned achievement whose `reveal` condition (its own, else its group's `ACHIEVEMENT_GROUPS[].reveal`; null = always) doesn't hold yet — or a series step whose previous step is unearned — shows its name only (also for hidden series levels and "Next:"), never its requirement/reward/progress (secret ones still read `???` for the name). Reveals latch (per-cycle facts OR-ed with the earned achievement via display-only kinds `anyOf`/`achievementEarned`); extra kinds `computeFlopsPageUnlocked`, `rebootReached` (Reboot, eligibility or Overflow mode). **Stars** (derived, never stored; `getAchievementGroupStars`/`getAchievementStars`): 1 per earned non-secret achievement + a completion bonus of 10% of the group's stars (rounded up) when every member is earned; total shown atop the page; a completed group's count adds its completion bonus (`+N star(s)`), no per-group star counts. Each star adds `ACHIEVEMENT_STAR_PRODUCTION_BONUS` (0.01) to production, additive: `getAchievementProductionMultiplier(state)` = 1 + 0.01 × stars, a factor in `tickGameCore`'s `multiplier` beside the Purge-count and playtime bonuses. `components/AchievementToasts` (mounted in `App.jsx`) toasts each newly earned id — 5 s visible once shown (8 s for secrets), 0.25 s stagger, max 5 at once, held while the tab is hidden, offline unlocks announced via the hook's `achievementBaseline` `{ epoch, earned }` (epoch bumps on every wholesale state replacement — slot switch, import, reset, Dev Mode — which rebaselines silently and drops queued toasts). Whole feature behind `ACHIEVEMENTS_FEATURE.enabled` (on in every build). The 5 Foundry **Reclamation** achievements (`reclaim1`–`5`, `RECLAMATION_POOL_THRESHOLDS`, condition `poolsCompacted`) — flushing 1/3/6/8/every distinct pools; rewards are `RECLAMATION_LEVEL_REWARDS` applied from `getReclamationLevel(intro)` (derived from `poolExponentBonuses`, so they apply at once and need only `intro`): I/II replace the 1% plain within-pool exponent step with 2%/3% (`getDataStreamSpeedExponent`; Flush-Pool-upgraded steps stay 10%), III/IV each add +0.05 to EVERY lake's speed multiplier (`getReclamationLakeSpeedBonus` in `getDataLakeSpeedMultiplier`); V (every pool, the grand reward) syncs Bitrate to Capacity (`isBitrateSyncedToCapacity`/`getSpeedBasisBits`): Speed derives from Capacity itself, `isSpeedUpgradeArmable` is false so Upgrade Bitrate disappears from the UI, and one Upgrade doubles both; an in-flight Bitrate bar is refunded when V is earned. `tickIntroProduction` credits whole bits only: while the rate is under `INTRO_BITS_CARRY_RATE_LIMIT` (100 bit/s) the fraction carries in `intro.bitsRemainder`, from it on it is discarded. **Bitrate gain** (`bitrateGain1`–`3`, group `firstSession`, condition `introCapacity` at 10/100/1000 B, `BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS`): Bitrate = Bytes^exponent × 2^`intro.bitrateGainLevel` bits/s (`getBitrateGainBits`); a brand-new save starts at level 0 (1 bit/s for 1 Byte), `detectAchievements` syncs the level monotonically (never lowers it), and saves lacking the field load at full level 3 (`storage.js` `mergeState`), so only new saves get the slow start. Without V the split Upgrade Capacity / Upgrade Bitrate stays the default. The per-pool Bitrate exponent upgrades are NOT achievements: Flush Pool itself sets `intro.poolExponentBonuses` (a pool's first two flushes upgrade its two within-pool steps; retained across Reformat/Purge/Reboot). Legacy `poolNNResetI/II` earned flags in old saves still backfill that map on load. **Quetta broke** is the first achievement bonus: it gates the last tier's per-level credit (see Scale Up paragraph below). **Level power** (`levelPower1`–`10`, group `levelPower`): completing that many levels on each tier (`getLevelPowerAchievementLevel`: 5 for tiers 1–5, then the tier number 6–10; condition `purchaseLevels ≥ N+1`) adds `LEVEL_POWER_ACHIEVEMENT_BONUS` (0.05) to the per-level production multiplier base, which starts at `PURCHASE_MILESTONE_MULTIPLIER_BASE` (1.0) and reaches 1.5 with all ten (`getLevelMultiplierBase(state)` feeds `getPurchaseMilestoneMultiplier(level, base)`). **Overclock step** (`overclockStep1`–`3`): Patient Overclock (first Overclock of a Purge at 6+ completed last-tier levels), Overclock fast (a second claim with no Accelerate bought this Purge — `accelerateBoughtThisCycle`) and Beyond Googol (an Overclock at 12+ levels after DeGoogol) each take 1 off the Overclock step (`getOverclockRequirementStep`: `OVERCLOCK_REQUIREMENT_STEP` 4 → 1); strictly ordered — each only counts once the previous is earned. **Achievement design rule:** earning an achievement through a challenge's modified rules is a valid strategy, and some achievements may even be trivial in a challenge but extremely hard/impossible in the normal game — never mention or hint at this in any player-facing text (trigger/bonus strings, Manual, toasts, changelog). **#1051 groups (effect-free apart from stars):** `power`, `firstPurge`, `latePurge`, `reboot` (25 achievements; the Storage group is not yet registered). **Dark web** (secret group, id `secrets`; its own Progress subtab — page id `'darkweb'`, `AchievementsPage darkWeb`, rendered as a Tor-style onion window — `torTheme` overrides the theme with the incognito violet palette and monospace in both modes, `OnionWindow` frame, 🧅 tab, decorative `DARK_WEB_ADDRESS`, count `n/m leaks` —, listed in `ProgressTabs` via `showDarkWeb` only once a secret is earned; the Achievements tab omits it; Remind me later, Look ma, no hands, Oh, it's still a clicker game! and Kernel panic became secrets — their planned rewards moved to Hibernate (`firstPurge`, counter `fullSleeps`, bumped by `applyOfflineProgress` when the absence ≥ `getMaxOfflineSeconds`), DevOps (`latePurge`, condition `allGlobalAutomations`: the four global automation flags + `autoPurge` set), Press any key and Broadband (`reboot`, `reformats` ≥ `BROADBAND_REFORMATS` 5)): secret achievements reward only bragging rights (`SECRET_ACHIEVEMENT_REWARD`, test-enforced); group reveal `secretsEarned` ≥ 1 (condition kind: count of earned `secret` defs); RTFM (`rtfm`) — an achievement's ⓘ opened the Manual (`withManualLinkOpened` → counter `manualLinks`, via the hook's `openManualLink`); UI-fed secrets go through the hook's `recordEasterEgg(key, value)` (`withEasterEggCounter`, a max-counter) from `App.jsx` — Dark mode enjoyer (`themeSwitches` ≥ `SECRET_THEME_SWITCHES` in one session), Flashbang (`flashbang`, light theme chosen in `SECRET_FLASHBANG_HOURS` [22, 6)), Night owl (`nightOwl`, local hour in `SECRET_NIGHT_OWL_HOURS` [2, 4), checked each minute while visible, never under `navigator.webdriver`), Web crawler (`webCrawler`, every AppNav destination but Dev Mode opened as a page or utility sheet in one session), 402 Payment Required (`unaffordableTaps` ≥ `SECRET_PAYMENT_REQUIRED_TAPS`: pointerdowns on a disabled button labelled `Buy…`), Are you sure? [y/N] (`confirmCancels`: `ConfirmDialog`'s Cancel/Escape or a native `window.confirm` answered No, both firing `CONFIRM_CANCELLED_EVENT`; `trackNativeConfirm` wraps `window.confirm` at App import) — and from SettingsPage: Ctrl+Alt+Del (`taskManagerOpened`, Task Manager item opened) and I have read and agree to the Terms (`termsSkimmed`, `LegalSection`: hidden and back within `SECRET_TERMS_SKIM_MS` of the Terms tap). Session tallies reset on a wholesale state replacement or Sandbox toggle. Secrets may read the device clock (they carry no reward; epic #1046). 404 Not Found (`cheatCodesTapped`) is triggered by the Cheat Codes item under Manual → Overview → Troubleshooting. The inline hint displays “No cheat codes found.” when tapped but opens nothing and changes no setting. The existing achievement ID preserves earned unlocks. Onion routing (`onionRouting`, `secretsEarned` ≥ `SECRET_ONION_LAYERS` = 10 of the 14 other secrets). Secret toasts use an incognito card shown 8 s (docs/COMPONENTS_REFERENCE.md `AchievementToasts`). New condition kinds in `isAchievementConditionMet` are state-based "at least" checks; event triggers record lifetime `achievements.counters` through `bumpAchievementCounter` (`purges`, `reformats`, `kernelsEarned`, `quickReboots`/`lastRebootPlaySeconds`, `turboBoosts`, `maxBoostStack`, `automatedPings`, `handsFreePurges`, `overflowPurges`, `manualLinks`) from thin wrappers at the end of `engine.js` and from `tickGame`/`tickGameCore` (Overflow, Remind me later) (`purgeGame`, `eraGame`, `resetByteFoundry`, `activateComputeBoost` wrap `*Core` functions). `getLifetimePurges` = max(counter, `purge.count`). `mergeState` seeds `kernelsEarned` from the Kernel balance on load. Cycle-scoped `manualPurchaseThisCycle` is set by the hook's manual Buy via `withManualPurchaseMark`, reset by Purge/Reboot, carried through Scale Up/Overclock; saves lacking it count as manual when they show any purchase or any Scale Up / Overclock / Accelerate history. `KERNEL_PANIC_WINDOW_SECONDS` is 3600 s of `activePlaySeconds`. Remind me later tracks the current pending Purge in `purge.remindMeLaterWait` and requires over one hour of uninterrupted visible play. After DeGoogoled, reaching 10% projected PP growth from the start of the window starts a new one. The window resets on reload, when the game is hidden, or when a reset interrupts the pending Purge. Earned flags still survive. **Effect rewards (#1349):** a definition's optional `effect: { kind, value }` feeds `getAchievementEffect(state, kind)` — the `ACHIEVEMENT_EFFECT_KINDS[kind].base` improved by every earned match ('min'/'max'); derived, never stored; Trial runs (`state.runLevers`) and the feature off read the base. Kinds so far: `pingDecay` (Hello, World 0.9 → Ping of Death 0.5 %/s, `PING_DECAY_ACHIEVEMENT_RATES`, read by `tickFillMultiplierDecay`), `pingCharges` (It compiles → `INTRO_PING_ACHIEVEMENT_MAX_CHARGES` 3; `getIntroPingMaxCharges`, `getIntroPingCharges(state)` → `{ available, max, nextChargeSeconds }`), `pingTap` (Press any key, the third Ping step at `PRESS_ANY_KEY_PINGS` 1024 → `PING_ACHIEVEMENT_TAP_BONUS_PERCENT` 10 per Ping, `tapIntroBit`/`tapPoolBuffer`); the Manual reads the live values. Other achievement bonuses remain deferred (#1349's landing order). Revealed single rows follow the same rule (short requirement before, short reward after; expanding shows the long requirement and full reward, kept terse). Every requirement and reward text fits one line (≤ 48 characters, test-enforced); nuance goes in optional per-definition `details` (default null), shown only in the Manual's Achievements topic (`achievements section`, entry id `manual-<id>`), filtered by `isAchievementRevealed` so it never spoils. A revealed row with `details` shows a tiny ⓘ after its name (`InfoButton`, aria-label `"<name> in the Manual"`); `App.jsx` `openManualEntry` records RTFM and opens the Manual with `InfoPage focus={ section, anchor, nonce }` (topic open, entry scrolled into view). Detail: `docs/ECONOMY_REFERENCE.md` "Achievements".

### Guide screens (#1228)

`game/guides.js` shares `game/manualReveals.js` trigger conditions with the Manual.
`App.jsx` queues the active page's guide behind higher-priority overlays, including on
split layouts, and opens explicit replays. `guides: { seen, skipAll, catalog }` lives in each
save. The first catalog load marks reached mechanics as seen through 0.47.0 and leaves later updates
pending. Device-specific guides
use the prefixed localStorage key `tens_guides_device_seen`. Settings → Display → Guides
controls replay, reset and skip-all. The GuideSheet is the place for short in-game
explanations. Detailed rules live in the Manual.

### Daily challenges (epic #1062)

State `daily` (`runs[formatId]`, `results[periodId][formatId]`) survives every reset but a full Reset; logic in `src/game/dailyChallenges.js` (`generateDailyChallenge`/`getDailyChallengeValidation(periodId, formatId)`, `startDailyRun`/`restartDailyRun(formatId, nowMs)`, `forfeitDailyRun(formatId)`, `tickDailyRuns(nowMs)`, `playDailyRun(formatId, actionName, arg, nowMs)`, `getDailyStreak(state, nowMs)`/`repairDailyStreak(nowMs)`, `getPeriodId`/`getMsUntilNextPeriod(formatId, nowMs)`; none reads the clock itself). Three **Sprints** (player label, formerly Trials; code identifiers keep `daily`/`Trial`), one per cadence (`DAILY_FORMATS[].cadence`): Daily 10 min (period id = UTC date), Weekly 1 h (ISO week `YYYY-Www`, Monday start), Monthly 10 h (`YYYY-MM`); a definition's `dateId` holds its period id. Wins pay rewards, once per (period, format) (`DAILY_REWARDS`, `reconcileDaily`, paid set `daily.rewarded`; a booster reward's tier is fixed when the win is first seen, `daily.rewardTiers`, so a waiting reward never pays a later tier; saves from before Trial rewards get no retroactive booster pay — `mergeState` marks their old Daily/Weekly wins paid): Daily → 1 unit of the highest automated Power tier (`getHighestAutomatedComputeTier`, tier 1 when none; `getRewardTier`), Weekly → 1 unit one tier higher, Monthly → 1 Checkpoint (a full tier spends the booster on the spot as a boost of the Auto Boost preset, `spendComputeEntity`; with room it follows the Firmware → Prestige → Sprints choice `daily.rewardChoice` Ask (default; the reward waits as `getPendingRewards` until `actions.dailyClaimReward(key, 'save'|'spend')`) / Save / Spend, `setRewardChoice`). There are no Trial points. Streak (`getDailyStreak`): +1 per Daily won, −10 per missed Daily (floor 0, from the first win), `daily.repairs` dates neutral (`repairDailyStreak(nowMs)`: the open run of consecutive missed days is repaired ALL at once or not at all, for 1 + 2 + … + n Checkpoints — a 4-day gap costs 10 — and only until the next Daily is won (`getDailyStreak` `repair`); `DAILY_STREAK_FORFEIT_DAYS` (10) missed in a row forfeit the streak for good, no repair, the next win starts anew; `actions.dailyRepair()`); a date with a run in progress is pending. `DAILY_STREAK_CHECKPOINT_RUN` (10) unbroken Dailies won earn a Checkpoint (`run`/`milestones`; any missed date, even repaired, restarts the count) paid with the next Monthly reward (`daily.streakPaid`). Snapshots `daily.streak`/`daily.checkpoints` feed main-game speed ×(1 + 0.01 × streak + 0.02 × unspent checkpoints) (`getDailyStreakMultiplier`, a `tickGameCore` factor beside the star bonus; runs never get it; offline catch-up refreshes the snapshot first via `tickDailyRuns`). Seeded by period + format + `DAILY_GENERATOR_VERSION` (bump it whenever generator data, the reference bot, or engine behavior it simulates changes — an engine diff can silently invalidate every definition), each with `DAILY_MODIFIER_POOL` levers (run game's `runLevers`, read by `getChallengeLever`), seeded progress, a seeded `startBytes`, real engine automations (`DAILY_AUTOMATIONS`) and a seeded objective (`DAILY_OBJECTIVE_KINDS`, tracked in `run.metrics` from `runPeaks`) whose target is calculated from a reference bot. A run is an isolated Factory-only game played on the real Factory page (`SprintsTab`'s `RunView` renders `MainPage` with the run's game; actions → `actions.dailyPlay`). Hard rules: the bot's time must land in 5–9 min / 30–50 min / 5–8 h or the candidate is discarded; a definition reads nothing from the main save; an untouched run does not reach the target. Sweep: `scripts/simulate-daily-challenges.mjs`. Behind `DAILY_CHALLENGES_FEATURE` + first Purge; UI = the Arena destination (`pages/ArenaPage`, page id `'arena'`, shown once `isDailyChallengesAvailable`; `SprintsTab.jsx`); tiles show cadence, duration and the next reset plus available reward, live progress/time with Resume when paused or Continue when running, or the settled outcome and best time; an unopened tile's Open button pulses until opened for the current period (per-device `tens_sprints_opened`, `game/sprintOpenedStorage.js`); rewards read `🎁 1 <reward>`; the header reads `🔥 Streak n (+x% speed)` and, with unspent Checkpoints, their own `(+y% speed)`; a settled tile also offers ↻ Replay (confirm-guarded for the Monthly); Open/Details presents the objective, conditions, reward and state-appropriate actions (Start/Replay, or confirm-guarded Restart/Forfeit). The live Factory header opens the same sheet; `getDailyAttention(state, nowMs)` drives the Arena nav dot (`navAttention` `arena`: high = the Daily is untouched, normal = a Weekly/Monthly is idle and unwon). Deferred: server time, fetched definitions, server-confirmed results, Antimatter, leaderboards (#1063–#1072). Detail: `docs/ECONOMY_REFERENCE.md` "Daily challenges".

**Sprint Auto-pause:** optional per Sprint, `daily.autoPause` = `{ [formatId]: true }` (all off by default; a legacy `true` loads as all three — `normalizeTrialAutoPause`; `isTrialAutoPauseOn(state, formatId)`, Switch in that Sprint's details sheet). A Sprint with it on receives play time only while its in-Trial Factory is visible, until the originating UTC reset. `syncDailyViewing` records `run.pausedAt`, and shifts the run clock forward by the exact paused time so partial simulation steps survive. Reload, app background and the other save in Sandbox are outside the Sprint. At reset a paused run resumes from the reset instant, even on offline catch-up, and `run.pauseLocked` disallows further pausing or restarting. Forfeiting an old run immediately frees its cadence for the new period. `setDailyAutoPause(formatId, enabled, viewedFormatId, nowMs)` changes one Sprint's setting without replaying paused time. The generator and reward rules are unchanged.

### Hackathon (epic #1374)

Weekly 10-level ladder, `src/game/hackathon.js`, behind `HACKATHON_FEATURE` (off) + Sprints availability. Levels 0–10, everyone starts at 0 (`getWeekMove`): a week with no score drops to 0, a scoring week lifts 0 → 1 and keeps 1+ at ≥ 1. Seeded rivals sit behind `HACKATHON_RIVALS` (off, kept for later — maintainer): with them off the rivals score nothing, so any score at 1+ ranks 1st and moves up a level. Engine + problem runs so far: movement bands (top (10 − n)×10 up, bottom (n − 1)×10 down, 10 stay), one problem per UTC day, playable only that day (no catch-up; `seenDay` high-water mark against a clock set back), with 11 − level attempts (best counts; an attempt scores 100 × reference time / your time; the week ranks on the sum), Practice from level 8 (5 runs/week, lapsing, no progress), stationary share C(9, n − 1)/512, deterministic rival field per (week, level), ranking, and weekly settlement into state `hackathon` (survives every reset but a full Reset; empty week = level 0). Problem runs: the Daily Sprint generator in the `'hackathon'` seed namespace (`getHackathonProblem`, same problem at every level; Practice plays it too), one at a time in `hackathon.run` via the shared tracked-run stepper (`createTrackedRun`/`advanceTrackedRun`/`playTrackedRun` in `dailyChallenges.js`); `tickHackathon(nowMs)` (hook, every second) joins, advances/ends the run (win, limit, finish, or its UTC day's end) and settles; an unfinished run scores by progress from its own start over the time limit. Every start (attempt or Practice) needs a fresh time sync with the game's host (`services/timeSync` reads its `Date` header; `recordHackathonTimeSync`, `hasFreshTimeSync` within `HACKATHON_TIME_SYNC_MAX_AGE_MS`, used up by any start, even a refused one; the hook ticks the Hackathon, plays and finishes only on host time from a sync this session — it syncs in the background once `needsHackathonClock`, retrying each minute, and re-syncing after a device-clock jump of over 5 s — so a device clock ahead at launch, or moved in one step, can't move the day/week markers (sub-5 s drift and a jump mid-sync are known gaps); `actions.hackathonStart` is async and drops its start if the save changed or was replaced (reset, import) while syncing (`'save_changed'`). Taking part needs a Game Center / Play Games account: `hackathonStart` first awaits `ensureArenaAccount()` (`services/gameServices`; signs in, false without game services or after `SIGN_IN_TIMEOUT_MS`, 2 min) and refuses with `'account_required'` before syncing, so the Hackathon is native-only (Dev Mode in a dev build exempt; Sprints need no account). The reference bot's time (`getHackathonReferenceSeconds`) is visible to every joined player. Results (week points, level) go to Game Center / Play Games via `services/gameServices` when `GAME_SERVICES_ENABLED` (off; `docs/NATIVE_APPS_REFERENCE.md`). Hook actions `hackathonStart`/`hackathonPlay`/`hackathonFinish`. Rewards and the Arena tab are not built yet. Formulas: `docs/ECONOMY_REFERENCE.md` "Hackathon ladder".

### Tiers, Prestige, Reboot (Era ascension)

**Player label ↔ code (issue #988; code identifiers never renamed):** Power = page id `'boosters'`; Cell → Fusion = `computeCores` → `computeMegacomputers` (merge verbs "Charge up"/"Auto-charge"); Cores → Superclouds = `flop01`–`flop10` (outputs KFlops → QFlops); Accelerate = `globalTickspeed*`/`speedUp`; Charger = a tier's 8-slot reserve row (bottom row, `getComputeReserveHeld`); Turbo/Balanced/Eco = presets `burst`/`standard`/`sustain`; Bitrate = Data Stream Speed; Bandwidth = pool speed; Staging = pool buffer; Compile = Combine; Ping = tap; Flush Pool = pool reset; Disk full = Purge-threshold overlay headline; Overflow mode = `isOverflowModeUnlocked`; Firmware Upgrades (page title; AppNav label **Upgrades**) = page id `'perks'`/`PerksPage`; Compression = `prestigeDoublePpLevel`; Reboot = `era`/`eraGame` (Era ascension); Kernels = `eons`; Kernel Amplifier = `eonAmplifier*`; Reformat (Byte Foundry) = `resetByteFoundry`; Milestones = page id `'milestones'` (renamed back from Releases, #1143); System log = `prestigeMuseum`; Task Manager = Ops dashboard (`opsSamples`); Backup / Restore = import/export save; Sleep mode = offline progress; Manual = page id `'info'`.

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
initial activation costs **10 Bytes (80 Bits)**. It unlocks once level 1 of tier01 is purchased; there
are no milestone bonus levels — every level compounds the same Overclock-scaled 1% step.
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
free-unlocks the *N*th Flops tier's autobuyer (Cores (KFlops) at Reboot 1, …). Hyperscalers (bought with Kernels on Firmware → ⏻ Kernels, #414, with Hyperscaler efficiency, Kernel amplifier and Auto Hyperscaler) accrue
+0.01%/s each into every Factory tier's per-cycle Flops `cumulativeBoost` (`tickComputeFlops`). Full detail:
`docs/ECONOMY_REFERENCE.md`'s "Reboot and Kernels". Prestige (Purge) Points are awarded by
`getPrestigePointsAwarded`: `floor(powers / powersPerPp) × ppPerPower` over the money's ACTUAL powers of ten (100 at Googol, unbounded only in
Overflow mode; `PRESTIGE_POWERS_PER_PP_BASE` 64 → 100/64 = 1 PP, 100/32 = 3 after one Compression), scaled by permanent Compression
upgrades (`prestigeDoublePpLevel` — each halves powers-per-PP until 1, then doubles PP-per-power; cost
`10^(level+1)` PP). Production speed bonus (`getPrestigeProductionMultiplier`) is a one-time 1 PP purchase
(`buyPrestigeSpeedBonus`/`prestigeSpeedBonusUnlocked`; introduced in the Firmware guide) giving
×1.1 for the 1st Purge (hardcoded `PRESTIGE_SPEED_BONUS_FIRST_PURGE_MULTIPLIER`), then ×`1 + log10(count)` (×2 at 10, ×3 at 100, ×4 at 1,000…); see `docs/ECONOMY_REFERENCE.md`. `GOOGOL` (1e100) is still exported and used by the exponent-based formulas
(`getMoneyExponent`/`getPurgePercent`) — only the live freeze/Prestige trigger moved to
`PURGE_THRESHOLD`; see `docs/DESIGN_HISTORY.md` for why. MainPage's headline balance (`MoneyHero`) switches from Bits to whole Bytes once the balance reaches
8000 Bits (`formatMoneyBalance`, `MONEY_BYTES_DISPLAY_THRESHOLD`); a small Bits subline then shows
the exact `formatCurrency` amount (absolutely positioned in the existing gap — adds no height; hidden while `balancesCompressed`). Every other `formatCurrency` call
(costs, production) keeps reading in Bits.

**Challenge mode (epic #1037; engine #1038 + UI #1039: Challenges page 🏁 Factory tab, inline start on Global Automation rows, `ChallengeBanner` atop Factory):** state `challenges` (`active`, `activeSeconds`, `completed`, `bestSeconds`, `enteredCount`, `exitedCount`); registry `CHALLENGE_DEFINITIONS` + the `LIVE_CHALLENGE_IDS` rollout Set (F1–F25 live; tier rules are `effect`-keyed with run-scoped `challenges.run`) in `layers.js`; `enterChallenge`/`exitChallenge`/`getPurgeGoalBits`/`autoCompleteChallenges` in `engine.js` gate the three speed-upgrade buyers on completion. A challenge unlocks at `CHALLENGE_UNLOCK_PURGE_MULTIPLIER` (5) × its automation's unlock Purge (`getChallengeUnlockPurges`); tier autobuyers unlock at Purge n, tier tickspeed autobuyers at n + 10. Definitions may also carry run-wide `levers` (`production`, `clockSpeedPower`, `scaleUpPower`, `costMultiplier`; read via `getChallengeLever`, active only inside the challenge); F9 Bit Rot's corruption also falls with unlocked Foundry disk sizes (unadvertised). Balance bands + per-challenge values: `docs/ECONOMY_REFERENCE.md` "Challenge mode"; sim: `scripts/simulate-challenges.mjs`.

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
  funding, and slider changes. Before Compile, each Ping adds one bit. During first-run upgrades,
  Ping spends a charge to advance the running job by up to five seconds. Capacity and Bitrate use
  first-run costs until the permanent 1 KiB unlock. See the Foundry and economy references.
  Provision Disk appears at KB. **Tap bonuses speed consumers** ×(1 + bonus%),
  decaying 1%/s: Data Stream ping → Upgrade Capacity/Bitrate drains (`getDataStreamTapMultiplier`); pool ping →
  Provision Disk draw, read-cache flush, write-cache merges, lower-size rebuild, Data Lake drain (`getPoolTapMultiplier`).
- **Standing rule — `intro.capacity` keeps doubling plainly in binary** (IEC `KiB`/`MiB`, step 1024);
  non-binary (SI-clean/decade-power) transforms are for storage-pool-scoped values only
  (`getStoragePoolCapacity`, `getDecadePowerEquivalentBits`, `getSiCleanEquivalentBits`) — two earlier
  attempts shared one raw value between both displays and got this wrong (`docs/DESIGN_HISTORY.md`).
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
formulas, the (configurable, growing) purchase block size and level system, Prestige Points and every PP-funded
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

**Cache Warm** (`CACHE_WARM_UNLOCK_COST` 20 PP, `cacheWarmUnlocked`): `applyCacheWarm` completes level 1 of `getCacheWarmTier` (tier of the highest Storage pool being filled — highest pool live by Capacity, `getVisibleStoragePoolCount`, disks or not; pool N ↔ tier N) free after every Purge/Scale Up/Overclock/challenge exit/Restart current Purge/Reboot (`ECONOMY_REFERENCE`). **Firmware → Prestige rows** are `UpgradeRow`s: name toggles the description, one short plain value line, usually `now → after` (`MAINPAGE_REFERENCE`).
**Jump the Queue** gates zero-owned tier autobuyer priority. Autobuyers start in KB → QB order.
Three distinct manual tier starts qualify when the chosen tier owns zero units and has an unlocked
autobuyer, and a lower tier owns units and has an enabled autobuyer that can afford its next
purchase in the current Buy mode; qualifying tiers persist as the lifetime `queueJumpTierMask`
counter. After earning it, KB → QB order applies separately to empty and already-owned tiers.
Isolated Daily runs keep their fixed zero-owned-first rule to preserve generated targets
(`docs/ECONOMY_REFERENCE.md`, Tier autobuyer order).

**Sleep mode cap:** offline progress simulates at most `getMaxOfflineSeconds(state)` = 4 h + 4 h per `sleepModeCapLevel` (0–5, PP costs `SLEEP_MODE_CAP_UPGRADE_COSTS` 4/40/400/4,000/40,000; `buySleepModeCapUpgrade`) up to 24 h. Detail: `docs/ECONOMY_REFERENCE.md` "Offline progress".

**Firmware reveal:** `isPerksPageRevealed` = `isChallengesPageRevealed` (first Purge / Reboot / a Power Auto-charge boundary) OR `isBuyMaxUnlocked`; Challenges keeps the narrower `isChallengesPageRevealed`. Inside `PerksPage` each tab/category shows only once usable (`hasPurged`, `isAnyAutoChargeUnlocked`, `buyMaxOwned`); the active tab falls back to the first visible one.

**Spoiler rule (standing, all player-facing text):** never name or hint at a layer the player has not reached — e.g. Flops and Kernels stay unknown until the Compute screen is revealed, and that screen stays unknown until its minimum PP. Gate by the same reveal conditions the nav uses (`isAchievementConditionMet` kinds such as `computeFlopsPageUnlocked`, `rebootReached`, `powerPageUnlocked`). Manual bullets in an earlier topic use the `seePower`/`seeFlops`/`seeReboot`/`seeLatePurge` flags in `InfoPage`; the Achievements page lists a group only once its `reveal` holds or one of its members is earned (so no group, achievement name, or star total leaks); "future layer" teasers are never written. Run this audit on every new text, toast, tooltip, achievement or Manual entry.

**Expand/collapse convention:** only a disclosure's name/label (pool title, tier label, Accelerate/Overclock
heading, money balance) toggles it — never the surrounding card/row, a chevron strip, or revealed content.
**No link styling:** it's a game — never underline (solid, dotted or on hover) just because something is
clickable; use `cursor: pointer` and a `:focus-visible` outline instead.
**Minimal UI text (standing rule, all future work):** game screens carry only the text strictly needed (labels, numbers, state). Explanations, rules, hints and flavor go in an expandable description (disclosure per the convention above, or the Manual) — never inline.
**Segmented choices** (pick-one controls like the Boost preset): full width, equal-width buttons with a text label beside the icon — never tiny icon-only squares (`docs/COMPONENTS_REFERENCE.md`).

## Source layout

Per-file roles under `src/` (root `CLAUDE.md` "Repo layout" keeps only an orientation summary).

```
game/
  layers.js             ← TIER_DEFINITIONS + all game constants (single source of truth)
  engine.js             ← pure state functions (no React, no side effects); being split one domain per PR into
                          `engine/*.js` leaf modules (`core.js` primitives, `challenges.js` Challenge-rule helpers) that
                          never import engine.js; engine.js re-exports their public names, so importers don't change
  navAttention.js       ← pure predicates for AppNav attention dots (high/normal; Factory cues muted while their automation is enabled and <1 s; Storage cues fold into Foundry;
                          Compute Flops affordability → `compute`)
  dailyChallenges.js    ← Sprints (Daily/Weekly/Monthly) logic ("Daily challenges")
  hackathon.js          ← Hackathon ladder engine (movement, rivals, ranking, weekly settlement, problem runs; "Hackathon")
  manualAssistant.js    ← Ask AI harness: reviewed Manual excerpt catalog, reveal-gated selection, bounded answers (docs/MANUAL_ASSISTANT.md)
  sandboxStorage.js     ← per-slot Sandbox fork persistence (localStorage; native `SandboxFile` plugin)
  guideDeviceStorage.js ← device-level seen-Guides record (`tens_guides_device_seen`), read against `guides.js`
  guides.js             ← Guide screens (epic #1228): `GUIDE_DEFINITIONS`, selectors/mutations, back-fill; state `guides: { seen, skipAll, catalog }`
  stats.js              ← Stats page selectors (`getStatsOverview`/`getStatsSections`/`getProductionBonusFactors`), pure
  challengeUi.js        ← pure player-facing helpers for Factory challenge mode (goal/readout formatting), shared
                          by Firmware and the Factory banner
  useIncrementalGame.js ← React hook: engine ↔ useState + localStorage + tick timer
  storage.js            ← localStorage read/write; every load goes through save-migration/, then forward field
                          merge (`mergeState`); multi-slot saves + regular Supporter entitlement (web unlock
                          code), clearSaveSlot / clearAllSaveProgress (never revokes unlock), separately keyed
                          last-save timestamp for offline progress (slot 0 keeps legacy `tens_game_state` keys).
                          Owns Dev Mode's isolated `'dev'` slot and test Supporter entitlement ("Dev Mode").
  storagePrefix.js      ← `createPrefixedStorage`: `dev:` key namespace so the dev build's saves never mix with
                          production's on the shared origin (no-op prefix elsewhere)
  save-migration/       ← `adaptSaveForCurrentSchema(raw)` → current-compatible state or failure; runs on every
                          load (DESIGN_HISTORY.md "Save persistence")
components/             ← prop contracts/styling: docs/COMPONENTS_REFERENCE.md (Button, Money, StatCard, ...)
  AppNav                ← fixed bottom bar Foundry → Power → Compute → Factory → Upgrades (Firmware) → Challenges → Arena → Progress → Stats → Manual → Settings; Factory omitted
                          during the Foundry gate; attention dots via navAttention.js
  PageHeader            ← every page's header: `PageHeader` (centered display-font h1, `hidden` = SR-only, children =
                          subtitle lines), `PageTabs` (icon + label subtabs, Arrow/Home/End), `NestedPageContext` (nested
                          page title → SR-only h2); never hand-roll a page <h1>
  AppMenu               ← Progress page: "Progress" PageHeader + PageTabs ⭐ Achievements (default) / 🚩 Milestones / 🧅 Dark web (once a secret is earned)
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
pages/                  ← StatsPage (`'stats'`, direct destination), ChallengesPage (page id `'challenges'`; 🏁 Factory challenges, no tabs until a second challenge type; shown with Firmware), ArenaPage (page id `'arena'`; 🏆 Sprints via `SprintsTab.jsx`, Hackathon later — #1374), AchievementsPage (`'achievements'`, Progress subtab), ByteFoundryPage, StoragePage, ComputePage, ComputeFlopsPage, MainPage, PerksPage,
                          InfoPage, MilestonesPage, SettingsPage, DevModePage (+ `stateFields.js`: pure
                          Variables-tree helpers) — roles in "Architecture — page renderers" above; layout in MAINPAGE_REFERENCE.
                          Page ids: `'foundry'` (also holds Storage), `'boosters'` (Power), `'compute'` (Flops),
                          `'game'` (Factory), `'perks'` (Firmware), `'milestones'`, `'stats'`, `'info'`, `'settings'`, `'dev'`
theme/                  ← tokens.js (design-token source of truth: per-mode color/shadow/tier-accent +
                          mode-independent space/radius/motion/breakpoints/font/type; `buildTheme(mode)`, `themes.{dark,light}`),
                          layout.js (pure layout classes + `media`), LayoutContext.jsx (`LayoutProvider`/`useLayoutClass`),
                          fonts.js (locally bundled Space Grotesk/Inter), contrast.js (WCAG utility), GlobalStyle.js,
                          index.jsx (`<ThemeProvider mode>`) — THEMING_REFERENCE
services/               ← config.js (feature flags, AdMob/RevenueCat ids, `IAP_PRODUCTS`, policy URLs),
                          `IS_NATIVE_BUILD`; monetization/ (`MonetizationService`: `init`/`showRewarded`/`purchase`/`restore`/
                          `getEntitlements`; `noop.js` for web/flags off, `admobAdapter` + `rewardedAdCache` — one video
                          preloaded at init and after each show, refreshed past 55 min — `revenueCatAdapter`; composed by
                          `getMonetizationService()`), timeSync/ (`syncTime`: the host's `Date` header via an uncached HEAD — own origin on web, `SITE_URL` via CapacitorHttp native — for Hackathon starts), gameServices/ (`reportHackathon`/`ensureArenaAccount`/`showHackathonLeaderboard` over the in-app `TensGameServices` plugin; no-op unless `GAME_SERVICES_ENABLED`), cloudSave/ (Firebase Auth email/password + Firestore `saves/{uid}`,
                          `deleteAccountAndData`: reauth → data → user), nativeShell.js (hide splash, init monetization)
App.jsx                 ← root; owns the single `useIncrementalGame()` call, wraps <ThemeProvider><GlobalStyle/>,
                          switches pages via local `page` useState (Manual/Settings/Milestones/Stats/Achievements/Challenges are `React.lazy` chunks under one `Suspense`; default `'game'`; legacy `'storage'` →
                          `'foundry'`) — not a router — plus shared `AppNav` and `AppMenu`. AppLayout renders the optional companion.
                          `showingFoundry = !GATE_EXEMPT_PAGES.has(page) && (!intro.mainGameUnlocked ||
                          page === 'foundry')`; `intro.mainGameUnlocked` is a permanent latch, so the gate exists
                          only on a save's very first cycle. Detail: MAINPAGE_REFERENCE "App.jsx routing and the Foundry gate"
index.jsx, reportWebVitals.js ← ReactDOM entry; optional web-vitals reporter (no-op, no callback)
```
