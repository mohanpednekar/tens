import path from 'node:path'
import react from '@vitejs/plugin-react'
import { sentryVitePlugin } from '@sentry/bundler-plugins/vite'
import { readFileSync } from 'node:fs'
import { VitePWA } from 'vite-plugin-pwa'
import { assembleWebSitePlugin, WEB_GAME_BASE } from './scripts/lib/assemble-web-site.mjs'
import { parsePlayerChangelog } from './scripts/lib/player-changelog.mjs'

import releaseFeatures from './release-features.json' with { type: 'json' }
import packageJson from './package.json' with { type: 'json' }

export const FEATURES_MODULE_ID = 'virtual:tens-features'
const DEV_PAGE_MODULE_ID = 'virtual:tens-dev-page'
export const CHANGELOG_MODULE_ID = 'virtual:tens-changelog'

/**
 * Which optional features this build compiles in. Ads, IAP and game services (Game Center / Play Games) need a native (Capacitor) build AND
 * their flag; cloud save needs a Firebase web config; error reporting needs a Sentry DSN
 * (`VITE_SENTRY_DSN`). Everything defaults to off.
 */
export const resolveReleaseProfile = ({ capacitor = false, localDev = false, env = {} } = {}) => {
  const requested = env.TENS_RELEASE_PROFILE || ''
  if (requested && !['alpha', 'beta', 'production'].includes(requested)) {
    throw new Error(`Unknown TENS_RELEASE_PROFILE: ${requested}`)
  }
  // All Cloudflare builds are public Beta candidates, even if a stale hosting
  // variable asks for Alpha. Ordinary built web games default to the same
  // profile; explicit local Alpha builds and the dev server remain testable.
  if (!capacitor && env.CF_PAGES === '1') return 'beta'
  return requested || (!capacitor && !localDev ? 'beta' : '')
}

export const resolveFeatureFlags = ({ capacitor = false, localDev = false, env = {} } = {}) => {
  const profile = resolveReleaseProfile({ capacitor, localDev, env })
  // Unset is the existing pipeline. Named profiles may restrict an existing
  // flag, but cannot turn on an entitlement, SDK, or native capability.
  const permits = key => !profile || releaseFeatures[key]?.[profile] === true
  const iapEnabled = permits('purchases') && capacitor && env.VITE_TENS_IAP_ENABLED === 'true'
  return {
    DEV_MODE_ENABLED: permits('devMode') && (localDev || (capacitor && env.TENS_IOS_INTERNAL_DEV_MODE === '1')),
    IS_NATIVE_BUILD: capacitor,
    ADS_ENABLED: permits('ads') && capacitor && env.VITE_TENS_ADS_ENABLED === 'true',
    WEB_ADS_ENABLED: !capacitor && (!profile || profile === 'alpha') && env.VITE_TENS_WEB_ADS_TEST_ENABLED === 'true' && /^ca-pub-\d{16}$/.test(env.VITE_TENS_WEB_ADS_PUBLISHER_ID ?? ''),
    IAP_ENABLED: iapEnabled,
    HIDE_PAID_THEMES: (profile === 'beta' || (profile === 'production' && capacitor)) && !iapEnabled,
    GAME_SERVICES_ENABLED: permits('gameServices') && capacitor && env.VITE_TENS_GAME_SERVICES_ENABLED === 'true',
    CLOUD_SAVE_ENABLED: permits('cloudSave') && Boolean(env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID && env.VITE_FIREBASE_APP_ID),
    ERROR_REPORTING_ENABLED: permits('errorReporting') && sentryIngestOrigin(env.VITE_SENTRY_DSN) !== null,
    ICLOUD_ENABLED: permits('iCloud'),
    SPRINTS_ENABLED: permits('sprints'),
    MIN_IT_ENABLED: permits('minIt'),
    DARK_WEB_ENABLED: permits('darkWeb'),
    SANDBOX_ENABLED: permits('sandbox'),
    SUPPORTER_REDEMPTION_ENABLED: permits('supporterRedemption'),
  }
}

/**
 * The origin Sentry events are sent to, from a DSN like `https://<key>@o1.ingest.sentry.io/2`, or
 * null when the DSN is missing or malformed (which keeps error reporting off). Only a plain https
 * origin is accepted, because it is spliced into the CSP's `connect-src`.
 */
