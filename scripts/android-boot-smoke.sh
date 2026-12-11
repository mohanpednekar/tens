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
# output. Fresh progress starts with a short Prologue, then the first Ping.
# Existing progress can land directly in Foundry or resume a legacy build.
# UIAutomator emits XML with escaped attributes. Track its node nesting so
# system buttons outside the app's WebView cannot satisfy a game marker, and
# do not combine corroborating labels from separate WebViews.
has_current_launch_surface() {
  awk -v RS='<' '
    function label(tag, value) {
      return tag ~ ("[[:space:]](text|content-desc)=\"" value "\"")
    }
    /^\/node>/ { delete container[depth--]; next }
    /^node[[:space:]]/ {
      tag = tolower($0)
      sub(/>.*/, "", tag)
      web = container[depth]
      if (tag ~ / class="android.webkit.webview"/) web = ++webCount
      if (web) {
        activeButton = tag ~ / class="android.widget.button"/ &&
          tag ~ / clickable="true"/ && tag ~ / enabled="true"/
        if (activeButton && label(tag, "ping to generate a bit")) found = 1
        if (label(tag, "the last bit")) badge[web] = 1
        if (label(tag, "one bit left")) prelude[web] = 1
        if (activeButton && label(tag, "start")) start[web] = 1
        if (label(tag, "an answer")) answer[web] = 1
        if (label(tag, "the workbench")) workbench[web] = 1
        if (label(tag, "company at last")) finale[web] = 1
        if (label(tag, "scene 1 of 2") || (activeButton && label(tag, "next"))) nextBeat[web] = 1
        if (label(tag, "scene 2 of 2") || (activeButton && label(tag, "take the shift"))) shift[web] = 1
        if (label(tag, "final scene") || (activeButton && label(tag, "continue"))) finish[web] = 1
      }
      if (tag !~ /\/[[:space:]]*$/) container[++depth] = web
    }
    END {
      for (web in badge)
        if ((prelude[web] && start[web]) || (answer[web] && nextBeat[web]) || (workbench[web] && shift[web]) ||
            (finale[web] && finish[web])) found = 1
      exit !found
    }
  '
}

rendered=false
tree=""
for _ in $(seq 1 12); do
  tree="$(adb exec-out uiautomator dump /dev/tty 2>/dev/null || true)"
  if has_current_launch_surface <<<"$tree" ||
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
