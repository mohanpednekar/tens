import {
  addActivePlaySeconds, enterChallenge, exitChallenge, getActiveChallenge, getPurgeGoalBits,
  isChallengeUnlocked, purgeGame, setAutoPurgeEnabled, tickGame,
} from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { isChallengeLive } from 'game/engine/challenges'
import { actPlayer, BUY_QUANTITY } from '../../../.claude/skills/simulate-run-times/bot.mjs'

const GAME_LIMIT_SECONDS = 90 * 86_400
const WALL_LIMIT_MS = 60_000

export const canRunDevChallengeBot = (state, id) =>
  state.intro?.mainGameUnlocked && isChallengeLive(id) && isChallengeUnlocked(state, id)
  && (!getActiveChallenge(state) || getActiveChallenge(state).id === id)

export function createDevChallengeBot(input, id, {
  maxGameSeconds = GAME_LIMIT_SECONDS, wallLimitMs = WALL_LIMIT_MS, now = () => performance.now(),
} = {}) {
  const started = now()
  const valid = canRunDevChallengeBot(input, id)
  // The copy starts from durable progression, not from staged Bits or an attempt's timer.
  // Do not apply bot spending, achievements, or incidental progress to the live save.
  let state = valid ? setAutoPurgeEnabled(false)(enterChallenge(id)(exitChallenge(structuredClone(input)))) : null
  let status = state && getActiveChallenge(state)?.id === id ? 'running' : 'unavailable'
  let seconds = 0
  const tick = tickGame(1, BUY_QUANTITY, { isActivePlay: true, observeFoundryBuffers: true })
  const creditActiveTime = addActivePlaySeconds(1)
  return {
    advance(maxTicks = 256) {
      for (let i = 0; i < maxTicks && status === 'running'; i++) {
        if (seconds >= maxGameSeconds) { status = 'game-limit'; break }
        if (now() - started >= wallLimitMs) { status = 'runtime-limit'; break }
        state = creditActiveTime(tick(actPlayer(state)))
        seconds = state.challenges.activeSeconds
        if (state.resources[MONEY_ID] >= getPurgeGoalBits(state)) status = 'won'
      }
      return { id, status, seconds }
    },
  }
}

export function recordDevBotChallengeWin(state, { id, status, seconds }) {
  if (status !== 'won' || !Number.isSafeInteger(seconds) || seconds < 1 || seconds > GAME_LIMIT_SECONDS
    || !canRunDevChallengeBot(state, id)) return state
  const entered = getActiveChallenge(state) ? state : enterChallenge(id)(state)
  if (getActiveChallenge(entered)?.id !== id) return state
  // Use the normal completion path for measured times, first-win rewards and faster bests.
  return purgeGame({
    ...entered,
    manualPurchaseThisCycle: true,
    resources: { ...entered.resources, [MONEY_ID]: getPurgeGoalBits(entered) },
    challenges: { ...entered.challenges, activeSeconds: seconds },
  })
}
