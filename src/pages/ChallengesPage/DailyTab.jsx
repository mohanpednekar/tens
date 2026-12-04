import Button from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import StatCard from 'components/StatCard'
import {
  DAILY_AUTOMATIONS,
  DAILY_FORMATS,
  canRestartDailyRun,
  getMsUntilNextPeriod,
  getPeriodId,
  DAILY_REWARDS,
  getDailyStreak,
  getPendingRewards,
  getRewardTier,
  getRunProgress,
  generateDailyChallenge,
  isDailyAutomationOn,
} from 'game/dailyChallenges'
import { formatAmount, getDailyStreakMultiplier, isComputeCoreConversionUnlocked } from 'game/engine'
import { COMPUTE_TIER_SINGULAR_LABELS, DAILY_STREAK_CHECKPOINT_RUN } from 'game/layers'
import MainPage from 'pages/MainPage'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

const Heading = styled.h2`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`

const DailyHeader = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`

const RewardRow = styled(DailyHeader).attrs({ as: 'div' })`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`

const FORMAT_ACCENT = { '10m': 'good', '1h': 'info', '10h': 'violet' }
const accentOf = (theme, formatId) => theme.color[FORMAT_ACCENT[formatId]] ?? theme.color.accent

// One card per cadence: who/when (cadence, length, reward, reset), what to do (the objective, in full), what is
// different about this run (rules, head start, what stays manual), then status and the single main action.
const Card = styled(StatCard)`
  border-left: 3px solid ${props => accentOf(props.theme, props.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
  padding: ${props => props.theme.space.md} ${props => props.theme.space.md} ${props => props.theme.space.md} calc(${props => props.theme.space.md} + 2px);
`

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
`

const CardHead = styled.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${props => props.theme.space.sm};
`

const Cadence = styled.span`
  color: ${props => accentOf(props.theme, props.$formatId)};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.md.size};
  font-weight: 700;
`

const Muted = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.xs.size};
`

const Spacer = styled.span`
  flex: 1;
`

const Objective = styled.p`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`

const TraitList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`

const Trait = styled.span`
  background: ${props => (props.$tone === 'rule'
    ? `color-mix(in srgb, ${props.theme.color.warn} 16%, ${props.theme.color.surface})`
    : 'transparent')};
  border: 1px solid ${props => (props.$tone === 'rule' ? props.theme.color.warn : props.theme.color.border)};
  border-radius: 999px;
  color: ${props => props.theme.color.text};
  font-size: ${props => props.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`

const ManualLine = styled(Muted)`
  display: block;
  margin-top: 0.35rem;
`

const CardFoot = styled.div`
  align-items: center;
  display: grid;
  gap: ${props => props.theme.space.sm};
  grid-template-columns: minmax(0, 1fr) auto;
`

const Status = styled.div`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
  min-width: 0;

  strong {
    color: ${props => props.theme.color.text};
  }
`

const ActionButton = styled(Button)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`

const CardBar = styled.div`
  background: ${props => props.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${props => accentOf(props.theme, props.$formatId)};
    display: block;
    height: 100%;
    width: ${props => props.$percent}%;
  }
`

const RunActions = styled.div`
  display: flex;
  gap: 0.4rem;
  margin-top: ${props => props.theme.space.xs};

  button {
    font-size: ${props => props.theme.type.scale.xs.size};
    min-height: 1.75rem;
    padding: 0 0.7em;
  }
`

const Meta = styled.span`
  color: ${props => props.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`

const Bar = styled.div`
  background: ${props => props.theme.color.border};
  border-radius: 999px;
  height: 0.4rem;
  margin-top: 0.3rem;
  overflow: hidden;

  > span {
    background: ${props => props.theme.color.good};
    display: block;
    height: 100%;
    width: ${props => props.$percent}%;
  }
`

const BackBanner = styled.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`

export const formatDuration = seconds => {
  const total = Math.max(0, Math.ceil(seconds))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}

// Time until a period resets: days + hours once it is over a day away, else the usual short form.
export const formatReset = seconds => {
  const hours = Math.floor(Math.max(0, seconds) / 3600)
  return hours >= 24 ? `${Math.floor(hours / 24)}d ${hours % 24}h` : formatDuration(seconds)
}

const AUTOMATION_GROUPS = [
  { id: 'buy', title: 'Auto-buy', manual: labels => `${labels.join(' ')} buying` },
  { id: 'tickspeed', title: 'Auto-tickspeed', manual: () => 'tickspeed' },
  { id: 'global', title: 'Auto', manual: labels => labels.join(', ') },
]

// What the player has to do by hand in this run: every automation the run does not have, grouped. '' when it has all.
export const describeManual = def => {
  if (!def.automations) return ''
  const has = new Set(def.automations)
  const parts = AUTOMATION_GROUPS
    .map(group => ({ group, missing: DAILY_AUTOMATIONS.filter(automation => automation.group === group.id && !has.has(automation.key)) }))
    .filter(({ missing }) => missing.length > 0)
    .map(({ group, missing }) => group.manual(missing.map(automation => automation.label)))
  return parts.length > 0 ? `Manual: ${parts.join(', ')}` : ''
}

const SwitchRow = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`

const Chip = styled.button`
  background: ${props => (props.$on ? props.theme.color.good : 'transparent')};
  border: 1px solid ${props => (props.$on ? props.theme.color.good : props.theme.color.border)};
  border-radius: 999px;
  color: ${props => (props.$on ? props.theme.color.surface : props.theme.color.textMuted)};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 1.75rem;
  padding: 0.1rem 0.6rem;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

// One switch per automation the run has: tap to pause or resume it.
const AutomationSwitches = ({ run, onToggle }) => {
  const has = new Set(run.def.automations ?? [])
  return AUTOMATION_GROUPS.map(group => {
    const automations = DAILY_AUTOMATIONS.filter(automation => automation.group === group.id && has.has(automation.key))
    if (automations.length === 0) return null
    return (
      <SwitchRow key={group.id} aria-label={`${group.title} switches`} role="group">
        <Meta as="span">{group.title}</Meta>
        {automations.map(automation => {
          const on = isDailyAutomationOn(run.game, automation.key)
          const name = `${group.title} ${automation.label}`
          return (
            <Chip
              key={automation.key}
              aria-label={`${name}: ${on ? 'on' : 'paused'}`}
              aria-pressed={on}
              onClick={() => onToggle(automation.key, !on)}
              title={`${name} is ${on ? 'on — tap to pause' : 'paused — tap to resume'}`}
              type="button"
              $on={on}
            >
              {automation.label}
            </Chip>
          )
        })}
      </SwitchRow>
    )
  })
}

// A definition's modified conditions, then its seeded start (balance, Scale Ups, Overclock), as one short line.
export const describeDailyChallenge = def => [
  ...(def.conditions ?? []),
  def.startBytes > 0 && `starts with ${formatAmount(def.startBytes)} B`,
  def.headStart?.scaleUps > 0 && `${def.headStart.scaleUps} Scale Up${def.headStart.scaleUps === 1 ? '' : 's'}`,
  def.headStart?.overclock > 0 && `Overclock ${def.headStart.overclock}`,
  describeManual(def),
].filter(Boolean).join(' · ')

// The same facts as `describeDailyChallenge`, as chips: the run's modified rules first, then its seeded head start.
export const getChallengeTraits = def => [
  ...(def.conditions ?? []).map(text => ({ text, tone: 'rule' })),
  def.startBytes > 0 && { text: `Start ${formatAmount(def.startBytes)} B`, tone: 'start' },
  def.headStart?.scaleUps > 0 && { text: `${def.headStart.scaleUps} Scale Up${def.headStart.scaleUps === 1 ? '' : 's'}`, tone: 'start' },
  def.headStart?.overclock > 0 && { text: `Overclock ${def.headStart.overclock}`, tone: 'start' },
].filter(Boolean)

const OUTCOME_LABELS = { won: '✓ Won', expired: 'Expired' }

// A run is played on the Factory page itself: the same component the main game uses, fed the run's own game state
// and actions that route to that run. Only the progress is separate.
const RunView = ({ format, run, actions, onBack }) => {
  const play = (name, arg) => actions.dailyPlay(format.id, name, arg)
  const percent = Math.round(getRunProgress(run) * 100)
  const objective = run.def.objective ?? { label: '', target: 0 }
  const reached = run.metrics?.[objective.key] ?? 0
  const runGame = {
    state: run.game,
    // The Factory page's pinned progress bar tracks the run's target instead of Purge.
    goal: { percent, label: `${percent}% · ${objective.label}`, ariaLabel: `progress toward the trial objective: ${objective.label}` },
    offlineProgress: null,
    buyMaxMode: false,
    buyUnitMode: false,
    actions: {
      buyTierQuantity: tierId => play('buyTier', tierId),
      buyTickspeedMultiplier: tierId => play('tierTickspeed', tierId),
      buyGlobalTickspeedMultiplier: () => play('clockSpeed'),
      scaleUp: () => play('scaleUp'),
      overclock: () => play('overclock'),
      consumeXpForLastTierTickspeed: amount => play('restage', amount),
      purge: () => {},
      exitChallenge: () => {},
    },
  }
  return (
    <>
      <StatCard aria-label={`trial run ${format.id}`} data-guide-blocker>
        <BackBanner>
          <Heading>{format.cadenceLabel} · {format.label}</Heading>
          <Button aria-label="back to trials" onClick={onBack} type="button" variant="prestige">Back</Button>
        </BackBanner>
        <Meta>
          {objective.label} · now {formatAmount(reached)} · {formatDuration(run.def.limitSeconds - run.simSeconds)} left
        </Meta>
        {describeDailyChallenge(run.def) && <Meta aria-label="trial run conditions">{describeDailyChallenge(run.def)}</Meta>}
        <Bar $percent={percent}><span /></Bar>
        <AutomationSwitches onToggle={(key, enabled) => play('automation', { key, enabled })} run={run} />
      </StatCard>
      <MainPage game={runGame} />
    </>
  )
}

// Challenges → Trials tab: the current Daily (10 min), Weekly (1 h) and Monthly (10 h) Factory challenges, played in parallel with the main game.
const DailyTab = ({ state, actions }) => {
  const [now, setNow] = useState(() => Date.now())
  const [openFormat, setOpenFormat] = useState(null)
  const [pending, setPending] = useState(null) // { kind: 'restart' | 'forfeit', formatId }
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const { streak, repair, run: streakRun } = getDailyStreak(state, now)
  const pendingRewards = isComputeCoreConversionUnlocked(state) ? getPendingRewards(state) : []
  const checkpoints = state.daily.checkpoints ?? 0
  const powerRevealed = isComputeCoreConversionUnlocked(state)
  const rewardText = formatId => {
    if (DAILY_REWARDS[formatId] === 'checkpoint') return '+1 Checkpoint'
    return powerRevealed ? `+1 ${COMPUTE_TIER_SINGULAR_LABELS[getRewardTier(state, formatId) - 1]}` : null
  }
  const openRun = openFormat ? state.daily.runs[openFormat] : null

  if (openRun) {
    return (
      <div aria-label="trials page">
        <RunView actions={actions} format={DAILY_FORMATS.find(f => f.id === openFormat)} onBack={() => setOpenFormat(null)} run={openRun} />
      </div>
    )
  }

  return (
    <div aria-label="trials page">
      <DailyHeader>
        <span aria-label="trial streak" title={`${streakRun} of ${DAILY_STREAK_CHECKPOINT_RUN} unbroken Dailies toward a Checkpoint`}>🔥 {streak}{streak > 0 || checkpoints > 0 ? ` (+${Math.round((getDailyStreakMultiplier({ daily: { streak, checkpoints } }) - 1) * 100)}% speed)` : ''} · {streakRun}/{DAILY_STREAK_CHECKPOINT_RUN}</span> · daily resets in {formatReset(getMsUntilNextPeriod('10m', now) / 1000)}
      </DailyHeader>
      <CardList>
        {DAILY_FORMATS.map(format => {
          const run = state.daily.runs[format.id]
          const period = getPeriodId(format.id, now)
          const result = state.daily.results[period]?.[format.id]
          const lastDay = run && run.def.dateId !== period
          const def = run ? run.def : generateDailyChallenge(period, format.id)
          const traits = getChallengeTraits(def)
          const manual = describeManual(def)
          const percent = run ? Math.round(getRunProgress(run) * 100) : 0
          return (
            <Card $formatId={format.id} aria-label={`trial ${format.id}`} key={format.id}>
              <CardHead>
                <Cadence $formatId={format.id}>{format.cadenceLabel}</Cadence>
                <Muted>{format.label}</Muted>
                <Spacer />
                <Muted>resets in {formatReset(getMsUntilNextPeriod(format.id, now) / 1000)}</Muted>
              </CardHead>
              <Objective>{def.objective.label}</Objective>
              {rewardText(format.id) && (
                <Muted aria-label={`trial ${format.id} reward`}>{state.daily.rewarded?.[`${period}|${format.id}`] ? '✓ ' : ''}{rewardText(format.id)}</Muted>
              )}
              {(traits.length > 0 || manual) && (
                <div aria-label={`trial ${format.id} conditions`}>
                  <TraitList>
                    {traits.map(trait => <Trait $tone={trait.tone} key={trait.text}>{trait.text}</Trait>)}
                  </TraitList>
                  {manual && <ManualLine>{manual}</ManualLine>}
                </div>
              )}
              {run && (
                <CardBar
                  $formatId={format.id}
                  $percent={percent}
                  aria-label={`trial ${format.id} progress`}
                  aria-valuemax={100}
                  aria-valuemin={0}
                  aria-valuenow={percent}
                  role="progressbar"
                >
                  <span />
                </CardBar>
              )}
              <CardFoot>
                <Status>
                  {run ? (
                    <>
                      {lastDay ? `from ${run.def.dateId} · ` : ''}
                      <strong>{formatDuration(run.def.limitSeconds - run.simSeconds)} left · {percent}%</strong>
                    </>
                  ) : result ? (
                    <>
                      <strong>{OUTCOME_LABELS[result.lastOutcome] ?? OUTCOME_LABELS.expired}</strong>
                      {result.bestSeconds != null && ` · best ${formatDuration(result.bestSeconds)}`}
                    </>
                  ) : 'Not played yet'}
                  {run && (
                    <RunActions>
                      {!lastDay && <Button aria-label={`restart trial ${format.id}`} onClick={() => setPending({ kind: 'restart', formatId: format.id })} type="button" variant="plain">Restart</Button>}
                      <Button aria-label={`forfeit trial ${format.id}`} onClick={() => setPending({ kind: 'forfeit', formatId: format.id })} type="button" variant="danger">Forfeit</Button>
                    </RunActions>
                  )}
                </Status>
                {run ? (
                  <ActionButton aria-label={`open trial ${format.id}`} onClick={() => setOpenFormat(format.id)} type="button" variant="primary">
                    ▶ Resume
                  </ActionButton>
                ) : (
                  <ActionButton
                    aria-label={`${result ? 'replay' : 'start'} trial ${format.id}`}
                    onClick={() => { actions.dailyStart(format.id); setOpenFormat(format.id) }}
                    type="button"
                    variant="prestige"
                  >
                    {result ? '↻ Replay' : '🏁 Start'}
                  </ActionButton>
                )}
              </CardFoot>
            </Card>
          )
        })}
      </CardList>
      {pendingRewards.length > 0 && (
        <RewardRow aria-label="trial rewards to claim">
          {pendingRewards.map(reward => (
            <React.Fragment key={reward.key}>
              <span>🎁 +1 {COMPUTE_TIER_SINGULAR_LABELS[reward.tier - 1]}</span>
              <Button aria-label={`save reward ${reward.key}`} disabled={reward.full} onClick={() => actions.dailyClaimReward(reward.key, 'save')} type="button" variant="neutral">Save</Button>
              <Button aria-label={`spend reward ${reward.key}`} onClick={() => actions.dailyClaimReward(reward.key, 'spend')} type="button" variant="prestige">Spend</Button>
            </React.Fragment>
          ))}
        </RewardRow>
      )}
      {(checkpoints > 0 || repair) && (
        <RewardRow aria-label="trial checkpoints">
          <span>{checkpoints} {checkpoints === 1 ? 'Checkpoint' : 'Checkpoints'}</span>
          {repair && (
            <>
              <span>{repair.dates.length} missed {repair.dates.length === 1 ? 'day' : 'days'}</span>
              <Button aria-label={`repair ${repair.dates.length} missed days for ${repair.cost}`} disabled={checkpoints < repair.cost} onClick={() => actions.dailyRepair()} type="button" variant="prestige">Repair all · {repair.cost}</Button>
            </>
          )}
        </RewardRow>
      )}
      <ConfirmDialog
        confirmLabel={pending?.kind === 'restart' ? 'Restart' : 'Forfeit'}
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending.kind === 'restart') {
            if (canRestartDailyRun(state, pending.formatId, Date.now())) actions.dailyRestart(pending.formatId)
          } else actions.dailyForfeit(pending.formatId)
          setPending(null)
        }}
        open={Boolean(pending)}
        title={pending?.kind === 'restart' ? 'Restart this challenge?' : 'Forfeit this challenge?'}
      >
        <p>This run's progress is lost{pending?.kind === 'restart' ? ' and a fresh run starts.' : '.'}</p>
      </ConfirmDialog>
    </div>
  )
}

export default DailyTab
