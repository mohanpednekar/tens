/**
 * Semver bump from CHANGELOG.md's ## [Unreleased] section (Part of #52).
 *
 * Rules (semver; a breaking change is a bullet starting `- **Breaking:**` in any subsection):
 * - No bullet entries under Unreleased → no-op (exit 0).
 * - 0.y.z (initial development): breaking, ### Added or ### Removed → minor; otherwise patch.
 *   Major is never auto-selected before 1.0.0 — breaking changes go out as minor.
 * - ≥ 1.0.0 (after the first public release): breaking or ### Removed → major;
 *   ### Added or ### Deprecated → minor; otherwise (Changed/Fixed/Security/…) → patch.
 * - Also writes package.json `versionCode` (Android): YYDDDHHMM of the release stamp (IST), > previous.
 * - `--major` promotes to the next major explicitly (e.g. 0.x → 1.0.0 at the first public release).
 *
 * Usage: yarn bump-version [--major] [--date=YYYY-MM-DD] [--time=HHMM] [--dry-run]
 * Pure helpers are exported for unit tests and for the future release.yml
 * CHANGELOG extraction (tag message / GitHub Release body).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const UNRELEASED_HEADER = '## [Unreleased]';

/** Empty Unreleased block restored after a successful bump (Keep a Changelog). */
export const EMPTY_UNRELEASED = `## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security
`;

/** Body under ## [Unreleased] after a successful bump (no trailing newline). */
export const EMPTY_UNRELEASED_BODY = [
  '### Added',
  '',
  '### Changed',
  '',
  '### Deprecated',
  '',
  '### Removed',
  '',
  '### Fixed',
  '',
  '### Security',
  '',
].join('\n');

const SUBHEADING_RE = /^### (.+)\s*$/;
const BULLET_RE = /^\s*-\s+\S/;

/** Bullets marking a breaking change, in any subsection. */
export const BREAKING_BULLET_RE = /^\s*-\s+\*\*Breaking(?::\*\*|\*\*:?)/i;

/**
 * @param {string} version
 * @returns {{ major: number, minor: number, patch: number }}
 */
export function parseSemver(version) {
  if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`invalid semver version: ${version}`);
  }
  const [major, minor, patch] = version.split('.').map(Number);
  return { major, minor, patch };
}

/**
 * @param {string} version
 * @param {'major' | 'minor' | 'patch'} bumpType
 * @returns {string}
 */
export function bumpSemver(version, bumpType) {
  const { major, minor, patch } = parseSemver(version);
  if (bumpType === 'major') return `${major + 1}.0.0`;
  if (bumpType === 'minor') return `${major}.${minor + 1}.0`;
  if (bumpType === 'patch') return `${major}.${minor}.${patch + 1}`;
  throw new Error(`invalid bump type: ${bumpType}`);
}

/**
 * Split CHANGELOG.md into preamble (title/blurb before first ##) and ordered
 * version sections. Each section: { id, date, rawHeader, body }.
 * `id` is `Unreleased` or `x.y.z`.
 *
 * @param {string} changelogText
 */
