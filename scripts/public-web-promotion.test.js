import { test } from 'vitest'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { validatePublicDispatch, verifyPublicRelease } from './public-web-promotion.mjs'

const sha = 'a'.repeat(40)
const other = 'b'.repeat(40)
const repo = 'mohanpednekar/tens'
const ref = 'refs/heads/main'
const env = {
  GITHUB_REPOSITORY: repo, GITHUB_EVENT_NAME: 'workflow_dispatch',
  GITHUB_REF: ref, GITHUB_ACTOR: 'mohanpednekar', TRIGGERING_ACTOR: 'mohanpednekar',
  GITHUB_RUN_ATTEMPT: '1', CONFIRMATION: 'PUBLISH_PUBLIC_WEB',
  EXPECTED_SHA: sha, GITHUB_SHA: sha,
}
const languages = ['actions', 'java-kotlin', 'javascript-typescript']
const list = (key, rows) => ({ total_count: rows.length, [key]: rows })
const run = (filename, id, extra = {}) => ({
  id, run_number: id, run_attempt: 1, head_sha: sha, head_branch: 'main', event: 'push',
  path: '.github/workflows/' + filename + '@main', repository: { full_name: repo }, head_repository: { full_name: repo },
  status: 'completed', conclusion: 'success', ...extra,
})
const job = (name, extra = {}) => ({ name, status: 'completed', conclusion: 'success', ...extra })
const analysis = (language, id, extra = {}) => ({
  id, ref, tool: { name: 'CodeQL' }, analysis_key: '.github/workflows/codeql.yml:analyze',
  category: '/language:' + language, error: '', commit_sha: sha, created_at: '2026-12-26T00:00:00Z', ...extra,
})
function fixture(overrides = {}) {
  const calls = []
  const responses = {
    'git/ref/heads/main': { object: { sha } },
    'actions/workflows/ci.yml/runs': list('workflow_runs', [run('ci.yml', 1)]),
    'actions/workflows/codeql.yml/runs': list('workflow_runs', [run('codeql.yml', 2, { event: 'workflow_dispatch' })]),
    'actions/runs/1/attempts/1/jobs': list('jobs', [job('test')]),
    'actions/runs/2/attempts/1/jobs': list('jobs', languages.map(language => job('Analyze (' + language + ')'))),
    'code-scanning/analyses': languages.map((language, i) => analysis(language, i + 1)),
    'code-scanning/alerts': [],
    ...overrides,
  }
  return {
    calls,
    api(path, query) {
      calls.push({ path, query })
      const response = responses[path]
      assert.notEqual(response, undefined, 'unexpected API call ' + path)
      return typeof response === 'function' ? response(query) : response
    },
  }
}

test('only a fresh owner dispatch of the exact main commit can even read evidence', () => {
  assert.equal(validatePublicDispatch(env, sha), sha)
  for (const change of [
    { GITHUB_EVENT_NAME: 'push' }, { GITHUB_EVENT_NAME: 'workflow_run' },
    { GITHUB_REF: 'refs/heads/feature' }, { GITHUB_REF: 'refs/tags/v1.0.0' },
    { GITHUB_ACTOR: 'github-actions[bot]' }, { TRIGGERING_ACTOR: 'another-user' },
    { GITHUB_RUN_ATTEMPT: '2' }, { CONFIRMATION: 'yes' }, { CONFIRMATION: undefined },
    { EXPECTED_SHA: sha.slice(0, 7) }, { EXPECTED_SHA: other }, { GITHUB_SHA: other },
    { GITHUB_REPOSITORY: 'someone/tens' },
  ]) {
    let reads = 0
    assert.throws(() => verifyPublicRelease({ ...env, ...change }, sha, () => { reads++; throw new Error('unexpected API read') }))
    assert.equal(reads, 0, 'invalid dispatch must not read evidence')
  }
  assert.throws(() => validatePublicDispatch(env, other))
})

test('exact CI, required CodeQL jobs, current processed analyses and no blocking alerts', () => {
  const { api, calls } = fixture()
  assert.equal(verifyPublicRelease(env, sha, api), sha)
  assert.equal(calls.filter(c => c.path === 'git/ref/heads/main').length, 2)
  for (const call of calls.filter(c => c.path.endsWith('/runs'))) {
    assert.equal(call.query.head_sha, sha)
    assert.equal(call.query.branch, 'main')
  }
  assert.deepEqual(calls.filter(c => c.path === 'code-scanning/alerts').map(c => c.query.severity), ['critical', 'high', 'error'])
})

test('missing, incomplete, wrong-branch, stale or newer failed CI cannot borrow green evidence', () => {
  const path = 'actions/workflows/ci.yml/runs'
  for (const runs of [
    list('workflow_runs', []), { total_count: 2, workflow_runs: [run('ci.yml', 1)] },
    list('workflow_runs', [run('ci.yml', 1, { head_sha: other })]),
    list('workflow_runs', [run('ci.yml', 1, { head_branch: 'feature' })]),
    list('workflow_runs', [run('ci.yml', 1, { event: 'pull_request' })]),
    list('workflow_runs', [run('ci.yml', 1, { path: '.github/workflows/ci.yml@feature' })]),
    list('workflow_runs', [run('ci.yml', 1, { head_repository: { full_name: 'fork/tens' } })]),
    ...['failure', 'cancelled', 'skipped', null].map(conclusion =>
      list('workflow_runs', [run('ci.yml', 1), run('ci.yml', 3, { conclusion, status: conclusion === null ? 'in_progress' : 'completed' })])),
  ]) {
    assert.throws(() => verifyPublicRelease(env, sha, fixture({ [path]: runs }).api))
  }
})

