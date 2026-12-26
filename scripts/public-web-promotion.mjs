// A public release is a distinct, explicitly approved action, not a main merge.
// Only read current GitHub evidence; no API writes, reruns, or credentials persisted.
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const REPO = 'mohanpednekar/tens'
const OWNER = 'mohanpednekar'
const REF = 'refs/heads/main'
const SHA = /^[0-9a-f]{40}$/
// GitHub's active default scanning setup, observed on main run 51852319348.
// Advanced codeql.yml is disabled and must not be substituted. If the default
// setup changes, publication stays blocked pending an explicitly reviewed update.
const DEFAULT_CODEQL = { id: 303309088, path: 'dynamic/github-code-scanning/codeql', event: 'dynamic' }
const SECURITY_LANGUAGES = ['actions', 'java-kotlin', 'javascript-typescript', 'c-cpp', 'ruby']
const SECURITY_ALIASES = new Map([['actions', 'actions'], ['java-kotlin', 'java-kotlin'], ['java', 'java-kotlin'],
  ['javascript-typescript', 'javascript-typescript'], ['javascript', 'javascript-typescript'], ['c-cpp', 'c-cpp'], ['cpp', 'c-cpp'], ['ruby', 'ruby']])
const WORKFLOWS = {
  'ci.yml': { events: ['push'], paths: sha => ['.github/workflows/ci.yml', '.github/workflows/ci.yml@main', '.github/workflows/ci.yml@refs/heads/main', '.github/workflows/ci.yml@' + sha], jobs: ['test'] },
  [DEFAULT_CODEQL.id]: { events: [DEFAULT_CODEQL.event], paths: () => [DEFAULT_CODEQL.path], id: DEFAULT_CODEQL.id,
    jobs: SECURITY_LANGUAGES.map(language => 'Analyze (' + language + ')') },
}
const fail = message => { throw new Error(message) }
const require = (condition, message) => { if (!condition) fail(message) }

export function validatePublicDispatch(env, checkedOutSha) {
  require(env.GITHUB_REPOSITORY === REPO && env.GITHUB_EVENT_NAME === 'workflow_dispatch', 'Public web requires an explicit TENS dispatch')
  require(env.GITHUB_REF === REF && env.GITHUB_ACTOR === OWNER && env.TRIGGERING_ACTOR === OWNER, 'Only the repository owner may dispatch public web from main')
  require(env.GITHUB_RUN_ATTEMPT === '1' && env.CONFIRMATION === 'PUBLISH_PUBLIC_WEB', 'Public web requires a fresh explicit approval; reruns are not approval')
  require(SHA.test(env.EXPECTED_SHA ?? '') && env.EXPECTED_SHA === env.GITHUB_SHA && env.EXPECTED_SHA === checkedOutSha, 'Approved SHA must equal the dispatch and checkout commit')
  return env.EXPECTED_SHA
}

function fullList(value, key) {
  require(value && Array.isArray(value[key]) && Number.isSafeInteger(value.total_count) && value.total_count === value[key].length, 'Incomplete GitHub evidence: ' + key)
  return value[key]
}

function requireLatestRun(runs, filename, sha, spec) {
  const candidates = runs.filter(run => run.head_sha === sha && run.head_branch === 'main' && spec.events.includes(run.event) &&
    spec.paths(sha).includes(run.path) && (spec.id === undefined || run.workflow_id === spec.id) &&
    run.head_repository?.full_name === REPO && run.repository?.full_name === REPO)
  require(candidates.length > 0 && candidates.every(run => Number.isSafeInteger(run.run_number)), 'Missing exact main workflow evidence: ' + filename)
  const latest = [...candidates].sort((a, b) => b.run_number - a.run_number)[0]
  require(latest.status === 'completed' && latest.conclusion === 'success' && Number.isSafeInteger(latest.id) && Number.isSafeInteger(latest.run_attempt), 'Latest exact main workflow is not successful: ' + filename)
  return latest
}

function requireJobs(jobs, names, filename) {
  for (const name of names) {
    const matches = jobs.filter(job => job.name === name)
    require(matches.length === 1 && matches[0].status === 'completed' && matches[0].conclusion === 'success', 'Missing successful exact job: ' + filename + ' / ' + name)
  }
}

