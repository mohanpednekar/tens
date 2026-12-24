# Shared components reference

Referenced from `CLAUDE.md`'s Repo layout section. Read this before touching
`src/components/Button`, `src/components/Money`, `src/components/StatCard`, or
`src/components/AppNav` — the full prop/styling contract for each, including the token-migration
state each is currently in.

## `AppNav/index.jsx`

Compact layout uses a fixed five-group navigation bar. Tapping the same tab again cycles its available screens. Android styles the shared bar for its platform; iOS uses a UIKit tab bar backed by the same groups and actions (see [native apps](NATIVE_APPS_REFERENCE.md)).

Expanded rail destinations in progression order: **Foundry** (`open byte foundry`) →
**Power** (`open power`, page id `'boosters'`, once `isComputeCoreConversionUnlocked`) →
**Compute** (`open compute`, page id `'compute'`, once `isComputeFlopsPageRevealed`) →
**Factory** (`open byte factory`, page id `'game'`, only once `mainGameUnlocked`) → **Firmware**
(`open upgrades`, once revealed) → **Challenges** (`open challenges`, after the first Purge) →
**Arena** (`open arena`, page id `'arena'`, once `isDailyChallengesAvailable`) →
**Progress** (`open progress`) → **Stats** (`open stats`) → **Manual** (`open manual`) →
**Settings** (`open settings`). These four destinations are always available. **Dev Mode** is appended
in dev builds and hidden in Sandbox. Storage is
**not** a top-level item — it lives under Foundry as continuous Data Stream + Disk sections on the
same screen.
Active item uses `aria-current="page"` plus accent/surface styling from theme tokens. Exports
`APP_NAV_BOTTOM_PAD` so `App.jsx`'s `PageShell` can reserve the same clearance the fixed bar
occupies (including `env(safe-area-inset-bottom)`). Takes `{ currentPage, onNavigate,
showTiers, showBoosters, showComputeFlops, showPerks, showChallenges, showDev, attention, themeMode }`. `attention` maps page IDs to `{ level, weight }` from `getNavAttentionDetails`. Compact groups combine the visible pages' distinct manual actions, up to four; iOS receives the combined severity and `attentionWeight`. Routine actions use green dots (4/6/8/10 px on web). A genuine blocker uses an orange dot (10–12 px), pulsing unless reduced motion is enabled. Automated, queued, replayed, or unavailable actions do not count.

## iPad pane controls

Gameplay on iPad omits the in-pane Pin, Unpin, Swap, Close and resize controls, and the rail does not pin pages via gestures. Split panes keep saved pairings and a non-interactive visual seam. Older per-page Close choices are ignored on iPad, not overwritten; use Settings to choose Single instead. Settings layout modes are unchanged; on iPad, Settings opens as its own single screen instead of the utility sheet (see `SidePanel` below). iPad detection controls presentation only; responsive breakpoints remain size-based.

## `SidePanel/index.jsx`

