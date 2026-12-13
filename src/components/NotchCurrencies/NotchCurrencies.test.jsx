import { getShoulderCurrencies } from '.'
import { createInitialGameState } from 'game/engine'
import { MONEY_ID } from 'game/layers'

describe('ranked shoulder currencies', () => {
  const start = createInitialGameState()
  const initial = { ...start, resources: { ...start.resources, [MONEY_ID]: 17 } }

  test('only Factory Bytes until the first Purge', () => {
    expect(getShoulderCurrencies(initial)).toEqual([
      { id: 'bytes', label: 'Factory Bytes', unit: 'B', amount: 2 },
    ])
  })

  test('PP still ranks above Bytes when all points were spent', () => {
    const state = { ...initial, purge: { count: 1, points: 0 } }
    expect(getShoulderCurrencies(state).map(({ id, amount }) => [id, amount])).toEqual([
      ['bytes', 2], ['pp', 0],
    ])
  })

  test('Kernels do not disappear when spent and PP stays visible after a Reboot', () => {
    const state = { ...initial, era: { count: 1 }, eons: { balance: 0 } }
    expect(getShoulderCurrencies(state).map(({ id, amount }) => [id, amount])).toEqual([
      ['pp', 0], ['kernels', 0],
    ])
  })
})
