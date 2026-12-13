# Dev Mode Reference

Full mechanism reference for Dev Mode (moved verbatim from `CLAUDE.md`'s "Dev Mode" section).

A testing sandbox for seeding and experimenting with game state. The Dev Mode page module is only
included by `yarn dev`, Vitest, and Apple's **TestFlight Internal Only** iOS archive. Internal iOS
builds derive the opt-in from the same trusted workflow flag passed to Fastlane's internal-only
archive, not from tester group membership. Public web, external TestFlight, App Store and Android
builds don't include the page and ignore any leftover Dev Mode save flag. The public web build no
longer publishes the separate Dev app. Its service worker does not answer retired Dev URLs.

Dev Mode saves use the existing isolated `dev` slot and bypass migration; real saves retain the
normal compatibility checks. The Internal Only build keeps dummy checkout disabled. Dev Mode cannot upload or restore Cloud Backup, and a pending restore cannot follow a switch between normal and test progress.

Dev Mode edits never touch real player progress. Toggling it (`game.toggleDevMode()`) first saves the
currently loaded state to whichever slot is active, exactly as `switchSaveSlot` does, so enabling it
writes the real slot one last time before switching away. After that, `game/storage.js`
resolves every save read/write through `getActiveSlotId()`, which — while `isDevModeActive()` is true —
returns a dedicated `'dev'` slot id (its own storage keys, `tens_dev_state`/`tens_dev_timestamp`,
distinct from any of the `FREE_SLOT_COUNT`/`SUPPORTER_SLOT_COUNT` player slots and never counted or
listed by `listSaveSlots`), so every existing save/load helper (`loadGameState`, `saveGameState`,
`clearGameState`, …) is transparently redirected. Toggling off resumes the real save where it was left;
toggling on for the first time starts from a fresh `createInitialGameState()`.
`isDevModeActive`/`setDevModeActive` persist the flag itself (`tens_dev_mode_active`) separately from
`tens_saves_meta`, so flipping it never touches player slot bookkeeping.

In local development only, Settings → Test Supporter exposes dummy checkout while Dev Mode is active. Its unlock is
stored in `tens_dev_supporter_unlocked`, which lets the dev save exercise the System log and Task
Manager without changing regular Supporter entitlements or numbered save slots.

### Controls (floating Dev button and the Dev Mode page)

Dev builds show a small **🧪 Dev** button above the bar on every screen except the Dev Mode page
(`pages/DevModePage/DevDock.jsx`, exported as `DevDock` from `virtual:tens-dev-page` beside the page, so a
store build bundles neither; `generateBundle` still fails a build whose bundle disagrees with
`DEV_MODE_ENABLED`). Tapping it opens a panel with a **Dev save** switch (`aria-label="dev save"`,
`game.toggleDevMode()`). With the dev save on, **Quick dev** names the current screen and offers up
to four one-tap actions. On split layouts that means the primary pane, or the utility sheet if one
is on top. The list also follows the save: Foundry starts with Compile, then the first disk, then
boost and disk seeds based on the current unlocked size; it does not bypass an ongoing disk build
or pool rebuild. Factory offers Bits and the Purge goal until the goal is met. Time shortcuts grow
with progress and the save's offline cap. During a Factory challenge, the panel only stages that challenge's finish
and never completes it automatically. The Challenges screen stages the active challenge or the next
unfinished one. Firmware follows the visible tab and Automation seeds the next missing
Purge-count unlock; read-only screens and Sprints show no quick
presets. Applying a Foundry seed keeps that screen open, even when it unlocks the Factory. Time skip is local to the main
dev save and does not advance Sprint timers. **All dev tools** opens the full Controls, seeds,
estimator, Guides, Variables and JSON under Tools → Dev Mode. Every action has a `dev `-prefixed
accessible name to distinguish it from the real game control.

Wherever the real game has a control, `DevControls` presses it rather than writing state:
- **Do now** — *Purge now* tops Bits up to `getPurgeGoalBits(state)` (so a live challenge goal counts)
  via `setDevState`, then calls `game.actions.purge()`; *Reboot now* tops PP up to `ERA_ELIGIBILITY_PP`,
  then calls `game.actions.eraAscend()`. Both run the real reset, feedback and achievement counters.
- **Skip time** — 1 min / 15 min / 1 hour / 8 hours through `game.skipDevTime(seconds)`, which replays
  the absence with `computeOfflineCatchUp` exactly as a real sleep: 50% speed past the threshold, the
  save's Sleep mode cap, and the real "Resumed from sleep" notice (on Foundry/Factory) for gaps past
  `OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS`. Covers the main save only: Trial runs (Sprints
  included) keep the real clock, so a skip doesn't advance them. No-op outside Dev Mode and in Sandbox.
- **Give** — Bits ×10 (1,000 from zero), Bits to the Purge goal, PP ×10 (10 from zero), +1 Kernel, +1
  Purge count (through `applyAutobuyerMilestones`, as a real Purge does). Direct `setDevState` writes.
- **Unlock** — Factory, Power (`INTRO_COMPUTE_CORE_UNLOCK_CAPACITY`), Compute (`COMPUTE_FLOPS_REVEAL_PP` +
  `computeFlops.pageUnlocked`); each disables itself once already unlocked.
- **Reset dev game** (page only, confirm first).

Dev builds also tag Sentry events `dev_save: on|off` (`getErrorReporter().setTag`, applied once the
Sentry chunk loads), so crash reports from seeded dev saves can be filtered out of real play.

### Dev Mode page

`DevModePage` keeps the header switch and HUD-style readouts (Bits, PP, Prestiges, Reboot · Kernels,
Capacity in binary units), then Controls, Guides, Variables, and the raw JSON editor last, as a last
resort for corner cases. On iPad Dev Mode is its own screen (never a sheet over the split panes); on a
wide landscape iPad, while the dev game plays, Variables moves into the `SidePanel` on the right
(`closable={false}`, the only item for now) beside the switch and readouts, Controls, Guides and JSON, keeping its
search and drafts across a rotation. Variables and JSON go through `useIncrementalGame`'s
`setDevState`/`applyDevStateJson` (both no-op outside Dev Mode as a defense-in-depth guard):
- **Variables** — not a hand-maintained field list: `FieldNode` recursively walks `game.state`, one
  row per leaf, nested under a collapsible `<details>` per object ancestor. Top-level keys are split
  into AppNav-style icon tabs (Foundry / Compute / Factory / Firmware / Prestige / Reboot) by
  `stateFields.js`'s rule-based `VARIABLE_AREAS`/`getVariableAreaId` (key-pattern match, unmatched
  keys fall through to Factory — never dropped). A `type="search"` box (`collectLeaves` +
  `leafMatchesQuery`) filters every leaf across all tabs by dotted path or prettified label
  (`describePath`, e.g. "owned › Kilobytes"), capped at 60 rows. Input per type: booleans are a
  `Switch` (applies instantly); numbers are a `inputMode="decimal"` text input that shows the live
  value, commits on Enter or ✓ (`set <path>`), reverts on Escape, parses `1e100` / `1,000` / `10^6`
  via `parseNumberDraft` (decimal only — hex/binary literals rejected; anything else is flagged `aria-invalid` and ✓ disabled — never coerced to 0),
  echoes large values through `formatAmount`, and offers ÷10 / ×10 steppers (plus −1 / +1 for whole
  numbers, floored at 0; a step that would go non-finite is disabled, and a step discards any uncommitted draft); strings are a plain text input with the same Enter/✓ commit. `null` and
  array leaves render read-only ("not set" / "[n items]") — only the raw JSON editor can touch them.
  `prettifySegment` relabels tier ids with display names (cosmetic only). `setValueAtPath` sets one
  leaf immutably by its full path array. `setDevState` then runs the result through
  `normalizePoolMemoryCapacity` (the same clamp a real load applies), so bounded fields don't keep
  out-of-range edits: e.g. a Data Lake's `capacityLevel` is clamped to
  `[0, DATA_LAKE_CAPACITY_MAX_LEVEL]` and truncated to a whole level, `intro.capacity` is floored at 0,
  and an armed Upgrade Data Stream that can't fire is cleared. A value that "doesn't stick" was
  normalized, not ignored.
