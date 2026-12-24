// Hackathon results on Game Center or Play Games (epic #1374): the boards are where players compare results
// (computer-generated rivals are switched off, HACKATHON_RIVALS). Everything is a no-op (and nothing is bundled) unless
// GAME_SERVICES_ENABLED; failures are swallowed, because the boards are never needed to play.
import { loadGameServicesModule } from 'virtual:tens-features'
import { GAME_SERVICES_LEADERBOARDS, MULTIPLAYER_PLATFORM, MULTIPLAYER_PROVIDERS } from 'services/config'

// Leaderboard scores are integers: Hackathon points with two decimals kept.
export const HACKATHON_SCORE_SCALE = 100
export const toLeaderboardScore = points => (Number.isFinite(points) && points > 0 ? Math.round(points * HACKATHON_SCORE_SCALE) : 0)

// Long enough for a player to finish the platform's sign-in sheet.
export const SIGN_IN_TIMEOUT_MS = 120000

const createGameServices = ({ platform = MULTIPLAYER_PLATFORM, load = loadGameServicesModule, leaderboards = GAME_SERVICES_LEADERBOARDS, signInTimeoutMs = SIGN_IN_TIMEOUT_MS } = {}) => {
  let adapterPromise = null
  let signedIn = null
  const submitted = new Map()

  const getAdapter = () => {
    if (!load || !platform || !Object.hasOwn(MULTIPLAYER_PROVIDERS, platform)) return Promise.resolve(null)
    adapterPromise ??= load().then(
      adapter => adapter?.platform === platform && adapter.provider === MULTIPLAYER_PROVIDERS[platform] ? adapter : null,
      () => null,
    )
    return adapterPromise
  }

  // Signs in once per session (a failed sign-in is retried on the next submission). A sign-in that never settles counts
  // as failed after SIGN_IN_TIMEOUT_MS, so a Hackathon start or report never waits on it forever.
  const ensureSignedIn = async adapter => {
    const attempt = signedIn ?? Promise.race([
      adapter.signIn().then(result => Boolean(result?.signedIn), () => false),
      new Promise(resolve => { setTimeout(() => resolve(false), signInTimeoutMs) }),
    ])
    signedIn = attempt
    const ok = await attempt
    if (!ok && signedIn === attempt) signedIn = null
    return ok
  }

  // 'sent', 'skipped' (no game services, no board id on this platform, or nothing new) or 'failed' (retry later).
  const submit = async (board, key, score) => {
    const adapter = await getAdapter()
    const leaderboardId = adapter && leaderboards[board]?.[adapter.platform]
    if (!leaderboardId || submitted.get(board) === key) return 'skipped'
    if (!(await ensureSignedIn(adapter))) return 'failed'
    try {
      await adapter.submitScore(leaderboardId, score)
      submitted.set(board, key)
      return 'sent'
    } catch {
      return 'failed'
    }
  }

  return {
    // The current ISO week's points (a weekly board; the best submission of a period stands, and a week's total only
    // grows) and the current level (a best-score board, so it shows the peak level reached). Each is sent only when
    // it changed since its last successful submission. Resolves `{ week, level }`, each 'sent' | 'skipped' | 'failed'.
    reportHackathon: async ({ weekId, weekPoints, level }) => {
      const score = toLeaderboardScore(weekPoints)
      const week = score > 0 ? submit('hackathonWeek', `${weekId}:${score}`, score) : Promise.resolve('skipped')
      const levelSent = submit('hackathonLevel', String(level), level)
      return { week: await week, level: await levelSent }
    },
    // Taking part in the Hackathon needs a platform account: resolves true once signed in
    // to Game Center or Play Games as appropriate, false without game services or when sign-in fails (asked again next time).
    ensureArenaAccount: async () => {
      const adapter = await getAdapter()
      return Boolean(adapter) && ensureSignedIn(adapter)
    },
    // Online-save startup must not trust the cached leaderboard session after
    // an Apple identity changed. Native signIn handles the system prompt.
    authenticateOnlinePlayer: async () => {
      const adapter = await getAdapter()
      if (!adapter || adapter.platform !== 'ios') return false
      try { return Boolean((await adapter.signIn())?.signedIn) }
      catch { return false }
    },
    showHackathonLeaderboard: async () => {
      const adapter = await getAdapter()
      const leaderboardId = adapter && leaderboards.hackathonWeek[adapter.platform]
      if (!leaderboardId || !(await ensureSignedIn(adapter))) return false
      try {
        await adapter.showLeaderboard(leaderboardId)
        return true
      } catch {
        return false
      }
    },
  }
}

export { createGameServices }
export const { reportHackathon, ensureArenaAccount, showHackathonLeaderboard, authenticateOnlinePlayer } = createGameServices()
