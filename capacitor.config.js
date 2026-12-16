// Capacitor config (#70). A .js config (rather than JSON) so native monetization plugins are only
// compiled into the Android/iOS binaries when their flag is on: with TENS ADS/IAP flags off (the
// default), `cap sync` leaves the AdMob and RevenueCat native SDKs out entirely — no AD_ID or
// BILLING permission, no ad SDK privacy manifest. The same VITE_TENS_* env vars drive the JS side
// (viteConfigFactory.js resolveFeatureFlags → services/config.js), so one switch controls both halves. See docs/RELEASE_ANDROID.md.
import releaseFeatures from './release-features.json' with { type: 'json' }
const allows = (env, feature) => !env.TENS_RELEASE_PROFILE || releaseFeatures[feature]?.[env.TENS_RELEASE_PROFILE] === true

export const ADS_PLUGIN = '@capacitor-community/admob'
export const IAP_PLUGIN = '@revenuecat/purchases-capacitor'
export const BASE_PLUGINS = ['@capacitor/splash-screen']

export const buildIncludePlugins = (env = process.env) => [
  ...BASE_PLUGINS,
  ...(allows(env, 'ads') && env.VITE_TENS_ADS_ENABLED === 'true' ? [ADS_PLUGIN] : []),
  ...(allows(env, 'purchases') && env.VITE_TENS_IAP_ENABLED === 'true' ? [IAP_PLUGIN] : []),
]

const config = {
  appId: 'com.mohanpednekar.tens',
  appName: 'Tens',
  webDir: 'dist',
  includePlugins: buildIncludePlugins(),
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SystemBars: {
      // Android 15+ forces edge-to-edge; the WebView honors viewport-fit=cover and the app's CSS
      // pads with env(safe-area-inset-*) (GlobalStyle, AppNav, overlays).
      insetsHandling: 'native',
      initialViewportFitValueHint: 'cover',
      // Immersive, like any game: hides the status bar on both platforms, auto-hides the iOS home
      // indicator, and hides Android's navigation bar (a swipe from the edge shows the bars briefly —
      // MainActivity sets that behaviour). Safe-area padding still clears the notch and rounded corners.
      hidden: true,
    },
    SplashScreen: {
      // Hidden as soon as React mounts (services/nativeShell.js); auto-hide is only a fallback.
      launchAutoHide: true,
      launchShowDuration: 3000,
      backgroundColor: '#0c0d11',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
  },
  experimental: {
    ios: {
      spm: {
        swiftToolsVersion: '6.0',
      },
    },
  },
}

export default config
// The Capacitor CLI loads this file with require(); Node's require(esm) returns the
// 'module.exports' export when present, so the CLI sees the plain config object.
export { config as 'module.exports' }
