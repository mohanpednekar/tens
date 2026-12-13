// Shared by the internal Dev Mode worker and the local CLI. No storage or network I/O.
import {
  addActivePlaySeconds, buyAutomationIntervalUpgrade, buyCacheWarm, buyComputeFlopsTier, buyPlaytimeBonus,
  buyPrestigeDoublePp, createInitialGameState, getActiveChallenge, getAutomationIntervalSeconds,
  getPrestigeDoublePpUpgradeCost, getPrestigePointsAwarded, isEraEligible,
  isOverflowModeUnlocked, isProductionFrozen, purgeGame, setAutoPurgeEnabled, tickGame,
} from '../../../src/game/engine.js'
import {
  COMPUTE_FLOPS_TIER_DEFINITIONS, ERA_ELIGIBILITY_PP, MONEY_ID, PURGE_THRESHOLD,
} from '../../../src/game/layers.js'
import { actPlayer, BUY_QUANTITY } from './bot.mjs'
import { REBOOT_STRATEGIES } from './reboot-estimate-strategies.mjs'
export { REBOOT_STRATEGIES } from './reboot-estimate-strategies.mjs'

const buyPurgeSpeed = buyAutomationIntervalUpgrade('purge')
const flopBuys = COMPUTE_FLOPS_TIER_DEFINITIONS.map(({ id }) => buyComputeFlopsTier(id))
const MAX_COMPRESSION = 97
// A deliberately generous bound: assume each future Purge pays the highest finite award
// the engine can produce before Reboot, no purchases, and no time spent rebuilding.
function getOptimisticPurgeFloor(balance, compression) {
  let level = compression ?? 0
  while (getPrestigeDoublePpUpgradeCost(level) < ERA_ELIGIBILITY_PP) level += 1
  const onePurge = getPrestigePointsAwarded(Number.MAX_VALUE, level, true)
  return onePurge > 0 && Number.isFinite(onePurge)
    ? Math.ceil(Math.max(0, ERA_ELIGIBILITY_PP - balance) / onePurge) : null
}

const compareBudget = 30 // Simulated seconds to observe a plateau in the award; PP grows in discrete steps.

function spend(state, strategy) {
  let s = buyPlaytimeBonus(buyCacheWarm(state))
  // Auto Purge ownership follows engine milestones. The first route buys no interval levels unless
  // Overflow was already unlocked; the rush skips other discretionary buys while saving for it.
  if (strategy === 'overflow' && !isOverflowModeUnlocked(s) && s.autoPurge != null) {
    for (let i = 0; i < 100 && !isOverflowModeUnlocked(s); i += 1) {
      const next = buyPurgeSpeed(s)
      if (next === s) return s
      s = next
    }
  }
  for (let i = 0; i < MAX_COMPRESSION && (s.prestigeDoublePpLevel ?? 0) < MAX_COMPRESSION; i += 1) {
    const next = buyPrestigeDoublePp(s)
    if (next === s) break
    s = next
  }
  // Keep a reserve towards the next Compression purchase, and never spend the Reboot balance.
  for (const buy of flopBuys) {
    const next = buy(s)
    const cost = s.purge.points - next.purge.points
    if (cost <= getPrestigeDoublePpUpgradeCost(s.prestigeDoublePpLevel ?? 0) / 10) s = next
  }
  return s
}

const snapshot = s => ({
  pp: s.purge?.points ?? 0,
  pendingPp: getPrestigePointsAwarded(s.resources?.[MONEY_ID], s.prestigeDoublePpLevel ?? 0, isOverflowModeUnlocked(s)),
  purges: s.purge?.count ?? 0,
  compression: s.prestigeDoublePpLevel ?? 0,
  overflow: isOverflowModeUnlocked(s),
  activePlaySeconds: s.activePlaySeconds ?? 0,
  achievements: Object.values(s.achievements?.earned ?? {}).filter(Boolean).length,
  autoPurgeSeconds: s.autoPurge == null ? null : getAutomationIntervalSeconds(s, 'purge'),
})

