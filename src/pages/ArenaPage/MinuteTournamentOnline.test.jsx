import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { webcrypto } from 'node:crypto'
import { ThemeProvider } from 'theme'
import MinuteTournament from './MinuteTournament'
import { createMinuteSession } from 'services/minuteMatch/session'

const transportFactory = vi.hoisted(() => vi.fn())
vi.mock('services/minuteMatch', async importOriginal => ({
  ...await importOriginal(), minuteFriendsAvailable: true, createMinuteTransport: transportFactory,
}))

const day = Date.UTC(2026, 11, 24, 12)
const status = used => ({ minute: { practiceUsed: used, balance: 1, observedAt: day, nextAt: day + 3_600_000 } })
const scope = { accountToken: 'a', playerToken: 'p', writer: 'w', writerEpoch: 1 }
const tick = async ms => { await act(async () => { await vi.advanceTimersByTimeAsync(ms) }) }
beforeEach(() => {
  vi.stubGlobal('crypto', webcrypto)
  vi.useFakeTimers({ toFake: ['Date', 'performance', 'setInterval', 'clearInterval'] })
  vi.setSystemTime(day)
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  localStorage.setItem('tens_min_it_intro', 'played')
  localStorage.setItem('tens:minute:attempt-bank:v1', 'unchanged')
})
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); localStorage.clear() })

it('uses the confirmed account free round, preserves a full minute and never writes the legacy bank', async () => {
  let resolveDebit
  let used = false
  const account = {
    refresh: vi.fn(async () => ({ ok: true, status: status(used) })),
    spendFreePractice: vi.fn(() => new Promise(resolve => { resolveDebit = value => { used = true; resolve(value) } })),
  }
  render(<ThemeProvider mode="dark"><MinuteTournament allowBots onlineAccount={account} onlineSession={{ scope: () => scope }} /></ThemeProvider>)
  await act(async () => {})
  fireEvent.click(screen.getByRole('button', { name: 'Play free round' }))
  await tick(9000)
  expect(account.spendFreePractice).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Exit countdown' }))
  expect(account.spendFreePractice).not.toHaveBeenCalled()
  await act(async () => {})
  fireEvent.click(screen.getByRole('button', { name: 'Play free round' }))
  await tick(10_000)
  expect(account.spendFreePractice).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('timer', { name: 'Time left' })).toHaveTextContent('1:00')
  const actions = screen.getByRole('group', { name: 'Tournament actions' })
  for (const button of within(actions).getAllByRole('button')) expect(button).toBeDisabled()
  await tick(4_000)
  expect(account.spendFreePractice).toHaveBeenCalledTimes(1)
  await act(async () => resolveDebit({ ok: true, accepted: true, status: status(true) }))
  expect(screen.getByRole('timer', { name: 'Time left' })).toHaveTextContent('1:00')
  expect(within(screen.getByRole('group', { name: 'Tournament actions' })).getAllByRole('button').some(button => !button.disabled)).toBe(true)
  expect(localStorage.getItem('tens_min_it_intro')).toBe('played')
  expect(localStorage.getItem('tens:minute:attempt-bank:v1')).toBe('unchanged')
})

it('never starts a free round for the wrong writer after an acknowledgement', async () => {
  let resolveDebit, current = scope
  const account = {
    refresh: vi.fn(async () => ({ ok: true, status: status(false) })),
    spendFreePractice: vi.fn(() => new Promise(resolve => { resolveDebit = resolve })),
  }
  render(<ThemeProvider mode="dark"><MinuteTournament allowBots onlineAccount={account} onlineSession={{ scope: () => current }} /></ThemeProvider>)
  await act(async () => {})
  fireEvent.click(screen.getByRole('button', { name: 'Play free round' }))
  await tick(10_000)
  current = { ...scope, writerEpoch: 2 }
  await act(async () => resolveDebit({ ok: true, accepted: true, status: status(true) }))
  expect(screen.queryByRole('dialog', { name: 'Active Min It round' })).not.toBeInTheDocument()
  expect(screen.getByText('The online free round could not continue. Reconnect to check your attempts.')).toBeVisible()
  expect(account.spendFreePractice).toHaveBeenCalledTimes(1)
})

it('hosts through the visible Friends lobby, locks all actions until both canonical debits and gives a full minute', async () => {
  let phone, remote, roomCode, hostReceipt, guestReceipt, peer
  const hostRoster = { localPlayerId: 'local-phone', localName: 'You', players: [{ id: 'guest-on-phone', name: 'Friend' }] }
  const guestRoster = { localPlayerId: 'local-guest', localName: 'Friend', players: [{ id: 'phone-on-guest', name: 'You' }] }
  const deliver = (target, from, data) => Promise.resolve().then(() => target()?.onPacket({ from, data }))
  transportFactory.mockReturnValueOnce({
    connect: async opts => { phone = opts; roomCode = opts.partyCode; return hostRoster },
    seal: async () => hostRoster,
    send: ({ data }) => deliver(() => remote, 'phone-on-guest', data),
    leave: async () => {},
  })
  const account = {
    refresh: vi.fn(async () => ({ ok: true, status: status(false) })),
    spendMinuteAttempt: vi.fn(() => new Promise(resolve => { hostReceipt = resolve })),
  }
  render(<ThemeProvider mode="dark"><MinuteTournament allowFriends onlineAccount={account} onlineSession={{ scope: () => scope }} /></ThemeProvider>)
  await act(async () => {})
  fireEvent.click(screen.getByRole('button', { name: 'Host a duel' }))
  await act(async () => {})
  expect(transportFactory).toHaveBeenCalledWith({ canonical: true })
  expect(roomCode).toBeTruthy()
  peer = createMinuteSession({
    transport: {
      connect: async opts => { remote = opts; return guestRoster },
      seal: async () => guestRoster,
      send: ({ data }) => deliver(() => phone, 'guest-on-phone', data),
      leave: async () => {},
    },
    creator: false, kind: 'duel', code: roomCode, canonicalFriends: true,
    commitAttemptAsync: () => new Promise(resolve => { guestReceipt = resolve }), canContinue: () => true,
  })
  try {
    await act(async () => { await peer.connect() })
    await tick(1000)
    expect(screen.getByRole('timer', { name: 'Preparation countdown' })).toBeVisible()
    expect(account.spendMinuteAttempt).not.toHaveBeenCalled()
    await tick(10_000)
    expect(account.spendMinuteAttempt).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Confirming shared attempts…')).toBeVisible()
    expect(screen.getByRole('timer', { name: 'Time left' })).toHaveTextContent('1:00')
    await act(async () => hostReceipt({ ok: true, accepted: true, status: status(false) }))
    await tick(1500)
    const actions = screen.getByRole('group', { name: 'Tournament actions' })
    for (const button of within(actions).getAllByRole('button')) expect(button).toBeDisabled()
    await act(async () => guestReceipt(true))
    await tick(4000)
    expect(screen.getByRole('timer', { name: 'Time left' })).toHaveTextContent('1:00')
    expect(within(screen.getByRole('group', { name: 'Tournament actions' })).getAllByRole('button').some(button => !button.disabled)).toBe(true)
    expect(localStorage.getItem('tens:minute:attempt-bank:v1')).toBe('unchanged')
    expect(account.spendMinuteAttempt).toHaveBeenCalledTimes(1)
  } finally { peer.close() }
})
