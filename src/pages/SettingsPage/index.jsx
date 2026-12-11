import Switch from 'components/Switch'
import NotificationDurationSlider from './NotificationDurationSlider'
import { LAYOUT_MODES } from 'components/AppLayout/panes'
import { Children, memo, useCallback, useEffect, useState } from 'react'
import Button, { ButtonContent, VisuallyHidden } from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import { formatAmount, formatCurrency, formatMoneyBalance, getEonsAwarded, isAchievementConditionMet, isEraEligible, isProductionFrozen } from 'game/engine'
import { ACHIEVEMENTS_FEATURE, MUSEUM_PIN_CAP } from 'game/layers'
import { FREE_SLOT_COUNT, SUPPORTER_SLOT_COUNT, SUPPORTER_UNLOCK_CODE as UNLOCK_CODE, buildClearSlotConfirmMessage, buildEraseAllSavesConfirmMessage } from 'game/storage'
import styled, { css, useTheme } from 'styled-components'
import { DEFAULT_THEME_STYLE, THEME_STYLES, THEME_STYLE_SECTIONS, buildTheme, styledThemes } from 'theme/tokens'
import { gamePanel } from 'theme/game'
import CloudSaveSection from './CloudSaveSection'
import ICloudBackupSection from './ICloudBackupSection'
import ManualSaveSection, { SandboxRestoreSection } from './ManualSaveSection'
import LegalSection from './LegalSection'
import SandboxSection from './SandboxSection'
import PurchaseAction from './PurchaseAction'
import AboutSection from './AboutSection'
import { AllThemesOffer, ThemeShopPanel, useThemePrices } from './ThemeShop'
import { CodeForm, CodeInput, Row, Section, StatusText } from './styles'
import { CLOUD_SAVE_ENABLED, DEV_MODE_ENABLED, IAP_ENABLED, IS_NATIVE_BUILD } from 'services/config'
import { getMonetizationService } from 'services/monetization'
import { THEMES_FOR_SALE, isThemeStyleUnlocked } from 'services/themeShop'
import PageHeader from 'components/PageHeader'
import { SidePanelLayout, useSidePanelItem } from 'components/SidePanel'
import { DAILY_THOUGHT_KEY, localThoughtDay, readDailyThought } from 'components/DailyThought/thoughts'

// Always-reachable Settings screen (via AppNav). Holds Supporter pack
// (unlock code / dummy checkout), game slots, System log, Task Manager, and Reset —
// utilities that must not depend on unlocking Byte Factory or any other progress gate.

const RootDiv = styled.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`

const SlotRow = styled(Row)`
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${props => (props.$active ? props.theme.color.surfaceSunken : 'transparent')};
`

const SlotLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  flex: 1;

  strong {
    color: ${props => props.theme.color.text};
    font-size: 0.95rem;
  }

  span {
    color: ${props => props.theme.color.textMuted};
    font-size: 0.75rem;
  }
`

const MuseumList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`

const MuseumItem = styled.li`
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.sm};
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  padding: 0.5rem 0.6rem;

  strong {
    color: ${props => props.theme.color.text};
  }

  span {
    color: ${props => props.theme.color.textMuted};
    font-size: 0.8rem;
  }
`

const SparklineSvg = styled.svg`
  display: block;
  height: 64px;
  width: 100%;
`

const LockedNote = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`

// Compact segmented Auto/Light/Dark control, inline on the Theme row.
const ThemeOptionRow = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`

// Style picker (Settings → Style): one preview tile per theme style, drawn in that style's own
// colors for the current light/dark mode so the player sees what they're picking.
const StyleGrid = styled.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`

