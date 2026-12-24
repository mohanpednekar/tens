import { generateKeyPairSync } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { confirmedCi, groupMatches, lanes, nextAction, parseState, periodFor, promoteNightly, priorRunFailed, run, schedules, transition, triggerFor, uploadedStatus } from './testflight-cadence.mjs';

const sha = 'a'.repeat(40);
const prior = 'b'.repeat(40);
const version = '0.55.0';
const number = '85';
const period = '2026-12-11T15:30:00.000Z';
// A push-triggered internal run claims its own creation time (setupNetwork's default 15:32).
const pushPeriod = '2026-12-11T15:32:00.000Z';
const repo = 'mohanpednekar/tens';
const target = { sha, version, number };
const pending = { ...target, runId: '100', reservedAt: '2026-12-11T14:50:00.000Z' };
const failedRun = { id: 100, workflow_id: 20, run_attempt: 1, event: 'schedule', head_branch: 'main',
  head_repository: { full_name: repo }, status: 'completed', conclusion: 'failure', updated_at: '2026-12-11T15:00:00Z' };
const state = { schema: 1, period, targetSha: sha, uploaded: null, previousUploaded: null, pending: null, needsDistribution: false, floor: 0 };
const runCi = { event: 'push', head_branch: 'main', head_sha: sha, head_repository: { full_name: repo }, status: 'completed', conclusion: 'success' };
const appleReady = { id: '1', attributes: { buildAudienceType: 'INTERNAL_ONLY', processingState: 'VALID' } };
const group = { id: 'public-id', attributes: { isInternalGroup: false, name: 'Tens Public' } };
const outputDirs = [];

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  for (const folder of outputDirs.splice(0)) rmSync(folder, { recursive: true, force: true });
});

