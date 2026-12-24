// Embeds the Apple Watch Min It app (TensWatch target) in the iPhone app, for a signed
// internal-only TestFlight archive that has the watch App Store profile. The committed project keeps the
// watch app out of the iPhone build, so simulator builds and archives without that profile
// stay exactly as before. Fastlane restores the project file after the archive.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { ONLINE_SAVE_ROLLOUT_ENABLED } from '../src/services/onlineSaveRollout.js'

const APP_TARGET = '504EC3031FED79650016851F'
const PROJECT = '504EC2FC1FED79650016851F'
const ids = {
  buildFile: 'A7C0FFEE00000000000000E1',
  copyPhase: 'A7C0FFEE00000000000000E2',
  proxy: 'A7C0FFEE00000000000000E3',
  dependency: 'A7C0FFEE00000000000000E4',
}

const find = (source, pattern, what) => {
  const matches = [...source.matchAll(pattern)]
  if (matches.length !== 1) throw new Error(`Could not uniquely find ${what}.`)
  return matches[0]
}

export function prepareWatchProject(source, canonical = ONLINE_SAVE_ROLLOUT_ENABLED) {
  if (source.includes('/* Embed Watch Content */')) throw new Error('The watch app is already embedded.')
  const [, target] = find(source, /^\t\t([0-9A-F]{24}) \/\* TensWatch \*\/ = \{\n\t\t\tisa = PBXNativeTarget;/gm, 'the TensWatch target')
  const [, product] = find(source, /^\t\t([0-9A-F]{24}) \/\* TensWatch\.app \*\/ = \{isa = PBXFileReference;/gm, 'the TensWatch product')
  const appBlock = find(source, new RegExp(`^\\t\\t${APP_TARGET} /\\* App \\*/ = \\{\\n[\\s\\S]*?^\\t\\t\\};`, 'gm'), 'the App target')[0]
  const phases = '\t\t\t\t504EC3021FED79650016851F /* Resources */,\n'
  const dependencies = '\t\t\tdependencies = (\n\t\t\t);\n'
  if (!appBlock.includes(phases) || !appBlock.includes(dependencies)) throw new Error('Expected the unmodified App target.')
  const app = appBlock
    .replace(phases, `${phases}\t\t\t\t${ids.copyPhase} /* Embed Watch Content */,\n`)
    .replace(dependencies, `\t\t\tdependencies = (\n\t\t\t\t${ids.dependency} /* PBXTargetDependency */,\n\t\t\t);\n`)
  const sections = {
    PBXBuildFile: `\t\t${ids.buildFile} /* TensWatch.app in Embed Watch Content */ = {isa = PBXBuildFile; fileRef = ${product} /* TensWatch.app */; settings = {ATTRIBUTES = (RemoveHeadersOnCopy, ); }; };\n`,
    PBXContainerItemProxy: `\t\t${ids.proxy} /* PBXContainerItemProxy */ = {\n\t\t\tisa = PBXContainerItemProxy;\n\t\t\tcontainerPortal = ${PROJECT} /* Project object */;\n\t\t\tproxyType = 1;\n\t\t\tremoteGlobalIDString = ${target};\n\t\t\tremoteInfo = TensWatch;\n\t\t};\n`,
    PBXCopyFilesBuildPhase: `\t\t${ids.copyPhase} /* Embed Watch Content */ = {\n\t\t\tisa = PBXCopyFilesBuildPhase;\n\t\t\tbuildActionMask = 2147483647;\n\t\t\tdstPath = "$(CONTENTS_FOLDER_PATH)/Watch";\n\t\t\tdstSubfolderSpec = 16;\n\t\t\tfiles = (\n\t\t\t\t${ids.buildFile} /* TensWatch.app in Embed Watch Content */,\n\t\t\t);\n\t\t\tname = "Embed Watch Content";\n\t\t\trunOnlyForDeploymentPostprocessing = 0;\n\t\t};\n`,
    PBXTargetDependency: `\t\t${ids.dependency} /* PBXTargetDependency */ = {\n\t\t\tisa = PBXTargetDependency;\n\t\t\ttarget = ${target} /* TensWatch */;\n\t\t\ttargetProxy = ${ids.proxy} /* PBXContainerItemProxy */;\n\t\t};\n`,
  }
  let out = source.replace(appBlock, app)
  for (const [isa, body] of Object.entries(sections)) {
    const end = `/* End ${isa} section */`
    out = out.includes(end)
      ? out.replace(end, `${body}${end}`)
      : out.replace('/* Begin PBXFileReference section */', `/* Begin ${isa} section */\n${body}${end}\n\n/* Begin PBXFileReference section */`)
  }
  // Only the embedded Internal TestFlight archive gets the paired relay,
  // and its native flag is derived from the same source as the Watch bundle.
  if (canonical) {
    const release = /^\t\t504EC3181FED79650016851F \/\* Release \*\/ = \{[\s\S]*?^\t\t\};/gm
    const found = find(out, release, 'iPhone release Watch canonical flag')[0]
    if (!found.includes('PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.tens;') ||
        !found.includes('TENS_CANONICAL_WATCH_ENABLED = NO;')) throw new Error('Expected the unmodified iPhone Release flag.')
    out = out.replace(found, found.replace('TENS_CANONICAL_WATCH_ENABLED = NO;', 'TENS_CANONICAL_WATCH_ENABLED = YES;'))
  }
  return out
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = process.argv[2]
  if (!path) throw new Error('Usage: prepare-ios-watch.mjs <project.pbxproj>')
  writeFileSync(path, prepareWatchProject(readFileSync(path, 'utf8')))
}
