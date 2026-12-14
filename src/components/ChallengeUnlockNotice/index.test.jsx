import { act, fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import ChallengeUnlockNotice, { useChallengeUnlocks } from './index.jsx'

const old = ['F1']

const Harness = ({ current, epoch = 'one', baseline = old, eligible = true, onOpen }) => {
  const unlocks = useChallengeUnlocks(epoch, baseline, current)
  return <ThemeProvider mode="dark">
    <ChallengeUnlockNotice ids={unlocks.ids} eligible={eligible} bottomClearance="0px"
      onOpen={() => { unlocks.dismiss(); onOpen?.() }} onDismiss={unlocks.dismiss} />
  </ThemeProvider>
}

it('groups newly available challenges, with no pop-up for saves that already had them', () => {
  const open = vi.fn()
  const ui = render(<Harness current={['F1']} onOpen={open} />)
  expect(screen.queryByRole('button', { name: 'View Challenges' })).toBeNull()
  ui.rerender(<Harness current={['F1', 'F2', 'F3']} onOpen={open} />)
  expect(screen.getByRole('status')).toHaveTextContent('2 Factory Challenges unlocked')
  expect(screen.getByRole('status')).not.toHaveTextContent('Half Duplex')
  expect(screen.queryByRole('dialog')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'View Challenges' }))
  expect(open).toHaveBeenCalledOnce()
  ui.rerender(<Harness current={['F1', 'F2', 'F3']} onOpen={open} />)
  expect(screen.queryByRole('button', { name: 'View Challenges' })).toBeNull()
})

it('queues an away-time unlock until the visible screen is clear and drops a previous slot’s notice', async () => {
  const dialog = document.createElement('div')
  dialog.setAttribute('aria-modal', 'true')
  document.body.append(dialog)
  try {
    const ui = render(<Harness current={['F1', 'F2']} />)
    expect(screen.queryByRole('button', { name: 'View Challenges' })).toBeNull()
    await act(async () => { dialog.remove() })
    expect(screen.getByRole('status')).toHaveTextContent('Write Lock')
    ui.rerender(<Harness current={['F1']} epoch="other" />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  } finally { dialog.remove() }
})
