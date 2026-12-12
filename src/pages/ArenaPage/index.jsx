import PageHeader from 'components/PageHeader'
import { RootDiv } from 'pages/ChallengesPage'
import { ANDROID_PLATFORM_URL, CLOUD_SAVE_ENABLED, IOS_PLATFORM_URL, IS_NATIVE_BUILD } from 'services/config'
import styled from 'styled-components'
import { SidePanelLayout } from 'components/SidePanel'
import { DAILY_FORMATS } from 'game/dailyChallenges'
import { useState } from 'react'
import SprintsTab from './SprintsTab'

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

// Arena — its own AppNav destination (page id 'arena', shown once Sprints are available): the competitive timed modes.
// Today only 🏆 Sprints (Daily / Weekly / Monthly timed Factory runs); the Hackathon ladder (#1374) joins as a `PageTabs` tab.
// On a single-screen iPad the Sprint list sits on the left and the picked Sprint's details on the right
// (while a run plays, the Factory takes the whole screen).
const ArenaPage = ({ game, tabletSinglePage = false }) => {
  const [runView, setRunView] = useState(false)
  // The panel opens on the Sprint the player last picked or played (a portrait sheet, a run they come
  // back from), else on a running Sprint.
  const [picked, setPicked] = useState(null)
  const defaultId = picked ?? DAILY_FORMATS.find(format => game.state.daily.runs[format.id])?.id ?? null
  return (
    <SidePanelLayout defaultId={defaultId} enabled={tabletSinglePage && !runView} label="Sprint details" placeholder="Pick a Sprint to see its details.">
      <RootDiv>
        <PageHeader title="Arena" />
        <SprintsTab actions={game.actions} state={game.state} afterSprints={ranksNote} onPick={setPicked} onRunViewChange={setRunView} />
      </RootDiv>
    </SidePanelLayout>
  )
}

export default ArenaPage