// The documented API's analysis_key names the workflow/job, and environment
// identifies its language. Do not guess a default setup job suffix or category
// that has never been observed. Accept a recognizable default-workflow key and
// a documented language field; reject disagreement, unknown or stale evidence.
function analysisLanguage(analysis) {
  let environment
  try { environment = JSON.parse(analysis.environment) } catch { /* category may identify it */ }
  const declared = environment?.language
  const categorized = typeof analysis.category === 'string' ? analysis.category.match(/(?:^|\/)language:([^/]+)$/)?.[1] : undefined
  const a = SECURITY_ALIASES.get(declared)
  const b = SECURITY_ALIASES.get(categorized)
  if ((declared && !a) || (categorized && !b) || (a && b && a !== b)) return undefined
  return a ?? b
}

function requireSecurityAnalyses(analyses, sha, run) {
  require(Array.isArray(analyses), 'Missing CodeQL analysis evidence')
  const started = Date.parse(run.run_started_at)
  require(Number.isFinite(started), 'Missing current default CodeQL attempt timestamp')
  const provider = analyses.filter(analysis => analysis.ref === REF && analysis.tool?.name === 'CodeQL' &&
    typeof analysis.analysis_key === 'string' && (analysis.analysis_key === DEFAULT_CODEQL.path || analysis.analysis_key.startsWith(DEFAULT_CODEQL.path + ':')))
  for (const lang of SECURITY_LANGUAGES) {
    const matching = provider.filter(analysis => analysisLanguage(analysis) === lang)
    require(matching.length > 0 && matching.every(analysis => Number.isFinite(Date.parse(analysis.created_at)) && Number.isSafeInteger(analysis.id)), 'Missing exact default CodeQL analysis: ' + lang)
    const latest = [...matching].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id)[0]
    require(latest.commit_sha === sha && latest.error === '' && Date.parse(latest.created_at) >= started &&
      Number.isSafeInteger(latest.rules_count) && latest.rules_count > 0 && Number.isSafeInteger(latest.results_count) && latest.results_count >= 0,
      'Default CodeQL analysis is stale, incomplete or unsuccessful: ' + lang)
  }
}

// api is injectable for deterministic tests; production uses the authenticated,
// repository-scoped read-only Actions token. Missing/ambiguous data fails closed.
export function verifyPublicRelease(env, checkedOutSha, api) {
  const sha = validatePublicDispatch(env, checkedOutSha)
  const assertMain = () => require(api('git/ref/heads/main')?.object?.sha === sha, 'Main advanced after approval; verify and approve a new candidate')
  assertMain()
  require(api('pages')?.build_type === 'workflow', 'GitHub Pages must be separately migrated to Actions source before public release')
  let defaultCodeQLRun
  for (const [filename, spec] of Object.entries(WORKFLOWS)) {
    const runs = fullList(api('actions/workflows/' + filename + '/runs', { branch: 'main', head_sha: sha, per_page: 100 }), 'workflow_runs')
    const latest = requireLatestRun(runs, filename, sha, spec)
    const jobs = fullList(api('actions/runs/' + latest.id + '/attempts/' + latest.run_attempt + '/jobs', { per_page: 100 }), 'jobs')
    requireJobs(jobs, spec.jobs, filename)
    if (spec.id === DEFAULT_CODEQL.id) {
      require(jobs.length === spec.jobs.length, 'Default CodeQL language configuration changed; review before public promotion')
      defaultCodeQLRun = latest
    }
  }
  requireSecurityAnalyses(api('code-scanning/analyses', { ref: REF, tool_name: 'CodeQL', per_page: 100 }), sha, defaultCodeQLRun)
  for (const severity of ['critical', 'high', 'error']) {
    const alerts = api('code-scanning/alerts', { ref: REF, tool_name: 'CodeQL', state: 'open', severity, per_page: 1 })
    require(Array.isArray(alerts) && alerts.length === 0, 'CodeQL has open ' + severity + ' alerts, or the alert response is invalid')
  }
  assertMain()
  return sha
}

const githubApi = (path, query) => {
  const endpoint = 'repos/' + REPO + '/' + path + (query ? '?' + new URLSearchParams(query) : '')
  return JSON.parse(execFileSync('gh', ['api', '--method', 'GET', endpoint], { encoding: 'utf8' }))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const head = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
    const sha = verifyPublicRelease(process.env, head, githubApi)
    console.log('Exact main CI and CodeQL verified for explicitly approved public web candidate ' + sha)
  } catch (error) {
    console.error('Public promotion blocked:', error.message)
    process.exitCode = 1
  }
}
