import { UserAccount } from '../types/exam';
import {
  getActiveStorageUserId,
  kvGetGlobal,
  kvRemoveGlobal,
  kvSetGlobal,
  migrateLegacyGuestDataToUser,
  setActiveStorageUserId,
} from './storage';
import {
  CloudAccountPayload,
  decodeSyncCode,
  fetchAccountFromCloud,
  loadCloudSyncUrl,
  pushAccountToCloud,
  restoreDataIntoScopedAccount,
} from './cloudSync';

const ACCOUNTS_KEY = 'gujcet2027_accounts_v1';
const ACTIVE_USER_KEY = 'gujcet2027_active_user_v1';

// Pure JS SHA-256 so hashing works identically on HTTPS, Electron, Capacitor, AND http://LAN-IP
export function sha256(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, boolean> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = true;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  let padded = ascii + '\x80';
  while ((padded.length % 64) - 56) padded += '\x00';
  for (let i = 0; i < padded.length; i++) {
    const j = padded.charCodeAt(i);
    if (j >> 8) continue;
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);

    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash[7] = hash[6];
      hash[6] = hash[5];
      hash[5] = hash[4];
      hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2];
      hash[2] = hash[1];
      hash[1] = hash[0];
      hash[0] = (temp1 + temp2) | 0;
    }

    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j >= 0; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

