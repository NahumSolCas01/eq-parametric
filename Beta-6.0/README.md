# Parametric EQ Beta 6.0

Beta 6 redesigns the library, fixes the Android media notification, plays YouTube through the equalizer, and adds downloaded audio to the library.

## What changed

- **Loop buttons in the notification.** The active one is a filled green circle and the inactive one is dimmed. Only one can be on at a time. Android 13 and newer may replace the green with the color of the media card; the filled circle still shows which one is on.
- **Time in the notification.** The length and position of the song now reach Android. Android decides where the numbers appear: some phones only show them while the bar is being dragged.
- **Library.** Home, playlists, albums, artists and songs, with search, covers and a player that stays on screen. Titles, artists, albums and covers are read from the files.
- **YouTube.** A tab with the YouTube site. Its sound goes through the equalizer and the master volume. On Windows the meters and lights follow it too; on Android they do not. On Android, YouTube pauses when the app leaves the screen.
- **Downloads.** New audio files in a folder you choose are added to the library.

## Downloads

Only download what you have permission to keep.

- **Android:** install [Seal](https://github.com/JunkFood02/Seal), turn on its audio extraction, then choose its folder (normally `Download/Seal`) in Settings > Downloads folder. "Download audio" in the YouTube tab sends the video to Seal.
- **Windows:** get `yt-dlp.exe` from [yt-dlp](https://github.com/yt-dlp/yt-dlp/releases), then choose it and a folder in Settings > Downloads folder.

Seal and yt-dlp are separate programs and are not included. Seal is licensed under GPL-3.0, and both need frequent updates to keep working with YouTube.

## Audio files

The library accepts MP4, WAV, AIFF, PCM, FLAC, ALAC, AAC, MP3, Opus and Ogg Vorbis files. AIFF, ALAC and raw PCM are converted locally to WAV with FFmpeg WebAssembly, which is bundled for offline use.

Raw PCM has no header, so select its sample rate, channel count and encoding before import. ZIP import extracts supported audio entries. Password-protected and multi-volume ZIP archives are not supported.

## Build

Install Node.js 20 or newer, then run `npm install` in this folder. Run `npm run sync:web` after changing a web file: it updates `www/`, which the Android app uses.

- Android debug APK: `npm run android:debug`
- Windows portable app: `npm run dist:win`
- Desktop app without packaging it: `npm start`

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. The Windows executable is `dist/portable-6.0/Parametric EQ.exe`; keep it with the other files in that folder.

To package the Windows app on another system, set `ELECTRON_WIN_DIST` to an unpacked `electron-v35.7.5-win32-x64` folder.

## Updating an earlier version

The database name, the Android application ID (`com.tunombre.parametriceq`) and the Windows origin (`eqapp://app`) have not changed, so the library and presets are kept.

Android only installs an update signed with the same key as the installed app. If it reports a conflict, build the APK on the computer that built the earlier version. Uninstalling also allows the installation, but deletes the library stored in the app.
