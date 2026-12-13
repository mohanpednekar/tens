import sharp from 'sharp'
import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import { themes } from '../src/theme/tokens.js'

// The official trailer's ten rounded signal bars, in the default Tens theme.
// Each bar is taller than the last. Changing the rate of that rise creates the
// wave: the silhouette rounds off in the middle, then steepens toward the end.
const PALETTE = themes.dark.color
const BG = PALETTE.page
const rgb = hex => hex.match(/[0-9a-f]{2}/gi).map(channel => Number.parseInt(channel, 16))
const INDIGO = rgb(PALETTE.accent)
const VIOLET = rgb(PALETTE.violet)
const GREEN = rgb(PALETTE.good)
const HEIGHTS = [44, 88, 143, 194, 229, 249, 262, 280, 306, 392]
const mix = (a, b, fraction) => a.map((channel, index) => Math.round(channel + (b[index] - channel) * fraction))
const color = channels => '#' + channels.map(channel => channel.toString(16).padStart(2, '0')).join('')

const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${body}</svg>`

const risingTen = ({ scale = 1, field = true, monochrome = false, tiny = false } = {}) => {
  // At 16 px a literal ten 0.75px bars blur. Use six heavier bars that
  // keep the same rising, rounded silhouette. All other sizes retain ten.
  const heights = tiny ? [52, 121, 187, 228, 251, 380] : HEIGHTS
  const width = tiny ? 96 : 48
  const gap = tiny ? 31 : 24
  const left = (1024 - heights.length * width - (heights.length - 1) * gap) / 2
  const gradients = []
  const bars = heights.map((height, index) => {
    const t = index / (heights.length - 1)
    const ink = t <= 0.55 ? mix(INDIGO, VIOLET, t / 0.55) : mix(VIOLET, GREEN, (t - 0.55) / 0.45)
    const x = left + index * (width + gap)
    const y = 666 - height
    const radius = Math.min(tiny ? 22 : 15, Math.floor(height / 3))
    const shape = (y, fill, extra = '') =>
      `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" ${extra}/>`
    if (monochrome) return shape(y, '#fff')
    gradients.push(`<linearGradient id="b${index}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop stop-color="${color(mix(ink, rgb(PALETTE.text), 0.25))}"/>
      <stop offset="100%" stop-color="${color(mix(ink, rgb(PALETTE.surfaceSunken), 0.19))}"/>
    </linearGradient>`)
    return [
      shape(y + 9, BG, 'opacity=".56"'),
      shape(y, `url(#b${index})`, `stroke="${color(mix(ink, rgb(PALETTE.text), 0.40))}" stroke-opacity=".62" stroke-width="2.5"`),
    ].join('')
  }).join('')
  return svg(`
    <defs>
      <linearGradient id="field" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop stop-color="${BG}"/><stop offset="53%" stop-color="${PALETTE.surface}"/><stop offset="100%" stop-color="${BG}"/>
      </linearGradient>
      <radialGradient id="violet"><stop stop-color="${PALETTE.violet}" stop-opacity=".18"/><stop offset="100%" stop-color="${PALETTE.violet}" stop-opacity="0"/></radialGradient>
      <radialGradient id="green"><stop stop-color="${PALETTE.good}" stop-opacity=".14"/><stop offset="100%" stop-color="${PALETTE.good}" stop-opacity="0"/></radialGradient>
      ${gradients.join('')}
    </defs>
    ${field ? `<rect width="1024" height="1024" fill="url(#field)"/>
      <ellipse cx="385" cy="509" rx="590" ry="535" fill="url(#violet)"/>
      <ellipse cx="701" cy="586" rx="466" ry="522" fill="url(#green)"/>` : ''}
    <g transform="translate(512 512) scale(${scale}) translate(-512 -512)">${bars}</g>`)
}

const targets = [
  { svg: risingTen(), size: 192, out: 'public/pwa-192x192.png' },
  { svg: risingTen(), size: 512, out: 'public/pwa-512x512.png' },
  { svg: risingTen({ scale: 0.9 }), size: 512, out: 'public/pwa-maskable-512x512.png' },
  { svg: risingTen(), size: 180, out: 'public/apple-touch-icon.png' },
]

for (const { svg, size, out } of targets) {
  const buffer = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()
  writeFileSync(out, buffer)
  console.log(`wrote ${out} (${size}x${size})`)
}

