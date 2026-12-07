// Single source of truth for the design system. Every color decision in the app resolves to a
// *semantic* token here (surface / text / accent / good / warn …) rather than a raw hex, so the
// two themes (dark + light) fall out of swapping palette values — components never fork on mode.
// See CLAUDE.md → "Theming" for the full rationale and the token vocabulary.
//
// Structure: per-mode color/shadow/tier-accent sets, plus mode-independent scales (space, radius,
// motion, font, type). `buildTheme(mode)` flattens the right set for styled-components'
// ThemeProvider; `themes.dark` / `themes.light` are the two pre-built results.

// ---- Per-mode color palettes -------------------------------------------------------------------
// Semantic roles, not literal color names. Brand `accent` (indigo) is deliberately kept distinct
// from the `good`/`warn`/`info`/`violet`/`danger` semantic hues so affordability/state coloring
// never collides with the brand accent.
const palette = {
  dark: {
    page: '#0c0d11', // blue-biased near-black ground
    surface: '#16181f', // cards / rows
    surfaceRaised: '#1e212a', // hero / elevated panels
    surfaceSunken: '#262a34', // inputs / progress tracks / button base
    border: '#2a2e39',
    borderStrong: '#3a3f4d',
    text: '#eef1f7',
    textMuted: '#98a1b2',
    textFaint: '#6b7280',
    accent: '#7c9bff', // indigo brand accent
    good: '#57d98a', // affordable / positive
    warn: '#f0c260', // prestige gold / caution
    info: '#56b6f0', // automate
    violet: '#b39bff', // smart
    danger: '#f87171',
    disabled: '#7d8595', // replaces the old `darkgrey` for disabled controls
  },
  light: {
    page: '#e8ecf2', // cool paper — grey ground white surfaces sit on
    surface: '#ffffff',
    surfaceRaised: '#ffffff', // elevation carried by shadow in light mode, not a lighter fill
    surfaceSunken: '#dfe4ec', // distinct from page so buttons/nav active states read clearly
    border: '#d4dae4',
    borderStrong: '#bec7d4',
    text: '#171a21',
    textMuted: '#5c6675',
    textFaint: '#808a99',
    accent: '#3b5bdb',
    good: '#0a6b30', // darkened from #12a150 — that shade only cleared 3.37:1 against `surface`,
    // below WCAG AA's 4.5:1 normal-text threshold (see tokens.contrast.test.js); this shade clears
    // both `surface` and `surfaceSunken` with margin.
    warn: '#875600', // darkened from #966100 — #dfe4ec surfaceSunken dropped prestige button text to ~4.1:1
    info: '#1f7ac0',
    violet: '#7048c4',
    danger: '#d64545',
    disabled: '#9aa0ab',
  },
}

// ---- Per-mode elevation ------------------------------------------------------------------------
// Shadows read differently on each ground, so they're per-mode rather than shared.
const shadow = {
  dark: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.45)',
    md: '0 6px 18px rgba(0, 0, 0, 0.55)',
  },
  light: {
    sm: '0 1px 3px rgba(20, 30, 60, 0.08)',
    md: '0 8px 24px rgba(20, 30, 60, 0.12)',
  },
}

// ---- Per-mode tier-accent cycle ----------------------------------------------------------------
// The 8-hue cycle used as a thin per-tier left-edge stripe (cosmetic scanability only — kept off
// text/buttons so it never collides with the semantic affordability colors). Light values are
// deepened so a 3px stripe still reads against a white surface.
const tierAccents = {
  dark: ['#60a5fa', '#f472b6', '#a78bfa', '#fb923c', '#22d3ee', '#38bdf8', '#f87171', '#818cf8'],
  light: ['#2563eb', '#db2777', '#7c3aed', '#ea580c', '#0891b2', '#0284c7', '#dc2626', '#4f46e5'],
}

// ---- Mode-independent scales -------------------------------------------------------------------
const space = {
  xs: '0.25rem',
  sm: '0.4rem',
  md: '0.6rem',
  lg: '0.85rem',
  xl: '1.25rem',
  '2xl': '2rem',
}

const radius = {
  sm: '6px', // buttons
  md: '10px', // cards / rows
  lg: '12px', // hero / overlay cards
  pill: '999px',
}

// Layout breakpoints (CSS px) — single source of truth for layout classes (`theme/layout.js`, epic #1152 §1).
// First match wins: height < minHeight → compact; width < medium → compact; < expanded → medium;
// < wide → expanded; else wide. `splitMinWidth`/`splitMinAspect`: two-page eligibility floor.
export const breakpoints = {
  minHeight: 500,
  medium: 600,
  expanded: 900,
  wide: 1360,
  splitMinWidth: 784,
  splitMinAspect: 0.8,
}