- **Raw state JSON** — last resort, collapsed at the bottom; a textarea pre-filled with
  `JSON.stringify(game.state, null, 2)` (reloaded whenever Dev Mode toggles; a successful Apply, Reset or any Controls button also remounts the Variables fields,
  dropping uncommitted drafts), with live parse
  validation (Apply disabled on invalid JSON or a non-object), ↻ Load live state, and ⧉ Copy. Apply
  calls `game.applyDevStateJson(text)` → `storage.js`'s `applyDevGameStateJson(jsonText, currentState)`.
  A caller only specifies the fields they're changing (e.g. `{ "resources": { "base": 1e50 } }`) —
  `mergeStateForDevWrite` recursively merges the parsed object onto `currentState` at every depth
  before writing, so untouched top-level fields and untouched siblings inside any edited object (e.g.
  `resources.bytes`, or `intro.dataLakes.2` when only `intro.dataLakes.1` is given) survive. The merge is required, not cosmetic: a bare `{ "resources": {...} }`
  would omit `intro`, which `save-migration/detectLegacy.js`'s `getSaveIncompatibilityReason` treats as
  a legacy save (`'missing_intro'`) and rejects. The merged payload is then re-read through the same
  `adaptSaveForCurrentSchema` + `mergeState` pipeline a real load uses, filling any remaining gap from
  `createInitialGameState()`.

