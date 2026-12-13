import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { themes } from 'theme/tokens'
import { createInitialGameState } from 'game/engine'
import SettingsPage from './index'

const native = vi.hoisted(() => ({
  read: vi.fn(),
  select: vi.fn(),
  platform: vi.fn(),
  present: vi.fn(),
  register: vi.fn(),
}))
vi.mock('@capacitor/core', async importOriginal => {
  const core = await importOriginal()
  return {
    ...core,
    Capacitor: { ...core.Capacitor, getPlatform: native.platform, isPluginAvailable: native.present },
    registerPlugin: (name, ...options) => name === 'TensAppIcon' ? native.register(name) : core.registerPlugin(name, ...options),
  }
})
vi.mock('services/config', async importOriginal => ({ ...await importOriginal(), IS_NATIVE_BUILD: true }))

const setup = () => {
  render(<ThemeProvider theme={themes.dark}><SettingsPage game={{ state: createInitialGameState() }} /></ThemeProvider>)
  return userEvent.setup()
}

beforeEach(() => {
  vi.clearAllMocks()
  native.platform.mockReturnValue('ios')
  native.present.mockReturnValue(true)
  native.register.mockReturnValue({ read: native.read, select: native.select })
  native.read.mockResolvedValue({ supported: true, selected: 'default' })
  native.select.mockImplementation(({ icon }) => {
    const actual = { supported: true, selected: icon }
    native.read.mockResolvedValue(actual)
    return Promise.resolve(actual)
  })
})

afterEach(cleanup)

describe('Settings → Display → App Icon', () => {
  it.each(['web', 'android'])('does not request or show an alternate icon on %s', platform => {
    native.platform.mockReturnValue(platform)
    setup()
    expect(screen.queryByRole('button', { name: 'App Icon settings' })).not.toBeInTheDocument()
    expect(native.register).not.toHaveBeenCalled()
  })

  it('does not offer icons unless UIKit confirms there are real alternate icons', async () => {
    native.read.mockResolvedValue({ supported: false, selected: 'default' })
    setup()
    await vi.waitFor(() => expect(native.read).toHaveBeenCalled())
    expect(screen.queryByRole('button', { name: 'App Icon settings' })).not.toBeInTheDocument()
  })

  it('keeps the row hidden if the installed iOS binary does not have the bridge', () => {
    native.present.mockReturnValue(false)
    setup()
    expect(native.register).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: 'App Icon settings' })).not.toBeInTheDocument()
  })

  it('changes only from a tap and confirms both alternate and default from UIKit', async () => {
    const user = setup()
    const row = await screen.findByRole('button', { name: 'App Icon settings' })
    expect(row).toHaveTextContent('Trailer bars')
    await user.click(row)
    const original = screen.getByRole('button', { name: 'Trailer bars' })
    const alternate = screen.getByRole('button', { name: '10 to the power of n' })
    expect(original).toHaveAttribute('aria-pressed', 'true')
    expect(native.select).not.toHaveBeenCalled()
    await user.click(original)
    expect(native.select).not.toHaveBeenCalled()
    await user.click(alternate)
    expect(native.select).toHaveBeenLastCalledWith({ icon: 'powerOfTen' })
    expect(alternate).toHaveAttribute('aria-pressed', 'true')
    expect(row).toHaveTextContent('10ⁿ')
    await user.click(original)
    expect(native.select).toHaveBeenLastCalledWith({ icon: 'default' })
    expect(original).toHaveAttribute('aria-pressed', 'true')
  })

  it('shows an error without claiming a failed selection took effect', async () => {
    native.select.mockRejectedValueOnce(new Error('UIKit refused'))
    const user = setup()
    await user.click(await screen.findByRole('button', { name: 'App Icon settings' }))
    await user.click(screen.getByRole('button', { name: '10 to the power of n' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not change the app icon. Try again.')
    expect(screen.getByRole('button', { name: 'Trailer bars' })).toHaveAttribute('aria-pressed', 'true')
  })
})
