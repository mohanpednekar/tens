import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ThemeProvider } from 'theme'
import { RISING_TEN_HEIGHTS } from 'theme/risingTen'
import StartupSplash from './index'

test('the resting splash silhouette matches all ten trailer bars on one baseline', () => {
  const { container } = render(<ThemeProvider mode="dark"><StartupSplash message="Checking iCloud progress…" /></ThemeProvider>)
  expect(screen.getByRole('heading', { name: 'TENS' })).toBeVisible()
  const bars = [...container.querySelectorAll('svg rect')]
  expect(bars).toHaveLength(10)
  const maxHeight = Number(bars.at(-1).getAttribute('height'))
  for (const [index, bar] of bars.entries()) {
    const height = Number(bar.getAttribute('height'))
    expect(height / maxHeight).toBeCloseTo(RISING_TEN_HEIGHTS[index] / RISING_TEN_HEIGHTS.at(-1), 10)
    expect(Number(bar.getAttribute('y')) + height).toBeCloseTo(maxHeight, 10)
  }
})
