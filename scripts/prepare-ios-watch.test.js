import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { prepareWatchProject } from './prepare-ios-watch.mjs'

const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')

it('keeps the committed iPhone app free of the watch app', () => {
  expect(project).toMatch(/\/\* TensWatch \*\/ = \{\n\t\t\tisa = PBXNativeTarget;/)
  expect(project).not.toContain('Embed Watch Content')
})

it('embeds the watch app in the iPhone app for a signed archive, once', () => {
  const after = prepareWatchProject(project)
  const app = after.match(/^\t\t504EC3031FED79650016851F \/\* App \*\/ = \{\n[\s\S]*?^\t\t\};/m)[0]
  expect(app).toContain('/* Embed Watch Content */,')
  expect(app).toMatch(/dependencies = \(\n\t\t\t\t\w{24} \/\* PBXTargetDependency \*\/,\n\t\t\t\);/)
  expect(after).toContain('dstPath = "$(CONTENTS_FOLDER_PATH)/Watch";')
  expect(after).toContain('dstSubfolderSpec = 16;')
  expect(after.match(/\/\* Begin PBXContainerItemProxy section \*\//g)).toHaveLength(1)
  expect(after.match(/\/\* Begin PBXTargetDependency section \*\//g)).toHaveLength(1)
  expect(after.match(/\/\* Begin PBXCopyFilesBuildPhase section \*\//g)).toHaveLength(1)
  expect(after.split('{').length).toBe(after.split('}').length)
  expect(() => prepareWatchProject(after)).toThrow(/already embedded/)
})

it('only enables the native relay for the exact prepared iPhone Release archive', () => {
  const unchanged = prepareWatchProject(project, false)
  expect(unchanged.match(/TENS_CANONICAL_WATCH_ENABLED = NO;/g)).toHaveLength(2)
  const after = prepareWatchProject(project, true)
  expect(after.match(/TENS_CANONICAL_WATCH_ENABLED = YES;/g)).toHaveLength(1)
  expect(after.match(/TENS_CANONICAL_WATCH_ENABLED = NO;/g)).toHaveLength(1)
  const release = after.match(/^\t\t504EC3181FED79650016851F \/\* Release \*\/ = \{[\s\S]*?^\t\t\};/m)[0]
  expect(release).toContain('TENS_CANONICAL_WATCH_ENABLED = YES;')
})
