import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { ThemeProvider } from 'theme'
import ConfirmDialog from 'components/ConfirmDialog'
import { isSidePanelWide, SIDE_PANEL_MIN_WIDTH, SidePanelItem, SidePanelLayout, SidePanelTop, useSidePanelItem } from 'components/SidePanel'

const Body = ({ id, wide }) => (
  <div>
    <p>{id} {wide ? 'panel' : 'inline'} body</p>
    <label>{id} note <input /></label>
    <button type="button">{id} action</button>
  </div>
)

const Item = ({ id }) => {
  const { open, wide, toggle, controls, render: renderBody } = useSidePanelItem(id, { title: id })
  return (
    <div>
      <button aria-controls={controls} aria-expanded={open} onClick={toggle} type="button">{id} row</button>
      {renderBody(<Body id={id} wide={wide} />)}
    </div>
  )
}

const setViewport = (width, height) => {
  Object.defineProperty(window, 'innerWidth', { value: width, configurable: true })
  Object.defineProperty(window, 'innerHeight', { value: height, configurable: true })
}

let frameWidth = 0
const originalRect = HTMLElement.prototype.getBoundingClientRect
beforeEach(() => {
  frameWidth = 0
  setViewport(1133, 744)
  HTMLElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
    // The layout measures the area it sits in: the frame's parent.
    return this.querySelector?.(':scope > [data-side-panel]') ? { width: frameWidth, height: 0, top: 0, left: 0, right: frameWidth, bottom: 0 } : originalRect.call(this)
  }
})
afterEach(() => { HTMLElement.prototype.getBoundingClientRect = originalRect })

const rotate = async (width, height) => {
  act(() => {
    setViewport(width, height)
    window.dispatchEvent(new Event('resize'))
  })
  await act(() => new Promise(resolve => setTimeout(resolve, 30)))
}

const Page = ({ enabled = true, closable, defaultId, preferDefault, ids = ['Alpha', 'Beta', 'Gamma'] }) => (
  <ThemeProvider>
    <SidePanelLayout closable={closable} defaultId={defaultId} enabled={enabled} preferDefault={preferDefault} label="Test details" placeholder="Pick one.">
      <main>{ids.map(id => <Item id={id} key={id} />)}</main>
    </SidePanelLayout>
  </ThemeProvider>
)

test('isSidePanelWide needs the flag, landscape and a 52rem page area', () => {
  const landscape = { width: 1133, height: 744 }
  expect(isSidePanelWide({ enabled: true, width: SIDE_PANEL_MIN_WIDTH, viewport: landscape })).toBe(true)
  expect(isSidePanelWide({ enabled: true, width: SIDE_PANEL_MIN_WIDTH - 1, viewport: landscape })).toBe(false)
  expect(isSidePanelWide({ enabled: false, width: 1100, viewport: landscape })).toBe(false)
  expect(isSidePanelWide({ enabled: true, width: 1100, viewport: { width: 1032, height: 1376 } })).toBe(false)
})

