import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  bumpSemver,
  isAppStoreDateVersion,
  nextCalendarVersion,
  computeVersionCode,
  istHhmm,
  determineBumpType,
  extractVersionSection,
  planChangelogBump,
  runBumpVersion,
  unreleasedHasEntries,
} from './bump-version.mjs';

const PREAMBLE = `# Changelog

All notable changes to this project are documented in this file.
`;

function makeChangelog(unreleasedBody, older = '## [0.5.0] - 2026-07-14\n\n### Fixed\n- old fix.\n') {
  return `${PREAMBLE}
## [Unreleased]

${unreleasedBody}

${older}`;
}

describe('bump-version', () => {
  it('bumpSemver applies minor and patch correctly', () => {
    expect(bumpSemver('0.5.0', 'minor')).toBe('0.6.0');
    expect(bumpSemver('0.5.0', 'patch')).toBe('0.5.1');
    expect(bumpSemver('1.2.3', 'minor')).toBe('1.3.0');
  });

  it('no-ops when Unreleased has no bullet entries', () => {
    const text = makeChangelog(`### Added

### Fixed
`);
    expect(unreleasedHasEntries(extractVersionSection(text, 'Unreleased').body)).toBe(
      false,
    );
    expect(determineBumpType(extractVersionSection(text, 'Unreleased').body)).toBe(
      null,
    );
    expect(planChangelogBump(text, '0.5.0', '2026-08-26')).toEqual({ noop: true });
  });

  it('keeps tester notes pending without triggering a release', () => {
    const notes = '### What to Test\n- Open a saved game.';
    expect(unreleasedHasEntries(notes)).toBe(false);
    expect(determineBumpType(notes, '0.5.0')).toBeNull();
    expect(planChangelogBump(makeChangelog(notes), '0.5.0', '2026-08-26')).toEqual({ noop: true });
  });

  it('carries tester notes into the next tagged version without affecting its bump', () => {
    const notes = '### What to Test\n- BREAKING: Check the legacy-save warning.';
    const text = makeChangelog(`### Fixed\n- Fixed a legacy-save warning.\n\n${notes}`);
    const plan = planChangelogBump(text, '0.5.0', '2026-08-26');
    expect(plan.nextVersion).toBe('0.5.1');
    expect(extractVersionSection(plan.nextText, '0.5.1').body).toContain(notes);
    expect(extractVersionSection(plan.nextText, 'Unreleased').body).not.toContain('Check the legacy-save warning.');
  });

  it('chooses minor when ### Added has entries', () => {
    const text = makeChangelog(`### Added
- New feature.

### Fixed
- A fix.
`);
    expect(determineBumpType(extractVersionSection(text, 'Unreleased').body)).toBe(
      'minor',
    );
    const plan = planChangelogBump(text, '0.5.0', '2026-08-26');
    expect(plan.noop).toBeUndefined();
    expect(plan.bumpType).toBe('minor');
    expect(plan.nextVersion).toBe('0.6.0');
    expect(plan.nextText).toContain('## [0.6.0] - 2026-08-26');
    expect(plan.nextText).toContain('- New feature.');
    expect(plan.nextText).toContain('- A fix.');
    // Unreleased reset to empty subheadings
    const unreleased = extractVersionSection(plan.nextText, 'Unreleased');
    expect(unreleased).not.toBeNull();
    expect(unreleasedHasEntries(unreleased.body)).toBe(false);
    // Prior release preserved
    expect(plan.nextText).toContain('## [0.5.0] - 2026-07-14');
  });

  it('chooses minor when ### Removed has entries (even without Added)', () => {
    const text = makeChangelog(`### Removed
- Old button.

### Changed
- Tweaked copy.
`);
    expect(determineBumpType(extractVersionSection(text, 'Unreleased').body)).toBe(
      'minor',
    );
  });

  it('chooses patch when only Fixed/Changed/Security have entries', () => {
    const text = makeChangelog(`### Fixed
- Bug fix.

### Changed
- Behavior tweak.

### Security
- Hardened parse.
`);
    expect(determineBumpType(extractVersionSection(text, 'Unreleased').body)).toBe(
      'patch',
    );
    const plan = planChangelogBump(text, '0.5.0', '2026-08-26');
    expect(plan.bumpType).toBe('patch');
    expect(plan.nextVersion).toBe('0.5.1');
    // Empty subheadings omitted from the dated section
    const released = extractVersionSection(plan.nextText, '0.5.1');
    expect(released.body).not.toMatch(/### Added/);
    expect(released.body).toContain('### Fixed');
    expect(released.body).toContain('### Changed');
    expect(released.body).toContain('### Security');
  });

  it('bumpSemver applies major', () => {
    expect(bumpSemver('0.43.2', 'major')).toBe('1.0.0');
    expect(bumpSemver('1.2.3', 'major')).toBe('2.0.0');
  });

  // 0.y.z: breaking changes go out as minor; ≥1.0.0: ideal semver.
  it.each([
    ['Fixed', '- **Breaking:** save format changed.', '0.5.0', 'minor'],
    ['Changed', '- **breaking** renamed X.', '0.5.0', 'minor'],
    ['Removed', '- Old button.', '0.5.0', 'minor'],
    ['Deprecated', '- Old flag.', '0.5.0', 'patch'],
    ['Fixed', '- **Breaking:** save format changed.', '1.2.3', 'major'],
    ['Removed', '- Old button.', '1.2.3', 'major'],
    ['Added', '- New feature.', '1.2.3', 'minor'],
    ['Deprecated', '- Old flag.', '1.2.3', 'minor'],
    ['Changed', '- Tweak.', '1.2.3', 'patch'],
    ['Fixed', '- Not **Breaking:** mid-line.', '1.2.3', 'patch'],
    ['Changed', '- **Breaking**: colon outside the bold.', '1.2.3', 'major'],
  ])('### %s "%s" from %s → %s', (sub, bullet, from, expected) => {
    const body = extractVersionSection(makeChangelog(`### ${sub}\n${bullet}\n`), 'Unreleased').body;
    expect(determineBumpType(body, from)).toBe(expected);
    expect(planChangelogBump(makeChangelog(`### ${sub}\n${bullet}\n`), from, '2026-11-27').bumpType).toBe(expected);
  });

  it('computeVersionCode is YYDDDHHMM, above the floor', () => {
    expect(computeVersionCode('2026-11-27', '1330')).toBe(263311330);
    expect(computeVersionCode('2026-01-01', '0000')).toBe(260010000);
    expect(computeVersionCode('2028-12-31', '2359')).toBe(283662359); // leap year: day 366
    expect(computeVersionCode('2099-12-31', '2359')).toBeLessThan(2100000000); // Play's cap
    expect(computeVersionCode('2027-01-01', '0000')).toBeGreaterThan(computeVersionCode('2026-12-31', '2359'));
    // a manual-upload code recorded in package.json is a floor: never reused
    expect(computeVersionCode('2026-11-27', '1330', 263311330)).toBe(263311331);
    expect(computeVersionCode('2026-11-27', '1400', 263311330)).toBe(263311400);
    expect(() => computeVersionCode('27-1-2', '1330')).toThrow(/invalid release date/);
    expect(() => computeVersionCode('2026-02-30', '1330')).toThrow(/invalid release date/);
    expect(() => computeVersionCode('2026-11-27', '2460')).toThrow(/invalid release time/);
    expect(istHhmm(new Date('2026-11-27T08:00:00Z'))).toBe('1330');
  });

  it('forceMajor promotes 0.y.z to 1.0.0', () => {
    const plan = planChangelogBump(makeChangelog('### Fixed\n- A fix.\n'), '0.43.0', '2026-11-27', { forceMajor: true });
    expect(plan.nextVersion).toBe('1.0.0');
    expect(plan.nextText).toContain('## [1.0.0] - 2026-11-27');
  });

  it('runBumpVersion writes package.json + CHANGELOG.md (and supports dry-run)', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bump-version-'));
    const changelogPath = path.join(dir, 'CHANGELOG.md');
    const packagePath = path.join(dir, 'package.json');
    const guidesPath = path.join(dir, 'src/game/guides.js');
    const draftGuide = `{ introducedIn: 'next', updatedIn: "next",
      whatsNew: { '0.5.0': 'Read next: here }', next: 'next' },
      steps: [{ body: 'Leave updatedIn: "next" and whatsNew: { next: note } alone.' }] }`;
    fs.mkdirSync(path.dirname(guidesPath), { recursive: true });
    fs.writeFileSync(guidesPath, draftGuide, 'utf8');
    const changelog = makeChangelog(`### Fixed
- Only a fix.
`);
    fs.writeFileSync(changelogPath, changelog, 'utf8');
    fs.writeFileSync(
      packagePath,
      `${JSON.stringify({ name: 'tens', version: '0.5.0' }, null, 2)}\n`,
      'utf8',
    );

    const dry = runBumpVersion({
      rootDir: dir,
      date: '2026-08-26',
      dryRun: true,
    });
    expect(dry).toMatchObject({
      noop: false,
      bumpType: 'patch',
      currentVersion: '0.5.0',
      nextVersion: '0.5.1',
      dryRun: true,
    });
    expect(JSON.parse(fs.readFileSync(packagePath, 'utf8')).version).toBe('0.5.0');
    expect(fs.readFileSync(guidesPath, 'utf8')).toBe(draftGuide);

    const written = runBumpVersion({ rootDir: dir, date: '2026-08-26' });
    expect(written.nextVersion).toBe('0.5.1');
    expect(JSON.parse(fs.readFileSync(packagePath, 'utf8')).version).toBe('0.5.1');
    expect(fs.readFileSync(guidesPath, 'utf8')).toBe(`{ introducedIn: '0.5.1', updatedIn: "0.5.1",
      whatsNew: { '0.5.0': 'Read next: here }', '0.5.1': 'next' },
      steps: [{ body: 'Leave updatedIn: "next" and whatsNew: { next: note } alone.' }] }`);
    const nextChangelog = fs.readFileSync(changelogPath, 'utf8');
    expect(nextChangelog).toContain('## [0.5.1] - 2026-08-26');
    expect(unreleasedHasEntries(extractVersionSection(nextChangelog, 'Unreleased').body)).toBe(
      false,
    );

    // Second run is a no-op
    expect(runBumpVersion({ rootDir: dir, date: '2026-08-26' })).toEqual({
      noop: true,
      currentVersion: '0.5.1',
    });
  });

  it('refuses to create a duplicate ## [version] section', () => {
    // package at 0.4.0 + existing 0.5.0 section + Added → would bump to 0.5.0 again
    const text = makeChangelog(
      `### Added
- Feature.
`,
      '## [0.5.0] - 2026-07-14\n\n### Fixed\n- old fix.\n',
    );
    expect(() => planChangelogBump(text, '0.4.0', '2026-08-26')).toThrow(/already has/);
  });

  it('rejects Unreleased text before the first ### subheading', () => {
    const text = makeChangelog(`IMPORTANT note

### Added
- Feature.
`);
    expect(() => planChangelogBump(text, '0.5.0', '2026-08-26')).toThrow(
      /before the first ###/,
    );
  });

  it('throws on noop when CHANGELOG latest release disagrees with package.json', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bump-version-desync-'));
    // Simulate interrupted bump: changelog already cut to 0.5.1, package still 0.5.0
    const changelog = `${PREAMBLE}
## [Unreleased]

### Added

### Fixed

## [0.5.1] - 2026-08-26

### Fixed
- Only a fix.
`;
    fs.writeFileSync(path.join(dir, 'CHANGELOG.md'), changelog, 'utf8');
    fs.writeFileSync(
      path.join(dir, 'package.json'),
      `${JSON.stringify({ name: 'tens', version: '0.5.0' }, null, 2)}\n`,
      'utf8',
    );
    expect(() => runBumpVersion({ rootDir: dir })).toThrow(/interrupted bump|set package\.json/);
  });
});

describe('independent App Store calendar versions', () => {
  it('uses the current date without padding and rolls reservations over real calendar boundaries', () => {
    expect(nextCalendarVersion('2026-12-16', ['0.48.2'])).toBe('26.12.16');
    expect(nextCalendarVersion('2026-12-31', ['26.12.31'])).toBe('27.1.1');
    expect(nextCalendarVersion('2028-02-28', ['28.02.28'])).toBe('28.2.29');
    expect(nextCalendarVersion('2026-12-01', ['26.12.06', '26.12.04'])).toBe('26.12.7');
  });

  it('rejects a padded input, a nonexistent date, and a non-calendar floor ahead of the proposed date', () => {
    expect(isAppStoreDateVersion('27.1.5')).toBe(true);
    expect(isAppStoreDateVersion('27.01.05')).toBe(false);
    expect(isAppStoreDateVersion('27.2.29')).toBe(false);
    expect(isAppStoreDateVersion('')).toBe(false);
    expect(() => nextCalendarVersion('2026-12-16', ['100.0.0'])).toThrow(/not below/);
  });
});