const motion = {
  duration: {
    fast: '0.05s',
    base: '0.15s',
    slow: '0.4s',
  },
  easing: {
    standard: 'ease',
    out: 'ease-out',
    inOut: 'ease-in-out',
  },
}

// Font families: `display` (Space Grotesk, a characterful geometric sans that fits the byte-scale/
// computing theme) is for the wordmark/headings, `body` (Inter, chosen for its legibility and strong
// tabular figures — numbers are the star of an incremental game) for UI/running text, `mono` for any
// code-like/data display (still a system stack — no bundled mono face needed today). Both bundled
// faces are imported locally from `theme/fonts.js` (no runtime CDN fetch); each family keeps the
// system stack as a fallback for any weight/character the bundled subset doesn't cover. Numeric UI
// pairs these with `font-variant-numeric: tabular-nums` (see `type.numeric`).
const font = {
  display:
    '"Space Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  body: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
}

// Type scale (rem), each step paired with a line-height. Not yet applied per-component beyond the
// base body size (GlobalStyle) and the wordmark heading (MainPage's Header) — later per-surface
// redesign sub-issues (HUD/tier-row/prestige) apply the rest of the scale to their own text.
const type = {
  scale: {
    xs: { size: '0.72rem', lineHeight: '1rem' },
    sm: { size: '0.82rem', lineHeight: '1.15rem' },
    md: { size: '0.95rem', lineHeight: '1.35rem' },
    lg: { size: '1.1rem', lineHeight: '1.5rem' },
    xl: { size: '1.75rem', lineHeight: '2.1rem' },
    hero: { size: '2.4rem', lineHeight: '2.7rem' },
  },
  numeric: 'tabular-nums',
}

// ---- Theme styles (skins) ----------------------------------------------------------------------
// A *style* is orthogonal to the light/dark mode: it swaps the ground/surface/border/accent palette
// and, for game styles, turns on the game-UI chrome (framed panels, beveled press-down buttons,
// glowing headings/numbers) via `theme.game`. `tens` is the default: the original palette untouched
// plus the game chrome. `classic` is the original flat look — it overrides nothing and sets
// `game: null`, so every component renders exactly as before the styles existed. The player picks
// under Settings → Style (`tens_theme_style`); every style has a dark and a light variant, chosen by
// the Settings → Theme mode (System follows the OS). Semantic hues (good/warn/
// info/violet/danger) and text tones stay shared so affordability coloring means the same thing in
// every style; tokens.contrast.test.js audits every style × mode. A style's `game` may also set
// `corner` (panel/button radius, e.g. '0' for BIOS), `pattern` (page texture: 'grid' default,
// 'scanlines', 'dots' or 'none') and `edge` (a CSS gradient drawn as a 2px top stripe on panels).
const gameChrome = {
  dark: { bevelHigh: 'rgba(255, 255, 255, 0.09)', bevelLow: 'rgba(0, 0, 0, 0.45)', depth: 'rgba(0, 0, 0, 0.55)' },
  light: { bevelHigh: 'rgba(255, 255, 255, 0.85)', bevelLow: 'rgba(20, 20, 50, 0.10)', depth: 'rgba(20, 20, 60, 0.22)' },
}