describe('TestFlight triggers and slots', () => {
  it('runs internal on each green main push and external on the daily cron or explicit fallback', () => {
    expect(lanes).toEqual(['internal', 'external']);
    expect(schedules).toEqual({ '7 0-3 * * *': 'external' });
    expect(triggerFor({ GITHUB_EVENT_NAME: 'workflow_run' })).toEqual({ event: 'workflow_run', lane: 'internal' });
    expect(triggerFor({ GITHUB_EVENT_NAME: 'schedule', SCHEDULE_CRON: '7 0-3 * * *' })).toEqual({ event: 'schedule', lane: 'external' });
    expect(() => triggerFor({ GITHUB_EVENT_NAME: 'schedule', SCHEDULE_CRON: '37 * * * *' })).toThrow(/Unexpected/);
    expect(triggerFor({ GITHUB_EVENT_NAME: 'workflow_dispatch', PUBLIC_TESTFLIGHT_FALLBACK: 'true' }))
      .toEqual({ event: 'workflow_dispatch', lane: 'external' });
    expect(() => triggerFor({ GITHUB_EVENT_NAME: 'workflow_dispatch', PUBLIC_TESTFLIGHT_FALLBACK: 'false' })).toThrow(/Unexpected/);
    expect(() => triggerFor({ GITHUB_EVENT_NAME: 'push', SCHEDULE_CRON: '7 0-3 * * *' })).toThrow(/Unexpected/);
  });

  it('keeps the IST-hour internal window for check-window and the midnight UTC window externally', () => {
    expect(periodFor('internal', '2026-12-11T15:32Z', '2026-12-11T15:59Z')).toBe(period);
    expect(periodFor('internal', '2026-12-11T15:32Z', '2026-12-11T16:30Z')).toBeNull();
    expect(periodFor('external', '2026-12-11T00:07Z', '2026-12-11T01:59Z')).toBe('2026-12-11T00:00:00.000Z');
    expect(periodFor('external', '2026-12-11T03:07Z', '2026-12-11T05:59Z')).toBe('2026-12-11T00:00:00.000Z');
    expect(periodFor('external', '2026-12-11T00:07Z', '2026-12-11T06:00Z')).toBeNull();
    expect(periodFor('internal', '2026-12-11T18:30Z', '2026-12-11T18:30Z')).toBe('2026-12-11T18:30:00.000Z');
  });

  it('recognizes a failed originating run from either automatic trigger', () => {
    const current = { workflow_id: 20 };
    expect(priorRunFailed(failedRun, current, repo, pending)).toBe(true);
    expect(priorRunFailed({ ...failedRun, event: 'workflow_run' }, current, repo, pending)).toBe(true);
    expect(priorRunFailed({ ...failedRun, event: 'workflow_dispatch' }, current, repo, pending)).toBe(false);
    expect(priorRunFailed({ ...failedRun, event: 'workflow_dispatch' }, current, repo, pending, 'external')).toBe(true);
    expect(priorRunFailed({ ...failedRun, event: 'workflow_run' }, current, repo, pending, 'external')).toBe(false);
  });

  it('only accepts successful CI on the same repository, same commit, main push', () => {
    expect(confirmedCi({ workflow_runs: [runCi] }, sha, repo)).toBe(true);
    for (const changes of [
      { event: 'pull_request' }, { head_sha: prior }, { head_branch: 'release/next' },
      { head_repository: { full_name: 'someone/tens' } }, { conclusion: 'failure' }, { status: 'queued' },
    ]) expect(confirmedCi({ workflow_runs: [{ ...runCi, ...changes }] }, sha, repo)).toBe(false);
  });

  it('never claims the same slot twice; changed and unchanged uploads are compared per lane', () => {
    const next = '2026-12-11T16:30:00.000Z';
    expect(nextAction(state, period, prior)).toBe('already-claimed');
    expect(nextAction(state, next, sha)).toBe('claim'); // a prior claim with no upload is not success
    expect(nextAction({ ...state, uploaded: target }, next, sha)).toBe('unchanged');
    expect(nextAction({ ...state, uploaded: target }, next, prior)).toBe('claim');
  });

  it('lets a newer internal push supersede a build whose distribution never finished', () => {
    const stuck = { ...state, uploaded: { ...target, sha: prior }, needsDistribution: true };
    expect(nextAction(stuck, '2026-12-11T16:32:00.000Z', sha, 'internal')).toBe('supersede');
    expect(nextAction(stuck, '2026-12-11T16:32:00.000Z', prior, 'internal')).toBe('distribute');
    expect(nextAction(stuck, '2026-12-11T00:00:00.000Z', sha, 'external')).toBe('distribute');
  });

  it('lets the nightly retries claim the same day again only while that day never uploaded', () => {
    const day = '2026-12-11T00:00:00.000Z';
    const claimed = { ...state, period: day };
    expect(nextAction(claimed, day, sha, 'external')).toBe('claim');
    expect(nextAction(claimed, day, sha, 'internal')).toBe('already-claimed');
    expect(nextAction({ ...claimed, uploaded: target }, day, sha, 'external')).toBe('already-claimed');
    expect(nextAction({ ...claimed, uploaded: target }, day, prior, 'external')).toBe('already-claimed');
    expect(nextAction({ ...claimed, uploaded: { ...target, sha: prior } }, day, sha, 'external')).toBe('claim');
    expect(nextAction({ ...claimed, uploaded: target, needsDistribution: true }, day, sha, 'external')).toBe('distribute');
    expect(nextAction({ ...claimed, period: '2026-12-12T00:00:00.000Z' }, day, sha, 'external')).toBe('already-claimed');
  });

  it('reserves an exact claimed build, then independently records upload and delivery', () => {
    expect(() => transition(state, 'reserve', { ...target, sha: prior }, period)).toThrow(/claim/);
    expect(() => transition(state, 'reserve', target, 'old')).toThrow(/claim/);
    const reserved = transition(state, 'reserve', target, period);
    expect(nextAction(reserved, period, sha)).toBe('reconcile');
    expect(() => transition(reserved, 'uploaded', { ...target, number: '86' }, period)).toThrow(/exact/);
    const uploaded = transition(reserved, 'uploaded', target, period);
    expect(nextAction(uploaded, period, prior, 'external')).toBe('distribute');
    expect(nextAction(uploaded, period, sha)).toBe('distribute');
    expect(transition(uploaded, 'distributed', target, period)).toEqual({ ...state, uploaded: target, floor: Number(number) });
  });

  it('restores the previous good upload after processing rejection without reusing the reserved number', () => {
    const good = { ...target, sha: prior, number: '84' };
    const reserved = transition({ ...state, uploaded: good, floor: 84 }, 'reserve', target, period);
    const uploaded = transition(reserved, 'uploaded', target, period);
    const rejected = transition(uploaded, 'rejected', target, period);
    expect(rejected).toEqual({ ...state, uploaded: good, floor: Number(number) });
    expect(nextAction(rejected, period, sha)).toBe('already-claimed');
    expect(nextAction(rejected, '2026-12-11T16:30:00.000Z', sha)).toBe('claim');
  });

  it('rejects wrong or ambiguous build audiences and distinguishes missing from Apple failure', () => {
    expect(uploadedStatus([], 'internal')).toBe('unknown');
    expect(uploadedStatus([appleReady], 'internal')).toBe('uploaded');
    expect(() => uploadedStatus([appleReady, appleReady], 'internal')).toThrow(/Ambiguous/);
    expect(() => uploadedStatus([appleReady], 'external')).toThrow(/audience/);
    expect(uploadedStatus([{ attributes: { processingState: 'FAILED' } }], 'internal')).toBe('failed');
  });

  it('does not match an internal group for public beta, even with the same name', () => {
    const wrong = { ...group, attributes: { ...group.attributes, isInternalGroup: true } };
    expect(groupMatches([group, wrong], 'Tens Public', false)).toEqual([group]);
    expect(groupMatches([group, wrong], 'public-id', false)).toEqual([group]);
    expect(groupMatches([group, wrong], 'Tens Dev', true)).toEqual([]);
  });

  it('fails closed on corrupt state rather than acting like a fresh ledger', () => {
    const encode = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64');
    expect(parseState(encode(state))).toEqual(state);
    expect(() => parseState(encode({ ...state, targetSha: 'main' }))).toThrow();
    expect(() => parseState(encode({ ...state, needsDistribution: true }))).toThrow();
  });
});