export function splitChangelog(changelogText) {
  if (typeof changelogText !== 'string') {
    throw new Error('changelogText must be a string');
  }
  const lines = changelogText.split('\n');
  const sections = [];
  let preambleLines = [];
  let current = null;

  const flush = () => {
    if (!current) return;
    // Trim a single trailing newline from body accumulation, keep internal ones.
    current.body = current.bodyLines.join('\n').replace(/^\n/, '').replace(/\n$/, '');
    delete current.bodyLines;
    sections.push(current);
    current = null;
  };

  for (const line of lines) {
    const match = line.match(/^## \[([^\]]+)\](?:\s+-\s+(\d{4}-\d{2}-\d{2}))?\s*$/);
    if (match) {
      flush();
      current = {
        id: match[1],
        date: match[2] || null,
        rawHeader: line,
        bodyLines: [],
      };
      continue;
    }
    if (current) {
      current.bodyLines.push(line);
    } else {
      preambleLines.push(line);
    }
  }
  flush();

  return {
    preamble: preambleLines.join('\n').replace(/\n$/, ''),
    sections,
  };
}

/**
 * @param {string} changelogText
 * @param {string} versionId  e.g. 'Unreleased' or '0.5.0'
 * @returns {{ id: string, date: string | null, rawHeader: string, body: string } | null}
 */
export function extractVersionSection(changelogText, versionId) {
  const { sections } = splitChangelog(changelogText);
  return sections.find((s) => s.id === versionId) || null;
}

/**
 * Parse ### subheadings inside a version section body.
 * @param {string} body
 * @returns {Array<{ name: string, lines: string[] }>}
 */
export function parseSubheadings(body) {
  const lines = body.split('\n');
  const result = [];
  let current = null;

  const flush = () => {
    if (!current) return;
    // Drop leading/trailing blank lines inside the subsection for easier checks.
    while (current.lines.length && current.lines[0].trim() === '') current.lines.shift();
    while (current.lines.length && current.lines[current.lines.length - 1].trim() === '') {
      current.lines.pop();
    }
    result.push(current);
    current = null;
  };

  for (const line of lines) {
    const match = line.match(SUBHEADING_RE);
    if (match) {
      flush();
      current = { name: match[1].trim(), lines: [] };
      continue;
    }
    if (current) current.lines.push(line);
  }
  flush();
  return result;
}

/**
 * True when a subsection body has at least one markdown bullet entry.
 * @param {string[]} lines
 */
export function subsectionHasEntries(lines) {
  return lines.some((line) => BULLET_RE.test(line));
}

// Tester instructions travel with a real release but are not a product change.
function releaseSubsectionsWithEntries(unreleasedBody) {
  return parseSubheadings(unreleasedBody).filter((s) =>
    s.name.toLowerCase() !== 'what to test' && subsectionHasEntries(s.lines),
  );
}

/**
 * @param {string} unreleasedBody
 * @returns {boolean}
 */
export function unreleasedHasEntries(unreleasedBody) {
  return releaseSubsectionsWithEntries(unreleasedBody).length > 0;
}

/**
 * @param {string} unreleasedBody
 * @param {string} [currentVersion]  version being bumped from (selects 0.y.z vs ≥1.0.0 rules)
 * @returns {'major' | 'minor' | 'patch' | null}  null when nothing to bump
 */
export function determineBumpType(unreleasedBody, currentVersion = '0.0.0') {
  const withEntries = releaseSubsectionsWithEntries(unreleasedBody);
  if (withEntries.length === 0) return null;
  const has = (name) => withEntries.some((s) => s.name === name);
  const breaking = withEntries.some((s) => s.lines.some((l) => BREAKING_BULLET_RE.test(l)));
  if (parseSemver(currentVersion).major === 0) {
    return breaking || has('Added') || has('Removed') ? 'minor' : 'patch';
  }
  if (breaking || has('Removed')) return 'major';
  if (has('Added') || has('Deprecated')) return 'minor';
  return 'patch';
}

/**
 * Build a released-section body from Unreleased, omitting empty subheadings.
 * @param {string} unreleasedBody
 * @returns {string}
 */
export function buildReleasedBody(unreleasedBody) {
  const kept = parseSubheadings(unreleasedBody).filter((s) =>
    subsectionHasEntries(s.lines),
  );
  if (kept.length === 0) return '';
  return kept
    .map((s) => `### ${s.name}\n${s.lines.join('\n')}`)
    .join('\n\n');
}

/**
 * Format YYYY-MM-DD from a Date (local calendar).
 * @param {Date} date
 */
export function formatChangelogDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Lines in an Unreleased body that appear before the first ### subheading.
 * Non-empty preamble is rejected so a bump cannot silently drop notes/bullets.
 * @param {string} body
 * @returns {string}
 */
export function unreleasedPreamble(body) {
  const lines = body.split('\n');
  const preamble = [];
  for (const line of lines) {
    if (SUBHEADING_RE.test(line)) break;
    preamble.push(line);
  }
  return preamble.join('\n').trim();
}

/**
 * @param {string} unreleasedBody
 * @throws {Error} when Unreleased has non-empty text before the first ### heading
 */
export function assertUnreleasedWellFormed(unreleasedBody) {
  const preamble = unreleasedPreamble(unreleasedBody);
  if (preamble) {
    throw new Error(
      'CHANGELOG ## [Unreleased] has text before the first ### subheading; ' +
        'move it under a ### heading (or remove it) before running bump-version',
    );
  }
}

const CALENDAR_START = '2026-01-01';
const DAY_MS = 86_400_000;

function calendarDateOfVersion(version) {
  const m = /^(\d{2})\.([1-9]\d?)\.([1-9]\d?)$/.exec(version);
  if (!m) return null;
  const iso = `20${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  if (iso < CALENDAR_START) return null;
  try { versionCodeDayPrefix(iso); return iso; }
  catch { return null; }
}

/** Allocate an unpadded YY.M.D version. Never go below an already reserved date. */
export function nextCalendarVersion(dateStr, reserved = []) {
  versionCodeDayPrefix(dateStr);
  if (dateStr < CALENDAR_START) throw new Error(`Calendar release date is before ${CALENDAR_START}: ${dateStr}`);
  const used = reserved.map(version => {
    if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`Invalid reserved App Store version: ${version}`);
    const segments = version.split('.').map(Number);
    if (!segments.every(Number.isSafeInteger)) throw new Error(`Invalid reserved App Store version: ${version}`);
    return segments;
  });
  const latest = used.map(segments => calendarDateOfVersion(segments.join('.'))).filter(Boolean).sort().at(-1);
  const day = latest && latest >= dateStr
    ? new Date(Date.parse(latest) + DAY_MS).toISOString().slice(0, 10)
    : dateStr;
  versionCodeDayPrefix(day); // Fail clearly on the unsupported two-digit year rollover.
  const [year, month, date] = day.split('-').map(Number);
  const next = [year % 100, month, date];
  for (const segments of used) {
    const differs = segments.findIndex((component, index) => component !== next[index]);
    if (differs < 0 || segments[differs] > next[differs]) {
      throw new Error(`Reserved App Store version ${segments.join('.')} is not below the next calendar version`);
    }
  }
  return next.join('.');
}

export function isAppStoreDateVersion(version) {
  return calendarDateOfVersion(version) !== null;
}

/**
 * Apply a bump to changelog text: move Unreleased → ## [next] - date, reset Unreleased.
 * @returns {{ nextText: string, bumpType: 'major' | 'minor' | 'patch', nextVersion: string, dateStr: string } | { noop: true }}
 */
export function planChangelogBump(changelogText, currentVersion, date = new Date(), { forceMajor = false } = {}) {
  const unreleased = extractVersionSection(changelogText, 'Unreleased');
  if (!unreleased) {
    throw new Error('CHANGELOG.md has no ## [Unreleased] section');
  }
  assertUnreleasedWellFormed(unreleased.body);
  const detected = determineBumpType(unreleased.body, currentVersion);
  if (!detected) return { noop: true };
  const bumpType = forceMajor ? 'major' : detected;

  const nextVersion = bumpSemver(currentVersion, bumpType);
  const dateStr = typeof date === 'string' ? date : formatChangelogDate(date);
  const releasedBody = buildReleasedBody(unreleased.body);
  const { preamble, sections } = splitChangelog(changelogText);

  const rest = sections.filter((s) => s.id !== 'Unreleased');
  if (rest.some((s) => s.id === nextVersion)) {
    throw new Error(
      `CHANGELOG.md already has a ## [${nextVersion}] section; ` +
        `refusing to create a duplicate (package.json is ${currentVersion}, bump would be ${bumpType})`,
    );
  }

  const newUnreleased = {
    id: 'Unreleased',
    date: null,
    rawHeader: UNRELEASED_HEADER,
    body: EMPTY_UNRELEASED_BODY,
  };

  const newReleased = {
    id: nextVersion,
    date: dateStr,
    rawHeader: `## [${nextVersion}] - ${dateStr}`,
    body: releasedBody,
  };

  const nextText = joinChangelog(preamble, [newUnreleased, newReleased, ...rest]);
  return { nextText, bumpType, nextVersion, dateStr };
}

