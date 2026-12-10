// Shared glyphs for repeated UI concepts, so one concept always wears the same icon.
// Price tag (U+1F3F7 + VS16 so it renders as an emoji everywhere) marks any cost the player pays.
export const COST_ICON = '\u{1F3F7}️'

// Same order as COMPUTE_TIER_LABELS (Cell → Fusion). Power and the matching Data Lake
// use the same glyph for an entity, no matter which Boost preset it funds.
export const POWER_ENTITY_ICONS = Object.freeze([
  '⬡', '🔗', '🧩', '🕸️', '▦', '🧵', '☁️', '🏢', '🖥️', '👑',
])
