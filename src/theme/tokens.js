// Single source of truth for the design system. Every color decision in the app resolves to a
// *semantic* token here (surface / text / accent / good / warn …) rather than a raw hex, so the
// two themes (dark + light) fall out of swapping palette values — components never fork on mode.
// See CLAUDE.md → "Theming" for the full rationale and the token vocabulary.
//
// Structure: per-mode color/shadow/tier-accent sets, plus mode-independent scales (space, radius,
// motion, font, type). `buildTheme(mode, style)` flattens the right set for styled-components'
// ThemeProvider; `styledThemes` holds every style × mode pre-built, and `themes.dark` /
// `themes.light` are the default (Tens) style's two results.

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
// glowing headings/numbers) via `theme.game`. `tens` is the default: the original palette (light accent
// deepened, shared game status colors below) plus the game chrome. `classic` is the original flat look — it overrides nothing and sets
// `game: null`, so every component renders exactly as before the styles existed. The player picks
// under Settings → Style (`tens_theme_style`); every style has a dark and a light variant, chosen by
// the Settings → Theme mode (System follows the OS). Semantic hues (good/warn/
// violet) and text tones stay shared so affordability coloring means the same thing in every style;
// game styles share higher-contrast danger/info (gameStatusColors); tokens.contrast.test.js audits every style × mode. A style's `game` may also set
// `corner` (panel/button radius, e.g. '0' for BIOS), `pattern` (page texture: 'grid' default,
// 'scanlines', 'dots', 'stripes', 'bubbles', 'chips' or 'none'), `frameWidth` (panel frame thickness,
// 1.5px by default), `edge` (a CSS gradient drawn as a 2px top stripe on panels) and `gloss` (a
// candy-like white sheen across the top of panels in place of the faint frame tint).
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
  tenspop: {
    label: 'Tens Pop',
    description: 'Tens colours with round, glossy candy panels',
    // Same palette as Tens (including its deeper light accent); only the chrome changes.
    palette: { dark: {}, light: { accent: '#3451c7' } },
    game: {
      dark: { frame: '#6f88ff', glow: '#8fb0ff', heading: '#ffffff', backdrop: ['#25306a', '#0c0d11'], corner: '16px', pattern: 'dots', gloss: true },
      light: { frame: '#6f8bff', glow: '#3b5bdb', heading: '#1e2f7a', backdrop: ['#ffffff', '#e4eaff'], corner: '16px', pattern: 'dots', gloss: true },
    },
  },
  tensneon: {
    label: 'Tens Neon',
    description: 'Tens colours with a neon edge and bright glow',
    palette: { dark: {}, light: { accent: '#3451c7' } },
    game: {
      dark: { frame: '#7c9bff', glow: '#a9bdff', heading: '#ffffff', backdrop: ['#1a2260', '#05060a'], corner: '10px', frameWidth: '2px', edge: 'linear-gradient(90deg, #2ee6ff, #7c9bff, #b39bff)' },
      light: { frame: '#5b74d6', glow: '#3b5bdb', heading: '#1e2f7a', backdrop: ['#ffffff', '#e6eaff'], corner: '10px', frameWidth: '2px', edge: 'linear-gradient(90deg, #1f7ac0, #3451c7, #7048c4)' },
    },
  },
  tensretro: {
    label: 'Tens Retro',
    description: 'Tens colours on square, scanlined panels',
    palette: { dark: {}, light: { accent: '#3451c7' } },
    game: {
      dark: { frame: '#5b74d6', glow: '#7c9bff', heading: '#ffffff', backdrop: ['#141a33', '#0c0d11'], corner: '0', frameWidth: '3px', pattern: 'scanlines' },
      light: { frame: '#5b74d6', glow: '#3b5bdb', heading: '#1e2f7a', backdrop: ['#f4f6fb', '#e8ecf2'], corner: '0', frameWidth: '3px', pattern: 'scanlines' },
    },
  },
  highcontrast: {
    label: 'High Contrast',
    description: 'Black and white with bold outlines, for easy reading',
    // Pure black/white grounds, white/black borders and stronger status colours: text, muted text and
    // status colours clear AAA (7:1) on page, surfaces and the sunken button face (styles.test.js);
    // muted text stays a clear step below text so the off track of a Switch still stands apart.
    palette: {
      dark: {
        page: '#000000', surface: '#000000', surfaceRaised: '#0a0a0a', surfaceSunken: '#121212',
        border: '#ffffff', borderStrong: '#ffffff', text: '#ffffff', textMuted: '#a6a6a6', textFaint: '#8f8f8f',
        accent: '#ffe14d', good: '#4dff88', warn: '#ffc233', info: '#66ccff', violet: '#d4b8ff', danger: '#ff8080', disabled: '#8c8c8c',
      },
      light: {
        page: '#ffffff', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#ececec',
        border: '#000000', borderStrong: '#000000', text: '#000000', textMuted: '#4a4a4a', textFaint: '#5c5c5c',
        accent: '#0033b3', good: '#005a1f', warn: '#6b3d00', info: '#00467f', violet: '#4b1fa6', danger: '#990000', disabled: '#6e6e6e',
      },
    },
    game: {
      dark: { frame: '#ffffff', glow: '#ffe14d', heading: '#ffffff', backdrop: ['#000000', '#000000'], corner: '6px', frameWidth: '2px', pattern: 'none' },
      light: { frame: '#000000', glow: '#0033b3', heading: '#000000', backdrop: ['#ffffff', '#ffffff'], corner: '6px', frameWidth: '2px', pattern: 'none' },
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
        // Deeper green so the tinted "on" chips (good text on an 18% good tint) stay at 4.5:1 on this cream.
        good: '#08632c',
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
        border: '#3d6a9a', borderStrong: '#6d97c4', accent: '#7cc2ff', textMuted: '#b9d0e8', textFaint: '#86a6c8',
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
  rpg: {
    label: 'RPG Menu',
    description: 'Classic adventure menu windows',
    palette: {
      dark: { page: '#05082a', surface: '#0e1a5c', surfaceRaised: '#12206b', surfaceSunken: '#16277a', border: '#3a4fa8', borderStrong: '#8091d6', accent: '#f5d77a', textMuted: '#c3ccf2', textFaint: '#8f9ad0' },
      light: { page: '#dfe4fb', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#e6eafb', border: '#a7b2e6', borderStrong: '#6c7bcc', accent: '#1a2a8c', textMuted: '#3f4a85' },
    },
    game: {
      dark: { frame: '#f2f4ff', glow: '#ffffff', heading: '#ffffff', backdrop: ['#1b2a8a', '#05082a'], corner: '6px', pattern: 'none', frameWidth: '2px' },
      light: { frame: '#2b3ba3', glow: '#1a2a8c', heading: '#0e1a5c', backdrop: ['#ffffff', '#dfe4fb'], corner: '6px', pattern: 'none', frameWidth: '2px' },
    },
  },
  scifi: {
    label: 'Sci-fi HUD',
    description: 'A starship cockpit display',
    palette: {
      dark: { page: '#03090f', surface: '#07141f', surfaceRaised: '#0a1a28', surfaceSunken: '#0d2131', border: '#164a63', borderStrong: '#2a7899', accent: '#3ff0ff', textMuted: '#8fb8c8', textFaint: '#5f8a9a' },
      light: { page: '#e3f2f6', surface: '#fafeff', surfaceRaised: '#fafeff', surfaceSunken: '#ddeef3', border: '#a3d0dc', borderStrong: '#5fa8bd', accent: '#006b80', textMuted: '#3c5a64' },
    },
    game: {
      dark: { frame: '#2bd4e6', glow: '#3ff0ff', heading: '#e6fdff', backdrop: ['#06324a', '#03090f'], corner: '2px' },
      light: { frame: '#1497ad', glow: '#006b80', heading: '#03323d', backdrop: ['#ffffff', '#e3f2f6'], corner: '2px' },
    },
  },
  fantasy: {
    label: 'Fantasy',
    description: 'Parchment, wood and gold',
    palette: {
      dark: { page: '#1a120a', surface: '#2a1e12', surfaceRaised: '#322416', surfaceSunken: '#3a2a19', border: '#5c4326', borderStrong: '#8a6a3a', accent: '#e8c36a', textMuted: '#cbb796', textFaint: '#957f5e' },
      light: { page: '#e9dcbc', surface: '#f7eed6', surfaceRaised: '#faf3e0', surfaceSunken: '#efe2c2', border: '#cdb486', borderStrong: '#a88a55', accent: '#7a4a10', textMuted: '#5c4a2e', good: '#08632c' },
    },
    game: {
      dark: { frame: '#c9a24a', glow: '#f0cf73', heading: '#f6e3b4', backdrop: ['#3d2a14', '#1a120a'], pattern: 'none', frameWidth: '2px' },
      light: { frame: '#9a7a3a', glow: '#7a4a10', heading: '#4a2c08', backdrop: ['#fbf4e2', '#e9dcbc'], pattern: 'none', frameWidth: '2px' },
    },
  },
  voxel: {
    label: 'Voxel',
    description: 'Blocks of grass and dirt',
    palette: {
      dark: { page: '#141a10', surface: '#222b1a', surfaceRaised: '#283320', surfaceSunken: '#2f3b25', border: '#4a5a38', borderStrong: '#6f8552', accent: '#8fdc5a', textMuted: '#b5c2a2', textFaint: '#7f8f6c' },
      light: { page: '#d9e4c8', surface: '#f6f9ef', surfaceRaised: '#f6f9ef', surfaceSunken: '#e3ebd4', border: '#b4c69a', borderStrong: '#86a064', accent: '#2f6b12', textMuted: '#4a5a38' },
    },
    game: {
      dark: { frame: '#8a7450', glow: '#8fdc5a', heading: '#eef5e2', backdrop: ['#2a3a1c', '#141a10'], corner: '0', frameWidth: '3px' },
      light: { frame: '#8a7048', glow: '#2f6b12', heading: '#24400c', backdrop: ['#f6f9ef', '#d9e4c8'], corner: '0', frameWidth: '3px' },
    },
  },
  candy: {
    label: 'Candy',
    description: 'Bright, glossy and sweet',
    palette: {
      dark: { page: '#1d0f22', surface: '#2b1533', surfaceRaised: '#331a3d', surfaceSunken: '#3b1f47', border: '#5e3570', borderStrong: '#8d55a6', accent: '#ff8fd0', textMuted: '#d6b5e0', textFaint: '#a07cab' },
      light: { page: '#ffe6f3', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#ffeaf5', border: '#f5bcdc', borderStrong: '#e88bc0', accent: '#b0186e', textMuted: '#6e3a5c' },
    },
    game: {
      dark: { frame: '#ff7ac4', glow: '#ffb3e1', heading: '#fff0fa', backdrop: ['#4a1a52', '#1d0f22'], corner: '16px', pattern: 'dots', gloss: true },
      light: { frame: '#f06aae', glow: '#b0186e', heading: '#7a0c4a', backdrop: ['#ffffff', '#ffe6f3'], corner: '16px', pattern: 'dots', gloss: true },
    },
  },
  sherbet: {
    label: 'Sherbet',
    description: 'Peach, orange and raspberry stripes',
    palette: {
      dark: { page: '#22120d', surface: '#311a13', surfaceRaised: '#3a2018', surfaceSunken: '#43251c', border: '#69402f', borderStrong: '#9a6048', accent: '#ff9cb5', textMuted: '#e0bfae', textFaint: '#a8836f' },
      light: { page: '#ffe9dc', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#fff0e6', border: '#f7c9ad', borderStrong: '#eb9f78', accent: '#b3264f', textMuted: '#6e4232' },
    },
    game: {
      dark: { frame: '#ff9a6b', glow: '#ffc09e', heading: '#fff1e8', backdrop: ['#5a2a1a', '#22120d'], corner: '16px', pattern: 'stripes', gloss: true },
      light: { frame: '#f08a5d', glow: '#b3264f', heading: '#7a1834', backdrop: ['#ffffff', '#ffe9dc'], corner: '16px', pattern: 'stripes', gloss: true },
    },
  },
  mintchip: {
    label: 'Mint Chip',
    description: 'Mint green, flecked with chips',
    palette: {
      dark: { page: '#0f1a15', surface: '#16261f', surfaceRaised: '#1b2e25', surfaceSunken: '#20362c', border: '#2f5242', borderStrong: '#4a7a63', accent: '#5fc596', textMuted: '#bcd6c8', textFaint: '#86a597' },
      light: { page: '#e3f7ee', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#eafaf3', border: '#b5e5d0', borderStrong: '#7fc9aa', accent: '#5a3418', textMuted: '#4f4034' },
    },
    game: {
      dark: { frame: '#7fdcb2', glow: '#a8f0cf', heading: '#eafff5', backdrop: ['#1d4a38', '#0f1a15'], corner: '16px', pattern: 'chips', gloss: true },
      light: { frame: '#6cc79e', glow: '#5a3418', heading: '#3b200c', backdrop: ['#ffffff', '#e3f7ee'], corner: '16px', pattern: 'chips', gloss: true },
    },
  },
  jelly: {
    label: 'Jelly',
    description: 'Shiny teal and lime gummies',
    palette: {
      dark: { page: '#06191a', surface: '#0c2426', surfaceRaised: '#102c2e', surfaceSunken: '#143437', border: '#1f5458', borderStrong: '#2f8a8a', accent: '#94d140', textMuted: '#a9d4cf', textFaint: '#77a39e' },
      light: { page: '#e2faf6', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#e8fbf7', border: '#a9e8dc', borderStrong: '#5fcdb9', accent: '#00706a', textMuted: '#2f5752' },
    },
    game: {
      dark: { frame: '#3fe0c8', glow: '#c4ff6b', heading: '#effff9', backdrop: ['#0d4a46', '#06191a'], corner: '20px', pattern: 'dots', frameWidth: '2px', gloss: true },
      light: { frame: '#2cc4ad', glow: '#00706a', heading: '#00403c', backdrop: ['#ffffff', '#e2faf6'], corner: '20px', pattern: 'dots', frameWidth: '2px', gloss: true },
    },
  },
  lagoon: {
    label: 'Lagoon',
    description: 'Aqua and coral with bubbles',
    palette: {
      dark: { page: '#071722', surface: '#0d2230', surfaceRaised: '#112a3a', surfaceSunken: '#153244', border: '#225066', borderStrong: '#36809e', accent: '#ff9a85', textMuted: '#a9cfdd', textFaint: '#76a0b0' },
      light: { page: '#e0f6fb', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#e9f8fc', border: '#a8dfec', borderStrong: '#62bfd6', accent: '#b33a26', textMuted: '#2f5361' },
    },
    game: {
      dark: { frame: '#4fd2ee', glow: '#ffb4a3', heading: '#ecfbff', backdrop: ['#0d4660', '#071722'], corner: '16px', pattern: 'bubbles', gloss: true },
      light: { frame: '#35b9d8', glow: '#b33a26', heading: '#0b3f52', backdrop: ['#ffffff', '#e0f6fb'], corner: '16px', pattern: 'bubbles', gloss: true },
    },
  },
  lemonade: {
    label: 'Lemonade',
    description: 'Lemon yellow and sky blue',
    palette: {
      dark: { page: '#181606', surface: '#24210c', surfaceRaised: '#2b2810', surfaceSunken: '#332f13', border: '#58501f', borderStrong: '#8a7d30', accent: '#8fd0ff', textMuted: '#ddd3a6', textFaint: '#a69d70' },
      light: { page: '#fff8cf', surface: '#ffffff', surfaceRaised: '#ffffff', surfaceSunken: '#fffbe3', border: '#f2e08a', borderStrong: '#e0c547', accent: '#1d5fa8', textMuted: '#5a5130' },
    },
    game: {
      dark: { frame: '#ffe04d', glow: '#9fd8ff', heading: '#fffbe6', backdrop: ['#4a4210', '#181606'], corner: '16px', pattern: 'dots', gloss: true },
      light: { frame: '#f5c900', glow: '#1d5fa8', heading: '#0f3d73', backdrop: ['#ffffff', '#fff8cf'], corner: '16px', pattern: 'dots', gloss: true },
    },
  },
}
export const THEME_STYLE_IDS = Object.keys(THEME_STYLES)

// Settings → Style groups the styles into these sections, in this order. Every style id appears in
// exactly one section (styles.test.js checks it), so a new style needs a section here too.
export const THEME_STYLE_SECTIONS = [
  { id: 'tens', label: 'Tens', styles: ['tens', 'classic', 'highcontrast', 'tenspop', 'tensneon', 'tensretro'] },
  { id: 'computers', label: 'Computers', styles: ['circuit', 'beige', 'bios', 'amber', 'blueprint', 'silicon'] },
  { id: 'worlds', label: 'Game worlds', styles: ['arcade', 'forge', 'rpg', 'scifi', 'fantasy', 'voxel'] },
  { id: 'playful', label: 'Bright & playful', styles: ['candy', 'sherbet', 'mintchip', 'jelly', 'lagoon', 'lemonade'] },
]
export const DEFAULT_THEME_STYLE = 'tens'

// Status colors every game style shares, higher-contrast than Classic's so danger button text (on
// surfaceSunken) and info text (on surface) stay AA on the game styles' tinted surfaces. A style's
// own palette can still override them. Classic keeps the original values.
const gameStatusColors = {
  dark: { danger: '#ff8f8f' },
  light: { danger: '#b42323', info: '#165f99' },
}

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
    color: { ...palette[resolved], ...(skin.game ? gameStatusColors[resolved] : {}), ...skin.palette[resolved] },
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