export function createRebootEstimate({
  state: original = createInitialGameState(),
  strategy = 'hold',
  maxGameSeconds = 90 * 86_400,
  maxWallSeconds = 30,
  now = () => performance.now(),
} = {}) {
  if (!Object.hasOwn(REBOOT_STRATEGIES, strategy)) throw new Error('Unknown strategy')
  if (!Number.isSafeInteger(maxGameSeconds) || maxGameSeconds < 1 || !Number.isFinite(maxWallSeconds) || maxWallSeconds <= 0) {
    throw new Error('Invalid simulation limit')
  }
  if (getActiveChallenge(original) || original.runLevers) {
    throw new Error('Exit the active challenge or choose a fresh start before estimating Reboot.')
  }
  const started = now()
  let s = setAutoPurgeEnabled(false)(structuredClone(original))
  let elapsed = 0
  let cycleElapsed = s.purge?.cycleSeconds ?? 0
  let reason = isEraEligible(s) ? 'reached' : 'running'
  let overflowAt = isOverflowModeUnlocked(s) ? 0 : null
  let firstPurgeAt = null
  let previousAward = 0
  let plateauStarted = 0
  let lastPurge = null
  let lastSpendBalance = null
  const start = snapshot(s)
  const optimisticMinimumPurges = getOptimisticPurgeFloor(start.pp, start.compression)
  const result = () => ({
    strategy,
    status: reason,
    target: ERA_ELIGIBILITY_PP,
    optimisticMinimumPurges,
    elapsedGameSeconds: elapsed,
    elapsedWallSeconds: Math.max(0, (now() - started) / 1000),
    etaGameSeconds: reason === 'reached' ? elapsed : null,
    overflowAt,
    firstPurgeAt,
    start,
    current: snapshot(s),
    lastPurge,
  })

  return {
    result,
    advance(maxTicks = 256) {
      for (let i = 0; reason === 'running' && i < maxTicks; i += 1) {
        if (elapsed >= maxGameSeconds) { reason = 'game-limit'; break }
        if (now() - started >= maxWallSeconds * 1000) { reason = 'runtime-limit'; break }

        // Only reconsider PP purchases after a balance change, or every simulated minute (space may
        // open up after a reset/achievement even when the balance did not move).
        if (lastSpendBalance !== s.purge.points || elapsed % 60 === 0) {
          s = spend(s, strategy)
          lastSpendBalance = s.purge.points
        }
        s = addActivePlaySeconds(1)(tickGame(1, BUY_QUANTITY, { isActivePlay: true, observeFoundryBuffers: true })(
          setAutoPurgeEnabled(false)(actPlayer(s)),
        ))
        elapsed += 1
        cycleElapsed += 1
        const overflow = isOverflowModeUnlocked(s)
        if (overflow && overflowAt == null) overflowAt = elapsed
        if (isEraEligible(s)) { reason = 'reached'; break }
        const pending = getPrestigePointsAwarded(s.resources?.[MONEY_ID], s.prestigeDoublePpLevel ?? 0, overflow)
        if (pending <= 0) continue
        if (pending > previousAward) plateauStarted = elapsed
        previousAward = pending
        if (strategy === 'quick' || !overflow || isProductionFrozen(s) || pending >= ERA_ELIGIBILITY_PP - s.purge.points
          || elapsed - plateauStarted >= compareBudget) {
          const next = purgeGame(s)
          if ((next.purge?.count ?? 0) > (s.purge?.count ?? 0)) {
            firstPurgeAt ??= elapsed
            lastPurge = { elapsedGameSeconds: elapsed, cycleSeconds: cycleElapsed, awardedPp: next.purge.points - s.purge.points }
            cycleElapsed = 0
            previousAward = 0
          }
          s = next
        }
        if (isEraEligible(s)) reason = 'reached'
      }
      return result()
    },
  }
}
