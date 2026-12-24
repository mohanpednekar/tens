import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import OnlineAccountSection from './OnlineAccountSection'

describe('online account slot label', () => {
  it('uses the confirmed account label and saves only through the actual account operation', async () => {
    const status = { names: { '0': 'Original' } }
    let resolve
    const pending = new Promise(r => { resolve = r })
    const account = { refresh: vi.fn(async () => ({ ok: true, status })), renameSlot: vi.fn(() => pending) }
    render(<ThemeProvider mode="dark"><OnlineAccountSection account={account} slotId="0" /></ThemeProvider>)
    const input = await screen.findByRole('textbox', { name: 'Game name' })
    expect(input).toHaveValue('Original')
    expect(screen.getByRole('group', { name: 'Original' })).toHaveTextContent('Active')
    expect(screen.getByRole('group', { name: 'Game 2' })).toHaveTextContent('Locked')
    expect(screen.getByRole('group', { name: 'Game 3' })).toHaveTextContent('Locked')
    expect(screen.queryByRole('button', { name: /switch|play|unlock/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Save' })).not.toBeInTheDocument()
    fireEvent.change(input, { target: { value: 'New name' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(account.renameSlot).toHaveBeenCalledWith('0', 'New name')
    expect(input).toBeDisabled()
    expect(await screen.findByText('Saving…')).toBeVisible()
    await act(async () => resolve({ ok: true, status: { names: { '0': 'New name' } } }))
    expect(input).toHaveValue('New name')
    expect(screen.queryByRole('button', { name: 'Save' })).not.toBeInTheDocument()
  })
})
