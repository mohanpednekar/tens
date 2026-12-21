// Shared engine primitives (issue #1212). Leaf module — imports nothing from engine.js.
import { TIER_DEFINITIONS } from '../layers.js'

export const clampNonNegative = value => Math.max(0, Number.isFinite(value) ? value : 0)

// The last tier's own id, read structurally (not hardcoded) so this stays correct if
// TIER_DEFINITIONS ever grows a new final entry — used by the last-tier XP tickspeed mechanic
// (see isLastTierTickspeedXpUnlocked/getEffectiveTierTickSpeedSeconds/buyTickspeedMultiplier/
// consumeXpForLastTierTickspeed below).
export const getLastTierId = () => TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id

// Tolerance nudge for tierProductionAccumulators' tickspeed-crossing check (see tickGame) —
// absorbs floating-point drift from repeatedly summing a fractional elapsedSeconds (e.g. the
// live 10Hz tick loop's 0.1-per-call). Far smaller than any real tick granularity, so it never
// affects actual timing.
export const TICK_ACCUMULATION_EPSILON = 1e-9
