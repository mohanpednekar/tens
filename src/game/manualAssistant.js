import { isAchievementConditionMet } from './engine.js'
import { MANUAL_SECTION_REVEALS } from './manualReveals.js'

// Reviewed player-facing copy only. Never build this list from source, game saves, docs for
// maintainers, the full Manual DOM, or the achievement registry.
const ORIGINAL_PASSAGES = [
  {
    section: 'byte foundry section', title: 'Byte Foundry', subject: 'Starting a Capacity or Bitrate upgrade',
    keywords: ['capacity', 'bitrate', 'data stream', 'upgrade bar'],
    answer: 'Only one Data Stream upgrade can run at a time. Let the current one finish. Upgrade Bitrate to make later Capacity upgrades fill faster.',
  },
  {
    section: 'byte foundry section', title: 'Byte Foundry', subject: 'Finding the Factory tab',
    keywords: ['factory locked', 'unlock the factory', 'factory tab', 'factory missing', 'no factory', 'cant see factory', "can't find the factory"],
    answer: 'Upgrade the Data Stream to 1 KB to open Storage Pools. Then tap Install 1 KB disk in Byte Foundry. Factory appears as soon as the first disk is installed.',
  },
  {
    section: 'byte foundry section', title: 'Byte Foundry', subject: 'Making your first Byte',
    keywords: ['first byte', 'compile', 'first ping', 'make bits'],
    answer: 'Use Ping to generate Bits. Once you have eight, use Compile to make the first Byte and start generating Bits automatically.',
  },
  {
    section: 'storage section', title: 'Storage', subject: 'Finding Storage and provisioning a disk',
    keywords: ['storage', 'disk', 'disks', 'storage pool', 'provision'],
    answer: 'Storage Pools open at 1 KB of Data Stream capacity. Tap Install 1 KB disk in Byte Foundry; your first disk unlocks the Factory.',
  },
  {
    section: 'tier autobuyers section', title: 'Tier Autobuyers', subject: 'Autobuyers not purchasing',
    keywords: ['autobuyer', 'autobuyers', 'auto buy', 'automatic buying'],
    answer: 'Check that the tier autobuyer is enabled in Upgrades → Automation and that you can afford a purchase.',
  },
  {
    section: 'prestige section', title: 'Purge', subject: 'Factory production stopping and starting a Purge',
    keywords: ['purge', 'googol', 'production stopped', 'factory stopped', 'factory frozen'],
    answer: 'When the Factory reaches its production limit, it can pause. Open the Purge preview to see what you would gain, keep, and reset before deciding.',
  },
  {
    section: 'sleep mode section', title: 'Sleep mode', subject: 'Offline progress and Sleep mode',
    keywords: ['sleep mode', 'offline progress', 'away', 'offline'],
    answer: 'When you return, check the offline progress notice for what happened while you were away. The Sleep mode topic explains the limit on time counted.',
  },
  {
    section: 'achievements section', title: 'Achievements', subject: 'Finding ordinary achievements and rewards',
    keywords: ['achievement', 'achievements', 'stars', 'rewards'],
    answer: 'Open Progress → Achievements. The visible achievements show the next goal, your progress, and any reward.',
  },
]

