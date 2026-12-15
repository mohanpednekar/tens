// Only used during a verified Internal Only TestFlight archive. The source project stays off.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export function prepareInternalICloudProject(source, { gameCenter = false } = {}) {
  const pattern = /(^[\t ]*\w+ \/\* Release \*\/ = \{\n[\s\S]*?^\s*name = Release;\n[\t ]*\};)/gm
  const targets = [...source.matchAll(pattern)].filter(([, block]) =>
    /^\s*PRODUCT_BUNDLE_IDENTIFIER = com\.mohanpednekar\.tens;$/m.test(block))
  if (targets.length !== 1) throw new Error('Could not uniquely find the TENS App Release target.')
  const [block] = targets[0]
  const off = /^([\t ]*)TENS_ICLOUD_BACKUP_ENABLED = NO;$/m
  if (!off.test(block) || /CODE_SIGN_ENTITLEMENTS\s*=/.test(block)) {
    throw new Error('Expected an unmodified, default-off iCloud target.')
  }
  const entitlements = gameCenter ? 'iCloudAndGameCenter' : 'iCloudBackup'
  return source.replace(block, block.replace(off,
    `$1TENS_ICLOUD_BACKUP_ENABLED = YES;\n$1CODE_SIGN_ENTITLEMENTS = App/${entitlements}.entitlements;`))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = process.argv[2]
  if (!path || process.env.TESTFLIGHT_CADENCE_LANE !== 'internal') {
    throw new Error('iCloud may only be enabled for the verified Internal TestFlight archive.')
  }
  writeFileSync(path, prepareInternalICloudProject(readFileSync(path, 'utf8'), { gameCenter: process.argv[3] === 'game-center' }))
}