function mockEnvironment() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-11T15:34Z'));
  const out = mkdtempSync(join(tmpdir(), 'tens-testflight-test-'));
  outputDirs.push(out);
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  return {
    GITHUB_API_URL: 'https://api.github.test', GITHUB_REPOSITORY: repo, GITHUB_RUN_ATTEMPT: '1',
    GITHUB_RUN_ID: '123', GITHUB_OUTPUT: join(out, 'out'), GH_TOKEN: 'fake-github-token',
    GITHUB_EVENT_NAME: 'workflow_run', TRIGGER_SHA: sha, ASC_KEY_ID: 'test-id', ASC_ISSUER_ID: 'test-issuer',
    ASC_KEY_P8: privateKey.export({ type: 'pkcs8', format: 'pem' }), TENS_TESTFLIGHT_EXTERNAL_GROUP: 'Tens Public',
  };
}

function setupNetwork({ saved, ci = true, ascBuilds = [appleReady], wrongGroup = false, advance = false,
  created = '2026-12-11T15:32Z', event = 'workflow_run', externalMembers = [], priorRun = failedRun,
  headBranch = 'main', headSha = sha, displayTitle = undefined, ascUploads = [], appearingBuilds = null, uploadStatus = 200 } = {}) {
  let count = 0;
  let ledger = saved;
  let reads = 0;
  const api = vi.fn(async (uri, options) => {
    const path = new URL(uri).pathname.replace(`/repos/${repo}`, '');
    const data = (value) => new Response(JSON.stringify(value), { status: 200 });
    if (path === '/actions/runs/100/attempts/1') return data(priorRun);
    if (path === '/actions/runs/123') return data({ workflow_id: 20, event, created_at: created, head_sha: headSha, head_branch: headBranch, head_repository: { full_name: repo }, display_title: displayTitle });
    if (path === '/git/ref/heads/main') return data({ object: { sha: advance && count++ > 0 ? prior : sha } });
    if (path.startsWith('/git/ref/heads/automation/')) return ledger ? data({ object: { sha } }) : new Response(null, { status: 404 });
    if (path === '/actions/workflows/ci.yml/runs') {
      expect(new URL(uri).searchParams.get('head_sha')).toBe(sha);
      return data({ workflow_runs: ci ? [runCi] : [] });
    }
    if (path === '/contents/testflight-cadence.json') {
      if (options.method === 'PUT') ledger = parseState(JSON.parse(options.body).content);
      return data({ type: 'file', encoding: 'base64', sha: 'ledger-blob', content: Buffer.from(JSON.stringify(ledger)).toString('base64') });
    }
    if (path === '/v1/apps') return data({ data: [{ id: 'TENS' }] });
    if (path === '/v1/apps/TENS/betaGroups') return data({ data: wrongGroup ? [group] : [
      { id: 'internal-id', attributes: { isInternalGroup: true, name: 'Tens Dev' } }, group,
    ] });
    if (path === '/v1/betaGroups/public-id/relationships/builds') return data({ data: externalMembers });
    if (path === '/v1/apps/TENS/buildUploads') {
      const params = new URL(uri).searchParams;
      expect(params.get('filter[cfBundleVersion]')).toBe(number);
      expect(params.get('filter[cfBundleShortVersionString]')).toBe(version);
      expect(params.get('filter[platform]')).toBe('IOS');
      return uploadStatus === 200 ? data({ data: ascUploads }) : new Response(null, { status: uploadStatus });
    }
    if (path === '/v1/builds') {
      expect(new URL(uri).searchParams.get('filter[version]')).toBe(number);
      return data({ data: appearingBuilds && reads++ > 0 ? appearingBuilds : ascBuilds });
    }
    if (path === '/git/blobs') return data({ sha });
    if (path === '/git/trees' || path === '/git/commits' || path === '/git/refs') return data({ sha });
    throw new Error(`Unexpected network route: ${path}`);
  });
  vi.stubGlobal('fetch', api);
  return api;
}

