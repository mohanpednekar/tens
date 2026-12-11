import { APP_NAV_BOTTOM_PAD } from 'components/AppNav'
import { boostGlow } from 'components/BoostBadge'
import Button, { ButtonIcon, ButtonLabel, progressFill, withProgressVars } from 'components/Button'
import Money from 'components/Money'
import StatCard from 'components/StatCard'
import { BITS_PER_BYTE, PURGE_THRESHOLD } from 'game/layers'
import styled, { css, keyframes } from 'styled-components'
import { gameOnly } from 'theme/game'

// index.html sets viewport-fit=cover so the installed-on-homescreen iOS app (black-translucent
// status bar, see docs/PWA_REFERENCE.md) draws edge-to-edge; without this padding the bottom-most
// tier row's Buy button ends up under the home-indicator safe area, where iOS won't let the page
// scroll far enough for it to become reachable at all (not just visually clipped).
// Fixed height of the pinned prestige-progress bar (see PurgeProgressBar below) — single-line,
// never wraps, so unlike TopPurgeBarSpacer this doesn't need a live ResizeObserver measurement.
// Reused by RootDiv's own bottom padding so page content never scrolls out from under the bar.
const PURGE_PROGRESS_BAR_HEIGHT = '2.5rem'

// The primary iPad Factory uses the full workspace, never a second page. Keep normal phone,
// split-companion, Sprint and narrow Slide Over density unchanged.
const tabletFactoryWide = rules => css`
  @media (orientation: landscape) {
    @container game-pane (min-width: 52rem) { ${rules} }
  }
`


export const RootDiv = styled.main`
  width: ${props => props.$sprint ? "100%" : "min(880px, calc(100% - 2rem))"};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: ${props => props.$sprint ? props.theme.space.xs : "calc(1.25rem + env(safe-area-inset-top))"} 0 calc(1.25rem + env(safe-area-inset-bottom) + ${PURGE_PROGRESS_BAR_HEIGHT});
  font-variant-numeric: tabular-nums;

  ${props => props.$tabletSinglePage && css`
    width: min(620px, calc(100% - 2rem));
    ${tabletFactoryWide(css`
      width: min(970px, calc(100% - 3rem));
      padding-top: calc(1rem + env(safe-area-inset-top));
      gap: .75rem;
    `)}
  `}
`

// Grid cells must never grow to fit their content — that's what lets a Buy button's or a stat's
// on-screen position stay fixed as the underlying number's digit count changes.
const gridCell = css`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const TierList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xs};

  ${props => props.$tabletSinglePage && tabletFactoryWide(css`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
      gap: .55rem .8rem;
    }

    > [data-tier-id] {
      min-height: 52px;
      border-radius: 12px;
    }

    > [data-tier-id]:has([aria-expanded="true"]) {
      grid-column: 1 / -1;
    }
  `)}
`

// One accent hue per tier (cycled by index, via theme.tierAccents — see theme/tokens.js),
// applied as a thin left-edge stripe on the row — purely cosmetic scanability, kept off
// text/buttons so it never collides with the semantic good/warn/violet/disabled coloring used
// for affordability elsewhere in the row.

