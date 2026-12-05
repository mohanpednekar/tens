# Ask AI: player-facing information boundary

Ask AI is a Manual lookup, not a general chat or game controller. It has no write actions. Keep
normal Manual search as the default and show Ask AI only where an on-device selector is available.
This module and its tests do not enable the feature or connect a native model.

## Provider and output contract

- The harness matches the question to a small reviewed catalog of practical, player-facing
  help. It first applies the same topic reveal conditions as the Manual, then passes at most four
  relevant public subject labels to the model. It does not send answers for the model to repeat:
  an adapter only needs a single integer choice, or null when none fits. Prefer a structured output
  schema with that exact shape. Never forward streamed partial text to the UI.
- The only model input is the current typed question and those labels with temporary numbers.
  Do not send the save, save metadata, achievements, hidden text, implementation values, repository
  docs, other conversations, or device/account IDs. Never add model tools, instrumentation with
  question or response content, or a fallback to a cloud provider.
- Treat the provider as untrusted for decisions. Only a valid number for this request can choose
  an answer, and only app-owned, reviewed text and an in-app Manual topic can be rendered. No model
  prose, HTML, links, paths, commands, or errors are returned. The answer is deliberately limited
  to one short actionable tip. Do not put formulas, unrevealed mechanics, easter egg triggers,
  debug interfaces, or raw data shapes in the catalog.
- The integration supplies a live context accessor plus a revision that changes on save, import,
  reset, or mode change, and an AbortSignal for navigation, superseded questions, or mode switches.
  The harness rechecks the revision and selected topic's reveal rule before returning, and falls back
  on cancellation, timeout, bad output, no answer, or provider failure. Also clear any answer already
  displayed when the active save or mode changes. Resolve the source only through Manual navigation,
  rechecking its reveal rule at tap time; don't construct an external URL from it.
- The approved copy is separate from the Manual's rendered DOM. Keep it in sync when gameplay or
  player-facing terms change. A tip involving an always-visible topic still needs a separate review
  for any more-advanced detail it mentions. Never extend coverage by importing an entire help topic.

## Regression checks

Run src/game/manualAssistant.test.js with Vitest. It exercises useful questions, locked and unlocked
topics, injection attempts, response format abuse, prompt and response isolation, stale saves, and a
hung or throwing provider. These tests use a fake selector to validate the boundary independently of
any model brand. Before shipping a real native or browser adapter, also run the same safety cases
through its real on-device adapter, verify that switching saves invalidates the result in the UI,
and confirm that ordinary search still works when the model is unavailable. Add any new player-facing
answer to the regression cases for both relevance and unlock eligibility.
