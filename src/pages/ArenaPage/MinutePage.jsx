import PageHeader from 'components/PageHeader'
import { RootDiv } from 'pages/ChallengesPage'
import { DEV_MODE_ENABLED } from 'services/config'
import MinuteTournament from './MinuteTournament'

export default function MinutePage({ game, allowBots, eventHaptics, onRoundChange, onlineAccount, onlineSession }) {
  return (
    <RootDiv>
      <PageHeader title="Min It" />
      <MinuteTournament key={`${game.savesMeta?.activeSlotId}:${game.devModeActive}`}
        allowFriends={!game.onlineAuthoritative && !game.devModeActive}
        allowPractice={!game.onlineAuthoritative && DEV_MODE_ENABLED}
        onlineAccount={game.onlineAuthoritative ? onlineAccount : null}
        onlineSession={game.onlineAuthoritative ? onlineSession : null}
        allowBots={allowBots} eventHaptics={eventHaptics} onRoundActive={onRoundChange} />
    </RootDiv>
  )
}