Main/side layout for single-screen iPad pages (iPad single-screen rollout, Phase 3). `SidePanelLayout({ enabled,
label, placeholder, closable = true, defaultId, preferDefault = false, mainWidth = '27rem', children })` wraps a page; it goes wide when `enabled`, the viewport is
landscape and the page area (the wrapper's parent) is at least `SIDE_PANEL_MIN_WIDTH` (832px), via
`isSidePanelWide`. Wide: a centered two-column grid, the page on the left and a sticky right-hand panel (`<aside>`
named by the open item's title, × and Escape close it unless `closable` is false, placeholder when empty; Escape is left
to any open modal dialog; with `closable` false, pressing the open row keeps it and tells a controlled item's
`onOpenChange(true, { byPlayer: true })`). The wrapper always renders (`display: contents` until wide), so turning the layout on or
rotating never remounts the page. The panel caps at the height of the box the page scrolls in (an iPad pane, shorter
than the screen under the Sandbox bar), else at the screen; an item body that moves keeps the focus inside it.
`preferDefault` makes entering wide show `defaultId` even when another item was open in place; `mainWidth` caps the
page column. `useSidePanelWide()` says whether the enclosing layout is wide now;
`useInSidePanelLayout()` whether it is enabled at all (unchanged by rotation).
`SidePanelTop({ show = true, children })` lifts its children, while the layout is wide and `show` is true, into a
full-width row above the page and the panel (`[data-side-panel-top]`); elsewhere they render where they stand. Like an
item's body they render once into a host node that moves, so lifting keeps their state. Lifted elements span the row;
ones marked `data-side-panel-top-pair` sit side by side over the page's and the panel's columns (subgrid, two even
columns where unsupported). A move gives focus back to what had it, and the host is attached before its children's layout
effects run. Used by ByteFoundryPage for the Data Stream and Provision Disk.

`useSidePanelItem(id, { title, defaultOpen })` → `{ open, wide, toggle, show, render, controls }` for each expanding row.
Narrow: local disclosure state, as before. Wide: one item at a time; the last item opened in place, else `defaultId`,
else the first, fills the panel on entering wide, and a selected item that unmounts hands over the same way.
`render(body)` renders the body once into a host node that moves between its slot under the row and the panel, so
typed text and in-progress state survive rotation; style the body by `wide` instead of swapping components.
Put `controls` on the row's `aria-controls`. Pass `open` + `onOpenChange(next, { byPlayer })` instead of `defaultOpen`
when the page owns the open state: wide, `open` follows the panel and the page setting it true selects the item (also
when the item mounts already open, so a topic Ask AI hid comes back selected);
`byPlayer` is false when the layout, not a row press, changed it. `show(event)` opens without toggling closed; `SidePanelItem({ id, title, ..., children: item => ... })` is the hook as a
component for rows rendered in a loop. Used by SettingsPage, InfoPage (Manual), ArenaPage (Sprint details), ByteFoundryPage (pools), ComputeFlopsPage (tier details), AchievementsPage (achievement details), PerksPage (upgrade details) and DevModePage (Variables).

## `PageHeader/index.jsx`

The one page-header structure (Challenges' layout). `PageHeader({ title, icon, hidden, children, iconAction, help })` (`help`: `[term, explanation]` pairs; renders a "?" button named "How it works" in the header's top-right corner, also when the title is hidden, opening the list in `SpeedDetailsPopover`; the Byte Foundry and Byte Factory use it. The pairs come from `getPageHelp(page, state)` in `game/missions.js`; under a shared group header `App` passes them to `NavGroupTabs`, whose header draws the "?" in place of the nested page): centered
`font.display` 1.5rem h1 (`PageTitle`), children below (use `PageSubtitle` for a muted line); `hidden` keeps
the h1 screen-reader-only when a bar owns the top in an ungrouped layout. A standalone compact view keeps its heading visible so a status bar cannot hide the current screen name. Inside `NestedPageContext` (Progress) the
title renders as an SR-only h2 so it never repeats the parent's. `PageTabs({ label, tabs, value, onChange,
panelId })`: content-width tabs (one line, never wrap) that grow to fill the row when they fit; otherwise the row scrolls sideways (hidden scrollbar, snap), the selected tab is centred on every change (smooth unless reduced motion; only the row scrolls, never the page), and an edge fade marks each side with more tabs; `{ id, label, icon?, ariaLabel?, title?, adornment?, describedBy?, tabId? }`,
active = `plain`, others `neutral`, roving tabindex with Arrow/Home/End. The optional heading icon is decorative and excluded from the accessible title. `PageIconContext` supplies the compact view’s icon when it has its own header.

## `AppMenu/index.jsx`

When the shared header renders, it owns the top safe-area inset. Its panel publishes `--tens-grouped-page-gap` for the spacing below the title or tabs. Direct `main` roots use it automatically; Foundry, Power, and the Dark web shell opt in because they have custom root wrappers. Standalone panes keep their original inset.

On phones, the main bar keeps five fixed group labels and icons. The heading shows the current screen’s full title and icon. Activating the selected tab again cycles unlocked views, without a visible repeat cue; the sticky Purge meter stays above the bar. Wide Progress tabs and the rail are unchanged.

A horizontal touch swipe on the content surface opens the next (left swipe) or previous (right swipe)
unlocked view within the current compact group or the visible wide Progress tabs. Swipes stop at the ends;
the main groups never change. Firmware consumes swipes within its own tab content instead, including when
it is in a split pane. Vertical drags, interactive controls, horizontal scrollers, pinch and native
viewport-edge gestures remain available. The existing tap and keyboard paths work as before.
The two adjacent screens slide together with the finger, then settle or return to the original
screen on release. Only the selected screen is live: the incoming view is an inert snapshot
prepared without mounting its effects. Reduced-motion devices switch instantly on release.
A temporary overlay above the bar (or at the foot of the swiped wide pane) shows one dot per unlocked
view, highlights the current one, and fades after about one second. These are separate from the
navigation attention badges. The iOS wrapper can draw the overlay natively; older wrappers and
the web use the same web fallback.

Renders the Progress page: a "Progress" `PageHeader`, then `PageTabs` ⭐ Achievements (default, first),
🚩 Milestones and 🧅 Dark web, and the panel.
Dark web (page id `'darkweb'`, the secret achievements) is listed only while `showDarkWeb` is true (a secret is
earned). Selecting the Progress bottom tab opens Achievements; reselecting it cycles the visible tabs with
wraparound, and arrow keys move over the visible tabs only. When
Achievements is disabled, Progress opens Milestones without a tablist. The Dark web pane is violet
edge to edge; when it is primary, the shared navigation also takes its palette. The dotted frame
continues to surround the achievements, earned fictional reward lines wrap in place, and companion panes retain the normal theme. On iPhone
the tab bar stays native Liquid Glass and switches its selection tint to violet only in Dark web.

## `ManualGameFeedback`

Successful manual Compile, Scale Up, Overclock, Purge, Reformat and Reboot play a compact status sequence.
The same committed visual beat triggers optional native iPhone haptics. Auto-Purge, Auto Scale Up and
Auto Overclock silence the corresponding feedback while enabled, even for a manual override; pausing
automation restores it. Eligibility is evaluated before the action, so the manual Purge that unlocks
Auto-Purge still plays. Accepted taps on other controls, including Pings and ordinary buys,
give one soft, low-intensity tick on supported iPhones. They do not add a pulse to a dedicated
cue. Disabled controls, rejected activations, swipes, automation, offline progress and background
play stay quiet. A Factory tier balance rising from zero gives one subtle game-event tick
per live update, including when production or an autobuyer fills it. Each tier stays quiet until
three seconds have passed since its last refill; a suppressed refill restarts that wait. A purchase that already
has a tap tick does not add a second one. Loading progress and offline catch-up are silent.
Settings → Feedback → Haptics has separate switches for taps and game events.
Existing players inherit their old Haptics setting for both until they customize either switch.
Turning off game-event feedback does not replace those cues with the tap tick.
Reduce Motion uses a steady cue without any wait.

The first Compile, Purge and Reboot get a longer sequence, up to 780 ms, 900 ms and 1450 ms
respectively. Only their affected production is briefly held: the new Data Stream, the Factory, or
the systems Reboot resets. Other programs and Sprint/Hackathon wall-clock deadlines continue.
The action saves normally at commit. The short-lived presentation marker is not written to saves
and is cancelled on backgrounding, so reload does not replay it or repeat the operation.

## Achievement notification controls

Settings → Feedback → Achievement notifications keeps the toast duration slider beside two device-local
options, both on by default. Swipe left or right across a toast to dismiss it, or use its close
button. Expanding a toast holds new notifications and pauses all visible dismiss timers. Closing it restarts every remaining toast’s full display time, with dismissals staggered by 250 ms in arrival order.
With both options off, notifications are read-only and taps pass through to the game.

## `Button/index.jsx`

styled button (`.jsx`, not `.js` — see `ButtonContent` below, which needs JSX); accepts a semantic `variant` prop (`primary`/`success`/ `prestige`/`info`/`smart`/`neutral`/`ghost`/`danger`/`plain`) resolved against `theme.color` tokens (`accent`/`good`/`warn`/`info`/`violet`/`textMuted`/ `textMuted`/`danger`/`text` respectively — `prestige` deliberately maps to `warn`, the token whose own palette comment already documents it as "prestige gold"; `plain` maps to plain body `text`, for a control whose enabled state should read as ordinary text rather than an accent color, e.g. the tier row's Buy button) via a small internal `VARIANT_TOKEN` map, so a variant automatically renders correctly in both dark and light mode. `variant` is consumed purely internally to resolve a color and is filtered from the rendered DOM node via `styled.button.withConfig({ shouldForwardProp })` — it is not a real HTML attribute, so it must never leak onto the underlying `<button>` (unlike the raw `color` prop below, which happens to also be a valid, if obsolete, HTML attribute name and so was never flagged by styled-components' own unknown-prop filtering). A `variant` combined with `disabled` automatically resolves to `theme.color.disabled` instead of its normal token — so a caller expressing an affordability-style toggle (enabled → semantic color, disabled → muted) only passes `variant` + `disabled`, it doesn't also need to hand-ternary between the variant's token and `theme.color.disabled` (see the tier row's Buy/tickspeed-multiplier/XP-consume buttons in `MainPage/index.jsx`, migrated onto this in #138). The older raw `color` prop (a literal hex/CSS-color string) is **deprecated but still fully supported** for call sites that haven't migrated to a `variant` yet — `resolveColor` prefers `variant` when both are given, and falls back to `color` when no `variant` is passed; a raw-`color` caller gets no automatic disabled-color override and keeps full manual control of its own disabled-state color, exactly as before (no defaultProps — React 19 dropped defaultProps support for function components, so it's a silent no-op there). The button's own background is `theme.color.surfaceSunken` (previously a hardcoded `#262626`). The `$pulse` glow's CSS custom property (`--glow-rgb`) is derived generically via a small `hexToRgb` helper from whatever color `resolveColor` resolves to (variant-token hex or a literal hex `color`), with a tiny `NAMED_GLOW_RGB` fallback table only for the handful of non-hex CSS keyword colors legacy callers still pass (e.g. `white`) — this replaced the old hardcoded-per-literal-color `GLOW_RGB` map, so the glow now works for every variant/token color in both themes without enumerating each one. Optional progress-fill props (`$progress`, `$secondaryProgress`, `$progressColor`, `$secondaryProgressColor`, `$pulse`) still render as an on-button gradient fill (the exported `progressFill` css reads its stops from `--fill-start`/`--fill-end`, which the exported `withProgressVars` puts on the inline style through `.attrs`, so a ticking value never mints a new class; **anything that uses `progressFill` must also use `.attrs(withProgressVars)`** or its fill renders empty) (reduced alpha when `disabled`; the fill's own default colors are `theme.color.good`/`theme.color.warn` when a caller passes neither `$progressColor` nor `$secondaryProgressColor`), a `:focus-visible` outline colored from the button's resolved color, no opacity-based disabled dimming (color + cursor signal disabled state instead), and `display: flex` with `align-items`/`justify-content: center` so plain (icon-less) button text still centers normally. In game styles (`theme.game` set) the `gameButton` block adds a 2px beveled frame with a solid ledge the button sinks into when pressed (see `docs/THEMING_REFERENCE.md`). Also exports `ButtonIcon` (a `flex: 0 0 auto` span, pinned to a fixed-width slot on the left) and `ButtonLabel` (`flex: 1 1 auto; text-align: center`, filling the remaining space) — together they keep a button's leading icon at a stable left position regardless of the label's length, while the label itself still reads as centered in the space after the icon, rather than the old behavior of the whole icon+label string sliding left/right together as one centered block. `ButtonLabel` also carries its own `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` (needed even when the outer `Button` already clips overflow, since a flex child's own text doesn't inherit an ancestor's ellipsis truncation — without this a label too wide for its shrunk flex share renders as a silent hard cut mid-character instead of a visible `…`). `ButtonContent` is a small helper component that splits a pre-formatted "🛒 Lv.10 $100"-style string into `ButtonIcon`/`ButtonLabel` at the first space — **only when the text starts with an icon glyph** (`ICON_START`: not a letter/digit/currency/bracket/quote/sign), so plain-word labels ("Redeem code") stay one centered label; element children (e.g. `<Money>`) render as-is inside one `ButtonLabel` instead of being stringified to "[object Object]" (both real bugs, fixed together; `components/Button/index.test.jsx`). Accepts either a single string child *or* a caller mixing literal text with an embedded `{expression}` (e.g. `<ButtonContent>Cost ({formatAmount(x)} B)</ButtonContent>`) — JSX gives such mixed content to `children` as an **array** of text/expression segments, not one string, so `ButtonContent` joins an array with `''` before splitting (fixed after a real bug: joining with plain `String(children)` instead invoked `Array.prototype.toString()`, which joins with a bare comma — silently splicing a "," into the rendered label at every interpolation boundary, e.g. `"Invest for Double Production (,1, B)"`). Callers can still reach for `<ButtonIcon>`/`<ButtonLabel>` directly if they want more control over icon/label boundaries than the first-space heuristic gives. Also exports `VisuallyHidden`, a clip-hidden node used both for a nested `role="progressbar"` and for supplementary `aria-describedby` text

