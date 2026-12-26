import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { saveSandbox, writeSandboxSession } from './sandboxStorage'
import { clearAllSaveProgress, clearSaveSlot, completeDummySupporterPurchase, getActiveSlotId, isSupporterUnlocked, listSaveSlots, loadGameState, loadSavesMeta, redeemSupporterUnlockCode, renameSaveSlot, saveGameState, setActiveSaveSlot } from './storage'
import { useIncrementalGame } from './useIncrementalGame'
import { ThemeProvider } from 'theme'
import SettingsPage, { StylePicker } from 'pages/SettingsPage'
import AchievementToasts from 'components/AchievementToasts'

vi.mock('services/config', async importOriginal => ({
  ...await importOriginal(),
  IS_NATIVE_BUILD: false,
  IAP_ENABLED: false,
  HIDE_PAID_THEMES: true,
  DARK_WEB_ENABLED: false,
  SANDBOX_ENABLED: false,
  SUPPORTER_REDEMPTION_ENABLED: false,
}))

beforeEach(() => localStorage.clear())

it('public Beta only shows the three free styles and no paid or Sandbox controls', () => {
  render(<ThemeProvider mode="dark">
    <SettingsPage game={{ state: createInitialGameState(), actions: {} }} />
    <StylePicker value="tens" />
  </ThemeProvider>)
  expect(screen.queryByRole('button', { name: 'Tens Labs settings' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Supporter settings' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Restore purchases' })).not.toBeInTheDocument()
  expect(screen.getAllByRole('button', { name: /^use .* style$/i }).map(button => button.getAttribute('aria-label')))
    .toEqual(['use Tens style', 'use Classic style', 'use High Contrast style'])
})

it('a previous private Sandbox and return marker stay unchanged and cannot re-enter public Beta', async () => {
  const state = createInitialGameState()
  saveGameState({ ...state, resources: { ...state.resources, base: 1234 } })
  await saveSandbox('0', 'previous-sandbox', { ...state, resources: { ...state.resources, base: 9876 } },
    { buyMaxMode: false, buyUnitMode: false }, 'fork')
  writeSandboxSession({ slotId: '0', sandboxId: 'previous-sandbox', lastSeenAt: Date.now() })
  const sandbox = localStorage.getItem('tens_player_sandbox_0')
  const marker = localStorage.getItem('tens_sandbox_session')
  expect(sandbox).not.toBeNull()
  const hook = renderHook(useIncrementalGame)
  expect(hook.result.current.sandboxActive).toBe(false)
  expect(hook.result.current.restoringSandbox).toBe(false)
  await act(async () => {
    expect(await hook.result.current.changeSandbox('resume')).toEqual({ ok: false, reason: 'unavailable' })
    expect(await hook.result.current.changeSandbox('fork')).toEqual({ ok: false, reason: 'unavailable' })
  })
  expect(redeemSupporterUnlockCode('TENS-SUPPORT')).toEqual({ ok: false, reason: 'unavailable' })
  expect(loadSavesMeta().supporterUnlocked).toBe(false)
  hook.unmount()
  expect(localStorage.getItem('tens_player_sandbox_0')).toBe(sandbox)
  expect(localStorage.getItem('tens_sandbox_session')).toBe(marker)
  expect(loadGameState().resources.base).toBe(1234)
})

it('public Beta keeps ordinary achievement feedback but never presents a Dark Web secret', () => {
  const baseline = { epoch: 0, earned: {} }
  const mk = earned => ({ achievements: { earned, counters: {} } })
  const ui = state => <ThemeProvider mode="dark"><AchievementToasts baseline={baseline} state={state} /></ThemeProvider>
  const earned = { rtfm: true, helloWorld: true }
  const { rerender } = render(ui(mk({})))
  rerender(ui(mk(earned)))
  expect(screen.getByText('Achievement unlocked')).toBeInTheDocument()
  expect(screen.queryByText('🕵️ Secret unlocked')).not.toBeInTheDocument()
  expect(screen.queryByText('RTFM')).not.toBeInTheDocument()
  expect(earned).toEqual({ rtfm: true, helloWorld: true })
})

it('stale placeholder grants never expose paid extras or destroy inaccessible saves', () => {
  localStorage.setItem('tens_saves_meta', JSON.stringify({
    supporterUnlocked: true, supporterSource: 'code', activeSlotId: '2',
    slots: [{ id: '0', name: 'First' }, { id: '1', name: 'Second' }, { id: '2', name: 'Third' }],
  }))
  const before = loadSavesMeta()
  expect(before.supporterUnlocked).toBe(true)
  expect(before.unlockedSlotCount).toBe(3)
  expect(before.activeSlotId).toBe('2')
  expect(redeemSupporterUnlockCode('TENS-SUPPORT')).toEqual({ ok: false, reason: 'unavailable' })
  const state = createInitialGameState()
  for (const [slot, base] of [['0', 100], ['1', 200], ['2', 300]]) {
    saveGameState({ ...state, resources: { ...state.resources, base } }, slot)
  }
  const saved = ['tens_game_state', 'tens_slot_1_state', 'tens_slot_2_state'].map(key => [key, localStorage.getItem(key)])
  expect(isSupporterUnlocked()).toBe(false)
  expect(listSaveSlots()).toEqual([{ id: '2', name: 'Third', unlocked: true, isActive: true, isEmpty: false }])
  expect(getActiveSlotId()).toBe('2')
  expect(loadGameState().resources.base).toBe(300)
  expect(setActiveSaveSlot('0')).toEqual({ ok: false, reason: 'locked' })
  expect(clearSaveSlot('1')).toEqual({ ok: false, reason: 'locked' })
  expect(renameSaveSlot('0', 'Lost')).toEqual({ ok: false, reason: 'locked' })
  expect(clearAllSaveProgress()).toEqual({ ok: false, reason: 'unavailable' })
  expect(completeDummySupporterPurchase()).toEqual({ ok: false, reason: 'unavailable' })
  expect(loadSavesMeta()).toEqual(before)
  for (const [key, contents] of saved) expect(localStorage.getItem(key)).toBe(contents)

  const hook = renderHook(useIncrementalGame)
  expect(hook.result.current.supporterUnlocked).toBe(false)
  expect(hook.result.current.saveSlots).toHaveLength(1)
  expect(hook.result.current.opsSamples).toEqual([])
  render(<ThemeProvider mode="dark">
    <SettingsPage game={{ ...hook.result.current, state: {
      ...hook.result.current.state,
      intro: { ...hook.result.current.state.intro, mainGameUnlocked: true },
      era: { ...hook.result.current.state.era, count: 1 },
    } }} />
  </ThemeProvider>)
  expect(screen.queryByRole('button', { name: 'System log settings' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Task Manager settings' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Supporter settings' })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Game slots settings' }))
  expect(screen.getByRole('button', { name: 'clear Third' })).toBeVisible()
  expect(screen.queryByRole('button', { name: 'clear First' })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Reset & erase… settings' }))
  expect(screen.getByRole('button', { name: 'Reset game' })).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Erase all game progress' })).not.toBeInTheDocument()
  hook.unmount()
  // Normal current-game clear is still permitted without touching hidden slots.
  expect(clearSaveSlot('2')).toMatchObject({ ok: true, clearedActive: true })
  expect(localStorage.getItem('tens_slot_2_state')).toBeNull()
  for (const [key, contents] of saved.slice(0, 2)) expect(localStorage.getItem(key)).toBe(contents)
  expect(loadSavesMeta()).toEqual(before)
})
