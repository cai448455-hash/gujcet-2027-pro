const { app, BrowserWindow, Menu, ipcMain, net, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// Memory & CPU tuning for low-end Windows laptops (4 GB RAM / integrated GPUs)
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=512');
app.commandLine.appendSwitch('enable-low-end-device-mode');

// Fixed persistent data directory in AppData\Roaming\GUJCET 2027 Pro
const USER_DATA_DIR = app.getPath('userData');
const DATA_FILE = path.join(USER_DATA_DIR, 'gujcet-2027-data.json');
const BUNDLED_DIST_DIR = path.join(__dirname, '..', 'dist');
const OTA_BUILDS_DIR = path.join(USER_DATA_DIR, 'ota-builds');
const OTA_STATE_FILE = path.join(USER_DATA_DIR, 'ota-active.json');

let mainWindow = null;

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

ipcMain.handle('pdf:saveWithDialog', async (_event, filename, base64Data) => {
  try {
    const safeName = String(filename || 'GUJCET-Correction-Sheet.pdf').replace(/[\\/:*?"<>|]+/g, '_');
    const result = await dialog.showSaveDialog(mainWindow || undefined, {
      title: 'Save Correction Notebook PDF',
      defaultPath: path.join(app.getPath('downloads'), safeName),
      filters: [{ name: 'PDF Document', extensions: ['pdf'] }],
    });
    if (result.canceled || !result.filePath) {
      return { ok: false, cancelled: true };
    }
    const buf = Buffer.from(String(base64Data || ''), 'base64');
    fs.writeFileSync(result.filePath, buf);
    return { ok: true, filePath: result.filePath };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
});

ipcMain.handle('pdf:printHtmlWithDialog', async (_event, filename, htmlContent) => {
  let printWin = null;
  let tmpHtml = null;
  try {
    const safeName = String(filename || 'GUJCET-Correction-Sheet.pdf').replace(/[\\/:*?"<>|]+/g, '_');
    const result = await dialog.showSaveDialog(mainWindow || undefined, {
      title: 'Save Correction Notebook PDF',
      defaultPath: path.join(app.getPath('downloads'), safeName),
      filters: [{ name: 'PDF Document', extensions: ['pdf'] }],
    });
    if (result.canceled || !result.filePath) {
      return { ok: false, cancelled: true };
    }

    tmpHtml = path.join(app.getPath('temp'), `gujcet-pdf-${Date.now()}.html`);
    fs.writeFileSync(tmpHtml, String(htmlContent || ''), 'utf8');

    printWin = new BrowserWindow({
      show: false,
      width: 794,
      height: 1123,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
      },
    });
    await printWin.loadFile(tmpHtml);

    const pdfBuf = await printWin.webContents.printToPDF({
      printBackground: true,
      pageSize: 'A4',
      margins: { top: 0.4, bottom: 0.4, left: 0.4, right: 0.4 },
    });
    fs.writeFileSync(result.filePath, pdfBuf);
    return { ok: true, filePath: result.filePath };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  } finally {
    if (printWin && !printWin.isDestroyed()) printWin.destroy();
    if (tmpHtml && fs.existsSync(tmpHtml)) {
      try { fs.unlinkSync(tmpHtml); } catch {}
    }
  }
});

function readJsonSafe(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function cleanupOldOtaBuilds(keepDirName) {
  try {
    if (!fs.existsSync(OTA_BUILDS_DIR)) return;
    for (const entry of fs.readdirSync(OTA_BUILDS_DIR, { withFileTypes: true })) {
      if (entry.isDirectory() && entry.name !== keepDirName) {
        fs.rmSync(path.join(OTA_BUILDS_DIR, entry.name), { recursive: true, force: true });
      }
    }
  } catch {
    // ignore cleanup failures on locked files
  }
}

function resolveLaunchTarget(doCleanup = false) {
  const bundledIndex = path.join(BUNDLED_DIST_DIR, 'index.html');
  const bundledManifest = readJsonSafe(path.join(BUNDLED_DIST_DIR, 'version.json'));
  const bundledTime = bundledManifest?.builtAt ? Date.parse(bundledManifest.builtAt) || 0 : 0;

  const state = readJsonSafe(OTA_STATE_FILE);
  if (state && typeof state.dirName === 'string' && state.dirName) {
    const otaDir = path.join(OTA_BUILDS_DIR, state.dirName);
    const otaIndex = path.join(otaDir, 'index.html');
    const otaManifest = readJsonSafe(path.join(otaDir, 'version.json'));
    const otaTime = otaManifest?.builtAt ? Date.parse(otaManifest.builtAt) || 0 : 0;
    if (
      fs.existsSync(otaIndex) &&
      otaManifest &&
      otaManifest.buildId !== bundledManifest?.buildId &&
      otaTime > bundledTime
    ) {
      if (doCleanup) cleanupOldOtaBuilds(state.dirName);
      return {
        usingOta: true,
        indexPath: otaIndex,
        buildId: otaManifest.buildId || '',
      };
    }
  }

  if (doCleanup) cleanupOldOtaBuilds('');
  return {
    usingOta: false,
    indexPath: bundledIndex,
    buildId: bundledManifest?.buildId || '',
  };
}

async function fetchRemote(url) {
  if (net && typeof net.fetch === 'function') {
    return net.fetch(url, { cache: 'no-store' });
  }
  return fetch(url, { cache: 'no-store' });
}

function sanitizeRelativeAsset(rawPath) {
  const cleaned = String(rawPath || '')
    .trim()
    .replace(/^\.\/+/, '')
    .replace(/^\/+/, '')
    .split('?')[0]
    .split('#')[0];
  if (!cleaned || cleaned === '.' || cleaned.includes('..') || cleaned.includes(':')) {
    return null;
  }
  return cleaned.replace(/\\/g, '/');
}

async function collectAssetList(cleanBase, manifest) {
  const set = new Set(['index.html']);
  const addItems = (items) => {
    for (const item of items) {
      const safe = sanitizeRelativeAsset(item);
      if (safe && safe !== 'version.json' && safe !== 'sw.js') {
        set.add(safe);
      }
    }
  };

  if (Array.isArray(manifest?.files) && manifest.files.length > 0) {
    addItems(manifest.files);
    return Array.from(set);
  }

  // Fallback for remote builds published before version.json included "files"
  try {
    const swRes = await fetchRemote(`${cleanBase}/sw.js?t=${Date.now()}`);
    if (swRes.ok) {
      const swText = await swRes.text();
      const match = swText.match(/PRECACHE_URLS\s*=\s*(\[[\s\S]*?\]);/);
      if (match) {
        const parsed = JSON.parse(match[1]);
        if (Array.isArray(parsed)) {
          addItems(parsed);
          return Array.from(set);
        }
      }
    }
  } catch {
    // fall through to HTML parsing
  }

  const htmlRes = await fetchRemote(`${cleanBase}/index.html?t=${Date.now()}`);
  if (htmlRes.ok) {
    const htmlText = await htmlRes.text();
    const attrMatches = htmlText.matchAll(/(?:src|href)=["']([^"']+)["']/gi);
    for (const m of attrMatches) {
      if (!/^https?:/i.test(m[1])) {
        addItems([m[1]]);
      }
    }
  }
  return Array.from(set);
}

async function installOtaFromBaseUrl(rawBaseUrl) {
  const cleanBase = String(rawBaseUrl || '').trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(cleanBase)) {
    return { ok: false, error: 'Invalid update server URL.' };
  }

  let targetDir = '';
  try {
    const verRes = await fetchRemote(`${cleanBase}/version.json?t=${Date.now()}`);
    if (!verRes.ok) {
      return { ok: false, error: `Update manifest unreachable (HTTP ${verRes.status}).` };
    }
    const manifest = await verRes.json();
    if (!manifest || !manifest.buildId) {
      return { ok: false, error: 'Invalid update manifest returned by server.' };
    }

    const assets = await collectAssetList(cleanBase, manifest);
    const safeDirName = `${String(manifest.buildId).replace(/[^a-zA-Z0-9._-]/g, '_')}-${Date.now()}`;
    targetDir = path.join(OTA_BUILDS_DIR, safeDirName);
    const resolvedRoot = path.resolve(targetDir);
    fs.mkdirSync(resolvedRoot, { recursive: true });

    // Download assets in parallel batches of 6
    const CONCURRENCY = 6;
    for (let i = 0; i < assets.length; i += CONCURRENCY) {
      const batch = assets.slice(i, i + CONCURRENCY);
      await Promise.all(
        batch.map(async (rel) => {
          const destPath = path.resolve(resolvedRoot, rel);
          if (!destPath.startsWith(resolvedRoot + path.sep)) {
            throw new Error(`Unsafe asset path: ${rel}`);
          }
          const cacheBust = rel === 'index.html' ? `?t=${Date.now()}` : '';
          const res = await fetchRemote(`${cleanBase}/${rel}${cacheBust}`);
          if (!res.ok) {
            throw new Error(`Failed to download ${rel} (HTTP ${res.status})`);
          }
          const buf = Buffer.from(await res.arrayBuffer());
          fs.mkdirSync(path.dirname(destPath), { recursive: true });
          fs.writeFileSync(destPath, buf);
        })
      );
    }

    const indexDest = path.join(resolvedRoot, 'index.html');
    if (!fs.existsSync(indexDest) || fs.statSync(indexDest).size === 0) {
      throw new Error('Downloaded index.html was empty.');
    }

    fs.writeFileSync(
      path.join(resolvedRoot, 'version.json'),
      JSON.stringify(manifest, null, 2),
      'utf8'
    );

    const stateContent = JSON.stringify(
      {
        dirName: safeDirName,
        version: manifest.version || '1.0.0',
        buildId: manifest.buildId,
        builtAt: manifest.builtAt || new Date().toISOString(),
        sourceUrl: cleanBase,
      },
      null,
      2
    );
    const stateTmp = `${OTA_STATE_FILE}.tmp`;
    fs.writeFileSync(stateTmp, stateContent, 'utf8');
    try {
      fs.renameSync(stateTmp, OTA_STATE_FILE);
    } catch {
      fs.writeFileSync(OTA_STATE_FILE, stateContent, 'utf8');
    }

    if (mainWindow && !mainWindow.isDestroyed()) {
      setTimeout(() => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.loadFile(indexDest);
        }
      }, 120);
    }

    return { ok: true, version: manifest.version, buildId: manifest.buildId };
  } catch (err) {
    if (targetDir) {
      try {
        fs.rmSync(targetDir, { recursive: true, force: true });
      } catch {
        // ignore
      }
    }
    return {
      ok: false,
      error: `Desktop update failed: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

ipcMain.on('updater:getStatus', (event) => {
  event.returnValue = resolveLaunchTarget(false);
});

ipcMain.handle('updater:installOta', async (_event, baseUrl) => {
  return installOtaFromBaseUrl(baseUrl);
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

  mainWindow = win;
  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null;
  });

  win.once('ready-to-show', () => {
    win.show();
  });

  const target = resolveLaunchTarget(true);
  win.loadFile(target.indexPath);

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
