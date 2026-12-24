import { createPrivateKey, sign } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Internal Only runs after each successful CI push to main (workflow_run). External is nightly:
// 00:07 UTC, then three hourly retries (01:07-03:07) that act only if that day's claim didn't upload.
export const lanes = ['internal', 'external'];
export const schedules = { '7 0-3 * * *': 'external' };
const HOUR = 3600000;
const DAY = 24 * HOUR;
const RECONCILE_GRACE = 15 * 60_000;
const RETRYABLE_RUN = new Set(['failure', 'cancelled', 'timed_out']);
const shaPattern = /^[0-9a-f]{40}$/;
const versionPattern = /^\d+\.\d+\.\d+$/;
const numberPattern = /^[1-9]\d*$/;
const stateFile = 'testflight-cadence.json';
const branchFor = (lane) => `automation/testflight-${lane}`;
const initialState = () => ({ schema: 1, period: null, targetSha: null, uploaded: null, previousUploaded: null, pending: null, needsDistribution: false, floor: 0 });

export function periodFor(lane, createdAt, now, { manual = false } = {}) {
  if (!lanes.includes(lane)) throw new Error('Unrecognized TestFlight lane.');
  const created = new Date(createdAt).getTime();
  const current = new Date(now).getTime();
  if (!Number.isFinite(created) || !Number.isFinite(current) || current < created) throw new Error('Invalid workflow run time.');
  // Fixed UTC+05:30 (Asia/Kolkata) for internal; external is midnight UTC.
  const offset = lane === 'internal' ? 5.5 * HOUR : 0;
  const width = lane === 'internal' ? HOUR : DAY;
  const start = Math.floor((created + offset) / width) * width - offset;
  // External covers the 03:07 retry plus a queue behind the earlier attempts.
  const freshness = lane === 'internal' ? HOUR : manual ? DAY : 6 * HOUR;
  return current < start + freshness ? new Date(start).toISOString() : null;
}

export function confirmedCi(data, sha, repo) {
  return data.workflow_runs.some((run) => run.event === 'push' && run.head_branch === 'main' &&
    run.head_sha === sha && run.head_repository?.full_name === repo &&
    run.status === 'completed' && run.conclusion === 'success');
}

export function nextAction(state, period, sha, lane = 'internal') {
  if (state.pending) return 'reconcile';
  if (state.needsDistribution) {
    // A newer green push replaces an internal build that never reached Tens Dev, so a failed
    // distribution can't hold back every later push now that no hourly slot retries it.
    return lane === 'internal' && state.uploaded.sha !== sha ? 'supersede' : 'distribute';
  }
  // The nightly retries may claim the same day again, but only while that day's claim never uploaded.
  const retry = lane === 'external' && state.period === period && state.uploaded?.sha !== state.targetSha;
  if (state.period && state.period >= period && !retry) return 'already-claimed';
  if (state.uploaded?.sha === sha) return 'unchanged';
  return 'claim';
}

function validReservation(pending) {
  // Legacy reservations can still be recovered if ASC lists the exact build, but cannot
  // be automatically discarded solely on an absent record without their originating run.
  return (pending.runId === undefined && pending.reservedAt === undefined) ||
    (typeof pending.runId === 'string' && numberPattern.test(pending.runId) &&
     typeof pending.reservedAt === 'string' && Number.isFinite(Date.parse(pending.reservedAt)) &&
     (pending.runAttempt === undefined || (Number.isSafeInteger(pending.runAttempt) && pending.runAttempt > 0)));
}

function validBuild(build) {
  return build && shaPattern.test(build.sha) && versionPattern.test(build.version) && numberPattern.test(build.number);
}

export function parseState(encoded) {
  const state = JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'));
  if (state.schema !== 1 ||
      !(state.period === null || (typeof state.period === 'string' && new Date(state.period).toISOString() === state.period)) ||
      !(state.period === null ? state.targetSha === null : typeof state.targetSha === 'string' && shaPattern.test(state.targetSha)) ||
      !(state.uploaded === null || validBuild(state.uploaded)) ||
      !(state.previousUploaded === null || (state.needsDistribution && validBuild(state.previousUploaded))) ||
      !Number.isSafeInteger(state.floor) || state.floor < 0 ||
      !(state.pending === null || (validBuild(state.pending) && validReservation(state.pending) && state.pending.sha === state.targetSha)) ||
      typeof state.needsDistribution !== 'boolean' ||
      (state.needsDistribution && !state.uploaded)) throw new Error('Invalid TestFlight cadence state.');
  return state;
}

