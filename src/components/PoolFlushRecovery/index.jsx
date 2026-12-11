import styled from 'styled-components'
import { progressFill, withProgressVars } from 'components/Button'
import {
  formatDiskSizeInPoolUnit, getDiskReadCacheFlush, getDiskReadCacheFlushFill, getDiskWriteCacheFlushFill,
  getDiskWriteCacheMerge, getDiskWriteCacheSegmentFill, getDiskWriteCacheTransfers, getPoolBufferBits,
  getPoolBufferCapacity, getPoolCacheReservationBits, getPoolFlushRecovery, isDiskReadCacheFlushPaused,
  isDiskRedeemable,
} from 'game/engine'
import { DISK_LADDER_SIZE_MULTIPLIER } from 'game/layers'

const Panel = styled.div`
  overflow: hidden;
  margin: 0.3rem 0;
  border: 1px solid ${props => props.theme.color.border};
  border-radius: ${props => props.theme.radius.sm};
  font-size: 0.75rem;
`

const Header = styled.div.attrs(withProgressVars)`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 3rem;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  ${progressFill}
`

const Phase = styled.span`
  justify-self: end;
  color: ${props => props.theme.color.text};
  text-align: right;
  line-height: 1.2;
`

const Track = styled.div.attrs(withProgressVars).attrs(props => ({ $progressColor: props.theme.color.accent }))`
  position: relative;
  box-sizing: border-box;
  min-height: 3rem;
  border-top: 1px solid ${props => props.theme.color.border};
  ${progressFill}
`

const Segments = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(${props => props.$total}, minmax(0, 1fr));

  > span:not(:last-child) {
    box-shadow: inset -1px 0 ${props => props.theme.color.border};
  }
`

const CurrentPercent = styled.strong`
  justify-self: center;
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.md.size};
  font-variant-numeric: tabular-nums;
`

const Count = styled(CurrentPercent)`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
`

const getPhase = (state, poolIndex, size, readSize) => {
  const { intro } = state
  if ((intro.disksBuiltTotal?.[size] ?? 0) <= (intro.disks?.[size] ?? 0)) {
    return getPoolBufferCapacity(state, poolIndex) < size
      ? { label: 'Waiting for pool capacity', fill: 0, priority: 0 }
      : { label: 'Preparing next disk', fill: 0, priority: 0 }
  }
  const merge = getDiskWriteCacheMerge(state, size)
  if (merge) {
    if (merge.segmentsCollected >= DISK_LADDER_SIZE_MULTIPLIER) {
      return { label: 'Filling from write cache', fill: getDiskWriteCacheFlushFill(merge), priority: 3 }
    }
    const transfers = getDiskWriteCacheTransfers(merge)
    const hasStaging = getPoolBufferBits(state, poolIndex) > getPoolCacheReservationBits(state, poolIndex)
    const mayTransfer = transfers.some(transfer => !isDiskRedeemable(state, transfer.size))
    const label = hasStaging || mayTransfer ? 'Filling from write cache'
      : transfers.length ? 'Waiting for Factory demand to clear' : 'Waiting for staging'
    return {
      label,
      fill: ((merge.segmentsCollected ?? 0) + getDiskWriteCacheSegmentFill(merge)) / DISK_LADDER_SIZE_MULTIPLIER,
      priority: hasStaging || mayTransfer ? 3 : 2,
    }
  }
  if (size !== readSize) return { label: 'Preparing next disk', fill: 0, priority: 0 }

  const flush = getDiskReadCacheFlush(state, size)
  const cached = intro.diskCache?.[size] ?? 0
  if (flush) {
    const paused = isDiskReadCacheFlushPaused(state, size)
    return {
      label: paused ? 'Waiting for Factory demand to clear' : 'Filling from read cache',
      fill: getDiskReadCacheFlushFill(flush),
      priority: paused ? 2 : 3,
    }
  }
  if (cached >= size && isDiskRedeemable(state, size)) {
    return { label: 'Waiting for Factory demand to clear', fill: 1, priority: 2 }
  }
  const hasStaging = getPoolBufferBits(state, poolIndex) > 0
  return { label: hasStaging ? 'Filling read cache' : 'Waiting for staging', fill: cached / size, priority: hasStaging ? 3 : 2 }
}

const PoolFlushRecovery = ({ poolIndex, state }) => {
  const recovery = getPoolFlushRecovery(state, poolIndex)
  if (!recovery) return null
  const { readSize, remainingSizes, restored, total } = recovery
  const current = remainingSizes.map(size => ({ size, ...getPhase(state, poolIndex, size, readSize) }))
    .reduce((best, phase) => !best || phase.priority > best.priority ? phase : best, null)
  const percent = Math.min(100, Math.max(0, Math.floor(current.fill * 100) || 0))
  const diskName = `${formatDiskSizeInPoolUnit(current.size, poolIndex)} disk`
  return (
    <Panel aria-label="Pool Flush recovery" role="region">
      <Header role="progressbar" aria-label={current.label} aria-valuenow={percent} aria-valuetext={`${percent}% for ${diskName}`} aria-valuemin={0} aria-valuemax={100} $progress={percent}>
        <strong>{diskName}</strong>
        <CurrentPercent aria-hidden="true">{percent}%</CurrentPercent>
        <Phase>{current.label}</Phase>
      </Header>
      <Track role="progressbar" aria-label="Disks restored" aria-valuemax={total} aria-valuemin={0} aria-valuenow={restored} aria-valuetext={`${restored} of ${total} disks restored`}
        $progress={restored / total * 100}>
        <Segments $total={total} aria-hidden="true">
          {Array.from({ length: total }, (_, index) => <span key={index} />)}
        </Segments>
        <Count aria-hidden="true">{restored}/{total}</Count>
      </Track>
    </Panel>
  )
}

export default PoolFlushRecovery
