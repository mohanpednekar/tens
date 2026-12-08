import { hasPriorityOverlay, useGuideBlocker } from 'components/GuideSheet/useGuideBlocker'
import { useEffect, useState } from 'react'
import { version as APP_VERSION } from '../../../package.json'
import { isVersionSeen, markVersionSeen, readSeenVersion, summarizeForPopup, unseenEntries } from './seen'
import WhatsNewDialog, { loadChangelog } from './WhatsNewDialog'

// Let the screen settle (offline progress, toasts, guides) before the pop up appears.
const QUIET_WINDOW_MS = 1200

/**
 * Shows What's new once after each update: the player-facing changes since the last version
 * whose pop up they closed, with a button for the full changelog. A brand-new player (no record
 * and no progress) is marked up to date instead. Versions without player-facing notes are marked
 * seen silently. `eligible` holds it back while guides, Sprints and other overlays are up.
 */
const WhatsNew = ({ eligible, hasPlayed, isolated = false, version = APP_VERSION, loader = loadChangelog }) => {
  const [handled, setHandled] = useState(() => isVersionSeen(readSeenVersion(), version))
  const [popup, setPopup] = useState(null)

  // A fresh install has nothing to catch up on, and a first session must not later read as an update.
  useEffect(() => {
    if (!isolated && !hasPlayed && readSeenVersion() == null) {
      markVersionSeen(version)
      setHandled(true)
    }
  }, [isolated, hasPlayed, version])

  const waiting = eligible && !isolated && !handled && !popup
  const blocked = useGuideBlocker(waiting)

  useEffect(() => {
    if (!waiting || blocked) return undefined
    let live = true
    const timeout = window.setTimeout(() => {
      loader().then(changelog => {
        if (!live || hasPriorityOverlay()) return
        const entries = unseenEntries(changelog, { seen: readSeenVersion(), current: version, hasPlayed })
        if (entries.length === 0) {
          markVersionSeen(version)
          setHandled(true)
          return
        }
        setPopup(summarizeForPopup(entries))
      }, () => {
        // Couldn't load the notes (offline after a deploy): try again next launch.
        if (live) setHandled(true)
      })
    }, QUIET_WINDOW_MS)
    return () => {
      live = false
      window.clearTimeout(timeout)
    }
  }, [waiting, blocked, loader, version, hasPlayed])

  if (!popup) return null
  return (
    <WhatsNewDialog
      version={version}
      entries={popup.entries}
      more={popup.more}
      loader={loader}
      onClose={() => {
        markVersionSeen(version)
        setHandled(true)
        setPopup(null)
      }}
    />
  )
}

export default WhatsNew
