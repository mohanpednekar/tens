import { useId, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import PageHeader, { PageTabs } from 'components/PageHeader'
import StatCard from 'components/StatCard'
import {
  formatAmount, getEffectiveLastTier, getEonsAwarded, getOverclockLevel,
  getOverclockRequirement, getPrestigePointsAwarded, getPurgeGoalBits, getPurgePercent,
  getScaleUpRequirement, getScaleUpStepMultiplier, getScaleUpTargetTier, isEraEligible,
  isOverflowModeUnlocked, isProductionFrozen,
} from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { getPrestigeFlushPools } from 'game/prestigeViews'

const Root = styled.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  display: grid;
  gap: 0.8rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`

const Card = styled(StatCard)`
  min-width: 0;
  display: grid;
  gap: 0.8rem;
  padding: clamp(0.85rem, 3vw, 1.35rem);
  overflow-wrap: anywhere;
  h2, p, dl, dd { margin: 0; }
  h2 { color: ${p => p.theme.color.text}; font-size: 1.15rem; }
  p, dd { color: ${p => p.theme.color.textMuted}; line-height: 1.45; }
  dt { font-weight: 700; }
  dl { display: grid; gap: 0.55rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); }
  progress { width: 100%; accent-color: ${p => p.theme.color.good}; }
`

const Actions = styled.div`
  display: flex;
  gap: .55rem;
  flex-wrap: wrap;
