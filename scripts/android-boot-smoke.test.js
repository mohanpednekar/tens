import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'
import { expect, test } from 'vitest'

const runSmoke = (tree, log = '') => {
  const root = mkdtempSync(join(tmpdir(), 'tens-android-smoke-'))
  try {
    writeFileSync(join(root, 'sleep'), '#!/bin/sh\nexit 0\n', { mode: 0o755 })
    writeFileSync(join(root, 'adb'), `#!/bin/sh
case "$1 $2" in
  "logcat -d") printf '%s\\n' "$TENS_LOG";;
  "exec-out uiautomator") printf '%s\\n' "$TENS_TREE";;
esac
`, { mode: 0o755 })
    return spawnSync('bash', ['scripts/android-boot-smoke.sh', 'fixture.apk'], {
      env: { ...process.env, PATH: `${root}${delimiter}${process.env.PATH}`, TENS_TREE: tree, TENS_LOG: log },
      encoding: 'utf8',
    })
  } finally { rmSync(root, { recursive: true, force: true }) }
}

test.each([
  '<node text="PROLOGUE · THE LAST BIT"/><node text="No response"/>',
  '<node text="The Last Bit"/><node text="No response"/>',
  '<node text="Byte Foundry"/><node content-desc="Ping to generate a bit"/>',
])('recognizes an actual launch surface: %s', tree => {
  expect(runSmoke(tree).status).toBe(0)
})

test.each([
  '<node text="The Last Bit"/>',
  '<node text="Foundry"/>',
  '<node text="System UI isn’t responding"/>',
])('rejects partial or unrelated UI: %s', tree => {
  const result = runSmoke(tree)
  expect(result.status).toBe(1)
  expect(result.stderr).toContain('never exposed')
})

test('still fails if the Android app crashed before the accessibility check', () => {
  expect(runSmoke('<node text="The Last Bit No response"/>', 'FATAL EXCEPTION: main').stderr).toContain('App crashed on launch')
})
