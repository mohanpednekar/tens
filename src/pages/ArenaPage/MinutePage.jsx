import PageHeader from 'components/PageHeader'
import { RootDiv } from 'pages/ChallengesPage'
import { DEV_MODE_ENABLED } from 'services/config'
import MinuteTournament from './MinuteTournament'

export default function MinutePage({ game, allowBots, eventHaptics, onRoundChange }) {
  return (
    <RootDiv>
      <PageHeader title="Min It" />
      <MinuteTournament key={`${game.savesMeta?.activeSlotId}:${game.devModeActive}`}
        allowFriends={!game.devModeActive} allowPractice={DEV_MODE_ENABLED}
        allowBots={allowBots} eventHaptics={eventHaptics} onRoundActive={onRoundChange} />
    </RootDiv>
  )
}
