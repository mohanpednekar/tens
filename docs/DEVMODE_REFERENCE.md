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

`DevModePage` mirrors the real game's UI: a header card with a Firmware-style `Switch` (`aria-label="dev
mode"`) and HUD-style readouts (Bits, PP, Prestiges, Reboot · Kernels, Capacity in binary units), then three ways to
seed/experiment, all going through `useIncrementalGame`'s `setDevState`/`applyDevStateJson` (both
no-op outside Dev Mode as a defense-in-depth guard, though the UI only renders them while active):
- **Quick seed** — one-click presets (`PRESET_GROUPS` in `DevModePage`, grouped Foundry / Factory /
  Prestige / Era) applying a small delta onto the live state via `game.setDevState(updater)`, e.g.
  unlocking the Byte Factory gate, Bits to the Prestige threshold, +1 Prestige count (run through
  `applyAutobuyerMilestones`, as a real Prestige does, so count-gated autobuyers unlock). They reference
  the same `layers.js` constants (`PURGE_THRESHOLD`/`ERA_ELIGIBILITY_PP`/etc.) the real game gates
  on, so they can't drift.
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
- **Raw state JSON** — collapsed under "Advanced"; a textarea pre-filled with
  `JSON.stringify(game.state, null, 2)` (reloaded whenever Dev Mode toggles; a successful Apply, Reset or quick-seed preset also remounts the Variables fields,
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