/**
 * Android versionCode for a release stamped `dateStr` at `hhmm` (IST): **YYDDDHHMM** — 2-digit year,
 * 3-digit day of year, 24-hour time. E.g. 2026-11-27 13:30 → 263311330. Fits Play's 2,100,000,000 cap
 * until 2099 (max 993662359); all development is on main, so release stamps only move forward and
 * the code only grows. Never below `floor + 1` (the current package.json versionCode), so a code used
 * by a manual TENS_VERSION_CODE upload (recorded by raising package.json versionCode) is never reused.
 * Written to package.json's `versionCode`.
 * @param {string} dateStr  YYYY-MM-DD
 * @param {string} hhmm  HHMM, 24-hour
 * @param {number} [floor]  current package.json versionCode
 */
export function computeVersionCode(dateStr, hhmm, floor = 0) {
  const prefix = versionCodeDayPrefix(dateStr);
  if (!/^([01]\d|2[0-3])[0-5]\d$/.test(String(hhmm))) throw new Error(`invalid release time: ${hhmm}`);
  return Math.max(prefix * 10000 + Number(hhmm), (Number.isInteger(floor) ? floor : 0) + 1);
}

/** YYDDD for a YYYY-MM-DD date (day of year 1–366), the versionCode prefix above HHMM. */
export function versionCodeDayPrefix(dateStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) throw new Error(`invalid release date: ${dateStr}`);
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  if (back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d) throw new Error(`invalid release date: ${dateStr}`);
  if (y < 2000 || y > 2099) throw new Error(`versionCode supports 2000–2099 only: ${dateStr}`);
  const dayOfYear = Math.round((t - Date.UTC(y, 0, 1)) / 86400000) + 1;
  return (y % 100) * 1000 + dayOfYear;
}

