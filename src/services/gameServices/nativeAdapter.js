// The in-app `TensGameServices` Capacitor plugin (Game Center on iOS, Play Games Services v2 on Android), bundled only
// when GAME_SERVICES_ENABLED. Contract (both platforms):
//   signIn() → { signedIn: boolean }
//   submitScore({ leaderboardId, score }) → void   (score: a non-negative integer)
//   showLeaderboard({ leaderboardId }) → void
import { Capacitor, registerPlugin } from '@capacitor/core'

const TensGameServices = registerPlugin('TensGameServices')

export const platform = Capacitor.getPlatform()
export const signIn = () => TensGameServices.signIn()
export const submitScore = (leaderboardId, score) => TensGameServices.submitScore({ leaderboardId, score })
export const showLeaderboard = leaderboardId => TensGameServices.showLeaderboard({ leaderboardId })
