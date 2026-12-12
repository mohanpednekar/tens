import { groupForPage, NAV_GROUPS, nextGroupPage, visibleNavGroups } from './groups'

describe('compact navigation', () => {
  it('shows no locked groups or subtabs on a new save', () => {
    const groups = visibleNavGroups(new Set(['foundry', 'achievements', 'milestones', 'stats', 'settings', 'info']))
    expect(groups.map(g => g.id)).toEqual(['foundry', 'progress', 'settings'])
    expect(groups[0].pages.map(p => p.id)).toEqual(['foundry'])
    expect(groups[1].pages.map(p => p.id)).toEqual(['achievements', 'milestones', 'stats'])
  })

  it('maps each eligible page to one of five persistent IDs', () => {
    const ids = NAV_GROUPS.flatMap(group => group.pages.map(p => p.id))
    expect(new Set(ids).size).toEqual(ids.length)
    expect(visibleNavGroups(new Set(ids)).map(g => g.id)).toEqual(['foundry', 'game', 'arena', 'progress', 'settings'])
    expect(groupForPage('dev').id).toBe('settings')
    expect(groupForPage('darkweb').id).toBe('progress')
  })

  it('places Firmware fourth on iPhone, with no lost or duplicate destinations', () => {
    const pages = NAV_GROUPS.flatMap(group => group.pages.map(page => page.id))
    const groups = visibleNavGroups(new Set(pages), { iPhone: true })
    expect(groups.filter(g => !g.placement).map(g => g.label)).toEqual(['Data', 'Systems', 'Arena', 'Firmware'])
    expect(groups.filter(g => g.placement === 'shortcut').map(g => g.label)).toEqual(['Progress', 'Tools'])
    expect(groups.flatMap(g => g.pages.map(p => p.id)).sort()).toEqual(pages.sort())
    expect(groupForPage('perks', groups).id).toBe('perks')
    expect(groupForPage('game', groups).pages.map(p => p.id)).toEqual(['game', 'compute'])
  })

  it('does not add locked iPhone tabs or tease Firmware from Factory', () => {
    const groups = visibleNavGroups(new Set(['foundry', 'game', 'achievements', 'settings']), { iPhone: true })
    expect(groups.filter(g => !g.placement).map(g => g.id)).toEqual(['foundry', 'game'])
    expect(groupForPage('perks', groups)).toBeUndefined()
    expect(nextGroupPage(groupForPage('game', groups), 'game')).toBe('game')
  })

  it('restores the last unlocked subtab, and reselect cycles with wraparound', () => {
    const [group] = visibleNavGroups(new Set(['game', 'perks']))
    expect(nextGroupPage(group, 'settings', 'perks')).toBe('perks')
    expect(nextGroupPage(group, 'settings', 'compute')).toBe('game')
    expect(nextGroupPage(group, 'game', 'game')).toBe('perks')
    expect(nextGroupPage(group, 'perks', 'perks')).toBe('game')
  })

  it('continues to open Sprints first if available, and falls back to Challenges', () => {
    expect(nextGroupPage(visibleNavGroups(new Set(['arena', 'challenges']))[0], 'game')).toBe('arena')
    expect(nextGroupPage(visibleNavGroups(new Set(['challenges']))[0], 'game')).toBe('challenges')
  })
})
