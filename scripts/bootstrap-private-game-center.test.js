import { expect, it } from 'vitest'
import { bootstrap, privateRoomRule, rooms } from './bootstrap-private-game-center.mjs'

function fixture() {
  const ledger = []
  const calls = []
  async function request(method, href, body) {
    calls.push([method, href])
    const [, , type, id, relation] = href.split('?')[0].split('/')
    if (method === 'POST') {
      const resource = { ...structuredClone(body.data), id: String(ledger.length + 1) }
      ledger.push(resource)
      return { data: resource }
    }
    if (relation) return { data: ledger.filter(x => x.type === 'gameCenterMatchmakingRules' &&
      relation === 'rules' && x.relationships.ruleSet.data.id === id) }
    return { data: ledger.filter(x => x.type === type) }
  }
  return { request, calls, ledger }
}

it('plans two exact private queue configurations using only GET by default', async () => {
  const { request, calls } = fixture()
  expect(await bootstrap(request)).toEqual(rooms.map(room => ({
    kind: room.kind, queue: room.queue, create: ['ruleset', 'private rule', 'queue'],
  })))
  expect(calls.every(([method]) => method === 'GET')).toBe(true)
})

it('creates scope-limited resources in an explicit apply and repeats idempotently', async () => {
  const { request, ledger, calls } = fixture()
  expect((await bootstrap(request, { apply: true })).every(row => !row.create.length)).toBe(true)
  expect(ledger).toHaveLength(6)
  expect(ledger.filter(x => x.type.endsWith('RuleSets')).map(x => x.attributes.maxPlayers)).toEqual([2, 6])
  expect(ledger.filter(x => x.type.endsWith('Rules')).map(x => x.attributes)).toEqual([privateRoomRule, privateRoomRule])
  expect(ledger.filter(x => x.type.endsWith('Queues')).every(x => !x.attributes.classicMatchmakingBundleIds)).toBe(true)
  await bootstrap(request, { apply: true })
  expect(calls.filter(([method]) => method === 'POST')).toHaveLength(6)
})

it.each([
  [x => { x.find(r => r.type.endsWith('RuleSets')).attributes.maxPlayers = 9 }],
  [x => { const rules = x.find(r => r.type.endsWith('Rules')); rules.attributes = { ...rules.attributes, expression: '`true`' } }],
  [x => { x.find(r => r.type.endsWith('Queues')).attributes.classicMatchmakingBundleIds = ['com.mohanpednekar.tens'] }],
  [x => { x.find(r => r.type.endsWith('Queues')).relationships.experimentRuleSet = { data: { type: 'gameCenterMatchmakingRuleSets', id: 'foreign-experiment' } } }],
  [x => { x.find(r => r.type.endsWith('Queues')).relationships.experimentRuleSet = { links: { related: 'unverified' } } }],
  [x => { x.find(r => r.type.endsWith('Queues')).relationships.ruleSet.data.id = 'foreign' }],
  [x => { x.push({ ...x.find(r => r.type.endsWith('Queues')), id: 'dupe' }) }],
])('fails closed on collisions, widened access or drift without mutation', async mutate => {
  const { request, ledger, calls } = fixture()
  await bootstrap(request, { apply: true })
  mutate(ledger)
  calls.length = 0
  await expect(bootstrap(request, { apply: true })).rejects.toThrow()
  expect(calls.every(([method]) => method === 'GET')).toBe(true)
})

it('fails closed on out-of-origin pagination', async () => {
  await expect(bootstrap(async () => ({ data: [], links: { next: 'https://example.com' } }))).rejects.toThrow(/pagination/)
})
