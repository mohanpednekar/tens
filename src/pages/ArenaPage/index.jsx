import PageHeader from 'components/PageHeader'
import { RootDiv } from 'pages/ChallengesPage'
import SprintsTab from './SprintsTab'

// Arena — its own AppNav destination (page id 'arena', shown once Sprints are available): the competitive timed modes.
// Today only 🏆 Sprints (Daily / Weekly / Monthly timed Factory runs); the Hackathon ladder (#1374) joins as a `PageTabs` tab.
const ArenaPage = ({ game }) => (
  <RootDiv>
    <PageHeader title="Arena" />
    <SprintsTab actions={game.actions} state={game.state} />
  </RootDiv>
)

export default ArenaPage
