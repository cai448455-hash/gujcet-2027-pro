const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Memory & CPU tuning for low-end Windows laptops (4 GB RAM / integrated GPUs)
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=512');
app.commandLine.appendSwitch('enable-low-end-device-mode');

// Fixed persistent data directory in AppData\Roaming\GUJCET 2027 Pro
const DATA_FILE = path.join(app.getPath('userData'), 'gujcet-2027-data.json');

function readStoreFromDisk() {
  try {
    if (!fs.existsSync(DATA_FILE)) return {};
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

let storeCache = null;

function ensureStoreLoaded() {
  if (storeCache === null) {
    storeCache = readStoreFromDisk();
  }
  return storeCache;
}

function flushStoreToDisk() {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tmpFile = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(ensureStoreLoaded(), null, 2), 'utf8');
    fs.renameSync(tmpFile, DATA_FILE);
    return true;
  } catch {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(ensureStoreLoaded(), null, 2), 'utf8');
      return true;
    } catch {
      return false;
    }
  }
}

ipcMain.on('store:readAll', (event) => {
  event.returnValue = ensureStoreLoaded();
});

ipcMain.on('store:setItem', (event, key, value) => {
  const store = ensureStoreLoaded();
  store[String(key)] = String(value);
  event.returnValue = flushStoreToDisk();
});

ipcMain.on('store:removeItem', (event, key) => {
  const store = ensureStoreLoaded();
  delete store[String(key)];
  event.returnValue = flushStoreToDisk();
});

ipcMain.on('store:getPath', (event) => {
  event.returnValue = DATA_FILE;
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1320,
    height: 840,
    minWidth: 920,
    minHeight: 640,
    show: false,
    title: 'GUJCET 2027 Pro — Chapterwise Test Series & CBT Simulator',
    backgroundColor: '#0b1020',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
      backgroundThrottling: true,
    },
  });

  win.once('ready-to-show', () => {
    win.show();
  });

  const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
  win.loadFile(indexPath);

  const template = [
    {
      label: 'File',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'quit' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  ensureStoreLoaded();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('before-quit', () => {
  flushStoreToDisk();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
