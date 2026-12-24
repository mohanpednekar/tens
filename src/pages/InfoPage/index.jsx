import { SPRINTS_ENABLED } from 'services/config'
import FactoryFundingFlow from 'components/FactoryFundingFlow'
import { MANUAL_SECTION_REVEALS } from 'game/manualReveals'
import { CLOUD_SAVE_ENABLED, IAP_ENABLED, IS_NATIVE_BUILD } from 'services/config'
import { getMonetizationService } from 'services/monetization'
import { getAchievementEffect, getFoundrySpeedMaximum } from 'game/engine'
import { Children, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import {
  formatAmount,
  isAchievementConditionMet,
  isAchievementRevealed,
  isPurgeDividendRevealed,
  formatBitsInNearestUnit,
  formatOfflineDuration,
  getAutobuyerUnlockMilestone,
  getOverclockRequirement,
  getTierTickspeedAutobuyerMilestone,
  TIER_UNLOCK_PREV_LEVEL_REQUIREMENT,
} from 'game/engine'
import {
  COMPUTE_BOOST_MAX_STACKS,
  COMPUTE_BOOST_PRESETS,
  COMPUTE_ENTITY_CAP,
  COMPUTE_ENTITY_AUTO_MERGE_CAP,
  COMPUTE_MERGE_RATIO,
  COMPUTE_MERGE_RESERVE_CAP,
  COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC,
  COMPUTE_FLOPS_FIRST_TIER_COST_PP,
  COMPUTE_FLOPS_LAST_TIER_COST_PP,
  COMPUTE_FLOPS_REVEAL_PP,
  CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER,
  CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER,
  DATA_LAKE_CAPACITY_BY_LEVEL,
  DATA_LAKE_SUB_SIZE_DISK_CAPS,
  EON_AMPLIFIER_AWARD_BASE,
  ERA_ELIGIBILITY_PP,
  ACHIEVEMENTS_FEATURE,
  ACHIEVEMENT_STAR_PRODUCTION_BONUS,
  FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT,
  INTRO_BYTE_COMBINE_COST,
  INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
  DISK_ARRAY_LADDER_CAP,
  DISK_CACHE_BLOCK_COUNT,
  DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER,
  INTRO_DISK_UNLOCK_CAPACITY,
  MAX_OFFLINE_SECONDS,
  OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS,
  OFFLINE_PROGRESS_SPEED_MULTIPLIER,
  PRESTIGE_POWERS_PER_PP_BASE,
  PLAYTIME_BONUS_PER_HOUR,
  PLAYTIME_BONUS_UNLOCK_COST,
  CACHE_WARM_UNLOCK_COST,
  AUTOBUYER_JUMP_START_COST,
  SLEEP_MODE_BASE_CAP_SECONDS,
  SLEEP_MODE_CAP_STEP_SECONDS,
  SLEEP_MODE_CAP_UPGRADE_COSTS,
  PRESTIGE_SPEED_BONUS_UNLOCK_COST,
  OVERFLOW_MODE_MAX_INTERVAL_SECONDS,
  TIER_DEFINITIONS,
  TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP,
  AUTOBUYER_UNLOCK_MILESTONE_STEP,
  AUTOBUYER_INTERVAL_UPGRADE_BASE_COST,
  TIER_TICKSPEED_INTERVAL_CONFIG,
  PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE,
  GLOBAL_AUTOMATION_UNLOCK_PURGES,
  AUTOMATION_INTERVAL_CONFIG,
  getStoragePoolMemoryBounds,
  DATA_STREAM_SPEED_EXPONENT_BASE,
  DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED,
  OVERCLOCK_REQUIREMENT_STEP,
  ACHIEVEMENT_DEFINITIONS,
} from 'game/layers'
import { version } from '../../../package.json'
import styled, { css } from 'styled-components'
import { SidePanelLayout, useSidePanelItem, useSidePanelWide } from 'components/SidePanel'
import PageHeader, { PageSubtitle } from 'components/PageHeader'
import { manualPlatform, useManualAssistant } from './useManualAssistant'

// This page is mainly evergreen prose about how the game works, plus a secret action.
// Game progress controls progressive reveal: a section appears once its mechanic is reached
// (`MANUAL_SECTION_REVEALS`, the achievement condition grammar), and every section starts collapsed (unless an achievement's ⓘ opened the page at its entry — `focus`) —
// its heading is the only toggle — so the page reads as a short index. It exists so MainPage (the actual game) doesn't have to carry this
// explanatory text inline; see CLAUDE.md's Architecture section for the split. The handful of
// numbers below (milestone/requirement thresholds) are derived from the same engine.js/layers.js
// constants the game itself uses rather than hardcoded, so they can't drift out of sync with the
// real rules if those constants ever change.
const RootDiv = styled.main`
  width: min(720px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`

// Topic text styles live on the body, so they travel with it into the side panel.
const manualText = css`
  h3, h4 {
    color: ${props => props.theme.color.text};
    font-size: ${props => props.theme.type.scale.md.size};
    font-weight: 600;
    margin: 0.65rem 0 0.25rem;
  }

  p {
    color: ${props => props.theme.color.textMuted};
    margin: 0 0 0.5rem;
  }

  p:last-child {
    margin-bottom: 0;
  }

  ul {
    color: ${props => props.theme.color.textMuted};
    margin: 0 0 0.5rem;
    padding-left: 1.15rem;
  }

  ul:last-child {
    margin-bottom: 0;
  }

  li {
    margin: 0 0 0.3rem;
  }

  li:last-child {
    margin-bottom: 0;
  }

  ul ul {
    margin: 0.25rem 0 0.15rem;
  }
`

const Section = styled.section`
  & + & { border-top: 1px solid ${props => props.theme.color.border}; }
  h2 {
    font-size: ${props => props.theme.type.scale.lg.size};
    margin: 0;
    font-weight: 500;
  }
`

export { MANUAL_SECTION_REVEALS }

export const isManualSectionRevealed = (state, label) => {
  const reveal = MANUAL_SECTION_REVEALS[label]
  return !reveal || isAchievementConditionMet(state ?? {}, reveal)
}

// Only the heading toggles (expand/collapse convention); no link styling.
const HeadingButton = styled.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  min-height: 2.75rem;
  padding: 0.25rem 0;
  text-align: left;
  width: 100%;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// A sub-topic inside an open section, collapsed by default (heading is the only toggle).
const ManualSub = ({ title, heading: Heading = 'h3', onOpen, children }) => {
  const [open, setOpen] = useState(false)
  const controls = useId()
  return (
    <>
      <Heading>
        <HeadingButton aria-controls={controls} aria-expanded={open} aria-label={`${title} subtopic`} onClick={() => {
          if (!open) onOpen?.()
          setOpen(prev => !prev)
        }} type="button">
          <span aria-hidden="true">{open ? '▾' : '▸'}</span> {title}
        </HeadingButton>
      </Heading>
      <div id={controls} hidden={!open}>{open && children}</div>
    </>
  )
}

const NestedTopic = styled.div`
  margin-inline-start: 0.75rem;
`

const TopicCard = styled.div`
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.lg};
  overflow: hidden;
`
const GroupCaption = styled.h2`
  color: ${p => p.theme.color.textMuted};
  font-size: .7rem;
  margin: 0 0 .45rem .15rem;
  text-transform: uppercase;
  letter-spacing: .07em;
`
const TopicRow = styled(HeadingButton)`
  display: flex;
  align-items: center;
  font-size: 1rem;
  font-weight: 500;
  gap: .66rem;
  min-height: 47px;
  padding: .63rem .78rem;
  background: ${p => p.$open ? p.theme.color.surfaceRaised : "transparent"};
  &:focus-visible { outline-offset: -2px; }
`
const TopicIcon = styled.span`
  align-items: center;
  justify-content: center;
  display: inline-flex;
  flex: 0 0 1.65rem;
  height: 1.65rem;
  font-size: .92rem;
  background: ${p => p.theme.color.surfaceSunken};
  border-radius: ${p => p.theme.radius.sm};
`
const TopicChevron = styled.span`
  color: ${p => p.theme.color.textMuted};
  margin-left: auto;
  transform: rotate(${p => p.$open ? "90deg" : "0"});
`
const ManualSearchStatus = styled.p`
  margin: 0;
  ${p => p.$hasResults && css`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  `}
`
const TopicBody = styled.div`
  border-top: 1px solid ${p => p.theme.color.border};
  padding: .85rem .95rem;
`
const QueryBar = styled.form`
  align-items: center;
  display: flex;
  min-height: 46px;
  gap: .25rem;
  padding: .2rem .25rem .2rem 0;
  background: ${p => p.theme.color.surface};
  border: 1px solid ${p => p.theme.color.border};
  border-radius: ${p => p.theme.radius.lg};

  &:focus-within { border-color: ${p => p.theme.color.accent}; }
`
const Search = styled.input`
  flex: 1;
  min-width: 0;
  width: 0;
  min-height: 2.75rem;
  padding: .25rem .75rem;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: .95rem;

  &::placeholder { color: ${p => p.theme.color.textMuted}; }
`
const ModeSwitch = styled.div`
  display: inline-flex;
  flex-shrink: 0;
  padding: .15rem;
  gap: .1rem;
  border-radius: ${p => p.theme.radius.md};
  background: ${p => p.theme.color.surfaceSunken};
`
const ModeOption = styled.button`
  display: grid;
  place-items: center;
  min-width: 40px;
  min-height: 39px;
  padding: .15rem;
  border: 1px solid ${p => p.$selected ? p.theme.color.border : 'transparent'};
  border-radius: ${p => p.theme.radius.sm};
  background: ${p => p.$selected ? p.theme.color.surface : 'transparent'};
  color: ${p => p.$selected ? p.theme.color.text : p.theme.color.textMuted};
  font: inherit;
  font-size: .76rem;
  font-weight: ${p => p.$selected ? 650 : 500};
  cursor: pointer;

  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; }
`
const AskSubmit = styled(ModeOption)`
  font-size: 1rem;
  color: ${p => p.theme.color.accent};
  &:disabled { opacity: .6; }
`
const AssistantHint = styled.p`
  color: ${p => p.theme.color.textMuted};
  font-size: .82rem;
  margin: -.18rem .16rem 0;
`
const AnswerBody = styled(TopicBody)`
  border-top: 0;
  font-size: .97rem;
  line-height: 1.5;

  h2 { margin: 0 0 .4rem; font-size: 1rem; }
  p { margin: 0 0 .65rem; }
`
const SourceLink = styled.button`
  background: none;
  border: 0;
  min-height: 2.75rem;
  padding: .25rem 0;
  font: inherit;
  font-size: .9rem;
  color: ${p => p.theme.color.accent};
  text-decoration: underline;
  cursor: pointer;
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
`


const modeIcons = {
  ios: [
    'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.2 15.2 20 20',
    'M12 3 13.9 9.5 20.5 11.5 13.9 13.6 12 20 10.1 13.6 3.5 11.5 10.1 9.5 12 3ZM19 2v4m-2-2h4',
    'M12 19V5m-6 6 6-6 6 6',
  ],
  android: [
    'M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.71.71l.27.28v.78l5 4.99 1.49-1.49-4.98-5ZM10 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z',
    'm11 5 1.92 4.08L17 11l-4.08 1.92L11 17l-1.92-4.08L5 11l4.08-1.92L11 5Zm7-3 1.2 2.8L22 6l-2.8 1.2L18 10l-1.2-2.8L14 6l2.8-1.2L18 2ZM5 14l1.2 2.8L9 18l-2.8 1.2L5 22l-1.2-2.8L1 18l2.8-1.2L5 14Z',
    'M4 12l1.41 1.41L11 7.83V20h2V7.83l5.59 5.58L20 12l-8-8-8 8Z',
  ],
  web: [
    'M10.7 4a6.7 6.7 0 1 0 0 13.4 6.7 6.7 0 0 0 0-13.4ZM15.5 15.5 20 20',
    'M12 3c.2 5.9 3 8.7 9 9-6 .2-8.8 3-9 9-.2-6-3-8.8-9-9 6-.3 8.8-3.1 9-9Z',
    'M12 19V5m-6 6 6-6 6 6',
  ],
}

const ModeIcon = ({ platform, icon }) => {
  const filled = platform === 'android'
  return (
    <svg aria-hidden="true" focusable="false" height="18" width="18" viewBox="0 0 24 24">
      <path d={(modeIcons[platform] ?? modeIcons.web)[icon]} fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ManualGroup = ({ title, children }) => {
  const items = Children.toArray(children).filter(child => child.props.revealed)
  if (!items.length) return null
  return <div><GroupCaption>{title}</GroupCaption><TopicCard>{items}</TopicCard></div>
}

const topicAnchor = label => 'manual-topic-' + label.replaceAll(' ', '-')

// A source jump can open a topic in place or move its content into the wide panel.
const focusManualTarget = id => {
  const target = document.getElementById(id)
  if (!target?.getClientRects().length || target.closest('[inert]')) return false
  target.focus({ preventScroll: true })
  if (document.activeElement !== target) return false
  target.scrollIntoView?.({ block: 'center' })
  return true
}

// On a wide landscape iPad the open topic reads in the side panel; the panel's header names it.
const ItemTopicBody = styled(TopicBody)`
  ${manualText}
  ${p => p.$panel && css`border-top: 0;`}
`

const RevealedManualSection = ({ label, title, icon, open: openProp, onOpenChange, children }) => {
  const { open, wide, toggle, controls, render } = useSidePanelItem(label, { title, open: openProp, onOpenChange })
  return (
    <Section aria-label={label} id={topicAnchor(label)} tabIndex={-1}>
      <h2>
        <TopicRow $open={open} aria-controls={controls} aria-expanded={open} aria-label={title + ' topic'} onClick={toggle} type="button">
          <TopicIcon aria-hidden="true">{icon}</TopicIcon>{title}<TopicChevron $open={open && !wide} aria-hidden="true">›</TopicChevron>
        </TopicRow>
      </h2>
      {render(<ItemTopicBody $panel={wide} aria-label={title} id={`${topicAnchor(label)}-content`} role="region" tabIndex={-1}>{children}</ItemTopicBody>)}
    </Section>
  )
}

const ManualSection = ({ revealed, ...props }) => (revealed ? <RevealedManualSection {...props} /> : null)

const InlineCheatCode = styled.button`
  appearance: none;
  background: none;
  border: 0;
  color: ${props => props.theme.color.accent};
  cursor: pointer;
  display: inline;
  font: inherit;
  min-height: 24px;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 0.15em;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// Lets the page know whether topics read in the side panel, where only one is open at a time.
const SidePanelWideProbe = ({ into }) => {
  const wide = useSidePanelWide()
  useLayoutEffect(() => { into.current = wide })
  return null
}

const InfoPage = ({ focus = null, game, tabletSinglePage = false }) => {
  const state = game?.state ?? {}
  const recordTitleDescriptionOpened = game?.actions?.recordTitleDescriptionOpened
  const [query, setQuery] = useState('')
  const assistant = useManualAssistant(game)
  const { aiMode, reply } = assistant
  const designPlatform = manualPlatform()
  // The secret shortcut still searches the same unlocked, ordered topic list.
  const luckyQuery = /^\s*i['’]?m\s+feeling\s+wacky\s*:\s*(\S.*)$/i.exec(query)?.[1].trim()
  const searchText = (luckyQuery ?? query).trim().toLowerCase()
  const matches = (title, keywords) => (title + ' ' + keywords).toLowerCase().includes(searchText)
  const [triedCheatCodes, setTriedCheatCodes] = useState(false)
  // Opened from an achievement's ⓘ: that topic starts open and scrolls to the entry.
  const [openSections, setOpenSections] = useState(() => (focus ? { [focus.section]: true } : {}))
  // Opening a topic from a link: in the side panel it replaces whatever was open, including topics a
  // search or Ask AI has hidden, so it is the one that shows when the list comes back.
  const inputRef = useRef(null)
  const [pendingFocus, setPendingFocus] = useState(null)
  const panelWide = useRef(false)
  const openFromLink = label => setOpenSections(prev => (panelWide.current ? { [label]: true } : { ...prev, [label]: true }))
  useEffect(() => {
    if (!focus) return
    assistant.switchMode('search')
    setQuery('')
    openFromLink(focus.section)
    setPendingFocus({ id: focus.anchor, fallback: topicAnchor(focus.section) })
  }, [focus])
  useEffect(() => {
    if (!pendingFocus) return undefined
    const { id, fallback } = pendingFocus
    let frame = window.requestAnimationFrame(() => {
      if (!focusManualTarget(id)) {
        frame = window.requestAnimationFrame(() => {
          if (!focusManualTarget(id)) focusManualTarget(fallback)
        })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pendingFocus])
  // Bullets inside an always-visible topic that mention a later mechanic wait for that mechanic too.
  const shown = condition => isAchievementConditionMet(state, condition)
  // Spoiler gates for bullets that sit in an earlier topic: later layers are never named until reached.
  const seePower = shown({ kind: 'anyOf', conditions: [{ kind: 'powerPageUnlocked' }, { kind: 'achievementEarned', id: 'powerUser' }] })
  const seeFlops = shown({ kind: 'computeFlopsPageUnlocked' })
  const seeReboot = shown({ kind: 'rebootReached' })
  const seeSprints = SPRINTS_ENABLED && shown({ kind: 'dailyChallengesUnlocked' })
  const normalSave = !game?.sandboxActive && !game?.devModeActive
  const { iapAvailable, adsAvailable } = getMonetizationService()
  const seeLatePurge = shown({ kind: 'lifetimePurges', min: 1 })
  const seePurgeDividend = isPurgeDividendRevealed(state)
  // In the side panel, a change the player sees also forgets topics a search is hiding, so a hidden
  // topic never comes back over what they picked or closed since.
  const listedTopics = new Set()
  const section = (label, title, icon, keywords) => {
    const revealed = isManualSectionRevealed(state, label) && matches(title, keywords)
    if (revealed) listedTopics.add(label)
    return {
      icon,
      label,
      title,
      revealed,
      open: !!openSections[label],
      onOpenChange: (next, { byPlayer } = {}) => {
        if (next && byPlayer && !openSections[label]) recordTitleDescriptionOpened?.()
        setOpenSections(prev => {
          const hidden = panelWide.current ? Object.keys(prev).filter(key => prev[key] && !listedTopics.has(key)) : []
          if (!!prev[label] === next && !hidden.length) return prev
          const updated = { ...prev, [label]: next }
          for (const key of hidden) delete updated[key]
          return updated
        })
      },
    }
  }
  const firstTierAutobuyerMilestone = getAutobuyerUnlockMilestone(TIER_DEFINITIONS[0].id)
  const lastTierAutobuyerMilestone = getAutobuyerUnlockMilestone(TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id)
  const firstTierTickspeedAutobuyerMilestone = getTierTickspeedAutobuyerMilestone(TIER_DEFINITIONS[0].id)
  const scaleUpReRevealCompletedLevels = TIER_UNLOCK_PREV_LEVEL_REQUIREMENT - 1
  const overclockFirstRequirement = getOverclockRequirement({})
  const lastTierName = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].name
  const firstTierName = TIER_DEFINITIONS[0].name

  const openAnswerTopic = label => {
    if (!Object.hasOwn(MANUAL_SECTION_REVEALS, label) || !isManualSectionRevealed(state, label)) return false
    assistant.switchMode('search')
    setQuery('')
    openFromLink(label)
    const fallback = topicAnchor(label)
    setPendingFocus({ id: `${fallback}-content`, fallback })
    return true
  }

  const submitQuery = event => {
    event.preventDefault()
    if (aiMode) {
      void assistant.ask()
    } else if (luckyQuery) {
      const first = listedTopics.values().next().value
      if (first && openAnswerTopic(first)) game?.actions?.recordEasterEgg?.('manualLuckySearch')
    }
  }

  return (
    <SidePanelLayout enabled={tabletSinglePage} label="Manual" placeholder={aiMode ? 'Switch to Search to read a topic here.' : 'Pick a topic to read it here.'}>
    <SidePanelWideProbe into={panelWide} />
    <RootDiv>
      <PageHeader title="Manual">
        <PageSubtitle as="span">v{version}</PageSubtitle>
      </PageHeader>

      <QueryBar onSubmit={submitQuery}>
        <Search
          ref={inputRef}
          aria-label={aiMode ? 'Ask about Tens' : 'Search unlocked topics'}
          type={aiMode ? 'text' : 'search'}
          placeholder={aiMode ? 'Ask about Tens…' : 'Search unlocked topics'}
          value={aiMode ? assistant.question : query}
          maxLength={512}
          onChange={event => aiMode ? assistant.edit(event.target.value) : setQuery(event.target.value)}
        />
        {aiMode && (
          <AskSubmit type="submit" aria-label="Submit question" disabled={assistant.asking || !assistant.question.trim()}>
            <ModeIcon platform={designPlatform} icon={2} />
          </AskSubmit>
        )}
        {!aiMode && luckyQuery && (
          <AskSubmit type="submit" aria-label="Open first search result">
            <ModeIcon platform={designPlatform} icon={2} />
          </AskSubmit>
        )}
        {assistant.available && (
          <ModeSwitch role="group" aria-label="Manual input mode">
            <ModeOption type="button" aria-label="Search" title="Search" $selected={!aiMode} aria-pressed={!aiMode} onClick={() => assistant.switchMode('search')}>
              <ModeIcon platform={designPlatform} icon={0} />
            </ModeOption>
            <ModeOption type="button" aria-label="Ask AI" title="Ask AI" $selected={aiMode} aria-pressed={aiMode} onClick={() => assistant.switchMode('ai')}>
              <ModeIcon platform={designPlatform} icon={1} />
            </ModeOption>
          </ModeSwitch>
        )}
      </QueryBar>
      {aiMode ? <>
        <AssistantHint>Uses unlocked Manual topics. Runs on this device.</AssistantHint>
        {assistant.asking && <AssistantHint role="status">Looking in the Manual…</AssistantHint>}
        {reply?.kind === 'answer' && isManualSectionRevealed(state, reply.source.section) && (
          <TopicCard>
            <AnswerBody role="status">
              <h2>From the Manual</h2>
              <p>{reply.text}</p>
              <SourceLink type="button" onClick={() => openAnswerTopic(reply.source.section)}>
                Source: {reply.source.title}
              </SourceLink>
            </AnswerBody>
          </TopicCard>
        )}
        {reply?.kind === 'search' && reply.reason !== 'cancelled' && (
          <TopicCard>
            <AnswerBody role="status">
              <p>{reply.reason === 'unavailable' ? 'Ask AI is unavailable right now.' : 'No matching tip in the unlocked Manual.'}</p>
              <SourceLink type="button" onClick={() => {
                assistant.switchMode('search')
                inputRef.current?.focus()
              }}>Search instead</SourceLink>
            </AnswerBody>
          </TopicCard>
        )}
      </> : <>
        <ManualGroup title="Getting started">
          <ManualSection {...section('overview section', 'Overview', '📖', 'help troubleshooting backup save')}>
          <ul>
            <li>Everything scales by powers of ten — costs, production, and most upgrades.</li>
            {(!IS_NATIVE_BUILD || IAP_ENABLED) && (
              <li>
                <strong>Sandbox</strong> (Settings) copies your current progress so you can experiment.
                Your main game and Sandbox both keep running when you switch. After more than
                10 minutes away, you return to your main game. Sandbox progress stays on this device
                and does not carry back to the main game. With Lab Access, open Settings → Tens Labs inside
                Sandbox to restore a file or pasted backup. This replaces only Sandbox progress. Sandbox
                access is free on web and a one-time purchase in the native app.
              </li>
            )}
            <li>
              <strong>Factory Buy</strong> spends existing Factory Bits immediately (8 Bits = 1 Byte).
              It doesn’t queue a purchase. By default, one tap buys what you can afford toward the
              current level. Automatic grants from the Foundry don’t spend this balance.
            </li>
            <li>
              Each owned tier produces the tier below it, so production cascades down the ladder;{' '}
              {firstTierName} produce Bytes, which are added to your Bits.
            </li>
            <li>
              The main balance switches from Bits to whole Bytes once you reach 8,000 Bits (1,000 Bytes).
              Costs and production rates still show in Bits.
            </li>
            <li>
              Reaching <strong>1 Googol Bytes</strong> (8×10^100 Bits) freezes production until you
              Purge{seeLatePurge ? ' — unless you have unlocked Overflow mode (see Purge)' : ''}.
            </li>
            {(seeLatePurge || shown({ kind: 'legacyBuyMax' }) || shown({ kind: 'achievementEarned', id: 'buyMaxRush' })) && (
              <li>
                Once you earn the <strong>Click fast, buy max</strong> achievement (click any one button 10 times within a second), the <strong>Buy max</strong> toggle on Firmware → ✦ Prestige makes
                each purchase buy as many levels as you can afford. Tiers buy full levels only — a
                partly bought level takes its own click. A batch purchase charges its full total immediately.
              </li>
            )}
          </ul>
          <ManualSub onOpen={recordTitleDescriptionOpened} title="Troubleshooting">
            <ul>
              <li>
                <strong>Factory still locked?</strong> In Byte Foundry, use Upgrade Capacity until
                the Data Stream reaches {formatBitsInNearestUnit(INTRO_DISK_UNLOCK_CAPACITY)} and opens Storage Pools. Then use Provision Disk. The first completed disk unlocks Factory.
              </li>
              <li>
                <strong>Can’t start another upgrade?</strong>{' '}
                {ACHIEVEMENTS_FEATURE.enabled ? (
                  <>
                    Before you look for{' '}
                    <InlineCheatCode
                      onClick={() => {
                        game?.actions?.recordEasterEgg?.('manualCheatCodesOpened')
                        setTriedCheatCodes(true)
                      }}
                      type="button"
                    >
                      cheat codes
                    </InlineCheatCode>{' '}
                    to skip the wait, check the Data Stream:
                  </>
                ) : 'Check the Data Stream:'}{' '}
                only one Capacity or Bitrate upgrade runs at a time. Let the current one finish before starting another.
                <span aria-live="polite">{triedCheatCodes ? ' No cheat codes found.' : ''}</span>
              </li>
              <li>
                <strong>Factory stopped at 1 Googol Bytes?</strong> The Factory pauses at that limit.
                Use Purge to start a new cycle{seeLatePurge ? ', or use Overflow mode if you’ve unlocked it' : ''}.
              </li>
              {!game?.sandboxActive && (
                <li>
                  <strong>Progress looks different?</strong> Check Settings → Saved Progress → Game slots before resetting.
                  Each game slot keeps its own progress. Use Settings → Back up progress → Download file
                  to keep a copy of your current progress.
                </li>
              )}
            </ul>
            {/* A browse-only Easter egg, not a top-level topic or an Ask AI source. */}
            <NestedTopic>
              <ManualSub heading="h4" title="The space between buttons" onOpen={() => {
                recordTitleDescriptionOpened?.()
                game?.actions?.recordEasterEgg?.('manualPlaceholderOpened')
              }}>
                <p lang="la">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </ManualSub>
            </NestedTopic>
          </ManualSub>
          {normalSave && (CLOUD_SAVE_ENABLED || iapAvailable) && (
            <ManualSub onOpen={recordTitleDescriptionOpened} title="Cloud backup and purchases">
              {CLOUD_SAVE_ENABLED && <p>In Settings → Cloud backup, sign in and choose Back up progress. On another device, sign in with the same account and choose Restore from cloud. Restoring replaces progress in the current game slot.</p>}
              {iapAvailable && <p>Find optional purchases in Settings → Store. Use Restore purchases to recover purchases tied to your store account.</p>}
            </ManualSub>
          )}
        </ManualSection>
          <ManualSection {...section('byte foundry section', 'Byte Foundry', '🔥', 'capacity bitrate ping compile')}>
          <p>
            You start here, before any {firstTierName} exist. Unlocking the main game is
            permanent — no Purge{seeReboot ? ' or Reboot' : ''} sends you back through this gate. Reopen the
            Foundry any time from the bottom nav. The Data Stream’s Capacity uses binary units (KiB,
            MiB, …; 1 KiB = 1,024 Bytes); Storage pools, Disks and Data Lakes use decimal units (KB,
            MB, …; 1 KB = 1,000 Bytes).
          </p>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="The loop">
          <ul>
            <li>
              <strong>Ping</strong> adds one bit to the Data Stream before Compile. Once you Compile,
              the generator takes over and the button goes away. Storage pools still have their own Ping.
            </li>
            <li>
              <strong>Compile</strong> spends {INTRO_BYTE_COMBINE_COST} collected bits immediately to
              create a permanent Byte generator that produces on its own from then on. Capacity starts at{' '}
              {formatBitsInNearestUnit(getStoragePoolMemoryBounds(1).startBits)} and doubles with each
              Capacity upgrade, up to the last storage pool’s limit.
            </li>
            <li>
              <strong>Fill speed</strong> stays at 1× through KB. The Data Stream’s Bitrate and each
              pool’s Bandwidth show what’s being delivered into the buffer at its current fill level.
              Pinging a pool’s Staging tile adds a +
              {getAchievementEffect(state, 'pingTap')}% ping bonus (up to {FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT}%),
              which fades by {getAchievementEffect(state, 'pingDecay')}% per second and shows as a
              thin bar and “+x% 👆”. It refills that pool’s Staging faster and speeds up disk provisioning, disk and cache work,
              and Data Lake transfers.
            </li>
            <li>
              <strong>Upgrade Capacity</strong> doubles Capacity. <strong>Upgrade Bitrate</strong> makes
              future upgrades run faster. On the first trip to 1 KiB, Capacity upgrades cost more as you
              climb, so buying Bitrate can shorten the longer ones. After the first unlock, the costs
              are your current Capacity and Bitrate level respectively. Only one upgrade runs at a time.
              Tap to start without paying up front. The bar draws bits from the Data Stream Buffer
              over time, ahead of everything else, and the upgrade applies when the bar fills. Base Bitrate is (Bitrate level in Bytes)
              <sup>exponent</sup> per second and can never exceed Capacity<sup>exponent</sup>, so raise
              Capacity to unlock more Bitrate. The exponent starts at {DATA_STREAM_SPEED_EXPONENT_BASE} (a
              square root); pool Bandwidth is capped by the same exponent.
            </li>
            <li>
              <strong>Reformat</strong> — when every unlocked disk size is complete, this button
              replaces Provision Disk. It unlocks the next disk size. Each new pool closes{' '}
              {Math.round((1 - DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED) * 100)}% of the exponent’s remaining gap to 1.0; within a pool, new disk sizes initially close 10% of the gap to the next pool’s exponent. Compile, Capacity,
              Bitrate, Disks and Data Lake upgrades rebuild automatically. Power tiers with Auto-charge
              restart their Cell purchases; other tiers keep their units and next Cell price.
            </li>
            <li>
              <strong>Auto-convert</strong> turns Data Stream bits into free {firstTierName} at their
              current per-unit cost, automatically, once Factory is unlocked. Complete your first disk in a Storage Pool to unlock Factory permanently.
            </li>
          </ul>

          </ManualSub>

          {getFoundrySpeedMaximum(state?.intro) >= 2 && (
            <ManualSub onOpen={recordTitleDescriptionOpened} title="Foundry speed">
              <p>Higher settings deliver data faster at the start and slow it sharply near full.
                At 2× / 0.5×, the buffer fills twice as fast when empty, at 1× when half full,
                and at half speed near full. Go higher when you need a partial fill quickly.
                Go lower when you want to fill up sooner.</p>
              <p>Tap the Data Stream title to open the slider. Choose a whole-number speed from 1×
                up to the number of unlocked pools. Choose Apply to confirm. If you apply the maximum, the Data Stream follows it as it rises.
                Open a pool to set its own speed or return it to the Data Stream setting.
                Pool overrides keep their chosen speed as new pools unlock.
                Applying a Data Stream or pool speed starts the same cooldown, initially 10 hours. Foundry speed achievements shorten it to
                1 hour, 10 minutes, then 1 minute.</p>
              <p>Try 1× and let a pool fill, then try a faster setting and watch Staging reach a quarter.
                Later, set a TB or larger pool to a different speed from the Data Stream and let it
                reach the mark for that speed. No stopwatch or separate run is needed.</p>
            </ManualSub>
          )}

          <ManualSub onOpen={recordTitleDescriptionOpened} title="What resets vs. what stays">
          <ul>
            <li>
              <strong>Resets each Purge:</strong> any partly bought{' '}
              {firstTierName} level.
            </li>
            <li>
              <strong>Kept through Purge:</strong> the Byte generator, Capacity/Bitrate upgrades,
              Disks, Data Lakes, {seePower ? 'every Compute entity, ' : ''}and the main-game unlock.{seeReboot ? ' Reboot resets most of this (see Reboot).' : ''}
            </li>
            <li>Later cycles are a quick pit stop, not a full replay.</li>
          </ul>

          </ManualSub>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Forced priority">
          <p>When more than one of these is available, only the highest-ranked one can be used:</p>
          <ul>
            <li>Disk Fill → Provision Disk{seePower ? ' → Compute Boost' : ''}</li>
            <li>
              Upgrade Capacity / Upgrade Bitrate, Data Lake Cell purchases and Data Lake capacity
              upgrades are outside this order — they are never blocked by it.
            </li>
          </ul>

          </ManualSub>
        </ManualSection>
          <ManualSection {...section('storage section', 'Storage', '💾', 'pool data lake disks')}>
          <p>
            Appears on the Foundry screen once the Data Stream’s Capacity reaches{' '}
            {formatBitsInNearestUnit(INTRO_DISK_UNLOCK_CAPACITY)}. There are ten pools (KB … QB), all fed
            by the shared Data Stream — earlier pools take their share of its bitrate first. Pool N
            appears once Capacity reaches 1024<sup>N</sup> Bytes (1 KiB, 1 MiB, …), whatever disks you
            have built.
          </p>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Provisioning Disks">
          <ul>
            <li>
              Click Provision Disk once to start a build; it draws its cost from the pool’s Staging at
              the pool’s base Bandwidth and pauses (losing nothing) whenever the Staging is empty. The Nth
              disk of an array costs N× the disk’s size.
            </li>
            <li>
              Up to {DISK_ARRAY_LADDER_CAP} disks can be built at each size before the next size opens,
              stepping through every power of ten (1 KB → 10 KB → 100 KB → 1 MB …). Each pool holds
              three sizes; to build in a pool, every array in the earlier pools must be complete. Sizes
              beyond those already unlocked need a Reformat.
            </li>
          </ul>

          </ManualSub>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Cache and automatic pulling">
          <FactoryFundingFlow />
          <ul>
            <li>
              Each pool’s smallest array keeps a read Cache of {DISK_CACHE_BLOCK_COUNT} blocks that
              together hold one disk’s worth of bits (e.g. a 1 MB array → 8 × 1 Mb). Whenever the
              Cache has room, it fills from the pool’s Staging at {CACHE_FILL_FROM_MEMORY_BANDWIDTH_MULTIPLIER}× the
              pool’s Bandwidth.
            </li>
            <li>
              That array’s empty disks fill from its read Cache, taking as long as one cache block
              would at {DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER}× your Foundry production rate. Every
              larger size fills through its own write Cache straight from Staging (after the smaller
              sizes’ caches), then is written at {DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER}×. Click an
              empty disk to fill it sooner: it takes Staging ahead of the other larger disks, pulls in
              every full smaller disk it needs from the same pool at once (each at{' '}
              {CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER}× your rate) while Staging keeps filling it,
              and is written at {CACHE_FILL_FROM_DISK_BANDWIDTH_MULTIPLIER}× instead of{' '}
              {DISK_FILL_FROM_CACHE_BANDWIDTH_MULTIPLIER}×.
              Nothing ever crosses from one pool into another.
            </li>
            <li>
              Every disk size matches one tier and level (KB sizes → Kilobytes, MB sizes → Megabytes, …;
              the 1st/2nd/3rd size in a pool → that tier’s level 1/2/3). A full, clean-slate disk is{' '}
              <strong>pulled</strong> automatically — no click or autobuyer needed — the moment its tier
              is at exactly that level with no purchases toward it yet, completing the whole level at
              once. Only the data is spent: the disk empties and can refill. A disk never tops off a
              level with progress; it waits until its exact matching level is untouched, such as after a reset.
            </li>
            <li>
              A tier still on its level 1 with no disk to pull draws from its pool’s Cache directly
              instead. Later levels only ever come from whole disks.
            </li>
            <li>Disks are permanent across Purges; a full disk stays full.</li>
          </ul>

          </ManualSub>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Data Lakes">
          <ul>
            <li>
              Each pool has its own Data Lake (KB … QB), shown in its pool card. A lake unlocks once its
              pool has built at least one disk, and turns stored data into Cells.
            </li>
            <li>
              A lake fills from its own pool’s Staging into a permanent 1-unit buffer, which moves into
              lake disks and consolidates into bigger ones. Filling toward a Cell only waits for Staging to be
              full to <em>start</em>; after that it no longer waits for Staging to refill — it only needs every built
              disk in that pool full, nothing being provisioned there, and Staging holding more than the read
              cache’s share — until the Cell is bought. Before Tape Drives unlock, whole disks and a full buffer
              must add up to the exact price. Tap the 🏷️ cost control to buy one immediately
              if the lake already has exact change. Otherwise it fills until it can pay, buys one, then stops.
              Once all of the pool’s disks are built, its overflow also pours into the lake.
            </li>
            <li>
              A lake shows its contents as disk squares, filled smallest first: up to{' '}
              {DATA_LAKE_SUB_SIZE_DISK_CAPS.join('/')} disks of ×1/×10/×100 its unit. The last unit of
              each capacity level sits in the lake’s own buffer instead of a square, just as a Storage
              array’s Cache stands in for a 10th disk.
            </li>
            <li>
              Tape Drives unlock at 1, 10 and 100 Flushes of the same pool, in sizes ×1,000, ×10,000 and
              ×100,000. At the first unlock, the smaller disks and buffer share a 1,000-unit staging bar.
              Cells can spend the exact cost from this bar without waiting for it to fill: 350 pays 345
              and leaves 5. Tape Drives consolidate automatically and can only be spent whole. Data in
              transit cannot pay for a Cell.
            </li>
            <li>
              Lake capacity starts at 1 unit and can be raised ×10 per level (
              {DATA_LAKE_CAPACITY_BY_LEVEL.map(units => units.toLocaleString()).join(', ')}). Each level
              unlocks once the matching Storage array is fully built. Scale Out empties the lake immediately.
            </li>
            <li>
              The nth Cell bought from a lake costs n units and instantly grants 1 compute entity of
              that lake’s tier (KB → Cell, MB → Battery, …). Once a pool has all of its disks built, its
              lake buys every affordable Cell automatically for the rest of the {seeReboot ? 'Reboot cycle' : 'game'} — through pool
              flushes, Reformats and Purges.
            </li>
          </ul>

          </ManualSub>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Flushing">
          <ul>
            <li>
              When a pool has every disk built, its lake is completely full, and the next Cell costs
              more than the lake can hold, a <strong>🗜 Flush Pool</strong> button appears. It never
              fires on its own.
            </li>
            <li>
              A flush empties that pool’s disks, Staging and lake (Cells bought and earlier flush
              rewards stay) and permanently adds 1,000 units of lake capacity. A pool’s first two
              flushes also each upgrade one of its two disk-size exponent steps to close 10% of the
              gap to 1.0. These upgrades survive
              Reformat, Purge{seeReboot ? ', and Reboot' : ''}. Lakes fill at 10% of their pool’s Bandwidth, plus 10%
              (additive) per flush.
            </li>
            <li>
              Afterwards the pool rebuilds its disks for free, one at a time, smallest first. Until it
              is complete again, later pools can’t start new disk builds.
            </li>
          </ul>

          </ManualSub>
        </ManualSection>
        </ManualGroup>

        <ManualGroup title="Factory & automation">
          <ManualSection {...section('power section', 'Power', '⚡', 'boost cells')}>
          <p>
            Unlocks once the Data Stream’s Capacity reaches{' '}
            {formatBitsInNearestUnit(INTRO_COMPUTE_CORE_UNLOCK_CAPACITY)}. Open it from the bottom
            nav’s Power item. Cells come from the Data Lakes described under Storage.
          </p>
          <p>
            Reformat keeps your Chargers and running Boosts. Power tiers without Auto-charge keep
            their units and next Cell prices, even if the lake buys Cells automatically. Tiers with
            Auto-charge reset and rebuild their units.
          </p>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Cells and the charge chain">
          <ul>
            <li>
              Chain: Cell → Battery → Pack → Bank → Generator → Turbine → Plant → Grid →
              Reactor → Fusion. Cells only come from KB Data Lake purchases.
            </li>
            <li>
              Each entity caps at {COMPUTE_ENTITY_CAP} held; Cell purchases pause at the cap until
              you spend some (a charge-up or a Boost).
            </li>
            <li>
              Charge up: turn {COMPUTE_MERGE_RATIO} of one entity into 1 of the next (needs{' '}
              {COMPUTE_MERGE_RATIO} held). It is instant.
            </li>
            <li>
              A step's first {COMPUTE_ENTITY_CAP} charges go into its Charger instead of the next entity (🔓 n/{COMPUTE_ENTITY_CAP});
              the {COMPUTE_ENTITY_CAP}th unlocks it, with nothing sacrificed. The Charger holds {COMPUTE_MERGE_RESERVE_CAP} more ({COMPUTE_ENTITY_AUTO_MERGE_CAP} held in
              total) that fills as the entity keeps growing past {COMPUTE_ENTITY_CAP}. Press ⚡ Charge
              to move units from the top row into the Charger one per second, then {COMPUTE_MERGE_RATIO} → 1 merges
              instantly.
            </li>
            <li>
              An automatic charge starts only when all {COMPUTE_ENTITY_AUTO_MERGE_CAP} slots are full and
              runs on a timer: the time {COMPUTE_MERGE_RATIO} of the smallest disks in that entity’s own
              pool take to fill from its read Cache (Cells use the KB pool, Batteries the MB pool, …). It
              waits until that pool is visible and speeds up as the pool gets faster.
            </li>
          </ul>

          </ManualSub>

          <ManualSub onOpen={recordTitleDescriptionOpened} title="Compute Boost">
          <ul>
            <li>
              Select a tier on Power to show its Turbo / Balanced / Eco presets; activating one
              spends 1 of that entity. Every tier gives the same multiplier and duration — higher tiers
              boost more Factory tiers (Cell: Kilobytes only, Battery: Kilobytes and Megabytes, Pack:
              the first three, …).
            </li>
            <li>
              Turbo ×{COMPUTE_BOOST_PRESETS.burst.multiplier} for{' '}
              {formatOfflineDuration(COMPUTE_BOOST_PRESETS.burst.durationSeconds)}; Balanced ×
              {COMPUTE_BOOST_PRESETS.standard.multiplier} for{' '}
              {formatOfflineDuration(COMPUTE_BOOST_PRESETS.standard.durationSeconds)}; Eco ×
              {COMPUTE_BOOST_PRESETS.sustain.multiplier} for{' '}
              {formatOfflineDuration(COMPUTE_BOOST_PRESETS.sustain.durationSeconds)}.
            </li>
            <li>
              A boost also multiplies the Byte generator’s production and speeds up the matching
              Storage pools’ Staging (pool N for Factory tier N) by +
              {COMPUTE_BOOST_PRESETS.burst.poolBonusPercent}% / +
              {COMPUTE_BOOST_PRESETS.standard.poolBonusPercent}% / +
              {COMPUTE_BOOST_PRESETS.sustain.poolBonusPercent}% for Turbo / Balanced / Eco.
            </li>
            <li>
              Boosts of different multipliers (Turbo, Balanced, Eco) run <strong>in parallel</strong> and
              their multipliers add up. Boosts of the same multiplier <strong>queue</strong> (up to{' '}
              {COMPUTE_BOOST_MAX_STACKS}): the running one is never interrupted, and the waiting ones
              run afterwards, strongest (broadest tier) first.
            </li>
            <li>
              Each running multiplier has its own timer bar showing the time left. <strong>+</strong> on its right
              queues another. <strong>Pop</strong> (↩) on its left refunds the last queued boost; once
              none are queued it becomes <strong>Forfeit</strong> (✕), which ends that boost with no refund
              after a confirmation.
            </li>
            <li>
              <strong>Auto Boost</strong> runs each time you log in, once any tier's charge is automated:
              if no Boost is running, it spends one token of your highest automated tier using your Default Boost.
              Choose the default on Firmware → Automation. It starts on Eco, and manual Boosts still use the preset you tap.
            </li>
            <li>Fusions are used only to fund Boosts.</li>
          </ul>

          </ManualSub>
        </ManualSection>
          <ManualSection {...section('compute flops section', 'Compute', '🖥️', 'flops')}>
          <p>
            A separate screen (nav <strong>Compute</strong>) with ten tiers,{' '}
            <strong>Cores → Superclouds</strong> (outputting KFlops → QFlops), bought with Purge Points;
            each boosts the matching Factory tier. It appears once you hold {COMPUTE_FLOPS_REVEAL_PP} PP; the first tier costs{' '}
            {COMPUTE_FLOPS_FIRST_TIER_COST_PP.toLocaleString()} PP.
          </p>
          <ul>
            <li>
              Base costs climb ×1,000 per tier like Factory tiers (
              {COMPUTE_FLOPS_FIRST_TIER_COST_PP.toLocaleString()} –{' '}
              {COMPUTE_FLOPS_LAST_TIER_COST_PP.toExponential(0).replace('+', '')} PP), and the price
              rises with <strong>every</strong> purchase rather than every 8.
            </li>
            <li>
              Each owned unit adds {(COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC * 100).toFixed(2)}% per
              second to its Factory tier’s boost, which multiplies production by{' '}
              <strong>(1 + boost)</strong>.
            </li>
            <li>
              The header’s <strong>Flops</strong> total weights each tier’s boost by 10<sup>n</sup>{' '}
              (<strong>K + 10·M + 100·G + … + 10⁹·Q</strong>); production uses each tier’s own boost.
              Boosts reset each Purge; owned units are kept.
            </li>
          </ul>
        </ManualSection>
          <ManualSection {...section('accelerate section', 'Accelerate', '⏱️', 'speed latency')}>
          <ul>
            <li>
              Spend Bytes to make every tier’s production ticks 1% faster per level, compounding — more
              frequent deliveries, not bigger ones.
            </li>
            <li>The Factory reveals Accelerate at 1,000 B. It starts at 1,000 B, then costs 10× more per level.</li>
            <li>Megahertz myth (Accelerate level 10) permanently lowers the starting price to 10 B.</li>
            <li>
              Each tier row also has its own tickspeed upgrade, paid for with units of that tier
              itself — buying one lowers that tier’s owned count.
            </li>
            <li>
              {lastTierName}’ tickspeed upgrade may spend your last unit (other tiers always keep one).
              Buy {lastTierName}, spend them down to 0, then Restage to earn Quetta broke. After that, 1 is
              credited regardless of balance, more often with more completed levels.
            </li>
            <li>
              After {TIER_DEFINITIONS.length} Scale Ups in a run (the first onto {lastTierName}), the
              Restage upgrade appears beside Accelerate (above the tier list): spend XP for +1% faster {lastTierName} ticks per XP
              (compounding). Each Restage must add at least 10% to the XP already restaged (minimum 1).
              It resets every other tier’s owned quantity and your Bits. Auto Restage
              (Firmware → Automation, unlocked at Purge {GLOBAL_AUTOMATION_UNLOCK_PURGES.restage}) spends it for you, every {AUTOMATION_INTERVAL_CONFIG.restage.baseSeconds} s at first —
              faster with its speed upgrades.
            </li>
          </ul>
        </ManualSection>
          <ManualSection {...section('tier autobuyers section', 'Tier Autobuyers', '🤖', 'autobuyers firmware')}>
          <ul>
            <li>
              Each tier’s autobuyer and its tickspeed autobuyer unlock automatically as your Purge
              count grows — see Firmware → Upgrades for the exact thresholds.
            </li>
            <li>
              Once unlocked, pause or resume it in Firmware → Automation without losing it.
            </li>
            <li>
              An autobuyer buys <strong>one full level per attempt</strong>, only when that whole level
              (or the rest of a partly bought one) is affordable; Buy max never applies to it. Speed
              upgrades in Firmware → Upgrades show its current speed and shorten its interval down to 10 ms; each level after that
              doubles how many levels one attempt can buy, up to 1024. In Buy mode <strong>Bits</strong>{' '}
              (Firmware → Prestige) an attempt buys one unit instead, at the same interval, and those extra levels pause. A tier autobuyer’s speed
              upgrades start at {AUTOBUYER_INTERVAL_UPGRADE_BASE_COST} PP × the tier’s number (10, 20, 30 …); its tickspeed autobuyer’s at {TIER_TICKSPEED_INTERVAL_CONFIG.baseCost} PP × the same.
            </li>
            <li>
              Tier autobuyers spend Bits in KB → QB order. <strong>Jump the Queue</strong> moves tiers
              with zero owned units to the front, keeping KB → QB order within each group.
            </li>
          </ul>
        </ManualSection>
          <ManualSection {...section('factory challenges section', 'Factory Challenges', '🎯', 'challenge')}>
          <p>Start a Factory challenge from Challenges. Your current Purge pauses while you play a separate run under
            a special rule. Your Purge resumes when you finish or exit. The first win unlocks speed upgrades for the related automation.</p>
        </ManualSection>
        </ManualGroup>

        <ManualGroup title="Progress & resets">
          <ManualSection {...section('achievements section', 'Achievements', '🏆', 'stars rewards')}>
          <ul>
            <li>Progress → Achievements lists goals grouped by theme; each one shows its requirement, and a progress count when the goal builds up over time.</li>
            <li>
              Achievements that count toward your score earn stars. Each star adds{' '}
              {Math.round(ACHIEVEMENT_STAR_PRODUCTION_BONUS * 1000) / 10}% production, and finishing a whole group earns bonus stars.
            </li>
            <li>Some achievements and completed groups give bonuses.</li>
            <li>Secret achievements show as ??? until you earn them.</li>
            <li>Achievements survive every reset except a full Reset.</li>
            <li>The Achievements screen (Progress → Achievements) keeps requirements short. Fine print for the ones that have some is listed here, once you can see the achievement.</li>
            {ACHIEVEMENT_DEFINITIONS.filter(def => def.details && !def.secret && isAchievementRevealed(state, def)).map(def => (
              <li id={`manual-${def.id}`} key={def.id} tabIndex={-1}>
                <strong>{def.name}:</strong> {def.trigger ?? def.short}. {def.details}
              </li>
            ))}
          </ul>
        </ManualSection>
          <ManualSection {...section('milestones section', 'Milestones', '🚩', 'milestone sprint streak')}>
          <ul>
            <li>
              <strong>Tier autobuyers:</strong> one tier every{' '}
              {AUTOBUYER_UNLOCK_MILESTONE_STEP === 1 ? 'Purge' : `${AUTOBUYER_UNLOCK_MILESTONE_STEP} Purges`}, from Purge{' '}
              {firstTierAutobuyerMilestone} ({firstTierName}) through Purge{' '}
              {lastTierAutobuyerMilestone} ({lastTierName}).
            </li>
            <li>
              <strong>Tier tickspeed autobuyers:</strong> start at Purge{' '}
              {firstTierTickspeedAutobuyerMilestone}, then every{' '}
              {TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP === 1 ? 'Purge' : `${TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP} Purges`} after that.
            </li>
            <li>Progress → Milestones tracks your story milestones{seeReboot ? ' and Reboot progress' : ''}.</li>
            {seeSprints && (
              <li><strong>Sprints:</strong> Daily, Weekly, and Monthly Sprints live in Arena and run alongside your main game. Win them for rewards. Booster rewards go into Power storage first. If their tier is full, they use your Default Boost; if that queue is full too, the reward waits. Keep a Daily streak for a speed bonus.</li>
            )}
          </ul>
        </ManualSection>
          <ManualSection {...section('prestige ladder section', 'Prestige ladder', '🪜', 'resets')}>
          <p>
            Each layer resets everything the layer below it resets, plus more — so a higher layer keeps
            less, but awards a longer-lasting currency.
          </p>
          <ul>
            <li>
              <strong>Purge</strong> — at 1 Googol Bytes. <em>Resets:</em> Bits and resources, owned
              Factory tiers, Scale Ups, Overclocks, Accelerate, Restage XP{seeFlops ? ', the per-cycle Compute (Flops) boost' : ''}.{' '}
              <em>Keeps:</em> the Data Stream balance, Purge Points, Compression levels, automation unlocks, {seeLatePurge ? 'Overflow mode, ' : ''}the
              Byte generator, Capacity, Disks, Data Lakes{seePower ? ', Compute entities' : ''}{seeFlops ? ', owned Compute (Flops) units' : ''}
              {' '}and the System log.
            </li>
            {seeReboot && (
              <li>
                <strong>Reboot</strong> — at 1 Googol unspent PP. <em>Resets:</em> everything Purge
                resets, plus unspent PP, the Purge count, Compression levels, owned Compute (Flops) units,
                and the whole Foundry (Capacity, Disks, Data Lakes, Compute entities).{' '}
                <em>Keeps:</em> automation unlocks, Overflow mode, the main-game unlock, the System log,
                Flops autobuyer unlocks, Kernels and hyperscalers. Awards Kernels.
              </li>
            )}
          </ul>
        </ManualSection>
          <ManualSection {...section('scale up section', 'Scale Up', '📈', 'tier')}>
          <ul>
            <li>
              Reach 3 completed levels on the tier Scale Up is currently working through — starting
              with {firstTierName} — to claim a Scale Up.
            </li>
            <li>
              Resets tiers and resources and unlocks the next tier. After a later reset, an
              already-unlocked tier reappears once the tier before it reaches{' '}
              {scaleUpReRevealCompletedLevels} completed levels.
            </li>
            <li>
              Doubles production for every tier unlocked so far; the bonuses stack (×2, ×4, ×8, …) and
              a newly unlocked tier starts at ×1. They last until the next Overclock or Purge.
            </li>
            <li>
              Each of the first ten claims needs 3 completed levels on the last unlocked tier. After
              that, repeated claims on the final tier need 6, 9, 12, and so on.
            </li>
            <li>Byte Foundry progress is untouched.</li>
            <li>
              Stats → Reset trends times your resets and compares each group with the one before it. Improvement is the
              earlier time divided by the later one for the same run numbers, so ×2 means twice as fast.
            </li>
          </ul>
        </ManualSection>
          <ManualSection {...section('overclock section', 'Overclock', '⏩', 'clock')}>
          <ul>
            <li>
              Reach the required number of completed {lastTierName} levels to claim an Overclock.
            </li>
            <li>
              Resets tiers and resources like Scale Up and also clears Scale Up’s bonuses. Autobuyers
              and Purge Points are kept.
            </li>
            <li>
              In exchange, multiplies the per-level speed bonus by ×1.1 for each completed level you
              had when you claimed (1% → 1.1% → 1.21% → …).
            </li>
            <li>
              The first claim needs {overclockFirstRequirement} completed levels — a minimum; you can
              keep climbing first. Each later claim needs {OVERCLOCK_REQUIREMENT_STEP} more completed levels
              than the previous claim was taken at (fewer with <strong>Patient Overclock</strong>, <strong>Overclock fast</strong> and <strong>Beyond Googol</strong>).
            </li>
            <li>
              Nothing is banked — each claim replaces the previous one, so only the completed level
              reached at your latest claim sets the boost. Waiting to claim at a higher level gives a
              bigger boost.
            </li>
          </ul>
        </ManualSection>
          <ManualSection {...section('prestige section', 'Purge', '⟳', ['purge reset points', seePurgeDividend ? 'dividend' : '', seeLatePurge ? 'autobuyer jump start' : ''].join(' '))}>
          <ul>
            <li>
              <strong>Prestige</strong> is the umbrella term for every reset-for-rewards: Purge,{seeReboot ? ' Reboot,' : ''}
              Reformat Byte Foundry and a pool’s Flush. Purge is the Factory one.
            </li>
            <li>
              Available at 1 Googol Bytes (8×10^100 Bits), where production freezes until you
              Purge.{seeLatePurge && <> Getting Auto Purge’s interval down to {OVERFLOW_MODE_MAX_INTERVAL_SECONDS} s
              or less unlocks <strong>Overflow mode</strong>: production keeps running past 1 Googol Bytes
              and Purge becomes optional.</>}
            </li>
            <li>
              Awards 1 Purge Point (PP) for every {PRESTIGE_POWERS_PER_PP_BASE} powers of ten in your balance:
              100 powers at 1 Googol Bytes is 1 PP. Each Compression upgrade halves the powers needed per PP
              (100 ÷ 32 = 3 PP, then 6, 12, …), and once that reaches 1, doubles the PP per power.
              {seeLatePurge && ' Past 1 Googol Bytes the count only keeps growing in Overflow mode.'}
            </li>
            <li>
              Compression costs {PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE}^(level+1) PP (10, 100, 1,000, …) on Firmware → ✦ Prestige and
              is permanent across Purges.
            </li>
            <li>
              Spend PP on Firmware for automation and upgrades.
            </li>
            {seePurgeDividend && <li>
              <strong>Purge Dividend</strong> (Firmware → Prestige) unlocks at 16 lifetime Purges, starting at 10% for free.
              Each upgrade adds 10 percentage points: level 2 costs 100 PP, level 3 costs 10,000 PP, and level 10 costs 10¹⁸ PP.
              Each payout is your best PP per second × your shortest Purge duration × your Dividend percentage.
              Each payment is rounded down to whole PP; fractions are discarded.
              Normal manual, Auto Purge, and offline-assisted Purges count. Challenges and timed events don’t.
              {seeReboot && ' Reboot keeps unlocked levels but clears both records.'}
            </li>}
            <li>
              Your first Purge Point buys the Purge speed bonus ({PRESTIGE_SPEED_BONUS_UNLOCK_COST} PP on Firmware → Prestige):
              each completed Purge adds 10% of base Factory production: ×1.1 after one Purge, ×2 after ten, and ×11 after 100.
            </li>
            <li>
              <strong>Factory Tuning</strong> (Firmware → Prestige) strengthens Scale Up and Overclock with Purge Points.
              Each of the six Scale Up upgrades adds ×0.5 to the multiplier, up to ×5. Each of the ten Overclock upgrades adds +1% per Overclock level, up to +20%. These upgrades don’t apply in Challenges{SPRINTS_ENABLED ? ' or Sprints' : ''}.
            </li>
            <li>
              <strong>Scale Up Head Start</strong> (Firmware → Prestige) starts the next normal Factory run
              with the first Scale Ups already completed, including their production bonuses. The current
              run is unchanged. Costs 30, 300, 3,000 PP and so on, for up to ten Scale Ups.
              It does not apply in Challenges{SPRINTS_ENABLED ? ' or Sprints' : ''}.
            </li>
            {seeLatePurge && <li>
              <strong>Autobuyer Jump Start</strong> ({AUTOBUYER_JUMP_START_COST} PP on Firmware → Prestige) lets an
              enabled autobuyer buy one generator at its usual price as soon as you can afford it on a tier
              you haven’t bought from yet. Later buys wait the normal interval. Production timing doesn’t change.
              It doesn’t apply in Challenges{SPRINTS_ENABLED ? ' or Sprints' : ''}.
            </li>}
            <li>
              Cache Warm ({CACHE_WARM_UNLOCK_COST} PP on Firmware → Prestige) starts every Purge, Scale Up and Overclock with
              level 1 already complete for the tier of your highest unlocked Storage pool, with or without disks.
            </li>
            <li>
              The one-time Playtime bonus ({PLAYTIME_BONUS_UNLOCK_COST} PP on Firmware → Prestige) adds
              +{PLAYTIME_BONUS_PER_HOUR * 100}% production speed per hour of active play; offline,
              hidden-tab, and background catch-up time doesn't count.
            </li>
            <li>
              Resets resources, owned tiers and this run’s progress. Unlocked autobuyers stay, and
              Foundry, Storage{seePower ? ' and Power' : ''} progress carries over.
            </li>
            <li>
              Your first Purge uses a full-screen prompt; after that, use the Purge bar at the top
              of the Factory or tap the PP display.
            </li>
          </ul>
        </ManualSection>
          <ManualSection {...section('sleep mode section', 'Sleep mode', '🌙', 'offline sleep')}>
          <ul>
            <li>
              Time away is simulated when you come back, up to{' '}
              {formatOfflineDuration(SLEEP_MODE_BASE_CAP_SECONDS)}{shown({ kind: 'lifetimePurges', min: 1 }) ? (
                <> at first. Each Sleep mode upgrade (Firmware →
                ✦ Prestige; {SLEEP_MODE_CAP_UPGRADE_COSTS.map(cost => formatAmount(cost)).join(' / ')} PP) adds{' '}
                {formatOfflineDuration(SLEEP_MODE_CAP_STEP_SECONDS)}, up to {formatOfflineDuration(MAX_OFFLINE_SECONDS)}</>
              ) : null}. Absences of {formatOfflineDuration(OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS)}{' '}
              or less run at full speed; longer ones run at{' '}
              {OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100}% speed and show a “Resumed from sleep” summary.
            </li>
            {normalSave && adsAvailable && <li>If the summary offers a rewarded video, finishing it gives you full-speed progress for that return. You still get normal progress without it.</li>}
            <li>Nap (4 h), Siesta (8 h), Sweet Dreams (16 h), and Hibernate (24 h) count one real absence, regardless of your Sleep mode cap.</li>
          </ul>
        </ManualSection>
          <ManualSection {...section('reboot section', 'Reboot', '⏻', 'reboot reset kernels')}>
          <ul>
            <li>
              An optional deeper reset once you hold{' '}
              {ERA_ELIGIBILITY_PP.toExponential(0).replace('+', '')} (1 Googol) unspent PP. Nothing
              freezes at that point.
            </li>
            <li>
              Each Reboot awards 1 Kernel, ×{EON_AMPLIFIER_AWARD_BASE} per Kernel Amplifier level.
              Spend Kernels in Hyperscale: hyperscalers (a Flops boost that builds up every
              second on every tier, until the next Purge, Scale Up or Overclock), Hyperscaler efficiency, Kernel amplifier and Auto
              Hyperscaler.
            </li>
            <li>
              Reboot from Systems → Hyperscale (asks for confirmation). Progress → Milestones
              shows your Reboots, Kernels and eligibility.
            </li>
            <li>
              <strong>Resets:</strong> Foundry upgrades and Capacity, Disks, Data Lakes, Compute
              entities, the Factory (resources, owned tiers, Compression level), unspent PP, Purge
              count, and owned Compute (Flops) units.
            </li>
            <li>
              <strong>Keeps:</strong> automation unlocks and pause settings, Overflow mode, the main-game
              unlock, the System log, the Compute screen, Flops autobuyer unlocks, Kernels and
              hyperscalers. The Foundry remembers unlocked disk sizes and automatically rebuilds to its earlier upgrades, as after Reformat. Reboot <em>N</em> also unlocks the <em>N</em>th Compute tier’s autobuyer for
              free.
            </li>
          </ul>
        </ManualSection>
        </ManualGroup>
        <ManualSearchStatus role="status" $hasResults={listedTopics.size > 0}>
          {query.trim() ? (listedTopics.size === 0
            ? 'No unlocked topics match that search.'
            : `${listedTopics.size} unlocked ${listedTopics.size === 1 ? 'topic' : 'topics'} found.`) : ''}
        </ManualSearchStatus>
      </>}
    </RootDiv>
    </SidePanelLayout>
  )
}

export default InfoPage
