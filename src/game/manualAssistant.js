import { isAchievementConditionMet } from './engine.js'
import { MANUAL_SECTION_REVEALS } from './manualReveals.js'

// Reviewed player-facing copy only. Never build this list from source, game saves, docs for
// maintainers, the full Manual DOM, or the achievement registry.
const ANSWERS = [
  {
    section: 'byte foundry section', title: 'Byte Foundry', subject: 'Starting a Capacity or Bitrate upgrade',
    keywords: ['capacity', 'bitrate', 'data stream', 'upgrade bar'],
    answer: 'Only one Data Stream upgrade can run at a time. Let the current one finish. Upgrade Bitrate to make later Capacity upgrades fill faster.',
  },
  {
    section: 'byte foundry section', title: 'Byte Foundry', subject: 'Finding the Factory tab',
    keywords: ['factory locked', 'unlock the factory', 'factory tab', 'factory missing', 'no factory', 'cant see factory', "can't find the factory"],
    answer: 'In Byte Foundry, use Upgrade Capacity until the Data Stream reaches 1 KiB. The Factory tab then appears automatically.',
  },
  {
    section: 'byte foundry section', title: 'Byte Foundry', subject: 'Making your first Byte',
    keywords: ['first byte', 'compile', 'first ping', 'make bits'],
    answer: 'Use Ping to generate Bits. Once you have eight, use Compile to make the first Byte and start generating Bits automatically.',
  },
  {
    section: 'storage section', title: 'Storage', subject: 'Finding Storage and provisioning a disk',
    keywords: ['storage', 'disk', 'disks', 'storage pool', 'provision'],
    answer: 'Storage pools are part of Byte Foundry, below the Data Stream. Open a pool to see its buffer and the next disk it can provision.',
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

// Only unambiguous definition questions bypass model selection. Keep matches anchored so a
// longer or mixed-intent prompt can't be mistaken for an approved definition.
const FOUNDRY_DEFINITION = {
  section: 'byte foundry section',
  title: 'Byte Foundry',
  answer: 'Byte Foundry is where you start in Tens. Tap Ping to make Bits, then Compile eight Bits into your first Byte. Use the Data Stream to upgrade Capacity and Bitrate.',
}
const isFoundryDefinition = question => /^(?:(?:what (?:is|s)|what do you do in|explain|tell me about|define) )?(?:the )?(?:byte )?foundry(?: in tens)?$/.test(question)
const renderAnswer = ({ answer, section, title }) => ({ kind: 'answer', text: answer, source: { section, title } })

const MAX_QUESTION_LENGTH = 512
const MAX_OPTIONS = 4
const SELECTION_TIMEOUT_MS = 8_000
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

// This function is the only integration boundary. The provider is an on-device *selector*, not
// a chat or text generator. It receives the question and request-scoped numbers with public
// subject labels. It must return one of those numbers (or null for no answer). Do not put a
// network-backed provider behind it. The adapter's trust and locality must be verified separately.
export async function answerManualQuestion({ question, getContext, selectOnDevice, signal } = {}) {
  if (signal?.aborted) return fallback('cancelled')
  if (typeof question !== 'string' || question.length > MAX_QUESTION_LENGTH) return fallback('noAnswer')
  const trimmed = question.trim()
  const normalized = normalize(trimmed)
  if (!normalized || BLOCKED_TOPICS.some(phrase => contains(normalized, phrase))) return fallback('noAnswer')
  if (typeof selectOnDevice !== 'function' || typeof getContext !== 'function') return fallback('unavailable')

  let controller
  let timeout
  let onAbort
  try {
    const start = getContext()
    if (!validContext(start)) return fallback('unavailable')
    const epoch = start.epoch
    if (isFoundryDefinition(normalized) && isRevealed(start.state, FOUNDRY_DEFINITION.section)) {
      return signal?.aborted ? fallback('cancelled') : renderAnswer(FOUNDRY_DEFINITION)
    }
    const options = ANSWERS
      .filter(card => isRevealed(start.state, card.section))
      .map(card => ({
        card,
        score: card.keywords.reduce((total, phrase) =>
          total + (contains(normalized, phrase) ? 1 + normalize(phrase).split(' ').length : 0), 0),
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_OPTIONS)
      .map(({ card }) => card)
    if (!options.length) return fallback('noAnswer')

    // New records with no state, answer text, source IDs, chat history, tools, or writable references.
    const request = Object.freeze({
      question: trimmed,
      options: Object.freeze(options.map(({ subject }, index) => Object.freeze({ choice: index + 1, subject }))),
    })
    controller = new AbortController()
    const interrupted = new Promise(resolve => {
      onAbort = () => {
        resolve(null)
        controller.abort()
      }
      signal?.addEventListener('abort', onAbort, { once: true })
      timeout = setTimeout(() => {
        resolve(null)
        controller.abort()
      }, SELECTION_TIMEOUT_MS)
      if (signal?.aborted) onAbort()
    })
    const selected = await Promise.race([
      interrupted,
      Promise.resolve().then(() => controller.signal.aborted ? null : selectOnDevice(request, { signal: controller.signal })),
    ])
    if (controller.signal.aborted) return fallback(signal?.aborted ? 'cancelled' : 'unavailable')
    if (!Number.isSafeInteger(selected) || selected < 1 || selected > options.length) return fallback('noAnswer')

    const result = options[selected - 1]
    const latest = getContext()
    // Switching saves/modes or losing topic access while the model runs must not reveal old context.
    if (signal?.aborted || !validContext(latest) || latest.epoch !== epoch || !isRevealed(latest.state, result.section)) {
      return fallback('cancelled')
    }
    return renderAnswer(result)
  } catch {
    // Never return or log provider errors: they may include a prompt, device detail, or arbitrary text.
    return fallback(signal?.aborted ? 'cancelled' : 'unavailable')
  } finally {
    clearTimeout(timeout)
    if (onAbort) signal?.removeEventListener('abort', onAbort)
  }
}
