// Buyable Firmware tracks, expressed as levels so old saves default to stock tuning.
export const FACTORY_TUNING = {
  scaleUp: { startCost: 10, maxLevel: 6 },
  overclock: { startCost: 50, maxLevel: 10 },
}

export const normalizeFactoryTuningLevel = (key, stored) => {
  const maximum = Object.hasOwn(FACTORY_TUNING, key) ? FACTORY_TUNING[key].maxLevel : 0
  return Number.isFinite(stored) ? Math.max(0, Math.min(maximum, Math.floor(stored))) : 0
}

export const getFactoryTuningLevel = (state, key) => normalizeFactoryTuningLevel(key, state?.factoryTuning?.[key])

export const getFactoryTuningCost = (state, key) => {
  if (!Object.hasOwn(FACTORY_TUNING, key)) return null
  const track = FACTORY_TUNING[key]
  const level = getFactoryTuningLevel(state, key)
  return level < track.maxLevel ? track.startCost * 10 ** level : null
}

export const normalizeFactoryTuning = state => ({
  scaleUp: getFactoryTuningLevel(state, 'scaleUp'),
  overclock: getFactoryTuningLevel(state, 'overclock'),
})
