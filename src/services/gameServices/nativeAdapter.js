// The in-app `TensGameServices` Capacitor plugin (Game Center on iOS/iPadOS, Play Games on Android), bundled only
// when GAME_SERVICES_ENABLED. Contract:
//   signIn() → { signedIn: boolean }
//   submitScore({ leaderboardId, score }) → void   (score: a non-negative integer)
//   showLeaderboard({ leaderboardId }) → void
import { Capacitor, registerPlugin } from '@capacitor/core'
import { MULTIPLAYER_PROVIDERS } from 'services/config'

const TensGameServices = registerPlugin('TensGameServices')

export const platform = Capacitor.getPlatform()
export const provider = MULTIPLAYER_PROVIDERS[platform]
export const signIn = () => TensGameServices.signIn()
export const submitScore = (leaderboardId, score) => TensGameServices.submitScore({ leaderboardId, score })
export const showLeaderboard = leaderboardId => TensGameServices.showLeaderboard({ leaderboardId })

export const minuteFind = options => TensGameServices.minuteFind(options)
export const minuteSend = payload => TensGameServices.minuteSend(payload)
export const minuteSeal = () => TensGameServices.minuteSeal()
export const minuteLeave = () => TensGameServices.minuteLeave()
export const minuteMatchListener = (event, listener) => TensGameServices.addListener(event, listener)
