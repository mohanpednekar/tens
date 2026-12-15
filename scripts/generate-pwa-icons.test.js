// @vitest-environment node
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { expect, test } from 'vitest'
import { teaserLauncherSvg } from './ios-teaser-bars.mjs'
import { themes } from '../src/theme/tokens.js'
import { buildIOSIconComposition, iosComposerIcons } from './ios-icon-composer.mjs'

const read = file => readFileSync(new URL(`../${file}`, import.meta.url))

test('install and browser icons have the declared sizes and opaque colors', async () => {
  const icons = [
    ['public/pwa-192x192.png', 192], ['public/pwa-512x512.png', 512],
    ['public/pwa-maskable-512x512.png', 512], ['public/apple-touch-icon.png', 180],
  ]
  for (const [file, size] of icons) {
    const icon = sharp(read(file))
    expect(await icon.metadata()).toMatchObject({ width: size, height: size })
    expect((await icon.ensureAlpha().stats()).channels[3].min).toBe(255)
  }
  const ico = read('public/favicon.ico')
  expect(ico.readUInt16LE(4)).toBe(3)
  for (const [index, size] of [16, 32, 48].entries()) {
    const start = 6 + index * 16
    const offset = ico.readUInt32LE(start + 12)
    const image = ico.subarray(offset, offset + ico.readUInt32LE(start + 8))
    expect(await sharp(image).metadata()).toMatchObject({ width: size, height: size })
  }
})

