import { act, render, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { vi } from 'vitest'
import AppNav, { UtilityNav } from 'components/AppNav'
import { NAV_GROUPS } from 'components/AppNav/groups'

const { nativeRender, nativeHide } = vi.hoisted(() => ({
  nativeRender: vi.fn().mockResolvedValue(undefined),
  nativeHide: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: () => 'ios', isPluginAvailable: () => true },
  registerPlugin: () => ({ render: nativeRender, hide: nativeHide }),
}))

test('iOS uses group IDs and labels for its symbols without losing native reselect events', async () => {
  const navigate = vi.fn()
  render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(nativeRender).toHaveBeenCalled())
  const { snapshot } = nativeRender.mock.lastCall[0]
  expect(JSON.parse(snapshot).items).toEqual(NAV_GROUPS.map(group => ({
    id: group.id,
    label: group.label,
    accessibilityLabel: group.ariaLabel,
    active: group.id === 'game',
    canCycle: group.id === 'game',
    attention: '',
    attentionWeight: 0,
  })))

  // Capacitor sends the selected group ID even on a repeat tap.
  const select = () => window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'game' }))
  act(() => { select(); select() })
  expect(navigate.mock.calls).toEqual([['game'], ['game']])
})

test('Dark web takes the native bar dark and restores normal light mode on exit', async () => {
  const navigate = vi.fn()
  const view = darkWeb => (
    <ThemeProvider mode="light">
      <AppNav currentPage="progress" groups={NAV_GROUPS} onNavigate={navigate} themeMode="light" darkWeb={darkWeb} />
    </ThemeProvider>
  )
  const { rerender } = render(view(true))
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot()).toMatchObject({ dark: true, darkWeb: true }))
  rerender(view(false))
  await waitFor(() => expect(snapshot()).toMatchObject({ dark: false, darkWeb: false }))
})

test('native and web use the same combined bounded weight and orange priority', async () => {
  const { container } = render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} attention={{
        foundry: { level: 'high', weight: 2 },
        boosters: { level: 'normal', weight: 3 },
        game: { level: 'normal', weight: 1 },
      }} />
    </ThemeProvider>,
  )
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot().items[0]).toMatchObject({ attention: 'high', attentionWeight: 4 }))
  expect(snapshot().items[1]).toMatchObject({ attention: '', attentionWeight: 0 })
  expect(container.querySelector('[data-nav-id="game"] [data-attention-weight="4"]'))
    .toHaveAttribute('data-attention-level', 'high')
  expect(container.querySelector('[data-nav-id="perks"] [data-attention-weight]')).toBeNull()
})

test('native selected-tab accent follows theme and appearance without changing dot priority', async () => {
  const navigate = vi.fn()
  const view = (style, mode) => (
    <ThemeProvider mode={mode} themeStyle={style}>
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} themeMode={mode}
        attention={{ game: { level: 'high', weight: 2 } }} />
    </ThemeProvider>
  )
  const { rerender } = render(view('forge', 'dark'))
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot().accent).toBe('#ff9b42'))
  expect(snapshot().items.find(item => item.id === 'game')).toMatchObject({
    active: true, attention: 'high', attentionWeight: 2,
  })
  rerender(view('circuit', 'dark'))
  await waitFor(() => expect(snapshot().accent).toBe('#45e6c8'))
  rerender(view('circuit', 'light'))
  await waitFor(() => expect(snapshot().accent).toBe('#0a6e5a'))
})

test('iOS uses the measured tab-bar edge once, including updates after layout', async () => {
  const clearance = vi.fn()
  nativeRender.mockResolvedValueOnce({ bottomClearance: 82 })
  render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} onClearanceChange={clearance} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(clearance).toHaveBeenLastCalledWith('82px'))
  const layout = bottomClearance => window.dispatchEvent(
    Object.assign(new Event('tensNativeNavLayout'), { bottomClearance }),
  )
  act(() => layout(65))
  expect(clearance).toHaveBeenLastCalledWith('65px')
  act(() => { layout(-1); layout(NaN); layout(window.innerHeight + 1) })
  expect(clearance).toHaveBeenLastCalledWith('65px')
})

test('iOS retains safe host clearance when an older bridge does not report the tab edge', async () => {
  const clearance = vi.fn()
  render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} onClearanceChange={clearance} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(clearance).toHaveBeenLastCalledWith('calc(74px + env(safe-area-inset-bottom))'))
})

test('optional Dev keeps the ordinary utility nodes and visual reading order', () => {
  const view = showDev => (
    <ThemeProvider mode="dark">
      <UtilityNav currentPage="game" onNavigate={vi.fn()} showDev={showDev} />
    </ThemeProvider>
  )
  const { rerender, getByRole, queryByRole, getAllByRole } = render(view(false))
  const settings = getByRole('button', { name: 'open settings' })
  const manual = getByRole('button', { name: 'open manual' })
  expect(queryByRole('button', { name: 'open dev mode' })).toBeNull()
  rerender(view(true))
  expect(getAllByRole('button').map(button => button.getAttribute('aria-label')))
    .toEqual(['open dev mode', 'open settings', 'open manual'])
  expect(getByRole('button', { name: 'open settings' })).toBe(settings)
  expect(getByRole('button', { name: 'open manual' })).toBe(manual)
  rerender(view(false))
  expect(queryByRole('button', { name: 'open dev mode' })).toBeNull()
  expect(getByRole('button', { name: 'open settings' })).toBe(settings)
  expect(getByRole('button', { name: 'open manual' })).toBe(manual)
})
