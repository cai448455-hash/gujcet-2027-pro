/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __APP_BUILD_ID__: string;

interface Window {
  electronStore?: {
    isDesktop?: boolean;
    readAll?: () => Record<string, string>;
    setItem?: (key: string, value: string) => boolean;
    removeItem?: (key: string) => boolean;
    getDataPath?: () => string;
  };
  electronUpdater?: {
    isDesktopUpdater?: boolean;
    installOtaUpdate?: (baseUrl: string) => Promise<{
      ok: boolean;
      version?: string;
      buildId?: string;
      error?: string;
    }>;
    getOtaStatus?: () => { usingOta: boolean; indexPath: string; buildId?: string };
  };
}

