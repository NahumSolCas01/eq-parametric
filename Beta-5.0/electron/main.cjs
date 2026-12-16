const { app, BrowserWindow, protocol } = require('electron');
const path = require('node:path');
const { readFile } = require('node:fs/promises');

protocol.registerSchemesAsPrivileged([{
  scheme: 'eqapp',
  privileges: {
    standard: true,
    secure: true,
    supportFetchAPI: true,
  },
}]);

const contentTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.wasm': 'application/wasm',
};

async function serveAppFile(request) {
  const appRoot = path.resolve(app.getAppPath());
  const requestPath = decodeURIComponent(new URL(request.url).pathname);
  const filePath = path.resolve(appRoot, `.${requestPath}`);
  if (filePath !== appRoot && !filePath.startsWith(`${appRoot}${path.sep}`)) {
    return new Response('Not found', { status: 404 });
  }

  try {
    const body = await readFile(filePath);
    const contentType = contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    return new Response(body, { headers: { 'Content-Type': contentType } });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 360,
    minHeight: 560,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  window.loadURL('eqapp://app/index.html');
}

app.whenReady().then(() => {
  protocol.handle('eqapp', serveAppFile);
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});