# GUJCET 2027 Pro — Chapterwise Test Series & CBT Simulator (Group A)

Dedicated offline-ready software for **GUJCET 2027 (Group A: Physics, Chemistry & Mathematics)** across **Windows Desktop (`.exe`)**, **Android (Capacitor Native Project + Offline PWA)**, and **Web**.

## Included Content & Features
- **2,442 Verified MCQs across 37 Chapters (`66` MCQs per chapter):**
  - **Main Chapterwise Bank (`1,850` MCQs = `50` / chapter):** Self-made GUJCET 2027 + `460` `GUJCET PYQ Pattern` questions across Physics (`14` ch), Chemistry (`10` ch), and Mathematics (`13` ch).
  - **Exclusive Outside Bank (`592` MCQs = `16` / chapter):** Extra unseen questions combined with the Main Bank in **Custom Builder**.
- **Chapterwise Practice & Timed Exam Modes** (`+1 / -0.25` GUJCET marking, `90s/Q` pace).
- **Official Mock Simulator:** Full Group A (`120` Qs / `180` min), Paper 1 (`80` Qs / `120` min), Paper 2 (`40` Qs / `60` min), and 40-Q Subject Mocks.
- **Save & Pause / Resume:** Auto-saves progress mid-test and lets you resume anytime.
- **Post-Test Analytics:** Question-wise time & pace analysis (`90s/Q` target), Topic-wise breakdown (`✓`/`✗`/`○` chips), and Accuracy %.
- **Correction Notebook & Topics to Clear:** Automatically saves wrong questions and wrong/skipped topics; practice them directly and remove individually once cleared.
- **Low-End Device Optimizations:** Dynamic lazy-loading of question banks, KaTeX render cache, isolated CBT timer, list pagination, CSS `content-visibility: auto`, **Lite Mode** toggle, and JSON Backup Export/Restore to sync progress between PC and Android.

## Running on Windows Desktop (`.exe`)
- **Instant launch (recommended for low-end laptops):** `release\win-unpacked\GUJCET 2027 Pro.exe`
- **Single-file portable:** `release\GUJCET 2027 Pro 1.0.0.exe`
- **Dev mode:** Double-click `start-gujcet.bat` or run `npm run dev`.

## Running & Building for Android
### Option 1: Install Instantly as an Offline Android App (PWA — No Android Studio Needed)
1. Serve or host `dist/` over HTTPS (or open over local Wi-Fi on Android Chrome).
2. Tap **Chrome Menu (⋮) → Install App / Add to Home Screen**.
3. The Service Worker (`public/sw.js`) caches the app shell, question chunks, and KaTeX math fonts for **100% offline use** on low-end Android phones.

### Option 2: Compile Native Android `.apk` (Capacitor Project in `android/`)
Requires **JDK 17+** and **Android SDK / Android Studio** (not installed on this build machine):
```bash
npm run android:sync
npx cap open android
```
Then in Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)** (or run `./gradlew assembleRelease` inside `android/`).
