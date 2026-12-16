// @vitest-environment node
import { generateKeyPairSync, verify } from 'node:crypto'
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { assertDispatch, makeAscToken, makeAscTransport, stageDraftScreenshots } from './asc-draft-screenshots.mjs'
import { PRODUCTION_SLOTS, sha256 } from './production-draft.mjs'

const env = {
  GITHUB_EVENT_NAME: 'workflow_dispatch', GITHUB_REPOSITORY: 'mohanpednekar/tens', GITHUB_ACTOR: 'mohanpednekar',
  GITHUB_TRIGGERING_ACTOR: 'mohanpednekar', GITHUB_REF: 'refs/heads/main',
  GITHUB_WORKFLOW_REF: 'mohanpednekar/tens/.github/workflows/asc-draft-screenshots.yml@refs/heads/main',
  TENS_DRAFT_MODE: 'apply', TENS_DRAFT_MANIFEST_SHA256: 'a'.repeat(64), TENS_DRAFT_VERSION: '26.12.16', TENS_DRAFT_BUILD: '211',
}
const receipt = {
  profile: 'production', appStoreVersion: '26.12.16', buildNumber: '211',
  appleBuildId: '75c59cb4-0f41-45b6-8b6a-3cf5c8a76bb4',
  sourceSha: 'a'.repeat(40), featureTableBlob: 'b'.repeat(40),
}
const scenes = ['foundry', 'factory', 'progress']
const files = new Map()
const placementGroups = { iphoneLarge: 'IPHONE_LARGE_PROFILE', ipad13: 'IPAD_13_PROFILE', ipadMini: 'IPAD_MINI_PROFILE' }
const keySlot = file => file.split('-')[0]
const attrs = (id, type, attributes, relationships = undefined) => ({ id, type, attributes, relationships })
const linked = (type, id) => ({ data: { type, id } })
const slug = slot => `spec-${slot}`
const flags = { platform: 'IOS', versionString: '26.12.16', appVersionState: 'PREPARE_FOR_SUBMISSION', releaseType: 'MANUAL' }
const ready = 'PREPARE_FOR_SUBMISSION'
const placed = 'PARENT_PREPARE_FOR_SUBMISSION'
const category = 'APP_SCREENSHOTS_AND_PREVIEWS'
const catalog = (maxCount = 10) => [attrs('1', 'appAssetLibraryRefData', {
  features: [{ featureId: 'APP_STORE_VERSIONS', placementPolicies: [{ placementType: 'APP_SCREENSHOT', groupLimits: [
    { groupIds: Object.values(placementGroups), maxCount },
  ] }] }],
  placementProfileGroups: Object.entries(placementGroups).map(([slot, value]) => ({
    placementProfileGroupId: value, displayClassId: slot,
  })),
  placementTypes: [{
    placementTypeId: 'APP_SCREENSHOT', acceptsAssetCategories: [category],
    specMappings: Object.entries(placementGroups).map(([slot, value]) => ({ placementGroupId: value, specs: [slug(slot)] })),
  }],
  displayClasses: Object.keys(placementGroups).map(slot => ({ displayClassId: slot, deviceFamily: PRODUCTION_SLOTS[slot].deviceFamily })),
  imageSpecs: Object.entries(PRODUCTION_SLOTS).filter(([slot]) => Object.hasOwn(placementGroups, slot)).map(([slot, { size: [width, height] }]) => ({
    specId: slug(slot), mimeTypes: ['image/png'], maxFileSize: 1_000_000,
    dimensions: { minWidth: width, maxWidth: width, minHeight: height, maxHeight: height },
  })),
})]
let manifest
beforeAll(async () => {
  const images = []
  for (const [slot, { size: [width, height] }] of Object.entries(PRODUCTION_SLOTS).filter(([slot]) => Object.hasOwn(placementGroups, slot))) {
    for (const [i, scene] of scenes.entries()) {
      const name = `${slot}-${scene}.png`
      const bytes = await sharp({ create: { width, height, channels: 3, background: { r: 20 + i, g: 33, b: 50 } } }).png().toBuffer()
      files.set(name, bytes)
      images.push({ slot, scene, filename: name, feature: scene === 'progress' ? 'achievements' : scene, sha256: sha256(bytes) })
    }
  }
  manifest = { ...receipt, capture: 'ios-native', locale: 'en-US', placementGroups, images }
})

