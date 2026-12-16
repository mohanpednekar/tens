import { createPrivateKey, sign } from 'node:crypto'
import { lstat, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { setTimeout as sleep } from 'node:timers/promises'
import { isAppStoreDateVersion } from '../bump-version.mjs'
import { PRODUCTION_SLOTS, preflightProductionDraft, sha256, verifyProductionScreenshotReadback } from './production-draft.mjs'

const API = 'https://api.appstoreconnect.apple.com'
const REPO = 'mohanpednekar/tens'
const APP_ID = '6841083265'
const BUNDLE = 'com.mohanpednekar.tens'
const LOCALE = 'en-US'
const PLATFORM = 'IOS'
const SCREENSHOT = 'APP_SCREENSHOT'
const CATEGORY = 'APP_SCREENSHOTS_AND_PREVIEWS'
const DRAFT = 'PREPARE_FOR_SUBMISSION'
const PLACED = 'PARENT_PREPARE_FOR_SUBMISSION'
const PATH_ID = /^[A-Za-z0-9_-]{1,100}$/
const UUID = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i
const HASH = /^[a-f\d]{64}$/
const MAX_BYTES = 10_000_000
const identity = (resource, type) => {
  if (resource?.type !== type || !PATH_ID.test(resource?.id ?? '')) throw new Error(`Invalid Apple ${type} record.`)
  return resource.id
}
const related = (resource, relation, type) => identity(resource?.relationships?.[relation]?.data, type)
const single = (items, label) => {
  if (items.length !== 1) throw new Error(`Expected exactly one ${label}; left unchanged.`)
  return items[0]
}
const link = (type, id) => ({ data: { type, id } })
const write = (type, attributes, relationships) => ({ data: { type, attributes, relationships } })
const q = values => `?${new URLSearchParams(values)}`

export function assertDispatch(env) {
  if (env.GITHUB_EVENT_NAME !== 'workflow_dispatch' || env.GITHUB_REPOSITORY !== REPO ||
      env.GITHUB_REF !== 'refs/heads/main' || env.GITHUB_ACTOR !== 'mohanpednekar' ||
      env.GITHUB_TRIGGERING_ACTOR !== 'mohanpednekar' ||
      env.GITHUB_WORKFLOW_REF !== `${REPO}/.github/workflows/asc-draft-screenshots.yml@refs/heads/main` ||
      !['plan', 'apply'].includes(env.TENS_DRAFT_MODE) ||
      !HASH.test(env.TENS_DRAFT_MANIFEST_SHA256 ?? '') ||
      !isAppStoreDateVersion(env.TENS_DRAFT_VERSION) ||
      !/^[1-9]\d*$/.test(env.TENS_DRAFT_BUILD ?? '')) {
    throw new Error('Expected an owner-initiated main-branch draft screenshot workflow with an approved manifest, version and build.')
  }
}

export function makeAscToken(env, now = () => Date.now()) {
  const { ASC_KEY_ID: keyId, ASC_ISSUER_ID: issuer, ASC_KEY_P8: privateKey } = env
  if (!/^[A-Z0-9]{10}$/.test(keyId ?? '') || !UUID.test(issuer ?? '') || !privateKey?.trim()) {
    throw new Error('App Store Connect key, issuer, or private key is missing or malformed.')
  }
  let key
  try {
    key = createPrivateKey(privateKey)
    if (key.asymmetricKeyType !== 'ec' || key.asymmetricKeyDetails?.namedCurve !== 'prime256v1') throw new Error()
  } catch {
    throw new Error('Expected a valid App Store Connect ES256 private key.')
  }
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url')
  return () => {
    const iat = Math.floor(now() / 1000)
    const payload = `${encode({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${encode({ iss: issuer, iat, exp: iat + 300, aud: 'appstoreconnect-v1' })}`
    const signature = sign('SHA256', Buffer.from(payload), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')
    return `${payload}.${signature}`
  }
}

const READ = /^\/v1\/(?:apps\/6841083265(?:\/(?:appStoreVersions|assetLibrary))?|appStoreVersions\/[A-Za-z0-9_-]+(?:\/(?:build|appStoreVersionLocalizations))?|appStoreVersionLocalizations\/[A-Za-z0-9_-]+\/placements|appAssetLibraryRefData|appAssetLibraries\/[A-Za-z0-9_-]+\/images|appAssetLibraryImages\/[A-Za-z0-9_-]+)$/
const CREATE = /^\/v1\/(?:appAssetLibraryImages|appAssetLibraryPlacements)$/
const COMMIT = /^\/v1\/appAssetLibraryImages\/[A-Za-z0-9_-]+$/
const onlyKeys = (obj, keys) => Boolean(obj && Object.keys(obj).sort().join() === [...keys].sort().join())
function allowCreate(path, body) {
  const data = body?.data
  if (!onlyKeys(body, ['data']) || !onlyKeys(data, ['type', 'attributes', 'relationships'])) return false
  const { attributes: a, relationships: rel } = data
  const hasLink = (relation, type) => onlyKeys(rel[relation], ['data']) &&
    onlyKeys(rel[relation].data, ['type', 'id']) && rel[relation].data.type === type && PATH_ID.test(rel[relation].data.id ?? '')
  if (path === '/v1/appAssetLibraryImages') {
    return data.type === 'appAssetLibraryImages' && onlyKeys(rel, ['assetLibrary']) &&
      hasLink('assetLibrary', 'appAssetLibraries') && onlyKeys(a, ['fileName', 'fileSize', 'referenceName', 'category']) &&
      /^(iphoneLarge|iphoneFaceIdLarge|iphone63|ipad13|ipadMini)-(foundry|factory|progress)\.png$/.test(a.fileName ?? '') &&
      Number.isInteger(a.fileSize) && a.fileSize > 0 && a.fileSize <= MAX_BYTES &&
      typeof a.referenceName === 'string' && a.referenceName.startsWith('TENS/') && a.category === CATEGORY
  }
  return data.type === 'appAssetLibraryPlacements' && onlyKeys(rel, ['image', 'appStoreVersionLocalization']) &&
    hasLink('image', 'appAssetLibraryImages') && hasLink('appStoreVersionLocalization', 'appStoreVersionLocalizations') &&
    onlyKeys(a, ['placementType', 'placementGroup']) && a.placementType === SCREENSHOT &&
    /^[A-Z][A-Z0-9_]{1,100}$/.test(a.placementGroup ?? '')
}
const assetPut = url => {
  const target = new URL(url)
  if (target.protocol !== 'https:' || target.port || target.username || target.password || target.hash ||
      !target.hostname.endsWith('.blobstore.apple.com')) throw new Error('Rejected a non-Apple upload destination.')
  return target
}
export function makeAscTransport({ mode, token, fetcher = fetch }) {
  async function request(method, target, body) {
    const url = new URL(target, API)
    if (url.origin !== API || url.username || url.password || url.hash) throw new Error('Rejected a non-Apple API destination.')
    const approved = method === 'GET' ? READ.test(url.pathname) :
      mode === 'apply' && !url.search && ((method === 'POST' && CREATE.test(url.pathname) && allowCreate(url.pathname, body)) ||
        (method === 'PATCH' && COMMIT.test(url.pathname) && JSON.stringify(body?.data?.attributes) === '{"uploaded":true}'))
    if (!approved) throw new Error('The draft screenshot transport does not allow that operation.')
    let response
    try {
      response = await fetcher(url, {
        method, redirect: 'error', signal: AbortSignal.timeout(30_000),
        headers: { Authorization: `Bearer ${token()}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
        ...(body ? { body: JSON.stringify(body) } : {}),
      })
    } catch {
      throw new Error(`Apple API ${method} failed. Check existing assets before retrying this manifest.`)
    }
    if (!response.ok) throw new Error(`Apple API ${method} returned HTTP ${response.status}. Check existing assets before retrying this manifest.`)
    try { return await response.json() } catch { throw new Error('Apple API returned unreadable data; check existing assets before retrying.') }
  }
  async function list(path) {
    const result = []
    const seen = new Set()
    const expected = new URL(path, API)
    let next = expected
    for (let count = 0; next && count < 100; count++) {
      next = new URL(next, API)
      if (next.origin !== API || next.pathname !== expected.pathname || seen.has(next.href)) throw new Error('Invalid Apple pagination.')
      seen.add(next.href)
      const response = await request('GET', next)
      if (!Array.isArray(response.data)) throw new Error('Expected an Apple list response.')
      result.push(...response.data)
      next = response.links?.next
    }
    if (next) throw new Error('Apple asset pagination exceeded the safe limit.')
    return result
  }
  return {
    get: async path => (await request('GET', path)).data,
    list,
    create: async (path, body) => (await request('POST', path, body)).data,
    commit: async assetId => (await request('PATCH', `/v1/appAssetLibraryImages/${assetId}`, {
      data: { type: 'appAssetLibraryImages', id: assetId, attributes: { uploaded: true } },
    })).data,
    part: async (operation, bytes) => {
      if (mode !== 'apply' || operation.method !== 'PUT') throw new Error('The approved workflow only permits image PUTs in apply mode.')
      const url = assetPut(operation.url)
      const headers = new Headers()
      for (const { name, value } of operation.requestHeaders ?? []) {
        if (!/^[\w-]+$/.test(name) || /^(authorization|cookie|proxy-authorization|host)$/i.test(name) ||
            headers.has(name) || typeof value !== 'string') throw new Error('Rejected invalid Apple upload headers.')
        headers.set(name, value)
      }
      let response
      try {
        response = await fetcher(url, { method: 'PUT', headers, body: bytes, redirect: 'error', signal: AbortSignal.timeout(60_000) })
      } catch {
        throw new Error('Apple screenshot part upload failed. Retry only this same approved manifest.')
      }
      if (!response.ok) throw new Error(`Apple screenshot part returned HTTP ${response.status}. Retry only this same approved manifest.`)
    },
  }
}

export function resolveScreenshotSlots(references, approved, groups) {
  const used = [...new Set(approved.map(image => image.slot))]
  const ref = single(references, 'Apple asset reference dataset').attributes
  const screenshot = single(ref.placementTypes.filter(p => p.placementTypeId === SCREENSHOT), 'screenshot placement type')
  if (!screenshot.acceptsAssetCategories.includes(CATEGORY)) throw new Error('Apple does not accept screenshot-category assets for this surface.')
  const policy = single(single(ref.features.filter(p => p.featureId === 'APP_STORE_VERSIONS'), 'App Store version feature')
    .placementPolicies.filter(p => p.placementType === SCREENSHOT), 'version screenshot placement policy')
  const result = new Map()
  for (const slot of used) {
    const groupId = groups?.[slot]
    if (!/^[A-Z][A-Z0-9_]{1,100}$/.test(groupId ?? '') || [...result.values()].some(s => s.groupId === groupId)) {
      throw new Error(`Manifest must name a distinct Apple display group for ${slot}.`)
    }
    const group = single(ref.placementProfileGroups.filter(p => p.placementProfileGroupId === groupId), 'Apple placement group')
    const display = single(ref.displayClasses.filter(d => d.displayClassId === group.displayClassId), 'Apple display class')
    if (display.deviceFamily !== PRODUCTION_SLOTS[slot].deviceFamily) {
      throw new Error(`Incorrect Apple device family for ${slot}.`)
    }
    const specs = single(screenshot.specMappings.filter(s => s.placementGroupId === groupId), 'Apple screenshot spec mapping').specs
    const [width, height] = PRODUCTION_SLOTS[slot].size
    const fits = ref.imageSpecs.filter(s => specs.includes(s.specId) && s.mimeTypes.includes('image/png') &&
      s.dimensions.minWidth === width && s.dimensions.maxWidth === width &&
      s.dimensions.minHeight === height && s.dimensions.maxHeight === height)
    const limit = single(policy.groupLimits.filter(l => l.groupIds.includes(groupId)), 'Apple display group limit').maxCount
    if (!fits.length || !Number.isInteger(limit) || limit < 1) throw new Error(`Apple no longer confirms the approved specs or capacity for ${slot}.`)
    const specIds = fits.map(a => a.specId)
    for (const image of approved.filter(a => a.slot === slot)) {
      if (!fits.some(s => Number.isInteger(s.maxFileSize) && image.bytes.length <= s.maxFileSize)) {
        throw new Error(`Screenshot exceeds Apple's size limit: ${image.filename}`)
      }
    }
    result.set(slot, { groupId, specIds, limit, width, height })
  }
  return result
}

function partsFor(operations, size) {
  if (!Array.isArray(operations) || operations.length === 0) throw new Error('Apple did not supply screenshot upload operations.')
  let at = 0
  const sorted = [...operations].sort((a, b) => a.offset - b.offset)
  for (const op of sorted) {
    if (op.method !== 'PUT' || !Number.isInteger(op.offset) || op.offset !== at ||
        !Number.isInteger(op.length) || op.length < 1 || (at += op.length) > size) {
      throw new Error('Apple returned an incomplete or overlapping upload range.')
    }
    assetPut(op.url)
  }
  if (at !== size) throw new Error('Apple returned an incomplete upload range.')
  return sorted
}

export async function stageDraftScreenshots({ api, receipt, manifest, readImage, mode, pause = sleep, polls = 30 }) {
  if (!['plan', 'apply'].includes(mode) || !UUID.test(receipt?.appleBuildId ?? '') ||
      !/^[a-f\d]{40}$/.test(receipt?.sourceSha ?? '') || !/^[a-f\d]{40}$/.test(receipt?.featureTableBlob ?? '') ||
      !isAppStoreDateVersion(receipt.appStoreVersion) || !/^[1-9]\d*$/.test(receipt.buildNumber) ||
      manifest?.buildNumber !== receipt.buildNumber || manifest?.appStoreVersion !== receipt.appStoreVersion ||
      manifest?.appleBuildId !== receipt.appleBuildId || manifest?.capture !== 'ios-native') {
    throw new Error('Expected native captures manually approved for the exact verified iOS version and build.')
  }
  const app = await api.get(`/v1/apps/${APP_ID}`)
  if (identity(app, 'apps') !== APP_ID || app.attributes?.bundleId !== BUNDLE) throw new Error('Apple app is not TENS.')
  const version = single((await api.list(`/v1/apps/${APP_ID}/appStoreVersions` + q({
    'filter[platform]': PLATFORM, 'filter[versionString]': receipt.appStoreVersion,
  }))).filter(v => v.attributes?.platform === PLATFORM && v.attributes.versionString === receipt.appStoreVersion), 'exact iOS App Store version')
  const versionId = identity(version, 'appStoreVersions')
  const versionPath = `/v1/appStoreVersions/${versionId}`
  async function assertDraft() {
    const fresh = await api.get(versionPath)
    const build = await api.get(`${versionPath}/build`)
    const state = fresh.attributes?.appVersionState ?? fresh.attributes?.appStoreState
    if (identity(fresh, 'appStoreVersions') !== versionId || fresh.attributes?.platform !== PLATFORM ||
        fresh.attributes.versionString !== receipt.appStoreVersion || state !== DRAFT || fresh.attributes.releaseType !== 'MANUAL' ||
        identity(build, 'builds') !== receipt.appleBuildId || build.attributes?.version !== receipt.buildNumber ||
        build.attributes?.processingState !== 'VALID' || build.attributes?.expired !== false ||
        build.attributes?.buildAudienceType !== 'APP_STORE_ELIGIBLE') {
      throw new Error('Draft version, status, attached build, or manual release setting changed; no further writes.')
    }
    return { bundleId: BUNDLE, version: fresh.attributes.versionString, state, releaseType: 'MANUAL', buildNumber: build.attributes.version, appleBuildId: build.id }
  }
  const approved = await preflightProductionDraft({ receipt, draft: await assertDraft(), manifest, readImage })
  const locale = single((await api.list(`${versionPath}/appStoreVersionLocalizations` + q({ 'filter[locale]': LOCALE })))
    .filter(v => v.attributes?.locale === LOCALE), 'en-US version localization')
  const localeId = identity(locale, 'appStoreVersionLocalizations')
  const libraryId = identity(await api.get(`/v1/apps/${APP_ID}/assetLibrary`), 'appAssetLibraries')
  const slots = resolveScreenshotSlots(await api.list('/v1/appAssetLibraryRefData'), approved, manifest.placementGroups)
  const paths = new Map()
  for (const [slot, spec] of slots) paths.set(slot, `/v1/appStoreVersionLocalizations/${localeId}/placements` + q({
    'filter[placementType]': SCREENSHOT, 'filter[placementGroup]': spec.groupId, include: 'image', sort: 'placementGroupPosition',
  }))
  const group = async slot => {
    const items = await api.list(paths.get(slot))
    const ids = new Set()
    for (const item of items) {
      const id = identity(item, 'appAssetLibraryPlacements')
      const a = item.attributes
      if (ids.has(id) || a?.placementType !== SCREENSHOT || a.placementGroup !== slots.get(slot).groupId || a.mediaType !== 'IMAGE') {
        throw new Error('Malformed or duplicate Apple placement readback; stopped safely.')
      }
      related(item, 'image', 'appAssetLibraryImages')
      ids.add(id)
    }
    return items
  }
  const keyFor = image => `TENS/${receipt.appStoreVersion}/${receipt.buildNumber}/${image.filename}/${image.sha256}`
  const validateAsset = (candidate, image) => {
    const id = identity(candidate, 'appAssetLibraryImages')
    const a = candidate.attributes
    if (a?.referenceName !== keyFor(image) || a.fileName !== image.filename ||
        a.fileSize !== image.bytes.length || a.category !== CATEGORY) {
      throw new Error(`Apple image does not match the approved reservation: ${image.filename}`)
    }
    return id
  }
  async function findAsset(image) {
    const found = (await api.list(`/v1/appAssetLibraries/${libraryId}/images` + q({
      'filter[referenceName]': keyFor(image),
    }))).filter(a => a.attributes?.referenceName === keyFor(image))
    if (found.length > 1) throw new Error(`Duplicate Apple reservations for ${image.filename}; no changes made to them.`)
    if (found.length) validateAsset(found[0], image)
    return found[0]
  }
  function verifyProcessed(asset, image, spec) {
    const id = validateAsset(asset, image)
    const a = asset.attributes
    if (a.state !== DRAFT || a.imageAsset?.width !== spec.width || a.imageAsset?.height !== spec.height ||
        !spec.specIds.includes(a.specId)) throw new Error(`Apple did not process ${image.filename} with the approved dimensions and spec.`)
    return id
  }
  const assets = new Map()
  const initial = new Map()
  const planned = []
  for (const image of approved) {
    const asset = await findAsset(image)
    if (asset && !['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', DRAFT].includes(asset.attributes.state)) {
      throw new Error(`Apple reservation for ${image.filename} is terminal; no automatic deletion or replacement.`)
    }
    if (asset) assets.set(image.filename, asset)
  }
  for (const [slot, spec] of slots) {
    const before = await group(slot)
    initial.set(slot, before)
    const set = approved.filter(i => i.slot === slot)
    const assetIdFor = image => assets.get(image.filename)?.id
    const requestedExisting = set.map(image => {
      const own = before.filter(p => related(p, 'image', 'appAssetLibraryImages') === assetIdFor(image))
      if (own.length > 1) throw new Error('Duplicate existing placements; no reorder or replacement attempted.')
      return own[0]
    })
    if (before.length + requestedExisting.filter(p => !p).length > spec.limit) {
      throw new Error(`Not enough empty slots for ${slot}; no screenshots will be deleted or replaced.`)
    }
    const present = requestedExisting.filter(Boolean).map(p => p.id)
    const actualOrder = before.filter(p => present.includes(p.id)).map(p => p.id)
    if (present.join() !== actualOrder.join() || requestedExisting.slice(present.length).some(Boolean)) {
      throw new Error('Existing approved placements are not an ordered prefix; no reordering performed.')
    }
    planned.push(...set.map((image, i) => ({ slot, filename: image.filename, alreadyPlaced: Boolean(requestedExisting[i]) })))
  }
  if (mode === 'plan') return { status: 'plan-only', versionId, localeId, planned }

  // Finish processing every approved image before changing any placement.
  for (const image of approved) {
    const spec = slots.get(image.slot)
    let asset = await findAsset(image)
    if (!asset) {
      await assertDraft()
      asset = await api.create('/v1/appAssetLibraryImages', write('appAssetLibraryImages', {
        fileName: image.filename, fileSize: image.bytes.length, referenceName: keyFor(image), category: CATEGORY,
      }, { assetLibrary: link('appAssetLibraries', libraryId) }))
    }
    const assetId = validateAsset(asset, image)
    const imagePath = `/v1/appAssetLibraryImages/${assetId}`
    if (asset.attributes.state === 'AWAITING_UPLOAD') {
      const upload = await api.get(imagePath)
      if (validateAsset(upload, image) !== assetId || upload.attributes.state !== 'AWAITING_UPLOAD') {
        throw new Error('Apple reservation changed; rerun the same approved manifest to reconcile.')
      }
      const operations = partsFor(upload.attributes.uploadOperations, image.bytes.length)
      await assertDraft()
      for (const op of operations) await api.part(op, image.bytes.subarray(op.offset, op.offset + op.length))
      await assertDraft()
      await api.commit(assetId)
    }
    for (let i = 0; i < polls; i++) {
      asset = await api.get(imagePath)
      if (validateAsset(asset, image) !== assetId) throw new Error('Apple changed the asset ID during processing.')
      if (asset.attributes.state === DRAFT) break
      if (!['AWAITING_UPLOAD', 'UPLOAD_COMPLETE'].includes(asset.attributes.state)) {
        throw new Error(`Apple processing failed for ${image.filename}; nothing will be deleted.`)
      }
      if (i < polls - 1) await pause(4000)
    }
    assets.set(image.filename, { ...asset, id: verifyProcessed(asset, image, spec) })
  }

  const observed = []
  for (const [slot, spec] of slots) {
    const set = approved.filter(i => i.slot === slot)
    const baseline = initial.get(slot)
    const expectedIds = baseline.map(p => p.id)
    for (const image of set) {
      await assertDraft()
      const before = await group(slot)
      if (before.map(p => p.id).join() !== expectedIds.join()) throw new Error('The editable screenshot group changed concurrently; stopped without replacing anything.')
      const assetId = assets.get(image.filename).id
      let placement = before.find(p => related(p, 'image', 'appAssetLibraryImages') === assetId)
      if (!placement) {
        if (before.length >= spec.limit) throw new Error('Apple screenshot group became full; stopped without deletion.')
        placement = await api.create('/v1/appAssetLibraryPlacements', write('appAssetLibraryPlacements', {
          placementType: SCREENSHOT, placementGroup: spec.groupId,
        }, {
          image: link('appAssetLibraryImages', assetId),
          appStoreVersionLocalization: link('appStoreVersionLocalizations', localeId),
        }))
        const id = identity(placement, 'appAssetLibraryPlacements')
        if (expectedIds.includes(id)) throw new Error('Apple returned an existing placement ID when creating a new one.')
        expectedIds.push(id)
        let visible = false
        for (let i = 0; i < polls; i++) {
          const snapshot = await group(slot)
          const confirmed = snapshot.find(p => p.id === id)
          if (confirmed && related(confirmed, 'image', 'appAssetLibraryImages') !== assetId) {
            throw new Error('Apple created a placement with the wrong image.')
          }
          if (confirmed?.attributes?.state === 'FAILED') throw new Error('Apple reported a failed screenshot placement.')
          if (confirmed) { visible = true; break }
          if (i < polls - 1) await pause(4000)
        }
        if (!visible) throw new Error('Apple has not confirmed the newly created placement; check the draft before retrying.')
      }
    }
    // Re-read placement membership/order. Never issue an ordering request.
    let after = []
    for (let i = 0; i < polls; i++) {
      after = await group(slot)
      if (after.some(p => p.attributes?.state === 'FAILED')) throw new Error('Apple reported a failed screenshot placement.')
      if (after.map(p => p.id).join() === expectedIds.join() && after.every(p => p.attributes?.state === PLACED)) break
      if (i < polls - 1) await pause(4000)
    }
    if (after.map(p => p.id).join() !== expectedIds.join() || after.some(p => p.attributes?.state !== PLACED)) {
      throw new Error('Apple did not confirm every existing and expected placement in order; verify the draft before retrying.')
    }
    const matched = after.filter(p => set.some(image => assets.get(image.filename).id === related(p, 'image', 'appAssetLibraryImages')))
    for (const position of matched) {
      const assetId = related(position, 'image', 'appAssetLibraryImages')
      const image = set.find(item => assets.get(item.filename).id === assetId)
      const remote = await api.get(`/v1/appAssetLibraryImages/${assetId}`)
      if (verifyProcessed(remote, image, spec) !== assetId) throw new Error('Apple readback asset changed.')
      // The new API does not echo a client checksum. The approved digest is
      // bound to the exact transmitted bytes by the immutable reservation
      // ID and digest-based reference name; the CDN may re-encode the image.
      observed.push({ id: position.id, slot, filename: image.filename, sha256: image.sha256, deliveryState: 'COMPLETE' })
    }
  }
  await assertDraft()
  const groupedExpected = [...slots.keys()].flatMap(slot => approved.filter(i => i.slot === slot))
  verifyProductionScreenshotReadback(groupedExpected, observed)
  return { status: 'draft-screenshots-verified', versionId, localeId, screenshots: observed }
}

async function cli(env) {
  assertDispatch(env)
  const { TENS_RC_RECEIPT, TENS_SCREENSHOT_BUNDLE, TENS_DRAFT_MANIFEST_SHA256, TENS_DRAFT_MODE } = env
  const receipt = JSON.parse(await readFile(TENS_RC_RECEIPT, 'utf8'))
  const folder = resolve(TENS_SCREENSHOT_BUNDLE)
  const readRegular = async name => {
    const path = resolve(folder, name)
    const stats = await lstat(path)
    if (!stats.isFile() || stats.size <= 0 || stats.size > MAX_BYTES) throw new Error('Unexpected or oversized file in approved screenshot bundle.')
    return readFile(path)
  }
  const bytes = await readRegular('manifest.json')
  if (sha256(bytes) !== TENS_DRAFT_MANIFEST_SHA256) throw new Error('Screenshot manifest differs from the approved SHA-256.')
  if (receipt.appStoreVersion !== env.TENS_DRAFT_VERSION || receipt.buildNumber !== env.TENS_DRAFT_BUILD) {
    throw new Error('The release receipt differs from the explicitly approved version and build number.')
  }
  const token = makeAscToken(env)
  const result = await stageDraftScreenshots({
    api: makeAscTransport({ mode: TENS_DRAFT_MODE, token }), receipt, manifest: JSON.parse(bytes),
    readImage: readRegular, mode: TENS_DRAFT_MODE,
  })
  console.log(JSON.stringify(result, null, 2))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  cli(process.env).catch(error => { console.error(error.message); process.exitCode = 1 })
}
