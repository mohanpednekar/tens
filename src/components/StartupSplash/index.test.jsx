import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ThemeProvider } from 'theme'
import StartupSplash from './index'

test('the splash renders the ten wide beveled glass bars from the teaser’s end card', () => {
  const { container } = render(<ThemeProvider mode="dark"><StartupSplash message="Checking iCloud progress…" /></ThemeProvider>)
  expect(screen.getByRole('heading', { name: 'TENS' })).toBeVisible()
  const bars = [...container.querySelectorAll('svg path.glass-bar')]
  expect(bars).toHaveLength(10)
  expect(bars.map(bar => 162 - Number(bar.getAttribute('d').split(' ')[2]))).toEqual([44, 54, 63, 72, 83, 97, 114, 132, 148, 162])
  expect(bars[0]).toHaveAttribute('fill', '#4a5483')
  expect(bars[9]).toHaveAttribute('stroke', '#aba6df')
})
