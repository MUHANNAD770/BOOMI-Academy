#!/bin/bash
# يبني تطبيق أندرويد (APK) يفتح الموقع في نافذة كاملة.
# المتطلبات (أوبونتو): apt-get install android-sdk-platform-23 android-sdk-build-tools apksigner zipalign dalvik-exchange openjdk
# الاستعمال: KS=مسار/boomi.keystore KS_PASS=كلمة_السر ./android/build.sh   → android/bin/hurufi.apk
# مفتاح التوقيع لا يُحفظ في المستودع. ويجب استعمال المفتاح نفسه في كل إصدار جديد، وإلا فلن يُحدَّث التطبيق المثبّت فوق القديم.
set -e
cd "$(dirname "$0")"
J=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf gen obj bin && mkdir -p gen obj bin
aapt package -f -m -J gen -M AndroidManifest.xml -S res -I $J -F bin/app.unsigned.apk
# stubs/: أصناف من أندرويد أحدث للتجميع فقط (لا تدخل التطبيق)
rm -rf stubs-obj && mkdir -p stubs-obj && javac -source 8 -target 8 -nowarn -bootclasspath $J -d stubs-obj $(find stubs -name '*.java')
javac -source 8 -target 8 -nowarn -bootclasspath $J -cp stubs-obj -d obj gen/com/boomiacademy/app/R.java src/com/boomiacademy/app/MainActivity.java
rm -rf stubs-obj
dalvik-exchange --dex --output=bin/classes.dex obj
(cd bin && aapt add app.unsigned.apk classes.dex >/dev/null && zipalign -f 4 app.unsigned.apk app.aligned.apk)
apksigner sign --ks "$KS" --ks-key-alias boomi --ks-pass pass:"$KS_PASS" --key-pass pass:"$KS_PASS" --out bin/hurufi.apk bin/app.aligned.apk
apksigner verify bin/hurufi.apk && echo "android/bin/hurufi.apk"
