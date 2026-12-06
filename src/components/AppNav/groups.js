// Compact destinations share one registry for the native bar and the HTML bar.
// Use short labels in the bar and title overrides for the full page names.
// Page IDs remain unchanged so unlocks, links, guides and pane preferences still work.
export const NAV_GROUPS = [
  { id: 'foundry', label: 'Foundry', ariaLabel: 'open byte foundry', icon: '🔥', pages: [
    { id: 'foundry', label: 'Foundry', title: 'Byte Foundry', icon: '🔥' },
    { id: 'boosters', label: 'Power', icon: '⚡' },
  ] },
  { id: 'game', label: 'Factory', ariaLabel: 'open byte factory', icon: '🏭', pages: [
    { id: 'game', label: 'Factory', title: 'Byte Factory', icon: '🏭' },
    { id: 'compute', label: 'Compute', icon: '🖥️' },
    { id: 'perks', label: 'Upgrades', title: 'Firmware Upgrades', icon: '🔧' },
  ] },
  { id: 'arena', label: 'Arena', initialPage: 'arena', ariaLabel: 'open arena', icon: '🏟️', pages: [
    { id: 'challenges', label: 'Challenges', title: 'Factory Challenges', icon: '🏁' },
    { id: 'arena', label: 'Sprints', icon: '🏆' },
  ] },
  { id: 'progress', label: 'Progress', ariaLabel: 'open progress', icon: '🏅', pages: [
    { id: 'achievements', label: 'Achievements', icon: '⭐' },
    { id: 'milestones', label: 'Milestones', icon: '🚩' },
    { id: 'stats', label: 'Stats', title: 'Game Statistics', icon: '📊' },
    { id: 'darkweb', label: 'Dark web', icon: '🧅' },
  ] },
  { id: 'settings', label: 'Settings', ariaLabel: 'open settings', icon: '⚙️', pages: [
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'info', label: 'Manual', icon: '📖' },
    { id: 'dev', label: 'Dev Mode', icon: '🧪' },
  ] },
]

export const groupForPage = page => NAV_GROUPS.find(group => group.pages.some(tab => tab.id === page))

export const visibleNavGroups = available => NAV_GROUPS
  .map(group => ({ ...group, pages: group.pages.filter(tab => available.has(tab.id)) }))
  .filter(group => group.pages.length > 0)

export const nextGroupPage = (group, currentPage, remembered) => {
  const current = group.pages.findIndex(tab => tab.id === currentPage)
  if (current !== -1) return group.pages[(current + 1) % group.pages.length]?.id
  return group.pages.find(tab => tab.id === remembered)?.id
    ?? group.pages.find(tab => tab.id === group.initialPage)?.id
    ?? group.pages[0]?.id
}
