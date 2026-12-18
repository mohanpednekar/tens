import {
  COMPUTE_BOOST_PRESETS, COMPUTE_FLOPS_REVEAL_PP, COMPUTE_MERGE_RATIO, INTRO_BYTE_COMBINE_COST,
  OFFLINE_PROGRESS_SPEED_MULTIPLIER, PRESTIGE_SPEED_BONUS_UNLOCK_COST, SCALE_UP_MULTIPLIER_BASE, SCALE_UP_HEAD_START_BASE_COST,
} from 'game/layers'
import { COST_ICON, POWER_ENTITY_ICONS } from 'components/icons'
import { COMPUTE_BOOST_DISPLAY, formatPresetDuration } from 'components/BoostTimerBar'

const node = (icon, title, detail, fill) => ({ icon, title, detail, fill })
const path = (...nodes) => ({ nodes })
const choices = (...nodes) => ({ choices: true, nodes })
const guide = (...rows) => rows
const preset = key => {
  const { icon, label } = COMPUTE_BOOST_DISPLAY[key]
  const { multiplier, durationSeconds } = COMPUTE_BOOST_PRESETS[key]
  return node(icon, label, `×${multiplier} · ${formatPresetDuration(durationSeconds)}`)
}

// The drawings illustrate inputs and outcomes, never live totals or exact transfer rates.
// Copy in the guide registry remains the screen-reader equivalent; don't change seen versions
// just to swap in a visual, or old guides would interrupt returning players again.
export const MECHANIC_VISUALS = {
  byteFoundry: [
    guide(path(node('01', `${INTRO_BYTE_COMBINE_COST} bits`), node('🔥', 'Compile'), node('▤', 'Data Stream', 'Fills on its own', 0.85))),
    guide(
      path(node('▤', 'Data Stream', 'Bits drawn as it runs', 0.65), node('⚙', 'Upgrade', 'No up-front cost', 1)),
      choices(node('▣', 'Capacity', 'Stores more'), node('⚡', 'Bitrate', 'Fills faster')),
    ),
  ],
  storage: [
    guide(
      path(node('▤', 'Staging', 'Pool data', 0.65), node('⚙', 'Provision Disk', 'Builds over time', 1), node('💾', 'First disk', 'Fills on its own', 1)),
    ),
    guide(choices(node('👆', 'Ping pool', 'Faster transfers', 0.85), node('💾', 'Tap empty disk', 'Fill this one first', 1))),
  ],
  poolSpeed: [
    guide(
      choices(node('🔗', 'Follow Data Stream'), node('🎚', 'Set pool speed')),
      path(node('⚡', 'At higher speed', 'Fast start', 0.72), node('🐢', 'Near full', 'Slower finish', 1)),
    ),
  ],
  accelerate: [
    guide(path(node('01', 'Factory Bytes'), node('⚡', 'Accelerate'), node('▥', 'All Factory tiers', 'Produce faster', 0.9))),
  ],
  scaleUp: [
    guide(
      path(node('✓', 'Required levels', 'See the Scale Up card', 1), node('↻', 'Scale Up', 'Factory restarts'), node('📈', `×${SCALE_UP_MULTIPLIER_BASE} production`, 'Next tier, if available', 0.85)),
    ),
  ],
  overclock: [
    guide(path(node('✓', 'Final tier levels', 'Complete the target', 1), node('↻', 'Overclock', 'Factory restarts'), node('⚡', 'Accelerate', 'Stronger future buys', 0.92))),
  ],
  power: [
    guide(path(node('💧', 'Data Lake', 'Stored data', 0.8), node(POWER_ENTITY_ICONS[0], 'Cells', 'First Power unit'), node('⚡', 'Boost or charge', 'Spend or tier up'))),
    guide(
      path(node(POWER_ENTITY_ICONS[0], `${COMPUTE_MERGE_RATIO} matching units`), node('🔌', 'Charge up'), node(POWER_ENTITY_ICONS[1], 'Next tier')),
      path(node('⚙', 'Build Charger'), node('🤖', 'Auto-charge', 'Firmware → Automation')),
    ),
  ],
  boosts: [
    guide(
      choices(preset('burst'), preset('standard'), preset('sustain')),
      path(node('🔋', 'Higher Power tiers'), node('▥', 'Wider coverage', 'Factory and Foundry')),
    ),
  ],
  dataLakes: [
    guide(
      path(node('💾', 'First pool disk'), node('💧', 'Data Lake', 'Small disks combine', 0.75), node(COST_ICON, 'Tap price', 'Stored data → Power', 1)),
    ),
  ],
  tapeDrives: [
    guide(
      path(node('▥', '350 staged', '1,000-unit bar', 0.35), node(COST_ICON, 'Booster costs 345'), node('▥', '5 stays staged')),
      path(node('📼', 'Tape Drives'), node('✓', 'Still whole', 'Separate from staging')),
    ),
  ],
  googol: [
    guide(path(node('10¹⁰⁰', 'Googol', 'Reach the target', 1), node('💿', 'Purge opens'), node('🏁', 'Milestones', 'See the next goal'))),
  ],
  prestigeLadder: [
    guide(choices(node('📈', 'Scale Up', 'Production + tier'), node('⚡', 'Overclock', 'Stronger Accelerate'), node('💿', 'Purge', 'Points for upgrades'))),
  ],
  purge: [
    guide(
      path(node('▥', 'Factory', 'Restarts'), node('💿', 'Purge', 'You choose when'), node('✦', 'Purge Points', 'Lasting Firmware upgrades')),
      path(node('🔥', 'Foundry'), node('✓', 'Keeps producing', undefined, 0.8)),
    ),
  ],
  firmware: [
    guide(path(node('✦', `${PRESTIGE_SPEED_BONUS_UNLOCK_COST} PP`), node('🔧', 'Firmware → Prestige'), node('⚡', 'Speed bonus', 'Grows with Purges', 0.85))),
  ],
  autobuyerJumpStart: [
    guide(path(
      node('🤖', 'Autobuyer on', 'Tier not bought yet'),
      node('⚡', 'First generator', 'As soon as you can afford it'),
      node('◷', 'Next buy', 'Normal wait'),
    )),
  ],
  scaleUpHeadStart: [
    guide(path(
      node('✦', `${SCALE_UP_HEAD_START_BASE_COST} PP`, 'First upgrade'),
      node('↻', 'Next Factory run', 'Current run unchanged'),
      node('⏩', '1 Scale Up done', 'Production bonus included'),
    )),
  ],
  purgeDividend: [
    guide(
      path(node('💿', 'Best Purge rate', 'PP per second'), node('🔧', 'Purge Dividend', '16 Purges → free 10%'), node('✦', 'Earn PP', 'Every shortest-Purge interval')),
      path(node('◷', 'Shorter interval'), node('✦', 'Smaller payouts', 'Same PP per second')),
    ),
  ],
  tierAutobuyers: [
    guide(
      path(node('💿', 'Purge milestones'), node('🤖', 'Autobuyers', 'Firmware → Automation')),
      path(node('🏁', 'Factory challenges'), node('⚡', 'Autobuyer upgrades', 'Faster buys', 0.9)),
    ),
  ],
  buyMax: [
    guide(
      path(node('🔧', 'Firmware → Prestige'), node('🛒', 'Purchasing → Buy max', 'All affordable levels', 1)),
      path(node('01', 'Bits mode'), node('＋', 'One unit per Buy')),
    ),
  ],
  factoryChallenges: [
    guide(path(node('↻', 'Restart Factory', 'A special rule'), node('🏁', 'Beat the goal', undefined, 1), node('⚡', 'Autobuyer speed upgrade'))),
  ],
  trials: [
    guide(
      choices(node('◷', 'Daily'), node('◴', 'Weekly'), node('◉', 'Monthly')),
      path(node('🏁', 'Play alongside main game'), node('🏆', 'Win rewards'), node('🔥', 'Daily streak', 'Speed bonus')),
    ),
  ],
  compute: [
    guide(path(node('✦', `${COMPUTE_FLOPS_REVEAL_PP} PP opens Compute`), node('▤', 'Compute tiers', 'Make Flops', 0.8), node('📈', 'Factory boost'))),
  ],
  sleep: [
    guide(path(node('💤', 'Away'), node('◷', 'Catch up on return', `${OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100}% for longer absences`, OFFLINE_PROGRESS_SPEED_MULTIPLIER), node('🔧', 'Sleep mode cap', 'Firmware → More time'))),
  ],
  achievements: [
    guide(path(node('◎', 'Reach a goal', undefined, 0.85), node('⭐', 'Earn stars'), node('🎁', 'Some give bonuses', 'More groups unlock'))),
  ],
  reboot: [
    guide(path(node('◈', 'Current era'), node('⏻', 'Start a new era', 'Only when you confirm'), node('✦', 'Kernels', 'Upgrades survive Reboots'))),
  ],
  rewardedAds: [
    guide(choices(
      node('▶', 'Watch if offered', '100% Sleep progress', 1),
      node('☑', 'Ad-free: tap', '100% Sleep progress', 1),
      node('→', 'Leave as-is', `${OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100}% Sleep progress`, OFFLINE_PROGRESS_SPEED_MULTIPLIER),
    )),
  ],
  store: [
    guide(
      choices(node('🧪', 'Sandbox'), node('💤', 'Sleep mode'), node('♡', 'About → Support TENS')),
      path(node('☑', 'Already purchased?'), node('↻', 'Settings → Restore purchases')),
    ),
  ],
  cloudSave: [
    guide(path(node('☁', 'Cloud backup', 'Sign in & upload'), node('📱', 'Another device', 'Sign in & restore'), node('✓', 'Continue your progress'))),
  ],
}
