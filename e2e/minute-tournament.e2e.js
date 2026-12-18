import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { MINUTE_TOURNAMENT_VERSION } from '../src/game/minuteTournament.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

for (const theme of ['light', 'dark']) {
  test(`Min It runs from real Arena controls at phone size (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width: theme === 'light' ? 320 : 430, height: 932 })
    const time = Date.UTC(2026, 11, 15, 12)
    await page.clock.install({ time })
    const snapshot = SEEDS.s3()
    snapshot.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    await page.addInitScript(({ snapshot, mode }) => {
      localStorage.setItem('tens_theme_preference', mode)
      localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    }, { snapshot, mode: theme })
    await page.goto('')
    await page.getByRole('button', { name: 'open arena', exact: true }).click()
    await page.clock.runFor(14_000) // allow real seed achievements and Arena motion to settle
    await page.getByRole('button', { name: 'Next screen: Min It' }).click()
    await expect(page.getByRole('heading', { name: 'Min It', level: 1 })).toBeVisible()
    const round = page.getByRole('region', { name: 'Min It' })
    await expect(round.getByRole('list', { name: 'Min It format' })).toBeVisible()
    await expect(round.getByRole('button', { name: 'Host a duel' })).toHaveCount(0)

    if (process.env.MINUTE_PREVIEW_PATH) {
      await page.screenshot({ path: `${process.env.MINUTE_PREVIEW_PATH}-lobby-${theme}.png`, animations: 'disabled',
        style: '[data-toast-viewport] { visibility: hidden !important; }' })
    }
    await round.getByRole('button', { name: 'Play free round' }).click()
    const exit = round.getByRole('button', { name: 'Exit countdown', exact: true })
    await expect(exit).toBeInViewport()
    await exit.click()
    await expect(round.getByRole('timer')).toHaveCount(0)
    await expect(round.getByRole('button', { name: 'Play free round' })).toBeVisible()
    await round.getByRole('button', { name: 'Play free round' }).click()
    const actions = round.locator('[aria-label="Tournament actions"]')
    await expect(actions.getByRole('button')).toHaveCount(10)
    const screen = page.getByRole('dialog', { name: 'Active Min It round' })
    await expect(screen.getByRole('button')).toHaveCount(11)
    await expect(page.getByRole('navigation', { name: 'main navigation' })).toHaveCount(0)
    const clockValue = round.getByRole('timer')
    const tapsValue = round.locator('[data-stat=taps] strong')
    await expect(tapsValue).toHaveText('10')
    const short = actions.getByRole('button', { name: 'Buy PB', exact: true })
    await expect(short).toBeVisible()
    await expect(short).toBeDisabled()
    const scoreCell = round.locator('[data-stat="peak"] strong')
    await expect(scoreCell).toHaveText(/\d/)
    const accelerate = actions.getByRole('button', { name: 'Accelerate' })
    expect((await accelerate.boundingBox()).height).toBeGreaterThanOrEqual(44)
    await expect(round.getByRole('timer', { name: 'Preparation countdown' })).toHaveText('10')
    const goal = round.getByRole('heading', { name: /^Goal:/ })
    const balance = round.getByRole('group', { name: 'Factory balance' })
    await expect(goal).toBeVisible()
    await expect(round.getByText('Plan your moves', { exact: false })).toHaveCount(0)
    await expect(balance).toBeVisible()
    expect((await balance.boundingBox()).y).toBeLessThan((await goal.boundingBox()).y)
    expect((await actions.boundingBox()).width).toBeLessThanOrEqual(theme === 'light' ? 320 : 430)
    await expect(round.getByText('Balance', { exact: true })).toHaveCount(0)
    await expect(accelerate).toBeDisabled()
    if (process.env.MINUTE_PREVIEW_PATH) {
      await page.screenshot({ path: `${process.env.MINUTE_PREVIEW_PATH}-countdown-${theme}.png`, animations: 'disabled' })
    }
    await page.clock.runFor(8_000)
    await expect(accelerate).toBeDisabled()
    await expect(round.getByRole('timer', { name: 'Preparation countdown' })).toBeVisible()
    await page.clock.runFor(2_500)
    await expect(exit).toHaveCount(0)
    await accelerate.click()
    await expect(tapsValue).toHaveText('9')
    await expect(scoreCell).toHaveText(/\d/)

    if (process.env.MINUTE_PREVIEW_PATH) {
      await page.screenshot({ path: `${process.env.MINUTE_PREVIEW_PATH}-${theme}.png`, animations: 'disabled',
        style: '[data-achievement-toast] { visibility: hidden !important; }' })
    }

    // Move test time without invoking an engine action or hidden input.
    const clock = round.locator('[data-stat="clock"]')
    await expect(clock).not.toHaveAttribute('data-urgent')
    await page.clock.fastForward(51_000)
    await expect(clock).toHaveAttribute('data-urgent', 'true')
    await expect(clockValue).toHaveText(/^0:(?:0[5-9]|10)$/)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(clock).toHaveCSS('animation-name', 'none')
    if (process.env.MINUTE_PREVIEW_PATH) {
      await page.screenshot({ path: `${process.env.MINUTE_PREVIEW_PATH}-urgent-${theme}.png`, animations: 'disabled' })
    }
    await page.clock.fastForward(11_000)
    await expect(screen).toBeVisible() // Keep unrelated achievement toasts behind the result.
    await expect(round.getByText('Round complete')).toBeFocused()
    await expect(clockValue).toHaveCount(0)
    await expect(screen.getByRole('heading', { name: 'Min It', level: 1 })).toHaveCount(1)
    await expect(round.getByText('Free round score:', { exact: false })).toBeVisible()
    if (process.env.MINUTE_PREVIEW_PATH) {
      await page.screenshot({ path: `${process.env.MINUTE_PREVIEW_PATH}-result-${theme}.png`, animations: 'disabled' })
    }
    await expect(actions).toHaveCount(0)
    await round.getByRole('button', { name: 'Back to Min It' }).click()
    await expect(round.getByRole('button', { name: 'Start practice' })).toBeVisible()
    await expect(round.getByRole('button', { name: 'Play free round' })).toHaveCount(0)
    await expect(round.getByRole('list', { name: 'Min It format' })).toHaveCount(0)
    await round.getByRole('button', { name: 'Start practice' }).click()
    await exit.click()
    await expect(round.getByRole('button', { name: 'Start practice' })).toBeVisible()
    await page.getByRole('button', { name: 'Previous screen: Sprints' }).click()
    await expect(round).toHaveCount(0)
  })
}

// Simulates the GameKit transport, not player input or the tournament engine.
// The two connected remote fixtures get the same code and send a normal hello.
test('friends lobby and shared start use one real local attempt', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  await page.clock.install({ time: Date.UTC(2026, 11, 15, 12) })
  const snapshot = SEEDS.s3()
  snapshot.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  await page.addInitScript(snapshot => {
    localStorage.setItem('tens_theme_preference', 'dark')
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, snapshot)
  await page.route(url => url.searchParams.has('time-sync'), route => route.fulfill({
    status: 200,
    headers: { date: new Date(Number(new URL(route.request().url()).searchParams.get('time-sync'))).toUTCString() },
  }))
  await page.route(url => url.pathname.endsWith('/services/minuteMatch/index.js'), route => route.fulfill({
    contentType: 'application/javascript',
    body: `
      export const minuteFriendsAvailable = true
      export const createMinuteBotTransport = () => {
        const roster = { localPlayerId: 'local-bot', localName: 'You', players: [] }
        return { connect: async () => roster, seal: async () => roster, send: async () => {}, leave: async () => {} }
      }
      export const createMinuteTransport = () => {
        let receive, proof, opponentTapped = false
        const roster = { localPlayerId: 'local', localName: 'You', players: [
          { id: 'friend1', name: 'Friend 1' }, { id: 'friend2', name: 'Friend 2' },
        ] }
        const seen = new Set()
        const wire = (from, message) => queueMicrotask(() => receive({ from, data: JSON.stringify({ v: ${MINUTE_TOURNAMENT_VERSION}, ...message }) }))
        return {
          connect: async ({ partyCode, onPacket }) => {
            receive = onPacket
            const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('tens-private-minute-v${MINUTE_TOURNAMENT_VERSION}:' + partyCode))
            proof = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
            return roster
          },
          send: async ({ to, data }) => {
            const message = JSON.parse(data)
            if (to === 'friend1' && message.type === 'frame' && !opponentTapped &&
                message.frame.hostNow >= message.frame.startAt && !message.frame.results) {
              opponentTapped = true
              wire(to, { type: 'tap', seq: 1, id: 'accelerate' })
            }
            if (message.type !== 'hello' || seen.has(to)) return
            seen.add(to)
            wire(to, { type: 'hello', proof, creator: false, reply: true, nonce: (to === 'friend1' ? 'a' : 'b').repeat(32) })
            wire(to, { type: 'ready' })
          },
          seal: async () => {
            // Keep the host's seed stable without replacing player IDs or changing the real engine.
            const random = crypto.getRandomValues
            crypto.getRandomValues = bytes => {
              if (!(bytes instanceof Uint8Array) || bytes.length !== 16) return random.call(crypto, bytes)
              crypto.getRandomValues = random
              return bytes.fill(19)
            }
            return roster
          },
          leave: async () => {},
        }
      }
    `,
  }))
  await page.goto('')
  await page.getByRole('button', { name: 'open arena', exact: true }).click()
  await page.clock.runFor(14_000)
  await page.getByRole('button', { name: 'Next screen: Min It' }).click()
  const stage = page.getByRole('region', { name: 'Min It' })
  await stage.getByRole('button', { name: 'Not now' }).click()
  await expect(stage.getByRole('button', { name: 'Play free round' })).toBeVisible()
  const bank = stage.getByRole('group', { name: 'Attempt bank' })
  await expect(bank.getByText('1 of 10', { exact: true })).toBeVisible()
  await expect(bank.getByText('Next attempt in', { exact: false })).toBeVisible()
  const code = stage.getByRole('textbox', { name: 'Friend’s room code' })
  const join = stage.getByRole('button', { name: 'Join friends' })
  await code.fill('D-WWWWWWWW')
  await expect(code).toHaveValue('D-WWWWWWWW')
  for (const width of [320, 430]) {
    await page.setViewportSize({ width, height: 932 })
    await expect(code).toBeInViewport()
    await expect(join).toBeInViewport()
    const header = stage.getByRole('heading', { name: 'Minute to Win It', exact: true })
    await expect(header).toBeVisible()
    const art = await header.evaluate(heading => {
      const frame = heading.parentElement
      const frameBox = frame.getBoundingClientRect()
      const css = getComputedStyle(frame, '::before')
      const inset = parseFloat(css.right)
      return { leftEdge: frameBox.right - inset - parseFloat(css.width),
        bottom: frameBox.bottom - parseFloat(css.bottom), drawn: css.content !== 'none' && css.display !== 'none' }
    })
    expect(art.drawn).toBe(true)
    expect(art.leftEdge).toBeGreaterThanOrEqual((await header.boundingBox()).x + (await header.boundingBox()).width)
    expect(art.bottom).toBeLessThanOrEqual((await bank.boundingBox()).y)
    const fits = await code.evaluate(input => {
      const css = getComputedStyle(input)
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`
      const textWidth = ctx.measureText(input.value).width + input.value.length * (parseFloat(css.letterSpacing) || 0)
      return textWidth <= input.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight)
    })
    expect(fits).toBe(true)
  }
  await code.clear()
  const modeKeys = ['Host a duel', 'Host a group', 'Play a bot'].map(name => stage.getByRole('button', { name, exact: true }))
  for (const width of [320, 430]) {
    await page.setViewportSize({ width, height: 932 })
    const positions = await Promise.all(modeKeys.map(key => key.boundingBox()))
    expect(positions.every((box, i) => box.width >= 44 && box.height >= 44 && box.y === positions[0].y && (i === 0 || box.x > positions[i - 1].x))).toBe(true)
  }
  if (process.env.MINUTE_LOBBY_CAPTURE) {
    await page.clock.runFor(15_000)
    await expect(page.getByRole('button', { name: /^Dismiss / })).toHaveCount(0)
    await page.screenshot({ path: '/tmp/tens-minit-arena-deck.png' })
  }
  await stage.getByRole('button', { name: 'Play a bot', exact: true }).click()
  await expect(stage.getByRole('timer', { name: 'Preparation countdown' })).toBeVisible()
  await stage.getByRole('button', { name: 'Exit countdown', exact: true }).click()
  await expect(stage.getByRole('button', { name: 'Play a bot', exact: true })).toBeEnabled()
  await page.clock.runFor(11_000)
  await expect(bank.getByText('1 of 10', { exact: true })).toBeVisible()
  if (process.env.MINUTE_PREVIEW_PATH) await page.screenshot({
    path: `${process.env.MINUTE_PREVIEW_PATH}-room-code.png`, animations: 'disabled',
    style: '[data-toast-viewport] { visibility: hidden !important; }',
  })
  await stage.getByRole('button', { name: 'Host a group' }).click()
  await expect(stage.getByText('3 connected', { exact: false })).toBeVisible()
  const start = stage.getByRole('button', { name: 'Start group' })
  await expect(start).toBeEnabled()

  const capture = process.env.MINUTE_PREVIEW_PATH
  if (capture) await page.screenshot({ path: `${capture}-friends-lobby.png`, animations: 'disabled', style: '[data-toast-viewport] { visibility: hidden !important; }' })
  await start.click()
  await expect(stage.getByRole('timer', { name: 'Preparation countdown' })).toBeVisible()
  await expect(stage.getByRole('button', { name: 'Exit countdown', exact: true })).toHaveCount(0)
  const standings = stage.getByRole('region', { name: 'Round status' })
  const scores = standings.getByRole('list', { name: 'Live scores' })
  await expect(scores).toHaveCount(0)
  await page.clock.runFor(15_000)
  const rows = scores.getByRole('listitem')
  await expect(rows).toHaveCount(3)
  const yours = rows.filter({ hasText: 'You' })
  await expect(yours).toHaveAttribute('data-self', 'true')
  await expect(rows.first()).toContainText('Friend 1')
  await expect(rows.filter({ hasText: 'Friend 2' })).toBeVisible()
  const fontSize = locator => locator.evaluate(el => parseFloat(getComputedStyle(el).fontSize))
  expect(await fontSize(yours.locator('strong'))).toBeGreaterThan(await fontSize(rows.filter({ hasText: 'Friend 1' }).locator('strong')))
  expect(await fontSize(yours.locator('strong'))).toBeGreaterThan(await fontSize(standings.getByRole('timer')))
  const clockStrip = await standings.locator('[data-stat="clock"]').boundingBox()
  const scorePanel = await scores.boundingBox()
  expect(scorePanel.y).toBeGreaterThanOrEqual(clockStrip.y + clockStrip.height)
  expect(scorePanel.width).toBeCloseTo(clockStrip.width, 0)
  expect(await fontSize(yours.locator('strong'))).toBeGreaterThan(await fontSize(stage.getByRole('group', { name: 'Factory balance' }).getByText(/^\d.* B$/).first()))

  const buy = stage.getByRole('button', { name: 'Accelerate' })
  await buy.click()
  await buy.click()
  const taps = stage.locator('[data-stat=taps] strong')
  await expect(taps).toHaveText('8')
  await page.clock.runFor(14_000)
  await expect(rows.first()).toContainText('You')
  await expect(rows.first().locator('.live-place')).toHaveText('1')
  for (const width of [320, 430]) {
    await page.setViewportSize({ width, height: 932 })
    const onScreen = await scores.evaluate(element => {
      const bounds = element.getBoundingClientRect()
      return bounds.left >= 0 && bounds.right <= window.innerWidth && element.scrollWidth <= element.clientWidth
    })
    expect(onScreen).toBe(true)
    await expect(yours).toBeInViewport()
    if (process.env.MINUTE_STANDINGS_PREVIEW) await page.screenshot({ path: `/tmp/tens-minit-ranked-${width}.png` })
  }

  if (capture) await page.screenshot({ path: `${capture}-friends-round.png`, animations: 'disabled', style: '[data-toast-viewport] { visibility: hidden !important; }' })
  await page.clock.fastForward(61_000)
  await expect(stage.getByRole('list', { name: 'Match results' })).toBeVisible()
  await stage.getByRole('button', { name: 'Back to Min It' }).click()
  await expect(bank.getByText('0 of 10', { exact: true })).toBeVisible()
  await expect(stage.getByRole('button', { name: 'Host a duel' })).toBeDisabled()

  await page.clock.fastForward(3_600_000)
  await expect(bank.getByText('1 of 10', { exact: true })).toBeVisible()
  await expect(stage.getByRole('button', { name: 'Host a duel' })).toBeEnabled()

  await page.clock.fastForward(36_000_000)
  await expect(bank.getByText('10 of 10', { exact: true })).toBeVisible()
  await expect(bank.getByText('Next attempt in', { exact: false })).toHaveCount(0)
})

test('Production keeps the Factory and holds back Sprints and Min It', async ({ page }) => {
  test.skip(process.env.TENS_RELEASE_PROFILE !== 'production', 'Run with the production feature profile')
  const snapshot = SEEDS.s3()
  snapshot.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  await page.addInitScript(state => {
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, snapshot)
  await page.setViewportSize({ width: 430, height: 932 })
  await page.goto('')
  await expect(page.getByRole('heading', { name: 'Byte Factory', level: 1 })).toBeVisible()
  const arena = page.getByRole('button', { name: 'open arena', exact: true })
  if (await arena.isVisible()) await arena.click()
  await expect(page.getByRole('heading', { name: /^(Sprints|Min It)$/ })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /screen: (Sprints|Min It)$/ })).toHaveCount(0)
})