function output(env, name, value) {
  appendFileSync(env.GITHUB_OUTPUT, `${name}=${value}\n`);
}

async function json(uri, token, { method = 'GET', body, missing = false } = {}) {
  const response = await fetch(uri, {
    method,
    headers: { authorization: `Bearer ${token}`, accept: 'application/json', 'content-type': 'application/json' },
    signal: AbortSignal.timeout(20_000),
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (missing && response.status === 404) return null;
  if (!response.ok) throw new Error(`${method} ${new URL(uri).pathname}: HTTP ${response.status}`);
  return response.status === 204 ? null : response.json();
}

function github(env) {
  if (!env.GH_TOKEN) throw new Error('Missing GitHub workflow token.');
  return (path, options) => json(`${env.GITHUB_API_URL}/repos/${env.GITHUB_REPOSITORY}${path}`, env.GH_TOKEN, options);
}

async function loadState(gh, lane) {
  const branch = branchFor(lane);
  const ref = await gh(`/git/ref/heads/${branch}`, { missing: true });
  if (!ref) return { branch, exists: false, fileSha: undefined, state: initialState() };
  const file = await gh(`/contents/${stateFile}?ref=${encodeURIComponent(branch)}`);
  if (file.type !== 'file' || file.encoding !== 'base64') throw new Error('Unknown TestFlight cadence state format.');
  return { branch, exists: true, fileSha: file.sha, state: parseState(file.content) };
}

async function storeState(gh, info, state, message) {
  if (!info.exists) {
    // Initialize the branch AND file together; a failure cannot leave an empty ledger branch.
    const blob = await gh('/git/blobs', { method: 'POST', body: { content: JSON.stringify(state, null, 2) + '\n', encoding: 'utf-8' } });
    const tree = await gh('/git/trees', { method: 'POST', body: {
      tree: [{ path: stateFile, mode: '100644', type: 'blob', sha: blob.sha }],
    } });
    const next = await gh('/git/commits', { method: 'POST', body: { message, tree: tree.sha, parents: [] } });
    await gh('/git/refs', { method: 'POST', body: { ref: `refs/heads/${info.branch}`, sha: next.sha } });
    return;
  }
  await gh(`/contents/${stateFile}`, { method: 'PUT', body: {
    branch: info.branch, sha: info.fileSha, message,
    content: Buffer.from(JSON.stringify(state, null, 2) + '\n').toString('base64'),
  } });
}

const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
function apple(env) {
  const { ASC_KEY_ID: kid, ASC_ISSUER_ID: iss, ASC_KEY_P8: key } = env;
  if (!kid || !iss || !key) throw new Error('App Store Connect API credentials are missing.');
  const now = Math.floor(Date.now() / 1000);
  const encoded = `${b64({ alg: 'ES256', kid, typ: 'JWT' })}.${b64({ iss, iat: now, exp: now + 300, aud: 'appstoreconnect-v1' })}`;
  const signature = sign('sha256', Buffer.from(encoded), { key: createPrivateKey(key), dsaEncoding: 'ieee-p1363' }).toString('base64url');
  const origin = 'https://api.appstoreconnect.apple.com';
  return async (path, parameters, options) => {
    let uri = new URL(path, origin);
    if (parameters) uri.search = new URLSearchParams(parameters).toString();
    if (options) {
      if (uri.origin !== origin) throw new Error('Out-of-origin App Store Connect request.');
      return json(uri.toString(), `${encoded}.${signature}`, options);
    }
    const found = [];
    do {
      if (uri.origin !== origin) throw new Error('App Store Connect returned an out-of-origin link.');
      const payload = await json(uri.toString(), `${encoded}.${signature}`);
      found.push(...payload.data);
      uri = payload.links?.next && new URL(payload.links.next, origin);
    } while (uri);
    return found;
  };
}

async function appId(asc) {
  const apps = await asc('/v1/apps', { 'filter[bundleId]': 'com.mohanpednekar.tens' });
  if (apps.length !== 1) throw new Error('Expected exactly one TENS app in App Store Connect.');
  return apps[0].id;
}

export function groupMatches(groups, selected, internal) {
  return groups.filter((group) => group.attributes.isInternalGroup === internal &&
    (internal ? group.attributes.name === selected : group.id === selected || group.attributes.name === selected));
}

// Promote an existing, delivered Internal Only build. Never archive, upload or touch an external group.
export async function promoteNightly(gh, asc) {
  const { state } = await loadState(gh, 'internal');
  if (!state.uploaded) {
    console.log('No delivered internal TestFlight build yet.');
    return;
  }
  const target = state.needsDistribution ? state.previousUploaded : state.uploaded;
  if (!target) {
    console.log('No confirmed internal TestFlight build yet.');
    return;
  }
  const app = await appId(asc);
  const groups = await asc(`/v1/apps/${encodeURIComponent(app)}/betaGroups`);
  const nightly = groupMatches(groups, 'Tens Nightly', true);
  const source = groupMatches(groups, 'Tens Dev', true);
  if (nightly.length !== 1 || source.length !== 1 || nightly[0].attributes.hasAccessToAllBuilds !== false) {
    throw new Error('Expected one internal Tens Nightly group with automatic all-build access off, and one Tens Dev group.');
  }
  const builds = await findBuild(asc, target, app);
  if (uploadedStatus(builds, 'internal') !== 'uploaded' ||
      builds[0].attributes.processingState !== 'VALID' || builds[0].attributes.expired !== false) {
    throw new Error('The confirmed internal build is no longer valid for TestFlight.');
  }
  const buildId = builds[0].id;
  const path = (group) => `/v1/betaGroups/${encodeURIComponent(group.id)}/relationships/builds`;
  const contains = async (group) => (await asc(path(group))).some((build) => build.id === buildId);
  if (!await contains(source[0])) throw new Error('The selected build is not assigned to Tens Dev.');
  if (!await contains(nightly[0])) {
    try {
      await asc(path(nightly[0]), null, { method: 'POST', body: { data: [{ type: 'builds', id: buildId }] } });
    } catch (error) {
      if (!await contains(nightly[0])) throw error;
    }
    if (!await contains(nightly[0])) throw new Error('Tens Nightly assignment has not been confirmed by Apple.');
  }
  console.log(`Tens Nightly verified: ${target.version} (${target.number}).`);
}

export function uploadedStatus(builds, lane) {
  if (!builds.length) return 'unknown';
  if (builds.length !== 1) throw new Error('Ambiguous TestFlight build identity.');
  const { processingState, buildAudienceType } = builds[0].attributes;
  if (['INVALID', 'FAILED'].includes(processingState)) return 'failed';
  if (buildAudienceType !== (lane === 'internal' ? 'INTERNAL_ONLY' : 'APP_STORE_ELIGIBLE')) {
    throw new Error('ASC returned a build with an unexpected TestFlight audience.');
  }
  return 'uploaded';
}

async function findBuild(asc, build, app = null) {
  app ??= await appId(asc);
  return asc('/v1/builds', {
    'filter[app]': app, 'filter[preReleaseVersion.platform]': 'IOS',
    'filter[preReleaseVersion.version]': build.version, 'filter[version]': build.number,
  });
}

async function inspectPending(env, lane, build) {
  return uploadedStatus(await findBuild(apple(env), build), lane);
}

export function priorRunFailed(prior, run, repository, pending, lane = 'internal') {
  const allowedEvents = lane === 'external' ? ['schedule', 'workflow_dispatch'] : ['schedule', 'workflow_run'];
  return String(prior.id) === pending.runId && Number.isSafeInteger(run.workflow_id) &&
    prior.workflow_id === run.workflow_id && prior.run_attempt === (pending.runAttempt ?? 1) &&
    (allowedEvents.includes(prior.event) || (lane === 'internal' && prior.event === 'workflow_dispatch' && /^macq:/.test(prior.display_title ?? ''))) &&
    prior.head_branch === 'main' && prior.head_repository?.full_name === repository &&
    prior.status === 'completed' && RETRYABLE_RUN.has(prior.conclusion);
}

function terminalUpdateTime(value) {
  // GitHub's attempt-specific response uses an ISO UTC timestamp. Don't let JS coerce
  // a missing, malformed or date-only field into proof of when a workflow stopped.
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value)) return NaN;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return NaN;
  return new Date(time).toISOString() === value.replace(/(T\d{2}:\d{2}:\d{2})Z$/, '$1.000Z') ? time : NaN;
}

