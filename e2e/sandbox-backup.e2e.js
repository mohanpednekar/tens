import { expect, test } from './player-test.js'

import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SAVE_SCHEMA_VERSION } from '../src/save-migration/constants.js'
test.use({ viewport: { width: 430, height: 932 } })

// Click Tools until a Settings row (Tens Labs is present both in the main game and in Sandbox) shows.
const guideState = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

const openSettings = async page => {
  const tools = page.getByRole('button', { name: 'open settings', exact: true })
  const settings = page.getByRole('button', { name: 'Tens Labs settings', exact: true })
  for (let i = 0; i < 5 && !await settings.isVisible(); i++) { await tools.click(); await page.waitForTimeout(300) }
  await expect(settings).toBeVisible()
}

test('a file backup replaces only Sandbox progress', async ({ page }) => {
  await page.addInitScript(({ saveSchemaVersion, guideState }) => {
    if (sessionStorage.getItem('backupTestSeeded')) return
    localStorage.setItem('tens_game_state', JSON.stringify({ saveSchemaVersion, guides: guideState, resources: { base: 123 } }))
    localStorage.setItem('tens_saves_meta', JSON.stringify({ supporterUnlocked: true, activeSlotId: '0' }))
    sessionStorage.setItem('backupTestSeeded', '1')
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
  }, { saveSchemaVersion: SAVE_SCHEMA_VERSION, guideState })
  await page.goto('')
  await openSettings(page)
  await page.getByRole('button', { name: 'Back up progress settings' }).click()
  await expect(page.getByRole('button', { name: 'Download file' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Restore backup', exact: true })).toHaveCount(0)
  await page.getByRole('button', { name: 'Tens Labs settings' }).click()
  await page.getByRole('button', { name: 'Create Sandbox' }).click()
  await expect(page.getByRole('button', { name: 'Exit Sandbox' })).toBeVisible()

  await openSettings(page)
  await page.getByRole('button', { name: 'Tens Labs settings' }).click()
  await expect(page.getByRole('button', { name: 'Download file' })).toHaveCount(0)
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('button', { name: 'Choose file…', exact: true }).click(),
  ])
  await chooser.setFiles({
    name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ saveSchemaVersion: SAVE_SCHEMA_VERSION, resources: { base: 9876 } })),
  })
  page.once('dialog', dialog => dialog.accept())
  await page.getByRole('button', { name: 'Restore backup', exact: true }).click()
  await expect(page.getByText('Backup restored in Sandbox.')).toBeVisible()
  await expect.poll(() => page.evaluate(() => {
    const main = JSON.parse(localStorage.getItem('tens_game_state'))
    const sandbox = JSON.parse(localStorage.getItem('tens_player_sandbox_0'))
    return [main.resources.base, sandbox.state.resources.base]
  })).toEqual([123, 9876])
  await page.getByRole('button', { name: 'Exit Sandbox' }).click()
  await expect(page.getByRole('button', { name: 'Exit Sandbox' })).toHaveCount(0)
})
