const { contextBridge, ipcRenderer } = require('electron');

// Errors cross IPC with a technical prefix: keep only the part written for people.
async function invoke(channel, ...args) {
  try {
    return await ipcRenderer.invoke(channel, ...args);
  } catch (error) {
    throw new Error(error.message.replace(/^Error invoking remote method '[^']+': (Error: )?/, ''));
  }
}

contextBridge.exposeInMainWorld('desktopApp', {
  youtube: {
    capturesAudio: true,
    show: (area) => invoke('youtube:show', area),
    hide: () => invoke('youtube:hide'),
    navigate: (url) => invoke('youtube:navigate', url),
    back: () => invoke('youtube:back'),
    command: (name, value) => invoke('youtube:command', name, value),
  },
  downloads: {
    status: () => invoke('downloads:status'),
    pickFolder: () => invoke('downloads:pick-folder'),
    pickTool: () => invoke('downloads:pick-tool'),
    list: () => invoke('downloads:list'),
    read: (id) => invoke('downloads:read', id),
    download: (url) => invoke('downloads:download', url),
    onProgress: (listener) => {
      ipcRenderer.on('downloads:progress', (event, percent) => listener(percent));
    },
  },
});