test('latest successful rerun is checked by its exact attempt jobs; skipped or missing tests fail', () => {
  const path = 'actions/workflows/ci.yml/runs'
  const latest = list('workflow_runs', [run('ci.yml', 1, { run_attempt: 2 })])
  const jobsPath = 'actions/runs/1/attempts/2/jobs'
  assert.equal(verifyPublicRelease(env, sha, fixture({ [path]: latest, [jobsPath]: list('jobs', [job('test')]) }).api), sha)
  for (const rows of [[], [job('test', { conclusion: 'failure' })], [job('test', { conclusion: 'skipped' })], [job('test'), job('test')]]) {
    assert.throws(() => verifyPublicRelease(env, sha, fixture({ [path]: latest, [jobsPath]: list('jobs', rows) }).api))
  }
})

test('a green CodeQL workflow alone cannot substitute skipped/an omitted matrix leg or stale analyses', () => {
  const matrix = 'actions/runs/2/attempts/1/jobs'
  assert.throws(() => verifyPublicRelease(env, sha, fixture({ [matrix]: list('jobs', [job('Analyze (swift)')]) }).api))
  const path = 'code-scanning/analyses'
  const valid = languages.map((language, i) => analysis(language, i + 1))
  for (const rows of [
    [], valid.slice(0, 2), [...valid, analysis('actions', 99, { commit_sha: other, created_at: '2026-12-26T00:05:00Z' })],
    [...valid, analysis('java-kotlin', 99, { error: 'processing failed' })],
    valid.map(a => ({ ...a, ref: 'refs/pull/99/merge' })),
  ]) {
    assert.throws(() => verifyPublicRelease(env, sha, fixture({ [path]: rows }).api))
  }
})

test('blocking security alerts or unavailable provider data refuse publication', () => {
  for (const severity of ['critical', 'high', 'error']) {
    assert.throws(() => verifyPublicRelease(env, sha, fixture({
      'code-scanning/alerts': query => query.severity === severity ? [{ number: 42 }] : [],
    }).api), new RegExp(severity))
  }
  for (const replacement of [null, () => { throw new Error('API unavailable') }]) {
    assert.throws(() => verifyPublicRelease(env, sha, fixture({ 'code-scanning/alerts': replacement }).api))
  }
})

test('a main advance while reading evidence cannot promote the prior commit', () => {
  let reads = 0
  assert.throws(() => verifyPublicRelease(env, sha, fixture({
    'git/ref/heads/main': () => ({ object: { sha: ++reads === 1 ? sha : other } }),
  }).api), /Main advanced/)
})

test('public workflow has a single manual trigger, pinned build and separate approval-gated publishing', () => {
  const workflow = parse(readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8'))
  assert.deepEqual(Object.keys(workflow.on), ['workflow_dispatch'])
  assert.equal(workflow.on.workflow_dispatch.inputs.expected_sha.required, true)
  assert.equal(workflow.on.workflow_dispatch.inputs.confirmation.required, true)
  assert.equal(workflow.permissions.contents, 'read')
  assert.equal(workflow.concurrency['cancel-in-progress'], false)
  const { candidate, deploy } = workflow.jobs
  assert.equal(candidate.permissions.contents, 'read')
  assert.equal(candidate.steps[0].with.ref, '${{ github.sha }}')
  assert.equal(candidate.steps[0].with['persist-credentials'], false)
  assert.ok(candidate.steps[1].run.includes('scripts/public-web-promotion.mjs'))
  const build = candidate.steps.find(step => step.env?.TENS_RELEASE_PROFILE === 'production')
  assert.ok(build?.run.includes('yarn build'))
  assert.ok(build.run.includes('release-source.json'))
  assert.equal(deploy.needs, 'candidate')
  assert.equal(deploy.environment, 'public-web-release')
  assert.equal(deploy.permissions.contents, 'write')
  assert.match(deploy.steps[1].run, /PUBLIC_WEB_RELEASE_READY/)
  assert.match(deploy.steps[1].run, /GITHUB_RUN_ATTEMPT/)
  assert.match(deploy.steps[1].run, /git\/ref\/heads\/main/)
  assert.match(deploy.steps[1].run, /release-source\.json/)
  assert.equal(deploy.steps[2].with.publish_branch, 'gh-pages')
  assert.equal(candidate.steps.at(-1).with.name, deploy.steps[0].with.name)
  const features = JSON.parse(readFileSync(new URL('../release-features.json', import.meta.url), 'utf8'))
  for (const feature of ['devMode', 'ads', 'purchases', 'gameServices', 'cloudSave', 'iCloud', 'minIt', 'darkWeb']) {
    assert.equal(features[feature].production, false, feature + ' must be off for public web')
  }
})

test('rollback never restores obsolete automatic deployment workflows or promotion guard', () => {
  const workflow = parse(readFileSync(new URL('../.github/workflows/revert-deploy.yml', import.meta.url), 'utf8'))
  const script = workflow.jobs['open-revert-pr'].steps[1].run
  assert.deepEqual(Object.keys(workflow.on), ['workflow_dispatch'])
  assert.match(script, /git restore --source="\$head_sha" --staged --worktree/)
  assert.match(script, /\.github\/workflows \.github\/actions/)
  assert.match(script, /scripts\/public-web-promotion\.mjs scripts\/public-web-promotion\.test\.js/)
  assert.ok(script.indexOf('git restore') > script.indexOf('git checkout "$target"'))
})
