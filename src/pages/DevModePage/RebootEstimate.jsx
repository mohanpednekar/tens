import { useEffect, useRef, useState } from 'react'
import Button from 'components/Button'
import { formatAmount, formatOfflineDuration } from 'game/engine'
import { REBOOT_STRATEGIES } from '../../../.claude/skills/simulate-run-times/reboot-estimate-strategies.mjs'

const statuses = {
  running: 'Running',
  reached: 'Reboot reached',
  cancelled: 'Stopped',
  'game-limit': 'Game-time limit reached',
  'runtime-limit': 'Simulation time budget reached',
}

const duration = seconds => {
  const days = Math.floor(seconds / 86_400)
  return days > 0 ? `${days}d ${formatOfflineDuration(seconds % 86_400)}` : formatOfflineDuration(seconds)
}

const RebootEstimate = ({ state }) => {
  const workerRef = useRef(null)
  const [startFrom, setStartFrom] = useState('current')
  const [strategy, setStrategy] = useState('overflow')
  const [budget, setBudget] = useState(30)
  const [results, setResults] = useState({})
  const [status, setStatus] = useState('')
  const [running, setRunning] = useState(false)
  useEffect(() => () => workerRef.current?.terminate(), [])
  const stop = message => {
    workerRef.current?.terminate()
    workerRef.current = null
    setRunning(false)
    setStatus(message)
    setResults(previous => Object.fromEntries(Object.entries(previous).map(([key, result]) => [key, result.status === 'running' ? { ...result, status: 'cancelled' } : result])))
  }
  const run = () => {
    setResults({})
    setStatus('')
    setRunning(true)
    try {
      const worker = new Worker(new URL('./rebootEstimate.worker.js', import.meta.url), { type: 'module' })
      workerRef.current = worker
      worker.onmessage = ({ data }) => {
        if (workerRef.current !== worker) return
        if (data.result) setResults(previous => ({ ...previous, [data.result.strategy]: data.result }))
        else if (data.error) stop(data.error)
        else if (data.done) stop('Run complete.')
      }
      worker.onerror = () => { if (workerRef.current === worker) stop('Could not start the simulator on this device.') }
      worker.postMessage({
        state: startFrom === 'current' ? state : undefined,
        strategies: strategy === 'all' ? Object.keys(REBOOT_STRATEGIES) : [strategy],
        maxWallSeconds: budget,
      })
    } catch {
      stop('Could not start the simulator on this device.')
    }
  }

  return (
    <>
      <h2>Reboot estimator</h2>
      <p>Simulate reaching 10¹⁰⁰ unspent PP without changing your save. The bot takes actions every game second; this is game time, not a real-world ETA.</p>
      <label>Starting point{' '}
        <select value={startFrom} disabled={running} onChange={event => setStartFrom(event.target.value)}>
          <option value="current">Copy current save</option>
          <option value="fresh">Fresh start</option>
        </select>
      </label>
      <label>Strategy{' '}
        <select value={strategy} disabled={running} onChange={event => setStrategy(event.target.value)}>
          {Object.entries(REBOOT_STRATEGIES).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
          <option value="all">Compare all three</option>
        </select>
      </label>
      <label>Runtime per strategy{' '}
        <select value={budget} disabled={running} onChange={event => setBudget(Number(event.target.value))}>
          <option value="10">10 seconds</option><option value="30">30 seconds</option><option value="120">2 minutes</option>
        </select>
      </label>
      <p>Each run stops after at most 90 game days. It uses existing achievements and earns those triggered by its actions; it does not attempt Sprints or new Challenges.</p>
      {running
        ? <Button onClick={() => stop('Stopped. Showing the last completed sample.')} type="button">Stop simulation</Button>
        : <Button onClick={run} type="button" variant="primary">Run estimate</Button>}
      <p role="status">{status || (running ? 'Simulating…' : '')}</p>
      {Object.values(results).map(result => (
        <section key={result.strategy} aria-label={REBOOT_STRATEGIES[result.strategy]}>
          <h3>{REBOOT_STRATEGIES[result.strategy]}</h3>
          <p>{statuses[result.status]} · {duration(result.elapsedGameSeconds)} of play simulated</p>
          <p>{formatAmount(result.current.pp)} unspent PP · {result.current.purges - result.start.purges} new Purges · Compression {result.current.compression}</p>
          <p>Next Purge: {formatAmount(result.current.pendingPp)} PP at current progress · {result.current.achievements - result.start.achievements} new achievements</p>
          {result.lastPurge && <p>First simulated Purge after {duration(result.firstPurgeAt)}. Latest: +{formatAmount(result.lastPurge.awardedPp)} PP.</p>}
          <p>{result.overflowAt == null ? 'Overflow not reached' : `Overflow at ${duration(result.overflowAt)}`}</p>
          {result.optimisticMinimumPurges >= 1e9 && <p>Even at the best possible payout every time, this start needs at least {result.optimisticMinimumPurges.toExponential(2)} Purges under the current rules.</p>}
          <p>{result.etaGameSeconds == null ? 'No ETA for this run.' : `Time to Reboot: ${duration(result.etaGameSeconds)} under this policy.`}</p>
        </section>
      ))}
    </>
  )
}

export default RebootEstimate