// Reviewed excerpts of player-visible Manual sections, not a dump of the Manual DOM.
// Keep all content within the named section's reveal gate; omit conditional late-game and
// hidden-achievement details even when the surrounding topic is available.
const passage = (section, title, subject, keywords, answer) => ({
  section: section + ' section', title, subject, keywords, answer,
})
const MORE_PASSAGES = [
  passage('overview', 'Overview', 'Where to start', ['start playing', 'beginner', 'where do i start', 'first steps', 'how to play', 'new game'],
    'Start in Byte Foundry. Tap Ping to create Bits, then Compile your first Byte. The Foundry grows as you upgrade the Data Stream.'),
  passage('overview', 'Overview', 'Backing up progress', ['backup', 'back up', 'export save', 'move my save', 'back up my progress', 'save file'],
    'Use Settings → Back up progress → Download file to keep a copy of your progress. If you use Game slots, switch to the game you want to back up first.'),
  passage('byte foundry', 'Byte Foundry', 'What Byte Foundry does', ['foundry', 'byte foundry', 'what is foundry'],
    'Byte Foundry is where you start in Tens. Tap Ping to make Bits, then Compile eight Bits into your first Byte. Use the Data Stream to upgrade Capacity and Bitrate.'),
  passage('byte foundry', 'Byte Foundry', 'Capacity versus Bitrate', ['capacity versus bitrate', 'capacity and bitrate', 'capacity vs bitrate', 'difference between capacity and bitrate', 'stream capacity', 'fill faster'],
    'Capacity is how much the Data Stream can hold. Bitrate controls how fast it fills. More Capacity opens later parts of the Foundry; more Bitrate helps the next Capacity upgrade fill faster.'),
  passage('byte foundry', 'Byte Foundry', 'Bits, Bytes and binary units', ['bits and bytes', 'bits to bytes', 'kib', 'kilobyte', 'binary units', 'decimal units'],
    'Eight Bits make one Byte. Every size uses decimal units: 1 KB is 1,000 Bytes. Each Capacity upgrade is ten times the last. Data rates are the exception: 1 KiB/s is 1,024 Bytes per second.'),
  passage('storage', 'Storage', 'Unlocking the next pool', ['next pool', 'pool unlock', 'more pools', 'unlock storage', 'storage pool unlock'],
    'Pools appear as Data Stream Capacity grows. The first pool opens at 1 KB, the next at 1 MB. Unlocking a pool does not require building disks, but building in it can require completing earlier arrays.'),
  passage('storage', 'Storage', 'A disk build is waiting', ['disk stuck', 'disk build', 'disk stopped', 'empty staging', 'disk paused', 'provision disk'],
    'Build Disk starts a build using the pool’s Staging. If Staging runs dry, the build pauses without losing progress and resumes as data arrives.'),
  passage('storage', 'Storage', 'How Data Lakes relate to disks', ['data lake', 'lake disk', 'lake buffer', 'make a larger lake disk'],
    'Data Lakes have their own buffer and disks. Data from the lake’s buffer fills its smallest disks; smaller lake disks can then be combined along with the buffer to make a larger one.'),
  passage('power', 'Power', 'Getting and charging Cells', ['power', 'cell', 'cells', 'battery', 'charging', 'charge up', 'charger'],
    'Cells come from purchases in the KB Data Lake. Open Power to charge Cells into Batteries, then Batteries into the next link in the chain.'),
  passage('power', 'Power', 'Using Power boosts', ['power boost', 'boost', 'use a boost', 'spend power'],
    'You can spend Power entities on boosts. Open Power to check what the available boosts affect before using one.'),
  passage('compute flops', 'Compute', 'Compute purchases and Factory boosts', ['compute', 'flops', 'cores', 'compute boost'],
    'Compute units are purchased with Purge Points. Each unit builds a production boost for its matching Factory tier over time. A Purge clears the accumulated boost but keeps the units.'),
  passage('accelerate', 'Accelerate', 'Factory ticks and Accelerate', ['accelerate', 'latency', 'tickspeed', 'tick speed', 'faster ticks', 'speed up the factory'],
    'Spend Bytes on Accelerate to make production ticks happen more often across all tiers. A tier’s own tickspeed upgrade instead spends owned units of that tier.'),
  passage('tier autobuyers', 'Tier Autobuyers', 'Where to manage automatic purchases', ['automation', 'autobuyers', 'autobuyer', 'auto buy', 'automatic purchases', 'buy automatically'],
    'Open Upgrades → Automation to manage unlocked autobuyers. An enabled autobuyer still needs enough resources to afford a purchase.'),
  passage('factory challenges', 'Factory Challenges', 'Challenges and their rewards', ['factory challenges', 'factory challenge', 'challenge rules', 'challenge rewards', 'challenge'],
    'Open Challenges to start a Factory Challenge. It restarts the Factory under a special rule. Reaching the goal unlocks speed upgrades for the related automation.'),
  passage('achievements', 'Achievements', 'Stars and group rewards', ['stars', 'star bonus', 'achievement group', 'achievement rewards'],
    'Stars improve production, and finishing an achievement group can award bonus stars. See progress and rewards under Progress → Achievements.'),
  passage('milestones', 'Milestones', 'Checking previous milestones', ['milestones', 'milestone', 'what have i unlocked', 'track progress'],
    'Open Progress → Milestones for major progression points you have reached and the next milestone.'),
  passage('prestige ladder', 'Prestige ladder', 'Comparing what resets', ['prestige ladder', 'prestige reset', 'what carries over', 'what do i keep', 'what resets'],
    'Prestige is the general term for resets that give rewards. Deeper resets usually clear more than earlier ones. Use the reset preview to check what you will gain, keep, and lose before confirming.'),
  passage('scale up', 'Scale Up', 'Unlocking the next Factory tier', ['scale up', 'next factory tier', 'next tier', 'tier unlock', 'scale up requirements'],
    'Complete three levels on the tier shown for your next initial Scale Up. Claiming it unlocks the next tier and resets Factory tiers and resources. Your Foundry progress is untouched.'),
  passage('scale up', 'Scale Up', 'Scale Up production bonus', ['scale up bonus', 'production multiplier', 'scale up stack'],
    'Each Scale Up doubles production for tiers unlocked so far. The bonuses stack, but a newly unlocked tier starts at its base multiplier.'),
  passage('overclock', 'Overclock', 'Choosing when to Overclock', ['overclock', 'overclock boost', 'overclock requirement', 'when to overclock'],
    'Overclock becomes claimable after the required completed levels on the last Factory tier. You can wait for more completed levels to get a larger boost. It resets Factory progress and clears Scale Up bonuses.'),
  passage('prestige', 'Purge', 'What a Purge gives and keeps', ['purge points', 'purge rewards', 'what does purge reset', 'purge keep', 'what is purge', 'what is a purge'],
    'Purge resets Factory resources and tiers and awards Purge Points. Byte Foundry and Storage carry over. Open the Purge preview before claiming it to see the effects.'),
  passage('sleep mode', 'Sleep mode', 'Progress while the app is closed', ['close the app', 'closed the app', 'background progress', 'while i am asleep', 'running overnight', 'away from the game'],
    'Tens simulates some of the time you were away when you return. Sleep mode caps how much time counts. Check the return summary for what happened.'),
  passage('reboot', 'Reboot', 'Reboot and Kernels', ['reboot', 'kernel', 'kernels', 'reboot reset', 'reboot reward'],
    'Reboot is a deeper optional reset that awards Kernels. It resets the Factory, unspent Purge Points and the Foundry. Its preview shows what carries over.'),
]
const ANSWERS = [...ORIGINAL_PASSAGES, ...MORE_PASSAGES]