/** Current IST wall-clock time as HHMM. */
export function istHhmm(now = new Date()) {
  return new Date(now.getTime() + 5.5 * 3600 * 1000).toISOString().slice(11, 16).replace(':', '');
}

/**
 * Latest dated (non-Unreleased) section id, or null.
 * @param {string} changelogText
 * @returns {string | null}
 */
export function latestReleasedVersionId(changelogText) {
  const { sections } = splitChangelog(changelogText);
  const released = sections.find((s) => s.id !== 'Unreleased');
  return released ? released.id : null;
}

/**
 * @param {string} preamble
 * @param {Array<{ rawHeader: string, body: string }>} sections
 */
export function joinChangelog(preamble, sections) {
  const parts = [];
  if (preamble) parts.push(preamble.replace(/\n$/, ''));
  for (const s of sections) {
    const body = s.body ? `${s.rawHeader}\n\n${s.body}` : s.rawHeader;
    parts.push(body);
  }
  return `${parts.join('\n\n')}\n`;
}

export const GUIDE_REGISTRY_PATH = 'src/game/guides.js';

// Tokenize the registry's flat version fields and whatsNew maps. Consume quoted
// copy and comments whole so sayings like "whatsNew: { next: ... }" stay untouched.
const GUIDES_TOKEN = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\x60(?:\\.|[^\x60\\])*\x60|\b\w+\b|[{}:,]/gs;
const QUOTED_NEXT = new Set(["'next'", '"next"']);

export function bumpGuideVersions(text, version) {
  const tokens = Array.from(text.matchAll(GUIDES_TOKEN)).filter(([token]) => !token.startsWith('/'));
  let output = '';
  let offset = 0;
  const replace = (token, value) => {
    output += text.slice(offset, token.index) + value;
    offset = token.index + token[0].length;
  };

  for (let i = 0; i < tokens.length; i += 1) {
    const [key] = tokens[i];
    const value = tokens[i + 2];
    if (tokens[i + 1]?.[0] !== ':' || !value) continue;
    if ((key === 'introducedIn' || key === 'updatedIn') && QUOTED_NEXT.has(value[0])) {
      replace(value, value[0][0] + version + value[0][0]);
    }
    if (key !== 'whatsNew' || value[0] !== '{') continue;
    for (i += 3; i < tokens.length && tokens[i][0] !== '}'; i += 1) {
      const [entry] = tokens[i];
      if ((entry === 'next' || QUOTED_NEXT.has(entry)) && tokens[i + 1]?.[0] === ':') {
        replace(tokens[i], `'${version}'`);
      }
    }
  }
  return output + text.slice(offset);
}

/**
 * Run the bump against paths. Returns a result object; does not process.exit.
 *
 * Write order: CHANGELOG.md first, then package.json. If a crash leaves them
 * desynced (Unreleased empty but versions disagree), the next run throws
 * instead of silently no-op-ing so the operator can finish the package bump.
 *
 * @param {{ rootDir?: string, changelogPath?: string, packagePath?: string, date?: Date | string, dryRun?: boolean }} [opts]
 */
