import { pathToFileURL } from 'node:url'

const RULESETS = 'gameCenterMatchmakingRuleSets'
const RULES = 'gameCenterMatchmakingRules'
const QUEUES = 'gameCenterMatchmakingQueues'
const origin = 'https://api.appstoreconnect.apple.com'
export const privateRoomRule = {
  referenceName: 'NonemptyPartyCodeV1',
  type: 'COMPATIBLE',
  description: 'Require the same nonempty TENS room code.',
  expression: "requests[0].properties.partyCode != `null` && requests[0].properties.partyCode != '' && requests[0].properties.partyCode == requests[1].properties.partyCode",
}
export const rooms = ['duel', 'group'].map((kind, i) => {
  const prefix = `com.mohanpednekar.tens.minute.private.${kind}.v1`
  return { kind, queue: `${prefix}.queue`, ruleset: { referenceName: `${prefix}.rules`, ruleLanguageVersion: 1, minPlayers: 2, maxPlayers: i ? 6 : 2 } }
})
const path = (type, id, relationship) => `/v1/${type}${id ? '/' + encodeURIComponent(id) : ''}${relationship ? '/' + relationship : ''}`
const exact = (rows, name) => {
  const found = rows.filter(row => row.attributes?.referenceName === name)
  if (found.length > 1) throw new Error(`Duplicate Apple reference: ${name}`)
  return found[0]
}
function verify(resource, type, attributes) {
  if (resource?.type !== type || !resource.id || Object.entries(attributes).some(([k, v]) => resource.attributes?.[k] !== v)) {
    throw new Error(`Existing ${type} does not match the private TENS contract.`)
  }
}
const linked = id => ({ ruleSet: { data: { type: RULESETS, id } } })

export async function bootstrap(request, { apply = false } = {}) {
  async function list(href) {
    const rows = []
    const seen = new Set()
    while (href) {
      const url = new URL(href, origin)
      if (url.origin !== origin || seen.has(url.href)) throw new Error('Unexpected Apple pagination link.')
      seen.add(url.href)
      const page = await request('GET', url.pathname + url.search)
      if (!Array.isArray(page.data)) throw new Error('Unexpected Apple list response.')
      rows.push(...page.data)
      href = page.links?.next
    }
    return rows
  }
  async function create(type, attributes, relationships) {
    const result = (await request('POST', path(type), { data: { type, attributes, relationships } })).data
    verify(result, type, attributes)
    return result
  }

  const ruleSets = await list(path(RULESETS))
  const queues = await list(path(QUEUES) + '?include=ruleSet,experimentRuleSet')
  const plan = []
  for (const room of rooms) {
    const ruleSet = exact(ruleSets, room.ruleset.referenceName)
    const queue = exact(queues, room.queue)
    let rule
    if (ruleSet) {
      verify(ruleSet, RULESETS, room.ruleset)
      const rules = await list(path(RULESETS, ruleSet.id, 'rules'))
      const teams = await list(path(RULESETS, ruleSet.id, 'teams'))
      rule = exact(rules, privateRoomRule.referenceName)
      if (teams.length || rules.length !== Number(Boolean(rule))) throw new Error('Unexpected match rule or team; refusing to change it.')
      if (rule) verify(rule, RULES, privateRoomRule)
    }
    if (queue) {
      verify(queue, QUEUES, { referenceName: room.queue })
      const classic = queue.attributes.classicMatchmakingBundleIds
      const target = queue.relationships?.ruleSet?.data
      const trial = queue.relationships?.experimentRuleSet
      if (!rule || target?.type !== RULESETS || target?.id !== ruleSet.id ||
          (trial != null && trial.data !== null) ||
          (classic != null && (!Array.isArray(classic) || classic.length))) {
        throw new Error('Existing queue is not the approved private-only queue.')
      }
    }
    plan.push({ room, ruleSet, queue, rule })
  }
  if (apply) {
    for (const { room, ruleSet, queue, rule } of plan) {
      const parent = ruleSet ?? await create(RULESETS, room.ruleset, {})
      if (!rule) await create(RULES, privateRoomRule, linked(parent.id))
      if (!queue) await create(QUEUES, { referenceName: room.queue }, linked(parent.id))
    }
    const result = await bootstrap(request)
    if (result.some(room => room.create.length)) throw new Error('Apple has not confirmed every provisioned resource; run the read-only check again.')
    return result
  }
  return plan.map(({ room, ruleSet, queue, rule }) => ({
    kind: room.kind, queue: room.queue, create: [...(!ruleSet ? ['ruleset'] : []), ...(!rule ? ['private rule'] : []), ...(!queue ? ['queue'] : [])],
  }))
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const args = process.argv.slice(2)
  const apply = args.length === 1 && args[0] === '--apply'
  const token = process.env.TENS_ASC_MATCHMAKING_TOKEN
  if ((args.length && !apply) || !token) {
    console.error('Usage: set TENS_ASC_MATCHMAKING_TOKEN to a short-lived authorized token and run this script [--apply].')
    process.exitCode = 1
  } else {
    const request = async (method, href, body) => {
      let response
      try {
        response = await fetch(origin + href, {
          method, redirect: 'error', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
          body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(15000),
        })
      } catch {
        throw new Error('App Store Connect request failed.')
      }
      if (!response.ok) throw new Error(`App Store Connect request failed (HTTP ${response.status}).`)
      return response.json().catch(() => { throw new Error('Invalid App Store Connect response.') })
    }
    bootstrap(request, { apply }).then(plan => console.log(JSON.stringify(plan, null, 2))).catch(() => {
      console.error('Game Center bootstrap stopped: verify Apple access, resource ownership and the private matchmaking contract.')
      process.exitCode = 1
    })
  }
}
