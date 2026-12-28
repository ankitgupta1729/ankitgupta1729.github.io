#!/usr/bin/env bash
# Installs the test copy on an emulated phone and walks through it, saving a picture at each step in out/.
set -u
ROOT=$PWD; OUT=$ROOT/out; mkdir -p "$OUT"; LOG=$OUT/report.txt; : > "$LOG"
PKG=io.github.ankitgupta1729.polymath; SITE=https://ankitgupta1729.github.io
API=${API:-36}; IMG="system-images;android-$API;google_apis;x86_64"
SDK=$ANDROID_HOME; export PATH=$SDK/platform-tools:$SDK/emulator:$SDK/cmdline-tools/latest/bin:$PATH
say() { echo "$*" | tee -a "$LOG"; }
sdkmanager --install platform-tools emulator "$IMG" < /dev/null > /tmp/sdk.log 2>&1 || { tail -5 /tmp/sdk.log | tee -a "$LOG"; exit 1; }
export ANDROID_AVD_HOME=$HOME/.android/avd; mkdir -p "$ANDROID_AVD_HOME" # avdmanager and the emulator otherwise look in different folders
echo no | avdmanager create avd -n p -k "$IMG" -d pixel_6 -f > /dev/null
emulator -avd p -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -memory 4096 -cores 4 > /tmp/emu.log 2>&1 &
timeout 120 adb wait-for-device || { say "The emulated phone didn't start"; tail -20 /tmp/emu.log | tee -a "$LOG"; exit 1; }
for i in $(seq 60); do [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = 1 ] && break; sleep 4; done
adb root > /dev/null; sleep 4; timeout 60 adb wait-for-device || exit 1
say "Android $(adb shell getprop ro.build.version.release), browser: $(adb shell dumpsys package com.android.chrome | grep -m1 versionName | tr -d ' \r')"
adb shell settings put global window_animation_scale 0; adb shell settings put global transition_animation_scale 0
# The live site can't vouch for a test copy, so this test tells Chrome to skip that one check, and its welcome screens.
echo "chrome --disable-fre --no-default-browser-check --no-first-run --disable-digital-asset-link-verification-for-url=$SITE" > /tmp/cl
adb push /tmp/cl /data/local/tmp/chrome-command-line > /dev/null; adb shell chmod 644 /data/local/tmp/chrome-command-line
adb shell am set-debug-app --persistent com.android.chrome
adb shell pm grant com.android.chrome android.permission.POST_NOTIFICATIONS 2>/dev/null
adb shell settings put global sysui_demo_allowed 1
demo() { adb shell am broadcast -a com.android.systemui.demo -e command "$@" > /dev/null; }
clean() { demo enter; demo clock -e hhmm 0900; demo battery -e level 100 -e plugged false; demo network -e wifi show -e level 4 -e mobile show -e datatype none -e level 4; demo notifications -e visible false; }
adb install -r "$ROOT"/android/app/build/outputs/apk/debug/app-debug.apk | tee -a "$LOG"
shot() { adb exec-out screencap -p > "$OUT/$1.png"; }
top() { adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' | tr -d '\r'; }
open() { timeout 40 adb shell am start -W -a android.intent.action.VIEW -d "'$SITE/$1'" $PKG > /dev/null; sleep "${2:-12}"; }
bar() { timeout 30 adb shell uiautomator dump /sdcard/u.xml > /dev/null 2>&1; adb shell cat /sdcard/u.xml > /tmp/u.xml; if grep -qE 'resource-id="com.android.chrome:id/(url_bar|title_url_container|custom_tabs_)' /tmp/u.xml; then echo "address bar SHOWN"; else echo "full screen"; fi; }
clean; adb logcat -c
adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1; sleep 2; shot 00-splash; sleep 25
shot 01-first-open; say "First open: $(bar) | $(top)"
[ "$(bar)" = "full screen" ] || { cp /tmp/u.xml "$OUT/first-open.xml"; }
n=2; for p in "exams/" "3d/" "lessons/" "mock-tests/" "pyq/" "assistant/" "chat/" "news/" "notebook/" "flashcards/" "code/" "install/" "privacy/"; do
  open "$p"; f=$(printf %02d $n)-$(echo "$p" | tr -d /); shot "$f"; say "$p: $(bar) | $(top | grep -oE '[a-z.]+/[A-Za-z.]+' | head -1)"; n=$((n+1)); done
open "3d/heart/" 20; shot 20-model
adb shell input keyevent BACK; sleep 3; shot 21-after-back; say "After Back: $(top)"
adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1; open "" 10; shot 22-sideways; adb shell settings put system user_rotation 0
adb shell cmd uimode night yes; open "" 10; shot 23-dark; adb shell cmd uimode night no
adb shell svc wifi disable; adb shell svc data disable; sleep 4
open "" 10; shot 24-offline-home; open "glossary/" 10; shot 25-offline-new-page; adb shell svc wifi enable; adb shell svc data enable; sleep 8
adb shell input keyevent HOME; sleep 2; shot 26-home-screen
say "Shortcuts: $(adb shell dumpsys shortcut $PKG 2>/dev/null | grep -cE 'ShortcutInfo')"
adb shell am start -a android.intent.action.MAIN -c android.intent.category.HOME > /dev/null
say "Memory: $(adb shell dumpsys meminfo $PKG | grep -m1 'TOTAL PSS' | tr -s ' ')"
adb logcat -d > /tmp/log.txt; say "Crashes: $(grep -cE "FATAL EXCEPTION|ANR in ($PKG|com.android.chrome)" /tmp/log.txt)"; grep -A12 "FATAL EXCEPTION" /tmp/log.txt | head -60 >> "$LOG"; grep -iE "TWA|digital.?asset|OriginVerifier" /tmp/log.txt | head -20 > "$OUT/verify.txt"
# Pictures for the store listing: a phone (9:16), a 7-inch tablet and a 10-inch tablet
if [ -f "$ROOT/android/store/shots.txt" ]; then
  for d in "phone 1080x1920 420" "tablet7 1200x2132 300" "tablet10 1600x2844 320"; do set -- $d
    adb shell wm size "$2"; adb shell wm density "$3"; sleep 3; clean; i=1; mkdir -p "$OUT/store"
    while read -r path down wait; do [ -z "$path" ] && continue; open "${path#/}" "${wait:-12}" < /dev/null
      for s in $(seq "${down:-0}"); do adb shell input swipe 500 1500 500 700 600 < /dev/null; sleep 1; done; sleep 2
      adb exec-out screencap -p < /dev/null > "$OUT/store/$1-$i.png"; i=$((i+1)); done < "$ROOT/android/store/shots.txt"
  done; adb shell wm size reset; adb shell wm density reset
fi
adb emu kill > /dev/null; exit 0
