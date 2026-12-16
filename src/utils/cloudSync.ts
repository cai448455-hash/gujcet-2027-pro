import {
  CorrectionEntry,
  Question,
  TestAttempt,
  UserAccount,
  WeakTopicEntry,
} from '../types/exam';
import {
  exportAllBackupData,
  importAllBackupData,
  kvGetGlobal,
  kvRemoveGlobal,
  kvSetGlobal,
  loadLastCloudSyncedAt,
  loadScopedLastModified,
  SCOPED_BASE_KEYS,
  setLastCloudSyncedAt,
  setScopedLastModified,
} from './storage';

const CLOUD_URL_KEY = 'gujcet2027_cloud_sync_url_v1';

export function loadCloudSyncUrl(): string {
  return kvGetGlobal(CLOUD_URL_KEY) ?? '';
}

export function saveCloudSyncUrl(url: string): void {
  const clean = url.trim().replace(/\/+$/, '');
  if (clean) kvSetGlobal(CLOUD_URL_KEY, clean);
  else kvRemoveGlobal(CLOUD_URL_KEY);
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

export function buildAccountPayload(
  account: UserAccount,
  overrideData?: Record<string, string | null>,
  overrideUpdatedAt?: string
): CloudAccountPayload {
  const data =
    overrideData ??
    ((JSON.parse(exportAllBackupData(account.username)) as { data?: Record<string, string | null> })
      .data ??
      {});
  return {
    app: 'GUJCET-2027-Pro-Account',
    account,
    data,
    updatedAt: overrideUpdatedAt ?? new Date().toISOString(),
  };
}

function getLocalScopedDataMap(username: string): Record<string, string | null> {
  const parsed = JSON.parse(exportAllBackupData(username)) as {
    data?: Record<string, string | null>;
  };
  return parsed.data ?? {};
}

function parseJsonArray<T>(raw: string | null | undefined): T[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function toMs(iso: string | undefined | null): number {
  if (!iso) return 0;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

function mergeScopedAccountData(
  localData: Record<string, string | null>,
  cloudData: Record<string, string | null>,
  localModifiedAt: string,
  cloudUpdatedAt: string,
  lastCloudSyncedAt: string
): {
  merged: Record<string, string | null>;
  localChanged: boolean;
  cloudChanged: boolean;
} {
  const localMs = toMs(localModifiedAt);
  const cloudMs = toMs(cloudUpdatedAt);
  const lastSyncMs = toMs(lastCloudSyncedAt);

  const cloudIsNewer = cloudMs > localMs;
  const bothModifiedConcurrently =
    lastSyncMs > 0 && localMs > lastSyncMs && cloudMs > lastSyncMs;

  const merged: Record<string, string | null> = {};

  // 1. Attempts: union by attempt.id sorted newest-first unless one side explicitly cleared history more recently
  const localAttempts = parseJsonArray<TestAttempt>(localData[SCOPED_BASE_KEYS.ATTEMPTS]);
  const cloudAttempts = parseJsonArray<TestAttempt>(cloudData[SCOPED_BASE_KEYS.ATTEMPTS]);
  if (cloudIsNewer && cloudAttempts.length === 0 && lastSyncMs > 0) {
    merged[SCOPED_BASE_KEYS.ATTEMPTS] = cloudData[SCOPED_BASE_KEYS.ATTEMPTS] ?? null;
  } else if (!cloudIsNewer && localAttempts.length === 0 && localMs > cloudMs) {
    merged[SCOPED_BASE_KEYS.ATTEMPTS] = localData[SCOPED_BASE_KEYS.ATTEMPTS] ?? null;
  } else if (localAttempts.length > 0 || cloudAttempts.length > 0) {
    const byId = new Map<string, TestAttempt>();
    for (const att of cloudAttempts) {
      if (att?.id) byId.set(att.id, att);
    }
    for (const att of localAttempts) {
      if (att?.id) byId.set(att.id, att);
    }
    const combined = Array.from(byId.values()).sort(
      (a, b) => toMs(b.completedAt) - toMs(a.completedAt)
    );
    merged[SCOPED_BASE_KEYS.ATTEMPTS] = JSON.stringify(combined);
  } else {
    merged[SCOPED_BASE_KEYS.ATTEMPTS] =
      localData[SCOPED_BASE_KEYS.ATTEMPTS] ?? cloudData[SCOPED_BASE_KEYS.ATTEMPTS] ?? null;
  }

  // 2. Custom questions: union by id unless explicitly cleared more recently
  const localCustom = parseJsonArray<Question>(localData[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS]);
  const cloudCustom = parseJsonArray<Question>(cloudData[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS]);
  if (cloudIsNewer && cloudCustom.length === 0 && lastSyncMs > 0) {
    merged[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] =
      cloudData[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] ?? null;
  } else if (!cloudIsNewer && localCustom.length === 0 && localMs > cloudMs) {
    merged[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] =
      localData[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] ?? null;
  } else if (localCustom.length > 0 || cloudCustom.length > 0) {
    const byId = new Map<string, Question>();
    for (const q of cloudCustom) {
      if (q?.id) byId.set(q.id, q);
    }
    for (const q of localCustom) {
      if (q?.id) byId.set(q.id, q);
    }
    merged[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] = JSON.stringify(Array.from(byId.values()));
  } else {
    merged[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] =
      localData[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] ??
      cloudData[SCOPED_BASE_KEYS.CUSTOM_QUESTIONS] ??
      null;
  }

  // 3. Correction Notebook, Weak Topics, Bookmarks, Saved Test Session:
  //    Pick newer side on sequential edits so deletions propagate cleanly; merge on concurrent offline edits.
  if (bothModifiedConcurrently) {
    const localNb = parseJsonArray<CorrectionEntry>(localData[SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK]);
    const cloudNb = parseJsonArray<CorrectionEntry>(cloudData[SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK]);
    const nbMap = new Map<string, CorrectionEntry>();
    for (const e of [...cloudNb, ...localNb]) {
      const prev = nbMap.get(e.questionId);
      if (!prev || toMs(e.lastWrongAt) >= toMs(prev.lastWrongAt)) {
        nbMap.set(e.questionId, e);
      }
    }
    merged[SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK] = JSON.stringify(Array.from(nbMap.values()));

    const localWt = parseJsonArray<WeakTopicEntry>(localData[SCOPED_BASE_KEYS.WEAK_TOPICS]);
    const cloudWt = parseJsonArray<WeakTopicEntry>(cloudData[SCOPED_BASE_KEYS.WEAK_TOPICS]);
    const wtMap = new Map<string, WeakTopicEntry>();
    for (const t of [...cloudWt, ...localWt]) {
      const prev = wtMap.get(t.key);
      if (!prev || toMs(t.updatedAt) >= toMs(prev.updatedAt)) {
        wtMap.set(t.key, t);
      }
    }
    merged[SCOPED_BASE_KEYS.WEAK_TOPICS] = JSON.stringify(Array.from(wtMap.values()));

    const localBm = parseJsonArray<string>(localData[SCOPED_BASE_KEYS.BOOKMARKS]);
    const cloudBm = parseJsonArray<string>(cloudData[SCOPED_BASE_KEYS.BOOKMARKS]);
    merged[SCOPED_BASE_KEYS.BOOKMARKS] = JSON.stringify(Array.from(new Set([...localBm, ...cloudBm])));
  } else {
    const pick = (key: string) =>
      cloudIsNewer ? (cloudData[key] ?? null) : (localData[key] ?? cloudData[key] ?? null);
    merged[SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK] = pick(SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK);
    merged[SCOPED_BASE_KEYS.WEAK_TOPICS] = pick(SCOPED_BASE_KEYS.WEAK_TOPICS);
    merged[SCOPED_BASE_KEYS.BOOKMARKS] = pick(SCOPED_BASE_KEYS.BOOKMARKS);
  }

  merged[SCOPED_BASE_KEYS.SAVED_TEST_SESSION] = cloudIsNewer
    ? (cloudData[SCOPED_BASE_KEYS.SAVED_TEST_SESSION] ?? null)
    : (localData[SCOPED_BASE_KEYS.SAVED_TEST_SESSION] ?? null);

  const keys = Object.values(SCOPED_BASE_KEYS);
  const localChanged = keys.some((k) => (merged[k] ?? null) !== (localData[k] ?? null));
  const cloudChanged = keys.some((k) => (merged[k] ?? null) !== (cloudData[k] ?? null));

  return { merged, localChanged, cloudChanged };
}

export async function pushAccountToCloud(
  account: UserAccount,
  overrideUrl?: string,
  overrideData?: Record<string, string | null>
): Promise<{ ok: boolean; message: string; updatedAt?: string }> {
  if (account.id === 'guest') {
    return { ok: false, message: 'Guest mode cannot sync to cloud.' };
  }
  const baseUrl = (overrideUrl ?? loadCloudSyncUrl()).trim().replace(/\/+$/, '');
  if (!baseUrl) {
    return { ok: false, message: 'No Cloud Sync URL configured.' };
  }
  try {
    const updatedAt = new Date().toISOString();
    const payload = buildAccountPayload(account, overrideData, updatedAt);
    const key = safeCloudKey(account.username);
    const res = await fetch(`${baseUrl}/gujcet_accounts/${key}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, message: `Cloud sync failed (HTTP ${res.status}).` };
    }
    setScopedLastModified(updatedAt);
    setLastCloudSyncedAt(updatedAt);
    return { ok: true, message: `Synced @${account.username} to cloud.`, updatedAt };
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

export interface TwoWaySyncResult {
  ok: boolean;
  message: string;
  appliedFromCloud: boolean;
  pushedToCloud: boolean;
}

const activeSyncLocks = new Map<string, Promise<TwoWaySyncResult>>();

export async function syncAccountTwoWay(
  account: UserAccount,
  overrideUrl?: string
): Promise<TwoWaySyncResult> {
  if (account.id === 'guest') {
    return {
      ok: false,
      message: 'Guest mode cannot sync to cloud.',
      appliedFromCloud: false,
      pushedToCloud: false,
    };
  }
  const baseUrl = (overrideUrl ?? loadCloudSyncUrl()).trim().replace(/\/+$/, '');
  if (!baseUrl) {
    return {
      ok: false,
      message: 'No Cloud Sync URL configured.',
      appliedFromCloud: false,
      pushedToCloud: false,
    };
  }

  const lockKey = `${account.id}::${baseUrl}`;
  const existingLock = activeSyncLocks.get(lockKey);
  if (existingLock) return existingLock;

  const task = (async (): Promise<TwoWaySyncResult> => {
    try {
      const key = safeCloudKey(account.username);
      const getRes = await fetch(`${baseUrl}/gujcet_accounts/${key}.json?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!getRes.ok) {
        return {
          ok: false,
          message: `Cloud sync unreachable (HTTP ${getRes.status}).`,
          appliedFromCloud: false,
          pushedToCloud: false,
        };
      }

      const rawCloud = (await getRes.json()) as CloudAccountPayload | null;
      const validCloud =
        rawCloud &&
        rawCloud.app === 'GUJCET-2027-Pro-Account' &&
        rawCloud.account &&
        rawCloud.data
          ? rawCloud
          : null;

      if (!validCloud) {
        const pushRes = await pushAccountToCloud(account, baseUrl);
        return {
          ok: pushRes.ok,
          message: pushRes.ok
            ? `Uploaded @${account.username} to cloud for cross-device sync.`
            : pushRes.message,
          appliedFromCloud: false,
          pushedToCloud: pushRes.ok,
        };
      }

      const localData = getLocalScopedDataMap(account.username);
      const localModifiedAt = loadScopedLastModified();
      const lastCloudSyncedAt = loadLastCloudSyncedAt();

      const { merged, localChanged, cloudChanged } = mergeScopedAccountData(
        localData,
        validCloud.data,
        localModifiedAt,
        validCloud.updatedAt,
        lastCloudSyncedAt
      );

      let appliedFromCloud = false;
      if (localChanged) {
        const importRes = restoreDataIntoScopedAccount(
          buildAccountPayload(account, merged, validCloud.updatedAt)
        );
        appliedFromCloud = importRes.ok;
      }

      let pushedToCloud = false;
      if (cloudChanged) {
        const pushRes = await pushAccountToCloud(account, baseUrl, merged);
        if (!pushRes.ok) {
          return {
            ok: false,
            message: appliedFromCloud
              ? `Pulled updates from cloud, but upload failed: ${pushRes.message}`
              : pushRes.message,
            appliedFromCloud,
            pushedToCloud: false,
          };
        }
        pushedToCloud = true;
      } else {
        const latestSyncedTs =
          toMs(validCloud.updatedAt) > toMs(localModifiedAt)
            ? validCloud.updatedAt
            : localModifiedAt || validCloud.updatedAt;
        setScopedLastModified(latestSyncedTs);
        setLastCloudSyncedAt(validCloud.updatedAt);
      }

      const message =
        appliedFromCloud && pushedToCloud
          ? 'Two-way sync complete: merged progress between this device & cloud!'
          : appliedFromCloud
            ? 'Synced: pulled latest progress from your other device!'
            : pushedToCloud
              ? `Synced @${account.username} progress to cloud.`
              : 'Already up to date with cloud!';

      return { ok: true, message, appliedFromCloud, pushedToCloud };
    } catch (err) {
      return {
        ok: false,
        message: `Cloud sync failed: ${err instanceof Error ? err.message : String(err)}`,
        appliedFromCloud: false,
        pushedToCloud: false,
      };
    } finally {
      activeSyncLocks.delete(lockKey);
    }
  })();

  activeSyncLocks.set(lockKey, task);
  return task;
}
