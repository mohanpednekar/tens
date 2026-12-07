import { act, render, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { vi } from 'vitest'
import AppNav from 'components/AppNav'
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
      <AppNav currentPage="foundry" groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(nativeRender).toHaveBeenCalled())
  const { snapshot } = nativeRender.mock.lastCall[0]
  expect(JSON.parse(snapshot).items).toEqual(NAV_GROUPS.map(group => ({
    id: group.id,
    label: group.label,
    accessibilityLabel: group.ariaLabel,
    active: group.id === 'foundry',
    canCycle: group.id === 'foundry',
    attention: '',
    attentionWeight: 0,
  })))

  // Capacitor sends the selected group ID even on a repeat tap.
  const select = () => window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'foundry' }))
  act(() => { select(); select() })
  expect(navigate.mock.calls).toEqual([['foundry'], ['foundry']])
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
      <AppNav currentPage="foundry" groups={NAV_GROUPS} onNavigate={vi.fn()} attention={{
        foundry: { level: 'high', weight: 2 },
        boosters: { level: 'normal', weight: 3 },
        game: { level: 'normal', weight: 1 },
      }} />
    </ThemeProvider>,
  )
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot().items[0]).toMatchObject({ attention: 'high', attentionWeight: 4 }))
  expect(snapshot().items[1]).toMatchObject({ attention: 'normal', attentionWeight: 1 })
  expect(container.querySelector('[data-nav-id="foundry"] [data-attention-weight="4"]'))
    .toHaveAttribute('data-attention-level', 'high')
  expect(container.querySelector('[data-nav-id="game"] [data-attention-weight="1"]'))
    .toHaveAttribute('data-attention-level', 'normal')
})
