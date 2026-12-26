# Tjwaal mobile app: design prototype

Clickable prototype of the Tjwaal travel app: hotels, flights, packages, cruises and visas, in English and Arabic. Prices, ratings, schedules and bookings are samples. No real booking, payment or sign-in happens.

## Updating the design on phones

Install the APK once. After that:

1. Change the design in `src/`.
2. In `design.json`, raise `version` and write a short note. People see both in the app.
3. Push to `main`. GitHub Actions rebuilds `release/`.
4. Open the app. It shows **New design available**. You can also check from **Profile > App updates**.

GitHub can take about five minutes to serve a new file. If a download is damaged the app keeps its current design, and a design that fails to start twice is removed.

A new APK is needed only when something in `android/` changes, such as the app icon, name or permissions.

## Build it yourself

```
npm install
pip install -r requirements.txt
python3 build.py             # www/index.html and dist/iphone-preview.html
python3 tools/release.py     # the same, plus release/ for phones
```

APK (Linux with `aapt`, `zipalign`, `apksigner`, `dalvik-exchange` and a JDK):

```
KEYSTORE=/path/to/key.jks KEYSTORE_PASS=... android/build_apk.sh
```

The signing key is not in this repo. Android accepts a new APK over the installed one only if it has the same key, so keep it safe.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/app1.js`, `app2.js`, `app3.js` | Screens and behaviour |
| `src/base.js`, `src/data3.js` | Cities, hotels, airports, offers |
| `src/app.css`, `src/v4.css` | Styles. Later rules in `v4.css` win |
| `theme.py` | The coral theme, applied during the build |
| `src/update.js` | Update screens inside the app |
| `icons3d/` | 3D tab icons: rendered frames and the Blender script |
| `android/` | Android shell and the updater |
| `release/` | What phones download. Generated, so don't edit by hand |
| `tests/` | Browser tests (Playwright) and the updater test |
