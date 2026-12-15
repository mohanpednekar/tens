// Compact destinations share one registry for the native bar and the HTML bar.
// Group labels and icons stay fixed in the bar; page metadata belongs to the heading.
// Page IDs remain unchanged so unlocks, links, guides and pane preferences still work.
export const NAV_GROUPS = [
  { id: 'foundry', label: 'Data', ariaLabel: 'open data', icon: '🔥', pages: [
    { id: 'foundry', label: 'Foundry', title: 'Byte Foundry', icon: '🔥' },
    { id: 'boosters', label: 'Power', icon: '⚡' },
  ] },
  { id: 'game', label: 'Systems', ariaLabel: 'open systems', icon: '🏭', pages: [
    { id: 'game', label: 'Factory', title: 'Byte Factory', icon: '🏭' },
    { id: 'compute', label: 'Compute', icon: '🖥️' },
    { id: 'hyperscale', label: 'Hyperscale', icon: '☁' },
    { id: 'perks', label: 'Upgrades', title: 'Firmware Upgrades', icon: '🔧' },
  ] },
  { id: 'arena', label: 'Arena', initialPage: 'arena', ariaLabel: 'open arena', icon: '🏟️', pages: [
    { id: 'challenges', label: 'Challenges', title: 'Factory Challenges', icon: '🏁' },
    { id: 'arena', label: 'Sprints', icon: '🏆' },
    { id: 'minute', label: 'Min It', title: 'Min It', icon: '⏱' },
  ] },
  { id: 'progress', label: 'Progress', ariaLabel: 'open progress', icon: '🏅', pages: [
    { id: 'achievements', label: 'Achievements', icon: '⭐' },
    { id: 'milestones', label: 'Milestones', icon: '🚩' },
    { id: 'stats', label: 'Stats', title: 'Game Statistics', icon: '📊' },
    { id: 'darkweb', label: 'Dark web', icon: '🧅' },
  ] },
  { id: 'settings', label: 'Tools', ariaLabel: 'open tools', icon: '⚙️', pages: [
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'info', label: 'Manual', icon: '📖' },
    { id: 'dev', label: 'Dev Mode', icon: '🧪' },
  ] },
]

const [data, systems, arena, progress, tools] = NAV_GROUPS
export const IOS_NAV_GROUPS = [
  { ...systems, initialPage: 'foundry', pages: [data.pages[0], ...systems.pages.filter(page => page.id !== 'perks')] },
  { id: 'perks', label: 'Firmware', ariaLabel: 'open firmware', icon: '🔧', pages: [systems.pages.find(page => page.id === 'perks')] },
  arena, progress, tools,
]

export const groupForPage = (page, groups = NAV_GROUPS) => groups.find(group => group.pages.some(tab => tab.id === page))

export const visibleNavGroups = (available, groups = NAV_GROUPS) => groups
  .map(group => ({ ...group, pages: group.pages.filter(tab => available.has(tab.id)) }))
  .filter(group => group.pages.length > 0)

export const nextGroupPage = (group, currentPage, remembered) => {
  const current = group.pages.findIndex(tab => tab.id === currentPage)
  if (current !== -1) return group.pages[(current + 1) % group.pages.length]?.id
  return group.pages.find(tab => tab.id === remembered)?.id
    ?? group.pages.find(tab => tab.id === group.initialPage)?.id
    ?? group.pages[0]?.id
}
