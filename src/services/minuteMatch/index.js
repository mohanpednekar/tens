import { Capacitor } from '@capacitor/core'
import { loadGameServicesModule } from 'virtual:tens-features'
import { MULTIPLAYER_PLATFORM } from 'services/config'

const queues = {
  duel: import.meta.env.VITE_GAME_CENTER_MINUTE_DUEL_V1_QUEUE,
  group: import.meta.env.VITE_GAME_CENTER_MINUTE_GROUP_V1_QUEUE,
}
export const minuteFriendsAvailable = Boolean(MULTIPLAYER_PLATFORM === 'ios' &&
  queues.duel && queues.group && loadGameServicesModule && Capacitor.isPluginAvailable('TensGameServices'))

// Only the registered GameKit bridge sees platform IDs. Listener teardown is
// local to this match, including when the view unmounts during matchmaking.
let retiring = Promise.resolve()
export const createMinuteTransport = ({canonical = false} = {}) => {
  let adapter = null
  let left = false
  const subscriptions = []
  return {
    connect: async ({ kind, partyCode, onRoster, onPacket, onFailure }) => {
      await retiring
      if (left || !minuteFriendsAvailable || !partyCode || !queues[kind]) throw new Error('Min It is unavailable')
      adapter = await loadGameServicesModule()
      if (left || adapter.platform !== 'ios' || adapter.provider !== 'game-center') throw new Error('Wrong match transport')
      for (const [event, listener] of [['minuteRoster', onRoster], ['minutePacket', onPacket], ['minuteFailure', onFailure]]) {
        const handle = await adapter.minuteMatchListener(event, listener)
        if (left) {
          await handle.remove()
          throw new Error('Match left')
        }
        subscriptions.push(handle)
      }
      const signedIn = await adapter.signIn()
      if (left || !signedIn?.signedIn) throw new Error('Sign in to Game Center first')
      return adapter.minuteFind({ kind, queueName: queues[kind], partyCode: (canonical ? 'ON' : '') + partyCode.replace('-', '') })
    },
    send: payload => adapter?.minuteSend(payload),
    seal: () => adapter?.minuteSeal(),
    leave: () => {
      if (left) return retiring
      left = true
      const handles = subscriptions.splice(0)
      retiring = retiring.catch(() => {}).then(async () => {
        await Promise.allSettled(handles.map(handle => handle.remove()))
        await adapter?.minuteLeave()
      })
      return retiring
    },
  }
}

// A labelled bot match is local. It uses the same referee and attempt bank
// as friends matches without pretending there are Game Center players online.
export const createMinuteBotTransport = () => {
  const local = { localPlayerId: 'bot-match-local', localName: 'You', players: [], expectedPlayerCount: 0 }
  return { connect: async () => local, seal: async () => local, send: async () => {}, leave: async () => {} }
}
