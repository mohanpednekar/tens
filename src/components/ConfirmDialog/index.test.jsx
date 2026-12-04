import { fireEvent, render, screen } from '@testing-library/react'
import ConfirmDialog, { CONFIRM_CANCELLED_EVENT } from 'components/ConfirmDialog'
import { ThemeProvider } from 'theme'

describe('ConfirmDialog cancel announcements', () => {
  test.each([
    ['the Cancel button', () => fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))],
    ['Escape', () => fireEvent.keyDown(window, { key: 'Escape' })],
    ['a backdrop tap', () => fireEvent.click(screen.getByRole('dialog'))],
  ])('%s cancels and announces the cancellation', (_, cancel) => {
    const onCancel = vi.fn()
    const announced = vi.fn()
    window.addEventListener(CONFIRM_CANCELLED_EVENT, announced)
    render(<ThemeProvider mode="dark"><ConfirmDialog onCancel={onCancel} onConfirm={() => {}} open title="Sure?">Body</ConfirmDialog></ThemeProvider>)
    try {
      cancel()
    } finally {
      window.removeEventListener(CONFIRM_CANCELLED_EVENT, announced)
    }
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(announced).toHaveBeenCalledTimes(1)
  })
})
