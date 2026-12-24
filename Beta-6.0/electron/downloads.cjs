const { app, dialog } = require('electron');
const { spawn } = require('node:child_process');
const path = require('node:path');
const { readdir, readFile, stat, writeFile } = require('node:fs/promises');
const { existsSync } = require('node:fs');

const settingsFile = () => path.join(app.getPath('userData'), 'downloads.json');
const MAX_FILES = 5000;

async function loadSettings() {
  try {
    return JSON.parse(await readFile(settingsFile(), 'utf8'));
  } catch {
    return {};
  }
}

async function updateSettings(changes) {
  const settings = { ...await loadSettings(), ...changes };
  await writeFile(settingsFile(), JSON.stringify(settings, null, 2));
}

function isVideoAddress(address) {
  try {
    const url = new URL(address);
    return url.protocol === 'https:' && /(^|\.)(youtube\.com|youtu\.be)$/.test(url.hostname);
  } catch {
    return false;
  }
}

function setupDownloads(window, handle) {
  const getStatus = async () => {
    const { folder, tool } = await loadSettings();
    return {
      folder: folder && existsSync(folder) ? folder : null,
      downloader: Boolean(tool && existsSync(tool)),
    };
  };

  const pick = async (key, options) => {
    const { canceled, filePaths } = await dialog.showOpenDialog(window, options);
    if (!canceled && filePaths[0]) {
      await updateSettings({ [key]: filePaths[0] });
    }
    return getStatus();
  };

  handle('downloads:status', getStatus);
  handle('downloads:pick-folder', () => pick('folder', {
    title: 'Choose your downloads folder',
    defaultPath: app.getPath('music'),
    properties: ['openDirectory', 'createDirectory'],
  }));
  handle('downloads:pick-tool', () => pick('tool', {
    title: 'Choose yt-dlp',
    properties: ['openFile'],
    filters: process.platform === 'win32' ? [{ name: 'yt-dlp', extensions: ['exe'] }] : [],
  }));

  handle('downloads:list', async () => {
    const { folder } = await getStatus();
    if (!folder) {
      return [];
    }
    const entries = await readdir(folder, { recursive: true, withFileTypes: true });
    const files = entries.filter((entry) => entry.isFile()).slice(0, MAX_FILES);
    return Promise.all(files.map(async (entry) => {
      const filePath = path.join(entry.parentPath, entry.name);
      const { size, mtimeMs } = await stat(filePath);
      return { id: path.relative(folder, filePath), name: entry.name, size, lastModified: Math.round(mtimeMs) };
    }));
  });

  handle('downloads:read', async (id) => {
    const { folder } = await getStatus();
    const filePath = folder && path.resolve(folder, String(id));
    if (!filePath || !filePath.startsWith(path.resolve(folder) + path.sep)) {
      throw new Error('That file is outside the downloads folder.');
    }
    return readFile(filePath);
  });

  handle('downloads:download', async (address) => {
    const { folder, tool } = await loadSettings();
    if (!folder || !tool) {
      throw new Error('Choose the folder and yt-dlp first.');
    }
    if (!isVideoAddress(address)) {
      throw new Error('Open a YouTube video first.');
    }
    // M4A needs no conversion, so yt-dlp works on its own, without FFmpeg.
    const child = spawn(tool, [
      '--no-playlist',
      '--no-mtime',
      '--newline',
      '--format', 'bestaudio[ext=m4a]/bestaudio[ext=mp3]',
      '--output', path.join(folder, '%(title)s.%(ext)s'),
      '--',
      address,
    ], { windowsHide: true });

    await new Promise((resolve, reject) => {
      let lastError = '';
      child.stdout.on('data', (data) => {
        const progress = [...String(data).matchAll(/\[download\]\s+([\d.]+)%/g)].pop();
        if (progress && !window.isDestroyed()) {
          window.webContents.send('downloads:progress', Number(progress[1]));
        }
      });
      child.stderr.on('data', (data) => {
        lastError = String(data).trim().split('\n').pop() || lastError;
      });
      child.on('error', reject);
      child.on('close', (code) => {
        if (code === 0) {
          resolve();
        } else {
          reject(new Error(lastError || `yt-dlp ended with code ${code}.`));
        }
      });
    });
  });
}

module.exports = { setupDownloads };
