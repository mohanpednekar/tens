// @vitest-environment node
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createProductionReceipt } from './production-candidate-receipt.mjs'

const appStoreVersion = '26.12.16'
const appleBuildId = '2011b0ad-fb4c-4e66-a827-1562d96dd7fe'
const expected = {
  reservedVersion: appStoreVersion,
  gitVersion: '1.0.0',
  sourceSha: 'a'.repeat(40),
  featureTableBlob: 'b'.repeat(40),
  output: `version=${appStoreVersion}\nbuild_number=211\nverified_apple_build_id=${appleBuildId}\n`,
}

test('a receipt pins the signed App Store build, Git version, exact source and feature manifest', () => {
  expect(createProductionReceipt(expected)).toMatchObject({ profile: 'production', appStoreVersion, buildNumber: '211', appleBuildId, gitVersion: '1.0.0' })
})

test.each([
  ['mismatched version', { reservedVersion: '26.12.17' }],
  ['invalid date', { reservedVersion: '26.2.30' }],
  ['beta source', { gitVersion: '0.64.0' }],
  ['missing checkout', { sourceSha: '' }],
  ['unknown feature map', { featureTableBlob: 'main' }],
  ['not read back from Apple', { output: `version=${appStoreVersion}\nbuild_number=211\n` }],
  ['wrong build syntax', { output: expected.output.replace('211', '020') }],
  ['zero build', { output: expected.output.replace('211', '0') }],
  ['duplicate output', { output: expected.output + 'build_number=212\n' }],
])('a receipt fails closed for %s', (_, override) => {
  expect(() => createProductionReceipt({ ...expected, ...override })).toThrow()
})

const workflow = readFileSync(new URL('../.github/workflows/store-release.yml', import.meta.url), 'utf8')
const guard = workflow.split('      - name: Guard the private Release Candidate upload\n')[1].split('\n      - ')[0]
  .split('        run: |\n')[1].split('\n').map(line => line.slice(10)).join('\n')
const good = {
  RC_PLATFORMS: 'ios', RC_IOS_ACTION: 'testflight', TESTFLIGHT_INTERNAL_ONLY: 'false',
  UPLOAD_LISTING: 'false', TESTFLIGHT_CADENCE_LANE: '', TENS_RC_APP_STORE_VERSION: appStoreVersion,
  // Fake the trusted JS commands for the guard tests. The date and copy tools
  // have their own independent suites; no credentials/network are used here.
  GITHUB_STEP_SUMMARY: '/dev/null',
}
const runGuard = (args = {}, version = '1.0.0') => spawnSync('bash', ['-c', `set -e\nnode() { if [[ "$1" == "-p" ]]; then echo "$PACKAGE_VERSION"; fi; }\n${guard}`], {
  env: { ...process.env, ...good, ...args, PACKAGE_VERSION: version },
  encoding: 'utf8',
})

test('the live workflow shell permits only a manual upload-only iOS production job', () => {
  expect(runGuard().status).toBe(0)
  expect(runGuard({}, '0.64.0').status).toBe(1)
})

test.each([
  { RC_IOS_ACTION: 'submit' }, { RC_IOS_ACTION: 'public_testflight' },
  { RC_PLATFORMS: 'both' }, { TESTFLIGHT_INTERNAL_ONLY: 'true' },
  { UPLOAD_LISTING: 'true' }, { TESTFLIGHT_CADENCE_LANE: 'external' },
])('the actual workflow shell rejects incompatible production inputs %o', override => {
  const result = runGuard(override)
  expect(result.status).toBe(1)
  expect(result.stdout).toContain('no listing or submission')
})

test('production upload failure cannot proceed to the receipt or store submission', () => {
  const upload = workflow.split('      - name: Archive and upload to TestFlight\n')[1].split('\n      - ')[0]
    .split('        run: |\n')[1].split('\n').map(line => line.slice(10)).join('\n')
  expect(upload).toContain('scripts/production-candidate-receipt.mjs')
  const shell = `set -e\nbash(){ return 7; }\nnode(){ printf RECEIPT; }\n${upload}`
  const result = spawnSync('bash', ['-c', shell], { env: { ...process.env, TENS_RELEASE_PROFILE: 'production' }, encoding: 'utf8' })
  expect(result.status).toBe(7)
  expect(result.stdout).not.toContain('RECEIPT')
  const fastfile = readFileSync(new URL('../fastlane/Fastfile', import.meta.url), 'utf8')
  const beta = fastfile.split('lane :beta do')[1].split('\n  desc ')[0]
  expect(beta).not.toMatch(/submit_for_review|distribute_external|automatic_release|deliver_listing\(/)
})
