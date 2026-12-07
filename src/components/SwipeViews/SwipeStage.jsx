import { Activity, useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'
import { DARK_WEB_BACKGROUND } from 'theme/darkWeb'

const Stage = styled.div`
  display: flow-root;
  min-width: 0;
  position: relative;

  &[data-sliding] {
    clip-path: inset(0);
  }
`

const Panel = styled.div`
  display: flow-root;
  min-width: 0;
`

const Incoming = styled.div`
  background: ${props => props.$darkWeb ? DARK_WEB_BACKGROUND : props.theme.color.page};
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;

  [data-sliding] > & {
    visibility: visible;
  }
`

// The outgoing tree stays live and mounted until navigation commits. The visual
// preview is cloned from a hidden Activity: render the real neighboring page
// without running its effects, activating refs, or mounting a second game view.
export const SwipeStage = ({ swipe, renderPreview, children }) => {
  const [source] = useState(() => typeof document === 'undefined' ? null : document.createElement('div'))
  useLayoutEffect(() => {
    const incoming = swipe.incoming.current
    if (!source || !incoming || !swipe.preview) return
    const copy = () => {
      const content = source.firstElementChild
      if (!content?.querySelector('[data-swipe-preview-ready]')) return false
      const clone = content.cloneNode(true)
      clone.style.removeProperty('display')
      // No duplicate document IDs, active dialogs, autofocus, or other
      // interactive behavior should leak from a purely visual preview.
      clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'))
      clone.querySelectorAll('dialog, [role="dialog"], [role="alertdialog"]').forEach(node => node.remove())
      clone.querySelectorAll('[autofocus]').forEach(node => node.removeAttribute('autofocus'))
      incoming.replaceChildren(clone)
      return true
    }
    // Do not continually clone an advancing game, or take a snapshot of
    // Suspense's loading shell before the destination content is available.
    const observer = new MutationObserver(() => { if (copy()) observer.disconnect() })
    if (!copy()) observer.observe(source, { subtree: true, childList: true })
    return () => {
      observer.disconnect()
      incoming.replaceChildren()
    }
  }, [source, swipe.preview, swipe.incoming])
  return (
    <Stage ref={swipe.stage} data-swipe-stage="">
      <Panel ref={swipe.outgoing}>{children}</Panel>
      <Incoming $darkWeb={swipe.preview === 'darkweb'} ref={swipe.incoming} aria-hidden="true" inert data-swipe-preview="" />
      {swipe.preview && source && createPortal(
        <Activity mode="hidden"><Panel key={swipe.preview}>{renderPreview(swipe.preview)}</Panel></Activity>,
        source,
      )}
    </Stage>
  )
}
