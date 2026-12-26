#!/bin/bash
# Builds the Android app without Gradle.
#   android/build.sh out.apk     (VERSION_CODE must go up with every copy given out; DEBUG=1 lets a computer look inside, for testing)
# Needs: ANDROID_BT (a build-tools folder), ANDROID_JAR (android.jar of API 35), a JDK, and a signing key that is kept
# outside this repository: APK_KEYSTORE (a .p12 file) and APK_KEYPASS_FILE (a file holding its password).
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); root=$(dirname "$here"); out=$(realpath -m "$1"); tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
export JAVA_TOOL_OPTIONS=
code=${VERSION_CODE:-1} name=${VERSION_NAME:-1.0}
mkdir -p "$tmp/assets/www" "$tmp/classes" "$tmp/dex"
cp -r "$root/index.html" "$root/css" "$root/js" "$root/fonts" "$tmp/assets/www/"
"$ANDROID_BT/aapt2" compile --dir "$here/res" -o "$tmp/res.zip"
"$ANDROID_BT/aapt2" link -I "$ANDROID_JAR" --manifest "$here/AndroidManifest.xml" -A "$tmp/assets" --min-sdk-version 26 --target-sdk-version 35 --version-code "$code" --version-name "$name" ${DEBUG:+--debug-mode} -o "$tmp/a.apk" "$tmp/res.zip"
javac -nowarn -Xlint:-options -source 8 -target 8 -classpath "$ANDROID_JAR" -d "$tmp/classes" $(find "$here/java" -name '*.java')
"$ANDROID_BT/d8" --release --lib "$ANDROID_JAR" --min-api 26 --output "$tmp/dex" $(find "$tmp/classes" -name '*.class')
(cd "$tmp/dex" && zip -q "$tmp/a.apk" classes.dex)
"$ANDROID_BT/zipalign" -f -p 4 "$tmp/a.apk" "$tmp/b.apk"
"$ANDROID_BT/apksigner" sign --ks "$APK_KEYSTORE" --ks-type PKCS12 --ks-pass "file:$APK_KEYPASS_FILE" --out "$out" "$tmp/b.apk"
rm -f "$out.idsig"; ls -l "$out"
