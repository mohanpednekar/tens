import { createDevChallengeBot } from './challengeBot'

self.onmessage = ({ data: { state, id } }) => {
  try {
    const model = createDevChallengeBot(state, id)
    let lastUpdate = -Infinity
    const pump = () => {
      try {
        const result = model.advance()
        const now = performance.now()
        if (result.status !== 'running' || now - lastUpdate >= 500) {
          self.postMessage(result)
          lastUpdate = now
        }
        if (result.status === 'running') setTimeout(pump, 0)
      } catch {
        self.postMessage({ id, status: 'error' })
      }
    }
    pump()
  } catch {
    self.postMessage({ id, status: 'error' })
  }
}
