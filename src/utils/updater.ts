export interface RemoteVersionInfo {
  version: string;
  buildId: string;
  builtAt: string;
  notes?: string;
  apkUrl?: string;
}

const UPDATE_URL_KEY = 'gujcet2027_update_url_v1';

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
  const base = (customBaseUrl ?? loadCustomUpdateUrl()).trim().replace(/\/+$/, '');

  // In browser/PWA/Wi-Fi mode, check relative ./version.json; in native APK, check saved URL if set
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

export async function applyOtaUpdateAndReload(): Promise<void> {
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg?.waiting) {
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
      if (reg) {
        await reg.update().catch(() => {});
      }
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
  } catch {
    // ignore cache errors and still reload cleanly
  }
  const url = new URL(window.location.href);
  url.searchParams.set('_updated', String(Date.now()));
  window.location.replace(url.toString());
}
