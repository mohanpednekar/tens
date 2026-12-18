import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'theme'
import { RESET_CONFIRMATION_KEY } from 'game/resetConfirmation'
import { useResetConfirmation } from './index'

function SettingsReset({ purge, onRestart }) {
  const { requestReset, dialog } = useResetConfirmation(`settings:${purge}`)
  return <>
    <button type="button" onClick={() => requestReset({
      key: 'restart', title: 'Restart current Purge?', confirmLabel: 'Restart Purge',
      gain: ['A fresh run', 'No PP'], lose: ['Factory progress', 'Tier levels'], keep: ['Foundry'], run: onRestart,
    })}>Restart current Purge</button>
    {dialog}
  </>
}

test('an auto-advanced run cannot be restarted by the old dialog', async () => {
  localStorage.removeItem(RESET_CONFIRMATION_KEY)
  const user = userEvent.setup()
  const onRestart = vi.fn()
  const ui = purge => <ThemeProvider><SettingsReset purge={purge} onRestart={onRestart} /></ThemeProvider>
  const { rerender } = render(ui(3))
  await user.click(screen.getByRole('button', { name: 'Restart current Purge', exact: true }))
  const dialog = screen.getByRole('dialog', { name: 'Restart current Purge?' })
  expect(within(dialog).getByRole('button', { name: 'Restart Purge' })).toBeVisible()
  expect(within(within(dialog).getByRole('list', { name: 'Gain' })).getAllByRole('listitem').map(item => item.textContent))
    .toEqual(['A fresh run', 'No PP'])
  expect(within(dialog).getByText('You will see this confirmation only 9 more times.').nextElementSibling)
    .toHaveTextContent(/^Please read carefully$/)
  expect(within(within(dialog).getByRole('list', { name: 'Keep' })).getByRole('listitem')).toHaveTextContent('Foundry')
  expect(within(within(dialog).getByRole('list', { name: 'Lose' })).getAllByRole('listitem').map(item => item.textContent))
    .toEqual(['Factory progress', 'Tier levels'])

  rerender(ui(4))
  expect(dialog).not.toBeInTheDocument()
  expect(onRestart).not.toHaveBeenCalled()

  await user.click(screen.getByRole('button', { name: 'Restart current Purge', exact: true }))
  await user.click(within(screen.getByRole('dialog', { name: 'Restart current Purge?' })).getByRole('button', { name: 'Restart Purge' }))
  expect(onRestart).toHaveBeenCalledOnce()
})
