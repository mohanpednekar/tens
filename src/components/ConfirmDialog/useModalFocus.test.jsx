import { useRef } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { useModalFocus } from './useModalFocus'

// jsdom has no layout, so every element reports zero client rects and would be
// skipped as a tab stop. Stub getClientRects to report one rect for everything.
let rectsSpy
beforeEach(() => {
  rectsSpy = vi.spyOn(HTMLElement.prototype, 'getClientRects').mockImplementation(() => [{}])
})
afterEach(() => {
  rectsSpy.mockRestore()
})

function Modal({ label, active = true, onEscape, withInitial = null, children }) {
  const modalRef = useRef(null)
  const initialRef = useRef(null)
  useModalFocus({ active, modalRef, initialFocusRef: withInitial ? initialRef : undefined, onEscape })
  return (
    <div ref={modalRef} role="dialog" aria-label={label} tabIndex={-1}>
      {children ?? (
        <>
          <button>{`${label} first`}</button>
          <button ref={initialRef}>{`${label} initial`}</button>
          <button>{`${label} last`}</button>
        </>
      )}
    </div>
  )
}

function NullRefModal({ onEscape }) {
  const modalRef = useRef(null)
  useModalFocus({ active: true, modalRef, onEscape })
  return <div />
}

describe('useModalFocus initial focus', () => {
  test('focuses initialFocusRef when enabled and inside the modal', () => {
    render(<Modal label="A" withInitial />)
    expect(screen.getByRole('button', { name: 'A initial' })).toHaveFocus()
  })

  test('falls back to the first tab stop when initialFocusRef is disabled', () => {
    function DisabledInitial() {
      const modalRef = useRef(null)
      const initialRef = useRef(null)
      useModalFocus({ active: true, modalRef, initialFocusRef: initialRef })
      return (
        <div ref={modalRef} role="dialog" tabIndex={-1}>
          <button>one</button>
          <button ref={initialRef} disabled>two</button>
        </div>
      )
    }
    render(<DisabledInitial />)
    expect(screen.getByRole('button', { name: 'one' })).toHaveFocus()
  })

  test('falls back to the first tab stop when initialFocusRef is outside the modal', () => {
    function OutsideInitial() {
      const modalRef = useRef(null)
      const initialRef = useRef(null)
      useModalFocus({ active: true, modalRef, initialFocusRef: initialRef })
      return (
        <>
          <button ref={initialRef}>outside</button>
          <div ref={modalRef} role="dialog" tabIndex={-1}><button>inside</button></div>
        </>
      )
    }
    render(<OutsideInitial />)
    expect(screen.getByRole('button', { name: 'inside' })).toHaveFocus()
  })

  test('falls back to the modal itself with no tab stops', () => {
    render(<Modal label="A"><p>text</p></Modal>)
    expect(screen.getByRole('dialog', { name: 'A' })).toHaveFocus()
  })

  test.each([
    ['disabled', <button key="d" disabled>d</button>],
    ['hidden wrapper', <div key="h" hidden><button>h</button></div>],
    ['inert wrapper', <div key="i" inert><button>i</button></div>],
    ['visibility hidden', <button key="v" style={{ visibility: 'hidden' }}>v</button>],
  ])('skips %s elements when choosing the first tab stop', (_name, skipped) => {
    render(<Modal label="A">{skipped}<button>real</button></Modal>)
    expect(screen.getByRole('button', { name: 'real' })).toHaveFocus()
  })

  test('skips elements with no client rects', () => {
    rectsSpy.mockImplementation(function () { return this.textContent === 'gone' ? [] : [{}] })
    render(<Modal label="A"><button>gone</button><button>here</button></Modal>)
    expect(screen.getByRole('button', { name: 'here' })).toHaveFocus()
  })
})

describe('useModalFocus keyboard and focus trap', () => {
  test('Tab on the last stop wraps to the first, Shift+Tab on the first wraps to the last', () => {
    render(<Modal label="A" />)
    const first = screen.getByRole('button', { name: 'A first' })
    const last = screen.getByRole('button', { name: 'A last' })
    last.focus()
    // fireEvent returns false when the default action was prevented.
    expect(fireEvent.keyDown(last, { key: 'Tab' })).toBe(false)
    expect(first).toHaveFocus()
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })
    expect(last).toHaveFocus()
  })

  test('focus moving outside the modal is pulled back in', () => {
    render(<><button>outside</button><Modal label="A" /></>)
    act(() => screen.getByRole('button', { name: 'outside' }).focus())
    expect(screen.getByRole('button', { name: 'A first' })).toHaveFocus()
  })

  test('Escape calls the latest onEscape', () => {
    const first = vi.fn()
    const second = vi.fn()
    const { rerender } = render(<Modal label="A" onEscape={first} />)
    rerender(<Modal label="A" onEscape={second} />)
    fireEvent.keyDown(document.activeElement, { key: 'Escape' })
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledTimes(1)
  })
})

describe('useModalFocus stacking', () => {
  test('only the top modal reacts, and control returns when it closes', () => {
    const escA = vi.fn()
    const escB = vi.fn()
    const ui = (bActive) => (
      <>
        <Modal label="A" onEscape={escA} />
        <Modal label="B" active={bActive} onEscape={escB} />
      </>
    )
    const { rerender } = render(ui(true))
    expect(screen.getByRole('button', { name: 'B first' })).toHaveFocus()

    fireEvent.keyDown(document.activeElement, { key: 'Escape' })
    expect(escB).toHaveBeenCalledTimes(1)
    expect(escA).not.toHaveBeenCalled()

    // Focus in the lower modal is pulled back into the top one.
    act(() => screen.getByRole('button', { name: 'A first' }).focus())
    expect(screen.getByRole('button', { name: 'B first' })).toHaveFocus()

    rerender(ui(false))
    fireEvent.keyDown(document.activeElement, { key: 'Escape' })
    expect(escA).toHaveBeenCalledTimes(1)
    expect(escB).toHaveBeenCalledTimes(1)
  })
})

describe('useModalFocus focus restore and inactive states', () => {
  // Note: flipping `active` off while the modal stays mounted is not tested here:
  // React restores its pre-commit focus after the layout cleanup, so the visible
  // result is a React commit artefact. Real dialogs unmount, which is covered.
  test('returns focus to the opener when the modal unmounts', () => {
    const { rerender } = render(<button>opener</button>)
    const opener = screen.getByRole('button', { name: 'opener' })
    opener.focus()
    rerender(<><button>opener</button><Modal label="A" /></>)
    rerender(<button>opener</button>)
    expect(opener).toHaveFocus()
  })

  test('active: false registers nothing', () => {
    const onEscape = vi.fn()
    render(<><button>outside</button><Modal label="A" active={false} onEscape={onEscape} /></>)
    const outside = screen.getByRole('button', { name: 'outside' })
    outside.focus()
    expect(outside).toHaveFocus()
    fireEvent.keyDown(outside, { key: 'Escape' })
    expect(onEscape).not.toHaveBeenCalled()
  })

  test('a null modal ref registers nothing', () => {
    const onEscape = vi.fn()
    render(<NullRefModal onEscape={onEscape} />)
    fireEvent.keyDown(document.body, { key: 'Escape' })
    expect(onEscape).not.toHaveBeenCalled()
  })
})
