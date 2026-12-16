/**
 * Offline preflight and readback checks for an approved Grand Premiere
 * screenshot manifest. This module has no Apple credentials or write methods.
 */
import { createHash } from 'node:crypto'
import sharp from 'sharp'

export const PRODUCTION_SLOTS = Object.freeze({
  // https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/
  iphoneLarge: { size: [1320, 2868], deviceFamily: 'IPHONE' },
  iphoneFaceIdLarge: { size: [1284, 2778], deviceFamily: 'IPHONE' },
  iphone63: { size: [1206, 2622], deviceFamily: 'IPHONE' },
  ipad13: { size: [2752, 2064], required: true, deviceFamily: 'IPAD' },
  ipadMini: { size: [2266, 1488], deviceFamily: 'IPAD' },
})
const SCENES = new Set(['foundry', 'factory', 'progress'])
const FEATURES = Object.freeze(['foundry', 'factory', 'achievements'])
const HASH = /^[a-f\d]{64}$/

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')

export async function preflightProductionDraft({ receipt, draft, manifest, readImage }) {
  if (receipt?.profile !== 'production' || draft?.version !== receipt.appStoreVersion ||
      draft?.bundleId !== 'com.mohanpednekar.tens' || draft?.buildNumber !== receipt.buildNumber ||
      !receipt.appleBuildId || draft.appleBuildId !== receipt.appleBuildId ||
      draft?.state !== 'PREPARE_FOR_SUBMISSION' || draft?.releaseType !== 'MANUAL') {
    throw new Error('Editable manual-release TENS draft must match the exact verified production build.')
  }
  if (manifest?.profile !== 'production' || manifest?.locale !== 'en-US' ||
      !receipt.sourceSha || !receipt.featureTableBlob ||
      manifest.sourceSha !== receipt.sourceSha || manifest.featureTableBlob !== receipt.featureTableBlob ||
      !Array.isArray(manifest.images) || manifest.images.length === 0) {
    throw new Error('Screenshot manifest must match the approved production checkout and locale.')
  }
  const seen = new Set()
  const perSlot = new Map()
  // Store the inspected bytes; a later writer must send this same snapshot of
  // the files, not re-open mutable filenames after preflight.
  const approved = []
  for (const image of manifest.images) {
    const { slot, scene, filename, sha256: expected } = image
    if (!Object.hasOwn(PRODUCTION_SLOTS, slot) || !SCENES.has(scene) ||
        filename !== `${slot}-${scene}.png` || !HASH.test(expected) ||
        !FEATURES.includes(image.feature) ||
        image.feature !== (scene === 'progress' ? 'achievements' : scene)) {
      throw new Error('Unrecognized or non-premiere screenshot slot, scene, file or feature.')
    }
    if (seen.has(filename)) throw new Error(`Duplicate screenshot: ${filename}`)
    seen.add(filename)
    const bytes = Buffer.from(await readImage(filename))
    if (sha256(bytes) !== expected) throw new Error(`Screenshot bytes differ from the approved manifest: ${filename}`)
    const decoder = sharp(bytes, { failOn: 'warning', limitInputPixels: 6_000_000 })
    const meta = await decoder.metadata()
    const [width, height] = PRODUCTION_SLOTS[slot].size
    if (meta.format !== 'png' || meta.hasAlpha || meta.width !== width || meta.height !== height) {
      throw new Error(`Screenshot must be an opaque ${width} × ${height} PNG: ${filename}`)
    }
    // Metadata alone would let a truncated PNG past this checkpoint.
    await decoder.raw().toBuffer()
    approved.push({ ...image, bytes })
    perSlot.set(slot, (perSlot.get(slot) ?? 0) + 1)
  }
  for (const [slot, { required }] of Object.entries(PRODUCTION_SLOTS)) {
    const count = perSlot.get(slot) ?? 0
    if ((required || count > 0) && count !== SCENES.size) throw new Error(`Missing required screenshot scenes: ${slot}`)
  }
  if (!perSlot.has('iphoneLarge') && !perSlot.has('iphoneFaceIdLarge')) {
    throw new Error('Missing required large iPhone screenshots: use iphoneLarge or iphoneFaceIdLarge.')
  }
  return approved
}

// Apple asset records must be normalized by a future uploader after a fresh
// GET. A response from a file PUT or reservation alone is not completion.
export function verifyProductionScreenshotReadback(expected, actual) {
  if (!Array.isArray(actual) || actual.length !== expected.length) {
    throw new Error('App Store Connect screenshot readback is missing, partial, or contains unapproved assets.')
  }
  const seen = new Set()
  for (const [index, image] of expected.entries()) {
    const found = actual[index]
    if (!found?.id || seen.has(found.id) || found.slot !== image.slot ||
        found.filename !== image.filename || found.sha256 !== image.sha256 ||
        found.deliveryState !== 'COMPLETE') {
      throw new Error(`App Store Connect did not confirm the expected screenshot at position ${index + 1}.`)
    }
    seen.add(found.id)
  }
}
