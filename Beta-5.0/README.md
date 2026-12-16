# Parametric EQ Beta 3.0

Beta 3 adds saved custom EQ presets, per-band power switches and level meters, ZIP audio import, broader codec handling, and responsive layouts for desktop, tablet, and phone.

## Audio files

The library accepts MP4, WAV, AIFF, PCM, FLAC, ALAC, AAC, and Ogg Vorbis files. AIFF, ALAC, and raw PCM are converted locally to WAV with FFmpeg WebAssembly; M4A/MP4 files also use this fallback if the system player cannot decode them. The FFmpeg core is bundled for offline use.

Raw PCM has no header, so select its sample rate, channel count, and encoding before import. ZIP import extracts supported audio entries. Password-protected and multi-volume ZIP archives are not supported.

## Build

Install Node.js 20 or newer, then run `npm install` in this folder.

- Android debug APK: `npm run android:debug`
- Windows portable app: `npm run dist:win`

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. The Windows executable is `dist/portable-3.0/Parametric EQ.exe`; keep it with the other files in `dist/portable-3.0` because it uses the bundled Electron runtime.

## Updating Beta 2

Beta 3 keeps the IndexedDB database name `parametric-eq-library`, adds the custom preset store without deleting existing stores, and retains Android application ID `com.tunombre.parametriceq`. Android app data is retained when the update uses the same application ID and signing certificate as the installed Beta 2 app. The generated APK is a debug build signed with the local debug key; a release update must be signed with the same release key as the installed release.

Web data is scoped to its browser origin. The Windows build uses a stable `eqapp://app` origin across app updates. Browser-based data does not automatically transfer between different origins or platforms.