`resetDevState` (Settings-style confirm in the UI) wipes the dev save back to fresh via
`clearDevGameState` (bypasses `clearSaveSlot`'s numbered-slot validation — `'dev'` is never one of
the numbered player slots it checks against).

**Real-slot isolation is enforced at the storage layer, not just by hiding UI.** `setActiveSaveSlot`,
`clearSaveSlot`, `clearAllSaveProgress` (all in `storage.js`, reachable from `SettingsPage`) target an
explicit numbered slot or iterate every real slot, bypassing `getActiveSlotId`'s dev-mode redirect
(which only helps `loadGameState`/`saveGameState`/`clearGameState`). All three now refuse to run
(`{ ok: false, reason: 'dev_mode_active' }`) whenever `isDevModeActive()` is true, so Settings'
"Play"/"Clear"/"Erase all game progress" can never destroy or repoint a real save while Dev Mode shows
the dev save — a real bug this feature's adversarial review caught before merge.
`useIncrementalGame`'s `eraseAllSaveProgress`/`clearSlot`/`switchSaveSlot` check that `ok` flag before
touching React state. `SettingsPage` additionally disables those buttons
(`title="Disable Dev Mode first"`) while `game.devModeActive`, written as
`DEV_MODE_ENABLED && Boolean(game.devModeActive)` so Terser/Rollup fold the branch (and its "Dev
Mode" copy) out of a production build — `SettingsPage` isn't itself dev-gated. `clearGameState` (used
by `resetGame`) routes to `clearDevGameState` instead of the now-guarded
`clearSaveSlot(getActiveSlotId())` while Dev Mode is active, so "Reset current game" still wipes the dev
save rather than no-op-ing against a refused call.

### Guide previews

With Dev Mode active, open **Guides**, select a card, and choose **Preview guide**.
Every registry entry is available regardless of progression or device capability. Dismissing
a preview does not change the save’s acknowledgments.

### Reboot estimator

Open **Tools → Dev Mode → Reboot estimator** on an internal build. It can copy the currently
loaded player or dev save without enabling the dev game, or start from a fresh save. Pick a strategy
and a runtime budget, or compare all three. Stop cancels the worker without writing to any save.
Finish or exit an active Challenge/Sprint first if using that save.

The simulation drives the real game engine with one action pass per simulated second, including the active-play clock. It
preserves held achievements and earns those triggered by its strategy (it does not synthesize
Challenge or Sprint wins). The policies either Purge immediately, wait up to 30 seconds with
no higher PP award after Overflow, or prioritize Auto Purge interval upgrades to unlock
Overflow before applying that same wait rule. Purge timing is controlled by the strategy;
the actual save's Auto Purge setting is unchanged.

Results give game time, new Purges, unspent and pending PP, Compression, first Purge and
Overflow milestones. The phone run stops at 90 game days or its runtime budget per strategy.
A stopped run is a measured checkpoint, not an extrapolation; 10¹⁰⁰ **unspent** PP must
actually be reached for an ETA. This is an active-player model, not calendar time, and its
play policies are not guaranteed optimal. For very distant starts, the tool also reports
an optimistic lower bound on Purges. It assumes the highest finite pre-goal payout on
every Purge and no further spending; it is neither a rate nor a prediction. On the current
rules, a fresh save has a floor of about 3.29 × 10⁶⁹ Purges. Floating-point precision
makes normal progression stall even before that target, so this does not imply Reboot
is attainable without changes to the economy.

For longer runs or a detached save, use:
```sh
node scripts/estimate-reboot.mjs --save exported.json --strategy all --days 365 --seconds 180
```
Omit `--save` to start fresh. The CLI prints machine-readable JSON to stdout and never modifies input or writes another save.

### One-tap seeds

- **Progression:** Compile ready, a full 1 KB disk, First Boost ready, or Reboot ready.
  These prepare the isolated save without performing the action.
- **Challenges:** pick a Factory challenge by name, such as **Half Duplex (F1)**.
  **Stage at goal** prepares the Purge button as a separate synthetic test.
  **Run bot** starts fresh with the current Dev save’s upgrades and plays on a copy.
  It discards staged Bits and the previous attempt timer. It reports elapsed game time, not
  how long the tool took to run. **Record bot win** writes the measured time to the Dev save;
  first wins receive the usual reward and repeats keep the faster best time without another
  payout. Cancellation and limits record nothing. Neither action replaces a different active challenge.
