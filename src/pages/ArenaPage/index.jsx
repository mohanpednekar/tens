import PageHeader from 'components/PageHeader'
import { RootDiv } from 'pages/ChallengesPage'
import { ANDROID_PLATFORM_URL, CLOUD_SAVE_ENABLED, DEV_MODE_ENABLED, IOS_PLATFORM_URL, IS_NATIVE_BUILD, MULTIPLAYER_PLATFORM } from 'services/config'
import styled from 'styled-components'
import { SidePanelLayout } from 'components/SidePanel'
import { DAILY_FORMATS } from 'game/dailyChallenges'
import { useEffect, useState } from 'react'
import SprintsTab from './SprintsTab'
import MinuteTournament from './MinuteTournament'
import { minuteFriendsAvailable } from 'services/minuteMatch'

const NativeRankingsNote = styled.aside`
  margin-top: 0.85rem;
  padding-top: 0.7rem;
  border-top: 1px solid ${props => props.theme.color.border};
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: 1.5;

  & a {
    color: ${props => props.theme.color.text};
    text-underline-offset: 0.15em;
  }
`

const ranksNote = !IS_NATIVE_BUILD && (
  <NativeRankingsNote aria-label="Planned multiplayer">
    Web play is free and single-player. Native multiplayer rankings are planned.
    {' '}{CLOUD_SAVE_ENABLED
      ? 'Your web progress does not transfer automatically.'
      : 'Your web progress stays in this browser and won’t carry over to the app.'}
    {' '}<a href={IOS_PLATFORM_URL} target="_blank" rel="noreferrer">iOS beta</a> (no multiplayer in the current beta) · <a href={ANDROID_PLATFORM_URL} target="_blank" rel="noreferrer">Android planned</a>.
  </NativeRankingsNote>
)

const ArenaViews = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  & button {
    min-height: 44px;
    border: 1px solid ${p => p.theme.color.border};
    border-radius: .6rem;
    padding: .4rem .75rem;
    color: ${p => p.theme.color.text};
    background: transparent;
    font: inherit;
    cursor: pointer;
  }
  & button[aria-pressed="true"] { border-color: ${p => p.theme.color.accent}; font-weight: 700; }
  & button:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: 2px; }
`

// On a single-screen iPad the Sprint list and its details share a panel.
// Minute to Win It uses the whole page and never inherits the Sprint state.
const ArenaPage = ({ game, onMinuteViewChange, onMinuteRoundChange, tabletSinglePage = false }) => {
  const [runView, setRunView] = useState(false)
  const [view, setView] = useState('sprints')
  const [picked, setPicked] = useState(null)
  const defaultId = picked ?? DAILY_FORMATS.find(format => game.state.daily.runs[format.id])?.id ?? null
  const allowBots = (DEV_MODE_ENABLED || MULTIPLAYER_PLATFORM === 'ios') && !game.devModeActive
  const showMinute = (DEV_MODE_ENABLED || minuteFriendsAvailable || allowBots) && !game.sandboxActive
  const inMinute = showMinute && view === 'minute'
  useEffect(() => {
    onMinuteViewChange?.(inMinute)
    return () => onMinuteViewChange?.(false)
  }, [inMinute, onMinuteViewChange])
  return (
    <SidePanelLayout defaultId={defaultId} enabled={tabletSinglePage && !runView && !inMinute} label="Sprint details" placeholder="Pick a Sprint to see its details.">
      <RootDiv>
        <PageHeader title="Arena" />
        {showMinute && !runView && (
          <ArenaViews role="group" aria-label="Arena mode">
            <button type="button" aria-pressed={!inMinute} onClick={() => setView('sprints')}>Sprints</button>
            <button type="button" aria-pressed={inMinute} onClick={() => setView('minute')}>Minute to Win It</button>
          </ArenaViews>
        )}
        {inMinute
          ? <MinuteTournament key={`${game.savesMeta?.activeSlotId}:${game.devModeActive}`} allowFriends={!game.devModeActive}
              allowPractice={DEV_MODE_ENABLED} allowBots={allowBots} onRoundActive={onMinuteRoundChange} />
          : <SprintsTab actions={game.actions} state={game.state} afterSprints={ranksNote} onPick={setPicked} onRunViewChange={setRunView} />}
      </RootDiv>
    </SidePanelLayout>
  )
}

export default ArenaPage
