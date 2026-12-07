#!/usr/bin/env bash
# Installs an APK on the running emulator/device, launches it, and fails if the app crashes or the
# game UI never renders inside the Capacitor WebView. Used by mobile-build.yml to prove the
# R8-minified release build still boots; also handy locally: scripts/android-boot-smoke.sh <apk>.
set -euo pipefail

apk="${1:?usage: android-boot-smoke.sh <path-to-apk>}"
package="com.mohanpednekar.tens"

adb wait-for-device
adb install -r "$apk"
adb logcat -c
adb shell am start -W -n "$package/.MainActivity"
sleep 20

log="$(adb logcat -d)"
if grep -q "FATAL EXCEPTION" <<<"$log"; then
  grep -A30 "FATAL EXCEPTION" <<<"$log"
  echo "App crashed on launch." >&2
  exit 1
fi
if ! adb shell pidof "$package" >/dev/null; then
  echo "App process is not running after launch." >&2
  exit 1
fi
# Capacitor's logging is off in release builds. Require two accessibility
# markers from the actual game. A clean install opens The Last Bit in a
# full-screen modal, which makes the underlying Foundry UI inaccessible.
# A launch with existing progress can instead land directly in the Foundry.
rendered=false
tree=""
for _ in $(seq 1 12); do
  tree="$(adb exec-out uiautomator dump /dev/tty 2>/dev/null || true)"
  if { grep -qi 'The Last Bit' <<<"$tree" && grep -qi 'No response' <<<"$tree"; } ||
     { grep -qi 'Byte Foundry' <<<"$tree" && grep -qi 'Ping' <<<"$tree"; }; then
    rendered=true
    break
  fi
  sleep 5
done
if [[ "$rendered" != true ]]; then
  adb logcat -d | grep -iE "capacitor|chromium|AndroidRuntime" | tail -40 || true
  echo "The WebView never exposed The Last Bit opening or the playable Foundry." >&2
  printf '%s\n' "$tree" | cut -c 1-2000 >&2
  exit 1
fi
echo "Boot smoke test passed: $package is running and the game UI rendered."
