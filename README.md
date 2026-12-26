# Tens

[![CI](https://github.com/mohanpednekar/tens/actions/workflows/ci.yml/badge.svg)](https://github.com/mohanpednekar/tens/actions/workflows/ci.yml)
<!-- Latest-release badge: add [![Release](https://img.shields.io/github/v/release/mohanpednekar/tens)](https://github.com/mohanpednekar/tens/releases/latest) once #52 lands and the first tagged Release exists. -->

Setup status: see the pinned [maintainer checklist](https://github.com/mohanpednekar/tens/issues/62).

Tens is a React incremental game built entirely around the theme of 10. Every mechanic — costs, production, prestige bonuses — uses powers of ten, multiples of ten, or 10% increments.

Play free [on the web](https://tens.mohanpednekar.com/web/), or visit the [iOS beta](https://tens.mohanpednekar.com/ios/) and [Android](https://tens.mohanpednekar.com/android/) pages. The web game is single-player, including solo Challenges and Sprints. Multiplayer is planned for the native apps, with separate Game Center and Google Play Games rankings. It is not available yet.

## Scripts

- `yarn start` / `yarn dev` — start the Vite development server on `127.0.0.1` (app at `/tens/`).
- `yarn build` — create the public Beta web build. Automatic web deployments use the same public-feature profile as future iOS beta builds.
- `node scripts/test-public-beta-web.mjs` — verify both built web layouts in Chromium.
- `yarn test` — run the Vitest test suite once.
- `yarn test:watch` — run Vitest in watch mode on `127.0.0.1`.
- `yarn test:e2e` — run the Playwright end-to-end suite (Chromium, against `yarn dev`).
- `yarn audit` — run Yarn Classic’s dependency audit.
- `yarn gen-pwa-icons` — regenerate web/PWA and native icons and splashes from `scripts/generate-pwa-icons.mjs`.

## Game design

All design, reviews and releases follow the shared [Game Constitution](https://github.com/mohanpednekar/.github/blob/main/GAME_CONSTITUTION.md).

### Core economy

- Base currency is **Bits** (resource id `base`, symbol `b`).
- Ten tiers — **Kilobytes** through **Quettabytes** — are bought with Bits; each produces the tier below it (Kilobytes cost Bits and produce Bytes, which are added to Bits at 8 Bits per Byte).
- Bytes are **not** a purchasable tier. Every fresh save earns its first Kilobytes via the **Byte Foundry** tap screen; once that happens, Factory stays permanently reachable for every future Prestige/Reboot in that save — no per-cycle re-gate.
- Reaching **1 Googol Bytes** (8×10^100 Bits) freezes production until Prestige (until the DeGoogol unlock makes Prestige optional).
- **Reboot** is a deeper, optional reset at 1 Googol unspent Prestige Points that awards Kernels.

Full formulas, Prestige Points, Storage, Compute, tickspeed, Scale Up, Overclock, and offline progress: [`docs/ECONOMY_REFERENCE.md`](docs/ECONOMY_REFERENCE.md). Current behavior summary: [`CLAUDE.md`](CLAUDE.md). Design rationale / superseded ideas: [`docs/DESIGN_HISTORY.md`](docs/DESIGN_HISTORY.md).

### Byte Foundry

Tap to fill the Data Stream, combine bits into a permanent Byte generator, and grow it with Upgrade Capacity / Upgrade Speed; Data Stream bits auto-convert into free Kilobytes. Later: Storage pools of Disks that automatically complete Factory tier levels, Data Lakes that buy Boosters (Core → Megacomputer merge chain plus Compute Boost), and a PP-funded Compute (Flops) screen. The generator, Disks, Data Lakes and Compute entities are permanent across Prestige, as is the main-game unlock once earned — the Data Stream balance is kept across cycles.

### Manual

In-game **📖 Manual** (`InfoPage`) holds evergreen, bullet-oriented explanations of every mechanic. Numbers there are derived from the same `engine.js` / `layers.js` constants the game uses.

## Game architecture

- `src/game/layers.js` — `TIER_DEFINITIONS` and economy constants.
- `src/game/engine.js` — pure state helpers (no React, no side effects).
- `src/game/useIncrementalGame.js` — React hook: state, tick timer, localStorage.
- `src/App.jsx` — owns the single game hook; switches Byte Foundry / Boosters / Compute / Factory / Firmware / Manual / Releases / Settings via local `useState` plus a bottom nav (no router).
- `src/pages/MainPage/index.jsx` — main game UI, data-driven from `TIER_DEFINITIONS`.

## Security notes

- Development and test-watch servers bind to `127.0.0.1` by default.
- Purchases and prestige are validated in the engine before state changes, not only through disabled UI buttons.
- Timer effects clean themselves up on unmount.
