# Copilot Instructions

## Game payment constitution

The owner's universal [Game Payment Constitution](https://github.com/mohanpednekar/.github/blob/main/GAME_PAYMENT_CONSTITUTION.md) governs every payment-related design, implementation, test and review. Paid acceleration in solo, noncompetitive play is explicitly allowed; no direct or indirect commercial advantage in any multiplayer or competitive mode. A purchasable currency may be earned there as a reward for solo use, but can never be spent competitively, even when earned. Show optional offers where appropriate, proactively nudge only at happy/receptive moments, never at shortage, frustration or failure. Honest prices, renewal and expiry terms, painless decline/cancel, preserved legitimate entitlements; apply the constitution's review checklist. Local game rules may be stricter, not weaker. This does not authorize live payment, publishing or an approval bypass.

## Task ownership

Carry authorized work through to the requested outcome. Take the next in-scope step yourself,
including verification, waiting for checks, and fixing recoverable failures. Use reasonable,
reversible assumptions for routine choices and disclose them when they affect the result.

Pause only when the user must choose between materially different directions, a required approval
or missing input prevents progress, or a concrete blocker remains after reasonable recovery attempts.
Finish independent work first. Ask for the specific decision or input, explain its consequences,
and report exactly what remains blocked. Respect the requested scope and existing approval gates.

## Pull Requests

- Always create a pull request when pushing a new branch or updating an existing branch, if one does not already exist for that branch.
- Before merging, review all PR comments and review feedback. Address every piece of feedback — either by making the requested change or by leaving a clear explanation of why it was not applied.


## Guides

New player-facing mechanics need a guide with `introducedIn: 'next'` and
`updatedIn: 'next'`. Material changes need `updatedIn: 'next'` and a player-facing
`whatsNew.next` line in `src/game/guides.js`.
