import { act, render, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { vi } from 'vitest'
import AppNav from './index'
import { NAV_GROUPS } from './groups'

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
  })))

  // Capacitor sends the selected group ID even on a repeat tap.
  const select = () => window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'foundry' }))
  act(() => { select(); select() })
  expect(navigate.mock.calls).toEqual([['foundry'], ['foundry']])
})
