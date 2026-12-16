import {
  CorrectionEntry,
  Question,
  SavedTestSession,
  SubjectId,
  TestAttempt,
  WeakTopicEntry,
} from '../types/exam';

export const SCOPED_BASE_KEYS = {
  ATTEMPTS: 'gujcet2027_attempts_v1',
  CUSTOM_QUESTIONS: 'gujcet2027_custom_questions_v1',
  BOOKMARKS: 'gujcet2027_bookmarks_v1',
  CORRECTION_NOTEBOOK: 'gujcet2027_correction_notebook_v1',
  SAVED_TEST_SESSION: 'gujcet2027_saved_session_v1',
  WEAK_TOPICS: 'gujcet2027_weak_topics_v1',
};

const SYNC_META_KEYS = {
  LOCAL_MODIFIED_AT: 'gujcet2027_cloud_local_modified_v1',
  CLOUD_SYNCED_AT: 'gujcet2027_cloud_synced_at_v1',
};

const GLOBAL_KEYS = {
  THEME: 'gujcet2027_theme_v1',
  LITE_MODE: 'gujcet2027_lite_mode_v1',
};

interface ElectronStoreAPI {
  isDesktop?: boolean;
  readAll: () => Record<string, string>;
  setItem: (key: string, value: string) => boolean;
  removeItem: (key: string) => boolean;
  getDataPath?: () => string;
}

function getElectronStore(): ElectronStoreAPI | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { electronStore?: ElectronStoreAPI };
  return w.electronStore ?? null;
}

let desktopCache: Record<string, string> | null = null;
let activeUserId: string | null = null;

export function setActiveStorageUserId(userId: string | null): void {
  activeUserId = userId;
}

export function getActiveStorageUserId(): string | null {
  return activeUserId;
}

function getScopedKey(baseKey: string, overrideUserId?: string | null): string {
  const uid = overrideUserId !== undefined ? overrideUserId : activeUserId;
  if (!uid || uid === 'guest') {
    return baseKey;
  }
  return `${baseKey}__user_${uid}`;
}

function ensureDesktopCache(): Record<string, string> | null {
  const api = getElectronStore();
  if (!api) return null;
  if (desktopCache === null) {
    try {
      desktopCache = api.readAll() ?? {};
    } catch {
      desktopCache = {};
    }
  }
  return desktopCache;
}

export function kvGetGlobal(key: string): string | null {
  const cache = ensureDesktopCache();
  if (cache && Object.prototype.hasOwnProperty.call(cache, key)) {
    return cache[key];
  }
  try {
    const lsVal = localStorage.getItem(key);
    if (lsVal !== null && cache) {
      cache[key] = lsVal;
      getElectronStore()?.setItem(key, lsVal);
    }
    return lsVal;
  } catch {
    return null;
  }
}

export function kvSetGlobal(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore quota errors
  }
  const cache = ensureDesktopCache();
  if (cache) {
    cache[key] = value;
    getElectronStore()?.setItem(key, value);
  }
}

export function kvRemoveGlobal(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
  const cache = ensureDesktopCache();
  if (cache) {
    delete cache[key];
    getElectronStore()?.removeItem(key);
  }
}

function kvGet(baseKey: string): string | null {
  return kvGetGlobal(getScopedKey(baseKey));
}

function kvSetRaw(baseKey: string, value: string): void {
  kvSetGlobal(getScopedKey(baseKey), value);
}

function kvRemoveRaw(baseKey: string): void {
  kvRemoveGlobal(getScopedKey(baseKey));
}

export function loadScopedLastModified(): string {
  return kvGetGlobal(getScopedKey(SYNC_META_KEYS.LOCAL_MODIFIED_AT)) ?? '';
}

export function setScopedLastModified(iso: string): void {
  if (iso) kvSetGlobal(getScopedKey(SYNC_META_KEYS.LOCAL_MODIFIED_AT), iso);
  else kvRemoveGlobal(getScopedKey(SYNC_META_KEYS.LOCAL_MODIFIED_AT));
}

