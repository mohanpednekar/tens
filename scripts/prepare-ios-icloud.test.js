import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { prepareInternalICloudProject } from './prepare-ios-icloud.mjs'

const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')
const fastfile = readFileSync('fastlane/Fastfile', 'utf8')

it('enables only the TENS App Release target and rejects ambiguous or premodified source', () => {
  const after = prepareInternalICloudProject(project)
  expect(after.match(/TENS_ICLOUD_BACKUP_ENABLED = NO;/g)).toHaveLength(1)
  expect(after.match(/TENS_ICLOUD_BACKUP_ENABLED = YES;/g)).toHaveLength(1)
  expect(after.match(/CODE_SIGN_ENTITLEMENTS = App\/iCloudBackup\.entitlements;/g)).toHaveLength(1)
  expect(after).toMatch(/\/\* Release \*\/ = \{[^}]*PRODUCT_BUNDLE_IDENTIFIER = com\.mohanpednekar\.tens;\s*TENS_ICLOUD_BACKUP_ENABLED = YES;\s*CODE_SIGN_ENTITLEMENTS = App\/iCloudBackup\.entitlements;/)
  expect(() => prepareInternalICloudProject(after)).toThrow(/default-off/)
  expect(() => prepareInternalICloudProject(project + project)).toThrow(/uniquely/)
})

it('refuses public or unclassified CLI builds and checks the signed archive before upload', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tens-icloud-'))
  const path = join(dir, 'project.pbxproj')
  try {
    writeFileSync(path, project)
    for (const lane of ['', 'external']) {
      const run = spawnSync(process.execPath, ['scripts/prepare-ios-icloud.mjs', path], { env: { ...process.env, TESTFLIGHT_CADENCE_LANE: lane } })
      expect(run.status).not.toBe(0)
      expect(readFileSync(path, 'utf8')).toBe(project)
    }
    execFileSync(process.execPath, ['scripts/prepare-ios-icloud.mjs', path], { env: { ...process.env, TESTFLIGHT_CADENCE_LANE: 'internal' } })
    expect(readFileSync(path, 'utf8')).toBe(prepareInternalICloudProject(project))
  } finally { rmSync(dir, { force: true, recursive: true }) }
  expect(fastfile).toContain("icloud_internal = internal_only && cadence == 'internal'")
  expect(fastfile.indexOf('iCloud is missing from the signed')).toBeLessThan(fastfile.indexOf("sh('xcodebuild', '-exportArchive'"))
  expect(fastfile).toContain("export[:iCloudContainerEnvironment] = 'Production'")
})

it('checks iCloud from Internal What to Test notes, never from public notes', async () => {
  const { makeBetaNotes } = await import('./store-release-notes.mjs')
  const changelog = readFileSync('CHANGELOG.md', 'utf8')
  const version = JSON.parse(readFileSync('package.json', 'utf8')).version
  expect(makeBetaNotes({ changelog, version, mode: 'internal', icloudEnabled: true })).toContain('disposable normal slot')
  expect(makeBetaNotes({ changelog, version, mode: 'internal' })).not.toContain('Set up automatic sync')
  for (const mode of ['external', 'external-snapshot']) {
    expect(makeBetaNotes({ changelog, version, mode, icloudEnabled: true })).not.toContain('Set up automatic sync')
  }
})

it('uses the combined entitlement only when Game Center is opted into', () => {
  const combined = prepareInternalICloudProject(project, { gameCenter: true })
  expect(combined.match(/CODE_SIGN_ENTITLEMENTS = App\/iCloudAndGameCenter\.entitlements;/g)).toHaveLength(1)
  const original = readFileSync('ios/App/App/iCloudBackup.entitlements', 'utf8')
  const next = readFileSync('ios/App/App/iCloudAndGameCenter.entitlements', 'utf8')
  expect(next.replace('\n    <key>com.apple.developer.game-center</key>\n    <true/>', '')).toBe(original)
  expect(fastfile.indexOf('Signed Game Center capability')).toBeLessThan(fastfile.indexOf("sh('xcodebuild', '-exportArchive'"))
})
