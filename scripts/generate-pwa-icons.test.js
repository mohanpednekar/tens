// @vitest-environment node
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { expect, test } from 'vitest'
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
    expect(lightInk.value.solid).not.toBe(light.value.solid)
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

test('the ten bars match the trailer title frame in a single default-theme ink', async () => {
  const { data, info } = await sharp(read('ios/App/App/AppIcon.icon/Assets/Signal.png'))
    .flatten({ background: themes.dark.color.page }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const pixel = (x, y) => {
    const i = (y * info.width + x) * 3
    return data.subarray(i, i + 3).toString('hex')
  }
  const { accent, page } = themes.dark.color
  expect(pixel(0, 0)).toBe(page.slice(1).toLowerCase())
  // At the center of each round-ended bar, compare the actual raster tip
  // against frame 673's source heights after uniformly scaling and centering.
  const expected = [634, 604, 570, 538, 514, 497, 482, 459, 419, 361]
  let previous = info.height
  for (const [index, top] of expected.entries()) {
    const x = Math.round(195.125 + index * 70.4167)
    const start = Array.from({ length: info.height }, (_, y) => y)
      .find(y => pixel(x, y) === accent.slice(1).toLowerCase())
    expect(Math.abs(start - top)).toBeLessThanOrEqual(1)
    expect(start).toBeLessThan(previous)
    expect(pixel(x, 654)).toBe(accent.slice(1).toLowerCase())
    expect(pixel(x + 30, 654)).toBe(page.slice(1).toLowerCase())
    previous = start
  }
})
