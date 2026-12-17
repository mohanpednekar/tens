import { useId } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { resetConfirmationsRemaining } from 'game/resetConfirmation'
import { useResetConfirmation } from 'components/ResetConfirmation'
import PageHeader from 'components/PageHeader'
import { SidePanelLayout } from 'components/SidePanel'
import StatCard from 'components/StatCard'
import { formatAmount, getEonsAwarded, isEraEligible } from 'game/engine'
import { KernelUpgrades } from 'pages/PerksPage'

const Root = styled.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 1.25rem;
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
  const rebootSummaryId = useId()
  const { state, actions } = game
  const balance = state.eons?.balance ?? 0
  const era = state.era?.count ?? 0
  const ready = isEraEligible(state)
  const canReboot = ready && !rebootIntroPending
  const confirmsReboot = resetConfirmationsRemaining('reboot') > 0
  const earnedKernels = era > 0 || balance > 0
  const award = kernels(getEonsAwarded(state))
  const { requestReset, dialog: resetDialog } = useResetConfirmation(
    [game.savesMeta?.activeSlotId, game.sandboxActive, era, canReboot].join(':'),
  )
  const reboot = () => {
    if (!canReboot) return
    requestReset({
      key: 'reboot', title: 'Reboot?', icon: '⏻', confirmLabel: 'Reboot', prestige: true, rewardLabel: 'Reboot reward',
      gain: `+${award}`,
      lose: ['Unspent PP', 'Owned Flops', 'Compression', 'Factory tiers and resources', 'Live Foundry balances and disks'],
      loseExtra: ['Purge count'],
      keep: ['Foundry reprovisioning', 'Kernels and their upgrades', 'Hyperscalers', 'Achievements', 'Automation'],
      keepExtra: ['Overflow', 'System log'],
      run: actions.eraAscend,
    })
  }
  return (
    <SidePanelLayout enabled={tabletSinglePage && earnedKernels} label="Upgrade details" placeholder="Pick an upgrade to see its details.">
      <Root>
        <PageHeader title="Hyperscale" icon="☁">
          <p aria-label="Hyperscale balances">Era {formatAmount(era + 1)} · {kernels(balance)} held</p>
        </PageHeader>
        {ready && <RebootCard aria-label="Reboot">
          <h2>Reboot</h2>
          <p id={rebootSummaryId}>Ready. Next Reboot awards {award}.</p>
          <RebootButton type="button" variant="prestige" disabled={!canReboot} aria-describedby={rebootSummaryId}
            aria-label={canReboot ? (confirmsReboot ? 'Reboot — open confirmation' : 'Reboot') : 'Reboot — introduction pending'}
            onClick={reboot}>⏻ Reboot{confirmsReboot ? '…' : ''}</RebootButton>
        </RebootCard>}
        {earnedKernels
          ? <KernelUpgrades game={game} />
          : <RebootCard><h2>Hyperscalers</h2><p>Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.</p></RebootCard>}
        {resetDialog}
      </Root>
    </SidePanelLayout>
  )
}
