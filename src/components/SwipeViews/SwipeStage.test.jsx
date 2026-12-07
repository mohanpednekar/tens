import '@testing-library/jest-dom/vitest'
import { render, waitFor, within } from '@testing-library/react'
import { createRef, useEffect, useLayoutEffect } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { SwipeStage } from 'components/SwipeViews/SwipeStage'

describe('SwipeStage', () => {
  it('copies neighboring screen markup without activating its effects or disturbing the live outgoing screen', async () => {
    const live = vi.fn()
    const passive = vi.fn()
    const layout = vi.fn()
    const previewRef = vi.fn()
    const Outgoing = () => {
      useEffect(live, [])
      return <h1>Outgoing</h1>
    }
    const Neighbor = () => {
      useEffect(passive, [])
      useLayoutEffect(layout, [])
      return <>
        <h1 id="neighbor" ref={previewRef}>Neighbor</h1>
        <dialog aria-label="Preview modal" />
        <span hidden data-swipe-preview-ready />
      </>
    }
    const refs = { stage: createRef(), outgoing: createRef(), incoming: createRef() }
    const frame = preview => <ThemeProvider><SwipeStage
      renderPreview={() => <Neighbor />} swipe={{ ...refs, preview }}
    ><Outgoing /></SwipeStage></ThemeProvider>
    const view = render(frame(null))
    const outgoing = view.getByRole('heading', { name: 'Outgoing' })
    view.rerender(frame('neighbor'))
    await waitFor(() => expect(within(refs.incoming.current).getByText('Neighbor')).toBeInTheDocument())
    expect(view.getByRole('heading', { name: 'Outgoing' })).toBe(outgoing)
    expect(view.queryByRole('heading', { name: 'Neighbor' })).not.toBeInTheDocument()
    expect(refs.incoming.current.querySelector('[id], dialog')).toBeNull()
    expect(live).toHaveBeenCalledTimes(1)
    expect(passive).not.toHaveBeenCalled()
    expect(layout).not.toHaveBeenCalled()
    expect(previewRef).not.toHaveBeenCalled()
    view.rerender(frame(null))
    expect(outgoing).toBeInTheDocument()
    expect(refs.incoming.current).toBeEmptyDOMElement()
  })
})