function scenario(opts = {}) {
  const images = new Map()
  const library = new Map()
  const actions = []
  let id = 0
  const draft = attrs('version1', 'appStoreVersions', { ...flags, ...opts.version })
  const build = attrs(opts.buildId ?? receipt.appleBuildId, 'builds', {
    version: '211', processingState: 'VALID', expired: false, buildAudienceType: 'APP_STORE_ELIGIBLE', ...opts.build,
  })
  const placement = (assetId, group, id) => attrs(id, 'appAssetLibraryPlacements', {
    placementType: 'APP_SCREENSHOT', mediaType: 'IMAGE', placementGroup: group, state: placed,
  }, { image: linked('appAssetLibraryImages', assetId) })
  const original = placement('manual-image', placementGroups.iphoneLarge, 'human-placement')
  const placementData = Object.values(placementGroups).map(group => [group, group === placementGroups.iphoneLarge ? [original] : []])
  const placements = new Map(placementData)
  const api = {
    get: vi.fn(async path => {
      if (path === '/v1/apps/6841083265') return attrs('6841083265', 'apps', { bundleId: opts.bundleId ?? 'com.mohanpednekar.tens' })
      if (path === '/v1/apps/6841083265/assetLibrary') return attrs('library', 'appAssetLibraries', {})
      if (path === '/v1/appStoreVersions/version1') return draft
      if (path === '/v1/appStoreVersions/version1/build') return build
      if (path.startsWith('/v1/appAssetLibraryImages/')) {
        const image = images.get(path.split('/').at(-1))
        if (image.attributes.state === 'UPLOAD_COMPLETE' && !opts.stuckProcessing) {
          const slot = keySlot(image.attributes.fileName)
          const [width, height] = PRODUCTION_SLOTS[slot].size
          image.attributes = {
            ...image.attributes, state: opts.failProcessing ? 'FAILED' : ready,
            imageAsset: { width, height }, specId: opts.wrongSpec ? 'wrong' : slug(slot),
          }
        }
        return image
      }
      throw new Error(`Unexpected read ${path}`)
    }),
    list: vi.fn(async path => {
      const { pathname, searchParams } = new URL(path, 'https://api.appstoreconnect.apple.com')
      if (pathname.endsWith('/appStoreVersions')) return [draft]
      if (pathname.endsWith('/appStoreVersionLocalizations')) return [attrs('locale-en-US', 'appStoreVersionLocalizations', { locale: opts.locale ?? 'en-US' })]
      if (pathname === '/v1/appAssetLibraryRefData') return opts.ref ?? catalog(opts.maxCount)
      if (pathname.endsWith('/images')) return [...library.values()].filter(a => a.attributes.referenceName === searchParams.get('filter[referenceName]'))
      if (pathname.endsWith('/placements')) {
        expect(pathname).toBe('/v1/appStoreVersionLocalizations/locale-en-US/placements')
        const group = searchParams.get('filter[placementGroup]')
        return [...placements.get(group)]
      }
      throw new Error(`Unexpected list ${path}`)
    }),
    create: vi.fn(async (path, payload) => {
      actions.push(path)
      if (path === '/v1/appAssetLibraryImages') {
        expect(payload.data.relationships.assetLibrary.data.id).toBe('library')
        const { fileSize } = payload.data.attributes
        const x = attrs(`image-${++id}`, 'appAssetLibraryImages', {
          ...payload.data.attributes, state: 'AWAITING_UPLOAD', uploadOperations: [{
            method: 'PUT', offset: 0, length: fileSize - (opts.incompleteRanges ? 1 : 0),
            url: `https://store-030.blobstore.apple.com/image-${id}`, requestHeaders: [{ name: 'Content-Type', value: 'image/png' }],
          }],
        })
        images.set(x.id, x); library.set(x.id, x)
        return x
      }
      if (path === '/v1/appAssetLibraryPlacements') {
        const { image, appStoreVersionLocalization } = payload.data.relationships
        expect(Object.keys(payload.data.relationships).sort()).toEqual(['appStoreVersionLocalization', 'image'])
        expect(appStoreVersionLocalization.data.id).toBe('locale-en-US')
        const group = payload.data.attributes.placementGroup
        const target = placement(image.data.id, group, `placed-${++id}`)
        if (opts.reorderPlacements) placements.get(group).unshift(target)
        else placements.get(group).push(target)
        if (opts.losePlacementOnce && actions.filter(p => p === path).length === 1) throw new Error('Lost placement response')
        return target
      }
      throw new Error(`Unexpected write ${path}`)
    }),
    part: vi.fn(async (op, bytes) => {
      actions.push('part')
      const id = new URL(op.url).pathname.slice(1)
      const source = images.get(id)
      expect(bytes.equals(files.get(source.attributes.fileName))).toBe(true)
      if (opts.failPartOnce && actions.filter(a => a === 'part').length === 1) throw new Error('Lost upload connection')
    }),
    commit: vi.fn(async id => {
      actions.push('commit')
      images.get(id).attributes.state = 'UPLOAD_COMPLETE'
    }),
  }
  return { api, actions, original, placements, draft, build, images }
}
const run = (s, options = {}) => stageDraftScreenshots({
  ...options, api: s.api, receipt: options.receipt ?? receipt, manifest: options.manifest ?? manifest,
  readImage: name => files.get(name), mode: options.mode ?? 'apply', polls: 2, pause: async () => {},
})

