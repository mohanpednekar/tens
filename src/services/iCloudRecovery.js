const HOUR = 3_600_000
const recoveryAges = [
  [1, 1, '1 hour'], [4, 2, '4 hours'], [12, 6, '12 hours'],
  [24, 12, '1 day'], [168, 24, '1 week'],
]

const number = value => Number.isFinite(value) ? Math.max(0, value) : 0
const count = value => typeof value === 'boolean' ? Number(value) : number(value)
const resetCount = save => Math.max(number(save.purge?.count), number(save.achievements?.counters?.purges))
const capacityReached = save => Math.max(number(save.intro?.capacity), number(save.intro?.foundryResetCaps?.capacity))
const highestUnlockedTier = save => Object.entries(save.everUnlockedTierIds ?? {}).reduce((highest, [key, unlocked]) =>
  unlocked && /^tier(0[1-9]|10)$/.test(key) ? Math.max(highest, Number(key.slice(4))) : highest, 0)
const hasFlag = value => value === true || number(value) > 0
const union = (a, b) => [...new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])]
const upgrades = [
  'scaleUpHeadStartLevel', 'sleepModeCapLevel', 'prestigeDoublePpLevel',
  'playtimeBonusUnlocked', 'cacheWarmUnlocked', 'autobuyerJumpStartUnlocked', 'prestigeSpeedBonusUnlocked',
  'autoPurge', 'autoScaleUp', 'autoXpTickspeed', 'autoGlobalTickspeed',
]
const earnedSigns = (a, b) => union(a, b).map(key => Number(hasFlag(a?.[key])) - Number(hasFlag(b?.[key])))
const sprintWins = save => Object.fromEntries(Object.entries(save.daily?.results ?? {}).flatMap(([period, entries]) =>
  Object.entries(entries ?? {}).filter(([, result]) => result?.won === true).map(([format]) => [period + '/' + format, true])))
const problemScores = save => Object.fromEntries(Object.entries(save.hackathon?.problems ?? {})
  .filter(([, problem]) => number(problem?.bestPoints) > 0).map(([id, problem]) => [id, problem.bestPoints]))
const hackathonResults = save => Object.fromEntries(Object.entries(save.hackathon?.results ?? {})
  .filter(([, result]) => number(result?.points) > 0).map(([id, result]) => [id, result.points]))
const levelsSigns = (a, b) => union(a, b).map(key => count(a?.[key]) - count(b?.[key]))
const dominance = deltas => {
  const left = deltas.some(n => n > 0)
  const right = deltas.some(n => n < 0)
  return left === right ? 0 : left ? 1 : -1
}

export const chooseICloudProgress = (local, cloud) => {
  // Reboot consumes lower-layer progress. A recognized higher prestige is
  // further along even when it has fewer Bytes, PP, or rebuilt disks.
  const era = number(local.era?.count) - number(cloud.era?.count)
  if (era) return era > 0 ? 'local_ahead' : 'cloud_ahead'
  const durable = [
    resetCount(local) - resetCount(cloud),
    count(local.intro?.mainGameUnlocked) - count(cloud.intro?.mainGameUnlocked),
    number(local.intro?.unlockedDiskSteps) - number(cloud.intro?.unlockedDiskSteps),
    capacityReached(local) - capacityReached(cloud),
    number(local.hyperscalerCount) - number(cloud.hyperscalerCount),
    ...earnedSigns(local.achievements?.earned, cloud.achievements?.earned),
    ...earnedSigns(local.challenges?.completed, cloud.challenges?.completed),
    ...earnedSigns(sprintWins(local), sprintWins(cloud)),
    ...earnedSigns(local.daily?.rewarded, cloud.daily?.rewarded),
    ...levelsSigns(problemScores(local), problemScores(cloud)),
    ...levelsSigns(hackathonResults(local), hackathonResults(cloud)),
    ...levelsSigns(local.computeFlops?.owned, cloud.computeFlops?.owned),
    ...levelsSigns(local.factoryTuning, cloud.factoryTuning),
    ...levelsSigns(local.autobuyers, cloud.autobuyers),
    ...['autoHyperscalerUnlocked', 'eonAmplifierLevel', 'hyperscalerEfficiencyLevel'].map(key =>
      count(local.eonsUpgrades?.[key]) - count(cloud.eonsUpgrades?.[key])),
    ...upgrades.map(key => count(local[key]) - count(cloud[key])),
  ]
  const durableWinner = dominance(durable)
  if (durableWinner) return durableWinner > 0 ? 'local_ahead' : 'cloud_ahead'
  if (!durable.some(Boolean)) {
    // Within the same durable progression, favor advancement through the
    // Factory cycle. Don't use current spendable balances or cloud timestamps.
    const run = dominance([
      highestUnlockedTier(local) - highestUnlockedTier(cloud),
      number(local.scaleUpTargetTierIndex) - number(cloud.scaleUpTargetTierIndex),
      number(local.overclockLastClaimCompletedLevels) - number(cloud.overclockLastClaimCompletedLevels),
    ])
    if (run) return run > 0 ? 'local_ahead' : 'cloud_ahead'
  }
  // Divergent accomplishments may both be real. Keep both in Recovery and
  // use foreground play (not offline catch-up), then the common cloud copy
  // for deterministic ties across devices regardless of which starts first.
  return number(local.activePlaySeconds) > number(cloud.activePlaySeconds) ? 'local_ahead' : 'cloud_ahead'
}

