import { generateKeyPairSync, createVerify } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { FREE_THEME_STYLES } from '../src/services/config.js'
import { FREE_STYLE_IDS, addReviewScreenshot, findPricePoint, makeToken, parseArgs, productIdFor, productSpec, uploadParts } from './asc-iap-products.mjs'

const PAID_STYLES = ['tenspop', 'tensneon', 'tensretro', 'sherbet', 'mintchip', 'jelly', 'lagoon', 'lemonade']

describe('asc-iap-products', () => {
  it('builds a $0.99 product for each paid style within Apple limits', () => {
    for (const id of PAID_STYLES) {
      const spec = productSpec(id, { price: '0.99', bundlePrice: '9.99' })
      expect(spec.productId).toBe(productIdFor(id))
      expect(spec.price).toBe('0.99')
      expect(spec.displayName.length).toBeLessThanOrEqual(30)
      expect(spec.description.length).toBeLessThanOrEqual(45)
    }
    expect(productSpec('tenspop', { price: '0.99' })).toMatchObject({ productId: 'tens_theme_tenspop', displayName: 'Tens Pop theme' })
  })

  it('makes the All themes bundle at the bundle price, naming future themes and no ads', () => {
    const spec = productSpec('all', { price: '0.99', bundlePrice: '9.99' })
    expect(spec).toMatchObject({ productId: 'tens_theme_all', displayName: 'All themes', price: '9.99' })
    expect(spec.description).toMatch(/future/)
    expect(spec.description).toMatch(/no ads/)
  })

  it('makes no product for a free style, matching the game\'s free list', () => {
    expect([...FREE_STYLE_IDS].sort()).toEqual([...FREE_THEME_STYLES].sort())
    for (const id of FREE_STYLE_IDS) expect(() => productSpec(id, { price: '0.99' })).toThrow(/free style/)
  })

  it('rejects unknown styles, bad prices and over-long text', () => {
    expect(() => productSpec('nope', { price: '0.99' })).toThrow(/Unknown theme style/)
    expect(() => productSpec('tenspop', { price: '1' })).toThrow(/price/)
    const styles = { long: { label: 'L', description: 'x'.repeat(46) } }
    expect(() => productSpec('long', { price: '0.99', styles })).toThrow(/description/)
  })

  it('parses arguments with defaults', () => {
    expect(parseArgs(['--products=tenspop, all', '--dry-run'])).toEqual({ products: ['tenspop', 'all'], price: '0.99', bundlePrice: '9.99', reviewScreenshot: null, replaceRefusedScreenshot: false, dryRun: true })
    expect(() => parseArgs([])).toThrow(/--products/)
  })

  it('takes an optional review screenshot path', () => {
    expect(parseArgs(['--products=all']).reviewScreenshot).toBeNull()
    expect(parseArgs(['--products=all', '--review-screenshot=fastlane/iap-review/theme-styles.png']).reviewScreenshot)
      .toBe('fastlane/iap-review/theme-styles.png')
    for (const bad of ['/etc/passwd', 'fastlane/iap-review/../../secret.png', 'docs/a.png', 'fastlane/iap-review/a.jpg']) {
      expect(() => parseArgs(['--products=all', `--review-screenshot=${bad}`])).toThrow(/fastlane\/iap-review/)
    }
  })

  it('splits the screenshot into the byte ranges Apple asks for', () => {
    const file = Buffer.from('abcdefghij')
    const parts = uploadParts([
      { method: 'PUT', url: 'https://upload.example/1', offset: 0, length: 6, requestHeaders: [{ name: 'Content-Type', value: 'image/png' }] },
      { method: 'PUT', url: 'https://upload.example/2', offset: 6, length: 4, requestHeaders: [] },
    ], file)
    expect(parts.map(p => p.body.toString())).toEqual(['abcdef', 'ghij'])
    expect(parts[0].headers).toEqual({ 'Content-Type': 'image/png' })
    expect(uploadParts(undefined, file)).toEqual([])
  })

  it('finds the exact price point', () => {
    const points = [{ id: 'a', attributes: { customerPrice: '0.49' } }, { id: 'b', attributes: { customerPrice: '0.99' } }, { id: 'c', attributes: { customerPrice: '9.99' } }]
    expect(findPricePoint(points, '0.99').id).toBe('b')
    expect(findPricePoint(points, '9.99').id).toBe('c')
    expect(findPricePoint(points, '1.99')).toBeNull()
  })

  it('signs an ES256 token App Store Connect can verify', () => {
    const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' })
    const pem = privateKey.export({ type: 'pkcs8', format: 'pem' })
    const token = makeToken({ keyId: 'KEY', issuerId: 'ISSUER', privateKey: pem, now: 1000 })
    const [header, payload, signature] = token.split('.')
    expect(JSON.parse(Buffer.from(header, 'base64url'))).toEqual({ alg: 'ES256', kid: 'KEY', typ: 'JWT' })
    expect(JSON.parse(Buffer.from(payload, 'base64url'))).toEqual({ iss: 'ISSUER', iat: 1000, exp: 1900, aud: 'appstoreconnect-v1' })
    const verifier = createVerify('SHA256')
    verifier.update(`${header}.${payload}`)
    expect(verifier.verify({ key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(signature, 'base64url'))).toBe(true)
  })

  describe('review screenshot', () => {
    const shot = (replaceRefused = false) => ({ name: 'shot.png', bytes: Buffer.from('abcd'), md5: 'm', replaceRefused })
    // A stub App Store Connect API that records every call and answers the screenshot lookup with `existing`.
    const stubApi = existing => {
      const calls = []
      return {
        calls,
        call: async (method, path, body) => {
          calls.push(`${method} ${path}`)
          if (method === 'GET') return existing ? { data: existing } : null
          if (method === 'POST') {
            expect(body.data.relationships.inAppPurchaseV2.data).toEqual({ type: 'inAppPurchases', id: 'iap1' })
            return { data: { id: 'new1', attributes: { uploadOperations: [{ method: 'PUT', url: 'https://u', offset: 0, length: 4, requestHeaders: [] }] } } }
          }
          return {}
        },
      }
    }
    const existingIn = state => ({ id: 'old1', attributes: { assetDeliveryState: { state } } })
    const okUpload = async () => ({ ok: true })
    const run = (api, replaceRefused, upload = okUpload) =>
      addReviewScreenshot(api, { id: 'iap1' }, shot(replaceRefused), () => {}, 'tens_theme_x', upload)

    it('uploads and commits a screenshot when there is none', async () => {
      const api = stubApi(null)
      expect(await run(api, false)).toBe(true)
      expect(api.calls).toEqual([
        'GET /v2/inAppPurchases/iap1/appStoreReviewScreenshot',
        'POST /v1/inAppPurchaseAppStoreReviewScreenshots',
        'PATCH /v1/inAppPurchaseAppStoreReviewScreenshots/new1',
      ])
    })

    it('leaves an accepted or processing screenshot alone, even with the flag', async () => {
      for (const state of ['COMPLETE', 'UPLOAD_COMPLETE']) {
        const api = stubApi(existingIn(state))
        expect(await run(api, true)).toBe(true)
        expect(api.calls).toEqual(['GET /v2/inAppPurchases/iap1/appStoreReviewScreenshot'])
      }
    })

    it('never deletes a refused or unfinished screenshot without the flag, and reports it', async () => {
      for (const state of ['FAILED', 'AWAITING_UPLOAD']) {
        const api = stubApi(existingIn(state))
        expect(await run(api, false)).toBe(false)
        expect(api.calls.some(c => c.startsWith('DELETE'))).toBe(false)
      }
    })

    it('replaces a refused or unfinished screenshot with the flag', async () => {
      for (const state of ['FAILED', 'AWAITING_UPLOAD']) {
        const api = stubApi(existingIn(state))
        expect(await run(api, true)).toBe(true)
        expect(api.calls).toEqual([
          'GET /v2/inAppPurchases/iap1/appStoreReviewScreenshot',
          'DELETE /v1/inAppPurchaseAppStoreReviewScreenshots/old1',
          'POST /v1/inAppPurchaseAppStoreReviewScreenshots',
          'PATCH /v1/inAppPurchaseAppStoreReviewScreenshots/new1',
        ])
      }
    })

    it('stops before committing when an upload part fails', async () => {
      const api = stubApi(null)
      await expect(run(api, false, async () => ({ ok: false, status: 500 }))).rejects.toThrow(/upload -> 500/)
      expect(api.calls.some(c => c.startsWith('PATCH'))).toBe(false)
    })
  })
})
