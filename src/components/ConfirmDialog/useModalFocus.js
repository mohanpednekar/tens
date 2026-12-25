import { useLayoutEffect, useRef } from 'react'

// Only the top managed modal responds to focus or Escape. A surrounding native
// utility dialog stays open, and resumes its own focus rules when this closes.
const managedModals = []
const getTabStops = modal => Array.from(modal.querySelectorAll(
  'a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]',
)).filter(element => element.tabIndex >= 0 && !element.matches(':disabled') &&
  !element.closest('[hidden], [inert]') && element.getClientRects().length > 0 &&
  getComputedStyle(element).visibility !== 'hidden')

export function useModalFocus({ active, modalRef, initialFocusRef, onEscape, remountKey }) {
  const onEscapeRef = useRef(onEscape)
  onEscapeRef.current = onEscape

  useLayoutEffect(() => {
    const modal = modalRef.current
    if (!active || !modal) return undefined
    const owner = modal.ownerDocument
    const ownerWindow = owner.defaultView
    const opener = owner.activeElement
    const supportsModalSelector = ownerWindow?.CSS?.supports?.('selector(:modal)')
    const isTop = () => {
      if (managedModals.at(-1) !== modal || modal.closest('[inert]')) return false
      // A native top-layer dialog can appear above a custom one. Leave that
      // dialog alone, but still manage a custom confirmation *inside* it.
      const nativeModal = supportsModalSelector && owner.activeElement?.closest('dialog:modal')
      return !nativeModal || nativeModal.contains(modal)
    }
    const focusInitial = () => {
      const initial = initialFocusRef?.current
      const target = initial && modal.contains(initial) && !initial.matches(':disabled')
        ? initial : getTabStops(modal)[0] ?? modal
      target.focus()
    }

    managedModals.push(modal)
    if (!modal.closest('[inert]')) focusInitial()
    const onFocusIn = event => {
      if (isTop() && !modal.contains(event.target)) focusInitial()
    }
    const onKeyDown = event => {
      if (!isTop() || event.defaultPrevented) return
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onEscapeRef.current?.(event)
        return
      }
      if (event.key !== 'Tab') return
      const stops = getTabStops(modal)
      const first = stops[0]
      const last = stops.at(-1)
      const focus = owner.activeElement
      if (!first || !stops.includes(focus) || focus === (event.shiftKey ? first : last)) {
        event.preventDefault()
        const next = event.shiftKey ? last : first
        if (next) next.focus()
        else focusInitial()
      }
    }

    owner.addEventListener('focusin', onFocusIn)
    ownerWindow?.addEventListener('keydown', onKeyDown, true)
    return () => {
      const wasTop = managedModals.at(-1) === modal
      const index = managedModals.indexOf(modal)
      if (index >= 0) managedModals.splice(index, 1)
      owner.removeEventListener('focusin', onFocusIn)
      ownerWindow?.removeEventListener('keydown', onKeyDown, true)
      const focus = owner.activeElement
      // Don't overwrite deliberate caller focus (e.g. iCloud returning to its
      // toggle), or try to focus a removed/disabled trigger after a reset.
      if (wasTop && (focus === owner.body || modal.contains(focus)) &&
        opener?.isConnected && !opener.matches(':disabled') &&
        !opener.closest('[hidden], [inert]')) opener.focus({ preventScroll: true })
    }
  }, [active, initialFocusRef, modalRef, remountKey])
}