async function reconcileReservation(env, gh, run, lane, pending) {
  const asc = apple(env);
  const app = await appId(asc);
  const status = uploadedStatus(await findBuild(asc, pending, app), lane);
  if (status !== 'unknown') return status;
  if (!pending.runId || !pending.reservedAt || pending.runId === env.GITHUB_RUN_ID) return 'unknown';
  // Read the originating attempt, not a later manual rerun that skipped all cadence jobs.
  const prior = await gh(`/actions/runs/${pending.runId}/attempts/${pending.runAttempt ?? 1}`);
  if (!priorRunFailed(prior, run, env.GITHUB_REPOSITORY, pending, lane)) return 'unknown';
  // Only count the delay from the exact attempt's terminal update, not from when the
  // archive reserved its number. Transport may have run until the attempt was cancelled.
  const endedAt = terminalUpdateTime(prior.updated_at);
  if (!Number.isFinite(endedAt) ||
      Date.now() - Math.max(endedAt, Date.parse(pending.reservedAt)) < RECONCILE_GRACE) return 'unknown';

  // Apple tracks intake separately from the Builds list; for example a COMPLETE upload may
  // not be listed in Builds yet. Never infer absence from an API error or either list alone.
  const uploads = await asc(`/v1/apps/${encodeURIComponent(app)}/buildUploads`, {
    'filter[platform]': 'IOS', 'filter[cfBundleShortVersionString]': pending.version,
    'filter[cfBundleVersion]': pending.number,
  });
  if (uploads.some((upload) => {
    const { platform, cfBundleShortVersionString, cfBundleVersion, state } = upload.attributes ?? {};
    return platform !== 'IOS' || cfBundleShortVersionString !== pending.version || cfBundleVersion !== pending.number ||
      (typeof state === 'string' ? state : state?.state) !== 'FAILED';
  })) return 'unknown';
  // Close the window between these separate queries. A build observed now always wins.
  const latest = uploadedStatus(await findBuild(asc, pending, app), lane);
  return latest === 'unknown' ? 'failed' : latest;
}

