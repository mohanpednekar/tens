import { applyLoginAutoBoost, applyOfflineProgress, applyOfflineRewardBonus, getMaxOfflineSeconds,
  latchComputeFlopsPageUnlocked } from './engine'
import { autobuyerBatchFor, catchUpTrials } from './gameSession'
import { parseImportedGame, serializeSaveForExport } from './storage'
import { OnlineSaveError } from 'services/onlineSaveProtocol'

// Derive from the exact fetched canonical progress and its captured interval.
// The trusted server observation is supplied by the acquisition receipt, not
// Date.now() or the previous local save timestamp. Keep the existing cap and
// existing 50%/100% simulation semantics (including short gaps at full speed).
export const simulateOnlineOfflineClaim = (payload, { fromMs, toMs, elapsedSeconds, percent, buyUnitMode }) => {
  if (!Number.isSafeInteger(fromMs) || !Number.isSafeInteger(toMs) || toMs < fromMs ||
      elapsedSeconds !== (toMs - fromMs) / 1000 || ![50, 100].includes(percent)) throw new OnlineSaveError('invalid_server_time')
  const loaded = parseImportedGame(payload, { devBuild: false })
  if (!loaded.ok) throw new OnlineSaveError(loaded.reason ?? 'invalid_online_save')
  const before = loaded.state
  const cap = getMaxOfflineSeconds(before)
  const batch = autobuyerBatchFor(buyUnitMode)
  let result = applyOfflineProgress(elapsedSeconds, batch)(catchUpTrials(toMs)(before))
  if (percent === 100) result = applyOfflineRewardBonus(elapsedSeconds, batch, cap)(result)
  result = applyLoginAutoBoost(latchComputeFlopsPageUnlocked(result))
  return serializeSaveForExport(result)
}