test('plan reads exact draft, checks storage limits and reports all nine placements without mutation', async () => {
  const s = scenario()
  const r = await run(s, { mode: 'plan' })
  expect(r.status).toBe('plan-only')
  expect(r.planned).toHaveLength(9)
  expect(s.actions).toEqual([])
})

test('fully uploads an approved set, preserves manual assets, verifies readback and reruns with zero writes', async () => {
  const s = scenario()
  expect((await run(s)).screenshots).toHaveLength(9)
  expect(s.placements.get(placementGroups.iphoneLarge)[0]).toBe(s.original)
  expect(s.api.create).toHaveBeenCalledTimes(18)
  expect(s.api.part).toHaveBeenCalledTimes(9)
  expect(s.api.commit).toHaveBeenCalledTimes(9)
  const n = s.actions.length
  expect((await run(s)).screenshots).toHaveLength(9)
  expect(s.actions).toHaveLength(n)
})

test.each([{ failPartOnce: true }, { losePlacementOnce: true }])('recovers interrupted uploads and uncertain placement responses without duplicates %o', async opts => {
  const s = scenario(opts)
  await expect(run(s)).rejects.toThrow(/Lost/)
  await expect(run(s)).resolves.toMatchObject({ status: 'draft-screenshots-verified' })
  expect(s.images.size).toBe(9)
  expect(s.placements.get(placementGroups.iphoneLarge)).toHaveLength(4)
  expect(s.placements.get(placementGroups.ipad13)).toHaveLength(3)
})

test.each([
  [{ version: { appVersionState: 'READY_FOR_REVIEW' } }, /status/],
  [{ version: { releaseType: 'AFTER_APPROVAL' } }, /manual release/],
  [{ version: { versionString: '26.12.17' } }, /exact iOS/],
  [{ build: { version: '219' } }, /attached build/],
  [{ buildId: 'another-id' }, /attached build/],
  [{ build: { buildAudienceType: 'INTERNAL_ONLY' } }, /attached build/],
  [{ build: { processingState: 'PROCESSING' } }, /attached build/],
  [{ bundleId: 'com.other.app' }, /not TENS/],
  [{ locale: 'en-GB' }, /en-US/],
  [{ maxCount: 3 }, /empty slots/],
])('never mutates the account for mismatched draft, build, locale or capacity %o', async (opts, pattern) => {
  const s = scenario(opts)
  await expect(run(s)).rejects.toThrow(pattern)
  expect(s.actions).toEqual([])
})

test.each([
  [{ incompleteRanges: true }, /incomplete/],
  [{ stuckProcessing: true }, /did not process/],
  [{ failProcessing: true }, /processing failed/],
  [{ wrongSpec: true }, /approved dimensions and spec/],
])('part or processing failure cannot create placements %o', async (opts, pattern) => {
  const s = scenario(opts)
  await expect(run(s)).rejects.toThrow(pattern)
  expect(s.actions).not.toContain('/v1/appAssetLibraryPlacements')
})

test('existing placement and newly confirmed order must not change; no ordering or delete fallback', async () => {
  const s = scenario({ reorderPlacements: true })
  await expect(run(s)).rejects.toThrow(/concurrently/)
  expect(s.actions.filter(a => a === '/v1/appAssetLibraryPlacements')).toHaveLength(1)
  expect(s.placements.get(placementGroups.iphoneLarge)).toContain(s.original)
})

test('a browser capture cannot be labeled eligible by dimensions alone', async () => {
  const s = scenario()
  await expect(run(s, { manifest: { ...manifest, capture: 'browser' } })).rejects.toThrow(/native captures/)
  expect(s.api.get).not.toHaveBeenCalled()
})

test.each([
  { GITHUB_EVENT_NAME: 'push' }, { GITHUB_REF: 'refs/heads/dot/draft' }, { GITHUB_ACTOR: 'someone' },
  { GITHUB_TRIGGERING_ACTOR: 'someone' }, { GITHUB_REPOSITORY: 'someone/fork' }, { GITHUB_WORKFLOW_REF: 'not-main' },
  { TENS_DRAFT_MODE: 'submit' }, { TENS_DRAFT_VERSION: '26.02.30' }, { TENS_DRAFT_BUILD: '0' },
  { TENS_DRAFT_MANIFEST_SHA256: 'unsafe' },
])('requires a bound owner dispatch and manifest approval %o', bad => {
  expect(() => assertDispatch(env)).not.toThrow()
  expect(() => assertDispatch({ ...env, ...bad })).toThrow(/owner-initiated/)
})

