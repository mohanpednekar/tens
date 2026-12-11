import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ERROR_REPORTING_RELEASE, createErrorReporter, getErrorReporter, getErrorReportingEnvironment } from 'services/errorReporting'
import { addConnectSrcToCsp, buildFeaturesModule, createViteConfig, resolveFeatureFlags, sentryIngestOrigin } from '../../../viteConfigFactory.js'
import { version } from '../../../package.json'

const DSN = 'https://abc123@o42.ingest.us.sentry.io/7'

const fakeAdapter = () => ({ init: vi.fn(), captureReactError: vi.fn() })

describe('error reporting service', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('is off in this (no-DSN) build: no root options, nothing loaded', async () => {
    const reporter = getErrorReporter()
    expect(reporter.enabled).toBe(false)
    expect(reporter.rootOptions).toEqual({})
    expect(await reporter.init()).toBe(false)
  })

  it.each([
    ['no loader', { load: null, dsn: DSN }],
    ['no DSN', { load: vi.fn(), dsn: '' }],
  ])('stays off with %s', async (_, options) => {
    const reporter = createErrorReporter(options)
    expect(reporter.enabled).toBe(false)
    expect(reporter.rootOptions).toEqual({})
    expect(await reporter.init()).toBe(false)
    if (options.load) expect(options.load).not.toHaveBeenCalled()
  })

  it('trims the DSN as the build flag does', async () => {
    const adapter = fakeAdapter()
    await createErrorReporter({ load: async () => adapter, dsn: `  ${DSN}\n`, environment: 'production' }).init()
    expect(adapter.init).toHaveBeenCalledWith(expect.objectContaining({ dsn: DSN }))
    expect(createErrorReporter({ load: vi.fn(), dsn: '   ' }).enabled).toBe(false)
  })

  it('initialises the adapter with the DSN, release and environment', async () => {
    const adapter = fakeAdapter()
    const reporter = createErrorReporter({ load: async () => adapter, dsn: DSN, environment: 'production' })
    expect(await reporter.init()).toBe(true)
    expect(adapter.init).toHaveBeenCalledWith({ dsn: DSN, release: `tens@${version}`, environment: 'production' })
    expect(ERROR_REPORTING_RELEASE).toBe(`tens@${version}`)
  })

  it('reports React root errors, queueing those raised before the adapter loads', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const adapter = fakeAdapter()
    const reporter = createErrorReporter({ load: async () => adapter, dsn: DSN, environment: 'production' })
    const early = new Error('early')
    const late = new Error('late')
    const info = { componentStack: '\n    at Broken' }

    reporter.rootOptions.onUncaughtError(early, info)
    expect(adapter.captureReactError).not.toHaveBeenCalled()
    await reporter.init()
    expect(adapter.captureReactError).toHaveBeenCalledWith(early, info, { handled: false })

    reporter.rootOptions.onCaughtError(late, info)
    expect(adapter.captureReactError).toHaveBeenLastCalledWith(late, info, { handled: true })
    reporter.rootOptions.onRecoverableError(late, info)
    expect(adapter.captureReactError).toHaveBeenLastCalledWith(late, info, { handled: true })
    expect(console.error).toHaveBeenCalledWith(early)
    expect(console.error).toHaveBeenCalledWith(late)
  })

  it('never throws when loading or reporting fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const failing = createErrorReporter({ load: async () => { throw new Error('chunk failed') }, dsn: DSN })
    expect(await failing.init()).toBe(false)
    expect(() => failing.rootOptions.onUncaughtError(new Error('x'), {})).not.toThrow()

    const adapter = { init: vi.fn(), captureReactError: vi.fn(() => { throw new Error('send failed') }) }
    const throwing = createErrorReporter({ load: async () => adapter, dsn: DSN })
    await throwing.init()
    expect(() => throwing.rootOptions.onRecoverableError(new Error('y'), {})).not.toThrow()
  })

  it('applies tags set before the adapter loads, then forwards later ones', async () => {
    const adapter = { ...fakeAdapter(), setTag: vi.fn() }
    const reporter = createErrorReporter({ load: async () => adapter, dsn: DSN, environment: 'development' })
    reporter.setTag('dev_save', 'on')
    expect(adapter.setTag).not.toHaveBeenCalled()
    await reporter.init()
    expect(adapter.setTag).toHaveBeenCalledWith('dev_save', 'on')
    reporter.setTag('dev_save', 'off')
    expect(adapter.setTag).toHaveBeenLastCalledWith('dev_save', 'off')
    expect(() => createErrorReporter({ load: null, dsn: DSN }).setTag('dev_save', 'on')).not.toThrow()
  })

  it('bounds the queue of errors raised before the adapter loads', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const adapter = fakeAdapter()
    const reporter = createErrorReporter({ load: async () => adapter, dsn: DSN })
    for (let i = 0; i < 25; i += 1) reporter.rootOptions.onUncaughtError(new Error(`e${i}`), {})
    await reporter.init()
    expect(adapter.captureReactError).toHaveBeenCalledTimes(10)
  })

  it.each([
    [{ devBuild: true, dev: true, native: false }, 'dev-build'],
    [{ devBuild: false, dev: true, native: false }, 'development'],
    [{ devBuild: false, dev: false, native: true }, 'native'],
    [{ devBuild: false, dev: false, native: false }, 'production'],
  ])('names the environment %o as %s', (flags, expected) => {
    expect(getErrorReportingEnvironment(flags)).toBe(expected)
  })
})