async function verifyExternalAssignment(env, build) {
  const groupId = env.TENS_TESTFLIGHT_EXTERNAL_GROUP;
  if (!/^[A-Za-z0-9-]+$/.test(groupId ?? '')) throw new Error('Missing verified external TestFlight group ID.');
  const asc = apple(env);
  const builds = await findBuild(asc, build);
  if (uploadedStatus(builds, 'external') !== 'uploaded' || builds[0].attributes.processingState !== 'VALID') {
    throw new Error('ASC did not return the exact valid external TestFlight build.');
  }
  const path = `/v1/betaGroups/${groupId}/relationships/builds`;
  for (let attempt = 0; attempt < 3; attempt++) {
    const members = await asc(path, { limit: '200' });
    if (members.some(({ id }) => id === builds[0].id)) {
      console.log(`Verified TestFlight build ${build.version} (${build.number}) in its exact external group. Apple review/availability is separate.`);
      return;
    }
    if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  throw new Error('ASC did not list the exact uploaded build in the verified external TestFlight group.');
}

function exportBuild(env, mode, build) {
  output(env, 'mode', mode);
  output(env, 'sha', build.sha);
  if (build.version) {
    output(env, 'version', build.version);
    output(env, 'number', build.number);
  }
}

export function triggerFor(env) {
  if (env.GITHUB_EVENT_NAME === 'workflow_run') return { event: 'workflow_run', lane: 'internal' };
  if (env.GITHUB_EVENT_NAME === 'workflow_dispatch' && env.CENTRAL_MAC_QUEUE === 'true') {
    if (!shaPattern.test(env.TRIGGER_SHA ?? '') || !env.MAC_QUEUE_ID) throw new Error('Missing admitted TestFlight identity.');
    return { event: 'workflow_dispatch', lane: 'internal', admitted: true };
  }
  if (env.GITHUB_EVENT_NAME === 'workflow_dispatch' && env.PUBLIC_TESTFLIGHT_FALLBACK === 'true') {
    return { event: 'workflow_dispatch', lane: 'external' };
  }
  const lane = schedules[env.SCHEDULE_CRON];
  if (env.GITHUB_EVENT_NAME !== 'schedule' || !lane) throw new Error('Unexpected TestFlight trigger.');
  return { event: 'schedule', lane };
}

// A push run's "period" is its own creation time: later pushes always outrank it in the ledger,
// so a run that waited in the queue behind a newer one is skipped as already claimed.
const pushPeriod = (createdAt) => new Date(createdAt).toISOString();
const currentPeriod = (trigger, run) =>
  trigger.event === 'workflow_run' || trigger.admitted ? pushPeriod(run.created_at) : periodFor(trigger.lane, run.created_at, Date.now(), { manual: trigger.event === 'workflow_dispatch' });

async function preflight(env, gh) {
  const trigger = triggerFor(env);
  const { lane } = trigger;
  output(env, 'lane', lane);
  if (env.GITHUB_RUN_ATTEMPT !== '1' && !trigger.admitted) {
    console.log('Reruns are not additional TestFlight uploads.');
    return;
  }
  const run = await gh(`/actions/runs/${env.GITHUB_RUN_ID}`);
  if (run.event !== trigger.event || run.head_branch !== 'main' || run.head_repository?.full_name !== env.GITHUB_REPOSITORY) {
    throw new Error('Unexpected workflow run scope.');
  }
  const period = currentPeriod(trigger, run);
  if (!period) {
    console.log('Expired TestFlight slot; waiting for the next nightly slot.');
    return;
  }
  const sha = trigger.admitted ? env.TRIGGER_SHA : (await gh('/git/ref/heads/main')).object.sha;
  if (!shaPattern.test(sha)) throw new Error('Invalid main SHA.');
  if (trigger.admitted && (run.head_sha !== sha || run.display_title !== `macq:${env.MAC_QUEUE_ID}`)) throw new Error('Workflow does not match admitted source.');
  const triggerSha = trigger.event === 'workflow_run' ? env.TRIGGER_SHA : run.head_sha;
  if (trigger.event !== 'schedule' && triggerSha !== sha) {
    console.log(`TestFlight ${lane} skipped: main moved past ${String(triggerSha).slice(0, 12)}; use a fresh run.`);
    return;
  }
  const info = await loadState(gh, lane);
  const { state } = info;
  let action = nextAction(state, period, sha, lane);
  // A fresh, centrally admitted full retry after a Mac was never assigned can
  // finish its own unfulfilled claim. Never reuse a reserved/uploaded identity.
  if (trigger.admitted && Number(env.GITHUB_RUN_ATTEMPT)>1 && action==='already-claimed' &&
      state.period===period && state.targetSha===sha && !state.pending &&
      !state.needsDistribution && state.uploaded?.sha!==sha) action='claim';

  if (action === 'reconcile') {
    const status = await reconcileReservation(env, gh, run, lane, state.pending);
    if (status === 'unknown') {
      throw new Error(`Upload outcome is unknown for ${state.pending.version} (${state.pending.number}); the next slot will check again. No duplicate upload was attempted.`);
    }
    const reconciled = status === 'uploaded'
      ? transition(state, 'uploaded', state.pending, state.period)
      : { ...state, pending: null };
    await storeState(gh, info, reconciled, `TestFlight ${lane}: reconcile ${status}`);
    // Don't use the old compare-and-swap file SHA if we write again below.
    return preflight(env, gh);
  }
  if (action === 'unchanged' || action === 'already-claimed') {
    console.log(`TestFlight ${lane} skipped: ${action}.`);
    return;
  }
  if (action === 'claim' || action === 'supersede') {
    const ci = await gh(`/actions/workflows/ci.yml/runs?event=push&branch=main&head_sha=${sha}&status=success&per_page=10`);
    if (!confirmedCi(ci, sha, env.GITHUB_REPOSITORY)) {
      console.log(`TestFlight ${lane} skipped: no successful main CI for ${sha} yet.`);
      return;
    }
  }
  const group = lane === 'internal' ? 'Tens Dev' : env.TENS_TESTFLIGHT_EXTERNAL_GROUP?.trim();
  if (!group) throw new Error('Set TENS_TESTFLIGHT_EXTERNAL_GROUP before scheduling a public TestFlight build.');
  const asc = apple(env);
  const app = await appId(asc);
  const groups = groupMatches(await asc(`/v1/apps/${encodeURIComponent(app)}/betaGroups`), group, lane === 'internal');
  if (groups.length !== 1) {
    throw new Error(`Expected exactly one matching ${lane} TestFlight group; no iOS runner was started.`);
  }
  if (!/^[A-Za-z0-9-]+$/.test(groups[0].id)) throw new Error('App Store Connect returned an invalid group ID.');
  output(env, 'group', groups[0].id);
  if (action === 'distribute') {
    // Recover the exact verified build, never re-upload just to retry its distribution.
    const status = await inspectPending(env, lane, state.uploaded);
    if (status === 'failed') {
      await storeState(gh, info, transition(state, 'rejected', state.uploaded, period), `TestFlight ${lane}: Apple rejected processing`);
      console.log(`Apple rejected ${state.uploaded.version} (${state.uploaded.number}); treating that attempt as failed.`);
      return preflight(env, gh);
    }
    if (status === 'unknown') throw new Error('Apple no longer lists the exact build awaiting distribution.');
    exportBuild(env, 'distribute', state.uploaded);
    return;
  }
  if (lane === 'external' && !currentPeriod(trigger, run)) return;
  if (!trigger.admitted && (await gh('/git/ref/heads/main')).object.sha !== sha) {
    console.log('Main advanced during preflight; the next run uploads the newer code instead.');
    return;
  }
  const base = action === 'supersede' ? { ...state, previousUploaded: null, needsDistribution: false } : state;
  await storeState(gh, info, { ...base, period, targetSha: sha }, `TestFlight ${lane}: claim ${period} for ${sha.slice(0, 12)}`);
  output(env, 'period', period);
  exportBuild(env, 'upload', { sha });
}

export function transition(state, command, build, period) {
  if (!validBuild(build)) throw new Error('Invalid TestFlight upload identity.');
  if (command === 'reserve') {
    if (state.period !== period || state.targetSha !== build.sha || state.pending || state.needsDistribution || state.uploaded?.sha === build.sha) {
      throw new Error('TestFlight cadence claim no longer matches; no upload was attempted.');
    }
    return { ...state, pending: build, floor: Math.max(state.floor, Number(build.number)) };
  }
  const match = (entry) => entry?.sha === build.sha && entry.version === build.version && entry.number === build.number;
  if (command === 'uploaded' && match(state.pending)) {
    const { sha, version, number } = build;
    return { ...state, uploaded: { sha, version, number }, previousUploaded: state.uploaded, pending: null, needsDistribution: true };
  }
  if (state.needsDistribution && match(state.uploaded)) {
    if (command === 'distributed') return { ...state, previousUploaded: null, needsDistribution: false };
    if (command === 'rejected') {
      return { ...state, uploaded: state.previousUploaded, previousUploaded: null, needsDistribution: false };
    }
  }
  throw new Error('TestFlight ledger update did not match the exact upload.');
}

export async function run(env, [command, version, number]) {
  if (command === 'check-window') {
    const lane = env.TESTFLIGHT_CADENCE_LANE;
    const claim = env.TESTFLIGHT_CADENCE_PERIOD;
    const manual = env.GITHUB_EVENT_NAME === 'workflow_dispatch';
    if (!claim || periodFor(lane, claim, Date.now(), { manual }) !== claim) throw new Error('The TestFlight slot expired before macOS began.');
    return;
  }
  const gh = github(env);
  if (command === 'preflight') return preflight(env, gh);
  if (command === 'promote-nightly') {
    if (env.GITHUB_EVENT_NAME !== 'schedule' || env.GITHUB_REF !== 'refs/heads/main' ||
        env.SCHEDULE_CRON !== '7 0 * * *') {
      throw new Error('Tens Nightly promotion only runs on its scheduled main workflow.');
    }
    await promoteNightly(gh, apple(env));
    return;
  }
  if (command === 'number-floor') {
    const ledgers = await Promise.all(lanes.map((lane) => loadState(gh, lane)));
    output(env, 'number', Math.max(0, ...ledgers.flatMap(({ state }) =>
      [state.floor, Number(state.pending?.number ?? 0), Number(state.uploaded?.number ?? 0)])));
    return;
  }
  const lane = env.TESTFLIGHT_CADENCE_LANE;
  if (!lanes.includes(lane)) throw new Error('Missing TestFlight cadence lane.');
  if (!['reserve', 'uploaded', 'distributed'].includes(command)) throw new Error('Unknown TestFlight ledger command.');
  const build = { sha: env.TESTFLIGHT_CADENCE_SHA, version, number };
  if (command === 'reserve') {
    if (!env.GITHUB_RUN_ID || !numberPattern.test(env.GITHUB_RUN_ID)) throw new Error('Missing originating workflow run ID.');
    build.runId = env.GITHUB_RUN_ID;
    build.reservedAt = new Date().toISOString();
    if (Number(env.GITHUB_RUN_ATTEMPT) > 1) build.runAttempt = Number(env.GITHUB_RUN_ATTEMPT);
  }
  const info = await loadState(gh, lane);
  const next = transition(info.state, command, build, env.TESTFLIGHT_CADENCE_PERIOD);
  if (command === 'distributed' && lane === 'external') await verifyExternalAssignment(env, build);
  await storeState(gh, info, next, `TestFlight ${lane}: ${command} ${version} (${number})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.env, process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

