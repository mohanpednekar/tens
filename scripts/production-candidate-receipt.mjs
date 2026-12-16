import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { isAppStoreDateVersion } from './bump-version.mjs'

export function createProductionReceipt({ output, reservedVersion, gitVersion, sourceSha, featureTableBlob }) {
  const fields = {}
  for (const [, name, value] of output.matchAll(/^(version|build_number|verified_apple_build_id)=([^\r\n]*)$/gm)) {
    if (Object.hasOwn(fields, name)) throw new Error(`Duplicate production upload output: ${name}`)
    fields[name] = value
  }
  const sha = /^[a-f0-9]{40}$/
  if (!isAppStoreDateVersion(reservedVersion) || fields.version !== reservedVersion ||
      !/^[1-9]\d*$/.test(fields.build_number ?? '') ||
      !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(fields.verified_apple_build_id ?? '') ||
      !/^[1-9]\d*\.\d+\.\d+$/.test(gitVersion) ||
      !sha.test(sourceSha) || !sha.test(featureTableBlob)) {
    throw new Error('Missing or mismatched verified production identity; check App Store Connect before retrying.')
  }
  return {
    profile: 'production',
    gitVersion,
    appStoreVersion: fields.version,
    buildNumber: fields.build_number,
    appleBuildId: fields.verified_apple_build_id,
    sourceSha,
    featureTableBlob,
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
  const receipt = createProductionReceipt({
    output: readFileSync(process.env.GITHUB_OUTPUT, 'utf8'),
    reservedVersion: process.env.TENS_RC_APP_STORE_VERSION,
    gitVersion: JSON.parse(readFileSync('package.json', 'utf8')).version,
    sourceSha: git('rev-parse', 'HEAD'),
    featureTableBlob: git('rev-parse', 'HEAD:release-features.json'),
  })
  writeFileSync('build/ios/release-candidate.json', JSON.stringify(receipt, null, 2) + '\n')
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Release Candidate: TENS ${receipt.gitVersion} → App Store ${receipt.appStoreVersion} (${receipt.buildNumber}).\n`)
}