export const sentryIngestOrigin = dsn => {
  if (typeof dsn !== 'string' || !dsn.trim()) return null
  try {
    const url = new URL(dsn.trim())
    if (url.protocol !== 'https:' || !url.username || !/\/\d+$/.test(url.pathname)) return null
    return /^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(url.origin) ? url.origin : null
  } catch {
    return null
  }
}

/** Appends `origin` to the CSP meta tag's `connect-src` in index.html; throws if that directive is missing. */
export const addConnectSrcToCsp = (html, origin) => {
  let found = false
  const out = html.replace(/(http-equiv="Content-Security-Policy" content="[^"]*?connect-src)([^;"]*)/, (_, head, sources) => {
    found = true
    return `${head}${sources} ${origin}`
  })
  if (!found) throw new Error('tens-csp: index.html has no Content-Security-Policy connect-src directive')
  return out
}

/** Sentry organization and project that receive Tens error reports and source maps. */
export const SENTRY_ORG = 'mohan-pednekar'
export const SENTRY_PROJECT = 'tens'

/**
 * Options for the Sentry bundler plugin's source map upload, or null to skip it: only builds that
 * report errors AND have a `SENTRY_AUTH_TOKEN` (CI secret) upload, so local, PR and Cloudflare builds
 * are unchanged. The plugin turns on hidden source maps, adds debug IDs to the bundles, uploads the
 * maps to the release the SDK reports (`tens@<version>`, `ERROR_REPORTING_RELEASE`) and leaves them
 * out of `dist/` (`delete: true`, even when the upload fails), so the deployed game never serves them.
 * A failed upload only warns: it never fails a deploy. No release injection (the SDK passes the release
 * itself, keeping chunk hashes stable) and no commit association. No telemetry either: `telemetry: false`
 * covers the plugin, and `SENTRY_CLI_NO_TELEMETRY` (set by `createViteConfig`) the bundled CLI that uploads.
 */
export const sentrySourceMapOptions = ({ features, env = {}, version = packageJson.version } = {}) => {
  const authToken = typeof env.SENTRY_AUTH_TOKEN === 'string' ? env.SENTRY_AUTH_TOKEN.trim() : ''
  if (!features?.ERROR_REPORTING_ENABLED || !authToken) return null
  return {
    org: env.SENTRY_ORG?.trim() || SENTRY_ORG,
    project: env.SENTRY_PROJECT?.trim() || SENTRY_PROJECT,
    authToken,
    telemetry: false,
    release: { name: `tens@${version}`, inject: false, setCommits: false, deploy: false },
    sourcemaps: { delete: true },
    errorHandler: error => {
      console.warn(`[tens-sentry] source map upload failed, deploying without it: ${error?.message ?? error}`)
    },
  }
}

/** Lets the page reach the Sentry ingest host — only in builds that report errors. */
const sentryCspPlugin = origin => ({
  name: 'tens-sentry-csp',
  transformIndexHtml: html => addConnectSrcToCsp(html, origin),
})

/**
 * Vite's dev server reaches its HMR socket over `ws:`/`wss:`. Only `vite serve` adds them, so shipped
 * builds (web, PWA, dev build, Capacitor) never allow WebSockets to arbitrary hosts.
 */
export const devServerCspPlugin = () => ({
  name: 'tens-dev-server-csp',
  apply: 'serve',
  transformIndexHtml: html => addConnectSrcToCsp(html, 'ws: wss:'),
})

// Relax the game page policy only in explicitly opted-in H5 test builds. No live
// serving or arbitrary host/wildcard permissions; production CSP is unchanged.
export const addH5TestCsp = html => html.replace(/(http-equiv="Content-Security-Policy" content=")([^"]+)(")/, (_, prefix, policy, suffix) => {
  const append = (directive, sources) => {
    const regex = new RegExp(`(^|;\\s*)${directive}(?=\\s|;)`)
    if (!regex.test(policy)) { policy += `; ${directive} ${sources}`; return }
    policy = policy.replace(new RegExp(`((?:^|;\\s*)${directive}[^;]*)`), `$1 ${sources}`)
  }
  append('script-src', 'https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://www.gstatic.com')
  append('connect-src', 'https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://googleads.g.doubleclick.net https://www.gstatic.com')
  append('frame-src', 'https://tpc.googlesyndication.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com')
  append('img-src', 'https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://www.gstatic.com https://googleads.g.doubleclick.net')
  append('media-src', 'https://tpc.googlesyndication.com https://www.gstatic.com https://pagead2.googlesyndication.com')
  return prefix + policy + suffix
})

