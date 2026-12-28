# Polymath for Android

The easiest way to get Polymath on a phone is to install it from [the site](https://ankitgupta1729.github.io/install/): it is free, needs no store, and is live today. This folder is for app stores that want an `.apk` file, such as Uptodown. It isn't on Google Play, because Google charges a fee to publish there.

It is a small app that opens [Polymath](https://ankitgupta1729.github.io/) full screen, using the phone's own browser engine (a Trusted Web Activity). The pages come from the site, so the app is always up to date: a new version is needed only for a new icon, name or setting, or a newer Android level.

| | |
|---|---|
| App ID | `io.github.ankitgupta1729.polymath` (can never change once people have it) |
| Runs on | Android 7 and later; built for Android 16 (API 36) |
| Permissions | Notifications, asked for only when someone turns on update alerts |
| Ads, tracking, purchases | None |

## 1. Make your key (once)

Phones accept an update only if it is signed with the same key as the first version. The key stays with you. It is never in this repository, which is public.

1. On your own computer, open Terminal (on Windows, Git Bash) in this folder and run `bash make-key.sh`. It makes a folder called `Polymath-key` in your home folder.
2. In this repository on GitHub, open **Settings → Secrets and variables → Actions → New repository secret**, and add two secrets. The names are the file names, and the values are what is inside the files:
   - `POLYMATH_UPLOAD_KEY`
   - `POLYMATH_KEY_PASSWORD`
3. Put the `Polymath-key` folder somewhere safe, such as a password manager or an encrypted drive. Don't email it or paste it into a chat.

GitHub hides secrets, even from you, and doesn't give them to pull requests from other people. Outside Google Play nobody can replace a lost key: people would have to uninstall the app and install a new one, so keep two copies of the folder.

## 2. Build the file

Open **Actions → Android app → Run workflow**. Give a version name (1.0.0) and a version code (1 the first time, then one higher each time). When it finishes, download **Polymath-app**. Upload the `.apk` file to the store. (The `.aab` file is only for Google Play.)

## 3. Link the app to the site

The app shows an address bar until the site says that it trusts the app. Put the fingerprint from the workflow's summary in `public/.well-known/assetlinks.json`, starting from `assetlinks.example.json`. Fingerprints are public, so this is safe to publish. The site's deploy workflow must keep files that start with a dot (`actions/upload-pages-artifact@v3` does).

## Testing

A push to the `android-app` branch builds a test copy and walks through it on an emulated Android phone (`test/emulator.sh`). The pictures and report land on the `android-test-results` branch.

The project layout is based on Google's [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) template (Apache License 2.0).
