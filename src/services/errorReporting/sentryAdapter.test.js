import { close, getClient, getIsolationScope } from '@sentry/react'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { buildSentryOptions, init, setTag } from 'services/errorReporting/sentryAdapter'

const DSN = 'https://abc123@o42.ingest.us.sentry.io/7'

describe('Sentry adapter', () => {
  beforeAll(() => {
    init({ dsn: DSN, release: 'tens@test', environment: 'test' })
  })

  afterAll(() => close())

  it('sends no personal data: no IP inference, cookies or URL query strings', () => {
    const client = getClient()
    expect(client).toBeDefined()
    expect(client.getDataCollectionOptions()).toMatchObject({ userInfo: false, cookies: false, urlQueryParams: false })
    expect(client.getOptions()).toMatchObject({ dsn: DSN, release: 'tens@test', environment: 'test' })
  })

  it('keeps errors only: drops session pings and adds no tracing or replay', () => {
    const { integrations } = buildSentryOptions({ dsn: DSN })
    const names = integrations([{ name: 'BrowserSession' }, { name: 'GlobalHandlers' }, { name: 'Breadcrumbs' }]).map(i => i.name)
    expect(names).toEqual(['GlobalHandlers', 'Breadcrumbs'])
    const installed = getClient().getOptions().integrations.map(i => i.name)
    expect(installed).not.toContain('BrowserSession')
    expect(installed.some(name => /tracing|replay|feedback/i.test(name))).toBe(false)
  })

  it('identifies reports only by the anonymous player ID, when there is one', () => {
    expect(buildSentryOptions({ dsn: DSN, playerId: 'c'.repeat(32) }).initialScope).toEqual({ user: { id: 'c'.repeat(32) } })
    expect(buildSentryOptions({ dsn: DSN })).not.toHaveProperty('initialScope')
  })

  it('tags later events, e.g. which save a Dev Mode build is playing', () => {
    setTag('dev_save', 'on')
    expect(getIsolationScope().getScopeData().tags).toMatchObject({ dev_save: 'on' })
  })
})