test('narrow pages keep in-place disclosure with no panel', () => {
  frameWidth = 700
  render(<Page />)
  expect(screen.queryByRole('complementary')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  expect(screen.getByText('Beta inline body')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  expect(screen.getByText('Beta inline body')).toBeInTheDocument()
  expect(screen.getByText('Gamma inline body')).toBeInTheDocument()
})

test('a disabled layout keeps in-place disclosure, and turning it on keeps the page', () => {
  frameWidth = 1100
  const { container, rerender } = render(<Page enabled={false} />)
  expect(container.querySelector('[data-side-panel]')).toHaveAttribute('data-side-panel', 'off')
  expect(screen.queryByRole('complementary')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  const input = screen.getByRole('textbox', { name: 'Beta note' })
  fireEvent.change(input, { target: { value: 'kept' } })
  rerender(<Page enabled />)
  expect(screen.getByRole('textbox', { name: 'Beta note' })).toBe(input)
  expect(within(screen.getByRole('complementary', { name: 'Beta' })).getByRole('textbox')).toHaveValue('kept')
})

test('wide pages open the first item in the side panel and swap on another row', () => {
  frameWidth = 1100
  render(<Page />)
  const panel = screen.getByRole('complementary', { name: 'Alpha' })
  expect(within(panel).getByText('Alpha panel body')).toBeInTheDocument()
  expect(screen.queryByText('Alpha inline body')).toBeNull()
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveAttribute('aria-expanded', 'true')

  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  expect(within(screen.getByRole('complementary', { name: 'Gamma' })).getByText('Gamma panel body')).toBeInTheDocument()
  expect(screen.queryByText('Alpha panel body')).toBeNull()
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveAttribute('aria-expanded', 'false')
})

test('the close button, Escape and the open row each empty the panel', () => {
  frameWidth = 1100
  render(<Page />)
  fireEvent.click(screen.getByRole('button', { name: 'Close Alpha' }))
  expect(screen.getByText('Pick one.')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  fireEvent.keyDown(screen.getByRole('button', { name: 'Beta action' }), { key: 'Escape' })
  expect(screen.getByText('Pick one.')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Beta row' })).toHaveFocus()

  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  expect(screen.getByText('Pick one.')).toBeInTheDocument()
})

test('closing the item the panel opened by itself puts focus on its row', () => {
  frameWidth = 1100
  render(<Page />)
  fireEvent.click(screen.getByRole('button', { name: 'Close Alpha' }))
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveFocus()
})

test('a panel that may not close keeps one item open', () => {
  frameWidth = 1100
  render(<Page closable={false} defaultId="Beta" />)
  expect(within(screen.getByRole('complementary', { name: 'Beta' })).getByText('Beta panel body')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^Close/ })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  fireEvent.keyDown(screen.getByRole('button', { name: 'Beta action' }), { key: 'Escape' })
  expect(screen.getByText('Beta panel body')).toBeInTheDocument()
})

test('the panel caps at the height of the box the page scrolls in, else at the screen', () => {
  frameWidth = 1100
  const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function clientHeight() {
    return this.dataset.scroller ? 612 : 0
  })
  const { unmount } = render(<div data-scroller="true" style={{ overflowY: 'auto' }}><Page /></div>)
  expect(screen.getByRole('complementary')).toHaveStyle({ maxHeight: '612px' })
  unmount()
  render(<Page />)
  expect(screen.getByRole('complementary').style.maxHeight).toBe('')
  height.mockRestore()
})

test('rotation keeps the open item and what is in it: in place in portrait, in the panel in landscape', async () => {
  frameWidth = 1100
  render(<Page />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  const input = screen.getByRole('textbox', { name: 'Beta note' })
  fireEvent.change(input, { target: { value: 'typed' } })
  input.focus()

  await rotate(744, 1133)
  expect(screen.queryByRole('complementary')).toBeNull()
  expect(input).toHaveFocus()
  expect(screen.getByText('Beta inline body')).toBeInTheDocument()
  expect(screen.queryByText('Alpha inline body')).toBeNull()
  expect(screen.getByRole('textbox', { name: 'Beta note' })).toBe(input)
  expect(input).toHaveValue('typed')
  expect(screen.getByRole('button', { name: 'Beta row' }).parentElement).toContainElement(input)

  await rotate(1133, 744)
  const panel = screen.getByRole('complementary', { name: 'Beta' })
  expect(within(panel).getByText('Beta panel body')).toBeInTheDocument()
  expect(within(panel).getByRole('textbox')).toBe(input)
  expect(input).toHaveValue('typed')
  expect(input).toHaveFocus()
})

test('with preferDefault, turning to landscape shows defaultId over an item opened in place', async () => {
  frameWidth = 1100
  setViewport(744, 1133)
  render(<Page defaultId="Gamma" preferDefault />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  expect(screen.getByText('Beta inline body')).toBeInTheDocument()
  await rotate(1133, 744)
  expect(screen.getByRole('complementary', { name: 'Gamma' })).toBeInTheDocument()
})

test('a selected item that goes away hands over to the first remaining one', () => {
  frameWidth = 1100
  const Toggle = () => {
    const [ids, setIds] = useState(['Alpha', 'Beta'])
    return (
      <>
        <button onClick={() => setIds(['Alpha'])} type="button">drop beta</button>
        <Page ids={ids} />
      </>
    )
  }
  render(<Toggle />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  fireEvent.click(screen.getByRole('button', { name: 'drop beta' }))
  expect(within(screen.getByRole('complementary', { name: 'Alpha' })).getByText('Alpha panel body')).toBeInTheDocument()
})

test('Escape in a confirm inside the panel cancels only the confirm', () => {
  frameWidth = 1100
  const Confirming = () => {
    const [asking, setAsking] = useState(true)
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha' })
    return renderBody(<ConfirmDialog confirmLabel="Reset" onCancel={() => setAsking(false)} onConfirm={() => {}} open={asking} title="Reset Alpha?">Sure?</ConfirmDialog>)
  }
  render(<ThemeProvider><SidePanelLayout enabled label="Test details" placeholder="Pick one."><Confirming /></SidePanelLayout></ThemeProvider>)
  const cancel = within(screen.getByRole('dialog', { name: 'Reset Alpha?' })).getByRole('button', { name: /cancel/i })
  fireEvent.keyDown(cancel, { key: 'Escape' })
  expect(screen.queryByRole('dialog', { name: 'Reset Alpha?' })).toBeNull()
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
})

test('Escape from the panel while a confirm is open cancels only the confirm', () => {
  frameWidth = 1100
  const Confirming = () => {
    const [asking, setAsking] = useState(true)
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha' })
    return renderBody(<><button type="button">Alpha field</button><ConfirmDialog confirmLabel="Reset" onCancel={() => setAsking(false)} onConfirm={() => {}} open={asking} title="Reset Alpha?">Sure?</ConfirmDialog></>)
  }
  render(<ThemeProvider><SidePanelLayout enabled label="Test details" placeholder="Pick one."><Confirming /></SidePanelLayout></ThemeProvider>)
  const panel = screen.getByRole('complementary', { name: 'Alpha' })
  fireEvent.keyDown(within(panel).getByRole('button', { name: 'Alpha field' }), { key: 'Escape' })
  expect(screen.queryByRole('dialog', { name: 'Reset Alpha?' })).toBeNull()
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
})

test('a confirm in the side panel layout covers the page from <body>; with the layout off it stays in place', () => {
  frameWidth = 1100
  const Confirming = () => {
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha' })
    return renderBody(<ConfirmDialog onCancel={() => {}} onConfirm={() => {}} open title="Reset Alpha?">Sure?</ConfirmDialog>)
  }
  const { unmount } = render(<ThemeProvider><SidePanelLayout enabled label="Test details"><Confirming /></SidePanelLayout></ThemeProvider>)
  expect(screen.getByRole('dialog', { name: 'Reset Alpha?' }).parentElement).toBe(document.body)
  unmount()

  // Like the Settings sheet: a modal <dialog> around a page whose layout is off keeps the confirm inside it.
  render(<ThemeProvider><dialog aria-label="Sheet" open><SidePanelLayout enabled={false} label="Test details"><ConfirmDialog onCancel={() => {}} onConfirm={() => {}} open title="Reboot?">Sure?</ConfirmDialog></SidePanelLayout></dialog></ThemeProvider>)
  expect(screen.getByRole('dialog', { name: 'Sheet' })).toContainElement(screen.getByRole('dialog', { name: 'Reboot?' }))
})

test('an open confirm keeps its node and focus when the device rotates', async () => {
  frameWidth = 1100
  const Confirming = () => {
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha', defaultOpen: true })
    return renderBody(<ConfirmDialog onCancel={() => {}} onConfirm={() => {}} open title="Delete Alpha?"><input aria-label="Password" /></ConfirmDialog>)
  }
  render(<ThemeProvider><SidePanelLayout enabled label="Test details"><Confirming /></SidePanelLayout></ThemeProvider>)
  const dialog = screen.getByRole('dialog', { name: 'Delete Alpha?' })
  const password = screen.getByRole('textbox', { name: 'Password' })
  password.focus()
  await rotate(744, 1133)
  expect(screen.queryByRole('complementary')).toBeNull()
  expect(screen.getByRole('dialog', { name: 'Delete Alpha?' })).toBe(dialog)
  expect(password).toHaveFocus()
  await rotate(1133, 744)
  expect(screen.getByRole('dialog', { name: 'Delete Alpha?' })).toBe(dialog)
  expect(password).toHaveFocus()
})

test('an open confirm keeps its node when the layout turns off under it', () => {
  frameWidth = 1100
  const Page2 = ({ enabled }) => (
    <ThemeProvider>
      <SidePanelLayout enabled={enabled} label="Test details">
        <ConfirmDialog onCancel={() => {}} onConfirm={() => {}} open title="Delete it?"><input aria-label="Password" /></ConfirmDialog>
      </SidePanelLayout>
    </ThemeProvider>
  )
  const { rerender } = render(<Page2 enabled />)
  const dialog = screen.getByRole('dialog', { name: 'Delete it?' })
  screen.getByRole('textbox', { name: 'Password' }).focus()
  rerender(<Page2 enabled={false} />)
  expect(screen.getByRole('dialog', { name: 'Delete it?' })).toBe(dialog)
  expect(screen.getByRole('textbox', { name: 'Password' })).toHaveFocus()
})

test('an open confirm in an item moves out to <body> when the layout turns on and goes wide', () => {
  frameWidth = 1100
  const Confirming = () => {
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha', defaultOpen: true })
    return renderBody(<ConfirmDialog onCancel={() => {}} onConfirm={() => {}} open title="Reset Alpha?">Sure?</ConfirmDialog>)
  }
  const Page3 = ({ enabled }) => <ThemeProvider><SidePanelLayout enabled={enabled} label="Test details"><Confirming /></SidePanelLayout></ThemeProvider>
  const { rerender } = render(<Page3 enabled={false} />)
  expect(screen.getByRole('dialog', { name: 'Reset Alpha?' }).parentElement).not.toBe(document.body)
  rerender(<Page3 enabled />)
  expect(screen.getByRole('complementary', { name: 'Alpha' })).not.toContainElement(screen.getByRole('dialog', { name: 'Reset Alpha?' }))
  expect(screen.getByRole('dialog', { name: 'Reset Alpha?' }).parentElement).toBe(document.body)
})

test('a confirm that closes picks its place again when it reopens', () => {
  const Page4 = ({ enabled, open }) => (
    <ThemeProvider>
      <dialog aria-label="Sheet" open>
        <SidePanelLayout enabled={enabled} label="Test details">
          <ConfirmDialog onCancel={() => {}} onConfirm={() => {}} open={open} title="Reboot?">Sure?</ConfirmDialog>
        </SidePanelLayout>
      </dialog>
    </ThemeProvider>
  )
  const { rerender } = render(<Page4 enabled open />)
  expect(screen.getByRole('dialog', { name: 'Reboot?' }).parentElement).toBe(document.body)
  rerender(<Page4 enabled open={false} />)
  rerender(<Page4 enabled={false} open={false} />)
  rerender(<Page4 enabled={false} open />)
  expect(screen.getByRole('dialog', { name: 'Sheet' })).toContainElement(screen.getByRole('dialog', { name: 'Reboot?' }))
})

test('Escape inside a non-modal dialog in the panel leaves the panel open', () => {
  frameWidth = 1100
  const WithPopover = () => {
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha' })
    return renderBody(<div aria-label="Popover" role="dialog"><button type="button">Popover action</button></div>)
  }
  render(<ThemeProvider><SidePanelLayout enabled label="Test details"><WithPopover /></SidePanelLayout></ThemeProvider>)
  fireEvent.keyDown(screen.getByRole('button', { name: 'Popover action' }), { key: 'Escape' })
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
})

test('Escape inside a native dialog in the panel leaves the panel open', () => {
  frameWidth = 1100
  const WithDialog = () => {
    const { render: renderBody } = useSidePanelItem('Alpha', { title: 'Alpha' })
    return renderBody(<dialog aria-label="Inner" open><button type="button">Inner action</button></dialog>)
  }
  render(<ThemeProvider><SidePanelLayout enabled label="Test details"><WithDialog /></SidePanelLayout></ThemeProvider>)
  fireEvent.keyDown(screen.getByRole('button', { name: 'Inner action' }), { key: 'Escape' })
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
})

test('when the open item changes its id, closing focuses the open row, not its old opener', () => {
  frameWidth = 1100
  const Renaming = ({ second }) => (
    <ThemeProvider>
      <SidePanelLayout enabled label="Test details" placeholder="Pick one.">
        <main><Item id="Alpha" key="a" /><Item id={second} key="b" /></main>
      </SidePanelLayout>
    </ThemeProvider>
  )
  const { rerender } = render(<Renaming second="Beta" />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  expect(screen.getByRole('complementary', { name: 'Beta' })).toBeInTheDocument()
  // Same row element, new id: the panel falls back to the first item.
  rerender(<Renaming second="Beta 2" />)
  const panel = screen.getByRole('complementary', { name: 'Alpha' })
  fireEvent.keyDown(within(panel).getByRole('button', { name: 'Alpha action' }), { key: 'Escape' })
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveFocus()
})

test('after a rotation fills the panel, closing focuses the open row, not an older opener', async () => {
  frameWidth = 1100
  render(<Page />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  expect(screen.getByRole('complementary', { name: 'Beta' })).toBeInTheDocument()
  await rotate(744, 1133)
  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  await rotate(1133, 744)
  const panel = screen.getByRole('complementary', { name: 'Gamma' })
  fireEvent.keyDown(within(panel).getByRole('button', { name: 'Gamma action' }), { key: 'Escape' })
  expect(screen.getByRole('button', { name: 'Gamma row' })).toHaveFocus()
})

// A page that owns the open state, like the Manual, which also opens items from links.
const ControlledItem = ({ id, open, onOpenChange }) => {
  const { open: shown, toggle, controls, render: renderBody } = useSidePanelItem(id, { title: id, open, onOpenChange })
  return (
    <div>
      <button aria-controls={controls} aria-expanded={shown} onClick={toggle} type="button">{id} row</button>
      {renderBody(<Body id={id} />)}
    </div>
  )
}

const ControlledPage = ({ initial = {}, onChange = () => {}, ids = ['Alpha', 'Beta', 'Gamma'], lagMs = null }) => {
  const [openIds, setOpenIds] = useState(initial)
  const [shownIds, setShownIds] = useState(ids)
  return (
    <ThemeProvider>
      <SidePanelLayout enabled label="Test details" placeholder="Pick one.">
        <main>
          <button onClick={() => setOpenIds({ Gamma: true })} type="button">link to Gamma</button>
          <button onClick={() => { setOpenIds({ Gamma: true }); setShownIds(['Alpha', 'Beta', 'Gamma']) }} type="button">show Gamma open</button>
          {shownIds.map(id => (
            <ControlledItem
              id={id}
              key={id}
              onOpenChange={(next, how) => {
                onChange(id, next, how)
                const apply = () => setOpenIds(previous => ({ ...previous, [id]: next }))
                if (lagMs == null) apply()
                else setTimeout(apply, lagMs)
              }}
              open={Boolean(openIds[id])}
            />
          ))}
        </main>
      </SidePanelLayout>
    </ThemeProvider>
  )
}

test('a page that opens a controlled item from a link selects it in the panel', () => {
  frameWidth = 900
  render(<ControlledPage />)
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'link to Gamma' }))
  expect(screen.getByRole('complementary', { name: 'Gamma' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Gamma row' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveAttribute('aria-expanded', 'false')
})

test('a controlled item that mounts already open while wide selects itself', () => {
  frameWidth = 900
  render(<ControlledPage ids={['Alpha', 'Beta']} />)
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'show Gamma open' }))
  expect(screen.getByRole('complementary', { name: 'Gamma' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Gamma row' })).toHaveAttribute('aria-expanded', 'true')
})

test('a controlled page hears whether the player or the layout opened an item', () => {
  frameWidth = 900
  const onChange = vi.fn()
  render(<ControlledPage onChange={onChange} />)
  expect(onChange).toHaveBeenCalledWith('Alpha', true, { byPlayer: false })
  onChange.mockClear()
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  expect(onChange).toHaveBeenCalledWith('Beta', true, { byPlayer: true })
  expect(onChange).toHaveBeenCalledWith('Alpha', false, { byPlayer: false })
})

test('a press in portrait is not reported again as the player’s when the device rotates', async () => {
  frameWidth = 900
  setViewport(744, 1133)
  const onChange = vi.fn()
  render(<ControlledPage onChange={onChange} />)
  fireEvent.click(screen.getByRole('button', { name: 'Alpha row' }))
  fireEvent.click(screen.getByRole('button', { name: 'Alpha row' }))
  expect(onChange.mock.calls.filter(([, , how]) => how.byPlayer)).toHaveLength(2)
  await rotate(1133, 744)
  expect(screen.getByRole('complementary', { name: 'Alpha' })).toBeInTheDocument()
  expect(onChange.mock.calls.filter(([, , how]) => how.byPlayer)).toHaveLength(2)
})

test('turning to portrait keeps the selected controlled item open in place and tells the page', async () => {
  frameWidth = 900
  const onChange = vi.fn()
  render(<ControlledPage onChange={onChange} />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  await rotate(744, 1133)
  expect(screen.queryByRole('complementary')).toBeNull()
  expect(screen.getByRole('button', { name: 'Beta row' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText('Beta inline body')).toBeInTheDocument()
})

test('turning to portrait before the page catches up still keeps the selected item open in place', async () => {
  frameWidth = 900
  render(<ControlledPage lagMs={200} />)
  await act(() => new Promise(resolve => setTimeout(resolve, 250)))
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  await rotate(744, 1133)
  expect(screen.getByRole('button', { name: 'Beta row' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveAttribute('aria-expanded', 'false')
  await act(() => new Promise(resolve => setTimeout(resolve, 250)))
  expect(screen.getByRole('button', { name: 'Beta row' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: 'Alpha row' })).toHaveAttribute('aria-expanded', 'false')
})

// Rows rendered in a loop use the component form; `show` opens without closing an open item.
const LoopPage = ({ ids = ['Alpha', 'Beta'] }) => (
  <ThemeProvider>
    <SidePanelLayout enabled label="Test details" placeholder="Pick one.">
      <main>
        {ids.map(id => (
          <SidePanelItem id={id} key={id} title={id}>
            {item => (
              <div>
                <button aria-expanded={item.open} onClick={item.show} type="button">{id} show</button>
                {item.render(<Body id={id} wide={item.wide} />)}
              </div>
            )}
          </SidePanelItem>
        ))}
      </main>
    </SidePanelLayout>
  </ThemeProvider>
)

test('show selects an item and never closes it; SidePanelItem works like the hook', () => {
  frameWidth = 900
  render(<LoopPage />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta show' }))
  expect(screen.getByRole('complementary', { name: 'Beta' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Beta show' }))
  expect(screen.getByRole('complementary', { name: 'Beta' })).toBeInTheDocument()
  expect(screen.getByText('Beta panel body')).toBeInTheDocument()
})

test('show opens an item in place when narrow, and a second press keeps it open', () => {
  frameWidth = 500
  render(<LoopPage />)
  fireEvent.click(screen.getByRole('button', { name: 'Alpha show' }))
  fireEvent.click(screen.getByRole('button', { name: 'Alpha show' }))
  expect(screen.getByRole('button', { name: 'Alpha show' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByText('Alpha inline body')).toBeInTheDocument()
})

const TopPage = ({ show }) => (
  <ThemeProvider>
    <SidePanelLayout enabled label="Test details">
      <main>
        <SidePanelTop show={show}>
          <h1>Title</h1>
          <label data-side-panel-top-pair>Left note <input /></label>
          <p data-side-panel-top-pair>Right</p>
        </SidePanelTop>
        <Item id="Alpha" />
      </main>
    </SidePanelLayout>
  </ThemeProvider>
)

test('SidePanelTop lifts its children into a row above the page while wide and shown, keeping their nodes', async () => {
  frameWidth = 1100
  const { container, rerender } = render(<TopPage show={false} />)
  const main = container.querySelector('[data-side-panel-main]')
  const input = screen.getByRole('textbox', { name: 'Left note' })
  fireEvent.change(input, { target: { value: 'kept' } })
  expect(main).toContainElement(input)
  expect(container.querySelector('[data-side-panel-top]')).toBeEmptyDOMElement()

  rerender(<TopPage show />)
  const top = container.querySelector('[data-side-panel-top]')
  expect(top).toContainElement(input)
  expect(top).toContainElement(screen.getByRole('heading', { name: 'Title' }))
  expect(top.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  expect(main).toContainElement(screen.getByRole('button', { name: 'Alpha row' }))

  await rotate(744, 1133)
  expect(container.querySelector('[data-side-panel-top]')).toBeNull()
  expect(screen.getByRole('textbox', { name: 'Left note' })).toBe(input)
  expect(input).toHaveValue('kept')
  expect(input.isConnected).toBe(true)

  await rotate(1133, 744)
  expect(container.querySelector('[data-side-panel-top]')).toContainElement(input)
  expect(input).toHaveValue('kept')
})

test('SidePanelTop children are attached before their own layout effects run', () => {
  const seen = []
  const Probe = () => {
    const ref = useRef(null)
    useLayoutEffect(() => { seen.push(ref.current.isConnected) })
    return <p ref={ref}>probe</p>
  }
  render(<ThemeProvider><SidePanelLayout enabled={false} label="Test details"><main><SidePanelTop><Probe /></SidePanelTop></main></SidePanelLayout></ThemeProvider>)
  expect(seen[0]).toBe(true)
})
