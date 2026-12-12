import { skipTapHaptic } from 'components/ManualGameFeedback/haptics'
import { Capacitor } from '@capacitor/core'
import { NativeAppNav } from 'components/AppNav/nativePlugin'
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import styled, { css, keyframes, useTheme } from 'styled-components'
import { ATTENTION_HIGH, MAX_NAV_ATTENTION_WEIGHT, maxAttention } from 'game/navAttention'
import { gameOnly } from 'theme/game'

// Bottom bar order follows play progression, then the Progress group and direct utility destinations.
// Storage is folded into Foundry as continuous Memory + Disk sections (same Memory pool +
// DiskArrayRow). Factory stays progress-gated; utilities stay available during the Foundry gate.
// Attention: 'high' = larger pulsing dot; 'normal' = smaller cue (game/navAttention.js).

const NAV_HEIGHT = '4.25rem'

const pulseHigh = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`

const Bar = styled.nav`
  background: ${props => props.theme.color.surfaceRaised};
  border-top: 1px solid ${props => props.theme.color.border};
  bottom: 0;
  left: 0;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  position: fixed;
  right: 0;
  z-index: 40;
  visibility: ${props => props.$nativeVisible ? 'hidden' : 'visible'};
  ${gameOnly`
    background: linear-gradient(to bottom, ${p => p.theme.color.surfaceRaised}, ${p => p.theme.color.surface});
    border-top: 2px solid color-mix(in srgb, ${p => p.theme.game.frame} 65%, ${p => p.theme.color.border});
    box-shadow: 0 -6px 18px ${p => p.theme.game.depth};

    &[data-rail] {
      border-inline-end: 2px solid color-mix(in srgb, ${p => p.theme.game.frame} 65%, ${p => p.theme.color.border});
      box-shadow: 6px 0 18px ${p => p.theme.game.depth};
    }
  `}

  &[data-rail] {
    border-inline-end: 1px solid ${props => props.theme.color.border};
    border-top: 0;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) env(safe-area-inset-left);
    right: auto;
    top: 0;
    width: calc(var(--rail-width) + env(safe-area-inset-left));
  }

  &[data-platform='ios']:not([data-rail]) {
    background: transparent;
    border: 0;
    bottom: calc(0.3rem + env(safe-area-inset-bottom));
    left: calc(0.4rem + env(safe-area-inset-left));
    right: calc(0.4rem + env(safe-area-inset-right));
    padding: 0;
  }
`

const Row = styled.div`
  display: flex;
  gap: 0.15rem;
  justify-content: safe center;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 0.35rem 0.4rem;
  scrollbar-width: none;

  [data-rail] & {
    flex-direction: column;
    height: 100%;
    justify-content: flex-start;
    overflow: auto;
    overscroll-behavior: contain;
  }

  [data-platform='ios']:not([data-rail]) & {
    background: color-mix(in srgb, ${props => props.theme.color.surfaceRaised} 86%, transparent);
    backdrop-filter: blur(24px) saturate(150%);
    border: 1px solid ${props => props.theme.color.border};
    border-radius: 2rem;
    box-shadow: 0 3px 16px #0003;
  }

  @media (prefers-reduced-transparency: reduce) {
    [data-platform='ios']:not([data-rail]) & {
      background: ${props => props.theme.color.surfaceRaised};
      backdrop-filter: none;
    }
  }