function generateSalt(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function loadAllAccounts(): UserAccount[] {
  try {
    const raw = kvGetGlobal(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as UserAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAllAccounts(accounts: UserAccount[]): void {
  kvSetGlobal(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function upsertAccountRecord(account: UserAccount): void {
  const accounts = loadAllAccounts();
  const idx = accounts.findIndex(
    (a) => a.id === account.id || a.username === account.username
  );
  if (idx >= 0) {
    accounts[idx] = account;
    saveAllAccounts(accounts);
  } else {
    saveAllAccounts([account, ...accounts]);
  }
}

export function getSignedInAccount(): UserAccount | null {
  const activeId = kvGetGlobal(ACTIVE_USER_KEY);
  if (!activeId) return null;
  if (activeId === 'guest') {
    setActiveStorageUserId('guest');
    return {
      id: 'guest',
      name: 'Guest Student',
      username: 'guest',
      salt: '',
      passwordHash: '',
      createdAt: '',
      lastLoginAt: '',
    };
  }
  const found = loadAllAccounts().find((a) => a.id === activeId) ?? null;
  if (found) {
    setActiveStorageUserId(found.id);
  }
  return found;
}

export function restoreActiveSessionNamespace(): UserAccount | null {
  const acc = getSignedInAccount();
  if (acc) {
    setActiveStorageUserId(acc.id);
  } else {
    setActiveStorageUserId(getActiveStorageUserId());
  }
  return acc;
}

export function createAccount(params: {
  name: string;
  username: string;
  password: string;
  importGuestProgress?: boolean;
}): { ok: boolean; error?: string; account?: UserAccount } {
  const cleanName = params.name.trim();
  const cleanUser = params.username.trim().toLowerCase();
  const password = params.password;

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (cleanUser.length < 3 || /\s/.test(cleanUser)) {
    return {
      ok: false,
      error: 'Username or email must be at least 3 characters with no spaces.',
    };
  }
  if (cleanUser === 'guest') {
    return { ok: false, error: 'Username "guest" is reserved.' };
  }
  if (password.length < 4) {
    return { ok: false, error: 'Password must be at least 4 characters.' };
  }

  const accounts = loadAllAccounts();
  if (accounts.some((a) => a.username === cleanUser)) {
    return {
      ok: false,
      error: 'An account with this username/email already exists. Please sign in instead.',
    };
  }

  const salt = generateSalt();
  const now = new Date().toISOString();
  const newAccount: UserAccount = {
    id: `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    username: cleanUser,
    salt,
    passwordHash: sha256(`${salt}:${password}`),
    createdAt: now,
    lastLoginAt: now,
  };

  saveAllAccounts([newAccount, ...accounts]);
  kvSetGlobal(ACTIVE_USER_KEY, newAccount.id);
  setActiveStorageUserId(newAccount.id);

  if (params.importGuestProgress) {
    migrateLegacyGuestDataToUser(newAccount.id);
  }

  if (loadCloudSyncUrl()) {
    pushAccountToCloud(newAccount).catch(() => {});
  }

  return { ok: true, account: newAccount };
}

export function signInAccount(
  usernameOrName: string,
  password: string
): { ok: boolean; error?: string; account?: UserAccount } {
  const clean = usernameOrName.trim().toLowerCase();
  const accounts = loadAllAccounts();
  const match =
    accounts.find((a) => a.username === clean) ??
    accounts.find((a) => a.name.trim().toLowerCase() === clean);

  if (!match) {
    return { ok: false, error: 'Account not found on this device.' };
  }

  const computed = sha256(`${match.salt}:${password}`);
  if (computed !== match.passwordHash) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }

  const now = new Date().toISOString();
  const updated = accounts.map((a) =>
    a.id === match.id ? { ...a, lastLoginAt: now } : a
  );
  saveAllAccounts(updated);

  const signedIn = { ...match, lastLoginAt: now };
  kvSetGlobal(ACTIVE_USER_KEY, signedIn.id);
  setActiveStorageUserId(signedIn.id);

  return { ok: true, account: signedIn };
}

export async function signInWithCloudFallback(
  usernameOrName: string,
  password: string
): Promise<{ ok: boolean; error?: string; account?: UserAccount; fromCloud?: boolean }> {
  const localRes = signInAccount(usernameOrName, password);
  if (localRes.ok && localRes.account) {
    if (loadCloudSyncUrl()) {
      // Pull latest cloud progress if newer
      const cloud = await fetchAccountFromCloud(localRes.account.username);
      if (cloud && cloud.updatedAt > localRes.account.lastLoginAt) {
        setActiveStorageUserId(localRes.account.id);
        restoreDataIntoScopedAccount(cloud);
      }
    }
    return localRes;
  }

  // If account wasn't on this device yet, check Cloud Sync URL if configured
  const cloudUrl = loadCloudSyncUrl();
  if (cloudUrl) {
    const cloud = await fetchAccountFromCloud(usernameOrName, cloudUrl);
    if (cloud) {
      const computed = sha256(`${cloud.account.salt}:${password}`);
      if (computed !== cloud.account.passwordHash) {
        return { ok: false, error: 'Incorrect password. Please try again.' };
      }
      const res = importAccountBundlePayload(cloud);
      return { ...res, fromCloud: true };
    }
  }

  return localRes;
}

export function importAccountBundlePayload(payload: CloudAccountPayload): {
  ok: boolean;
  error?: string;
  account?: UserAccount;
} {
  const acc = payload.account;
  upsertAccountRecord(acc);
  kvSetGlobal(ACTIVE_USER_KEY, acc.id);
  setActiveStorageUserId(acc.id);
  const res = restoreDataIntoScopedAccount(payload);
  if (!res.ok) {
    return { ok: false, error: res.message };
  }
  return { ok: true, account: acc };
}

export function importAccountFromTextOrJson(rawInput: string): {
  ok: boolean;
  error?: string;
  account?: UserAccount;
} {
  const payload = decodeSyncCode(rawInput);
  if (!payload) {
    return {
      ok: false,
      error:
        'Invalid Account Sync Code or .json file. On your PC, open Account Profile → "Copy Account Sync Code" or "Export Account Sync File".',
    };
  }
  return importAccountBundlePayload(payload);
}

export function continueAsGuest(): UserAccount {
  kvSetGlobal(ACTIVE_USER_KEY, 'guest');
  setActiveStorageUserId('guest');
  return {
    id: 'guest',
    name: 'Guest Student',
    username: 'guest',
    salt: '',
    passwordHash: '',
    createdAt: '',
    lastLoginAt: '',
  };
}

export function signOutAccount(): void {
  kvRemoveGlobal(ACTIVE_USER_KEY);
  setActiveStorageUserId(null);
}