// One-shot entrance for a tier row that unlocks during the current session (see
// $animateReveal below) — never replays on ordinary re-renders since it's a mount-time
// CSS animation, not a transition tied to any prop.
export const reveal = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`

// Fixed grid areas (rather than flex flow) so each field always renders in the same slot —
// the row's shape depends only on the viewport width, never on how many digits a value has.
// One line: tier symbol + owned count, then fixed-width tickspeed and Buy buttons (fixed
// tracks, so every row's buttons line up as columns; Buy stays rightmost as the
// constantly-clicked control). Production lives in the details disclosure, not on the row.
// Bottom line: a single 'details' area spanning every column,
// holding the per-tier click-to-expand disclosure's content (see TierDetailsContent below) —
// only rendered at all while expanded, so a collapsed row contributes zero height there. There
// is no separate visible trigger for it (no "Details" label): TierName itself (wrapped in
// TierNameTrigger, in the 'name' area) is the only trigger (no whole-tile click) — a React-controlled
// disclosure rather than native <details>/<summary>, see openTierDetailIds in MainPage for why.
// The per-tier autobuyer status badge is gone from this row (status lives on Firmware).
export const TierLine = styled(StatCard)`
  display: grid;
  grid-template-areas:
    'name upgrade buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  align-items: center;
  column-gap: ${props => props.theme.space.sm};
  row-gap: 0;
  padding: 3px ${props => props.theme.space.xs} 3px ${props => props.theme.space.md};
  border-left: 3px solid ${props => props.$accent};
  transition: border-color ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard};
  animation: ${props => (props.$animateReveal ? css`${reveal} 0.4s ease-out` : 'none')};
  ${props => props.$boosted && boostGlow}

  &:hover {
    border-color: ${props => props.theme.color.borderStrong};
    border-left-color: ${props => props.$accent};
  }

  &:focus-visible {
    outline: 2px solid ${props => props.$accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  /* Layout-class breakpoints (theme/layout.js, #1152) are 600/900/1360px; these 40rem/24.5rem/21rem
     phone-density literals don't map to them, so they stay as-is (no visual change). */
  @container game-pane (max-width: 40rem) {
    /* Same areas as desktop; narrower fixed button tracks for phone widths. */
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 3px 3px 3px ${props => props.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;

    /* Symbol stacks over the owned count so the count gets the full name track (both lines
       together are still shorter than the 2rem buttons, so the row height is unchanged). */
    & > div:first-child {
      flex-direction: column;
      align-items: flex-start;
    }

    & h3 {
      font-size: ${props => props.theme.type.scale.sm.size};
      line-height: 1.1;
    }

    & h3 > span {
      min-width: 0;
    }
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;

    & button > span:first-child {
      padding-right: 0.25em;
    }

    & button {
      font-size: 0.7rem;
      padding: 0 0.35em;
    }
  }
`

// Feature cards share one shape: neutral border, a 3px left accent edge, a 1rem heading and one short
// full-width row (title/effect left, action button right). Padding, column gap and the button track
// mirror TierLine at every breakpoint (--feature-button-width = TierLine's Buy column), so edges line
// up with the tier rows. Opening a card's disclosure drops the button under the text so the body
// gets the full card width.
const featureCard = accent => css`
  --feature-button-width: 9rem;
  align-items: center;
  border-left: 3px solid ${accent};
  column-gap: ${props => props.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--feature-button-width);
  padding: 0.3rem ${props => props.theme.space.xs} 0.3rem ${props => props.theme.space.md};
  row-gap: 0.4rem;

  > details {
    min-width: 0;
  }

  > button {
    width: var(--feature-button-width);
  }

  &:has(> details[open]) {
    grid-template-columns: minmax(0, 1fr);

    > button {
      justify-self: end;
    }
  }

  h2 {
    font-family: ${props => props.theme.font.display};
    font-size: 1rem;
    line-height: 1.2;
    margin: 0;
  }

  @container game-pane (max-width: 40rem) {
    --feature-button-width: 7.9rem;
    column-gap: 6px;
    padding: 0.3rem 3px 0.3rem ${props => props.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    --feature-button-width: 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    --feature-button-width: 6.9rem;
    column-gap: 4px;
  }
`

// What a feature card's action multiplies, shown beside the card's name (the button itself carries
// only the cost/progress).
export const CardEffect = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;
`

// Card name on the left, its effect (CardEffect) right-justified.
export const CardTitleGroup = styled.div`
  align-items: baseline;
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  max-width: 100%;
  min-width: 0;

  h2 {
    white-space: nowrap;
  }
`

export const ScaleUpCard = styled(StatCard)`
  ${featureCard('#0e7490')}
`

export const GlobalTickspeedCard = styled(StatCard)`
  ${featureCard('#1d4ed8')}
`

export const RestageCard = styled(StatCard)`
  ${featureCard('#8b5cf6')}
`

export const OverclockCard = styled(StatCard)`
  ${featureCard('#c2410c')}
`

// Feature cards are short full-width rows stacked in two groups: Accelerate + Restage above the tier
// list, Scale Up + Overclock below it (name/effect left, action button right).
export const SpeedCardsRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  > * {
    min-width: 0;
  }

  ${props => props.$tabletSinglePage && tabletFactoryWide(css`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .8rem;
    }
  `)}
`

// Shared by the Money and Purge Point balance displays — the only top-of-page blocks besides
// Header that are centered rather than left-aligned. $actionable (used only by the PP display,
// once Prestige is available) makes the whole card double as the Prestige button, rather than the
// "don't combine those on a passive tile" call made for the offline notice card.
export const CenteredCard = styled(StatCard)`
  align-items: center;
  text-align: center;

  ${props => props.$actionable && css`
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  `}

  ${props => props.$actionable && css`
    &:focus-visible {
      outline: 2px solid ${props.theme.color.warn};
      outline-offset: 2px;
    }
  `}

`

// Expand/collapse trigger for the global-multipliers breakdown: just the balance figure, not the
// whole card (app-wide convention: only the name/label of a disclosure toggles it).
export const MoneyHeroToggle = styled.div`
  cursor: pointer;
  border-radius: ${props => props.theme.radius.sm};

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// Muted/accent text scoped to this HUD region only — a deliberate fork of the app-wide
// MutedText (still hardcoded, still used by TierList/GlobalTickspeedCard) rather
// than migrating those shared components here: they're each other
// sub-issues' own scope (#138/#139), chained to avoid touching MainPage's shared components out
// of turn. Token-driving just these two keeps this region's own AA audit meaningful (MutedText's
// hardcoded #a3a3a3 fails contrast against the light theme's white surface) without reaching into
// those other regions' still-unmigrated styling.
export const HudMutedText = styled.p`
  color: ${props => props.theme.color.textMuted};
  margin: 0;
`

// 1.25em (20px against the 16px root) is deliberate, not decorative: theme.color.warn against a
// white light-theme surface measures ~3.6:1 — below the 4.5:1 AA floor for normal text, but a
// styled.b is bold by default, and WCAG's bold-text AA floor drops to 3:1 once the text is also
// >=14pt (18.66px); 1.1em (17.6px) fell just short of that, so this is sized up to clear it with
// margin rather than picked for visual weight alone.
export const HudGoldText = styled.b`
  color: ${props => props.theme.color.warn};
  font-size: 1.25em;
  ${gameOnly`text-shadow: 0 0 10px color-mix(in srgb, ${p => p.theme.color.warn} 55%, transparent);`}
`

// The money hero figure — Money's own default size stays a smaller, general-purpose default (it's
// only used here today, but isn't renamed/moved so a future non-hero usage isn't forced into hero
// sizing); this wrapper is what actually renders at the HUD's largest, most prominent scale. Money
// keeps rendering its own generated class alongside MoneyHero's, so StickyBalances' existing
// `${Money} { ... }` compressed-layout override below still matches this element too.
export const MoneyHero = styled(Money)`
  font-family: ${props => props.theme.font.body};
  font-size: ${props => props.theme.type.scale.hero.size};
  line-height: ${props => props.theme.type.scale.hero.lineHeight};
  padding: 0;
  ${gameOnly`
    font-family: ${p => p.theme.font.display};
    letter-spacing: 0.02em;
    text-shadow: 0 2px 0 ${p => p.theme.game.depth}, 0 0 18px color-mix(in srgb, ${p => p.theme.game.glow} 45%, transparent);
  `}
`

// Small exact-Bits readout under the hero balance (shown once the hero switches to Bytes,
// so it isn't a duplicate of the headline). Token-driven muted color rather than opacity, so
// the pair stays on the same AA audit as other HUD muted text (textMuted on surfaceRaised).
// Not role=status: Bits change every tick, and status is a live region.
export const BitsBalance = styled(HudMutedText)`
  text-align: center;
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: 1;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 0.1rem;
  pointer-events: none;
`

// Wraps the hero toggle so BitsBalance can sit absolutely in the gap that already separates the
// hero from the segment bar below it — the Bits line adds no layout height.
export const MoneyHeroGroup = styled.div`
  position: relative;
`

// Visual (not accessible-name-bearing — see the sibling VisuallyHidden role="progressbar" at the
// call site) 8-segment progress toward the next power-of-ten Bytes, living under MoneyHero.
// Each segment is 12.5% (1/BITS_PER_BYTE); the active segment fills progressively.
export const BytePowerSegments = styled.div`
  display: flex;
  gap: 3px;
  margin-top: 0.5rem;
  width: 100%;
`

export const BytePowerSegment = styled.span`
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: 2px;
  flex: 1;
  height: 0.4rem;
  ${gameOnly`
    border-radius: 3px;
    box-shadow: inset 0 1px 2px ${p => p.theme.game.bevelLow};
    height: 0.55rem;
  `}
  min-width: 0;
  overflow: hidden;
`

export const BytePowerSegmentFill = styled.span`
  background: ${props => props.theme.color.accent};
  display: block;
  height: 100%;
  transition: width ${props => props.theme.motion.duration.slow} ${props => props.theme.motion.easing.out};
  width: ${props => props.$fraction * 100}%;
  ${gameOnly`
    background: linear-gradient(to bottom, color-mix(in srgb, ${p => p.theme.game.glow} 70%, #fff), ${p => p.theme.game.glow});
    box-shadow: 0 0 8px color-mix(in srgb, ${p => p.theme.game.glow} 70%, transparent);
  `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

// Prestige progress, pinned just above AppNav (position: fixed, bottom: APP_NAV_BOTTOM_PAD) so
// it's always visible regardless of scroll position, rather than scrolling away with the rest of
// the page content near the top. RootDiv's own bottom padding reserves PURGE_PROGRESS_BAR_HEIGHT
// so page content never ends up hidden underneath it.
export const PurgeProgressBar = styled.div`
  background: ${props => props.theme.color.surfaceRaised};
  border-top: 1px solid ${props => props.theme.color.border};
  bottom: ${APP_NAV_BOTTOM_PAD};
  left: 0;
  padding: ${props => props.$interactive ? "0.25rem" : "0.5rem"} calc(0.75rem + env(safe-area-inset-left)) ${props => props.$interactive ? "0.25rem" : "0.5rem"} calc(0.75rem + env(safe-area-inset-right));
  position: fixed;
  right: 0;
  z-index: 39;
  ${gameOnly`
    border-top: 2px solid color-mix(in srgb, ${p => p.theme.game.frame} 60%, ${p => p.theme.color.border});
    box-shadow: 0 -4px 14px ${p => p.theme.game.depth};
  `}

  [data-pane] & {
    bottom: env(safe-area-inset-bottom);
    left: var(--pane-left);
    right: var(--pane-right);
  }

  /* The flipped scrollport's top is visually at the bottom. Stick to that
     edge in pane coordinates instead of using viewport insets. */
  [data-factory-inverted] & {
    position: sticky;
    inset: 0 auto auto;
    align-self: center;
    width: 100cqw;
  }
`

// The "N% to Prestige" label renders INSIDE this track (PurgeProgressLabel below), via the
// same low-alpha progressFill gradient the Buy/Upgrade buttons use for their own cost-progress
// fills (see components/Button) — already contrast-validated for `theme.color.text` on top of it
// (see tokens.contrast.test.js), rather than a separate label rendered below a solid fill bar.
export const PurgeProgressTrack = styled.div.attrs(props => withProgressVars({ style: props.style, $progress: props.$percent }))`
  ${props => progressFill({ $progress: props.$percent, $progressColor: props.theme.color.accent, theme: props.theme })}
  align-items: center;
  border-radius: ${props => props.theme.radius.pill};
  display: flex;
  height: 1.5rem;
  justify-content: center;
  margin: 0 auto;
  max-width: min(880px, calc(100vw - 2rem));
  width: 100%;
  ${gameOnly`
    border: 1.5px solid color-mix(in srgb, ${p => p.theme.game.frame} 55%, ${p => p.theme.color.border});
    box-shadow: inset 0 2px 3px ${p => p.theme.game.bevelLow};
  `}
`

export const SprintGoalButton = styled(PurgeProgressTrack).attrs({ as: 'button' })`
  appearance: none;
  // Game styles keep PurgeProgressTrack's frame; only Classic gets the plain border.
  ${props => (props.theme.game ? '' : `border: 1px solid ${props.theme.color.border};`)}
  color: ${props => props.theme.color.text};
  cursor: pointer;
  font: inherit;
  gap: 0.45rem;
  height: 2rem;
  padding: 0 0.65rem;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 1px;
  }

  > span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > span + span {
    flex: none;
    font-size: ${props => props.theme.type.scale.xs.size};
    white-space: nowrap;
  }
`

export const PurgeProgressLabel = styled.span`
  color: ${props => props.theme.color.text};
  font-size: ${props => props.theme.type.scale.xs.size};
  font-weight: 600;
`


// Purge Points as a secondary header line beneath the money hero — same CenteredCard base
// (so it keeps $actionable's Prestige-button behavior once canPurge), just flattened (no
// shadow, tighter padding) so it visually reads as subordinate to the money hero above it rather
// than a second card of equal visual weight.
export const PpHeaderCard = styled(CenteredCard)`
  box-shadow: none;
  padding: 0.5rem 1rem;
`

// The Money balance card's click-to-expand breakdown of every global (not per-tier) production
// multiplier currently in effect — Prestige's passive speed bonus, Scale Up, and the Global
// Tickspeed Multiplier (see "The global tickspeed multiplier"/"Scale Up"/"Purge Points,
// autobuyer unlock, and the tickspeed multiplier" in CLAUDE.md). Left-aligned (overriding
// CenteredCard's own text-align: center) for list readability, same technique FullScreenCard's own
// ul already uses.
export const GlobalMultipliersList = styled.ul`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.8em;
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  text-align: left;

  li {
    margin: 0.15rem 0;
  }
`

// Keeps both balances visible at all times: the Money + PP pair sticks to the top of the viewport
// once the page scrolls past their normal position, and compresses into a compact side-by-side
// bar while stuck ($compressed — tracked via an IntersectionObserver on the sentinel rendered
// just above, since CSS alone can't detect "currently stuck"). The solid page-background fill
// stops scrolled tier rows showing through the gap between the two cards, and when the fixed
// TopPurgeBar is showing ($belowBar), the stick position drops below it by $belowBarHeight
// (measured live, see topPurgeBarHeight below) instead of underlapping it.
export const StickyBalances = styled.div`
  background: ${props => props.theme.color.page};
  display: flex;
  flex-direction: ${props => (props.$compressed ? 'row' : 'column')};
  gap: ${props => (props.$compressed ? '0.5rem' : '0.6rem')};
  position: sticky;
  top: ${props => (props.$belowBar ? `${props.$belowBarHeight}px` : 'env(safe-area-inset-top)')};
  z-index: 100;
  /* Promotes this sticky element to its own compositor layer so Chromium repaints it via GPU
     compositing while scrolling instead of repainting from scratch each frame — without this, a
     sticky element with a background fill (needed here so scrolled tier rows don't show through
     the gap between the two cards) can visibly flicker/flash during scroll. */
  will-change: transform;
  ${gameOnly`
    background: ${p => (p.$compressed ? p.theme.color.page : 'transparent')};
  `}

  ${props => props.$compressed && css`
    box-shadow: ${props.theme.shadow.md};
    padding: 0.25rem 0;

    ${CenteredCard} {
      flex: 1;
      gap: 0.2rem;
      justify-content: center;
      min-width: 0;
      padding: 0.3rem 0.6rem;
    }

    /* CenteredCard's align-items: center (needed to center these cards' content when expanded)
       otherwise lets a flex-column child shrink-wrap to its own full content width instead of the
       card's allotted share — silently defeating the overflow/ellipsis rules below and letting a
       long balance or PP status string visually spill into the neighboring card. An explicit
       width pins each child to the card's actual width so truncation has something to truncate
       against. */
    ${Money} {
      font-size: 1em;
      overflow: hidden;
      padding: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }

    p {
      font-size: 0.85em;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }
  `}

  /* Notch shoulders ($shoulders = { height, gap } from useNotchShoulders): while pinned on a phone
     with a notch or Dynamic Island, the bar rises into the top safe area and the two balances sit
     as plain text, one centred in each shoulder (like the clock and battery would), with the
     middle kept clear for the cutout. Plain screens keep the two cards above. */
  ${props => props.$compressed && props.$shoulders && css`
    align-items: center;
    box-shadow: none;
    box-sizing: border-box;
    gap: ${props.$shoulders.gap}px;
    height: ${props.$shoulders.height}px;
    /* Span the whole screen width, not just the page column, so each half matches its shoulder. */
    margin-inline: calc(50% - 50vw);
    padding: 0 0.25rem;
    top: 0;
    width: 100vw;

    ${CenteredCard} {
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      flex: 1 1 0;
      padding: 0;
    }

    ${Money} {
      font-size: 0.95em;
    }

    p {
      font-size: 0.8em;
    }
  `}
`

// Zero-impact scroll marker for StickyBalances' "am I stuck?" detection — the negative margin
// cancels the extra RootDiv flex-gap slot this element would otherwise add, so the page's
// spacing is unchanged by its presence.
export const BalancesSentinel = styled.div`
  height: 1px;
  margin-top: calc(-0.85rem - 1px);
`

// Per-tier click-to-expand disclosure surfacing numbers that don't fit the row's compact layout —
// most notably each tier's own base/effective tickspeed, now that base tickspeed diverges per
// tier again (see "Tier production tickspeed" in CLAUDE.md). No separate visible "Details" label:
// TierName itself is the trigger. This is a plain React-controlled disclosure (openTierDetailIds,
// see MainPage), not native <details>/<summary> — a display:contents-based version was tried
// first, but hit a real Chromium limitation where a display:contents ancestor breaks a promoted
// grid child's ability to
// span multiple grid-template-areas cells, collapsing TierDetailsContent below to a single
// column's width instead of the full row (confirmed with a minimal repro, independent of whether
// the span was expressed via a named area or explicit grid-column line numbers). TierNameTrigger
// carries the interactive role/keyboard handling that native <summary> would otherwise provide
// for free; TierName (the h3 inside it) keeps its own heading semantics, since applying role via
// ARIA only overrides an element's OWN implicit role, never a nested descendant's.
export const TierNameTrigger = styled.div`
  align-items: center;
  column-gap: ${props => props.theme.space.sm};
  display: flex;
  grid-area: name;
  min-width: 0;
  width: 100%;
`

// Holds the disclosure's actual content, occupying the 'details' grid area — only rendered at all
// while its tier is in openTierDetailIds (see MainPage), so a collapsed row contributes zero
// height there, same footprint as before this disclosure existed.
export const TierDetailsContent = styled.div`
  grid-area: details;
  font-size: ${props => props.theme.type.scale.xs.size};
  line-height: ${props => props.theme.type.scale.xs.lineHeight};
  margin-top: ${props => props.theme.space.xs};
  padding-top: ${props => props.theme.space.xs};
  border-top: 1px solid ${props => props.theme.color.border};

  ul {
    color: ${props => props.theme.color.textMuted};
    margin: ${props => props.theme.space.xs} 0 0;
    padding-left: 1.1rem;
  }

  li {
    margin: 0.15rem 0;
  }
`

// Mandatory full-screen takeover shown only the very first time Money reaches PURGE_THRESHOLD (before the
// player has ever purged) — covers the whole viewport so the frozen, disabled page underneath
// is never visible/reachable; there's deliberately no close/dismiss control (see PurgeButton
// below, the only thing left clickable while frozen).
export const FullScreenOverlay = styled.div`
  align-items: center;
  backdrop-filter: blur(6px);
  background: rgba(0, 0, 0, 0.78);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(${props => props.theme.space['2xl']} + env(safe-area-inset-top))
    calc(${props => props.theme.space.lg} + env(safe-area-inset-right))
    calc(${props => props.theme.space['2xl']} + env(safe-area-inset-bottom))
    calc(${props => props.theme.space.lg} + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 1000;
`

export const FullScreenCard = styled.div`
  background: ${props => props.theme.color.surfaceRaised};
  border: 1px solid ${props => props.theme.color.borderStrong};
  border-radius: ${props => props.theme.radius.lg};
  border-top: 4px solid ${props => props.theme.color.warn};
  box-shadow: ${props => props.theme.shadow.md};
  color: ${props => props.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.lg};
  max-width: 24rem;
  padding: ${props => props.theme.space.xl} ${props => props.theme.space.lg} ${props => props.theme.space.lg};
  text-align: center;
  width: 100%;
  ${gameOnly`
    box-shadow: inset 0 1px 0 ${p => p.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${p => p.theme.color.warn} 25%, transparent), 0 12px 32px ${p => p.theme.game.depth};
  `}

  h2 {
    color: ${props => props.theme.color.warn};
    font-family: ${props => props.theme.font.display};
    font-size: ${props => props.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${props => props.theme.type.scale.xl.lineHeight};
    margin: 0;
  }

  > button {
    justify-content: center;
    width: 100%;
  }
`

export const DiskFullIcon = styled.div`
  font-size: ${props => props.theme.type.scale.hero.size};
  line-height: 1;
`

export const DiskFullHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xs};
`

// The one number that matters on this screen: what the Purge awards.
export const DiskFullReward = styled.div`
  color: ${props => props.theme.color.warn};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  font-variant-numeric: ${props => props.theme.type.numeric};
  font-weight: 700;
  line-height: ${props => props.theme.type.scale.lg.lineHeight};
`

// Two equal, centered columns so every block on the card shares one center axis.
export const DiskFullEffects = styled.dl`
  border-top: 1px solid ${props => props.theme.color.border};
  display: grid;
  font-size: ${props => props.theme.type.scale.sm.size};
  grid-template-columns: 1fr 1fr;
  line-height: ${props => props.theme.type.scale.sm.lineHeight};
  margin: 0;
  padding-top: ${props => props.theme.space.md};

  > div + div {
    border-left: 1px solid ${props => props.theme.color.border};
  }

  dt {
    color: ${props => props.theme.color.textMuted};
    font-size: ${props => props.theme.type.scale.xs.size};
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  dd {
    margin: 0;
  }
`

// From the 2nd prestige onward, reaching PURGE_THRESHOLD again shows a compact banner pinned to the top
// of the viewport instead of the full-screen takeover — the player already knows what Prestige
// does, so a persistent-but-unobtrusive reminder is enough.
export const TopPurgeBar = styled.div`
  align-items: center;
  background: ${props => props.theme.color.surfaceRaised};
  border-bottom: 2px solid ${props => props.theme.color.warn};
  box-shadow: ${props => props.theme.shadow.sm};
  color: ${props => props.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.md};
  justify-content: center;
  left: 0;
  padding: calc(${props => props.theme.space.sm} + env(safe-area-inset-top))
    calc(${props => props.theme.space.lg} + env(safe-area-inset-right))
    ${props => props.theme.space.sm}
    calc(${props => props.theme.space.lg} + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 900;

  [data-pane] & {
    position: sticky;
  }
`

// Reserves space at the top of the page so TopPurgeBar (position: fixed) never overlaps the
// content underneath it. $height is measured live from the bar itself (see topPurgeBarHeight)
// rather than a fixed constant — TopPurgeBar's flex-wrap lets its content wrap to two lines on
// narrow viewports (the reminder sentence is long enough to wrap well before 40rem), and a
// hardcoded single-line height would silently let the taller bar overlap the content below it.
export const TopPurgeBarSpacer = styled.div`
  height: ${props => props.$height}px;

  [data-pane] & {
    display: none;
  }
`

// Prestige-surface copy only — forked from the app-wide MutedText (still hardcoded elsewhere) so
// this region's AA audit stays meaningful without migrating TierList/ScaleUpCard in #138's scope.
export const PurgeMutedText = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: ${props => props.theme.type.scale.sm.lineHeight};
  margin: 0;
`

export const MutedText = styled.p`
  color: ${props => props.theme.color.textMuted};
  margin: 0;
`


// Occupies the top line's first track. Used to also share this line with a compact tickspeed
// bonus badge and an autobuyer status icon — both removed to keep the row down to just the tier
// name plus the owned count and the two action buttons; the tickspeed bonus is
// still visible in the row's own Details disclosure below, and autobuyer status still shows on
// the Firmware page.
export const TierName = styled.h3`
  align-items: baseline;
  column-gap: ${props => props.theme.space.sm};
  display: flex;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  line-height: ${props => props.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  flex-shrink: 0;
  margin: 0;

  @container game-pane (max-width: 40rem) {
    font-size: ${props => props.theme.type.scale.md.size};
    line-height: ${props => props.theme.type.scale.md.lineHeight};
  }
`

// The only expand/collapse trigger for a tier row's details (role="button" set at the call site).
export const TierNameLabel = styled.span`
  cursor: pointer;
  flex-shrink: 0;
  min-width: 2.2rem;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
    border-radius: ${props => props.theme.radius.sm};
  }
`

// A native click-to-expand disclosure for a genuinely live number that would otherwise need its
// own permanently-visible line (see GlobalTickspeedCard/OverclockCard/the Tier Tickspeed
// Autobuyers milestone category below) — collapsed by default, the card/category's own heading
// (wrapped in <summary>) is the only way to open it, no separate visible "expand" affordance.
// Native <details>/<summary> keeps this keyboard/screen-reader accessible with no JS state; the
// marker (▸) is hidden deliberately, matching every other disclosure in this app.
export const Disclosure = styled.details`
  summary {
    cursor: pointer;
    list-style: none;
    user-select: none;
    width: fit-content;
    max-width: 100%;
    border-radius: ${props => props.theme.radius.sm};
  }

  summary:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary h2 {
    display: inline;
    margin: 0;
  }

  /* A summary holding a CardTitleGroup spans the card so its effect can sit at the right edge; only
     the name itself stays clickable (the empty gap must not toggle the disclosure). */
  summary:has(${CardTitleGroup}) {
    pointer-events: none;
    width: 100%;
  }

  summary:has(${CardTitleGroup}) h2 {
    pointer-events: auto;
  }

  p {
    margin-top: 0.3rem;
  }
`

// Owned count, left-aligned right after the fixed-width symbol so every row's count starts at
// the same x. Sibling of TierName inside TierNameTrigger — not nested in the h3 (nesting would
// pollute the heading's accessible name). Production is in the details disclosure instead.
export const OwnedText = styled.span`
  color: ${props => props.theme.color.text};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: ${props => props.theme.type.scale.sm.lineHeight};
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  margin: 0;
  ${gridCell}

  @container game-pane (max-width: 24.5rem) {
    font-size: ${props => props.theme.type.scale.xs.size};
    line-height: 1.15;
  }
`

// The fill (green = already bought this cost block, amber = affordable but not yet bought)
// renders directly on the button via $progress/$secondaryProgress instead of a separate bar.
export const BuyButton = styled(Button)`
  grid-area: buy;
  width: 100%;
  font-size: ${props => props.theme.type.scale.sm.size};
  font-weight: 700;
  min-height: 2rem;
  padding: 0 0.6em;
  ${gridCell}

  @container game-pane (max-width: 40rem) {
    font-size: ${props => props.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`

// Scoped to the tier row's Buy button only (the shared Button's ButtonIcon/ButtonLabel keep their
// default layout elsewhere). Left: 🛒 + completed levels (+ Buy max's "+n" levels, heavier weight —
// not a hue: it always sits on the warn/good fill, where a tinted color fails AA contrast);
// right: the cost, right-aligned so every row's cost ends at the same x. `min-width: 0` +
// ellipsis clip an over-long level string instead of letting it spill into the cost.
export const BuyButtonIcon = styled(ButtonIcon)`
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-right: 0.5em;
  font-variant-numeric: tabular-nums;
`

export const BuyLevelExtra = styled.span`
  font-weight: 800;
`

export const BuyButtonCostLabel = styled(ButtonLabel)`
  flex: 1 0 auto;
  text-align: right;
`

export const UpgradeButton = styled(Button)`
  grid-area: upgrade;
  width: 100%;
  font-size: ${props => props.theme.type.scale.sm.size};
  min-height: 2rem;
  padding: 0 0.5em;
  ${gridCell}

  @container game-pane (max-width: 40rem) {
    font-size: ${props => props.theme.type.scale.xs.size};
    padding: 0 0.4em;
  }
`
