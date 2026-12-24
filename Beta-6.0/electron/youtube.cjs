const { app, shell, WebContentsView } = require('electron');
const path = require('node:path');
const { readFileSync } = require('node:fs');

const HOME = (!app.isPackaged && process.env.PEQ_YOUTUBE_URL) || 'https://www.youtube.com/';
const COMMANDS = new Set(['state', 'play', 'pause', 'seek']);
const pageScript = readFileSync(path.join(__dirname, '..', 'yt-page.js'), 'utf8');

function isAllowed(address) {
  let url;
  try {
    url = new URL(address);
  } catch {
    return false;
  }
  if (HOME.startsWith(url.origin)) {
    return true;
  }
  return url.protocol === 'https:' && (
    /(^|\.)youtube\.com$/.test(url.hostname)
    || ['youtu.be', 'consent.google.com', 'accounts.google.com'].includes(url.hostname)
  );
}

function openOutside(address) {
  if (address.startsWith('https://')) {
    shell.openExternal(address);
  }
}

// YouTube runs in its own view and session, without access to the app or to Node.
function setupYouTube(window, handle) {
  let view = null;
  let area = null;
  let fullscreen = false;

  const place = () => {
    if (!view || !area) {
      return;
    }
    const { width, height } = window.getContentBounds();
    view.setBounds(fullscreen ? { x: 0, y: 0, width, height } : area);
  };

  const ensureView = () => {
    if (view) {
      return view;
    }
    view = new WebContentsView({
      webPreferences: {
        partition: 'persist:youtube',
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        backgroundThrottling: false,
      },
    });
    const { webContents } = view;
    webContents.session.setPermissionRequestHandler((contents, permission, callback) => {
      callback(permission === 'fullscreen');
    });
    webContents.on('will-navigate', (event) => {
      if (!isAllowed(event.url)) {
        event.preventDefault();
        openOutside(event.url);
      }
    });
    webContents.setWindowOpenHandler(({ url }) => {
      if (isAllowed(url)) {
        webContents.loadURL(url);
      } else {
        openOutside(url);
      }
      return { action: 'deny' };
    });
    // getDisplayMedia() needs a user gesture in the app's page; the click happened in
    // the YouTube view, so it is passed on when a video starts.
    webContents.on('media-started-playing', () => {
      window.webContents.executeJavaScript('connectYouTubeAudio()', true).catch(() => {});
    });
    webContents.on('enter-html-full-screen', () => {
      fullscreen = true;
      window.setFullScreen(true);
      place();
    });
    webContents.on('leave-html-full-screen', () => {
      fullscreen = false;
      window.setFullScreen(false);
      place();
    });
    window.contentView.addChildView(view);
    webContents.loadURL(HOME).catch(() => {});
    return view;
  };

  window.on('resize', place);

  window.webContents.session.setDisplayMediaRequestHandler((request, callback) => {
    if (!view || request.frame !== window.webContents.mainFrame) {
      callback(null);
      return;
    }
    const frame = view.webContents.mainFrame;
    callback({ video: frame, audio: frame, enableLocalEcho: false });
  });

  handle('youtube:show', (requested) => {
    const zoom = window.webContents.getZoomFactor();
    const scale = (value) => Math.max(0, Math.round(Number(value) * zoom) || 0);
    area = {
      x: scale(requested.x),
      y: scale(requested.y),
      width: scale(requested.width),
      height: scale(requested.height),
    };
    ensureView().setVisible(true);
    place();
  });
  handle('youtube:hide', () => view?.setVisible(false));
  handle('youtube:navigate', (address) => {
    if (!isAllowed(address)) {
      throw new Error('Only YouTube addresses can be opened here.');
    }
    ensureView().webContents.loadURL(address).catch(() => {});
  });
  handle('youtube:back', () => {
    if (view?.webContents.navigationHistory.canGoBack()) {
      view.webContents.navigationHistory.goBack();
    }
  });
  handle('youtube:command', async (name, value) => {
    if (!view || !COMMANDS.has(name)) {
      return {};
    }
    const number = Number(value) || 0;
    return view.webContents.executeJavaScript(`${pageScript}\nwindow.__peq.command('${name}', ${number})`, true);
  });
}

module.exports = { setupYouTube };
