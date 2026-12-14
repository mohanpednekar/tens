import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { getActiveSlotId, parseImportedGame, SAVE_SCHEMA_VERSION } from 'game/storage'
import { loadICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { formatAmount, formatMoneyBalance } from 'game/engine/format'
import { loadICloudBackup } from 'services/iCloudBackup'

const Mirror = styled.main`
  min-height: 100dvh;
  box-sizing: border-box;
  color: #f1f5ff;
  background: #101622;
  display: grid;
  place-content: center;
  text-align: center;
  padding: 1.5rem;
  dl { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem; }
  dd { margin: 0; font-size: 1.25rem; font-variant-numeric: tabular-nums; }
`

export default function ICloudLiveMirror() {
  const [snapshot, setSnapshot] = useState(null)
  const [stale, setStale] = useState(false)
  useEffect(() => {
    const slotId = getActiveSlotId()
    const accountToken = loadICloudSyncCheckpoint(slotId)?.base.accountToken
    let live = true
    let timer
    let version
    const stillCurrent = () => live && slotId === getActiveSlotId() &&
      accountToken === loadICloudSyncCheckpoint(slotId)?.base.accountToken
    const read = async () => {
      try {
        if (!stillCurrent() || !accountToken || document.visibilityState === 'hidden') return
        const backend = await loadICloudBackup()
        if (!backend || !stillCurrent()) return
        const remote = await backend.inspect({ slotId })
        if (!stillCurrent()) return
        if (remote.accountToken !== accountToken || !remote.version || remote.schemaVersion > SAVE_SCHEMA_VERSION) {
          setSnapshot(null)
          setStale(true)
          return
        }
        if (remote.version !== version) {
          const { payload } = await backend.restore({ slotId, accountToken, version: remote.version })
          if (!stillCurrent()) return
          const parsed = parseImportedGame(payload)
          if (!parsed.ok) { setStale(true); return }
          setSnapshot(parsed.state)
          version = remote.version
        }
        setStale(false)
      } catch {
        if (stillCurrent()) setStale(true)
      } finally {
        if (live) timer = window.setTimeout(read, 5000)
      }
    }
    void read()
    return () => { live = false; window.clearTimeout(timer) }
  }, [])

  return <Mirror>
    <h1>Playing on another device</h1>
    <p>This view follows your shared save. Play will continue here automatically when it’s available.</p>
    {snapshot && <dl>
      <div><dt>Bytes</dt><dd>{formatMoneyBalance(snapshot.resources?.base ?? 0)}</dd></div>
      <div><dt>PP</dt><dd>{formatAmount(snapshot.purge?.points ?? 0)}</dd></div>
      {snapshot.era?.count > 0 && <div><dt>Kernels</dt><dd>{formatAmount(snapshot.eons?.balance ?? 0)}</dd></div>}
    </dl>}
    {stale && <p role="status">Waiting for iCloud to update…</p>}
  </Mirror>
}