async function hasNoClippedMark(file, safeRadius, foreground) {
  const { data, info } = await sharp(read(file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  let sawMark = false
  for (let i = 0; i < data.length; i += 4) {
    const inMark = foreground ? data[i + 3] >= 32 : data[i + 2] > 120
    if (!inMark) continue
    sawMark = true
    const x = ((i / 4) % width + 0.5 - width / 2) / width
    const y = (Math.floor(i / 4 / width) + 0.5 - height / 2) / height
    if (Math.hypot(x, y) > safeRadius) return false
  }
  return sawMark
}

test('maskable and Android adaptive artwork fits inside the safe area', async () => {
  expect(await hasNoClippedMark('public/pwa-maskable-512x512.png', 0.4, false)).toBe(true)
  const res = 'android/app/src/main/res'
  for (const [density, width] of [['mdpi', 108], ['hdpi', 162], ['xhdpi', 216], ['xxhdpi', 324], ['xxxhdpi', 432]]) {
    for (const layer of ['foreground', 'monochrome']) {
      const file = `${res}/mipmap-${density}/ic_launcher_${layer}.png`
      expect(await sharp(read(file)).metadata()).toMatchObject({ width, height: width, hasAlpha: true })
      expect(await hasNoClippedMark(file, 33 / 108, true)).toBe(true)
    }
  }
  for (const name of ['ic_launcher', 'ic_launcher_round']) {
    const xml = read(`${res}/mipmap-anydpi-v26/${name}.xml`).toString()
    expect(xml).toContain('<foreground android:drawable="@mipmap/ic_launcher_foreground"/>')
    expect(xml).toContain('<monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>')
  }
})

test('both Xcode icons keep a transparent mark, distinct flat light/dark modes, and the mono layer', async () => {
  for (const spec of iosComposerIcons) {
    const bundle = `ios/App/App/${spec.bundle}.icon`
    const composition = JSON.parse(read(`${bundle}/icon.json`))
    expect(composition).toEqual(buildIOSIconComposition(spec))
    const [light, dark] = composition['fill-specializations']
    expect(light.appearance).toBeUndefined()
    expect(dark.appearance).toBe('dark')
    expect(light.value.solid).not.toBe(dark.value.solid)
    expect(Object.keys(light.value)).toEqual(['solid'])
    expect(Object.keys(dark.value)).toEqual(['solid'])
    expect(composition['supported-platforms']).toEqual({ squares: 'shared' })
    const [layer] = composition.groups[0].layers
    const [lightInk, darkInk, monoInk] = layer['fill-specializations']
    if (spec.glass) expect(lightInk.value).toBe('automatic')
    else expect(lightInk.value.solid).not.toBe(light.value.solid)
    expect(darkInk).toEqual({ appearance: 'dark', value: 'automatic' })
    expect(monoInk).toEqual({ appearance: 'tinted', value: { solid: 'extended-gray:1.00000,1.00000' } })
    const image = sharp(read(`${bundle}/Assets/${layer['image-name']}`))
    expect(await image.metadata()).toMatchObject({ width: 1024, height: 1024, hasAlpha: true })
    const alpha = (await image.stats()).channels[3]
    expect([alpha.min, alpha.max]).toEqual([0, 255])
  }
  const project = read('ios/App/App.xcodeproj/project.pbxproj').toString()
  expect(project).toContain('lastKnownFileType = folder.iconcomposer.icon; path = AppIcon.icon;')
  expect(project).toContain('ASSETCATALOG_COMPILER_APPICON_NAME = AppIcon;')
})

test('native launcher matches all ten teaser bar heights and fits in the icon mask', async () => {
  const file = 'ios/App/App/AppIcon.icon/Assets/Signal.png'
  const { data, info } = await sharp(read(file)).raw().toBuffer({ resolveWithObject: true })
  const alpha = (x, y) => data[(y * info.width + x) * 4 + 3]
  const scale = 788 / 429
  const yOf = y => Math.round(512 + scale * (y - 81))
  const rows = Array.from({ length: 1024 }, (_, i) => i)
  for (const [i, height] of [44, 54, 63, 72, 83, 97, 114, 132, 148, 162].entries()) {
    const x = Math.round(118 + scale * (i * 44 + 16.5))
    const tip = rows.find(y => alpha(x, y) > 128)
    const base = rows.findLast(y => alpha(x, y) > 128)
    expect(Math.abs(tip - yOf(162 - height))).toBeLessThanOrEqual(1)
    expect(Math.abs(base - yOf(162))).toBeLessThanOrEqual(1)
    expect(alpha(x + Math.round(22 * scale), yOf(147))).toBe(0)
  }
  expect(await hasNoClippedMark(file, 0.45, true)).toBe(true)
  const launcher = await sharp(Buffer.from(teaserLauncherSvg())).raw().toBuffer()
  expect(data.equals(launcher)).toBe(true)
  const preview = 'src/pages/SettingsPage/app-icons/trailer-bars.png'
  const expectedPreview = await sharp(Buffer.from(teaserLauncherSvg('dark'))).resize(192).png().toBuffer()
  expect(read(preview).equals(expectedPreview)).toBe(true)
})

test('the same ten bars are distinct in light, dark, and tinted art at 48 pixels', async () => {
  const luminance = rgb => rgb.reduce((sum, color, index) => {
    const s = color / 255
    return sum + [0.2126, 0.7152, 0.0722][index] * (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4)
  }, 0)
  for (const appearance of ['light', 'dark', 'tinted']) {
    const { data, info } = await sharp(Buffer.from(teaserLauncherSvg(appearance))).resize(48).raw().toBuffer({ resolveWithObject: true })
    const color = (x, y) => data.subarray((y * 48 + x) * info.channels, (y * 48 + x) * info.channels + 3)
    const background = luminance(color(0, 0))
    const on = Array.from({ length: 48 }, (_, x) => {
      const pixel = luminance(color(x, 28))
      return (Math.max(pixel, background) + 0.05) / (Math.min(pixel, background) + 0.05) >= (appearance === 'tinted' ? 4.5 : 3)
    })
    expect(on.filter((pixel, i) => pixel && !on[i - 1]), appearance).toHaveLength(10)
  }
  expect(themes.light.color.page).not.toBe(themes.dark.color.page)
})
