// When each Manual section appears (null = from the start). Conditions use engine.js
// `isAchievementConditionMet`; per-cycle facts are OR-ed with the earned achievement that records them, so a
// topic never disappears again after a Purge or Reformat.
export const MANUAL_SECTION_REVEALS = {
  'overview section': null,
  'byte foundry section': null,
  'sleep mode section': null,
  'milestones section': { kind: 'googolReached' },
  'storage section': { kind: 'storageUnlocked' },
  'scale up section': { kind: 'scaleUpRevealed' },
  'accelerate section': { kind: 'anyOf', conditions: [{ kind: 'tierPurchased', tierId: 'tier01' }, { kind: 'achievementEarned', id: 'tier01Bought' }, { kind: 'lifetimePurges', min: 1 }] },
  'overclock section': { kind: 'anyOf', conditions: [{ kind: 'tierPurchased', tierId: 'tier10' }, { kind: 'achievementEarned', id: 'tier10Bought' }] },
  'power section': { kind: 'anyOf', conditions: [{ kind: 'powerPageUnlocked' }, { kind: 'achievementEarned', id: 'powerUser' }] },
  'prestige section': { kind: 'googolReached' },
  'prestige ladder section': { kind: 'googolReached' },
  'factory challenges section': { kind: 'challengesPageUnlocked' },
  'tier autobuyers section': { kind: 'lifetimePurges', min: 1 },
  'compute flops section': { kind: 'computeFlopsPageUnlocked' },
  'reboot section': { kind: 'rebootReached' },
  'achievements section': { kind: 'storageUnlocked' },
}