export function loadLastCloudSyncedAt(): string {
  return kvGetGlobal(getScopedKey(SYNC_META_KEYS.CLOUD_SYNCED_AT)) ?? '';
}

export function setLastCloudSyncedAt(iso: string): void {
  if (iso) kvSetGlobal(getScopedKey(SYNC_META_KEYS.CLOUD_SYNCED_AT), iso);
  else kvRemoveGlobal(getScopedKey(SYNC_META_KEYS.CLOUD_SYNCED_AT));
}

function kvSet(baseKey: string, value: string): void {
  kvSetRaw(baseKey, value);
  setScopedLastModified(new Date().toISOString());
}

function kvRemove(baseKey: string): void {
  kvRemoveRaw(baseKey);
  setScopedLastModified(new Date().toISOString());
}

export function hasLegacyGuestProgress(): boolean {
  const att = kvGetGlobal(SCOPED_BASE_KEYS.ATTEMPTS);
  const nb = kvGetGlobal(SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK);
  const wt = kvGetGlobal(SCOPED_BASE_KEYS.WEAK_TOPICS);
  const hasAtt = Boolean(att && att !== '[]');
  const hasNb = Boolean(nb && nb !== '[]');
  const hasWt = Boolean(wt && wt !== '[]');
  return hasAtt || hasNb || hasWt;
}

export function migrateLegacyGuestDataToUser(userId: string): void {
  for (const baseKey of Object.values(SCOPED_BASE_KEYS)) {
    const val = kvGetGlobal(baseKey);
    if (val !== null) {
      kvSetGlobal(getScopedKey(baseKey, userId), val);
    }
  }
}

export function getDesktopDataFilePath(): string | null {
  try {
    return getElectronStore()?.getDataPath?.() ?? null;
  } catch {
    return null;
  }
}