// favicon.ico: a minimal hand-built ICO container (no dependency beyond sharp, already a
// devDependency for the PNG rasterization above) embedding modern-format PNG frames directly —
// supported since Windows Vista, far simpler than the legacy BMP+AND-mask encoding, and what every
// current browser expects anyway. One frame per standard favicon size.
const buildIco = frames => {
  const HEADER_SIZE = 6
  const DIR_ENTRY_SIZE = 16
  const header = Buffer.alloc(HEADER_SIZE)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: 1 = icon
  header.writeUInt16LE(frames.length, 4)

  const dirEntries = []
  const dataChunks = []
  let offset = HEADER_SIZE + DIR_ENTRY_SIZE * frames.length
  for (const { size, buffer } of frames) {
    const entry = Buffer.alloc(DIR_ENTRY_SIZE)
    entry.writeUInt8(size >= 256 ? 0 : size, 0) // width (0 means 256)
    entry.writeUInt8(size >= 256 ? 0 : size, 1) // height
    entry.writeUInt8(0, 2) // color count (0 = no palette, true color)
    entry.writeUInt8(0, 3) // reserved
    entry.writeUInt16LE(1, 4) // color planes
    entry.writeUInt16LE(32, 6) // bits per pixel
    entry.writeUInt32LE(buffer.length, 8)
    entry.writeUInt32LE(offset, 12)
    dirEntries.push(entry)
    dataChunks.push(buffer)
    offset += buffer.length
  }

  return Buffer.concat([header, ...dirEntries, ...dataChunks])
}

const faviconSizes = [16, 32, 48]
const faviconFrames = await Promise.all(
  faviconSizes.map(async size => ({
    size,
    buffer: await sharp(Buffer.from(risingTen({ tiny: size === 16 }))).resize(size, size).png().toBuffer(),
  }))
)
writeFileSync('public/favicon.ico', buildIco(faviconFrames))
console.log(`wrote public/favicon.ico (${faviconSizes.join('/')})`)

// Native app icons/splash (Capacitor android/ + ios/ projects, #70). Every PNG `npx cap add`
// generated is overwritten in place at its own existing dimensions, so the set of densities stays
// whatever Capacitor's template ships. Skipped per platform when that project tree doesn't exist.
const pngSize = async file => {
  const { width, height } = await sharp(file).metadata()
  return { width, height }
}

const renderSquare = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()

// Splash: the transparent signal centered on the brand background, sized to 40% of the short edge.
const renderSplash = async ({ width, height }) => {
  const markSize = Math.round(Math.min(width, height) * 0.4)
  const mark = await renderSquare(risingTen({ field: false }), markSize)
  return sharp({ create: { width, height, channels: 4, background: BG } })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toBuffer()
}

const overwrite = async (file, render) => {
  const buffer = await render(await pngSize(file))
  writeFileSync(file, buffer)
  console.log(`wrote ${file}`)
}

const ANDROID_RES = 'android/app/src/main/res'
if (existsSync(ANDROID_RES)) {
  for (const dir of readdirSync(ANDROID_RES)) {
    const base = `${ANDROID_RES}/${dir}`
    if (dir.startsWith('mipmap-') && existsSync(`${base}/ic_launcher.png`)) {
      await overwrite(`${base}/ic_launcher.png`, ({ width }) => renderSquare(risingTen(), width))
      // Legacy (non-adaptive) round icon: never shown at minSdk 34 — the mipmap-anydpi-v26 adaptive
      // icon always wins — but kept on-brand since the template ships the file.
      await overwrite(`${base}/ic_launcher_round.png`, ({ width }) => renderSquare(risingTen({ scale: 0.9 }), width))
      // Adaptive-icon foreground: transparent, inside the 66/108 safe zone; the background layer is
      // the `ic_launcher_background` color resource (set to BG below).
      const adaptiveSize = (await pngSize(`${base}/ic_launcher_foreground.png`)).width
      for (const [suffix, monochrome] of [['foreground', false], ['monochrome', true]]) {
        const file = `${base}/ic_launcher_${suffix}.png`
        writeFileSync(file, await renderSquare(risingTen({ scale: 0.72, field: false, monochrome }), adaptiveSize))
        console.log(`wrote ${file}`)
      }
    }
    if (dir.startsWith('drawable') && existsSync(`${base}/splash.png`)) {
      await overwrite(`${base}/splash.png`, renderSplash)
    }
  }
  const bgColorFile = `${ANDROID_RES}/values/ic_launcher_background.xml`
  writeFileSync(
    bgColorFile,
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${BG.toUpperCase()}</color>\n</resources>\n`
  )
  console.log(`wrote ${bgColorFile}`)
}

const IOS_ASSETS = 'ios/App/App/Assets.xcassets'
if (existsSync(IOS_ASSETS)) {
  // iOS rejects app icons with an alpha channel, hence flatten().
  await overwrite(`${IOS_ASSETS}/AppIcon.appiconset/AppIcon-512@2x.png`, async ({ width }) =>
    sharp(await renderSquare(risingTen(), width)).flatten({ background: BG }).png().toBuffer()
  )
  for (const file of readdirSync(`${IOS_ASSETS}/Splash.imageset`).filter(f => f.endsWith('.png'))) {
    await overwrite(`${IOS_ASSETS}/Splash.imageset/${file}`, renderSplash)
  }
}
