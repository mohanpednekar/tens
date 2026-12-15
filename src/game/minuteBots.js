import { advanceMinute, getMinuteChoices, MINUTE_LENGTH_MS, playMinute } from './minuteTournament'

const STRATEGIES = [
  { order: ['tier02', 'accelerate', 'tier01', 'tier03'], openMs: 1_250, repeatMs: 4_250, lastMs: 38_000 },
  { order: ['accelerate', 'tier03', 'tier01', 'tier02'], openMs: 1_750, repeatMs: 3_750, lastMs: 34_000 },
  { order: ['tier03', 'tier02', 'tier01', 'accelerate'], openMs: 2_500, repeatMs: 4_500, lastMs: 48_000 },
]

export const makeMinuteBot = (id, seat) => ({
  id, name: `Bot ${seat + 1}`, bot: true, botStyle: seat % STRATEGIES.length,
})

export const startMinuteBot = style => ({ style, nextAt: STRATEGIES[style].openMs })

// The host calls the same manual purchase function as a human. Thinking times
// are deterministic, independent of device frame rate or receipt batching.
export const advanceMinuteBot = (player, now) => {
  let { run, actions, seq, accepted, botState } = player
  const style = STRATEGIES[botState.style]
  let at = botState.nextAt
  const playedUntil = Math.min(now - run.startedAt, MINUTE_LENGTH_MS)
  while (at <= style.lastMs && at <= playedUntil && run.remaining > 0) {
    run = advanceMinute(run, run.startedAt + at)
    const available = getMinuteChoices(run).filter(choice => choice.enabled && choice.affordable)
    const id = (run.problem.objective.kind === 'tier' && available.some(choice => choice.id === run.problem.objective.tierId) ? run.problem.objective.tierId : null)
      ?? style.order.find(candidate => available.some(choice => choice.id === candidate)) ?? available[0]?.id
    if (id) {
      const next = playMinute(run, id, run.startedAt + at)
      if (next.remaining < run.remaining) {
        actions = [...actions, { id, at, seq: ++seq }]
        accepted++
      }
      run = next
    }
    at += style.repeatMs
  }
  return { ...player, run: advanceMinute(run, now), actions, seq, accepted, botState: { ...botState, nextAt: at } }
}
