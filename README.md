# Mind Atlas v0.1

Learn history and philosophy, 10 minutes a day. Offline Android app (Capacitor).

## What's inside
- **Today**: 7-day "Start here" path (Egypt → Persia → Rome → China → Caliphates → Mongols → British Empire), reviews, thinker of the day, question of the day.
- **Atlas**: world map from 3000 BC to 2010 (49 snapshots), time slider, play animation, tap any territory, highlight an empire, events of each period.
- **Library**: 11 thinkers (Socrates to Camus, with Dostoevsky, Nietzsche, Kierkegaard…), ideas, works, links between them, quizzes.
- **Me**: streak, XP, mastery per empire and thinker, journal.
- Spaced repetition: every quiz card comes back at growing intervals (1, 3, 7… days).

## Get the APK — easiest way (no install on your computer)
1. Create a free account on github.com and a new **private** repository.
2. Upload all files of this folder (keep the `.github` folder — it may be hidden; on a phone, upload from a computer if possible).
3. Open the **Actions** tab: the "Build APK" job runs automatically (about 5–8 minutes).
4. Open the finished run → **Artifacts** → download `MindAtlas-apk` (a zip containing `app-debug.apk`).
5. On your Android phone, open the APK and allow "install unknown apps" when asked.

## Or build on a computer
Install Node 22, JDK 21 and Android Studio, then:
```
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`

## Edit content
All lessons, thinkers, quizzes and events are in `www/content.js`. After editing, rebuild.

## Credits
Historical borders: *historical-basemaps* by André Ourednik, GPL-3.0 (borders are approximate). Coastlines: Natural Earth via world-atlas. Because the map data is GPL-3.0, keep this app GPL-compatible if you ever distribute it publicly.

## Narration with Dia (free)
1. Open `tools/Dia_narration_Colab.ipynb` in Google Colab:
   https://colab.research.google.com/github/SanyMr/mind-atlas/blob/main/tools/Dia_narration_Colab.ipynb
2. Runtime → Change runtime type → T4 GPU, then run the cells in order.
3. It records one MP3 per paragraph into `www/audio/<story>/en/` and pushes them; GitHub rebuilds the APK.
The app plays these files when you press Listen and falls back to the phone voice when a file is missing (and for French).
If you change story texts, run `node tools/make_manifest.js` to refresh `narration/manifest.json`.