export const THEME_STYLES = {
  tens: {
    label: 'Tens',
    description: 'Game chrome in the original colours',
    // Light accent one step deeper than Classic's: game buttons put accent text on surfaceSunken,
    // where #3b5bdb only reaches 4.44:1.
    palette: { dark: {}, light: { accent: '#3451c7' } },
    game: {
      dark: { frame: '#5b74d6', glow: '#7c9bff', heading: '#ffffff', backdrop: ['#1c2340', '#0c0d11'] },
      light: { frame: '#7088e2', glow: '#3b5bdb', heading: '#1e2f7a', backdrop: ['#ffffff', '#e8ecf2'] },
    },
  },
  classic: {
    label: 'Classic',
    description: 'The original clean look',
    palette: { dark: {}, light: {} },
    game: null,
  },
  arcade: {
    label: 'Arcade',
    description: 'Neon cabinet glow',
    palette: {
      dark: {
        page: '#0a0820', surface: '#141036', surfaceRaised: '#1b1645', surfaceSunken: '#241d55',
        border: '#382d78', borderStrong: '#5a4bb0', accent: '#2ee6ff', textMuted: '#a7a2cf', textFaint: '#7d77a8',
      },
      light: {
        page: '#ebe8ff', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#e6e2fb',
        border: '#cfc7f5', borderStrong: '#a99ce8', accent: '#5124d6', textMuted: '#57527a',
      },
    },
    game: {
      dark: { frame: '#7b5cff', glow: '#2ee6ff', heading: '#ffffff', backdrop: ['#2a1a6b', '#0a0820'] },
      light: { frame: '#8c72ff', glow: '#5124d6', heading: '#2c1580', backdrop: ['#ffffff', '#ebe8ff'] },
    },
  },
  forge: {
    label: 'Forge',
    description: 'Brass, embers and iron',
    palette: {
      dark: {
        page: '#130c07', surface: '#1f150d', surfaceRaised: '#291c11', surfaceSunken: '#332315',
        border: '#4d341f', borderStrong: '#77532f', accent: '#ff9b42', textMuted: '#b3a08c', textFaint: '#86735f',
      },
      light: {
        page: '#f1e6d6', surface: '#fffaf2', surfaceRaised: '#fffaf2', surfaceSunken: '#f3e8d8',
        border: '#dcc6a6', borderStrong: '#c2a37c', accent: '#a8470a', textMuted: '#655645',
      },
    },
    game: {
      dark: { frame: '#c98d42', glow: '#ffb35c', heading: '#ffe2b8', backdrop: ['#3a220f', '#130c07'] },
      light: { frame: '#b8843a', glow: '#a8470a', heading: '#5b2c08', backdrop: ['#fffaf2', '#f1e6d6'] },
    },
  },
  circuit: {
    label: 'Circuit',
    description: 'Phosphor-green terminal',
    palette: {
      dark: {
        page: '#05110b', surface: '#0c1d15', surfaceRaised: '#11271c', surfaceSunken: '#163024',
        border: '#214b37', borderStrong: '#2e6e50', accent: '#45e6c8', textMuted: '#95b3a5', textFaint: '#6c8c7d',
      },
      light: {
        page: '#e2f0e7', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#e1efe6',
        border: '#bcdcc7', borderStrong: '#8fc1a0', accent: '#0a6e5a', textMuted: '#4d6358',
      },
    },
    game: {
      dark: { frame: '#2fa36b', glow: '#45e6c8', heading: '#d8ffe9', backdrop: ['#0f3322', '#05110b'] },
      light: { frame: '#3a9a68', glow: '#0a6e5a', heading: '#0c3d2a', backdrop: ['#ffffff', '#e2f0e7'] },
    },
  },
  beige: {
    label: 'Beige',
    description: 'A 90s desktop PC',
    palette: {
      dark: {
        page: '#1d1b17', surface: '#2a2722', surfaceRaised: '#333029', surfaceSunken: '#3b3730',
        border: '#4f4a40', borderStrong: '#6d6658', accent: '#8fb0ff', textMuted: '#bdb6a6', textFaint: '#8f8877',
      },
      light: {
        page: '#d6d1c4', surface: '#f0ece2', surfaceRaised: '#f5f2ea', surfaceSunken: '#e2ddd0',
        border: '#b4ad9c', borderStrong: '#8f8877', accent: '#1f3a8a', textMuted: '#4f4a40',
      },
    },
    game: {
      dark: { frame: '#a39b88', glow: '#5fc4bc', heading: '#f1ead8', backdrop: ['#1f4a47', '#1d1b17'], corner: '3px' },
      light: { frame: '#8f8877', glow: '#1f3a8a', heading: '#1c2b5e', backdrop: ['#7fb9b3', '#d6d1c4'], corner: '3px' },
    },
  },
  bios: {
    label: 'BIOS',
    description: 'A blue setup screen',
    palette: {
      dark: {
        page: '#000a4f', surface: '#00106b', surfaceRaised: '#001478', surfaceSunken: '#001a85',
        border: '#2a3aa8', borderStrong: '#5566cc', accent: '#ffe14d', textMuted: '#b8c4ff', textFaint: '#8090dd',
      },
      light: {
        page: '#d9def5', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#e3e7f8',
        border: '#aab3e0', borderStrong: '#7d88c9', accent: '#0018a8', textMuted: '#3d4580',
      },
    },
    game: {
      dark: { frame: '#c0c8ff', glow: '#ffe14d', heading: '#ffffff', backdrop: ['#001a99', '#000a4f'], corner: '0', pattern: 'none' },
      light: { frame: '#3344b8', glow: '#0018a8', heading: '#000f73', backdrop: ['#ffffff', '#d9def5'], corner: '0', pattern: 'none' },
    },
  },
  amber: {
    label: 'Amber',
    description: 'A monochrome amber monitor',
    palette: {
      dark: {
        page: '#0d0800', surface: '#1a1100', surfaceRaised: '#221700', surfaceSunken: '#2a1c02',
        border: '#4a3208', borderStrong: '#6e4b0e', accent: '#ffb000', textMuted: '#d1a35a', textFaint: '#9a7638',
      },
      light: {
        page: '#f5ead2', surface: '#fffaf0', surfaceRaised: '#fffaf0', surfaceSunken: '#f2e6cc',
        border: '#e0c896', borderStrong: '#c9a560', accent: '#8a5200', textMuted: '#6b5330',
      },
    },
    game: {
      dark: { frame: '#b87a00', glow: '#ffb000', heading: '#ffcc66', backdrop: ['#2e1d00', '#0d0800'], pattern: 'scanlines' },
      light: { frame: '#c18a2a', glow: '#8a5200', heading: '#5c3600', backdrop: ['#fffaf0', '#f5ead2'], pattern: 'scanlines' },
    },
  },
  blueprint: {
    label: 'Blueprint',
    description: 'A chip schematic',
    palette: {
      dark: {
        page: '#0b2a4a', surface: '#0d3057', surfaceRaised: '#10365f', surfaceSunken: '#133c68',
        border: '#3d6a9a', borderStrong: '#6d97c4', accent: '#9fd3ff', textMuted: '#b9d0e8', textFaint: '#86a6c8',
      },
      light: {
        page: '#e4eef8', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#dde9f5',
        border: '#a9c4e0', borderStrong: '#6f97c2', accent: '#0b4f94', textMuted: '#3b5675',
      },
    },
    game: {
      dark: { frame: '#d8ecff', glow: '#9fd3ff', heading: '#ffffff', backdrop: ['#14457a', '#0b2a4a'], corner: '4px', pattern: 'dots' },
      light: { frame: '#2f6db0', glow: '#0b4f94', heading: '#0b2a4a', backdrop: ['#ffffff', '#e4eef8'], corner: '4px', pattern: 'dots' },
    },
  },
  silicon: {
    label: 'Silicon',
    description: 'A polished wafer',
    palette: {
      dark: {
        page: '#101215', surface: '#1a1d22', surfaceRaised: '#22262c', surfaceSunken: '#2a2f36',
        border: '#3a4049', borderStrong: '#59616d', accent: '#9ad8ff', textMuted: '#aab3c0', textFaint: '#7a8391',
      },
      light: {
        page: '#e6e9ee', surface: '#fbfcfd', surfaceRaised: '#fbfcfd', surfaceSunken: '#e2e6ec',
        border: '#c4cad3', borderStrong: '#9aa3b0', accent: '#3a4fb8', textMuted: '#4d5562',
      },
    },
    game: {
      dark: {
        frame: '#9aa4b2', glow: '#d29bff', heading: '#eef2f7', backdrop: ['#2a2140', '#101215'],
        edge: 'linear-gradient(90deg, #ff7eb3, #ffd36e, #7dffb0, #6ec8ff, #c98bff)',
      },
      light: {
        frame: '#8d97a6', glow: '#7a3fd6', heading: '#262c36', backdrop: ['#ffffff', '#e6e9ee'],
        edge: 'linear-gradient(90deg, #e0457f, #d99a00, #1fae63, #1f8fd6, #8a4fe0)',
      },
    },
  },
}
export const THEME_STYLE_IDS = Object.keys(THEME_STYLES)
export const DEFAULT_THEME_STYLE = 'tens'

// ---- Assembly ----------------------------------------------------------------------------------
export const MODES = ['dark', 'light']
export const DEFAULT_MODE = 'dark'

export const buildTheme = (mode, style = DEFAULT_THEME_STYLE) => {
  const resolved = MODES.includes(mode) ? mode : DEFAULT_MODE
  const styleId = THEME_STYLES[style] ? style : DEFAULT_THEME_STYLE
  const skin = THEME_STYLES[styleId]
  const game = skin.game ? { ...gameChrome[resolved], ...skin.game[resolved] } : null
  return {
    mode: resolved,
    style: styleId,
    color: { ...palette[resolved], ...skin.palette[resolved] },
    shadow: shadow[resolved],
    tierAccents: tierAccents[resolved],
    game,
    space,
    radius,
    motion,
    breakpoints,
    font,
    type,
  }
}

export const themes = {
  dark: buildTheme('dark'),
  light: buildTheme('light'),
}

// Every style × mode, pre-built (keyed `${style}:${mode}`) so ThemeProvider hands styled-components
// a stable object per choice.
export const styledThemes = Object.fromEntries(
  THEME_STYLE_IDS.flatMap(style => MODES.map(mode => [`${style}:${mode}`, buildTheme(mode, style)])),
)