export function loadAttempts(): TestAttempt[] {
  try {
    const raw = kvGet(SCOPED_BASE_KEYS.ATTEMPTS);
    return raw ? (JSON.parse(raw) as TestAttempt[]) : [];
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: TestAttempt): TestAttempt[] {
  const existing = loadAttempts();
  const next = [attempt, ...existing];
  kvSet(SCOPED_BASE_KEYS.ATTEMPTS, JSON.stringify(next));
  return next;
}

export function clearAllAttempts(): void {
  kvRemove(SCOPED_BASE_KEYS.ATTEMPTS);
}

export function loadCustomQuestions(): Question[] {
  try {
    const raw = kvGet(SCOPED_BASE_KEYS.CUSTOM_QUESTIONS);
    return raw ? (JSON.parse(raw) as Question[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomQuestions(questions: Question[]): void {
  kvSet(SCOPED_BASE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
}

export function loadBookmarks(): string[] {
  try {
    const raw = kvGet(SCOPED_BASE_KEYS.BOOKMARKS);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function toggleBookmarkStorage(questionId: string): string[] {
  const current = loadBookmarks();
  const exists = current.includes(questionId);
  const next = exists ? current.filter((id) => id !== questionId) : [...current, questionId];
  kvSet(SCOPED_BASE_KEYS.BOOKMARKS, JSON.stringify(next));
  return next;
}

export function loadTheme(): 'dark' | 'light' {
  const raw = kvGetGlobal(GLOBAL_KEYS.THEME);
  return raw === 'light' ? 'light' : 'dark';
}

export function saveTheme(theme: 'dark' | 'light'): void {
  kvSetGlobal(GLOBAL_KEYS.THEME, theme);
}

export function loadLiteMode(): boolean {
  const raw = kvGetGlobal(GLOBAL_KEYS.LITE_MODE);
  if (raw !== null) return raw === 'true';
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency ?? 8 : 8;
  const mem =
    typeof navigator !== 'undefined'
      ? ((navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8)
      : 8;
  const isTouchMobile =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches;
  return cores <= 4 || mem <= 4 || isTouchMobile;
}

export function saveLiteMode(enabled: boolean): void {
  kvSetGlobal(GLOBAL_KEYS.LITE_MODE, String(enabled));
}

export function exportAllBackupData(accountUsername?: string): string {
  const payload: Record<string, string | null> = {};
  for (const baseKey of Object.values(SCOPED_BASE_KEYS)) {
    payload[baseKey] = kvGet(baseKey);
  }
  return JSON.stringify(
    {
      app: 'GUJCET-2027-Pro',
      accountUsername: accountUsername ?? activeUserId ?? 'guest',
      exportedAt: new Date().toISOString(),
      data: payload,
    },
    null,
    2
  );
}

export function importAllBackupData(
  jsonText: string,
  expectedAccountUsername?: string
): { ok: boolean; message: string } {
  try {
    const parsed = JSON.parse(jsonText) as {
      app?: string;
      accountUsername?: string;
      data?: Record<string, string | null>;
    };
    if (!parsed || parsed.app !== 'GUJCET-2027-Pro' || !parsed.data) {
      return { ok: false, message: 'Invalid GUJCET 2027 Pro backup file.' };
    }
    if (
      expectedAccountUsername &&
      parsed.accountUsername &&
      parsed.accountUsername !== 'guest' &&
      parsed.accountUsername !== expectedAccountUsername
    ) {
      return {
        ok: false,
        message: `This sync file belongs to account "${parsed.accountUsername}", not "${expectedAccountUsername}". Switch to that account to import it.`,
      };
    }

    const allowed = new Set<string>(Object.values(SCOPED_BASE_KEYS));
    let count = 0;
    for (const [k, v] of Object.entries(parsed.data)) {
      if (!allowed.has(k)) continue;
      if (typeof v === 'string') {
        kvSetRaw(k, v);
        count++;
      } else if (v === null) {
        kvRemoveRaw(k);
        count++;
      }
    }
    return { ok: true, message: `Restored ${count} data stores into this account. Reloading…` };
  } catch (err) {
    return {
      ok: false,
      message: `Failed to parse backup JSON: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

export function loadSavedTestSession(): SavedTestSession | null {
  try {
    const raw = kvGet(SCOPED_BASE_KEYS.SAVED_TEST_SESSION);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedTestSession;
    if (!parsed?.config?.questions?.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveTestSession(session: SavedTestSession): void {
  kvSet(SCOPED_BASE_KEYS.SAVED_TEST_SESSION, JSON.stringify(session));
}

export function clearSavedTestSession(): void {
  kvRemove(SCOPED_BASE_KEYS.SAVED_TEST_SESSION);
}

export function loadCorrectionNotebook(attemptsIfFirstRun: TestAttempt[] = []): CorrectionEntry[] {
  try {
    const raw = kvGet(SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK);
    if (raw !== null) {
      return JSON.parse(raw) as CorrectionEntry[];
    }
    const map = new Map<string, CorrectionEntry>();
    for (let i = attemptsIfFirstRun.length - 1; i >= 0; i--) {
      const att = attemptsIfFirstRun[i];
      for (const qId of att.questionIds) {
        const chosen = att.answers[qId];
        if (chosen !== null && chosen !== undefined && !att.correctMap[qId]) {
          const prev = map.get(qId);
          map.set(qId, {
            questionId: qId,
            wrongCount: (prev?.wrongCount ?? 0) + 1,
            lastWrongOptionIndex: chosen,
            lastTestTitle: att.title,
            lastWrongAt: att.completedAt,
            note: prev?.note ?? '',
          });
        }
      }
    }
    const seeded = Array.from(map.values()).reverse();
    kvSetRaw(SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK, JSON.stringify(seeded));
    return seeded;
  } catch {
    return [];
  }
}

export function saveCorrectionNotebook(entries: CorrectionEntry[]): void {
  kvSet(SCOPED_BASE_KEYS.CORRECTION_NOTEBOOK, JSON.stringify(entries));
}

export function recordMistakesToNotebook(attempt: TestAttempt): CorrectionEntry[] {
  const current = loadCorrectionNotebook();
  const byId = new Map(current.map((e) => [e.questionId, e]));

  for (const qId of attempt.questionIds) {
    const chosen = attempt.answers[qId];
    if (chosen !== null && chosen !== undefined && !attempt.correctMap[qId]) {
      const existing = byId.get(qId);
      byId.delete(qId);
      const updated: CorrectionEntry = {
        questionId: qId,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        lastWrongOptionIndex: chosen,
        lastTestTitle: attempt.title,
        lastWrongAt: attempt.completedAt,
        note: existing?.note ?? '',
      };
      byId.set(qId, updated);
    }
  }

  const updatedIds = new Set(
    attempt.questionIds.filter((qId) => {
      const chosen = attempt.answers[qId];
      return chosen !== null && chosen !== undefined && !attempt.correctMap[qId];
    })
  );
  const newestFirst: CorrectionEntry[] = [];
  for (const qId of updatedIds) {
    const entry = byId.get(qId);
    if (entry) newestFirst.push(entry);
  }
  for (const entry of current) {
    if (!updatedIds.has(entry.questionId)) {
      newestFirst.push(entry);
    }
  }

  saveCorrectionNotebook(newestFirst);
  return newestFirst;
}

export function removeFromCorrectionNotebook(questionId: string): CorrectionEntry[] {
  const current = loadCorrectionNotebook();
  const next = current.filter((e) => e.questionId !== questionId);
  saveCorrectionNotebook(next);
  return next;
}

export function updateCorrectionNote(questionId: string, note: string): CorrectionEntry[] {
  const current = loadCorrectionNotebook();
  const next = current.map((e) =>
    e.questionId === questionId ? { ...e, note } : e
  );
  saveCorrectionNotebook(next);
  return next;
}

export function makeWeakTopicKey(subject: SubjectId, chapterId: string, topic: string): string {
  return `${subject}::${chapterId}::${topic}`;
}

export function loadWeakTopics(
  questionLookup?: Map<string, Question>,
  attemptsIfFirstRun: TestAttempt[] = []
): WeakTopicEntry[] {
  try {
    const raw = kvGet(SCOPED_BASE_KEYS.WEAK_TOPICS);
    if (raw !== null) {
      return JSON.parse(raw) as WeakTopicEntry[];
    }
    if (!questionLookup || attemptsIfFirstRun.length === 0) {
      kvSetRaw(SCOPED_BASE_KEYS.WEAK_TOPICS, JSON.stringify([]));
      return [];
    }
    const map = new Map<string, WeakTopicEntry>();
    for (let i = attemptsIfFirstRun.length - 1; i >= 0; i--) {
      const att = attemptsIfFirstRun[i];
      for (const qId of att.questionIds) {
        const q = questionLookup.get(qId);
        if (!q) continue;
        const chosen = att.answers[qId];
        const isSkipped = chosen === null || chosen === undefined;
        const isWrong = !isSkipped && !att.correctMap[qId];
        if (!isSkipped && !isWrong) continue;

        const key = makeWeakTopicKey(q.subject, q.chapterId, q.topic);
        const prev = map.get(key);
        map.set(key, {
          key,
          subject: q.subject,
          chapterId: q.chapterId,
          topic: q.topic,
          wrongCount: (prev?.wrongCount ?? 0) + (isWrong ? 1 : 0),
          skippedCount: (prev?.skippedCount ?? 0) + (isSkipped ? 1 : 0),
          lastTestTitle: att.title,
          updatedAt: att.completedAt,
        });
      }
    }
    const seeded = Array.from(map.values()).reverse();
    kvSetRaw(SCOPED_BASE_KEYS.WEAK_TOPICS, JSON.stringify(seeded));
    return seeded;
  } catch {
    return [];
  }
}

export function saveWeakTopics(entries: WeakTopicEntry[]): void {
  kvSet(SCOPED_BASE_KEYS.WEAK_TOPICS, JSON.stringify(entries));
}

export function recordWeakTopicsFromAttempt(
  attempt: TestAttempt,
  questionLookup: Map<string, Question>
): WeakTopicEntry[] {
  const current = loadWeakTopics();
  const byKey = new Map(current.map((e) => [e.key, e]));
  const touchedKeys = new Set<string>();

  for (const qId of attempt.questionIds) {
    const q = questionLookup.get(qId);
    if (!q) continue;
    const chosen = attempt.answers[qId];
    const isSkipped = chosen === null || chosen === undefined;
    const isWrong = !isSkipped && !attempt.correctMap[qId];
    if (!isSkipped && !isWrong) continue;

    const key = makeWeakTopicKey(q.subject, q.chapterId, q.topic);
    touchedKeys.add(key);
    const prev = byKey.get(key);
    byKey.set(key, {
      key,
      subject: q.subject,
      chapterId: q.chapterId,
      topic: q.topic,
      wrongCount: (prev?.wrongCount ?? 0) + (isWrong ? 1 : 0),
      skippedCount: (prev?.skippedCount ?? 0) + (isSkipped ? 1 : 0),
      lastTestTitle: attempt.title,
      updatedAt: attempt.completedAt,
    });
  }

  const next: WeakTopicEntry[] = [];
  for (const key of touchedKeys) {
    const entry = byKey.get(key);
    if (entry) next.push(entry);
  }
  for (const entry of current) {
    if (!touchedKeys.has(entry.key)) {
      next.push(entry);
    }
  }

  saveWeakTopics(next);
  return next;
}

export function removeWeakTopic(key: string): WeakTopicEntry[] {
  const current = loadWeakTopics();
  const next = current.filter((e) => e.key !== key);
  saveWeakTopics(next);
  return next;
}

export interface QuestionPerformanceMap {
  attemptedIds: Set<string>;
  wrongIds: Set<string>;
  correctIds: Set<string>;
}

export function buildQuestionPerformance(attempts: TestAttempt[]): QuestionPerformanceMap {
  const attemptedIds = new Set<string>();
  const latestCorrect = new Map<string, boolean>();

  for (let i = attempts.length - 1; i >= 0; i--) {
    const att = attempts[i];
    for (const qId of att.questionIds) {
      const chosen = att.answers[qId];
      if (chosen !== null && chosen !== undefined) {
        attemptedIds.add(qId);
        latestCorrect.set(qId, Boolean(att.correctMap[qId]));
      }
    }
  }

  const wrongIds = new Set<string>();
  const correctIds = new Set<string>();
  latestCorrect.forEach((isCorrect, qId) => {
    if (isCorrect) correctIds.add(qId);
    else wrongIds.add(qId);
  });

  return { attemptedIds, wrongIds, correctIds };
}

export interface ChapterStats {
  totalQuestions: number;
  attemptedUnique: number;
  correctUnique: number;
  wrongUnique: number;
  accuracyPct: number;
  testsCompleted: number;
}

export function computeChapterStats(
  chapterId: string,
  allQuestions: Question[],
  attempts: TestAttempt[],
  perf: QuestionPerformanceMap
): ChapterStats {
  const chapterQs = allQuestions.filter((q) => q.chapterId === chapterId);
  let attemptedUnique = 0;
  let correctUnique = 0;
  let wrongUnique = 0;

  for (const q of chapterQs) {
    if (perf.attemptedIds.has(q.id)) attemptedUnique++;
    if (perf.correctIds.has(q.id)) correctUnique++;
    if (perf.wrongIds.has(q.id)) wrongUnique++;
  }

  const testsCompleted = attempts.filter((a) => a.chapterId === chapterId).length;
  const accuracyPct = attemptedUnique > 0 ? Math.round((correctUnique / attemptedUnique) * 100) : 0;

  return {
    totalQuestions: chapterQs.length,
    attemptedUnique,
    correctUnique,
    wrongUnique,
    accuracyPct,
    testsCompleted,
  };
}

export function computeSubjectSummary(
  subject: SubjectId,
  allQuestions: Question[],
  perf: QuestionPerformanceMap
) {
  const qs = allQuestions.filter((q) => q.subject === subject);
  let attempted = 0;
  let correct = 0;
  for (const q of qs) {
    if (perf.attemptedIds.has(q.id)) attempted++;
    if (perf.correctIds.has(q.id)) correct++;
  }
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
  return { total: qs.length, attempted, correct, accuracy };
}