## `DiskArrayRow/index.jsx`

styled (`.jsx` — needs JSX) one Disk array's full STATUS detail for a single size. The ONE clickable
element is an empty disk of a write-cache size (any size above its pool's smallest, while
`isDiskFillExpediteAvailable`): it renders as a `<button>` calling `actions.expediteDiskFill(size)`,
which fills it from smaller full disks and Staging at once; the queued disk then reads
`aria-label="empty … disk queued for filling"` with a dashed info border. Byte Foundry funds Byte Factory pull-based and fully
automatically, every tick (`tickDiskPull`/`tickDiskLevelOneCachePull` in `engine.js` — see
src/CLAUDE.md's "Economy model"); the manual Redeem button and the cache-release-to-Bits control this
component used to expose were both retired along with that mechanic. Only when
`isDiskReadCacheEligible(size)` is true (the pool's own smallest size, the one whose Data Lake
sub-slot is ×1 — every larger size fills via its write cache (from Staging) and renders no read
cache strip at all) does it show a `DISK_CACHE_BLOCK_COUNT`-block **read cache** strip of thin flat
blocks (`aria-label="… read cache"`, `1rem` tall), directly above its disks. **Every row (#1142) is a
`LabeledRow`: a fixed `3.4rem` right-aligned label column stating the size ONCE with its unit, then an
unlabeled strip** — read cache `formatCacheSize` (bit-scale, e.g. `1 Kb`), write cache `→ <formatDiskSize>`,
disks `formatDiskSize` (Byte-scale, e.g. `1 KB`); the label is `aria-hidden` (the strip's group
aria-label already names it). Full blocks/disks are accent-tinted. A full block gets an accent-colored border (matching a full `DiskSquare`'s own
convention below); a partially-filled block (whether filling UP from Staging or draining DOWN during
a flush to disk) renders a proportional `CacheFillIndicator` overlay growing left-to-right — accent-
colored while filling, info-colored while flushing — so the fill level itself is always visible, not
just the full/empty extremes (`title` also reads e.g. "Filling from Staging (40%)" once partially
filled). Then an optional **write cache** progress row when
`intro.diskWriteCache[size]` is active (`DISK_LADDER_SIZE_MULTIPLIER` (10) segmented squares while
collecting — each a tenth of the disk, filling from Staging or, when expedited, from smaller disks; solid
bar draining left-to-right while flushing — an expedited transfer pauses on tier match), then a fixed `DISK_ARRAY_LADDER_CAP`-circle (9) disk strip that **always** keeps all 9
circles on one unbroken row at every viewport (circles flex-shrink together — never wraps to a
second row; `max-width: 2rem`, spaced across the row), cells carry NO text. Shapes carry meaning: disks
are circles (spinning disks) — squares are reserved for future SSDs. No external array header and no
`"Cache"` / `"Disks"` row titles; built/full counts stay visual. A full disk
about to be auto-pulled this tick (`isDiskPullEligible` — full, matching its tier's current level,
and that level at zero progress) renders `$pullEligible` (good/green, pulsing, `aria-label="…disk
pulling into <tier>"`); any other full disk (blocked by partial tier progress, "too early," or
stranded past its tier's current level — see `isDiskStrandedByAdvancedTier`) renders as a plain
full circle, `aria-label="full … disk"`, with the distinguishing detail only in `title`.
Instructional copy lives in `title`/`aria` only (no under-strip ActionHint). There is no deposit
control of any kind here — Storage Disks no longer feed a Data Lake at all (that mechanic now feeds
lakes directly from pool overflow, see docs/FOUNDRY_MECHANICS_REFERENCE.md's "Data Lakes"); a fully-built, stranded array's
disk instead just sits full and idle until its tier's level matches again (see CLAUDE.md's "Data
Lakes"), not through this component. While `intro.diskBuild?.size`
matches this size, a plain centered `"Rebuilding <size> x <N> array - Ready in Ns"` status line
replaces the cache strip (disk circles stay, showing "not yet built"/"rebuilding" status; `<size>`
via `formatDiskSize` e.g. `1 KB`, `<N>` is the 1-indexed disk under construction). Neither size
label uses `text-transform: uppercase` — deliberately, so lowercase `b` (bits, Cache) never
visually collapses into uppercase `B` (Bytes, Disks); see src/CLAUDE.md's "Economy model" for the
`Kb`/`KB` distinction this exists to preserve.
Takes `{ actions, size, state }` (a slice of the `game` object each caller already has) rather than
the whole `game` prop, since it renders per-size and both call sites map over multiple sizes —
`actions` is unused now that the component is non-interactive, kept in the prop signature only so
both call sites don't need a special-cased destructure.
Extracted so both `ByteFoundryPage` (every size from `getDiskSizesToShow`, ascending continuous
sections) and the thin `StoragePage` wrapper render this detail identically.

## `ByteFoundryPage` pool layout

`ByteFoundryPage` keeps one shared Data Stream section containing the "Upgrade Data Stream" action and the
common Provision Disk control. It renders one derived `PoolCard` per VISIBLE storage pool
(`getVisibleStoragePoolCount` — PURE Capacity-based: the Data Stream's own raw Capacity crossing
that pool's `getPoolCapacityUnlockThresholdBits`, with NO disk-build dependency; see "Pool liveness
is Capacity-only" in CLAUDE.md, in ascending order, `aria-label="pool N"`),
titled "`<symbol>` Pool" (e.g. "KB Pool" — no index number or tier name), all inside one
`FillableStatCard` tap tile (the same component the Data Stream card's own tile uses): a compact `TitleRow`
with the title left, buffer balance centered and speed right, then a `CapacityBonusRow` with capacity
left and the ETA or active Ping bonus right. The ⚡ Speed/Bandwidth figure is the effective value, tinted by the fill multiplier; a pool's is its actually-available fill speed (`getPoolAvailableFillRate` × multiplier), not its theoretical Bandwidth, even while its lake drains. A pool's figure is a button (`aria-expanded`, above the stretched tap button) that opens `SpeedDetailsPopover` with: fill speed now, available rate before the multiplier, theoretical Bandwidth, Data Stream bitrate, the share earlier pools take (pool 2+), the fill multiplier split into fill-level and ping-bonus parts, staging %, time to full, and the Data Lake drain rate while draining. A note appears when the Data Stream limits the pool below its Bandwidth. From MB onward the Data Stream title toggles the Foundry speed slider, and each expanded pool exposes the same control for its own override. Once the main game unlocks it is a `DataStreamTile` div with a stretched `PoolTapButton` ("ping to generate a bit") behind `PoolTileContent`, so its ⚡ figure (`getDataStreamDeliveredRate` — base Bitrate × Compute Boost × fill multiplier) is its own button. That button opens "Data Stream bitrate": Bitrate now, Base Bitrate, Compute Boost (when active), the fill multiplier and its two parts, Bitrate exponent, what pools reserve, the upgrade bar's draw, buffer %, time to full, and the next Bitrate upgrade's result. The running upgrade tile's ⚡ draw (`getRunningUpgradeDraw`) opens "Upgrade Capacity/Bitrate draw": draw now, Base Bitrate, what the stream delivers, progress, time left, and the result. One popover is open at a time. Pool 1's own threshold — 1 KiB — is
deliberately set equal to `isStorageUnlocked`'s own reveal gate (`INTRO_DISK_UNLOCK_CAPACITY`), so
the whole Storage section and pool 1's card reveal at the same instant, with pool 1 already showing
a clean "1 KB" Capacity rather than a value mid-decade. Only the largest unlocked pool is expanded
initially; earlier pools remain visible as compact summary disclosure buttons with `aria-expanded`
and reveal, when opened, their three `DiskArrayRow`s followed by that pool's own `DataLakePanel`
block (`bare`, `tierIndex={poolIndex}`) — each pool's Lake lives inside that pool's own card,
directly below its disks, not in a separate panel after all the pool cards.

**`LeadIcon`** (`components/LeadIcon/index.js`) — styled `span`, always `aria-hidden`, wrapping a line's leading emoji in a fixed 1rem box (0.75rem glyph, 0.25rem right margin). Every leading icon on a Foundry tile (Data Stream / pool / Data Lake / Upgrading title, the 🌊/📶 second line, the lake's 🏷️ cost) uses it so the text after the icon starts at the same x on both lines. Put it inside the first text span of a flex title so the container's `gap` doesn't add to its spacing.

**`SpeedDetailsPopover`** (`components/SpeedDetailsPopover/index.jsx`) — `{ anchorRef, id, onClose, title, rows: [{ label, value }], note?, children? }` (`children` replaces the rows). Rendered by the caller only while open; portals a `role="dialog"` panel to `<body>`, fixed just below the anchor and right-aligned to it (right edge clamped 8px from the viewport; flips above the anchor when it would overflow the bottom, else clamps to the viewport; re-measured every render). Opening moves focus to the panel (`preventScroll`); closing returns focus to the anchor if focus was inside. It calls `onClose` on a pointer press outside both the panel and the anchor (the anchor's own click toggles), any wheel, touch-move or scroll whose target is outside the panel (including over the anchor), Escape, or a window resize. Clicks inside stop propagation so they never reach the anchor's React ancestors.

`DataLakePanel` (`bare tierIndex={poolIndex}`; optional `section="header"`/`"body"` splits the title+stats rows from the fill tile/squares, a collapsed pool card renders `header` — its big centered text is the next Booster's affordability — `getDataLakeBoosterProgressPercent`, e.g. "87%" — above a thin `ThinProgressBar` of that same percentage, reused by ByteFoundryPage's running-upgrade tile; the real lake balance shows only in the expanded header, whose header also keeps its thin bar (#1142) and whose body renders the filled 1-unit buffer pill, an in-flight transfer caption + thin bar, and ×1/×10/×100/×1000 disk squares in the pool's fixed unit) renders one lake as a single self-contained block —
not a labelled table row: a header row pairing the lake's title ("`<symbol>` Lake", e.g. "KB Lake" —
the size unit is always part of the visible name) with a single next-Booster-cost control in place of
a lifetime-purchased-count readout (the cost figure alone is self-explanatory — see below for what
this control does); laid out like a pool/Data Stream tile (`LakeHeader`): name top-left with the Booster target price + buy control (🏷️) under it, ⚡ current fill speed top-right (the pool's Bandwidth while the lake drains/overflows automatically, else 0), the filled amount (full disks plus the open slot, `formatPoolBalance`) big and centered, and 🗜 Flush Pool / Scale Out under the speed when offered (otherwise `⏳ time left` there — `(next Booster cost − filled) / fill speed`, shown only while still short of the cost, the lake can hold it, the Booster entity isn't at cap, and the lake is filling); then the one-unit buffer as a filled `LakePoolTile` pill showing "`<fillBits>` / `<buffer size>` buffer"
or "Locked · 0 / `<size>`" before `isDataLakePoolReady`. Deliberately keyed off `isDataLakePoolReady`, NOT
`isDataLakeBoosterUnlocked` — the latter's old-save-compatibility fallback can read true (correctly
keeping Boosters purchasable) for a pool that has never built a real disk, where this tile would
otherwise show live-looking fill data the engine can never actually advance; then one row of disk squares
(`LakeSquare`, capped at `max-width: 2.5rem` so a lone square at a fresh capacity level doesn't
stretch to fill the whole row) per sub-size present at the lake's current capacity level (×1/×10/×100,
smallest first, each capped per `DATA_LAKE_SUB_SIZE_DISK_CAPS` — 9/9/9, one unit short of that
level's own capacity; the level's own last unit fills through the lake's own retained buffer instead
of a disk square, see `getDataLakeNextFillSubSize` in `engine.js`), each row a `LakeLabeledRow` (the size
once, in the pool's fixed unit, e.g. `10 KB`, then unlabeled circles — same rule as `DiskArrayRow`) — the
same "one unbroken row
per size" shape `DiskArrayRow` uses for Storage — a lake disk just fills and completes, with no
pull-eligibility distinction to render — the one currently-open slot shows a live left-to-right fill toward its
own full size, but only once `isDataLakePoolReady` (same gate as `LakePoolTile` above, and for the
same reason — otherwise a legacy save's residual `fillBits` would render this square as actively
filling); before that it renders as an ordinary empty slot. **There is no bottom actions row at all**
— the old separate 💧 Fill button, Buy/Scale-Out/locked ternary, and 🔁 Auto/Manual toggle are all
gone, replaced entirely by the ONE header-row control mentioned above (see
`docs/DESIGN_HISTORY.md`'s "one-shot Data Lake conversion" entry). That control renders one of, in
priority order: (1) while `isDataLakeAutoConvertActive` (a conversion is mid-flight), an inert
`🏷️ <next Booster cost> → <Power item symbol>` status label — no longer clickable; (2) once the matching compute-ladder
entity is already at its own effective cap, the same `🏷️ <cost> → <Power item symbol>` text as a status label explaining
the entity is full; (3) whenever genuinely affordable right now (`isBoosterPurchaseAvailable`), a
clickable `🏷️ <cost> → <Power item symbol>` button (`actions.startDataLakeAutoConvert(tierIndex)`) that buys immediately;
(4) otherwise, IF the Storage array corresponding to the lake's CURRENT capacity level is fully built
(`isDataLakeCapacityDoublingAvailable` — the pool's smallest ×1 array for level 0→1, middle ×10 for
1→2, largest ×100 for 2→3 — not the lake's own Booster cost any more), an "⚡ Scale Out" button
(`actions.doubleDataLakeCapacity`, HIDDEN rather than merely disabled before that array is complete);
(5) once its matching Storage pool is actually ready to feed it (`isDataLakePoolReady` — has built at
least one real disk this era; deliberately NOT the looser `isDataLakeBoosterUnlocked`, which also
passes under a legacy `boostersUnlocked` latch alone — starting a conversion there would arm
`autoConvertActive` with no way for it to ever bank anything, leaving the control stuck showing
"converting" forever — see `docs/DESIGN_HISTORY.md`) but not yet affordable, a clickable `🏷️ <cost> → <Power item symbol>`
button that also calls
`actions.startDataLakeAutoConvert(tierIndex)` — this time arming the one-shot `autoConvertActive`
flag: `tickDataLakeAutoConvert` (engine.js, run every tick) then automatically draws from this pool's
own buffer (the same source a standalone Fill click used to) until the cost is banked, buys exactly
1, and clears the flag, at which point the control drops back to state (1)'s inert label for the
whole duration — "one click fully automates the sequence to fill up and then convert it into a
Booster, then stop," never a persistent auto-buy loop; or (6) before unlock, the same `🏷️ <cost> → <Power item symbol>`
text as a plain non-interactive status label. Cost/capacity figures render via
`formatDiskSizeInPoolUnit` — this lake's own FIXED unit, e.g. always "KB" for the KB lake, never
auto-converting up even past 1000x — rather than `formatDiskSize`'s auto-nearest-unit pick, since a
maxed lake's own capacity legitimately reaches that boundary. Buy/start-conversion and Scale Out are
**not guaranteed mutually exclusive** (that held only under an old cost-based Upgrade condition —
see `docs/DESIGN_HISTORY.md`), so the control always prefers Buy/start-conversion whenever it's
genuinely available — even with Scale Out ALSO available (e.g. right after the buffer just filled
enough) — since Scale Out's own `doubleDataLakeCapacity` drains whatever the lake currently holds as
its cost, and unconditionally preferring it would silently redirect a Booster purchase the player
wanted into a capacity level-up instead; Scale Out only claims the slot once Buy/start-conversion
isn't an option. Starting a conversion is refused outright (`isDataLakeAutoConvertStartAvailable`)
once the entity is already at its own effective cap. Every figure is a real, minimally-labelled
number — no "Deposited"/"Capacity"/"Bought"/"Next" column headers — matching the rest of the page's
"big number, few words" convention. `ComputePage` no longer has any Booster-buying control of its
own — Foundry's `DataLakePanel` is the only place to buy or convert one. Omitting `tierIndex` falls
back to every visible-with-activity lake
(`getVisibleLakeTierIndexes`), each rendered as its own block stacked in a `LakesList`, optionally
wrapped in one shared `StatCard` (`bare = false`) — retained for reuse/tests; no current caller uses
this mode.

### Foundry buffer summaries

The Data Stream and pool buffers share a two-row summary. The title and speed stay on the
first row, with capacity and the ETA or active Ping bonus on the second row. Each balance
uses 28 px at the default text size while its own Ping bonus is inactive. The idle balance
spans both rows and is centered in the tile. During Ping, the compact balance is centered
on the first row above the bonus bar. Equal side columns preserve centering at every pane width. A live fill and drain can show capacity when the remaining gap is within the
last displayed place in the capacity unit and either both transfers cover that gap or the balance
is steady. From MB onward, the Data
Stream title toggles the Foundry speed control, collapsed by default. Each expanded pool can
follow the Data Stream or set its own speed. Both controls use 1× steps and the same cooldown.
An expanded pool's one-unit Lake buffer uses a filled pill with the balance overlaid.

## `BoostBadge/index.jsx`

Glow helpers for anything an active Compute Boost multiplies (no badge — the glow is self-explanatory; `BoostTimerBar` states what is boosted) — the Data Stream (`tickIntroProduction`) and the
first `getComputeBoostCoveredTierCount` Factory tiers (`tickGame`). Exports:

- `boostGlow` — css mixin (`${props => props.$boosted && boostGlow}`) giving a card a pulsing
  `warn`-colored box-shadow (static under `prefers-reduced-motion`). Overrides the card's own
  `box-shadow`/`animation` while boosted.
- `isDataStreamBoosted(intro)`, `isFactoryTierBoosted(intro, tierIndex)` (0-based ladder index),
  `getComputeBoostDescription(intro, tierIndex = 0)` (0-based Factory tier; that tier's own summed multiplier, only the lanes covering it, whole-lane time left and waiting boosts; null when no lane covers it), `COMPUTE_BOOST_LABELS`.

Used on ByteFoundryPage's `DataStreamCard` (glow + badge after the Speed figure, tap button described by it) and MainPage's
`TierLine` (glow + a line in the tier's details list).

## `Switch/index.js`

Styled `<button type="button">` on/off switch (pill track + sliding knob; `$on` drives the visual,
`theme.color.good` when on / `textMuted` when off; reduced-motion aware). Callers pass
`aria-pressed` and an `aria-label` for the accessible name. Used by `BuyMaxToggle` and every owned Firmware →
Automation row.

**`AutoBoostPresetPicker`** (`{ value, onChange }`): the shared Turbo / Balanced / Eco setting for automatic boost spending (`aria-label="default boost preference"`), used on Firmware → Automation.

**Segmented choices (UI convention).** A pick-one control (e.g. Firmware’s Default Boost: Turbo / Balanced /
Eco) is full width, one equal-width button per option with a text label with its icon (`🍃 Eco`) — never a row of
small icon-only squares — and the selected option is identified by styling alone (no tick): `prestige` variant plus a tinted fill, 2px border and bold label.

## `BuyModeToggle/index.jsx`

`{ game }` — segmented two-button choice (`role="group"` `aria-label="buy mode"`; buttons `aria-label="buy level mode"` /
`"buy single mode"`, `aria-pressed`): **Bytes** (code `level`, default, `game.buyUnitMode` false) or **Bits** (code `single`; one unit per manual Factory Buy
and per tier autobuyer attempt). Calls `game.setBuyUnitMode(bool)`; per-device (`tens_buy_unit_mode`). Used only on Firmware →
✦ Prestige → Purchasing; mechanic in `src/CLAUDE.md` "Buy mode".

## `BuyMaxToggle/index.jsx`

`{ game }` — the Buy max mode toggle. Renders nothing until `isBuyMaxUnlocked(game.state)` (the Click fast, buy max
achievement, or the legacy PP-bought flag); then a `components/Switch` (`aria-label="Toggle buy max mode"`,
`aria-pressed`, `$on`) that calls
`game.setBuyMaxMode(!game.buyMaxMode)`. Used only on Firmware → ✦ Prestige (`pages/PerksPage`'s Purchasing row); mechanic in
`docs/ECONOMY_REFERENCE.md`'s "Buy max mode".

## `ConfirmDialog/index.jsx`

styled (`.jsx`) in-game confirm overlay — theme `StatCard` + Cancel/Confirm `Button`s, fixed
dimmed backdrop, Escape / backdrop-click cancel. Replaces native `window.confirm` for irreversible
actions so the prompt matches the rest of the UI. Takes `{ open, title, children,
confirmLabel, cancelLabel, confirmVariant, onConfirm, onCancel, ariaLabel, confirmDisabled = false }`
(`confirmDisabled` blocks a double confirm while async work runs; `onCancel` is read through a ref,
so an inline arrow doesn't re-steal focus each render). Used by `SettingsPage` for Reboot and
Cloud save's Delete account and data. Capacity ×2 on `ByteFoundryPage` does **not** use
this component — it fires immediately on click, with no confirm prompt (see `docs/DESIGN_HISTORY.md`).
It renders in place, so inside a modal `<dialog>` (the Settings utility sheet) it stays in that dialog's top layer;
inside an enabled `SidePanelLayout` (`useInSidePanelLayout()`, wide or not; once portalled, an open confirm stays
portalled until it closes, so the layout turning off never remounts it) it portals to `<body>`, since the sticky panel is its own stacking context and the overlay would sit
under the nav rail.

## `Money/index.js`

styled money/amount display; color from `theme.color.text`, with its own `font-variant-numeric: tabular-nums` (belt-and-suspenders alongside `RootDiv`'s page-wide rule, so the display reads correctly even if ever rendered outside `RootDiv`). No `defaultProps` — React 19 dropped defaultProps support for function components, and `styled.b` doesn't need it either; the old `Money.defaultProps = {}` was already a dead no-op, removed

## `OfflineProgressNotice/index.jsx`

styled (`.jsx` — needs JSX) "Resumed from sleep ... simulated N of progress at 50% speed" notice,
extracted out of `MainPage` so both `MainPage` and `ByteFoundryPage` can render it — offline progress
(computed at mount by `useIncrementalGame.js`'s `computeInitialGame`, and again at any point
mid-session that its live tick loop detects a real-world gap since its own last tick — see
`docs/ECONOMY_REFERENCE.md`'s "Offline progress" section) already applies to the Byte Foundry
mechanically regardless of which page renders it (`tickGame` runs `tickIntroProduction`/
`tickIntroAutoInvest` unconditionally, every tick, so `applyOfflineProgress` already catches the Byte
generator's passive production and auto-transfers up while the game was away), but the notice itself
used to only ever render inside `MainPage` — a player landing on (or still gated to)
`ByteFoundryPage` after being away got no acknowledgment of it. Takes `{ offlineProgress,
dismissOfflineProgress, claimOfflineAdReward, capRaisable = false, monetization = getMonetizationService() }` (`capRaisable` = `isSleepModeCapRaisable(state)`: only then does the capped hint add "Raise the cap in Upgrades → Prestige"; Escape or the backdrop declines, keeping 50%; the first
three are `useIncrementalGame()` fields; when the summary isn't `rewardClaimed`,
`getOfflineRewardBonusSeconds` > 0, and either `monetization.adsAvailable` (and `adsBlockedByConsent()` hasn't said UMP refuses ads, nor confirmed it after a `consent_unavailable` result — a failed lookup shows the retryable "No video" message instead) or the player is ad-free
(`removeAds`/`adFree` entitlement, followed live via `subscribeEntitlements`), the 100% offer **replaces**
the close button: one full-width primary button — "▶ Watch a video for 100% speed", or "⚡ Claim 100% speed"
with no video for ad-free players — naming the extra progress ("+1h 0m more progress · or keep 50%") and
carrying the countdown fill, so letting it run out keeps 50%; a ghost "Remove ads" purchase sits under it
while `getRemoveAdsOffer()` is `'available'`; a `busy`/`load_failed`/`failed_to_show`/`ads_unavailable` result adds a one-line status, a skip stays silent; the countdown pauses while a video or purchase runs) as props and renders
`null` when `offlineProgress` is `null` — which includes a short absence at or below
`OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS` (10 minutes): progress still applies (at 100% speed),
but `game/gameSession.js`'s `computeOfflineCatchUp` deliberately withholds the summary object so this
notice never renders for it (see `docs/ECONOMY_REFERENCE.md`'s "Offline progress" section) — the "at
50% speed" wording below is therefore always accurate whenever the notice does render, since that only
happens once the reduced-speed path is the one that ran. `offlineProgress` is not a one-shot value — a mid-session
gap detection can produce a fresh object any number of times in one mount — so the countdown/fade/
auto-dismiss state (`OFFLINE_NOTICE_AUTO_DISMISS_MS` = 10s, `OFFLINE_NOTICE_FADE_MS` = 400ms,
`OFFLINE_NOTICE_PROGRESS_INTERVAL_MS` = 100ms) is (re)armed by an effect keyed on the
`offlineProgress` object reference, not a one-time lazy initializer, so a later event restarts the
countdown instead of inheriting an earlier (possibly already-elapsed or -dismissed) one's timing.
Renders as a dimmed, centered overlay (tapping the dimmed area dismisses; `aria-label="offline progress
notice"` on the card) with a "Resumed from sleep" heading, Away / Progress made figures, a `role="meter"`
catch-up speed bar and, when capped, a Sleep mode cap hint. With no offer (web, already claimed) the single
button is "Continue" (`aria-label="Continue: dismiss offline progress notice"`); either button holds the hidden
`role="progressbar"` counting down to auto-dismiss. Used by both `MainPage` (right after `Header`)
and `ByteFoundryPage` (right after the page title), each supplying its own slice of the `game` prop
they already receive.

## `AchievementToasts/index.jsx`

Props `{ state, baseline, durationSeconds }` (`baseline` = hook's `achievementBaseline`: `{ epoch, earned }`). Fixed top stack (z-index 1010, above the first-Purge takeover), one persistent `role="status"` live region (`aria-atomic="false"`). Newly earned achievements (diff of `state.achievements.earned` vs. the baseline) queue; a toast starts when the tab is visible, fewer than `ACHIEVEMENT_TOAST_MAX_VISIBLE` (5) show, and ≥ 0.25 s (`ACHIEVEMENT_TOAST_STAGGER_MS`) passed since the previous start; it stays for the device-local Settings duration (3–15 s, in 1 s steps; default 10 s), counted from when it starts. The Settings slider previews while dragged and commits on release; crossing 5 s without selecting it does not award the secret. `earned` is the save's map before offline catch-up; a new `epoch` (slot switch, import, reset, Dev Mode) rebaselines and drops queued toasts. Timers are cancelled on unmount and re-armed on StrictMode's remount. Each toast shows any optional unlock flavor text above the achievement's very short reward (`getAchievementShortReward`). A secret achievement's toast is an incognito card instead (`$secret`, `data-secret`): fixed dark private-window palette in both themes, dashed violet edge, mono font, title `🕵️ Secret unlocked`, the name "decrypting" from a blur (static under `prefers-reduced-motion`), with the same duration as regular notifications.

## DailyThought

A nonmodal, dismissible pun that does not capture focus or intercept input outside its close button.
The first visible play session on a fresh installation never shows or spends a thought, even after
Compile. A later foreground session can show it on the same day. Existing progressed games remain
eligible on upgrade. App only enables it after Compile on the normal Foundry or Factory and defers to guides, critical feedback,
achievement toasts, modal/utility UI and offline notices. It waits for 750 ms of clear foreground,
then announces politely and auto-dismisses after 10 seconds. The rotation index, exact last-shown
copy and its **local calendar day** live solely in device storage (`tens_daily_thought`); loading,
switching or importing progress cannot replay it. Settings → About → Thought for the day reads
the same copy without claiming another day or replaying the card. The row only exists for a shown
thought on the current local date. Suspended tabs do not claim it; a foreground resume on the next
day can show the next thought, but midnight during continuous play does not inject a new toast.
Web Locks serialize the claim across browser tabs, and a queued claim is canceled when the screen
ceases to be eligible. The native single-WebView app can fall back to a local claim if Web Locks
are unavailable; a browser without coordination support does not show the card.


## `IncompatibleSaveNotice/index.jsx`

Blocking overlay (`.jsx`) shown when the active save slot was cleared on load because its on-disk
payload predates the current schema (`getSaveIncompatibilityReason` in `storage.js`). Takes
`{ onDismiss }` only — the incompatible save is already discarded before first render;
`useIncrementalGame` exposes the reason code as `incompatibleSaveReason` and
`dismissIncompatibleSaveNotice` clears it after the player acknowledges. Renders a fixed full-screen
scrim (`role="dialog"`, `aria-modal="true"`, `aria-labelledby` on the **Save not
compatible** heading), explanatory copy, and a single **Start fresh** button
(`aria-label="Start fresh with a new save"`). Rendered once at the `App.jsx` root (not per-page).

## `ItemDetails/index.jsx`

Compact stat-tile grid for expanded item details (Factory tier rows, Firmware `UpgradeRow`s). Props:
`stats` — `[label, value, hint?][]`, one `<dt>`/`<dd>` tile each (`key` = label, so labels must be unique);
`note` — optional muted line under the grid (falsy hides it). Auto-fit columns (`minmax(min(100%, 7.5rem), 1fr)`),
theme tokens only (`border`, `surfaceSunken`, `text`, `textMuted`).

## `StatCard/index.js`

styled card container used for every panel; background/border/text/ `border-radius`/elevation all resolve from theme tokens (`theme.color.surface`/`surfaceRaised` per `$raised`, `theme.color.border`, `theme.color.text`, `theme.radius.md`, `theme.shadow.sm`) rather than hardcoded hex — see "Theming" below. Under a game theme style (`theme.game` set) it also takes `theme/game.js` `gamePanel` (framed border, bevel, drop shadow); Classic is unchanged. `$raised` is a boolean prop switching the base `surface` fill for the lighter `surfaceRaised` panel tone (dark mode) / relying on `shadow.sm` for depth (light mode, where both surface tokens are white) — unused by any call site yet, added as the minimal elevation seam later hero/elevated-panel work (e.g. the top-HUD/prestige redesign issues) can consume without another StatCard change. Every `styled(StatCard)` caller in `MainPage` (tier rows, Scale Up/Global Tickspeed cards, the sticky balance cards, PP Upgrades categories) still layers its own hardcoded accent overrides (e.g. `ScaleUpCard`'s `featureCard('#0e7490')` left accent stripe) on top — migrating those call sites onto tokens is later token-migration sub-issue work, not done here

## GuideSheet

`GuideSheet` renders one registry step at a time in a native modal dialog. The default is a
small theme-aware sheet; `presentation: 'full'` fills the viewport for the opening story and
major system reveals. Both respect safe areas, focus the active heading, trap keyboard focus,
and complete only through the last action. Escape and backdrop clicks do not skip a step.
Mechanic steps show replayable diagrams from the visual catalog. Progress meters, animated links,
and outcome cards demonstrate the order of actions; unrelated choices are shown side by side.
Reduced motion shows the whole diagram statically. The original explanation describes the dialog
for assistive technology. Guide versions and visit order are unchanged.

A new game shows only Ping at first. The first Ping briefly locks input and shows the one bit it added, then The Last Bit begins. Its pending scene and short-story version are stored together so a reload resumes the exact scene; older in-progress five-scene openings stay intact. Finishing records the per-guide acknowledgment
without firing a Ping. Returning games without an opening scene do not receive it retroactively.
The first Compile pauses the Foundry and ends the story with a final scene before the regular Byte Foundry guide. The Factory, Power, Purge, and Reboot also use full-screen guides; smaller controls retain sheets.
The Factory reveal uses a compact bootstrap note and the shared FactoryFundingFlow illustration.
The same illustration is available in Manual → Storage → Cache and automatic pulling. It shows two separate
automatic paths: a disk fills, completes an untouched matching level, and refills; cache supplies units to level 1
when no matching full disk can be pulled. The finite animation debits the source on launch and credits the destination on arrival; it can be replayed without changing game state;
reduced motion displays both end states without animation. It can open over the Foundry once
the Factory unlocks; its final action opens the Factory without triggering a purchase. The prologue
shares the Factory chapter layout, status pill, cards, and primary action, with a scene counter.
Milestones reads the major guide triggers, keeps one next goal visible, and records the opening
only for players who took the shift. Go Googol and completing the first Purge are separate events.

`App.jsx` chooses the highest-priority pending guide for a visible page and waits for notices,
confirmations, and toasts. Dev Mode can preview guide entries without consuming progress.
The live tick continues, and the native iOS tab bar uses the existing dialog blocker.