/**
 * Source of the `virtual:tens-features` module: the flags as literals plus one loader per optional
 * feature, emitted as a dynamic import only when that feature is on. A disabled feature's loader is
 * `null`, so its code (AdMob, RevenueCat, Firebase, Sentry, the native splash plugin) is never referenced
 * and never bundled — dead-code elimination of `if (false) import()` alone still emits the chunk.
 */
const UNSAFE_IN_SCRIPT = { '<': '\\u003C', '>': '\\u003E', '/': '\\u002F', '\u2028': '\\u2028', '\u2029': '\\u2029' }

// JSON string literal that is also safe to splice into generated JS (no `</script>`, no raw line
// separators) — the module path comes from the filesystem, so treat it as untrusted text.
const toSafeStringLiteral = value => JSON.stringify(String(value)).replace(/[<>/\u2028\u2029]/g, char => UNSAFE_IN_SCRIPT[char])

export const buildFeaturesModule = (flags, srcPath) => {
  const lazy = (on, file) => (on ? `() => import(${toSafeStringLiteral(path.join(srcPath, file))})` : 'null')
  return [
    ...Object.entries(flags).map(([name, value]) => `export const ${name} = ${value === true}`),
    `export const loadAdsModule = ${lazy(flags.ADS_ENABLED, 'services/monetization/admobAdapter.js')}`,
    `export const loadWebAdsModule = ${lazy(flags.WEB_ADS_ENABLED, 'services/monetization/webRewardedAdapter.js')}`,
    `export const loadIapModule = ${lazy(flags.IAP_ENABLED, 'services/monetization/revenueCatAdapter.js')}`,
    `export const loadGameServicesModule = ${lazy(flags.GAME_SERVICES_ENABLED, 'services/gameServices/nativeAdapter.js')}`,
    `export const loadCloudSaveModule = ${lazy(flags.CLOUD_SAVE_ENABLED, 'services/cloudSave/firebaseBackend.js')}`,
    `export const loadErrorReportingModule = ${lazy(flags.ERROR_REPORTING_ENABLED, 'services/errorReporting/sentryAdapter.js')}`,
    `export const loadSplashScreenModule = ${flags.IS_NATIVE_BUILD ? "() => import('@capacitor/splash-screen')" : 'null'}`,
  ].join('\n')
}

const tensFeaturesPlugin = (flags, srcPath) => ({
  name: 'tens-features',
  resolveId: id => (id === FEATURES_MODULE_ID ? `\0${FEATURES_MODULE_ID}` : null),
  load: id => (id === `\0${FEATURES_MODULE_ID}` ? buildFeaturesModule(flags, srcPath) : null),
})

/** Source of `virtual:tens-changelog`: the player-facing changelog (scripts/lib/player-changelog.mjs) as a JSON default export. */
export const buildChangelogModule = markdown =>
  `export default ${JSON.stringify(parsePlayerChangelog(markdown)).replace(/[<>/\u2028\u2029]/g, char => UNSAFE_IN_SCRIPT[char])}`

// The What's new pop up imports this module on demand, so it ships as its own chunk.
const tensChangelogPlugin = changelogPath => ({
  name: 'tens-changelog',
  resolveId: id => (id === CHANGELOG_MODULE_ID ? `\0${CHANGELOG_MODULE_ID}` : null),
  load(id) {
    if (id !== `\0${CHANGELOG_MODULE_ID}`) return null
    this.addWatchFile(changelogPath)
    return buildChangelogModule(readFileSync(changelogPath, 'utf8'))
  },
})

/** Standalone documents use extensionless paths on Cloudflare and .html on GitHub Pages. */
export const STANDALONE_PAGE_PATH_PATTERN = /\/(?:beta|privacy|terms|support)(?:\.html)?(?:\/)?(?:$|\?)/

const LEGACY_SITE_PATH_PATTERN = /^\/tens(?:[/?]|$)/
export const PLATFORM_LANDING_PATH_PATTERN = /^\/(?:ios|android)(?:[/?]|$)/

