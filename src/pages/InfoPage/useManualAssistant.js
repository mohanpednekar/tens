import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { answerManualQuestion } from 'game/manualAssistant'

const native = registerPlugin('ManualAssistant')
let selectionId = 0

export const manualPlatform = () => Capacitor.isNativePlatform() ? Capacitor.getPlatform() : 'web'
export const manualAssistantAvailable = async () => {
  if (manualPlatform() !== 'ios' || !Capacitor.isPluginAvailable('ManualAssistant')) return false
  try { return (await native.availability()).available === true } catch { return false }
}

export const selectManualSubjectOnDevice = async ({ question, phase, options }, { signal }) => {
  if (manualPlatform() !== 'ios' || !Capacitor.isPluginAvailable('ManualAssistant') || signal.aborted) return null
  const id = String(++selectionId)
  const cancel = () => { native.cancel({ id }).catch(() => {}) }
  signal.addEventListener('abort', cancel, { once: true })
  try {
    if (signal.aborted) return null
    const { choice } = await native.select({ id, question, phase, options })
    return Number.isSafeInteger(choice) && choice > 0 ? choice : null
  } finally {
    signal.removeEventListener('abort', cancel)
  }
}

export function useManualAssistant(game) {
  const scope = JSON.stringify([game?.achievementBaseline?.epoch ?? 0, !!game?.sandboxActive, !!game?.devModeActive])
  const context = useRef({ scope, epoch: 0, state: game?.state, sandboxActive: !!game?.sandboxActive })
  const request = useRef(null)
  const [available, setAvailable] = useState(false)
  const [mode, setMode] = useState('search')
  const [question, setQuestion] = useState('')
  const [replyState, setReplyState] = useState(null)
  const [asking, setAsking] = useState(false)

  const cancel = () => {
    request.current?.abort()
    request.current = null
  }

  useLayoutEffect(() => {
    const changed = context.current.scope !== scope
    context.current = { scope, state: game?.state, sandboxActive: !!game?.sandboxActive, epoch: context.current.epoch + Number(changed) }
    if (changed) {
      cancel()
      setQuestion('')
      setReplyState(null)
      setAsking(false)
    }
  }, [scope, game?.state])

  useEffect(() => {
    let mounted = true
    let checkId = 0
    const check = async () => {
      const id = ++checkId
      const capable = await manualAssistantAvailable()
      if (!mounted || id !== checkId) return
      setAvailable(capable)
      if (!capable) {
        cancel()
        setMode('search')
        setReplyState(null)
        setAsking(false)
      }
    }
    const onVisible = () => { if (!document.hidden) void check() }
    void check()
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', onVisible)
    return () => {
      mounted = false
      cancel()
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', onVisible)
    }
  }, [])

  const switchMode = next => {
    if (next === mode) return
    cancel()
    setAsking(false)
    setReplyState(null)
    setMode(next === 'ai' && available ? 'ai' : 'search')
  }
  const edit = value => {
    cancel()
    setQuestion(value)
    setReplyState(null)
    setAsking(false)
  }
  const ask = async () => {
    if (!available || mode !== 'ai' || !question.trim() || request.current) return
    const controller = new AbortController()
    request.current = controller
    setAsking(true)
    setReplyState(null)
    const result = await answerManualQuestion({
      question, getContext: () => context.current, selectOnDevice: selectManualSubjectOnDevice, signal: controller.signal,
    })
    if (request.current !== controller || controller.signal.aborted) return
    request.current = null
    setAsking(false)
    setReplyState({ scope, answer: result })
  }

  return {
    available, aiMode: available && mode === 'ai', question, asking,
    reply: replyState?.scope === scope ? replyState.answer : null,
    switchMode, edit, ask,
  }
}
