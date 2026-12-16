export interface RemoteVersionInfo {
  version: string;
  buildId: string;
  builtAt: string;
  notes?: string;
}

const UPDATE_URL_KEY = 'gujcet2027_update_url_v1';
export const DEFAULT_LIVE_APP_URL = 'https://cai448455-hash.github.io/gujcet-2027-pro';

export function getCurrentBuildInfo(): { version: string; buildId: string } {
  return {
    version: typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.0',
    buildId: typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : 'dev',
  };
}

export function loadCustomUpdateUrl(): string {
  try {
    return localStorage.getItem(UPDATE_URL_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveCustomUpdateUrl(url: string): void {
  try {
    localStorage.setItem(UPDATE_URL_KEY, url.trim());
  } catch {
    // ignore
  }
}

export function isNativeCapacitorApp(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } };
  return Boolean(w.Capacitor?.isNativePlatform?.());
}

export async function checkForAppUpdate(
  customBaseUrl?: string
): Promise<{ hasUpdate: boolean; remote: RemoteVersionInfo | null; sourceUrl: string }> {
  const current = getCurrentBuildInfo();
  const saved = (customBaseUrl ?? loadCustomUpdateUrl()).trim().replace(/\/+$/, '');

  // If running on Capacitor local origin (https://localhost) or Electron file://, check the live GitHub Pages URL automatically
  const isCapacitorLocalOrigin =
    isNativeCapacitorApp() &&
    (window.location.hostname === 'localhost' || window.location.protocol === 'capacitor:');
  const isFileOrigin = window.location.protocol === 'file:';

  const base =
    saved ||
    (isCapacitorLocalOrigin || isFileOrigin
      ? DEFAULT_LIVE_APP_URL
      : '');

  const targetUrl = base
    ? `${base}/version.json?t=${Date.now()}`
    : window.location.protocol.startsWith('http')
      ? `./version.json?t=${Date.now()}`
      : '';

  if (!targetUrl) {
    return { hasUpdate: false, remote: null, sourceUrl: '' };
  }

  try {
    const res = await fetch(targetUrl, { cache: 'no-store' });
    if (!res.ok) return { hasUpdate: false, remote: null, sourceUrl: targetUrl };
    const remote = (await res.json()) as RemoteVersionInfo;
    if (!remote?.buildId) {
      return { hasUpdate: false, remote: null, sourceUrl: targetUrl };
    }
    const hasUpdate =
      current.buildId !== 'dev' &&
      remote.buildId !== current.buildId;
    return { hasUpdate, remote, sourceUrl: base || window.location.origin };
  } catch {
    return { hasUpdate: false, remote: null, sourceUrl: targetUrl };
  }
}

export async function applyOtaUpdateAndReload(
  sourceUrl?: string
): Promise<{ ok: boolean; error?: string }> {
  if (window.electronUpdater?.installOtaUpdate) {
    const base =
      (sourceUrl || loadCustomUpdateUrl() || DEFAULT_LIVE_APP_URL)
        .trim()
        .replace(/\/+$/, '');
    return window.electronUpdater.installOtaUpdate(base);
  }

  if (window.location.protocol === 'file:') {
    return {
      ok: false,
      error:
        'Desktop 1-click OTA needs the updated GUJCET 2027 Pro.exe once. Open the newly built .exe in release/ to update offline.',
    };
  }

  try {
    // Clear all Service Worker caches and unregister old SW so browser pulls fresh index.html & chunks
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
  } catch {
    // ignore cache/SW errors and force fresh reload
  }
  const url = new URL(window.location.href);
  url.searchParams.set('_v', String(Date.now()));
  window.location.replace(url.toString());
  return { ok: true };
}