export function runBumpVersion(opts = {}) {
  const rootDir = opts.rootDir || process.cwd();
  const changelogPath = opts.changelogPath || path.join(rootDir, 'CHANGELOG.md');
  const packagePath = opts.packagePath || path.join(rootDir, 'package.json');
  const date = opts.date ?? new Date();
  const time = opts.time ?? istHhmm();
  const dryRun = Boolean(opts.dryRun);
  const forceMajor = Boolean(opts.forceMajor);

  const pkgRaw = fs.readFileSync(packagePath, 'utf8');
  const pkg = JSON.parse(pkgRaw);
  const currentVersion = pkg.version;
  if (typeof currentVersion !== 'string') {
    throw new Error('package.json has no string "version" field');
  }

  const changelogText = fs.readFileSync(changelogPath, 'utf8');
  const plan = planChangelogBump(changelogText, currentVersion, date, { forceMajor });
  if (plan.noop) {
    const latest = latestReleasedVersionId(changelogText);
    if (latest && latest !== currentVersion) {
      throw new Error(
        `CHANGELOG.md latest release is ${latest} but package.json is ${currentVersion}; ` +
          `Unreleased is empty — set package.json "version" to "${latest}" (likely a prior interrupted bump) before continuing`,
      );
    }
    return { noop: true, currentVersion };
  }

  const nextPkg = { ...pkg, version: plan.nextVersion, versionCode: computeVersionCode(plan.dateStr, time, pkg.versionCode) };
  // Preserve trailing newline style of the original package.json.
  const pkgOut = `${JSON.stringify(nextPkg, null, 2)}\n`;

  const guidesPath = path.join(rootDir, GUIDE_REGISTRY_PATH);
  const guidesText = fs.existsSync(guidesPath) ? fs.readFileSync(guidesPath, 'utf8') : null;
  const guidesOut = guidesText === null ? null : bumpGuideVersions(guidesText, plan.nextVersion);
  if (!dryRun) {
    // Changelog first so an interrupted run leaves a detectable desync
    // (empty Unreleased + version mismatch) rather than a duplicate bump.
    fs.writeFileSync(changelogPath, plan.nextText, 'utf8');
    if (guidesOut !== guidesText) fs.writeFileSync(guidesPath, guidesOut, 'utf8');
    fs.writeFileSync(packagePath, pkgOut, 'utf8');
  }

  return {
    noop: false,
    bumpType: plan.bumpType,
    currentVersion,
    nextVersion: plan.nextVersion,
    dateStr: plan.dateStr,
    dryRun,
  };
}

function isMainModule() {
  const thisFile = path.resolve(fileURLToPath(import.meta.url));
  const invoked = process.argv[1] && path.resolve(process.argv[1]);
  return invoked === thisFile;
}

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const forceMajor = process.argv.includes('--major');
  const dateArg = process.argv.find((a) => a.startsWith('--date='));
  const date = dateArg ? dateArg.slice('--date='.length) : undefined;
  if (date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.error(`bump-version: --date must be YYYY-MM-DD (got ${date})`);
    process.exitCode = 1;
    return;
  }
  const timeArg = process.argv.find((a) => a.startsWith('--time='));
  const time = timeArg ? timeArg.slice('--time='.length) : undefined;
  try {
    const validate = process.argv.find(a => a.startsWith('--validate-app-store-date-version='));
    if (validate) {
      const version = validate.slice('--validate-app-store-date-version='.length);
      if (!isAppStoreDateVersion(version)) throw new Error(`invalid unpadded App Store date version: ${version}`);
      return;
    }
    if (process.argv.includes('--app-store-date-version')) {
      const istDate = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
      const reserved = process.argv.filter(a => a.startsWith('--reserved-version=')).map(a => a.slice('--reserved-version='.length));
      console.log(nextCalendarVersion(date ?? istDate, reserved));
      return;
    }
    const result = runBumpVersion({ dryRun, forceMajor, date, time });
    if (result.noop) {
      console.log(`bump-version: nothing to do (Unreleased is empty; still at ${result.currentVersion})`);
      process.exitCode = 0;
      return;
    }
    const verb = dryRun ? 'would bump' : 'bumped';
    console.log(
      `bump-version: ${verb} ${result.currentVersion} → ${result.nextVersion} (${result.bumpType}) for ${result.dateStr}`,
    );
    process.exitCode = 0;
  } catch (err) {
    console.error(`bump-version: ${err instanceof Error ? err.message : err}`);
    process.exitCode = 1;
  }
}

if (isMainModule()) {
  main();
}
