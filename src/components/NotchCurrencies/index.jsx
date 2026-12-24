import styled from 'styled-components'
import { formatAmount } from 'game/engine/format'
import { BITS_PER_BYTE, MONEY_ID } from 'game/layers'

const Strip = styled.div`
  align-items: center;
  background: transparent;
  color: ${({ theme }) => theme.color.text};
  display: grid;
  grid-template-columns: minmax(0, 1fr) ${({ $gap }) => $gap}px minmax(0, 1fr);
  height: ${({ $height }) => $height}px;
  inset: 0 0 auto;
  pointer-events: none;
  position: fixed;
  z-index: 925;
`

const Shoulder = styled.div`
  color: ${({ $points, theme }) => $points ? theme.color.warn : theme.color.text};
  font: 700 0.75rem/1.15 ${({ theme }) => theme.font.mono};
  grid-column: ${({ $right }) => $right ? 3 : 1};
  min-width: 0;
  padding-inline: 2px;
  text-align: center;
  /* Keep scrolled content behind the HUD, but outline the glyphs for contrast. */
  text-shadow: 0 0 2px ${({ theme }) => theme.color.page}, 0 0 4px ${({ theme }) => theme.color.page};

  .compact {
    display: none;
  }

  /* A 320px screen with a 215px notch has roughly 50px per shoulder. Preserve the unit
     and the order of magnitude there, with extra precision in the accessible label. */
  @media (max-width: ${({ $gap }) => $gap + 176}px) {
    .full { display: none; }
    .compact { display: block; }
    font-size: 0.6875rem;
  }
`

export const getShoulderCurrencies = state => {
  const kernels = state.eons?.balance ?? 0
  const hasKernels = (state.era?.count ?? 0) >= 1 || kernels > 0
  const points = state.purge?.points ?? 0
  const hasPoints = hasKernels || (state.purge?.count ?? 0) >= 1 || points > 0
  const pp = { id: 'pp', label: 'Purge Points', unit: 'PP', amount: points }
  if (hasKernels) return [pp, { id: 'kernels', label: 'Kernels', unit: '⏻', amount: kernels }]
  return [
    { id: 'bytes', label: 'Factory Bytes', unit: 'B', amount: Math.floor((state.resources?.[MONEY_ID] ?? 0) / BITS_PER_BYTE) },
    ...(hasPoints ? [pp] : []),
  ]
}

export default function NotchCurrencies({ state, shoulders }) {
  if (!shoulders) return null

  return (
    <Strip aria-label="Currency balances" role="group" $gap={shoulders.gap} $height={shoulders.height}>
      {getShoulderCurrencies(state).map(({ id, label, unit, amount }, index) => {
        const formatted = formatAmount(amount)
        const compact = formatted.replace(/\.\d+e/, 'e')
        return (
          <Shoulder key={id} aria-label={`${label}: ${formatted}`} role="group" $right={index === 1} $points={id === 'pp'} $gap={shoulders.gap}>
            <span aria-hidden="true" className="full">{formatted} {unit}</span>
            <span aria-hidden="true" className="compact">{compact}<br />{unit}</span>
          </Shoulder>
        )
      })}
    </Strip>
  )
}
