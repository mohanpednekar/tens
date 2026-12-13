import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'theme'
import { afterEach, expect, it, vi } from 'vitest'
import { loadSandbox } from 'game/sandboxStorage'
import SandboxSection from './SandboxSection'

vi.mock('game/sandboxStorage', () => ({ loadSandbox: vi.fn() }))

afterEach(() => vi.clearAllMocks())

const show = changeSandbox => render(<ThemeProvider mode="dark">
  <SandboxSection changeSandbox={changeSandbox} slotId="0" />
</ThemeProvider>)

it('announces loading and an unavailable save without showing a create or purchase action', async () => {
  loadSandbox.mockRejectedValueOnce(new Error('Unavailable'))
  show(vi.fn())
  expect(screen.getByRole('status')).toHaveTextContent('Checking Sandbox…')
  expect(await screen.findByText('Sandbox is unavailable right now.')).toHaveAttribute('role', 'status')
  expect(screen.queryByRole('button', { name: 'Create Sandbox' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Buy Sandbox' })).not.toBeInTheDocument()
})

it('reports a rejected open and lets the player retry', async () => {
  loadSandbox.mockResolvedValueOnce(null)
  const changeSandbox = vi.fn().mockRejectedValueOnce(new Error('Unavailable'))
  show(changeSandbox)
  const create = await screen.findByRole('button', { name: 'Create Sandbox' })
  await userEvent.click(create)
  expect(screen.getByRole('status')).toHaveTextContent('Could not open Sandbox.')
  expect(create).toBeEnabled()
  expect(changeSandbox).toHaveBeenCalledOnce()
  expect(changeSandbox).toHaveBeenCalledWith('fork')
})
