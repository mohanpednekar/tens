#!/usr/bin/env bash
# Run a command with one distribution identity installed for this job only.
set -euo pipefail
umask 077

: "${IOS_DISTRIBUTION_P12_BASE64:?Missing IOS_DISTRIBUTION_P12_BASE64}"
: "${IOS_DISTRIBUTION_P12_PASSWORD:?Missing IOS_DISTRIBUTION_P12_PASSWORD}"
: "${IOS_APP_STORE_PROFILE_BASE64:?Missing IOS_APP_STORE_PROFILE_BASE64}"
: "${APPLE_TEAM_ID:?Missing APPLE_TEAM_ID}"
[ "$#" -gt 0 ] || { echo "No signing command supplied" >&2; exit 2; }

scratch="$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/tens-signing.XXXXXX")"
keychain="$scratch/signing.keychain-db"
installed_profiles=("")
original_keychains=("")
changed_search=0
cleanup() {
  if [ "$changed_search" = 1 ]; then
    security list-keychains -d user -s "${original_keychains[@]:1}" >/dev/null 2>&1 || true
  fi
  for profile_dest in "${installed_profiles[@]:1}"; do rm -f "$profile_dest"; done
  security delete-keychain "$keychain" >/dev/null 2>&1 || true
  rm -rf "$scratch"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

# Do not spread these values to subprocesses which do not need them.
p12_password="$IOS_DISTRIBUTION_P12_PASSWORD"
printf '%s' "$IOS_DISTRIBUTION_P12_BASE64" | base64 -D > "$scratch/identity.p12"
printf '%s' "$IOS_APP_STORE_PROFILE_BASE64" | base64 -D > "$scratch/profile.mobileprovision"
# Optional: the Apple Watch Min It app's own App Store profile. Without it the archive
# ships the iPhone app alone, exactly as before the watch app existed.
watch_profile=0
# Production never embeds the watch app, so a stale watch profile can't block it. The release
# workflow also passes the profile only to internal-only TestFlight runs.
if [ -n "${IOS_WATCH_APP_STORE_PROFILE_BASE64:-}" ] && [ "${TENS_RELEASE_PROFILE:-}" != production ]; then
  printf '%s' "$IOS_WATCH_APP_STORE_PROFILE_BASE64" | base64 -D > "$scratch/watch.mobileprovision"
  watch_profile=1
fi
unset IOS_DISTRIBUTION_P12_BASE64 IOS_DISTRIBUTION_P12_PASSWORD IOS_APP_STORE_PROFILE_BASE64 IOS_WATCH_APP_STORE_PROFILE_BASE64

# Prints a validated profile's UUID, certificate SHA-1, expiry and name, one per line.
read_profile() { # <profile.mobileprovision> <bundle id> <certificate output>
  security cms -D -i "$1" -o "$1.plist"
  python3 - "$1.plist" "$APPLE_TEAM_ID" "$3" "$2" <<'PY'
from datetime import datetime, timezone
from hashlib import sha1
import plistlib
import sys
from uuid import UUID

with open(sys.argv[1], "rb") as f:
    profile = plistlib.load(f)
team = sys.argv[2]
entitlements = profile["Entitlements"]
if (
    profile.get("TeamIdentifier") != [team]
    or entitlements.get("com.apple.developer.team-identifier") != team
    or entitlements.get("application-identifier") != f"{team}.{sys.argv[4]}"
    or entitlements.get("get-task-allow", False)
    or not entitlements.get("beta-reports-active")
    or "ProvisionedDevices" in profile
    or profile.get("ProvisionsAllDevices", False)
):
    sys.exit(f"Expected a TENS App Store distribution profile for {sys.argv[4]} and APPLE_TEAM_ID.")
certs = profile["DeveloperCertificates"]
if len(certs) != 1:
    sys.exit("Expected exactly one distribution certificate in the App Store profile.")
expiry = profile["ExpirationDate"].replace(tzinfo=timezone.utc)
today = datetime.now(timezone.utc)
if expiry <= today:
    sys.exit("The App Store provisioning profile has expired.")
with open(sys.argv[3], "wb") as f:
    f.write(certs[0])
print(str(UUID(profile["UUID"])).upper())
print(sha1(certs[0]).hexdigest().upper())
print(expiry.isoformat())
name = profile.get("Name", "")
if not isinstance(name, str) or not name.strip() or any(ord(c) < 32 or ord(c) == 127 for c in name):
    sys.exit("The App Store provisioning profile name is missing or invalid.")
print(name)
if (expiry - today).days <= 30:
    print(f"::warning::TENS App Store provisioning profile for {sys.argv[4]} expires within 30 days.", file=sys.stderr)
PY
}
profile_fields="$(read_profile "$scratch/profile.mobileprovision" com.mohanpednekar.tens "$scratch/cert.der")"
profile_uuid="$(printf '%s\n' "$profile_fields" | sed -n '1p')"
fingerprint="$(printf '%s\n' "$profile_fields" | sed -n '2p')"
expiry="$(printf '%s\n' "$profile_fields" | sed -n '3p')"
profile_name="$(printf '%s\n' "$profile_fields" | sed -n '4p')"
watch_uuid=""
watch_name=""
if [ "$watch_profile" = 1 ]; then
  watch_fields="$(read_profile "$scratch/watch.mobileprovision" com.mohanpednekar.tens.watchkitapp "$scratch/watch-cert.der")"
  watch_uuid="$(printf '%s\n' "$watch_fields" | sed -n '1p')"
  if [ "$(printf '%s\n' "$watch_fields" | sed -n '2p')" != "$fingerprint" ]; then
    echo "The watch App Store profile must use the same Apple Distribution certificate as the iPhone profile." >&2
    exit 1
  fi
  watch_name="$(printf '%s\n' "$watch_fields" | sed -n '4p')"
fi

if ! openssl x509 -inform DER -in "$scratch/cert.der" -noout -checkend 2592000 >/dev/null; then
  echo "::warning::TENS Apple Distribution certificate expires within 30 days."
fi
keychain_password="$(openssl rand -hex 32)"
security create-keychain -p "$keychain_password" "$keychain"
security set-keychain-settings -lut 7200 "$keychain"
security unlock-keychain -p "$keychain_password" "$keychain"
if ! security import "$scratch/identity.p12" -k "$keychain" -P "$p12_password" \
    -T /usr/bin/codesign -T /usr/bin/security >/dev/null 2>&1; then
  echo "Unable to import the TENS signing identity; check the PKCS#12 and its password." >&2
  exit 1
fi
unset p12_password
rm -f "$scratch/identity.p12"
security set-key-partition-list -S apple-tool:,apple:,codesign: -s \
  -k "$keychain_password" "$keychain" >/dev/null
unset keychain_password
identities="$(security find-identity -v -p codesigning "$keychain")"
if ! printf '%s\n' "$identities" | grep -Eq "^[[:space:]]*[0-9]+\)[[:space:]]+$fingerprint[[:space:]]+\"Apple Distribution:"; then
  echo "The App Store profile does not match a valid Apple Distribution identity in the PKCS#12." >&2
  exit 1
fi

search="$(security list-keychains -d user)"
while IFS= read -r entry; do
  [ -n "$entry" ] && original_keychains+=("$entry")
done < <(printf '%s\n' "$search" | sed -n 's/^[[:space:]]*"\(.*\)"[[:space:]]*$/\1/p')
# The workflow runs on a fresh hosted runner; leave the existing keychain order intact.
if [ "${#original_keychains[@]}" -gt 1 ]; then
  security list-keychains -d user -s "$keychain" "${original_keychains[@]:1}"
else
  security list-keychains -d user -s "$keychain"
fi
changed_search=1

# Xcode 16+ uses UserData; also populate the legacy cache for command-line tooling.
install_profile() { # <profile.mobileprovision> <uuid>
  for profile_dir in "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles" \
                     "$HOME/Library/MobileDevice/Provisioning Profiles"; do
    mkdir -p "$profile_dir"
    candidate="$profile_dir/$2.mobileprovision"
    if [ -e "$candidate" ]; then
      cmp -s "$1" "$candidate" || {
        echo "Another profile with the same UUID is already installed." >&2
        exit 1
      }
    else
      installed_profiles+=("$candidate")
      cp "$1" "$candidate"
    fi
  done
}
install_profile "$scratch/profile.mobileprovision" "$profile_uuid"
if [ "$watch_profile" = 1 ]; then
  install_profile "$scratch/watch.mobileprovision" "$watch_uuid"
  echo "Validated the Apple Watch app's distribution signing profile."
else
  echo "No Apple Watch App Store profile; this archive ships the iPhone app alone."
fi

echo "Validated TENS distribution signing profile (expires $expiry)."
export TENS_IOS_SIGNING_PROFILE_UUID="$profile_uuid"
export TENS_IOS_SIGNING_PROFILE_NAME="$profile_name"
export TENS_IOS_SIGNING_CERT_SHA1="$fingerprint"
export TENS_IOS_WATCH_SIGNING_PROFILE_NAME="$watch_name"
"$@"
