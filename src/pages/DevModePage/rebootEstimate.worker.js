import { createRebootEstimate } from '../../../.claude/skills/simulate-run-times/reboot-estimator.mjs'

self.onmessage = ({ data }) => {
  try {
    const remaining = data.strategies.map(strategy => ({ ...data, strategy }))
    const pumpNext = () => {
      if (!remaining.length) return self.postMessage({ done: true })
      const model = createRebootEstimate(remaining.shift())
      let lastUpdate = -Infinity
      const pump = () => {
        try {
          const result = model.advance()
          const now = performance.now()
          if (result.status !== 'running' || now - lastUpdate >= 500) {
            self.postMessage({ result })
            lastUpdate = now
          }
          if (result.status === 'running') setTimeout(pump, 0)
          else pumpNext()
        } catch (error) {
          self.postMessage({ error: error.message })
        }
      }
      pump()
    }
    pumpNext()
  } catch (error) {
    self.postMessage({ error: error.message })
  }
}
