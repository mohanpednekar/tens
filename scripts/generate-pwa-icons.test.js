// @vitest-environment node
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { expect, test } from 'vitest'

const read = file => readFileSync(new URL(`../${file}`, import.meta.url))

test('install and browser icons have the declared sizes and opaque colors', async () => {
  const icons = [
    ['public/pwa-192x192.png', 192], ['public/pwa-512x512.png', 512],
    ['public/pwa-maskable-512x512.png', 512], ['public/apple-touch-icon.png', 180],
    ['ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png', 1024],
  ]
  for (const [file, size] of icons) {
    const icon = sharp(read(file))
    expect(await icon.metadata()).toMatchObject({ width: size, height: size })
    if (size === 1024) expect((await icon.metadata()).hasAlpha).toBe(false)
    else expect((await icon.ensureAlpha().stats()).channels[3].min).toBe(255)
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
    const inMark = foreground ? data[i + 3] >= 32 : data[i] > 100 && data[i + 2] > 65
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

test('the ten visible bar tips rise monotonically with a gentle, varied cadence', async () => {
  const { data, info } = await sharp(read('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'))
    .removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const tops = Array.from({ length: 10 }, (_, index) => {
    const x = 188 + index * 72
    return Array.from({ length: info.height }, (_, y) => y).find(y => {
      const i = (y * info.width + x) * 3
      return Math.max(data[i], data[i + 1], data[i + 2]) > 120
    })
  })
  expect(tops.every(Number.isFinite)).toBe(true)
  const steps = tops.slice(1).map((top, index) => tops[index] - top)
  expect(Math.min(...steps)).toBeGreaterThan(0)
  const median = [...steps].sort((a, b) => a - b)[Math.floor(steps.length / 2)]
  expect(Math.max(...steps)).toBeLessThanOrEqual(1.35 * median)
  expect(Math.min(...steps)).toBeGreaterThanOrEqual(0.7 * median)
  expect(Math.max(...steps) - Math.min(...steps)).toBeGreaterThan(8)
})
