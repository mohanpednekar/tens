import { useId, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import ConfirmDialog from 'components/ConfirmDialog'
import PageHeader from 'components/PageHeader'
import { SidePanelLayout } from 'components/SidePanel'
import StatCard from 'components/StatCard'
import { formatAmount, getEonsAwarded, isEraEligible } from 'game/engine'
import { KernelUpgrades } from 'pages/PerksPage'

const Root = styled.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 1.25rem;
  display: grid;
  gap: .85rem;
`

const RebootCard = styled(StatCard)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${p => p.theme.color.text}; font-size: 1.15rem; }
  p { color: ${p => p.theme.color.textMuted}; line-height: 1.45; }
`

const RebootButton = styled(Button)`
  min-block-size: 44px;
  min-inline-size: 44px;
`

const kernels = n => `${formatAmount(n)} ${n === 1 ? 'Kernel' : 'Kernels'}`

export default function HyperscalePage({ game, rebootIntroPending = false, tabletSinglePage = false }) {
  const [confirming, setConfirming] = useState(false)
  const rebootSummaryId = useId()
  const { state, actions } = game
  const balance = state.eons?.balance ?? 0
  const era = state.era?.count ?? 0
  const ready = isEraEligible(state)
  const canReboot = ready && !rebootIntroPending
  const earnedKernels = era > 0 || balance > 0
  const award = kernels(getEonsAwarded(state))
  return (
    <SidePanelLayout enabled={tabletSinglePage && earnedKernels} label="Upgrade details" placeholder="Pick an upgrade to see its details.">
      <Root>
        <PageHeader title="Hyperscale" icon="☁">
          <p aria-label="Hyperscale balances">Era {formatAmount(era + 1)} · {kernels(balance)} held</p>
        </PageHeader>
        <RebootCard aria-label="Reboot">
          <h2>Reboot</h2>
          <p id={rebootSummaryId}>{ready
            ? `Ready. Next Reboot awards ${award}.`
            : `${formatAmount(state.purge?.points ?? 0)} PP held of 1 Googol PP required.`}</p>
          <RebootButton type="button" variant="prestige" disabled={!canReboot} aria-describedby={rebootSummaryId}
            aria-label={canReboot ? 'Reboot — open confirmation' : rebootIntroPending ? 'Reboot — introduction pending' : 'Reboot — requires 1 Googol unspent Purge Points'}
            onClick={() => setConfirming(true)}>⏻ Reboot…</RebootButton>
        </RebootCard>
        {earnedKernels
          ? <KernelUpgrades game={game} />
          : <RebootCard><h2>Hyperscalers</h2><p>Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.</p></RebootCard>}
        <ConfirmDialog open={confirming} title="Reboot?" confirmLabel="Reboot" confirmVariant="prestige"
          cancelLabel="Cancel" onCancel={() => setConfirming(false)}
          onConfirm={() => {
            if (canReboot) actions.eraAscend()
            setConfirming(false)
          }}>
          <p>Start a new era and gain {award}.</p>
          <p><strong>Resets:</strong> Live Foundry balances and disks, Factory tiers and resources, unspent PP and Purge count, Compression, and owned Flops units.</p>
          <p><strong>Keeps:</strong> Foundry upgrades that rebuild automatically, Kernels, Hyperscalers and Kernel upgrades, achievements, automation unlocks and preferences, Overflow, System log, and access to Factory and Compute.</p>
        </ConfirmDialog>
      </Root>
    </SidePanelLayout>
  )
}