/** Dev build paths must never be served by the production service worker's app-shell fallback. */
export const DEV_BUILD_PATH_PATTERN = /^\/(?:tens\/)?dev(\/|$|\?)/

/**
 * Build the Vite config object. Kept separate from `vite.config.js` so tests can
 * pin the CAPACITOR=1 behavior (relative base, no VitePWA) without loading Vite's
 * config entry (whose `import.meta.url` is not a file: URL under Vitest).
 *
 * Capacitor wraps `dist/` under a capacitor:// / https-local origin. The GitHub Pages
 * base (`/tens/`) and the Workbox service worker are wrong for that shell — use a
 * relative base and skip the PWA plugin when capacitor is true (native already ships
 * assets locally; see #70).
 */
// Public release evidence is only the effective profile and boolean flags;
// never include environment values, accounts, DSNs or other secrets.
export const webReleaseManifest = ({ env = {}, ...options } = {}) => {
  const source = env.CF_PAGES === '1' ? env.CF_PAGES_COMMIT_SHA : env.GITHUB_SHA
  return { profile: resolveReleaseProfile({ ...options, env }) || 'local',
    sourceSha: /^[a-f0-9]{40}$/.test(source ?? '') ? source : null,
    features: resolveFeatureFlags({ ...options, env }) }
}