// A compact, truthful view of a single save; never infer scores from attempts
// or count the leaderboard for a device-local snapshot.
export const summarizeICloudProgress = save => ({
  factoryUnlocked: Boolean(save?.intro?.mainGameUnlocked),
  streamBits: number(save?.intro?.bits),
  streamCapacity: capacityReached(save ?? {}),
  diskSteps: number(save?.intro?.unlockedDiskSteps),
  factoryBits: number(save?.resources?.base),
  purgePoints: number(save?.purge?.points),
  purges: resetCount(save ?? {}),
  reboots: number(save?.era?.count),
  kernels: number(save?.eons?.balance),
  achievements: Object.values(save?.achievements?.earned ?? {}).filter(hasFlag).length,
  challenges: Object.values(save?.challenges?.completed ?? {}).filter(hasFlag).length,
  sprints: Object.keys(sprintWins(save ?? {})).length,
  problems: Object.keys(problemScores(save ?? {})).length,
})

const SYNC_WEEK = 168 * HOUR

export const iCloudSnapshotAgreement = (roster, sharedVersion, now = Date.now(), sharedSavedAt = null) => {
  if (!Array.isArray(roster) || !sharedVersion) return { activeCount: null, settled: false }
  // An offline device is assumed to agree only for presentation after one
  // week. If it returns with changes, regular conflict handling still applies.
  const active = roster.filter(device => Number.isFinite(device?.lastSeen) && device.lastSeen >= now - SYNC_WEEK)
  const agreesForWeek = device => device.version === sharedVersion &&
    Number.isFinite(device.agreedSince) && device.agreedSince < now - SYNC_WEEK &&
    device.agreedSince <= device.lastSeen && device.lastSeen <= now + HOUR
  return {
    activeCount: active.length,
    settled: active.length
      ? active.every(agreesForWeek)
      : roster.some(device => device && agreesForWeek(device)) && Date.parse(sharedSavedAt) < now - SYNC_WEEK,
  }
}

export const iCloudRecoveryOptions = (entries, schema, now = Date.now(), agreement = null) => {
  const valid = (Array.isArray(entries) ? entries : []).filter(entry =>
    entry && typeof entry.key === 'string' && typeof entry.version === 'string' &&
    Number.isInteger(entry.schemaVersion) && entry.schemaVersion > 0 && entry.schemaVersion <= schema &&
    Number.isFinite(Date.parse(entry.savedAt)))
  // Only hide settled week-old history. Keep recent historical snapshots
  // and both protected fork copies even when every active device agrees.
  const ages = agreement?.settled ? recoveryAges.filter(([age]) => age < 168) : recoveryAges
  const history = ages.map(([age, stride, label]) => {
    const cutoff = now - age * HOUR
    const copy = valid.filter(entry => entry.key.startsWith(age + '-') &&
        Date.parse(entry.savedAt) <= cutoff && Date.parse(entry.savedAt) > cutoff - 2 * stride * HOUR)
      .sort((a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt))[0] ?? null
    return { id: age, label, copy }
  })
  for (const [id, label] of [['previous-device', 'Previous device copy'], ['previous-cloud', 'Previous iCloud copy']]) {
    const copy = valid.find(entry => entry.key === id)
    if (copy) history.push({ id, label, copy })
  }
  return history
}

const recoveryKey = 'tens_review_icloud_recovery'
export const openICloudRecoveryAtLaunch = slotId => {
  sessionStorage.setItem(recoveryKey, slotId)
  window.location.reload()
}
export const hasICloudRecoveryRequest = slotId => {
  try { return sessionStorage.getItem(recoveryKey) === slotId } catch { return false }
}
export const clearICloudRecoveryRequest = () => {
  try { sessionStorage.removeItem(recoveryKey) } catch { /* session storage unavailable */ }
}