test('creates ES256 JWTs only with expected key format and a short Apple audience-bound lifetime', () => {
  expect(() => makeAscToken({})).toThrow(/missing/)
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' })
  const creds = { ASC_KEY_ID: 'FAKE123456', ASC_ISSUER_ID: receipt.appleBuildId, ASC_KEY_P8: privateKey.export({ type: 'pkcs8', format: 'pem' }) }
  const [h, p, s] = makeAscToken(creds, () => 900_000)().split('.')
  expect(JSON.parse(Buffer.from(p, 'base64url'))).toMatchObject({ aud: 'appstoreconnect-v1', iat: 900, exp: 1200 })
  expect(verify('SHA256', Buffer.from(`${h}.${p}`), { key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(s, 'base64url'))).toBe(true)
})

test.each([401, 403, 409, 429, 503])('Apple HTTP %s fails without printing a token, server detail or presigned URL', async status => {
  const secret = 'secret-token'
  const fetcher = vi.fn(async () => new Response(JSON.stringify({ detail: secret }), { status }))
  const api = makeAscTransport({ mode: 'apply', token: () => secret, fetcher })
  await expect(api.get('/v1/apps/6841083265')).rejects.toThrow(`HTTP ${status}`)
  expect(fetcher).toHaveBeenCalledTimes(1)
})

test('restricts transport to draft screenshot writes and refuses external pagination or presigned hosts', async () => {
  const fetcher = vi.fn(async () => new Response(JSON.stringify({ data: [], links: { next: 'https://evil.invalid/v1/appAssetLibraryRefData' } })))
  const api = makeAscTransport({ mode: 'apply', token: () => 'fake', fetcher })
  const readonly = makeAscTransport({ mode: 'plan', token: () => 'fake', fetcher })
  await expect(api.create('/v1/reviewSubmissions', {})).rejects.toThrow(/does not allow/)
  await expect(api.create('/v1/appStoreVersionReleaseRequests', {})).rejects.toThrow(/does not allow/)
  await expect(api.create('/v1/appStoreVersionLocalizations', {})).rejects.toThrow(/does not allow/)
  await expect(readonly.create('/v1/appAssetLibraryPlacements', {})).rejects.toThrow(/does not allow/)
  await expect(api.part({ method: 'PUT', url: 'https://evil.invalid' }, Buffer.alloc(5))).rejects.toThrow(/non-Apple/)
  await expect(api.part({ method: 'PUT', url: 'https://store-030.blobstore.apple.com/image', requestHeaders: [{ name: 'Authorization', value: 'fake' }] }, Buffer.alloc(5))).rejects.toThrow(/invalid Apple upload headers/)
  await expect(api.list('/v1/appAssetLibraryRefData')).rejects.toThrow(/pagination/)
  await expect(api.create('/v1/appAssetLibraryPlacements', {
    data: { type: 'appAssetLibraryPlacements', attributes: { placementType: 'APP_SCREENSHOT', placementGroup: 'IPAD_13_PROFILE' },
      relationships: { image: linked('appAssetLibraryImages', 'image1'), appCustomProductPageLocalization: linked('appCustomProductPageLocalizations', 'other') } },
  })).rejects.toThrow(/does not allow/)
  expect(fetcher).toHaveBeenCalledTimes(1)
})

test('a draft changed after read-only preflight cannot reserve or place more images', async () => {
  const s = scenario()
  const original = s.api.get.getMockImplementation()
  let reads = 0
  s.api.get = vi.fn(async path => {
    if (path === '/v1/appStoreVersions/version1' && ++reads === 2) s.draft.attributes.appVersionState = 'WAITING_FOR_REVIEW'
    return original(path)
  })
  await expect(run(s)).rejects.toThrow(/no further writes/)
  expect(s.actions).toEqual([])
})

test('workflow is explicit only and cannot call a release lane', () => {
  const workflow = readFileSync('.github/workflows/asc-draft-screenshots.yml', 'utf8')
  expect(workflow).toMatch(/^on:\n  workflow_dispatch:/m)
  expect(workflow).not.toMatch(/^  (push|pull_request|schedule|workflow_run):/m)
  expect(workflow).toContain("github.triggering_actor == 'mohanpednekar'")
  expect(workflow).toContain('environment: store-release')
  expect(workflow).not.toMatch(/fastlane|submit_for_review|automatic_release|ASC.*DELETE/i)
})
