import { UserAccount } from '../types/exam';
import { exportAllBackupData, importAllBackupData } from './storage';

const CLOUD_URL_KEY = 'gujcet2027_cloud_sync_url_v1';

export function loadCloudSyncUrl(): string {
  try {
    return localStorage.getItem(CLOUD_URL_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveCloudSyncUrl(url: string): void {
  try {
    const clean = url.trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem(CLOUD_URL_KEY, clean);
    else localStorage.removeItem(CLOUD_URL_KEY);
  } catch {
    // ignore
  }
}

function safeCloudKey(username: string): string {
  return username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_');
}

export interface CloudAccountPayload {
  app: 'GUJCET-2027-Pro-Account';
  account: UserAccount;
  data: Record<string, string | null>;
  updatedAt: string;
}

export function encodeSyncCode(payload: CloudAccountPayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return `GUJCETSYNC1:${btoa(bin)}`;
}

export function decodeSyncCode(input: string): CloudAccountPayload | null {
  const trimmed = input.trim();
  try {
    let jsonText = trimmed;
    if (trimmed.startsWith('GUJCETSYNC1:')) {
      const b64 = trimmed.slice('GUJCETSYNC1:'.length);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      jsonText = new TextDecoder().decode(bytes);
    }
    const parsed = JSON.parse(jsonText) as CloudAccountPayload;
    if (
      parsed &&
      parsed.app === 'GUJCET-2027-Pro-Account' &&
      parsed.account &&
      parsed.account.id &&
      parsed.account.username &&
      parsed.data
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function buildAccountPayload(account: UserAccount): CloudAccountPayload {
  const backupJson = exportAllBackupData(account.username);
  const parsed = JSON.parse(backupJson) as { data: Record<string, string | null> };
  return {
    app: 'GUJCET-2027-Pro-Account',
    account,
    data: parsed.data ?? {},
    updatedAt: new Date().toISOString(),
  };
}

export async function pushAccountToCloud(
  account: UserAccount,
  overrideUrl?: string
): Promise<{ ok: boolean; message: string }> {
  if (account.id === 'guest') {
    return { ok: false, message: 'Guest mode cannot sync to cloud.' };
  }
  const baseUrl = (overrideUrl ?? loadCloudSyncUrl()).trim().replace(/\/+$/, '');
  if (!baseUrl) {
    return { ok: false, message: 'No Cloud Sync URL configured.' };
  }
  try {
    const payload = buildAccountPayload(account);
    const key = safeCloudKey(account.username);
    const res = await fetch(`${baseUrl}/gujcet_accounts/${key}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, message: `Cloud sync failed (HTTP ${res.status}).` };
    }
    return { ok: true, message: `Synced @${account.username} to cloud.` };
  } catch (err) {
    return {
      ok: false,
      message: `Cloud sync unreachable: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

export async function fetchAccountFromCloud(
  username: string,
  overrideUrl?: string
): Promise<CloudAccountPayload | null> {
  const baseUrl = (overrideUrl ?? loadCloudSyncUrl()).trim().replace(/\/+$/, '');
  if (!baseUrl) return null;
  try {
    const key = safeCloudKey(username);
    const res = await fetch(`${baseUrl}/gujcet_accounts/${key}.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const parsed = (await res.json()) as CloudAccountPayload | null;
    if (
      parsed &&
      parsed.app === 'GUJCET-2027-Pro-Account' &&
      parsed.account &&
      parsed.data
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function restoreDataIntoScopedAccount(payload: CloudAccountPayload): {
  ok: boolean;
  message: string;
} {
  return importAllBackupData(
    JSON.stringify({
      app: 'GUJCET-2027-Pro',
      accountUsername: payload.account.username,
      data: payload.data,
    }),
    payload.account.username
  );
}
