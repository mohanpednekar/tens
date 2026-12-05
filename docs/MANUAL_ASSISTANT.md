# Ask AI: player-facing information boundary

Ask AI is a Manual lookup, not a general chat or game controller. It has no write actions. Keep
normal Manual search as the default and show Ask AI only where an on-device selector is available.
The iOS bridge (`ios/App/App/ManualAssistantPlugin.swift`, JS name `ManualAssistant`) uses Apple Foundation Models (iOS/iPadOS 26+). Android, web and unavailable model states keep plain Search.

## Provider and output contract

- The reviewed excerpt catalog covers all Manual sections. First apply the same reveal rules as
  the Manual, including mode-specific restrictions on individual excerpts. The Foundry definition
  has an exact, app-owned shortcut. Otherwise strong text matches shortlist relevant unlocked passages.
  When wording doesn't match, the model may first choose from up to sixteen unlocked topic headings;
  a second request offers up to six reviewed passages from the chosen topic. No exact keyword
  match is required. A native call runs in a fresh on-device session and returns one integer.
- The only model input is the typed question, the selection phase, and temporary numbers paired
  with unlocked headings or approved public excerpts. Never send the whole Manual DOM, the save
  or its metadata, hidden achievements, debug material, source code, account/device IDs, or chat
  history. Don't attach model tools, record question/response content, or add a cloud fallback.
- Treat the provider as untrusted for decisions. Only a valid number for this request can choose
  an answer, and only app-owned, reviewed text and an in-app Manual topic can be rendered. No model
  prose, HTML, links, paths, commands, or errors are returned. The answer is deliberately limited
  to one short excerpt with its Manual source. Do not put formulas, unrevealed mechanics, easter egg triggers,
  debug interfaces, or raw data shapes in the catalog.
- The integration supplies a live context accessor plus a revision that changes on save, import,
  reset, or mode change, and an AbortSignal for navigation, superseded questions, or mode switches.
  The harness rechecks scope and reveal eligibility between phases and before returning, and falls back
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
answer to the regression cases for both relevance and unlock eligibility. Check the same data boundary through both model phases.

## iOS TestFlight check

Each request uses a fresh on-device session and returns one typed choice. No history, model tools,
cloud service, or question telemetry is configured. On a compatible device, verify a Capacity
question and its source, then “Does the game earn anything if my phone is in my pocket?” to exercise
semantic routing to Sleep mode. Try locked or secret topics; switch saves or leave the Manual mid-request;
and turn off Apple Intelligence to verify plain Search. Simulator CI verifies the native build,
not real on-device model behavior. No Siri shortcuts are enabled by this change.
