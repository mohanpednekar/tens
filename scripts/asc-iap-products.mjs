#!/usr/bin/env node
/**
 * Creates paid theme products (Non-Consumable in-app purchases) in App Store Connect with the same
 * API key the store release uses (ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8). Idempotent: a product that
 * already exists is kept as it is, and only its missing English name, price or availability is added.
 * It never deletes or edits anything else, and it leaves subscriptions alone.
 *
 *   node scripts/asc-iap-products.mjs --products=tenspop,sherbet,all --price=0.99 --bundle-price=9.99 [--dry-run]
 *
 * A style id becomes `tens_theme_<id>` with the style's label and description from src/theme/tokens.js.
 * `all` is the one-time bundle `tens_theme_all`: every theme style, including future ones, and ad-free play
 * (Mohan, 2026-12-08). The app grants those; this tool only creates the product.
 * No App Store review screenshot is added; App Store Connect asks for one before an app submission.
 */
import { createSign } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { THEME_STYLES } from '../src/theme/tokens.js'

export const BUNDLE_ID = 'com.mohanpednekar.tens'
export const ALL_THEMES_ID = 'all'
const API = 'https://api.appstoreconnect.apple.com'
const LIMITS = { referenceName: 64, displayName: 30, description: 45 }
// App Store Connect's placeholder id for a resource created in the same request.
const NEW_PRICE_REF = '${price}'

export const productIdFor = id => `tens_theme_${id}`

/** The product's App Store Connect fields, checked against Apple's length limits. */
export const productSpec = (id, { price, bundlePrice, styles = THEME_STYLES } = {}) => {
  let spec
  if (id === ALL_THEMES_ID) {
    spec = {
      productId: productIdFor(id),
      referenceName: 'Theme: All themes',
      displayName: 'All themes',
      description: 'Every theme, now and future, and no ads',
      price: bundlePrice,
    }
  } else {
    const style = styles[id]
    if (!style) throw new Error(`Unknown theme style '${id}'`)
    spec = {
      productId: productIdFor(id),
      referenceName: `Theme: ${style.label}`,
      displayName: `${style.label} theme`,
      description: style.description,
      price,
    }
  }
  for (const [field, max] of Object.entries(LIMITS)) {
    if (!spec[field] || spec[field].length > max) throw new Error(`${spec.productId}: ${field} must be 1-${max} characters`)
  }
  if (!/^\d+\.\d{2}$/.test(String(spec.price ?? ''))) throw new Error(`${spec.productId}: price must look like 0.99`)
  return spec
}

/** The price point whose customer price is exactly the asked price, e.g. '0.99'. */
export const findPricePoint = (points, price) =>
  points.find(point => Number(point.attributes?.customerPrice) === Number(price)) ?? null

export const parseArgs = argv => {
  const args = Object.fromEntries(argv.map(arg => {
    const [key, ...rest] = arg.replace(/^--/, '').split('=')
    return [key, rest.length ? rest.join('=') : 'true']
  }))
  const products = (args.products ?? '').split(',').map(s => s.trim()).filter(Boolean)
  if (products.length === 0) throw new Error('Pass --products=<style ids, or all>')
  return { products, price: args.price ?? '0.99', bundlePrice: args['bundle-price'] ?? '9.99', dryRun: args['dry-run'] === 'true' }
}

/** An App Store Connect API token (ES256 JWT, 15 minutes). */
export const makeToken = ({ keyId, issuerId, privateKey, now = Math.floor(Date.now() / 1000) }) => {
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url')
  const unsigned = `${encode({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${encode({ iss: issuerId, iat: now, exp: now + 15 * 60, aud: 'appstoreconnect-v1' })}`
  const signer = createSign('SHA256')
  signer.update(unsigned)
  return `${unsigned}.${signer.sign({ key: privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`
}

