import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { ThemeProvider } from 'theme'
import { isSidePanelWide, SIDE_PANEL_MIN_WIDTH, SidePanelLayout, useSidePanelItem } from 'components/SidePanel'

const Item = ({ id }) => {
  const { open, toggle, render: renderBody } = useSidePanelItem(id, { title: id })
  return (
    <div>
      <button aria-expanded={open} onClick={toggle} type="button">{id} row</button>
      {renderBody(<p>{id} inline body</p>, <p>{id} panel body</p>)}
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
    return this.dataset?.sidePanel ? { width: frameWidth, height: 0, top: 0, left: 0, right: frameWidth, bottom: 0 } : originalRect.call(this)
  }
})
afterEach(() => { HTMLElement.prototype.getBoundingClientRect = originalRect })

const Page = ({ enabled = true, closable, defaultId, ids = ['Alpha', 'Beta', 'Gamma'] }) => (
  <ThemeProvider>
    <SidePanelLayout closable={closable} defaultId={defaultId} enabled={enabled} label="Test details" placeholder="Pick one.">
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

test('a disabled layout renders the page untouched', () => {
  frameWidth = 1100
  const { container } = render(<Page enabled={false} />)
  expect(container.querySelector('[data-side-panel]')).toBeNull()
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
  fireEvent.keyDown(screen.getByRole('complementary', { name: 'Beta' }), { key: 'Escape' })
  expect(screen.getByText('Pick one.')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  fireEvent.click(screen.getByRole('button', { name: 'Gamma row' }))
  expect(screen.getByText('Pick one.')).toBeInTheDocument()
})

test('a panel that may not close keeps one item open', () => {
  frameWidth = 1100
  render(<Page closable={false} defaultId="Beta" />)
  expect(within(screen.getByRole('complementary', { name: 'Beta' })).getByText('Beta panel body')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^Close/ })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  fireEvent.keyDown(screen.getByRole('complementary', { name: 'Beta' }), { key: 'Escape' })
  expect(screen.getByText('Beta panel body')).toBeInTheDocument()
})

test('rotation keeps the open item: in place in portrait, in the panel in landscape', () => {
  frameWidth = 1100
  render(<Page />)
  fireEvent.click(screen.getByRole('button', { name: 'Beta row' }))
  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  return new Promise(resolve => setTimeout(resolve, 30)).then(() => {
    expect(screen.queryByRole('complementary')).toBeNull()
    expect(screen.getByText('Beta inline body')).toBeInTheDocument()
    expect(screen.queryByText('Alpha inline body')).toBeNull()
    act(() => {
      setViewport(1133, 744)
      window.dispatchEvent(new Event('resize'))
    })
    return new Promise(resolve => setTimeout(resolve, 30))
  }).then(() => {
    expect(within(screen.getByRole('complementary', { name: 'Beta' })).getByText('Beta panel body')).toBeInTheDocument()
  })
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
