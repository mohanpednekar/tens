import sharp from 'sharp'
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { themes } from '../src/theme/tokens.js'

// Official THIS IS TENS reveal, frame 673 (00:22.433 at 30 fps) in the
// published /projects/tens/official-trailer.mp4?v=3. The trailer has 27 px
// bars on 45 px centers, a 5 px corner radius, and a common baseline at 477.
// These heights are sampled at the same instant from pose() + signature_wave()
// in the trailer renderer. Replace the trailer's lighting with one flat ink.
const PALETTE = themes.dark.color
const BG = PALETTE.page
const HEIGHTS = [
  18.6858, 37.9663, 59.8018, 80.0223, 95.5350,
  106.3060, 116.0425, 130.8094, 156.0487, 193.5901,
]
const MARK_SCALE = 676 / 432
const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${body}</svg>`

const risingTen = ({ scale = 1, field = true, monochrome = false, tiny = false } = {}) => {
  // Browser chrome at 16 px can't resolve all ten gaps. Sample six heights
  // from the same frame at that size only; every other asset keeps the mark.
  const heights = tiny ? [0, 2, 4, 5, 7, 9].map(index => HEIGHTS[index]) : HEIGHTS
  const width = tiny ? 60 : 27
  const stride = tiny ? 80 : 45
  const left = -(stride * (heights.length - 1) + width) / 2
  const baseline = HEIGHTS.at(-1) / 2
  const fill = monochrome ? '#fff' : PALETTE.accent
  const bars = heights.map((height, index) =>
    `<rect x="${left + index * stride}" y="${baseline - height}" width="${width}" height="${height}" rx="${tiny ? 10 : 5}" fill="${fill}"/>`
  ).join('')
  return svg(`
    ${field ? `<rect width="1024" height="1024" fill="${BG}"/>` : ''}
    <g transform="translate(512 512) scale(${scale * MARK_SCALE})">${bars}</g>`)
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
  // Icon Composer derives system appearances from the transparent silhouette.
  // Convert the flat sRGB page token to the document's Display P3 encoding.
  const linear = BG.slice(1).match(/../g).map(pair => {
    const channel = parseInt(pair, 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  const toDisplayP3 = [
    [0.822462, 0.177538, 0],
    [0.033194, 0.966806, 0],
    [0.017083, 0.072397, 0.910520],
  ]
  const encoded = toDisplayP3.map(row => {
    const v = row.reduce((sum, multiplier, i) => sum + multiplier * linear[i], 0)
    return (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055).toFixed(5)
  })
  const composerPath = 'ios/App/App/AppIcon.icon'
  mkdirSync(`${composerPath}/Assets`, { recursive: true })
  writeFileSync(`${composerPath}/Assets/Signal.png`, await renderSquare(risingTen({ field: false }), 1024))
  const composition = {
    fill: { solid: `display-p3:${encoded.join(',')},1.00000` },
    groups: [{
      layers: [{
        'fill-specializations': [{ appearance: 'tinted', value: { solid: 'extended-gray:1.00000,1.00000' } }],
        'image-name': 'Signal.png',
        name: 'Title Reveal Signal',
      }],
    }],
    'supported-platforms': { squares: 'shared' },
  }
  writeFileSync(`${composerPath}/icon.json`, JSON.stringify(composition, null, 2) + '\n')
  for (const file of readdirSync(`${IOS_ASSETS}/Splash.imageset`).filter(f => f.endsWith('.png'))) {
    await overwrite(`${IOS_ASSETS}/Splash.imageset/${file}`, renderSplash)
  }
}