describe('error reporting build wiring', () => {
  it.each([
    [undefined, null],
    ['', null],
    ['not a url', null],
    ['http://abc@o1.ingest.sentry.io/2', null],
    ['https://o1.ingest.sentry.io/2', null],
    ['https://abc@o1.ingest.sentry.io/', null],
    [DSN, 'https://o42.ingest.us.sentry.io'],
    ['https://abc@sentry.example.com:9000/sentry/3', 'https://sentry.example.com:9000'],
  ])('derives the ingest origin from DSN %s', (dsn, expected) => {
    expect(sentryIngestOrigin(dsn)).toBe(expected)
  })

  it('enables error reporting only with a valid DSN', () => {
    expect(resolveFeatureFlags({ env: {} }).ERROR_REPORTING_ENABLED).toBe(false)
    expect(resolveFeatureFlags({ env: { VITE_SENTRY_DSN: 'nope' } }).ERROR_REPORTING_ENABLED).toBe(false)
    expect(resolveFeatureFlags({ env: { VITE_SENTRY_DSN: DSN } }).ERROR_REPORTING_ENABLED).toBe(true)
  })

  it('bundles the Sentry adapter only when error reporting is on', () => {
    expect(buildFeaturesModule(resolveFeatureFlags({ env: {} }), '/src')).toContain('export const loadErrorReportingModule = null')
    const on = buildFeaturesModule(resolveFeatureFlags({ env: { VITE_SENTRY_DSN: DSN } }), '/src')
    expect(on).toMatch(/loadErrorReportingModule = \(\) => import\(.*errorReporting.*sentryAdapter\.js/)
  })

  it('adds the Sentry CSP plugin only when error reporting is on', () => {
    const names = env => createViteConfig({ capacitor: false, devBuild: false, srcPath: '/src', env }).plugins.flat(Infinity).map(p => p && p.name)
    expect(names({})).not.toContain('tens-sentry-csp')
    expect(names({ VITE_SENTRY_DSN: DSN })).toContain('tens-sentry-csp')
  })

  it('appends the ingest origin to connect-src in the real index.html and nothing else', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    const out = addConnectSrcToCsp(html, 'https://o42.ingest.us.sentry.io')
    const csp = out.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1]
    const connect = csp.split(';').map(part => part.trim()).find(part => part.startsWith('connect-src'))
    expect(connect.endsWith(' https://o42.ingest.us.sentry.io')).toBe(true)
    expect(out.replace(' https://o42.ingest.us.sentry.io', '')).toBe(html)
  })

  it('fails the build rather than ship a CSP that blocks Sentry', () => {
    expect(() => addConnectSrcToCsp('<html></html>', 'https://o1.ingest.sentry.io')).toThrow(/connect-src/)
  })
})