export function createViteConfig({
  capacitor = process.env.CAPACITOR === '1',
  localDev = false,
  srcPath = path.resolve('src'),
  env = process.env,
  legacyRootFixture = false,
} = {}) {
  const features = resolveFeatureFlags({ capacitor, localDev, env })
  const sourceMapUpload = sentrySourceMapOptions({ features, env })
  // The upload runs the `sentry` CLI, which reads this from the process env, not from plugin options.
  if (sourceMapUpload) process.env.SENTRY_CLI_NO_TELEMETRY = '1'
  const cloudflare = !capacitor && env.CF_PAGES === '1'
  const webSite = cloudflare && !legacyRootFixture && !localDev
  const iconBase = webSite ? WEB_GAME_BASE : ''
  return {
    base: capacitor ? './' : webSite ? WEB_GAME_BASE : cloudflare ? '/' : '/tens/',
    plugins: [
      react(),
      tensFeaturesPlugin(features, srcPath),
      ...(!capacitor && !localDev ? [{
        name: 'tens-web-release-manifest',
        generateBundle() {
          this.emitFile({ type: 'asset', fileName: 'release-features.json',
            source: JSON.stringify(webReleaseManifest({ capacitor, localDev, env }), null, 2) + '\n' })
        },
      }] : []),
      {
        name: 'tens-dev-page',
        resolveId: id => id === DEV_PAGE_MODULE_ID ? `\0${DEV_PAGE_MODULE_ID}` : null,
        load(id) {
          if (id !== `\0${DEV_PAGE_MODULE_ID}`) return null
          // DevDock is the floating Dev controls App.jsx shows over every screen; null outside Dev builds too.
          return features.DEV_MODE_ENABLED
            ? `export { default } from ${toSafeStringLiteral(path.join(srcPath, 'pages/DevModePage/index.jsx'))}\n` +
              `export { default as DevDock } from ${toSafeStringLiteral(path.join(srcPath, 'pages/DevModePage/DevDock.jsx'))}`
            : 'export default null\nexport const DevDock = null'
        },
        generateBundle(_options, bundle) {
          const bundled = Object.values(bundle).some(output => output.type === 'chunk' &&
            Object.keys(output.modules).some(id => id.replaceAll('\\', '/').includes('/pages/DevModePage/')))
          if (bundled !== features.DEV_MODE_ENABLED) this.error('Dev Mode page does not match the selected build channel')
        },
      },
      tensChangelogPlugin(path.resolve(srcPath, '..',
        capacitor && env.TENS_RELEASE_PROFILE === 'production' ? 'docs/store-drafts/premiere/player-release-notes.txt' : 'CHANGELOG.md')),
      devServerCspPlugin(),
      ...(features.WEB_ADS_ENABLED ? [{ name: 'tens-h5-test-csp', transformIndexHtml: addH5TestCsp }] : []),
      ...(webSite ? [{
        name: 'tens-web-canonical',
        transformIndexHtml: () => [{
          tag: 'link', attrs: { rel: 'canonical', href: 'https://tens.mohanpednekar.com/web/' }, injectTo: 'head',
        }],
      }] : []),
      ...(features.ERROR_REPORTING_ENABLED ? [sentryCspPlugin(sentryIngestOrigin(env.VITE_SENTRY_DSN))] : []),
      ...(capacitor
        ? []
        : [
            VitePWA({
              registerType: 'autoUpdate',
              includeAssets: ['favicon.ico', 'apple-touch-icon.png', ...(webSite
                ? ['pwa-192x192.png', 'pwa-512x512.png', 'pwa-maskable-512x512.png'] : ['robots.txt'])],
              // Beta and policy pages are standalone documents, never the SPA shell.
              workbox: {
                // Never ship service worker source maps, even when the Sentry upload turns on hidden maps.
                sourcemap: false,
                ...(webSite ? { navigateFallbackAllowlist: [/^\/web(?:[/?]|$)/] } : {}),
                navigateFallbackDenylist: [STANDALONE_PAGE_PATH_PATTERN, DEV_BUILD_PATH_PATTERN, ...(cloudflare ? [LEGACY_SITE_PATH_PATTERN] : [])],
                // This script is only fetched to retire the old registration.
                globIgnores: ['**/node_modules/**/*', 'tens/sw.js', ...(webSite ? ['beta.html', 'privacy.html', 'support.html', 'terms.html'] : [])],
              },
              manifest: {
                ...(webSite ? { id: '/', start_url: WEB_GAME_BASE, scope: WEB_GAME_BASE } : {}),
                name: 'Tens',
                short_name: 'Tens',
                description: 'Tens incremental game — every mechanic themed around powers of ten.',
                // Installed PWA opens full screen with no status/navigation bars where the browser
                // supports it (Android Chrome); browsers without it fall back to standalone (iOS Safari).
                display: 'fullscreen',
                display_override: ['fullscreen', 'standalone'],
                categories: ['games', 'entertainment'],
                orientation: 'any', // tablets/foldables must rotate (epic #1152); phones can't be locked on the web
                theme_color: '#0c0d11',
                background_color: '#0c0d11',
                icons: [
                  { src: `${iconBase}pwa-192x192.png`, sizes: '192x192', type: 'image/png' },
                  { src: `${iconBase}pwa-512x512.png`, sizes: '512x512', type: 'image/png' },
                  {
                    src: `${iconBase}pwa-maskable-512x512.png`,
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
            }),
            ...(webSite ? [assembleWebSitePlugin()] : []),
          ]),
      // Sentry's plugins order themselves (`enforce: 'pre'`/`'post'`) to see the final chunks.
      ...(sourceMapUpload ? sentryVitePlugin(sourceMapUpload) : []),
    ],
    resolve: {
      alias: {
        components: path.join(srcPath, 'components'),
        game: path.join(srcPath, 'game'),
        pages: path.join(srcPath, 'pages'),
        theme: path.join(srcPath, 'theme'),
        'save-migration': path.join(srcPath, 'save-migration'),
        services: path.join(srcPath, 'services'),
      },
    },
    server: {
      host: '127.0.0.1',
    },
    preview: {
      host: '127.0.0.1',
    },
    test: {
      environment: 'jsdom',
      // vmThreads builds one jsdom per worker instead of per file (~95 s -> ~63 s, #1144)
      pool: 'vmThreads',
      globals: true,
      setupFiles: './src/setupTests.js',
      // styled-components defaults to its non-"speedy" mode outside production, appending each
      // new rule as text to one <style> tag. jsdom re-parses that whole sheet on every append, so
      // App tests slowed down as the stylesheet grew. Speedy mode uses insertRule, which jsdom
      // parses one rule at a time, roughly 3x faster on the App suites.
      env: { SC_DISABLE_SPEEDY: 'false' },
      // Stryker sets STRYKER_MUTATOR_WORKER in its test-runner processes. Its perTest coverage
      // instrumentation slows the dry run enough that a different slow test crossed Vitest's
      // 5 s default each week and aborted mutation-testing.yml; normal runs keep the default.
      ...(env.STRYKER_MUTATOR_WORKER !== undefined ? { testTimeout: 30000 } : {}),
    },
  }
}
