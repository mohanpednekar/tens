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
# In a release build, use the game's accessibility tree rather than console
# output. Fresh progress shows only the first Ping button. Older progress
# can resume The Last Bit or land directly in the Foundry.
rendered=false
tree=""
for _ in $(seq 1 12); do
  tree="$(adb exec-out uiautomator dump /dev/tty 2>/dev/null || true)"
  # Match the exact accessible name and actual button role on the same node,
  # inside an Android WebView. A stray “Ping” label is not a successful boot.
  if { grep -q 'class="android.webkit.WebView"' <<<"$tree" &&
       grep -oE '<node [^>]*>' <<<"$tree" |
         awk 'tolower($0) ~ / (text|content-desc)="ping to generate a bit"/ && / class="android.widget.Button"/ && / clickable="true"/ && / enabled="true"/ {found=1} END {exit !found}'; } ||
     { grep -qi 'The Last Bit' <<<"$tree" && grep -qi 'No response' <<<"$tree"; } ||
     { grep -qi 'Byte Foundry' <<<"$tree" && grep -qi 'Ping' <<<"$tree"; }; then
    rendered=true
    break
  fi
  sleep 5
done
if [[ "$rendered" != true ]]; then
  adb logcat -d | grep -iE "capacitor|chromium|AndroidRuntime" | tail -40 || true
  echo "The WebView never exposed first Ping, The Last Bit, or the playable Foundry." >&2
  printf '%s\n' "$tree" | cut -c 1-2000 >&2
  exit 1
fi
echo "Boot smoke test passed: $package is running and the game UI rendered."
