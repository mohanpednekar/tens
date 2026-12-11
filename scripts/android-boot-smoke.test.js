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

const firstPing = '<node class="android.widget.Button" content-desc="ping to generate a bit" clickable="true" enabled="true"/>'
const webView = '<node class="android.webkit.WebView">'
const text = label => `<node text="${label}"/>`
const button = label => `<node class="android.widget.Button" text="${label}" clickable="true" enabled="true"/>`
const inWebView = markup => webView + markup + '</node>'
const story = (heading, corroboration) => inWebView(text('The Last Bit') + text(heading) + corroboration)

test.each([
  inWebView(firstPing),
  `<?xml version="1.0"?><hierarchy><node class="android.widget.FrameLayout">${inWebView('<node class="android.view.View">' + firstPing + '</node>')}</node></hierarchy>`,
  webView + firstPing.replace('content-desc', 'text') + '</node>',
  '<node text="PROLOGUE · THE LAST BIT"/><node text="No response"/>',
  '<node text="The Last Bit"/><node text="No response"/>',
  story('One bit left', button('Start')),
  story('An answer', text('Scene 1 of 2')),
  story('An answer', button('Next')),
  story('The workbench', text('Scene 2 of 2')),
  story('The workbench', button('Take the shift')),
  story('Company at last', text('Final scene')),
  story('Company at last', button('Continue')),
  '<node text="Byte Foundry"/><node content-desc="Ping to generate a bit"/>',
])('recognizes an actual launch surface: %s', tree => {
  expect(runSmoke(tree).status).toBe(0)
})

test.each([
  firstPing,
  inWebView('') + firstPing,
  '<node class="android.widget.FrameLayout">' + inWebView('') + firstPing + '</node>',
  story('One bit left', ''),
  story('One bit left', button('Start').replace('enabled="true"', 'enabled="false"')),
  inWebView(text('The Last Bit') + text('One bit left')) + inWebView(button('Start')),
  story('An answer', ''),
  story('The workbench', text('Scene 1 of 2')),
  story('Company at last', button('Next')),
  story('Company at last', button('Continue').replace('enabled="true"', 'enabled="false"')),
  inWebView(text('The Last Bit') + text('The workbench')) + inWebView(text('Scene 2 of 2')),
  inWebView(text('The Last Bit') + text('Company at last')) + text('Final scene'),
  webView + firstPing.replace('clickable="true"', 'clickable="false"') + '</node>',
  webView + firstPing.replace('enabled="true"', 'enabled="false"') + '</node>',
  webView + firstPing.replace('android.widget.Button', 'android.widget.TextView') + '</node>',
  webView + firstPing.replace('ping to generate a bit', 'Ping') + '</node>',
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
