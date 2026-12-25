import { groupForPage, NAV_GROUPS, NAV_UTILITIES, nextGroupPage, visibleNavGroups } from './groups'

describe('compact navigation', () => {
  it('shows no locked groups or subtabs on a new save', () => {
    const groups = visibleNavGroups(new Set(['foundry', 'achievements', 'milestones', 'stats', 'settings', 'info']))
    expect(groups.map(g => g.id)).toEqual(['game', 'progress'])
    expect(groups[0].pages.map(p => p.id)).toEqual(['foundry'])
    expect(groups[1].pages.map(p => p.id)).toEqual(['achievements', 'milestones', 'stats'])
  })

  it('maps every page to precisely one group or utility and separates competitive play', () => {
    const ids = NAV_GROUPS.flatMap(group => group.pages.map(p => p.id)).concat(NAV_UTILITIES.map(p => p.id))
    expect(new Set(ids).size).toBe(ids.length)
    expect(visibleNavGroups(new Set(ids)).map(g => g.label)).toEqual(['Systems', 'Firmware', 'Challenges', 'Progress', 'Arena'])
    expect(groupForPage('dev')).toBeUndefined()
    expect(groupForPage('settings')).toBeUndefined()
    expect(groupForPage('darkweb').id).toBe('progress')
    expect(groupForPage('minute')).toMatchObject({ id: 'arena', prominent: true })
    expect(groupForPage('arena').id).toBe('challenges')
  })

  it('shares the Systems progression across native and web', () => {
    const groups = visibleNavGroups(new Set(NAV_GROUPS.flatMap(group => group.pages.map(page => page.id))))
    expect(groups[0].pages.map(page => page.id)).toEqual(['foundry', 'boosters', 'game', 'compute', 'hyperscale'])
    expect(groupForPage('boosters', groups).id).toBe('game')
    expect(nextGroupPage(groups[0], 'settings')).toBe('foundry')
    expect(groupForPage('perks', groups).id).toBe('perks')
  })

  it('restores the last unlocked subtab, and reselect cycles with wraparound', () => {
    const [group] = visibleNavGroups(new Set(['foundry', 'game', 'compute']))
    expect(nextGroupPage(group, 'settings', 'compute')).toBe('compute')
    expect(nextGroupPage(group, 'settings', 'boosters')).toBe('foundry')
    expect(nextGroupPage(group, 'game', 'game')).toBe('compute')
    expect(nextGroupPage(group, 'compute', 'compute')).toBe('foundry')
  })

  it('continues to open Sprints first if available, and falls back to Factory Challenges', () => {
    expect(nextGroupPage(visibleNavGroups(new Set(['arena', 'challenges']))[0], 'game')).toBe('arena')
    expect(nextGroupPage(visibleNavGroups(new Set(['challenges']))[0], 'game')).toBe('challenges')
  })
})