const StyleSections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`

const StyleSectionTitle = styled.h3`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`

const StyleOption = styled.button`
  align-items: stretch;
  background: ${props => props.$preview.color.page};
  border: 2px solid ${props => (props.$selected ? props.$preview.color.accent : props.$preview.color.border)};
  border-radius: ${props => props.theme.radius.md};
  box-shadow: ${props => (props.$selected ? `0 0 0 2px ${props.$preview.color.accent}55` : 'none')};
  color: ${props => props.$preview.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.5rem;
  text-align: start;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const StylePreviewPanel = styled.span`
  align-items: center;
  background: ${props => props.$preview.color.surface};
  border: ${props => (props.$preview.game ? `1.5px solid ${props.$preview.game.frame}` : `1px solid ${props.$preview.color.border}`)};
  border-radius: ${props => (props.$preview.game ? (props.$preview.game.corner ?? '8px') : '5px')};
  box-shadow: ${props => (props.$preview.game ? `inset 0 1px 0 ${props.$preview.game.bevelHigh}, 0 2px 0 ${props.$preview.game.depth}` : 'none')};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`

const StylePreviewChip = styled.span`
  background: ${props => props.$color};
  border-radius: 999px;
  box-shadow: ${props => (props.$glow ? `0 0 6px ${props.$color}` : 'none')};
  height: 0.55rem;
  width: ${props => props.$width ?? '0.55rem'};
`

const StyleName = styled.span`
  font-size: 0.85rem;
  font-weight: 600;
`

const StyleBlurb = styled.span`
  color: ${props => props.$preview.color.textMuted};
  font-size: 0.72rem;
`

const StyleHint = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`

const StyleLock = styled.span`
  color: ${props => props.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`

const NO_PRICES = Object.freeze({})
const NOTHING_LOCKED = () => false

// `isLocked(id)` marks paid styles not yet owned: tapping one asks for a live preview instead.
export const StylePicker = memo(({ value, previewing = null, isLocked = NOTHING_LOCKED, prices = NO_PRICES, onChange, onPreview }) => {
  const theme = useTheme()
  return (
    <StyleSections role="group" aria-label="theme style">
      {THEME_STYLE_SECTIONS.map(section => (
        <div key={section.id} role="group" aria-labelledby={`style-section-${section.id}`}>
          <StyleSectionTitle id={`style-section-${section.id}`}>{section.label}</StyleSectionTitle>
          <StyleGrid>
            {section.styles.map(id => {
              const preview = styledThemes[`${id}:${theme?.mode}`] ?? buildTheme(theme?.mode, id)
              const { label, description } = THEME_STYLES[id]
              const locked = isLocked(id)
              const selected = (previewing ?? value) === id
              return (
                <StyleOption
                  key={id}
                  $preview={preview}
                  $selected={selected}
                  aria-label={locked ? `preview ${label} style (locked)` : `use ${label} style`}
                  aria-pressed={selected}
                  onClick={() => (locked ? onPreview?.(id) : onChange?.(id))}
                  type="button"
                >
                  <StylePreviewPanel aria-hidden="true" $preview={preview}>
                    <StylePreviewChip $color={preview.color.accent} $glow={Boolean(preview.game)} />
                    <StylePreviewChip $color={preview.color.good} $width="1.4rem" />
                    <StylePreviewChip $color={preview.color.warn} />
                  </StylePreviewPanel>
                  <StyleName>{selected && <span aria-hidden="true">✓ </span>}{label}</StyleName>
                  <StyleBlurb $preview={preview}>{description}</StyleBlurb>
                  {locked && <StyleLock $preview={preview}>🔒 {prices[`theme:${id}`] ?? 'Locked'}</StyleLock>}
                </StyleOption>
              )
            })}
          </StyleGrid>
        </div>
      ))}
    </StyleSections>
  )
})
StylePicker.displayName = 'StylePicker'

const buildSparklinePath = (samples, key) => {
  if (!samples.length) return ''
  const values = samples.map(s => Math.max(0, Number(s[key]) || 0))
  const max = Math.max(...values, 1)
  const min = Math.min(...values, 0)
  const range = Math.max(max - min, 1)
  const w = 100
  const h = 40
  return values
    .map((v, i) => {
      const x = values.length === 1 ? 0 : (i / (values.length - 1)) * w
      const y = h - ((v - min) / range) * h
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
}

// Settings as a grouped list (#1143): small uppercase captions over inset groups of one-line
// entries — icon tile · name · key value · chevron. Tapping an entry's row expands its existing
// section content in place (the section's own heading is kept for assistive tech only). An entry
// may instead carry an inline control (`inline`) and never expand.

const Caption = styled.h2`
  color: ${props => (props.$danger ? props.theme.color.danger : props.theme.color.textMuted)};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`

const Group = styled.div`
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.lg};
  overflow: hidden;
  ${gamePanel}
`

// A group with nothing to show (the Game group in Sandbox, say) is left out, not drawn as an empty frame.
const SettingsGroup = ({ label, danger = false, landmark = false, children }) => (
  Children.toArray(children).length === 0 ? null : (
    <div role={landmark ? 'region' : undefined} aria-label={landmark ? label : undefined}>
      <Caption $danger={danger}>{label}</Caption>
      <Group>{children}</Group>
    </div>
  )
)

const Item = styled.div`
  & + & {
    border-top: 1px solid ${props => props.theme.color.border};
  }
`

const PortabilityNote = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`

export const ProgressPortabilityNote = ({ cloudAvailable, iCloudAvailable, iCloudPending, iCloudSyncEnabled }) => (
  <Item>
    <PortabilityNote>
      {iCloudAvailable ? 'Progress does not transfer automatically between web and apps. ' : 'Progress doesn’t transfer automatically between devices or between web and apps. '}
      {cloudAvailable && 'Back it up first, then restore using the same account on a build with compatible Cloud backup. '}
      {iCloudAvailable && 'On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. '}
      {iCloudSyncEnabled && 'Automatic iCloud sync is enabled for this slot. '}
      {!cloudAvailable && !iCloudAvailable && !iCloudPending && 'Cloud backup isn’t available in this build, so your main progress stays local. '}
      File and paste restores are for Sandbox with Lab Access.
    </PortabilityNote>
  </Item>
)

const headRow = css`
  align-items: center;
  background: none;
  border: 0;
  color: ${props => (props.$danger ? props.theme.color.danger : props.theme.color.text)};
  display: flex;
  font: inherit;
  gap: 0.65rem;
  min-height: 2.9rem;
  padding: 0.45rem 0.75rem;
  text-align: left;
  width: 100%;
`

const HeadButton = styled.button`
  ${headRow}
  cursor: pointer;
  ${props => props.$selected && css`
    background: ${props.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: -2px;
  }
`

const HeadStatic = styled.div`
  ${headRow}
`

const NotificationOption = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${props => props.theme.color.border};
  }
`

const IconTile = styled.span`
  align-items: center;
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: ${props => props.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`

const Name = styled.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const Value = styled.span`
  color: ${props => props.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const Chevron = styled.span`
  color: ${props => props.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${props => (props.$open ? '90deg' : '0deg')});
  transition: transform 120ms ease;
`

// The expanded section renders flat inside the group (no nested card chrome); its own h2 stays in
// the accessibility tree but is visually hidden since the row above already names it.
const Body = styled.div`
  border-top: 1px solid ${props => props.theme.color.border};
  padding: 0.6rem 0.75rem 0.75rem;

  & > section {
    background: transparent;
    border: 0;
    box-shadow: none;
    padding: 0;
  }

  & > section > h2 {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`

const PurchaseRowBody = styled(Body)`
  border-top: 0;
`

// The same section, shown in the wide iPad side panel; the panel's own header names it.
// In the wide iPad side panel the panel's own header names the section. One styled component either
// way, so the section keeps its state when the iPad rotates.
const ItemBody = styled(Body)`
  ${props => props.$panel && css`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`

const SettingsItem = ({ icon, label, value, danger = false, inline, onOpen, children }) => {
  if (inline) {
    return (
      <Item>
        <HeadStatic $danger={danger}>
          <IconTile aria-hidden="true">{icon}</IconTile>
          <Name>{label}</Name>
          {inline}
        </HeadStatic>
      </Item>
    )
  }
  return <ExpandingSettingsItem danger={danger} icon={icon} label={label} onOpen={onOpen} value={value}>{children}</ExpandingSettingsItem>
}

// Opens in place, or in the side panel on a wide single-screen iPad (components/SidePanel).
const ExpandingSettingsItem = ({ icon, label, value, danger, onOpen, children }) => {
  const { open, wide, toggle, render, controls } = useSidePanelItem(label, { title: label })
  return (
    <Item>
      <HeadButton
        $danger={danger}
        $selected={wide && open}
        aria-controls={controls}
        aria-expanded={open}
        aria-label={`${label} settings`}
        onClick={event => {
          if (!open) onOpen?.()
          toggle(event)
        }}
        type="button"
      >
        <IconTile aria-hidden="true">{icon}</IconTile>
        <Name>{label}</Name>
        {value != null && value !== '' && <Value>{value}</Value>}
        <Chevron $open={open && !wide} aria-hidden="true">›</Chevron>
      </HeadButton>
      {render(<ItemBody $panel={wide}>{children}</ItemBody>)}
    </Item>
  )
}

const DailyThoughtItem = memo(function DailyThoughtItem() {
  const [thought, setThought] = useState(() => readDailyThought(localThoughtDay(new Date())))

  useEffect(() => {
    let timer
    const refresh = () => {
      window.clearTimeout(timer)
      const now = new Date()
      setThought(readDailyThought(localThoughtDay(now)))
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(refresh, tomorrow.getTime() - now.getTime())
    }
    const onStorage = event => {
      if (!event.key || event.key.endsWith(DAILY_THOUGHT_KEY)) refresh()
    }
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    window.addEventListener('storage', onStorage)
    refresh()
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  return thought ? (
    <SettingsItem icon="💭" label="Thought for the day">
      <Section aria-label="today’s thought">
        <h2>Thought for the day</h2>
        <p>{thought}</p>
      </Section>
    </SettingsItem>
  ) : null
})

const SettingsPage = ({ iCloudSync, achievementGestures, onAchievementGestureChange, achievementNotificationSeconds, onAchievementNotificationSecondsChange, game, gameHaptics, rebootIntroPending = false, onReset, onResetByteFoundry, onRestartPurge, onSandboxOpened, layoutMode = 'auto', onLayoutModeChange, themePreference = 'system', onThemePreferenceChange, themeStyle = DEFAULT_THEME_STYLE, onThemeStyleChange, themeEntitlements = null, themePreview = null, onThemePreviewChange, themesForSale = THEMES_FOR_SALE, tabletSinglePage = false }) => {
  const iCloudBackup = iCloudSync?.backend ?? null
  const frozen = isProductionFrozen(game.state)
  const devModeActive = DEV_MODE_ENABLED && Boolean(game.devModeActive)
  const sandboxActive = Boolean(game.sandboxActive)
  const supporter = game.supporterUnlocked
  const canRedeemSupporterCode = !IS_NATIVE_BUILD && !devModeActive && !sandboxActive
  const [code, setCode] = useState('')
  const [codeStatus, setCodeStatus] = useState(null)
  const [dummyPurchaseFailed, setDummyPurchaseFailed] = useState(false)
  const [eraConfirmOpen, setEraConfirmOpen] = useState(false)
  // Stable so the memoized StylePicker only re-renders when ownership changes.
  const styleLocked = useCallback(id => !isThemeStyleUnlocked(id, themeEntitlements, themesForSale), [themeEntitlements, themesForSale])
  const themePrices = useThemePrices(themesForSale && Boolean(onThemeStyleChange))
  const shownStyle = styleLocked(themeStyle) ? DEFAULT_THEME_STYLE : themeStyle
  const previewingLocked = Boolean(themePreview && styleLocked(themePreview))
  // A live preview of a locked style ends when Settings closes.
  useEffect(() => () => onThemePreviewChange?.(null), [onThemePreviewChange])

  const eraCount = game.state.era?.count ?? 0
  const eonsBalance = game.state.eons?.balance ?? 0
  const eraEligible = isEraEligible(game.state)
  const eonsAwarded = getEonsAwarded(game.state)
  const unspentPp = game.state.purge?.points ?? 0
  const eonWord = count => (count === 1 ? 'Kernel' : 'Kernels')
  // Progressive reveal: rows for layers the save hasn't reached stay hidden (no spoilers).
  const rebootRevealed = isAchievementConditionMet(game.state, { kind: 'rebootReached' })
  const systemLogRevealed = isAchievementConditionMet(game.state, { kind: 'googolReached' })
  const taskManagerRevealed = isAchievementConditionMet(game.state, { kind: 'storageUnlocked' })

  const museum = game.state.prestigeMuseum ?? { history: [], pinnedIds: [] }
  const pinnedSet = new Set(museum.pinnedIds ?? [])
  const history = museum.history ?? []
  const pinnedEntries = history.filter(entry => pinnedSet.has(entry.id))
  const visibleHistory = supporter ? history : history.slice(0, 1)

  const handleRedeem = event => {
    event.preventDefault()
    const result = game.redeemUnlockCode(code)
    if (!result.ok) {
      setCodeStatus({ error: true, text: 'That code is not valid.' })
      return
    }
    setCode('')
    setCodeStatus({
      error: false,
      text: result.already ? 'Supporter pack already unlocked.' : 'Supporter pack unlocked.',
    })
  }

  const handleRename = slot => {
    const next = window.prompt('Rename game slot', slot.name)
    if (next == null) return
    game.renameSaveSlot(slot.id, next)
  }

  const handleClearSlot = slot => {
    if (devModeActive || (frozen && slot.isActive)) return
    if (!window.confirm(buildClearSlotConfirmMessage(slot))) return
    if (game.clearSlot(slot.id)?.reason === 'storage_error') window.alert('Could not disconnect local sync. The slot was not cleared.')
  }

  const handleEraseAll = () => {
    if (frozen || devModeActive) return
    if (!window.confirm(buildEraseAllSavesConfirmMessage())) return
    if (game.eraseAllSaveProgress()?.reason === 'storage_error') window.alert('Could not disconnect local sync. Progress was not erased.')
  }

  const confirmEraAscend = () => {
    if (!isEraEligible(game.state)) return
    game.actions.eraAscend()
    setEraConfirmOpen(false)
  }

  const [purchaseRevision, setPurchaseRevision] = useState(0)
  const storeAvailable = Boolean(getMonetizationService().iapAvailable)
  const moneyPath = buildSparklinePath(game.opsSamples ?? [], 'money')
  const ppPath = buildSparklinePath(game.opsSamples ?? [], 'prestigePoints')

  return (
    <SidePanelLayout enabled={tabletSinglePage} label="Settings" placeholder="Pick a setting to see it here.">
    <RootDiv>
      <PageHeader title="Settings" />

      <SettingsGroup label="Game">
        {sandboxActive && (
          <SettingsItem icon="🧪" label="Tens Labs">
            <SandboxRestoreSection restoreBackup={game.restoreSandboxBackup} unlocked={IS_NATIVE_BUILD || supporter} />
          </SettingsItem>
        )}
        {!sandboxActive && !devModeActive && (!IS_NATIVE_BUILD || IAP_ENABLED) && (
          <SettingsItem icon="🧪" label="Tens Labs">
            <SandboxSection
              changeSandbox={game.changeSandbox}
              key={game.savesMeta?.activeSlotId}
              onOpened={onSandboxOpened}
              purchaseRevision={purchaseRevision}
              slotId={game.savesMeta?.activeSlotId ?? '0'}
            />
          </SettingsItem>
        )}
        {import.meta.env.DEV && devModeActive && (
          <SettingsItem icon="💛" label="Test Supporter" value={supporter ? 'Unlocked' : null}>
            <Section aria-label="test supporter section">
              <h2>Test Supporter</h2>
              {supporter ? (
                <StatusText>Unlocked in Dev Mode.</StatusText>
              ) : (
                <Button
                  aria-label="dummy supporter checkout"
                  onClick={() => setDummyPurchaseFailed(!game.purchaseSupporterDummy().ok)}
                  type="button"
                  variant="neutral"
                >
                  <ButtonContent>Dummy checkout (free)</ButtonContent>
                </Button>
              )}
              {dummyPurchaseFailed && (
                <StatusText $error role="alert">Couldn’t apply the test unlock. Try again.</StatusText>
              )}
            </Section>
          </SettingsItem>
        )}
        {canRedeemSupporterCode && (
          <SettingsItem icon="💛" label="Supporter" value={supporter ? 'Unlocked' : 'Free'}>
            <Section aria-label="supporter pack section">
              <h2>Supporter pack</h2>
              <p>Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.</p>
              {supporter ? (
                <StatusText>Unlocked. {SUPPORTER_SLOT_COUNT} game slots · System log · Task Manager · Lab Access.</StatusText>
              ) : (
                <>
                  <LockedNote>
                    Free: {FREE_SLOT_COUNT} game slot. Unlock code (placeholder): <code>{UNLOCK_CODE}</code>
                  </LockedNote>
                  <CodeForm onSubmit={handleRedeem}>
                    <CodeInput
                      aria-label="supporter unlock code"
                      autoComplete="off"
                      onChange={event => setCode(event.target.value)}
                      placeholder="Enter unlock code"
                      value={code}
                    />
                    <Button aria-label="redeem supporter unlock code" type="submit" variant="primary">
                      <ButtonContent>Redeem code</ButtonContent>
                    </Button>
                  </CodeForm>
                </>
              )}
              {codeStatus && <StatusText $error={codeStatus.error}>{codeStatus.text}</StatusText>}
            </Section>
          </SettingsItem>
        )}
        {!sandboxActive && <SettingsItem icon="💾" label="Game slots" value={game.saveSlots?.find(slot => slot.isActive)?.name}>
          <Section aria-label="game slots section">
            <h2>Game slots</h2>
            <p>
              Independent runs on this device. Your progress is kept when you switch. Reset / Clear
              wipe progress only — your Supporter unlock is never removed here.
            </p>
            {devModeActive && (
              <LockedNote>
                Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a
                regular game. Disable Dev Mode first.
              </LockedNote>
            )}
            {(game.saveSlots ?? []).map(slot => (
              <SlotRow $active={slot.isActive} key={slot.id}>
                <SlotLabel>
                  <strong>{slot.name}{slot.isActive ? ' · active' : ''}</strong>
                  <span>
                    {!slot.unlocked
                      ? (canRedeemSupporterCode ? 'Locked — unlock Supporter pack' : 'Locked')
                      : slot.isEmpty
                        ? 'Empty (starts at Byte Foundry)'
                        : 'Has progress'}
                  </span>
                </SlotLabel>
                {slot.unlocked && (
                  <Row>
                    {!slot.isActive && (
                      <Button
                        aria-label={`switch to ${slot.name}`}
                        disabled={devModeActive}
                        onClick={() => game.switchSaveSlot(slot.id)}
                        title={devModeActive ? 'Disable Dev Mode first' : undefined}
                        type="button"
                        variant="primary"
                      >
                        <ButtonContent>Play</ButtonContent>
                      </Button>
                    )}
                    <Button
                      aria-label={`rename ${slot.name}`}
                      onClick={() => handleRename(slot)}
                      type="button"
                      variant="neutral"
                    >
                      <ButtonContent>Rename</ButtonContent>
                    </Button>
                    <Button
                      aria-label={`clear ${slot.name}`}
                      disabled={devModeActive || (frozen && slot.isActive)}
                      onClick={() => handleClearSlot(slot)}
                      title={
                        devModeActive
                          ? 'Disable Dev Mode first'
                          : frozen && slot.isActive
                            ? 'Purge first — production is frozen at 1 Googol Bytes'
                            : 'Erase this slot only (asks for confirmation)'
                      }
                      type="button"
                      variant="danger"
                    >
                      <ButtonContent>Clear…</ButtonContent>
                    </Button>
                  </Row>
                )}
              </SlotRow>
            ))}
          </Section>
        </SettingsItem>}
        {rebootRevealed && (
          <SettingsItem icon="⏻" label="Reboot" value={`${eonsBalance} ${eonWord(eonsBalance)}`}>
            <Section aria-label="reboot section">
              <h2>Reboot</h2>
              <p>
                Voluntary meta-prestige when you hold enough unspent Purge Points — no production
                freeze. Awards Kernels for future upgrades.
              </p>
              <Row>
                <span>Reboots</span>
                <strong>{eraCount}</strong>
              </Row>
              <Row>
                <span>Kernels</span>
                <strong>{eonsBalance} {eonWord(eonsBalance)}</strong>
              </Row>
              <p>
                {eraEligible
                  ? `Ready — next Reboot awards ${eonsAwarded} ${eonWord(eonsAwarded)}.`
                  : `Requires 1 Googol PP unspent (you have ${formatAmount(unspentPp)} PP).`}
              </p>
              <Button
                aria-label={
                  rebootIntroPending ? 'Reboot — introduction pending'
                    : eraEligible ? 'Reboot — open confirmation'
                      : 'Reboot — requires 1 Googol unspent Purge Points'
                }
                disabled={!eraEligible || rebootIntroPending}
                onClick={() => setEraConfirmOpen(true)}
                type="button"
                variant="prestige"
              >
                <ButtonContent>⏻ Reboot…</ButtonContent>
              </Button>
            </Section>
          </SettingsItem>
        )}
        {systemLogRevealed && (
          <SettingsItem icon="📜" label="System log" value={supporter ? `${history.length}` : '🔒'}>
            <Section aria-label="system log section">
              <h2>System log</h2>
              {!supporter ? (
                <LockedNote>
                  History still records in the background.
                  {canRedeemSupporterCode && ` Unlock Supporter to browse past purges and pin up to ${MUSEUM_PIN_CAP}.`}
                  {history.length > 0 && ` Latest: Purge #${history[0].purgeNumber} (+${history[0].pointsAwarded} PP).`}
                </LockedNote>
              ) : (
                <>
                  <p>Pin standout runs — display only, no bonuses. Cap {MUSEUM_PIN_CAP} pins.</p>
                  {pinnedEntries.length > 0 && (
                    <>
                      <LockedNote>Pinned</LockedNote>
                      <MuseumList aria-label="pinned purge entries">
                        {pinnedEntries.map(entry => (
                          <MuseumItem key={`pin-${entry.id}`}>
                            <div>
                              <strong>Purge #{entry.purgeNumber}</strong>
                              <div>
                                <span>+{entry.pointsAwarded} PP · {formatMoneyBalance(entry.moneyBits)}</span>
                              </div>
                            </div>
                            <Button
                              aria-label={`unpin purge ${entry.purgeNumber}`}
                              onClick={() => game.actions.unpinMuseumEntry(entry.id)}
                              type="button"
                              variant="neutral"
                            >
                              <ButtonContent>Unpin</ButtonContent>
                            </Button>
                          </MuseumItem>
                        ))}
                      </MuseumList>
                    </>
                  )}
                  <LockedNote>Recent history</LockedNote>
                  {visibleHistory.length === 0 ? (
                    <LockedNote>No purges recorded yet.</LockedNote>
                  ) : (
                    <MuseumList aria-label="system log history">
                      {visibleHistory.map(entry => (
                        <MuseumItem key={entry.id}>
                          <div>
                            <strong>Purge #{entry.purgeNumber}</strong>
                            <div>
                              <span>+{entry.pointsAwarded} PP · {formatCurrency(entry.moneyBits)}</span>
                            </div>
                          </div>
                          {pinnedSet.has(entry.id) ? (
                            <Button
                              aria-label={`unpin purge ${entry.purgeNumber}`}
                              onClick={() => game.actions.unpinMuseumEntry(entry.id)}
                              type="button"
                              variant="neutral"
                            >
                              <ButtonContent>Unpin</ButtonContent>
                            </Button>
                          ) : (
                            <Button
                              aria-label={`pin purge ${entry.purgeNumber}`}
                              disabled={pinnedSet.size >= MUSEUM_PIN_CAP}
                              onClick={() => game.actions.pinMuseumEntry(entry.id)}
                              type="button"
                              variant="neutral"
                            >
                              <ButtonContent>Pin</ButtonContent>
                            </Button>
                          )}
                        </MuseumItem>
                      ))}
                    </MuseumList>
                  )}
                </>
              )}
            </Section>
          </SettingsItem>
        )}
        {taskManagerRevealed && (
          <SettingsItem icon="📈" label="Task Manager" onOpen={() => game.actions.recordEasterEgg?.('taskManagerOpened')} value={supporter ? null : '🔒'}>
            <Section aria-label="task manager section">
              <h2>Task Manager</h2>
              {!supporter ? (
                <LockedNote>{canRedeemSupporterCode ? 'Unlock Supporter for live Bits and Purge Point sparklines.' : 'Live Bits and Purge Point sparklines are locked.'}</LockedNote>
              ) : (
                <>
                  <p>Live session samples (not persisted). Balance: {formatMoneyBalance(game.state.resources?.base ?? 0)} · PP: {game.state.purge?.points ?? 0}</p>
                  <LockedNote>Bits</LockedNote>
                  <SparklineSvg aria-label="bits sparkline" role="img" viewBox="0 0 100 40">
                    <path d={moneyPath || 'M0 40'} fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </SparklineSvg>
                  <LockedNote>Purge Points</LockedNote>
                  <SparklineSvg aria-label="purge points sparkline" role="img" viewBox="0 0 100 40">
                    <path d={ppPath || 'M0 40'} fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </SparklineSvg>
                </>
              )}
            </Section>
          </SettingsItem>
        )}
      </SettingsGroup>

      <SettingsGroup label="Data">
        {!sandboxActive && !devModeActive && (
          <ProgressPortabilityNote
            cloudAvailable={CLOUD_SAVE_ENABLED}
            iCloudAvailable={Boolean(iCloudBackup)}
            iCloudPending={Boolean(iCloudSync && iCloudSync.backend === undefined)}
            iCloudSyncEnabled={Boolean(iCloudSync?.linked)}
          />
        )}
        {CLOUD_SAVE_ENABLED && !sandboxActive && !devModeActive && (
          <SettingsItem icon="☁" label="Cloud backup">
            <CloudSaveSection game={game} />
          </SettingsItem>
        )}
        {iCloudBackup && !sandboxActive && !devModeActive && (
          <SettingsItem icon="☁" label="iCloud backup" key={game.savesMeta?.activeSlotId}>
            <ICloudBackupSection backend={iCloudBackup} game={game} sync={iCloudSync} slotId={game.savesMeta?.activeSlotId ?? '0'} />
          </SettingsItem>
        )}
        {!sandboxActive && !devModeActive && (
          <SettingsItem icon="🗄" label="Back up progress">
            <ManualSaveSection game={game} />
          </SettingsItem>
        )}
        <SettingsItem icon="ℹ" label="About">
          <AboutSection />
        </SettingsItem>
        <SettingsItem icon="⚖" label="Legal">
          <LegalSection onTermsSkimmed={() => game.actions.recordEasterEgg?.('termsSkimmed')} />
        </SettingsItem>
      </SettingsGroup>

      {storeAvailable && (
        <SettingsGroup label="Purchases" landmark>
          <Item>
            <PurchaseRowBody>
              <PurchaseAction kind="restore" onRestored={() => setPurchaseRevision(previous => previous + 1)} />
            </PurchaseRowBody>
          </Item>
        </SettingsGroup>
      )}

      <SettingsGroup label="Display">
        <DailyThoughtItem />
        {gameHaptics?.supported && (
          <SettingsItem icon="◈" label="Haptics">
            <Section aria-label="haptic feedback">
              <h2>Haptics</h2>
              <NotificationOption>
                <span>Taps</span>
                <Switch type="button" $on={gameHaptics.taps} role="switch" aria-label="Tap haptics" aria-checked={gameHaptics.taps} onClick={() => gameHaptics.change('taps', !gameHaptics.taps)} />
              </NotificationOption>
              <NotificationOption>
                <span>Game events</span>
                <Switch type="button" $on={gameHaptics.events} role="switch" aria-label="Game event haptics" aria-checked={gameHaptics.events} onClick={() => gameHaptics.change('events', !gameHaptics.events)} />
              </NotificationOption>
            </Section>
          </SettingsItem>
        )}
        {ACHIEVEMENTS_FEATURE.enabled && onAchievementNotificationSecondsChange && (
          <SettingsItem icon="🏆" label="Achievements" value={`${achievementNotificationSeconds} s`}>
            <Section aria-label="achievement notification settings">
              <h2>Achievements</h2>
              <p>How long each achievement notification stays on screen.</p>
              <NotificationDurationSlider
                seconds={achievementNotificationSeconds}
                onCommit={onAchievementNotificationSecondsChange}
              />
              {onAchievementGestureChange && (
                <>
                  <NotificationOption>
                    <span>Swipe to dismiss</span>
                    <Switch type="button" $on={achievementGestures.swipeDismiss} role="switch" aria-label="Swipe to dismiss" aria-checked={achievementGestures.swipeDismiss} onClick={() => onAchievementGestureChange('swipeDismiss', !achievementGestures.swipeDismiss)} />
                  </NotificationOption>
                  <NotificationOption>
                    <span>Tap to expand</span>
                    <Switch type="button" $on={achievementGestures.tapExpand} role="switch" aria-label="Tap to expand" aria-checked={achievementGestures.tapExpand} onClick={() => onAchievementGestureChange('tapExpand', !achievementGestures.tapExpand)} />
                  </NotificationOption>
                </>
              )}
            </Section>
          </SettingsItem>
        )}
        <SettingsItem
          icon="🎨"
          inline={(
              <ThemeOptionRow role="group" aria-label="theme preference">
              {[
                { id: 'system', label: 'System' },
                { id: 'light', label: 'Light' },
                { id: 'dark', label: 'Dark' },
              ].map(({ id, label }) => (
                <Button
                  key={id}
                  aria-label={`use ${id} theme`}
                  aria-pressed={themePreference === id}
                  onClick={() => onThemePreferenceChange?.(id)}
                  type="button"
                  variant={themePreference === id ? 'primary' : 'neutral'}
                >
                  <ButtonContent>{label}</ButtonContent>
                </Button>
              ))}
            </ThemeOptionRow>
          )}
          label="Theme"
        />
        {onThemeStyleChange && (
          <SettingsItem icon="✦" label="Style" value={THEME_STYLES[shownStyle]?.label ?? THEME_STYLES[DEFAULT_THEME_STYLE].label}>
            <Section aria-label="style settings">
              <VisuallyHidden as="h2">Style</VisuallyHidden>
              <StylePicker
                value={shownStyle}
                previewing={themePreview}
                isLocked={styleLocked}
                prices={themePrices}
                onChange={onThemeStyleChange}
                onPreview={onThemePreviewChange}
              />
              {previewingLocked && (
                <ThemeShopPanel
                  style={themePreview}
                  prices={themePrices}
                  onBought={onThemeStyleChange}
                  onStop={() => onThemePreviewChange?.(null)}
                />
              )}
              {themesForSale && !previewingLocked && themeEntitlements && !themeEntitlements.themeBundle && (
                <AllThemesOffer price={themePrices.themeBundle} />
              )}
              <StyleHint>
                Each style has a light and a dark version, picked by Theme above.
                {themesForSale && (themeEntitlements?.themeBundle ? ' All themes is yours, so every style is unlocked.' : ' Tap a locked style to try it on.')}
              </StyleHint>
            </Section>
          </SettingsItem>
        )}
        {onLayoutModeChange && (
          <SettingsItem
            icon="◫"
            label="Layout"
            inline={(
              <ThemeOptionRow role="group" aria-label="layout preference">
                {LAYOUT_MODES.map(mode => (
                  <Button
                    key={mode}
                    aria-label={`use ${mode} layout`}
                    aria-pressed={layoutMode === mode}
                    onClick={() => onLayoutModeChange(mode)}
                    type="button"
                    variant={layoutMode === mode ? 'primary' : 'neutral'}
                  >
                    <ButtonContent>{mode[0].toUpperCase() + mode.slice(1)}</ButtonContent>
                  </Button>
                ))}
              </ThemeOptionRow>
            )}
          />
        )}
      </SettingsGroup>

      <SettingsGroup danger label="Danger zone">
        <SettingsItem danger icon="⚠" label={sandboxActive ? "Reset, Restart, Reformat…" : "Reset, Restart, Reformat, Erase…"}>
          <Section aria-label="danger zone">
            <h2>Danger zone</h2>
            <p>
              {sandboxActive
                ? 'Reset Sandbox progress and start from the Byte Foundry.'
                : <>Erase progress in “{game.saveSlots?.find(s => s.isActive)?.name ?? 'Game 1'}”
                    and start from the Byte Foundry. Other slots and your Supporter unlock stay.</>}
            </p>
            <Button
              aria-describedby="settings-reset-description"
              aria-label="Reset game"
              disabled={frozen}
              onClick={onReset}
              title={
                frozen
                  ? 'Purge first — production is frozen at 1 Googol Bytes'
                  : 'Erases the active game slot and starts over (asks for confirmation)'
              }
              type="button"
              variant="danger"
            >
              <ButtonContent>↺ {sandboxActive ? "Reset Sandbox…" : "Reset current game…"}</ButtonContent>
              <VisuallyHidden id="settings-reset-description">
                {sandboxActive ? 'Erases Sandbox progress and starts over' : 'Erases the active game slot and starts over; other slots and Supporter unlock stay'}
              </VisuallyHidden>
            </Button>
            {game.state.intro?.mainGameUnlocked && (
              <>
                <p>Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.</p>
                <Button
                  aria-label="Restart current Purge"
                  disabled={frozen}
                  onClick={onRestartPurge}
                  title={frozen ? 'Purge first — production is frozen at 1 Googol Bytes' : 'Restarts the Factory cycle with no reward (asks for confirmation)'}
                  type="button"
                  variant="danger"
                >
                  <ButtonContent>↺ Restart current Purge…</ButtonContent>
                </Button>
              </>
            )}
            <p>
              Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically
              up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.
            </p>
            <Button
              aria-describedby="settings-reset-foundry-description"
              aria-label="Reformat Byte Foundry"
              disabled={frozen}
              onClick={onResetByteFoundry}
              title={
                frozen
                  ? 'Purge first — production is frozen at 1 Googol Bytes'
                  : 'Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs'
              }
              type="button"
              variant="danger"
            >
              <ButtonContent>↺ Reformat Byte Foundry…</ButtonContent>
              <VisuallyHidden id="settings-reset-foundry-description">
                Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically.
                Power tiers without Auto-charge, Factory and Purge progress stay.
              </VisuallyHidden>
            </Button>
            {!sandboxActive && <>
            <p>Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.</p>
            <Button
              aria-label="Erase all game progress"
              disabled={frozen || devModeActive}
              onClick={handleEraseAll}
              title={
                devModeActive
                  ? 'Disable Dev Mode first'
                  : frozen
                    ? 'Purge first — production is frozen at 1 Googol Bytes'
                    : 'Erases all slots but keeps Supporter unlock (asks for confirmation)'
              }
              type="button"
              variant="danger"
            >
              <ButtonContent>Erase all game progress…</ButtonContent>
            </Button>
            </>}
          </Section>
        </SettingsItem>
      </SettingsGroup>

      <ConfirmDialog
        cancelLabel="Cancel"
        confirmLabel="Reboot"
        confirmVariant="prestige"
        onCancel={() => setEraConfirmOpen(false)}
        onConfirm={confirmEraAscend}
        open={eraConfirmOpen}
        title="Reboot?"
      >
        <p>
          Awards {eonsAwarded} {eonWord(eonsAwarded)} and resets the Byte Foundry for a deep reset —
          Factory itself stays permanently reachable, no gate to tap back through.
        </p>
        <p>
          <strong>Resets:</strong> Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities,
          Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute
          owned units.
        </p>
        <p>
          <strong>Keeps:</strong> automation unlocks and pause flags, Overflow mode latch,
          System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.
        </p>
      </ConfirmDialog>
    </RootDiv>
    </SidePanelLayout>
  )
}

export default SettingsPage