`

const Readout = ({ reset, keep }) => <dl>
  <div><dt>Resets</dt><dd>{reset}</dd></div>
  <div><dt>Keeps</dt><dd>{keep}</dd></div>
</dl>

const completed = (state, tier) => Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1)
const kernels = n => `${formatAmount(n)} ${n === 1 ? 'Kernel' : 'Kernels'}`

export default function PrestigePage({ game, views, selected, onSelect, onNavigate, onReformat, rebootIntroPending }) {
  const id = views.some(view => view.id === selected) ? selected : views[0]?.id
  const panelId = useId()
  const [confirmReboot, setConfirmReboot] = useState(false)
  const { state, actions } = game
  const view = views.find(item => item.id === id)
  const frozen = isProductionFrozen(state)
  const reset = {
    scaleUp: 'Factory tiers, Bits, and Accelerate.',
    overclock: 'Factory tiers, Bits, Accelerate, and the current Scale Up bonuses.',
    purge: 'Factory tiers, Bits, Accelerate, and this run’s progress.',
    reboot: 'Foundry and Factory progress, unspent Purge Points, Purge count, Compression and Compute units.',
    reformat: 'Data Stream, Disks, Data Lakes, and auto-charging Power tiers. Previous Foundry upgrades rebuild automatically.',
    flush: 'Only this Storage Pool and its Lake. Disks rebuild for free.',
  }
  const keep = {
    scaleUp: 'Foundry, Purge Points and upgrades, and previous tier unlocks.',
    overclock: 'Foundry and Purge Points and upgrades.',
    purge: 'Foundry, automation unlocks, and purchased Firmware upgrades.',
    reboot: 'Kernels, hyperscalers, automation unlocks, Overflow mode, achievements, and Factory access.',
    reformat: 'Factory and Purge progress, and Power tiers without Auto-charge.',
    flush: 'The new Lake capacity, Power, and every other pool.',
  }

  const renderScaleUp = () => {
    const tier = getScaleUpTargetTier(state)
    const value = completed(state, tier)
    const goal = getScaleUpRequirement(state)
    return <>
      <p>Multiply production for the tiers you’ve reached by ×{formatAmount(getScaleUpStepMultiplier(state))}.</p>
      <p>{formatAmount(value)} / {formatAmount(goal)} completed {tier.name} levels</p>
      <progress aria-label="Scale Up progress" max={goal} value={Math.min(value, goal)} />
      <Readout reset={reset.scaleUp} keep={keep.scaleUp} />
      <Actions><Button type="button" variant="prestige" disabled={frozen || value < goal} onClick={actions.scaleUp}>Scale Up</Button></Actions>
    </>
  }

  const renderOverclock = () => {
    const tier = getEffectiveLastTier(state)
    const value = completed(state, tier)
    const goal = getOverclockRequirement(state)
    return <>
      <p>Strengthen future Accelerate upgrades. Current Overclock level: {formatAmount(getOverclockLevel(state) ?? 0)}.</p>
      <p>{formatAmount(value)} / {formatAmount(goal)} completed {tier.name} levels</p>
      <progress aria-label="Overclock progress" max={goal} value={Math.min(value, goal)} />
      <Readout reset={reset.overclock} keep={keep.overclock} />
      <Actions><Button type="button" variant="prestige" disabled={frozen || value < goal} onClick={actions.overclock}>Overclock</Button></Actions>
    </>
  }

  const renderPurge = () => {
    const bits = state.resources[MONEY_ID]
    const threshold = getPurgeGoalBits(state)
    const overflow = isOverflowModeUnlocked(state)
    const ready = bits >= threshold
    const award = ready ? getPrestigePointsAwarded(bits, state.prestigeDoublePpLevel, overflow) : 0
    return <>
      <p>{ready ? `Ready to claim ${formatAmount(award)} PP.` : `${getPurgePercent(bits, threshold)}% to 1 Googol Bytes`}</p>
      <progress aria-label="Purge progress" max={100} value={getPurgePercent(bits, threshold)} />
      <Readout reset={reset.purge} keep={keep.purge} />
      <Actions>
        <Button type="button" variant="prestige" disabled={!ready} onClick={actions.purge}>Purge{ready ? ` · +${formatAmount(award)} PP` : ''}</Button>
        <Button type="button" onClick={() => onNavigate('perks')}>Firmware</Button>
      </Actions>
    </>
  }

  const renderReboot = () => {
    const ready = isEraEligible(state)
    const award = kernels(getEonsAwarded(state))
    const balance = state.eons?.balance ?? 0
    return <>
      <p>Era {formatAmount((state.era?.count ?? 0) + 1)} · {kernels(balance)} held</p>
      <p>{ready ? `Ready. Next Reboot awards ${award}.` : `${formatAmount(state.purge?.points ?? 0)} PP held of 1 Googol PP required.`}</p>
      <Readout reset={reset.reboot} keep={keep.reboot} />
      <Actions>
        <Button type="button" variant="prestige" disabled={!ready || rebootIntroPending} onClick={() => setConfirmReboot(true)}>Reboot…</Button>
        {(state.era?.count > 0 || balance > 0) && <Button type="button" variant="prestige" onClick={() => onNavigate('perks', { firmwareTab: 'kernels' })}>Spend Kernels</Button>}
      </Actions>
      <ConfirmDialog open={confirmReboot} title="Reboot?" confirmLabel="Reboot" confirmVariant="prestige"
        cancelLabel="Cancel" onCancel={() => setConfirmReboot(false)}
        onConfirm={() => { if (isEraEligible(state) && !rebootIntroPending) actions.eraAscend(); setConfirmReboot(false) }}>
        <p>Start a new era and gain {award}.</p>
        <Readout reset={reset.reboot} keep={keep.reboot} />
      </ConfirmDialog>
    </>
  }

  const renderReformat = () => <>
    <p>Restart the Foundry without restarting the Factory.</p>
    <Readout reset={reset.reformat} keep={keep.reformat} />
    <Actions><Button type="button" variant="danger" disabled={frozen} onClick={onReformat}>Reformat Byte Foundry…</Button></Actions>
  </>

  const renderFlush = () => <>
    <p>Each Flush adds 1,000 pool units of permanent Lake capacity.</p>
    <Readout reset={reset.flush} keep={keep.flush} />
    {getPrestigeFlushPools(state).map(pool => <div key={pool.tier}>
      <p>{pool.label} · {pool.rebuilding ? 'Rebuilding disks' : `${formatAmount(pool.count)} flushes`}</p>
      <Button type="button" variant="prestige" disabled={!pool.ready} onClick={() => actions.flushStoragePool(pool.tier)}>Flush {pool.label} Pool</Button>
    </div>)}
  </>

  if (!view) return null
  const render = { scaleUp: renderScaleUp, overclock: renderOverclock, purge: renderPurge, reboot: renderReboot, reformat: renderReformat, flush: renderFlush }[id]
  return <Root>
    <PageHeader title="Prestige" icon="✦" />
    <PageTabs label="Prestige screens" tabs={views} value={id} onChange={onSelect} panelId={panelId} />
    <Card id={panelId} role="tabpanel" aria-label={view.label} key={id}>
      <h2>{view.label}</h2>
      {render()}
    </Card>
  </Root>
}