const client = token => {
  const call = async (method, path, body) => {
    const response = await fetch(path.startsWith('http') ? path : `${API}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (response.status === 404 && method === 'GET') return null
    const text = await response.text()
    if (!response.ok) {
      let detail = text
      try { detail = JSON.parse(text).errors.map(e => `${e.title}: ${e.detail}`).join('; ') } catch { /* keep raw text */ }
      throw new Error(`${method} ${path.replace(API, '')} -> ${response.status} ${detail}`)
    }
    return text ? JSON.parse(text) : {}
  }
  const all = async path => {
    const items = []
    for (let next = path; next;) {
      const page = await call('GET', next)
      if (!page) break
      items.push(...(page.data ?? []))
      next = page.links?.next ?? null
    }
    return items
  }
  return { call, all }
}

const ensureProduct = async (api, appId, spec, territories, log) => {
  const existing = await api.call('GET', `/v1/apps/${appId}/inAppPurchasesV2?filter[productId]=${spec.productId}`)
  let iap = existing?.data?.[0]
  if (iap) {
    log(`${spec.productId}: already exists (${iap.attributes.state}); checking its name, price and availability`)
  } else {
    iap = (await api.call('POST', '/v2/inAppPurchases', { data: {
      type: 'inAppPurchases',
      attributes: { name: spec.referenceName, productId: spec.productId, inAppPurchaseType: 'NON_CONSUMABLE', familySharable: false },
      relationships: { app: { data: { type: 'apps', id: appId } } },
    } })).data
    log(`${spec.productId}: created`)
  }

  const localizations = await api.all(`/v2/inAppPurchases/${iap.id}/inAppPurchaseLocalizations`)
  if (!localizations.some(l => l.attributes?.locale === 'en-US')) {
    await api.call('POST', '/v1/inAppPurchaseLocalizations', { data: {
      type: 'inAppPurchaseLocalizations',
      attributes: { locale: 'en-US', name: spec.displayName, description: spec.description },
      relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id: iap.id } } },
    } })
    log(`${spec.productId}: English name "${spec.displayName}" added`)
  }

  const schedule = await api.call('GET', `/v2/inAppPurchases/${iap.id}/iapPriceSchedule?include=manualPrices`)
  if (!(schedule?.included ?? []).some(item => item.type === 'inAppPurchasePrices')) {
    const points = await api.all(`/v2/inAppPurchases/${iap.id}/pricePoints?filter[territory]=USA&limit=200`)
    const point = findPricePoint(points, spec.price)
    if (!point) throw new Error(`${spec.productId}: no US price point at $${spec.price}`)
    await api.call('POST', '/v1/inAppPurchasePriceSchedules', {
      data: {
        type: 'inAppPurchasePriceSchedules',
        relationships: {
          inAppPurchase: { data: { type: 'inAppPurchases', id: iap.id } },
          baseTerritory: { data: { type: 'territories', id: 'USA' } },
          manualPrices: { data: [{ type: 'inAppPurchasePrices', id: NEW_PRICE_REF }] },
        },
      },
      included: [{
        type: 'inAppPurchasePrices',
        id: NEW_PRICE_REF,
        attributes: { startDate: null },
        relationships: { inAppPurchasePricePoint: { data: { type: 'inAppPurchasePricePoints', id: point.id } } },
      }],
    })
    log(`${spec.productId}: price set to $${spec.price} (US base; other countries follow Apple's equalised prices)`)
  }

  const availability = await api.call('GET', `/v2/inAppPurchases/${iap.id}/inAppPurchaseAvailability`)
  if (!availability?.data) {
    await api.call('POST', '/v1/inAppPurchaseAvailabilities', { data: {
      type: 'inAppPurchaseAvailabilities',
      attributes: { availableInNewTerritories: true },
      relationships: {
        inAppPurchase: { data: { type: 'inAppPurchases', id: iap.id } },
        availableTerritories: { data: territories.map(t => ({ type: 'territories', id: t.id })) },
      },
    } })
    log(`${spec.productId}: available in all ${territories.length} territories`)
  }

  const final = await api.call('GET', `/v2/inAppPurchases/${iap.id}`)
  return { productId: spec.productId, state: final?.data?.attributes?.state ?? 'unknown' }
}

const main = async () => {
  const options = parseArgs(process.argv.slice(2))
  const specs = options.products.map(id => productSpec(id, options))
  for (const spec of specs) console.log(`${spec.productId} | ${spec.referenceName} | ${spec.displayName} | ${spec.description} | $${spec.price}`)
  if (options.dryRun) return

  const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 } = process.env
  if (!ASC_KEY_ID || !ASC_ISSUER_ID || !ASC_KEY_P8) throw new Error('ASC_KEY_ID, ASC_ISSUER_ID and ASC_KEY_P8 are required')
  const api = client(makeToken({ keyId: ASC_KEY_ID, issuerId: ASC_ISSUER_ID, privateKey: ASC_KEY_P8 }))

  const app = (await api.call('GET', `/v1/apps?filter[bundleId]=${BUNDLE_ID}`))?.data?.[0]
  if (!app) throw new Error(`No App Store Connect app with bundle id ${BUNDLE_ID}`)
  const groups = await api.all(`/v1/apps/${app.id}/subscriptionGroups?limit=50`)
  for (const group of groups) console.log(`Note: subscription group "${group.attributes?.referenceName}" exists; this tool leaves it alone.`)
  const territories = await api.all('/v1/territories?limit=200')

  const results = []
  let failed = 0
  for (const spec of specs) {
    try {
      results.push(await ensureProduct(api, app.id, spec, territories, console.log))
    } catch (error) {
      failed += 1
      console.error(`::error::${error.message}`)
    }
  }
  console.log('\nResult:')
  for (const r of results) console.log(`${r.productId}: ${r.state}`)
  if (failed) process.exit(1)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch(error => { console.error(`::error::${error.message}`); process.exit(1) })
}
