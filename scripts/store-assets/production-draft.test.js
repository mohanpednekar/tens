// @vitest-environment node
import sharp from 'sharp'
import { preflightProductionDraft, PRODUCTION_SLOTS, sha256, verifyProductionScreenshotReadback } from './production-draft.mjs'

const receipt = {
  profile: 'production', appStoreVersion: '26.12.16', buildNumber: '211', appleBuildId: 'approved-build',
  sourceSha: 'a'.repeat(40), featureTableBlob: 'b'.repeat(40),
}
const draft = {
  bundleId: 'com.mohanpednekar.tens', version: receipt.appStoreVersion, buildNumber: receipt.buildNumber,
  appleBuildId: receipt.appleBuildId, state: 'PREPARE_FOR_SUBMISSION', releaseType: 'MANUAL',
}
const { profile, sourceSha, featureTableBlob } = receipt
const scenes = ['foundry', 'factory', 'progress']
const images = new Map()
let manifest, alternatives
const png = (width, height, channels = 3) => sharp({
  create: { width, height, channels, background: { r: 26, g: 28, b: 48, alpha: 0.4 } },
}).png().toBuffer()

beforeAll(async () => {
  const entries = []
  for (const [slot, { size }] of Object.entries(PRODUCTION_SLOTS)) {
    const bytes = await png(...size)
    for (const scene of scenes) {
      const filename = `${slot}-${scene}.png`
      images.set(filename, bytes)
      entries.push({ slot, scene, filename, feature: scene === 'progress' ? 'achievements' : scene, sha256: sha256(bytes) })
    }
  }
  manifest = { locale: 'en-US', profile, sourceSha, featureTableBlob,
    images: entries.filter(({ slot }) => ['iphoneLarge', 'ipad13', 'ipadMini'].includes(slot)) }
  alternatives = entries.filter(({ slot }) => ['iphone63', 'iphoneFaceIdLarge'].includes(slot))
})

const readImage = filename => images.get(filename)
const validate = (overrides = {}) => preflightProductionDraft({ receipt, draft, manifest, readImage, ...overrides })
const withImages = override => ({ ...manifest, images: override(manifest.images) })

test('all six required and three optional mini files pass preflight', async () => {
  const approved = await validate()
  expect(approved.map(({ filename }) => filename)).toEqual(manifest.images.map(({ filename }) => filename))
  expect(approved.every(item => sha256(item.bytes) === item.sha256)).toBe(true)
}, 15_000)

test('the smaller iPad slot is optional, but never a replacement for the required set', async () => {
  await expect(validate({ manifest: withImages(items => items.filter(({ slot }) => slot !== 'ipadMini')) })).resolves.toHaveLength(6)
  await expect(validate({ manifest: withImages(items => items.filter(({ slot }) => slot !== 'ipad13')) })).rejects.toThrow(/required.*ipad13/)
}, 15_000)

test('medium-only iPhone captures never satisfy the required coverage', async () => {
  const manifest = withImages(items => [...items.filter(({ slot }) => slot !== 'iphoneLarge'),
    ...alternatives.filter(({ slot }) => slot === 'iphone63')])
  await expect(validate({ manifest })).rejects.toThrow(/required large iPhone/)
})

test('accepts the large Face ID fallback with the required iPad and separate mini sets', async () => {
  const manifest = withImages(items => [...items.filter(({ slot }) => slot !== 'iphoneLarge'),
    ...alternatives.filter(({ slot }) => slot === 'iphoneFaceIdLarge')])
  await expect(validate({ manifest })).resolves.toHaveLength(9)
})

test.each([
  { releaseType: 'AFTER_APPROVAL' }, { state: 'WAITING_FOR_REVIEW' }, { bundleId: 'com.wrong.app' },
  { version: '26.12.17' }, { buildNumber: '212' }, { appleBuildId: 'not-the-approved-build' },
])('rejects wrong draft identity or unsafe release state %o', async mismatch => {
  await expect(validate({ draft: { ...draft, ...mismatch } })).rejects.toThrow(/exact verified production build/)
})

test.each([{ sourceSha: 'c'.repeat(40) }, { featureTableBlob: 'c'.repeat(40) }, { profile: 'beta' }, { locale: 'en-GB' }])(
  'rejects screenshots from the wrong source, flag set, profile or locale %o', async mismatch => {
    await expect(validate({ manifest: { ...manifest, ...mismatch } })).rejects.toThrow(/approved production checkout/)
  },
)

test.each([{ scene: 'min-it' }, { feature: 'multiplayer' }, { filename: '../outside.png' }, { slot: '__proto__' }])(
  'rejects out-of-scope or untrusted screenshot items %o', async mismatch => {
    await expect(validate({ manifest: withImages(([first, ...rest]) => [{ ...first, ...mismatch }, ...rest]) }))
      .rejects.toThrow(/non-premiere screenshot/)
  },
)

test('rejects a duplicate slot/scene even when the hash is approved', async () => {
  await expect(validate({ manifest: withImages(([first, ...rest]) => [first, first, ...rest]) })).rejects.toThrow(/Duplicate/)
})

test('rejects unapproved bytes even when the name and expected dimensions match', async () => {
  await expect(validate({ readImage: filename => Buffer.concat([readImage(filename), Buffer.from([0])]) }))
    .rejects.toThrow(/bytes differ/)
})

test.each([
  [1319, 2868, 3],
  [1320, 2868, 4],
])('rejects screenshot at %i × %i with %i channels despite matching hash', async (width, height, channels) => {
  const bytes = await png(width, height, channels)
  await expect(validate({
    manifest: withImages(([first, ...rest]) => [{ ...first, sha256: sha256(bytes) }, ...rest]),
    readImage: () => bytes,
  })).rejects.toThrow(/opaque 1320 × 2868 PNG/)
})

test('readback fails closed on partial, duplicate, mixed, reordered, processing or corrupted uploads', () => {
  const assets = manifest.images.map((item, i) => ({ ...item, id: `apple-${i}`, deliveryState: 'COMPLETE' }))
  expect(() => verifyProductionScreenshotReadback(manifest.images, assets)).not.toThrow()
  const [first, second, ...rest] = assets
  for (const bad of [
    assets.slice(0, -1), [...assets, first], [second, first, ...rest],
    [first, { ...second, id: first.id }, ...rest],
    [{ ...first, deliveryState: 'PROCESSING' }, second, ...rest],
    [{ ...first, deliveryState: 'FAILED' }, second, ...rest],
    [{ ...first, sha256: 'c'.repeat(64) }, second, ...rest],
  ]) expect(() => verifyProductionScreenshotReadback(manifest.images, bad)).toThrow()
})
