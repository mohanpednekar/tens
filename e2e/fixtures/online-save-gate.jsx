import { createRoot } from 'react-dom/client'
import { useLayoutEffect, useRef, useState } from 'react'
import OnlineSaveGate from '../../src/components/OnlineSaveGate'
import { createInitialGameState } from '../../src/game/engine'
import { serializeSaveForExport } from '../../src/game/storage'

// Simulate native server acknowledgements, not player interactions. The gate
// and native dialog are the real DOM implementation, including showModal().
const progress = serializeSaveForExport(createInitialGameState())
const confirmed = { progress, revision: 2, slotId: '0', buyUnitMode: false }
let view = { status: 'ready', confirmed }
const listeners = new Set()
const publish = status => {
  view = { status, confirmed, ...(status === 'offline_choice'
    ? { offer: { progress, revision: 2, elapsedSeconds: 7200 } } : {}) }
  for (const listener of listeners) listener(view)
}
window.addEventListener('test-server-acknowledged', () => publish('ready'))
const session = {
  view: () => view,
  subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener) },
  scope: () => null,
  open: async () => publish('ready'),
  suspend: () => publish('suspended'),
  chooseOffline: async () => publish('ready'),
}
const connect = async () => ({ session })
function Game() {
  const guide = useRef(null)
  const [actions, setActions] = useState(0)
  useLayoutEffect(() => {
    const dialog = guide.current
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])
  return <main style={{ minHeight: '100dvh' }}>
    <dialog ref={guide} aria-label="Game guide">
      <button onClick={() => { setActions(n => n + 1); publish('settling') }}>Save guide progress</button>
      <button onClick={() => publish('offline_choice')}>Receive offline offer</button>
      <p>Guide actions: {actions}</p>
    </dialog>
  </main>
}
createRoot(document.getElementById('root')).render(
  <OnlineSaveGate namespace="browser-test" connect={connect}
    renderGame={() => <Game />} monetization={{ adsAvailable: false }} />
)
