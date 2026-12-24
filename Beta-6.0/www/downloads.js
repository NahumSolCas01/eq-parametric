// Downloads folder (Beta 6.0). The app hands a video link to a downloader (Seal on
// Android, yt-dlp on Windows) and adds the audio files that appear in the chosen
// folder to the library.

const SYNC_EXTENSIONS = /\.(mp3|m4a|aac|opus|ogg|oga|flac|wav)$/i;
const FORGOTTEN_DOWNLOADS_KEY = 'eq-forgotten-downloads';

const downloadsHint = document.getElementById('downloadsHint');
const downloadsFolder = document.getElementById('downloadsFolder');
const downloadsTool = document.getElementById('downloadsTool');
const downloadsPickFolder = document.getElementById('downloadsPickFolder');
const downloadsPickTool = document.getElementById('downloadsPickTool');
const downloadsSync = document.getElementById('downloadsSync');
const downloadsStatus = document.getElementById('downloadsStatus');

const downloads = { bridge: null, folder: null, downloader: false, syncing: false, busy: false };

function getDownloadsBridge() {
  if (window.desktopApp) {
    return window.desktopApp.downloads;
  }
  const plugin = window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.Downloads : null;
  return plugin && {
    status: () => plugin.status(),
    pickFolder: () => plugin.pickFolder(),
    download: (url) => plugin.download({ url }),
    list: async () => (await plugin.list()).files,
    read: async (id) => {
      const { path } = await plugin.read({ id });
      try {
        const response = await fetch(window.Capacitor.convertFileSrc(path), { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`The file could not be read (${response.status}).`);
        }
        return await response.arrayBuffer();
      } finally {
        await plugin.release();
      }
    },
  };
}

function getDownloadKey(file) {
  return `download:${file.name}|${file.size}`;
}

function getForgottenDownloads() {
  try {
    return JSON.parse(localStorage.getItem(FORGOTTEN_DOWNLOADS_KEY)) || [];
  } catch {
    return [];
  }
}

// A song removed from the library stays out, even if its file is still in the folder.
function forgetDownload(track) {
  if (track.sourceKey.startsWith('download:')) {
    localStorage.setItem(FORGOTTEN_DOWNLOADS_KEY, JSON.stringify([...getForgottenDownloads(), track.sourceKey]));
  }
}

function showDownloadsStatus({ folder, downloader }) {
  downloads.folder = folder || null;
  downloads.downloader = Boolean(downloader);
  const toolName = window.desktopApp ? 'yt-dlp' : 'Seal';
  downloadsFolder.textContent = downloads.folder || 'Not chosen';
  downloadsTool.textContent = `${toolName}: ${downloads.downloader ? 'ready' : 'not found'}`;
  downloadsPickFolder.textContent = downloads.folder ? 'Change folder' : 'Choose folder';
  downloadsSync.disabled = !downloads.folder;
  updateDownloadButton();
}

function updateDownloadButton() {
  youtubeDownload.disabled = !downloads.bridge || downloads.busy || !youtube.page.isVideo;
}

async function syncDownloads() {
  if (!downloads.bridge || !downloads.folder || downloads.syncing || !state.database) {
    return;
  }
  downloads.syncing = true;
  try {
    const known = new Set([...state.library.map((track) => track.sourceKey), ...getForgottenDownloads()]);
    // Files changed a moment ago may still be downloading: the next check takes them.
    const files = (await downloads.bridge.list()).filter((file) => (
      SYNC_EXTENSIONS.test(file.name)
        && file.size > 0
        && Date.now() - file.lastModified > 3000
        && !known.has(getDownloadKey(file))
    ));
    let added = 0;
    for (const item of files) {
      try {
        const file = new File([await downloads.bridge.read(item.id)], item.name, { lastModified: item.lastModified });
        const details = await readTrackDetails(file, file);
        const before = state.library.length;
        await saveTrack(createTrackRecord(file, {
          ...details,
          sourceKey: getDownloadKey(item),
          album: details.tags.album || 'DOWNLOADS',
        }));
        added += state.library.length - before;
      } catch (error) {
        console.error(`Unable to add ${item.name}:`, error);
      }
    }
    if (added) {
      renderLibrary();
      setLibraryStatus(`${countLabel(added, 'new song')} added from your downloads folder.`);
    }
    downloadsStatus.textContent = added ? `${countLabel(added, 'new song')} added.` : 'The library is up to date.';
  } catch (error) {
    downloadsStatus.textContent = `The downloads folder could not be read: ${error.message}`;
  } finally {
    downloads.syncing = false;
  }
}

function showDownloadMessage(message) {
  youtube.downloadMessage = message;
  youtubeStatus.textContent = message;
}

async function downloadCurrentVideo() {
  if (!downloads.downloader || !downloads.folder) {
    setView('settings');
    downloadsStatus.textContent = 'Finish these two steps to download audio.';
    downloadsFolder.closest('.settings-card').scrollIntoView({ block: 'center' });
    return;
  }
  downloads.busy = true;
  updateDownloadButton();
  showDownloadMessage(window.desktopApp ? 'Starting the download\u2026' : 'Continue in Seal. The song is added when you come back.');
  try {
    await downloads.bridge.download(youtube.page.url);
    if (window.desktopApp) {
      // The file is complete, but wait for the check that skips files still changing.
      await new Promise((resolve) => {
        setTimeout(resolve, 3500);
      });
      await syncDownloads();
      showDownloadMessage('The audio is in your library.');
    }
  } catch (error) {
    showDownloadMessage(`The download failed: ${error.message}`);
  } finally {
    downloads.busy = false;
    updateDownloadButton();
    setTimeout(() => showDownloadMessage(''), 8000);
  }
}

async function setupDownloads() {
  downloads.bridge = getDownloadsBridge();
  if (!downloads.bridge) {
    downloadsHint.textContent = 'Available in the Windows and Android apps.';
    downloadsPickFolder.disabled = true;
    downloadsSync.disabled = true;
    return;
  }

  downloadsHint.textContent = window.desktopApp
    ? 'New audio files in this folder are added to your library. The Download audio button in YouTube uses yt-dlp, a separate free program: get yt-dlp.exe and choose it here. Only download what you have permission to keep.'
    : 'New audio files in this folder are added to your library. The Download audio button in YouTube opens Seal, a separate free app: install it, turn on its audio extraction, and choose here the folder where it saves the audio (Download/Seal). Only download what you have permission to keep.';
  downloadsPickTool.hidden = !downloads.bridge.pickTool;

  const refresh = async (action) => {
    try {
      showDownloadsStatus(await action());
      await syncDownloads();
    } catch (error) {
      downloadsStatus.textContent = error.message;
    }
  };
  downloadsPickFolder.addEventListener('click', () => refresh(downloads.bridge.pickFolder));
  downloadsPickTool.addEventListener('click', () => refresh(downloads.bridge.pickTool));
  downloadsSync.addEventListener('click', () => refresh(downloads.bridge.status));
  downloads.bridge.onProgress?.((percent) => showDownloadMessage(`Downloading\u2026 ${Math.round(percent)}%`));
  // Coming back from Seal, or from any other downloader.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      refresh(downloads.bridge.status);
    }
  });
  window.addEventListener('focus', () => syncDownloads());
  await refresh(downloads.bridge.status);
}