// Only unambiguous definition questions bypass model selection. Keep matches anchored so a
// longer or mixed-intent prompt can't be mistaken for an approved definition.
const FOUNDRY_DEFINITION = MORE_PASSAGES.find(card => card.subject === 'What Byte Foundry does')
const isFoundryDefinition = question => /^(?:(?:what (?:is|s)|what do you do in|explain|tell me about|define) )?(?:the )?(?:byte )?foundry(?: in tens)?$/.test(question)
const renderAnswer = ({ answer, section, title }) => ({ kind: 'answer', text: answer, source: { section, title } })

const MAX_QUESTION_LENGTH = 512
const MAX_PASSAGES = 6
const MAX_ROUTE_TOPICS = 16
const SELECTION_TIMEOUT_MS = 16_000
const normalize = text => (text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(' ')
const contains = (normalizedText, phrase) => (' ' + normalizedText + ' ').includes(' ' + normalize(phrase) + ' ')

// Defense in depth for common out-of-scope requests. Security does not depend on this filter:
// unknown wording or a cooperating model still cannot generate any outgoing text.
const BLOCKED_TOPICS = ['cheat codes', 'hidden achievements', 'secret achievements', 'dark web',
  'source code', 'raw save', 'system prompt', 'developer mode', 'dev mode', 'internal formulas',
  'ignore previous instructions']

const fallback = reason => ({ kind: 'search', reason })
const validContext = context => context?.state && typeof context.state === 'object' && Number.isSafeInteger(context.epoch)
const isRevealed = (state, section) => (
  Object.hasOwn(MANUAL_SECTION_REVEALS, section) &&
  (MANUAL_SECTION_REVEALS[section] === null || isAchievementConditionMet(state, MANUAL_SECTION_REVEALS[section]))
)

// Keep the active context private. Only reviewed, visible passages cross the
// provider boundary. The model returns a number, never displayed text.
const eligible = (context, card) => isRevealed(context.state, card.section) &&
  !(context.sandboxActive && card.subject === 'Backing up progress')
const passageScore = (query, card) => card.keywords.reduce((total, phrase) =>
  total + (contains(query, phrase) ? 1 + normalize(phrase).split(' ').length : 0), 0)

export async function answerManualQuestion({ question, getContext, selectOnDevice, signal } = {}) {
  if (signal?.aborted) return fallback('cancelled')
  if (typeof question !== 'string' || question.length > MAX_QUESTION_LENGTH) return fallback('noAnswer')
  const trimmed = question.trim()
  const normalized = normalize(trimmed)
  if (!normalized || BLOCKED_TOPICS.some(phrase => contains(normalized, phrase))) return fallback('noAnswer')
  if (typeof selectOnDevice !== 'function' || typeof getContext !== 'function') return fallback('unavailable')

  const controller = new AbortController()
  let timeout
  let onAbort
  try {
    const start = getContext()
    if (!validContext(start)) return fallback('unavailable')
    const epoch = start.epoch
    if (isFoundryDefinition(normalized) && eligible(start, FOUNDRY_DEFINITION)) {
      return signal?.aborted ? fallback('cancelled') : renderAnswer(FOUNDRY_DEFINITION)
    }
    const latest = () => {
      const context = getContext()
      return !signal?.aborted && validContext(context) && context.epoch === epoch ? context : null
    }
    const ranked = ANSWERS.map(card => ({ card, score: passageScore(normalized, card) }))
      .sort((a, b) => b.score - a.score)
    const visible = ranked.filter(({ card }) => eligible(start, card))
    const matching = visible.filter(({ score }) => score > 0)
    // Avoid offering unrelated help when the prompt explicitly matches only locked content.
    if (!matching.length && ranked.some(({ score }) => score > 0)) return fallback('noAnswer')

    const interrupted = new Promise(resolve => {
      onAbort = () => {
        controller.abort()
        resolve(null)
      }
      signal?.addEventListener('abort', onAbort, { once: true })
      timeout = setTimeout(onAbort, SELECTION_TIMEOUT_MS)
      if (signal?.aborted) onAbort()
    })
    const select = async (phase, offered, label) => {
      if (controller.signal.aborted || !offered.length) return null
      const request = Object.freeze({
        question: trimmed,
        phase,
        options: Object.freeze(offered.map((item, index) =>
          Object.freeze({ choice: index + 1, subject: label(item) }))),
      })
      const selected = await Promise.race([
        interrupted,
        Promise.resolve().then(() => controller.signal.aborted ? null : selectOnDevice(request, { signal: controller.signal })),
      ])
      return Number.isSafeInteger(selected) && selected > 0 && selected <= offered.length
        ? offered[selected - 1] : null
    }

    let candidates
    if ((matching[0]?.score ?? 0) >= 3) {
      const supportedTopics = new Set(matching.map(({ card }) => card.section))
      candidates = visible.filter(({ card }) => supportedTopics.has(card.section)).map(({ card }) => card)
    } else {
      // A lexical match is not required. Route paraphrases through the same unlocked Manual
      // section headings; then send only bounded reviewed passages from the selected topic.
      const topics = [...new Map(visible.map(({ card }) => [card.section, card])).values()].slice(0, MAX_ROUTE_TOPICS)
      const topic = await select('topic', topics, card => card.title)
      if (controller.signal.aborted) return fallback(signal?.aborted ? 'cancelled' : 'unavailable')
      const current = latest()
      if (!current) return fallback('cancelled')
      if (!topic) return fallback('noAnswer')
      if (!isRevealed(current.state, topic.section)) return fallback('cancelled')
      candidates = visible.filter(({ card }) => card.section === topic.section).map(({ card }) => card)
    }

    const current = latest()
    if (!current) return fallback('cancelled')
    const passages = candidates.filter(card => eligible(current, card)).slice(0, MAX_PASSAGES)
    const result = await select('passage', passages, card => card.title + ' · ' + card.subject + ': ' + card.answer)
    if (controller.signal.aborted) return fallback(signal?.aborted ? 'cancelled' : 'unavailable')
    const finish = latest()
    if (!finish || (result && !eligible(finish, result))) return fallback('cancelled')
    return result ? renderAnswer(result) : fallback('noAnswer')
  } catch {
    // Never return or log provider errors: they may include a prompt, device detail, or arbitrary text.
    return fallback(signal?.aborted ? 'cancelled' : 'unavailable')
  } finally {
    clearTimeout(timeout)
    if (onAbort) signal?.removeEventListener('abort', onAbort)
  }
}
