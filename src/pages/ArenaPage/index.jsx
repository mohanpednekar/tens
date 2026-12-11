import PageHeader from 'components/PageHeader'
import { RootDiv } from 'pages/ChallengesPage'
import { CLOUD_SAVE_ENABLED, IS_NATIVE_BUILD, SITE_URL } from 'services/config'
import styled from 'styled-components'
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
    {' '}<a href={`${SITE_URL}beta`} target="_blank" rel="noreferrer">iOS beta</a> (no multiplayer in the current beta) · Android planned.
  </NativeRankingsNote>
)

// Arena — its own AppNav destination (page id 'arena', shown once Sprints are available): the competitive timed modes.
// Today only 🏆 Sprints (Daily / Weekly / Monthly timed Factory runs); the Hackathon ladder (#1374) joins as a `PageTabs` tab.
const ArenaPage = ({ game }) => (
  <RootDiv>
    <PageHeader title="Arena" />
    <SprintsTab actions={game.actions} state={game.state} afterSprints={ranksNote} />
  </RootDiv>
)

export default ArenaPage
