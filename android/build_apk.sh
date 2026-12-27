#!/bin/bash
# Builds dist/Tjwaal Preview <version>.apk. Needs: aapt, zipalign, apksigner, dalvik-exchange, a JDK and android-23 platform.
# Signing: KEYSTORE=/path/to/key.jks KEYSTORE_PASS=... (the key is not in this repo; updates to an installed app need the same key)
set -e; cd "$(dirname "$0")"; J=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
: "${KEYSTORE:?set KEYSTORE to your signing key}" "${KEYSTORE_PASS:?set KEYSTORE_PASS}"; export KEYSTORE_PASS
[ -f ../www/version.json ] || { echo "Run: python3 tools/release.py"; exit 1; }
V=$(grep -o 'versionName="[^"]*"' AndroidManifest.xml | cut -d'"' -f2); mkdir -p o/c o/d ../dist; OUT="../dist/Tjwaal Preview $V.apk"
mkdir -p o/g; aapt package -f -m -J o/g -M AndroidManifest.xml -S res -I "$J" --min-sdk-version 24 --target-sdk-version 34
javac -nowarn -source 8 -target 8 -bootclasspath "$J" -d o/c java/com/tjwaal/prototype/*.java o/g/com/tjwaal/preview/R.java 2>&1 | grep -vE "warning|Picked|Note" || true
dalvik-exchange --dex --output=o/d/classes.dex o/c
aapt package -f -M AndroidManifest.xml -S res -A ../www -I "$J" --min-sdk-version 24 --target-sdk-version 34 -0 jpg -0 woff2 -F o/u.apk
(cd o/d && aapt add ../u.apk classes.dex >/dev/null)
zipalign -f 4 o/u.apk o/a.apk
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYSTORE_PASS --out "$OUT" o/a.apk
apksigner verify --min-sdk-version 24 "$OUT" && echo "$OUT"