describe('real scheduler entry point with a fake GitHub and Apple', () => {
  it('creates an independent secret-free branch root and queues the exact green main', async () => {
    const env = mockEnvironment();
    const api = setupNetwork();
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=upload\nsha=${sha}`);
    const call = (path) => api.mock.calls.find(([url]) => new URL(url).pathname.endsWith(path));
    expect(JSON.parse(call('/git/refs')[1].body)).toEqual({ ref: 'refs/heads/automation/testflight-internal', sha });
    expect(JSON.parse(call('/git/commits')[1].body).parents).toEqual([]);
    expect(call('/git/blobs')[1].body).not.toContain('fake-github-token');
  });

  it.each([
    ['unchanged', { saved: { ...state, period: '2026-12-11T14:30:00.000Z', uploaded: target } }],
    ['already claimed by a newer push', { saved: { ...state, period: '2026-12-11T15:33:00.000Z' } }],
    ['CI pending or failed', { ci: false }],
    ['main moved since readiness', { advance: true }],
    ['main moved past the pushed commit', { env: { TRIGGER_SHA: prior } }],
  ])('does not book an archive or mutate the ledger for %s', async (_reason, config) => {
    const env = { ...mockEnvironment(), ...config.env };
    const api = setupNetwork(config);
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).not.toContain('mode=');
    expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
  });

  it('recovers an acknowledged upload as distribution-only, with its original SHA and number', async () => {
    const env = mockEnvironment();
    setupNetwork({ saved: { ...state, pending: target } });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=distribute\nsha=${sha}\nversion=${version}\nnumber=${number}`);
  });

  it('fails closed on missing Apple evidence or group readiness', async () => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: { ...state, pending: target }, ascBuilds: [] });
    await expect(run(env, ['preflight'])).rejects.toThrow(/outcome is unknown/);
    expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
    setupNetwork({ wrongGroup: true });
    await expect(run(env, ['preflight'])).rejects.toThrow(/matching internal/);
  });

  it('uses only the public lane for midnight UTC and exports the verified exact group', async () => {
    const env = mockEnvironment();
    vi.setSystemTime(new Date('2026-12-11T00:09Z'));
    const api = setupNetwork({ created: '2026-12-11T00:08Z', event: 'schedule' });
    await run({ ...env, GITHUB_EVENT_NAME: 'schedule', SCHEDULE_CRON: '7 0-3 * * *' }, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain('lane=external\ngroup=public-id');
    expect(api.mock.calls.some(([url, opts]) => url.endsWith('/git/refs') &&
      JSON.parse(opts.body).ref === 'refs/heads/automation/testflight-external')).toBe(true);
  });

  it('retries the nightly public upload in a later hour after that day\'s claim failed before upload', async () => {
    const env = mockEnvironment();
    vi.setSystemTime(new Date('2026-12-11T01:09Z'));
    const day = '2026-12-11T00:00:00.000Z';
    const api = setupNetwork({ created: '2026-12-11T01:08Z', event: 'schedule', saved: { ...state, period: day } });
    await run({ ...env, GITHUB_EVENT_NAME: 'schedule', SCHEDULE_CRON: '7 0-3 * * *' }, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`period=${day}\nmode=upload\nsha=${sha}`);
    const update = api.mock.calls.find(([, opts]) => opts.method === 'PUT')[1];
    expect(parseState(JSON.parse(update.body).content)).toMatchObject({ period: day, targetSha: sha });

    vi.setSystemTime(new Date('2026-12-11T02:09Z'));
    setupNetwork({ created: '2026-12-11T02:08Z', event: 'schedule', saved: { ...state, period: day, uploaded: target } });
    const out = { ...env, GITHUB_OUTPUT: `${env.GITHUB_OUTPUT}-2`, GITHUB_EVENT_NAME: 'schedule', SCHEDULE_CRON: '7 0-3 * * *' };
    await run(out, ['preflight']);
    expect(readFileSync(out.GITHUB_OUTPUT, 'utf8')).not.toContain('mode=');
  });

  describe('manual Public TestFlight fallback', () => {
    const day = '2026-12-11T00:00:00.000Z';
    const event = 'workflow_dispatch';
    const dispatch = () => ({ ...mockEnvironment(), GITHUB_EVENT_NAME: event, PUBLIC_TESTFLIGHT_FALLBACK: 'true' });

    it('claims the same external UTC slot after the nightly window closes', async () => {
      const env = dispatch();
      const api = setupNetwork({ event });
      await run(env, ['preflight']);
      expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toBe(
        `lane=external\ngroup=public-id\nperiod=${day}\nmode=upload\nsha=${sha}\n`);
      expect(api.mock.calls.some(([url, opts]) => url.endsWith('/git/refs') &&
        JSON.parse(opts.body).ref === 'refs/heads/automation/testflight-external')).toBe(true);
    });

    it.each([
      ['a successful nightly upload', { saved: { ...state, targetSha: prior, period: day, uploaded: { ...target, sha: prior } } }],
      ['unchanged main', { saved: { ...state, period: '2026-12-10T00:00:00.000Z', uploaded: target } }],
      ['CI not green', { ci: false }],
      ['a stale dispatched main commit', { headSha: prior }],
      ['an expired UTC day', { created: '2026-12-10T23:55Z' }],
    ])('does not upload after %s', async (_reason, config) => {
      const env = dispatch();
      const api = setupNetwork({ event, ...config });
      await run(env, ['preflight']);
      expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).not.toContain('mode=');
      expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
    });

    it('rejects a dispatch from a non-main branch', async () => {
      const env = dispatch();
      const api = setupNetwork({ event, headBranch: 'feature' });
      await expect(run(env, ['preflight'])).rejects.toThrow(/workflow run scope/);
      expect(api.mock.calls).toHaveLength(1);
    });

    it('retries distribution of the exact already-uploaded build without another archive', async () => {
      const env = dispatch();
      const api = setupNetwork({ event, ci: false, saved: { ...state, period: day, uploaded: { ...target, sha: prior }, needsDistribution: true },
        ascBuilds: [{ ...appleReady, attributes: { ...appleReady.attributes, buildAudienceType: 'APP_STORE_ELIGIBLE' } }] });
      await run(env, ['preflight']);
      expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=distribute\nsha=${prior}\nversion=${version}\nnumber=${number}`);
      expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
    });

    it('recovers a confirmed failed manual attempt for the same main SHA', async () => {
      const env = dispatch();
      const api = setupNetwork({ event, saved: { ...state, period: day, pending, floor: 85 },
        priorRun: { ...failedRun, event }, ascBuilds: [] });
      await run(env, ['preflight']);
      expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`period=${day}\nmode=upload\nsha=${sha}`);
      expect(api.mock.calls.filter(([, opts]) => opts.method === 'PUT')).toHaveLength(2);
    });

    it('guards the archive entry point through midnight UTC', async () => {
      const env = { ...dispatch(), TESTFLIGHT_CADENCE_LANE: 'external', TESTFLIGHT_CADENCE_PERIOD: day };
      vi.setSystemTime(new Date('2026-12-11T23:59Z'));
      await expect(run(env, ['check-window'])).resolves.toBeUndefined();
      vi.setSystemTime(new Date('2026-12-12T00:00Z'));
      await expect(run(env, ['check-window'])).rejects.toThrow(/expired before macOS/);
    });
  });

  it('uploads a newer internal push instead of re-distributing an older stuck build', async () => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: { ...state, period: '2026-12-11T15:00:00.000Z', targetSha: prior,
      uploaded: { ...target, sha: prior, number: '84' }, needsDistribution: true, floor: 84 } });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`period=${pushPeriod}\nmode=upload\nsha=${sha}`);
    const update = api.mock.calls.find(([, opts]) => opts.method === 'PUT')[1];
    expect(parseState(JSON.parse(update.body).content)).toMatchObject({
      period: pushPeriod, targetSha: sha, needsDistribution: false, previousUploaded: null, floor: 84,
      uploaded: { sha: prior, number: '84' },
    });
  });

  it('does not archive if runner capacity outlasts the logical slot', async () => {
    const env = mockEnvironment();
    vi.setSystemTime(new Date('2026-12-11T16:30Z'));
    await expect(run({ ...env, TESTFLIGHT_CADENCE_LANE: 'internal', TESTFLIGHT_CADENCE_PERIOD: period },
      ['check-window'])).rejects.toThrow(/expired before macOS/);
  });

  it('retries the same SHA only in a new slot when Apple definitively rejected the prior build', async () => {
    const env = mockEnvironment();
    vi.setSystemTime(new Date('2026-12-11T16:35Z'));
    const api = setupNetwork({ created: '2026-12-11T16:32Z',
      saved: { ...state, uploaded: target, previousUploaded: { ...target, sha: prior, number: '84' }, needsDistribution: true, floor: 85 },
      ascBuilds: [{ attributes: { processingState: 'INVALID' } }],
    });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=upload\nsha=${sha}`);
    const update = api.mock.calls.find(([, opts]) => opts.method === 'PUT')[1];
    expect(parseState(JSON.parse(update.body).content)).toMatchObject({
      uploaded: { sha: prior, number: '84' }, needsDistribution: false, floor: 85,
    });
  });

  it('marks an external delivery only after ASC confirms the exact processed build ID in the intended group', async () => {
    const env = { ...mockEnvironment(), TENS_TESTFLIGHT_EXTERNAL_GROUP: 'public-id',
      TESTFLIGHT_CADENCE_LANE: 'external', TESTFLIGHT_CADENCE_SHA: sha };
    const saved = { ...state, floor: 85, uploaded: target, needsDistribution: true };
    const ascBuilds = [{ id: 'exact-upload', attributes: { processingState: 'VALID', buildAudienceType: 'APP_STORE_ELIGIBLE' } }];
    const wrong = setupNetwork({ saved, ascBuilds, externalMembers: [{ id: 'different-build' }] });
    vi.stubGlobal('setTimeout', (callback) => { callback(); return 0; });
    await expect(run(env, ['distributed', version, number])).rejects.toThrow(/exact uploaded build/);
    expect(wrong.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
    const correct = setupNetwork({ saved, ascBuilds, externalMembers: [{ id: 'exact-upload' }] });
    await run(env, ['distributed', version, number]);
    const update = correct.mock.calls.find(([, opts]) => opts.method === 'PUT')[1];
    expect(parseState(JSON.parse(update.body).content)).toMatchObject({ uploaded: target, needsDistribution: false });
  });

  const failedPreviousState = { ...state, pending, floor: 85, period: '2026-12-11T14:30:00.000Z' };

  it.each(['failure', 'cancelled', 'timed_out'])('retries the same SHA in the next slot after a proven %s and no intake', async conclusion => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: failedPreviousState, priorRun: { ...failedRun, conclusion }, ascBuilds: [] });
    await run(env, ['preflight']);
    const writes = api.mock.calls.filter(([, opts]) => opts.method === 'PUT').map(([, opts]) => parseState(JSON.parse(opts.body).content));
    expect(writes).toHaveLength(2);
    expect(writes[0]).toMatchObject({ pending: null, floor: 85, uploaded: null });
    expect(writes[1]).toMatchObject({ pending: null, floor: 85, period: pushPeriod, targetSha: sha });
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=upload\nsha=${sha}`);
  });

  it('rechecks ASC after intake and only recovers the exact build if it appears', async () => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: failedPreviousState, ascBuilds: [], appearingBuilds: [
      { ...appleReady, attributes: { ...appleReady.attributes, processingState: 'PROCESSING' } },
    ] });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=distribute\nsha=${sha}`);
    expect(api.mock.calls.filter(([, opts]) => opts.method === 'PUT')).toHaveLength(1);
  });

  it.each([
    ['in-flight GitHub run', { priorRun: { ...failedRun, status: 'in_progress', conclusion: null } }],
    ['successful GitHub run', { priorRun: { ...failedRun, conclusion: 'success' } }],
    ['foreign GitHub run', { priorRun: { ...failedRun, head_repository: { full_name: 'elsewhere/tens' } } }],
    ['wrong workflow', { priorRun: { ...failedRun, workflow_id: 99 } }],
    ['processing intake', { ascUploads: [{ attributes: { platform: 'IOS', cfBundleShortVersionString: version, cfBundleVersion: number, state: { state: 'PROCESSING' } } }] }],
    ['complete intake', { ascUploads: [{ attributes: { platform: 'IOS', cfBundleShortVersionString: version, cfBundleVersion: number, state: 'COMPLETE' } }] }],
    ['unknown intake fields', { ascUploads: [{}] }],
    ['ASC intake API outage', { uploadStatus: 503 }],
  ])('fails closed for %s', async (_case, config) => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: failedPreviousState, ascBuilds: [], ...config });
    await expect(run(env, ['preflight'])).rejects.toThrow(/outcome is unknown|HTTP 503/);
    expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
  });

  it('waits from the exact terminal attempt update after a long transport, then retries that same SHA', async () => {
    const env = mockEnvironment();
    const attempt = { ...failedRun, conclusion: 'cancelled', updated_at: '2026-12-11T15:31:00Z' };
    const api = setupNetwork({ saved: failedPreviousState, ascBuilds: [], priorRun: attempt });
    await expect(run(env, ['preflight'])).rejects.toThrow(/outcome is unknown/);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).not.toContain('mode=');
    expect(api.mock.calls.some(([url]) => url.endsWith('/buildUploads'))).toBe(false);
    expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);

    vi.setSystemTime(new Date('2026-12-11T16:34Z'));
    setupNetwork({ created: '2026-12-11T16:32Z', saved: failedPreviousState, ascBuilds: [], priorRun: attempt });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=upload\nsha=${sha}`);
  });

  it.each([undefined, '2026-12-11', '2026-02-30T15:01:00Z', '2026-12-11T15:35:00Z'])(
    'fails closed when the terminal update timestamp is missing, invalid or future: %s', async updated_at => {
      const env = mockEnvironment();
      const api = setupNetwork({ saved: failedPreviousState, ascBuilds: [], priorRun: { ...failedRun, updated_at } });
      await expect(run(env, ['preflight'])).rejects.toThrow(/outcome is unknown/);
      expect(api.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
    },
  );

  it('recovers an exact accepted build promptly even when the originating workflow just failed', async () => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: failedPreviousState, ascBuilds: [appleReady],
      priorRun: { ...failedRun, updated_at: '2026-12-11T15:31:00Z' } });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).toContain(`mode=distribute\nsha=${sha}`);
    expect(api.mock.calls.some(([url]) => url.endsWith('/attempts/1'))).toBe(false);
  });

  it('records reservation ownership before transport', async () => {
    const env = mockEnvironment();
    const api = setupNetwork({ saved: state });
    await run({ ...env, TESTFLIGHT_CADENCE_LANE: 'internal', TESTFLIGHT_CADENCE_SHA: sha,
      TESTFLIGHT_CADENCE_PERIOD: period }, ['reserve', version, number]);
    const update = api.mock.calls.find(([, opts]) => opts.method === 'PUT')[1];
    expect(parseState(JSON.parse(update.body).content).pending).toMatchObject({
      ...target, runId: env.GITHUB_RUN_ID, reservedAt: '2026-12-11T15:34:00.000Z',
    });
  });

  it('defers reservations within the grace window and never reclaims a prior attempt in the same slot', async () => {
    const env = mockEnvironment();
    const grace = setupNetwork({ saved: { ...failedPreviousState, pending: {
      ...pending, reservedAt: '2026-12-11T15:25:00.000Z',
    } }, ascBuilds: [] });
    await expect(run(env, ['preflight'])).rejects.toThrow(/outcome is unknown/);
    expect(grace.mock.calls.every(([, opts]) => opts.method === 'GET')).toBe(true);
    setupNetwork({ saved: { ...failedPreviousState, period: pushPeriod }, ascBuilds: [] });
    await run(env, ['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT, 'utf8')).not.toContain('mode=');
  });

  it('does not evaluate a scheduled rerun', async () => {
    const env = mockEnvironment();
    const api = setupNetwork();
    await run({ ...env, GITHUB_RUN_ATTEMPT: '2' }, ['preflight']);
    expect(api).not.toHaveBeenCalled();
  });
});


describe('Tens Nightly', () => {
  const buildGroup = (id, name, isInternalGroup = true, hasAccessToAllBuilds = false) =>
    ({ id, attributes: { name, isInternalGroup, hasAccessToAllBuilds } });
  function setup({ nightly = buildGroup('night', 'Tens Nightly'), internal = true,
    delivered = true, pendingDelivery = false, hasSource = true } = {}) {
    const ledger = { ...state, floor: 85, uploaded: target, needsDistribution: pendingDelivery,
      previousUploaded: pendingDelivery && delivered ? { ...target, number: '84' } : null };
    const gh = vi.fn(async (path) => path.startsWith('/git/ref/') ? {} : {
      type: 'file', encoding: 'base64', content: Buffer.from(JSON.stringify(ledger)).toString('base64'),
    });
    let assigned = false;
    const asc = vi.fn(async (path, params, options) => {
      if (path === '/v1/apps') return [{ id: 'app' }];
      if (path === '/v1/apps/app/betaGroups') return [buildGroup('dev', 'Tens Dev'), nightly, group];
      if (path === '/v1/builds') {
        expect(params['filter[version]']).toBe(pendingDelivery ? '84' : '85');
        return [{ ...appleReady, attributes: { ...appleReady.attributes, expired: false,
          buildAudienceType: internal ? 'INTERNAL_ONLY' : 'APP_STORE_ELIGIBLE' } }];
      }
      if (path === '/v1/betaGroups/dev/relationships/builds') return hasSource ? [{ id: '1' }] : [];
      if (path === '/v1/betaGroups/night/relationships/builds') {
        if (options?.method === 'POST') {
          expect(options.body).toEqual({ data: [{ id: '1', type: 'builds' }] });
          assigned = true;
          return null;
        }
        return assigned ? [{ id: '1' }] : [];
      }
      throw new Error('Unexpected Apple path ' + path);
    });
    return { gh, asc, writes: () => asc.mock.calls.filter(([, , options]) => options?.method === 'POST') };
  }

  it('assigns the exact delivered build only to Tens Nightly and is idempotent', async () => {
    const { gh, asc, writes } = setup();
    await promoteNightly(gh, asc);
    await promoteNightly(gh, asc);
    expect(writes()).toHaveLength(1);
  });

  it('uses the confirmed prior build while a newer delivery is pending', async () => {
    const { gh, asc, writes } = setup({ pendingDelivery: true });
    await promoteNightly(gh, asc);
    expect(writes()).toHaveLength(1);
  });

  it('does not send an unconfirmed first build', async () => {
    const { gh, asc, writes } = setup({ pendingDelivery: true, delivered: false });
    await promoteNightly(gh, asc);
    expect(asc).not.toHaveBeenCalled();
    expect(writes()).toHaveLength(0);
  });

  it.each([
    [{ nightly: buildGroup('night', 'Tens Nightly', false) }, /Expected one internal/],
    [{ nightly: buildGroup('night', 'Tens Nightly', true, true) }, /all-build access off/],
    [{ internal: false }, /unexpected TestFlight audience/],
    [{ hasSource: false }, /not assigned to Tens Dev/],
  ])('fails closed without touching any group (%o)', async (opts, error) => {
    const { gh, asc, writes } = setup(opts);
    await expect(promoteNightly(gh, asc)).rejects.toThrow(error);
    expect(writes()).toHaveLength(0);
  });
});

describe('centrally admitted TestFlight', () => {
  it('claims only its exact pinned SHA even if main moved, without selecting newer work', async () => {
    const env = {...mockEnvironment(), GITHUB_EVENT_NAME:'workflow_dispatch', CENTRAL_MAC_QUEUE:'true', MAC_QUEUE_ID:'request-1'};
    const api = setupNetwork({event:'workflow_dispatch', displayTitle:'macq:request-1', advance:true});
    await run(env,['preflight']);
    expect(readFileSync(env.GITHUB_OUTPUT,'utf8')).toContain(`mode=upload\nsha=${sha}`);
    expect(api.mock.calls.some(([url])=>url.endsWith('/git/ref/heads/main'))).toBe(false);
  });
  it('rejects a mismatched admitted source or dispatch identity before claiming', async () => {
    for (const config of [{headSha:prior,displayTitle:'macq:request-1'},{displayTitle:'macq:other'}]) {
      const env={...mockEnvironment(), GITHUB_EVENT_NAME:'workflow_dispatch',CENTRAL_MAC_QUEUE:'true',MAC_QUEUE_ID:'request-1'};
      const api=setupNetwork({event:'workflow_dispatch',...config});
      await expect(run(env,['preflight'])).rejects.toThrow(/admitted source/);
      expect(api.mock.calls.every(([,opts])=>opts.method==='GET')).toBe(true);
    }
  });
  it('reconciles reservation using its actual originating retry attempt, not the first one',()=>{
    const p={...pending,runAttempt:2};
    expect(priorRunFailed({...failedRun,event:'workflow_dispatch',display_title:'macq:request-1',run_attempt:2},{workflow_id:20},repo,p)).toBe(true);
    expect(priorRunFailed({...failedRun,event:'workflow_dispatch',display_title:'macq:request-1',run_attempt:1},{workflow_id:20},repo,p)).toBe(false);
    expect(priorRunFailed({...failedRun,event:'workflow_dispatch',display_title:'manual',run_attempt:2},{workflow_id:20},repo,p)).toBe(false);
  });
  it('routes all real Mac entrypoints through the central queue while Android stays Linux',()=>{
    const wf=name=>readFileSync(new URL('../.github/workflows/'+name+'.yml',import.meta.url),'utf8');
    const release=wf('store-release'), daily=wf('native-validation'), swift=wf('swift-review');
    for(const [w,job] of [[release,'exact-linux'],[daily,'pin'],[swift,'swift']]){
      expect(w).toMatch(/actions\/mac-admission@main/);
      expect(w).toMatch(new RegExp(job+':\\n    needs: admission'));
      expect(w).toMatch(/needs\.admission\.outputs\.attempt == format\('\{0\}', github\.run_attempt\)/);
    expect(w).not.toMatch(/^  (pull_request|workflow_run|schedule):/m);
    }
    expect(release).toMatch(/!inputs\.internal_dev && inputs\.ios_action == 'testflight' && needs\.candidate-native\.result == 'success' && needs\.candidate-swift\.result == 'success'/);
    expect(release).toMatch(/on-superseded: continue-exact/);
    expect(release).toMatch(/name: dev-receipt/);
    expect(daily).toMatch(/source_sha: \$\{\{ needs\.pin\.outputs\.sha \}\}/);
    expect(daily).toMatch(/command: promote-exact[\s\S]*version: \$\{\{ needs\.pin\.outputs\.version \}\}[\s\S]*build: \$\{\{ needs\.pin\.outputs\.build \}\}/);
    expect(wf('mobile-build')).not.toMatch(/runs-on:.*(?:macos|xcode)/);
    expect(wf('ios-native-tests')).toMatch(/workflow_call:/);
    expect(wf('ios-native-tests')).toMatch(/if: inputs\.admitted_attempt == format\('\{0\}', github\.run_attempt\)/);
    expect(wf('ios-native-tests')).not.toMatch(/workflow_dispatch:|^  push:|^  pull_request:/m);
    expect(wf('codeql')).toMatch(/inputs\.swift-only &&/);
  });
});

it('an admitted fresh attempt finishes its own unfulfilled claim without a second build identity',async()=>{
  const env={...mockEnvironment(),GITHUB_EVENT_NAME:'workflow_dispatch',CENTRAL_MAC_QUEUE:'true',MAC_QUEUE_ID:'request-1',GITHUB_RUN_ATTEMPT:'2'};
  setupNetwork({event:'workflow_dispatch',displayTitle:'macq:request-1',saved:{...state,period:pushPeriod,targetSha:sha}});
  await run(env,['preflight']);
  expect(readFileSync(env.GITHUB_OUTPUT,'utf8')).toContain(`mode=upload\nsha=${sha}`);
});