`

const NavItem = styled.button`
  align-items: center;
  background: ${props => (props.$active ? props.theme.color.surfaceSunken : 'transparent')};
  border: 1px solid ${props => (props.$active ? props.theme.color.borderStrong : 'transparent')};
  border-radius: ${props => props.theme.radius.sm};
  color: ${props => (props.$active ? props.theme.color.accent : props.theme.color.textMuted)};
  cursor: pointer;
  display: flex;
  flex: 1 0 4.1rem;
  flex-direction: column;
  font-family: ${props => props.theme.font.body};
  font-size: 0.65rem;
  font-weight: ${props => (props.$active ? 600 : 500)};
  gap: 0.15rem;
  justify-content: center;
  letter-spacing: 0.01em;
  max-width: 5.5rem;
  min-width: max-content;

  [data-grouped] & {
    flex: 1 1 0;
    min-width: 0;

    ${props => props.$longLabel && css`
      @media (max-width: 360px) {
        flex-grow: 1.6;
        padding-inline: 1px;
      }
    `}
  }
  min-height: 2.75rem;
  padding: 0.35rem 0.25rem;
  position: relative;
  transition:
    color ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard},
    background ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard},
    border-color ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard};

  [data-rail] & {
    flex: 0 0 auto;
    max-width: none;
    min-width: 0;
  }

  ${props => props.$active && gameOnly`
    background: linear-gradient(to bottom, color-mix(in srgb, ${p => p.theme.game.glow} 18%, ${p => p.theme.color.surfaceSunken}), ${p => p.theme.color.surfaceSunken} 35%);
    border-color: color-mix(in srgb, ${p => p.theme.game.glow} 60%, ${p => p.theme.color.borderStrong});
    box-shadow: inset 0 1px 0 ${p => p.theme.game.bevelHigh}, 0 0 10px color-mix(in srgb, ${p => p.theme.game.glow} 35%, transparent);
    text-shadow: 0 0 8px color-mix(in srgb, ${p => p.theme.game.glow} 60%, transparent);
  `}

  [data-platform='ios']:not([data-rail]) & {
    border-color: transparent;
    border-radius: 999px;
  }

  [data-platform='android'] & {
    background: transparent;
    border-color: transparent;
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const Icon = styled.span`
  font-size: 1.05rem;
  line-height: 1;

  [data-platform='android'] & {
    background: ${props => props.$active ? `color-mix(in srgb, ${props.theme.color.accent} 22%, ${props.theme.color.surfaceRaised})` : 'transparent'};
    border-radius: 999px;
    padding: 0.15rem 0.65rem;
  }
`

const Label = styled.span`
  font-size: ${props => props.$long ? 'clamp(0.59rem, 2.6vw, 0.68rem)' : 'inherit'};
  line-height: 1.1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;

  [data-rail='icons'] & {
    display: none;
  }
`

const dotSize = (level, weight) => (
  level === ATTENTION_HIGH ? [0, 10, 11, 12, 12] : [0, 4, 6, 8, 10]
)[weight]

const AttentionDot = styled.span`
  background: ${props => props.$emphasis === ATTENTION_HIGH
    ? (props.$dark ? '#ff8b42' : '#bf4b00')
    : props.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: 0.22rem;
  top: 0.18rem;
  height: ${props => dotSize(props.$emphasis, props.$weight)}px;
  width: ${props => dotSize(props.$emphasis, props.$weight)}px;

  ${props => props.$emphasis === ATTENTION_HIGH && css`
    box-shadow: 0 0 0 2px ${props.theme.color.surfaceRaised};
    animation: ${pulseHigh} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`

const attentionFor = (item, attention) => {
  const ids = item.pages?.map(tab => tab.id) ?? [item.id]
  let level = ''
  let weight = 0
  for (const id of ids) {
    const signal = attention[id]
    if (!signal?.level) continue
    level = maxAttention(level, signal.level)
    weight += signal.weight
  }
  return { level, weight: Math.min(MAX_NAV_ATTENTION_WEIGHT, weight) }
}

const UtilityRow = styled.nav`
  align-self: stretch;
  display: flex;
  justify-content: flex-end;
  gap: 0.2rem;
  padding: env(safe-area-inset-top) max(0.65rem, env(safe-area-inset-right)) 0 max(0.65rem, env(safe-area-inset-left));
  background: ${props => props.theme.color.page};
`

const UtilityButton = styled.button`
  appearance: none;
  background: ${props => props.$active ? props.theme.color.surfaceSunken : 'transparent'};
  border: 1px solid ${props => props.$active ? props.theme.color.border : 'transparent'};
  border-radius: ${props => props.theme.radius.sm};
  cursor: pointer;
  font-size: 1.1rem;
  height: 44px;
  padding: 0;
  position: relative;
  width: 44px;

  &:focus-visible { outline: 2px solid ${props => props.theme.color.accent}; outline-offset: -2px; }
`

export const CompactUtilityNav = ({ groups, currentPage, onNavigate, attention, dark }) => (
  <UtilityRow aria-label="game shortcuts">
    {groups.map(item => {
      const { level, weight } = attentionFor(item, attention)
      const active = currentPage === item.id
      const cue = level === ATTENTION_HIGH ? 'Important action available' : 'Action available'
      const description = [active && item.pages.length > 1 && 'Activate again to switch views', weight && cue].filter(Boolean).join('. ')
      return (
        <UtilityButton key={item.id} aria-label={item.ariaLabel} aria-current={active ? 'page' : undefined}
          aria-description={description || undefined} title={item.label} type="button" $active={active}
          onClick={() => onNavigate(item.id)}>
          <span aria-hidden="true">{item.icon}</span>
          {weight > 0 && <AttentionDot data-attention-level={level} data-attention-weight={weight}
            $dark={dark} $emphasis={level} $weight={weight} aria-hidden="true" />}
        </UtilityButton>
      )
    })}
  </UtilityRow>
)

const NATIVE_SELECT_EVENT = 'tensNativeNavSelect'
const NATIVE_LAYOUT_EVENT = 'tensNativeNavLayout'
const validNativeClearance = value => Number.isFinite(value) && value > 0 && value < window.innerHeight
const OVERLAY = '[role="dialog"], [role="alertdialog"], dialog[open], [data-nav-overlay]'

const useIosAppNav = (navigation, onSelect, enabled) => {
  const [visible, setVisible] = useState(false)
  const [clearance, setClearance] = useState(null)
  const onNativeSelect = useEffectEvent(({ id }) => onSelect(id))
  const available = enabled && Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('NativeAppNav')
  const snapshot = available ? JSON.stringify(navigation) : null

  useEffect(() => {
    if (!available) return
    const select = event => {
      if (!document.querySelector(OVERLAY)) onNativeSelect(event)
    }
    const layout = event => {
      if (!document.querySelector(OVERLAY) && validNativeClearance(event.bottomClearance)) setClearance(event.bottomClearance)
    }
    window.addEventListener(NATIVE_SELECT_EVENT, select)
    window.addEventListener(NATIVE_LAYOUT_EVENT, layout)
    return () => {
      window.removeEventListener(NATIVE_SELECT_EVENT, select)
      window.removeEventListener(NATIVE_LAYOUT_EVENT, layout)
      NativeAppNav.hide().catch(() => {})
    }
  }, [available])

  useEffect(() => {
    if (snapshot === null) return
    let disposed = false
    let lastBlocked
    const sync = () => {
      const blocked = Boolean(document.querySelector(OVERLAY))
      if (blocked === lastBlocked) return
      lastBlocked = blocked
      if (blocked) {
        setVisible(false)
        setClearance(null)
      }
      const rendering = blocked ? NativeAppNav.hide() : NativeAppNav.render({ snapshot })
      rendering.then(result => {
        if (!disposed && lastBlocked === blocked) {
          if (!blocked && validNativeClearance(result?.bottomClearance)) setClearance(result.bottomClearance)
          setVisible(!blocked)
        }
      }).catch(() => {
        if (!disposed) setVisible(false)
      })
    }

    sync()
    // Keep the native view below the web app's dialogs and other blocking overlays.
    // Normal game updates that only replace text don't require a bridge call.
    const observer = new MutationObserver(records => {
      const overlayChanged = records.some(record => record.type === 'attributes' ||
        [...record.addedNodes, ...record.removedNodes].some(node =>
          node instanceof Element && (node.matches(OVERLAY) || node.querySelector(OVERLAY)),
        ),
      )
      if (overlayChanged) sync()
    })
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['role', 'open', 'data-nav-overlay'],
    })
    return () => {
      disposed = true
      observer.disconnect()
    }
  }, [snapshot])

  return { visible: available && visible, clearance }
}

const AppNav = ({
  currentPage,
  groups = null,
  onNavigate,
  onPin,
  canPin,
  rail = false,
  railLabels = true,
  showTiers = true,
  showBoosters = false,
  showComputeFlops = false,
  showPerks = false,
  showChallenges = false,
  showArena = false,
  showDev = false,
  attention = {},
  themeMode,
  darkWeb = false,
  onClearanceChange,
}) => {
  // Progression order: Foundry family → Power → Compute (Flops) → Factory → utilities.
  const items = groups ?? [
    { id: 'foundry', ariaLabel: 'open byte foundry', icon: '🔥', label: 'Foundry', title: 'Byte Foundry — Data Stream and Storage' },
    showBoosters && { id: 'boosters', ariaLabel: 'open power', icon: '⚡', label: 'Power', title: 'Power — Cells, charge chain, Boost' },
    showComputeFlops && { id: 'compute', ariaLabel: 'open compute', icon: '🖥', label: 'Compute', title: 'Compute — PP Flops tiers boost Factory production' },
    showTiers && { id: 'game', ariaLabel: 'open byte factory', icon: '🏭', label: 'Factory', title: 'Byte Factory — buy and produce' },
    showPerks && { id: 'perks', ariaLabel: 'open upgrades', icon: '🔧', label: 'Upgrades', title: 'Firmware Upgrades — automation and prestige upgrades' },
    showChallenges && { id: 'challenges', ariaLabel: 'open challenges', icon: '🏁', label: 'Challenges', title: 'Challenges — Factory challenges' },
    showArena && { id: 'arena', ariaLabel: 'open arena', icon: '🏟️', label: 'Arena', title: 'Arena — Daily, Weekly and Monthly Sprints' },
    { id: 'progress', ariaLabel: 'open progress', icon: '🏅', label: 'Progress', title: 'Achievements and milestones' },
    { id: 'stats', ariaLabel: 'open stats', icon: '📊', label: 'Stats', title: 'Game statistics' },
    { id: 'info', ariaLabel: 'open manual', icon: '📖', label: 'Manual', title: 'Tens manual' },
    { id: 'settings', ariaLabel: 'open settings', icon: '⚙️', label: 'Settings', title: 'Game settings' },
    showDev && { id: 'dev', ariaLabel: 'open dev mode', icon: '🧪', label: 'Dev Mode', title: 'Dev Mode' },
  ].filter(Boolean)
  const canCycle = item => item.id === currentPage && (item.pages?.length ?? 0) > 1

  const press = useRef(null)
  const suppressClick = useRef(null)
  const cancelPress = () => {
    clearTimeout(press.current?.timer)
    press.current = null
  }
  useEffect(() => () => clearTimeout(press.current?.timer), [])

  const activeItem = useRef(null)
  const row = useRef(null)
  const bar = useRef(null)
  const theme = useTheme()
  const { visible: nativeVisible, clearance: nativeClearance } = useIosAppNav({
    accent: theme.color.accent,
    dark: darkWeb || themeMode === 'dark',
    darkWeb,
    items: items.map(item => {
      const { level, weight } = attentionFor(item, attention)
      return {
        id: item.id,
        label: item.label,
        accessibilityLabel: item.ariaLabel,
        canCycle: canCycle(item),
        active: currentPage === item.id,
        attention: level,
        attentionWeight: weight,
      }
    }),
  }, id => {
    const button = Array.from(row.current?.querySelectorAll('[data-nav-id]') ?? [])
      .find(item => item.dataset.navId === id)
    // UIKit owns the native tab bar's touch feedback. The synthetic DOM click
    // only applies the navigation and never starts another haptic.
    button?.click()
  }, !rail)

  useLayoutEffect(() => {
    if (rail || !onClearanceChange) return undefined
    if (nativeVisible) {
      // UIKit reports the edge relative to the WebView, including its safe area.
      // The conservative host clearance is only for a legacy or unlaid-out bridge.
      onClearanceChange(nativeClearance == null ? 'calc(74px + env(safe-area-inset-bottom))' : `${nativeClearance}px`)
      return undefined
    }
    const element = bar.current
    const measure = () => onClearanceChange(`${element.getBoundingClientRect().height + (parseFloat(getComputedStyle(element).bottom) || 0)}px`)
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(element, { box: 'border-box' })
    return () => observer.disconnect()
  }, [rail, nativeVisible, nativeClearance, onClearanceChange])

  useEffect(() => {
    const frame = row.current
    const item = activeItem.current
    if (!frame || !item) return

    const revealItem = () => {
      const frameBounds = frame.getBoundingClientRect()
      const itemBounds = item.getBoundingClientRect()
      if (rail) {
        if (itemBounds.top < frameBounds.top) frame.scrollTop += itemBounds.top - frameBounds.top
        else if (itemBounds.bottom > frameBounds.bottom) frame.scrollTop += itemBounds.bottom - frameBounds.bottom
      } else if (itemBounds.left < frameBounds.left) {
        frame.scrollLeft += itemBounds.left - frameBounds.left
      } else if (itemBounds.right > frameBounds.right) {
        frame.scrollLeft += itemBounds.right - frameBounds.right
      }
    }
    revealItem()

    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(revealItem)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [currentPage, showBoosters, showComputeFlops, showTiers, showPerks, showChallenges, showArena, showDev, rail])

  return (
    <Bar
      ref={bar}
      data-grouped={groups ? '' : undefined}
      $nativeVisible={!rail && nativeVisible}
      aria-label="main navigation"
      data-platform={Capacitor.getPlatform()}
      data-rail={rail ? (railLabels ? 'labels' : 'icons') : undefined}
    >
      <Row ref={row}>
        {items.map(item => {
          const active = currentPage === item.id
          const longLabel = item.label.length > 10
          const { level, weight } = attentionFor(item, attention)
          const cue = !weight ? '' : weight === 1
            ? (level === ATTENTION_HIGH ? 'Important action available' : 'Action available')
            : (level === ATTENTION_HIGH ? 'Multiple actions, including an important action' : 'Multiple actions available')
          const description = [canCycle(item) && 'Activate again to switch views', cue].filter(Boolean).join('. ')
          return (
            <NavItem
              key={item.id}
              data-nav-id={item.id}
              ref={active ? activeItem : undefined}
              aria-current={active ? 'page' : undefined}
              aria-label={item.ariaLabel}
              aria-description={description || undefined}
              $active={active}
              $longLabel={longLabel}
              onClick={event => {
                const suppressed = suppressClick.current === item.id
                suppressClick.current = null
                if ((suppressed && event.detail !== 0) || (active && !canCycle(item))) skipTapHaptic()
                if (!suppressed || event.detail === 0) onNavigate(item.id)
              }}
              onContextMenu={event => {
                if (!onPin || !canPin(item.id)) return
                event.preventDefault()
                cancelPress()
                onPin(item.id)
              }}
              onPointerDown={event => {
                suppressClick.current = null
                if (!onPin || !canPin(item.id) || event.pointerType !== 'touch') return
                cancelPress()
                press.current = {
                  x: event.clientX,
                  y: event.clientY,
                  timer: setTimeout(() => {
                    suppressClick.current = item.id
                    onPin(item.id)
                  }, 500),
                }
              }}
              onPointerMove={event => {
                const start = press.current
                if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) cancelPress()
              }}
              onPointerUp={cancelPress}
              onPointerCancel={cancelPress}
              onPointerLeave={cancelPress}
              title={item.title}
              type="button"
            >
              {level && (
                <AttentionDot
                  data-attention-level={level}
                  data-attention-weight={weight}
                  $dark={darkWeb || themeMode === 'dark'}
                  $emphasis={level}
                  $weight={weight}
                  aria-label={level === ATTENTION_HIGH ? 'important action available' : 'action available'}
                />
              )}
              <Icon $active={active} aria-hidden="true">{item.icon}</Icon>
              <Label $long={longLabel}>{item.label}</Label>
            </NavItem>
          )
        })}
      </Row>
    </Bar>
  )
}

export const APP_NAV_BOTTOM_PAD = `var(--app-main-nav-height, calc(${NAV_HEIGHT} + env(safe-area-inset-bottom)))`

export default AppNav
