import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  BookOpenCheck,
  Database,
  GraduationCap,
  Moon,
  RefreshCw,
  Sliders,
  Sun,
  Trophy,
  User,
  Zap,
} from 'lucide-react';
import {
  ActiveTestConfig,
  CorrectionEntry,
  Question,
  SavedTestSession,
  TestAttempt,
  UserAccount,
  WeakTopicEntry,
} from './types/exam';
import {
  buildQuestionPerformance,
  clearAllAttempts,
  clearSavedTestSession,
  loadAttempts,
  loadBookmarks,
  loadCorrectionNotebook,
  loadCustomQuestions,
  loadLiteMode,
  loadSavedTestSession,
  loadTheme,
  loadWeakTopics,
  recordMistakesToNotebook,
  recordWeakTopicsFromAttempt,
  removeFromCorrectionNotebook,
  removeWeakTopic,
  saveActiveTestSession,
  saveAttempt,
  saveCorrectionNotebook,
  saveCustomQuestions,
  saveLiteMode,
  saveTheme,
  saveWeakTopics,
  setActiveStorageUserId,
  toggleBookmarkStorage,
  updateCorrectionNote,
} from './utils/storage';
import {
  restoreActiveSessionNamespace,
  signOutAccount,
} from './utils/auth';
import { loadCloudSyncUrl, syncAccountTwoWay } from './utils/cloudSync';
import { buildReattemptFromAttempt } from './utils/testBuilder';
import {
  checkForAppUpdate,
  getCurrentBuildInfo,
  RemoteVersionInfo,
} from './utils/updater';
import { DashboardView } from './components/DashboardView';
import { UpdateModal } from './components/UpdateModal';
import { AuthView } from './components/AuthView';
import { AccountModal } from './components/AccountModal';
import { TestPdfModal, TestPdfPayload } from './components/TestPdfModal';

// Lazy-load secondary views & CBT engine so startup stays fast & light on low-end phones
const MockSimulatorView = lazy(() =>
  import('./components/MockSimulatorView').then((m) => ({ default: m.MockSimulatorView }))
);
const CustomBuilderView = lazy(() =>
  import('./components/CustomBuilderView').then((m) => ({ default: m.CustomBuilderView }))
);
const CorrectionNotebookView = lazy(() =>
  import('./components/CorrectionNotebookView').then((m) => ({ default: m.CorrectionNotebookView }))
);
const AnalyticsView = lazy(() =>
  import('./components/AnalyticsView').then((m) => ({ default: m.AnalyticsView }))
);
const QuestionBankView = lazy(() =>
  import('./components/QuestionBankView').then((m) => ({ default: m.QuestionBankView }))
);
const TestEngine = lazy(() =>
  import('./components/TestEngine').then((m) => ({ default: m.TestEngine }))
);
const ResultReview = lazy(() =>
  import('./components/ResultReview').then((m) => ({ default: m.ResultReview }))
);

type NavTab = 'chapters' | 'mocks' | 'custom' | 'notebook' | 'analytics' | 'bank';

const ViewFallback: React.FC = () => (
  <div className="page-container">
    <div className="card empty-state">
      <p className="muted-text">Loading view…</p>
    </div>
  </div>
);

interface AuthenticatedAppProps {
  account: UserAccount;
  theme: 'dark' | 'light';
  liteMode: boolean;
  onToggleTheme: () => void;
  onToggleLite: () => void;
  onSignOut: () => void;
}

const AuthenticatedApp: React.FC<AuthenticatedAppProps> = ({
  account,
  theme,
  liteMode,
  onToggleTheme,
  onToggleLite,
  onSignOut,
}) => {
  // Ensure storage namespace matches this signed-in account before loading states
  setActiveStorageUserId(account.id);

  const [navTab, setNavTab] = useState<NavTab>('chapters');
  const [builtinQuestions, setBuiltinQuestions] = useState<Question[]>([]);
  const [outsideQuestions, setOutsideQuestions] = useState<Question[]>([]);
  const [bankReady, setBankReady] = useState(false);
  const [attempts, setAttempts] = useState<TestAttempt[]>(() => loadAttempts());
  const [notebookEntries, setNotebookEntries] = useState<CorrectionEntry[]>(() =>
    loadCorrectionNotebook(loadAttempts())
  );
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() =>
    loadCustomQuestions()
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());
  const [savedSession, setSavedSession] = useState<SavedTestSession | null>(() =>
    loadSavedTestSession()
  );
  const [activeTest, setActiveTest] = useState<ActiveTestConfig | null>(null);
  const [resumeSessionData, setResumeSessionData] = useState<SavedTestSession | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<TestAttempt | null>(null);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [testPdfPayload, setTestPdfPayload] = useState<TestPdfPayload | null>(null);
  const [availableUpdate, setAvailableUpdate] = useState<RemoteVersionInfo | null>(null);
  const [updateSourceUrl, setUpdateSourceUrl] = useState('');
  const activeTestRef = React.useRef(false);
  activeTestRef.current = Boolean(activeTest);

  // Lazy-load main question bank right after initial frame paint for instant startup on low-end phones
  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      import('./data').then((mod) => {
        if (!cancelled) {
          setBuiltinQuestions(mod.BUILTIN_QUESTIONS);
          setBankReady(true);
        }
      });
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Load Outside-Bank questions on-demand
  const needsOutsideBank =
    navTab === 'custom' ||
    navTab === 'analytics' ||
    navTab === 'notebook' ||
    Boolean(reviewAttempt);

  useEffect(() => {
    if (!needsOutsideBank || outsideQuestions.length > 0) return;
    let cancelled = false;
    import('./data/outside').then((mod) => {
      if (!cancelled) {
        setOutsideQuestions(mod.OUTSIDE_CUSTOM_QUESTIONS);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [needsOutsideBank, outsideQuestions.length]);

  // Automatic OTA update check on startup, foreground resume, and Service Worker update
  useEffect(() => {
    const runCheck = () => {
      checkForAppUpdate().then((res) => {
        if (res.hasUpdate && res.remote) {
          setAvailableUpdate(res.remote);
          setUpdateSourceUrl(res.sourceUrl);
          setUpdateModalOpen(true);
        }
      });
    };

    const bootTimer = window.setTimeout(runCheck, 1500);
    const onVisChange = () => {
      if (document.visibilityState === 'visible') runCheck();
    };
    const onSwUpdate = () => {
      const cur = getCurrentBuildInfo();
      setAvailableUpdate({
        version: cur.version,
        buildId: `${cur.buildId}-new`,
        builtAt: new Date().toISOString(),
      });
      setUpdateModalOpen(true);
    };

    document.addEventListener('visibilitychange', onVisChange);
    window.addEventListener('gujcet:sw-update', onSwUpdate);
    return () => {
      window.clearTimeout(bootTimer);
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('gujcet:sw-update', onSwUpdate);
    };
  }, []);

  const allQuestions = useMemo(
    () => [...customQuestions, ...builtinQuestions],
    [customQuestions, builtinQuestions]
  );

  const combinedPool = useMemo(
    () => [...allQuestions, ...outsideQuestions],
    [allQuestions, outsideQuestions]
  );

  const questionLookup = useMemo(
    () => new Map(combinedPool.map((q) => [q.id, q])),
    [combinedPool]
  );

  const [weakTopics, setWeakTopics] = useState<WeakTopicEntry[]>(() =>
    loadWeakTopics()
  );

  const seededWeakRef = React.useRef(false);
  useEffect(() => {
    if (seededWeakRef.current || !bankReady) return;
    seededWeakRef.current = true;
    if (weakTopics.length === 0 && attempts.length > 0) {
      const migrated = loadWeakTopics(questionLookup, attempts);
      if (migrated.length > 0) setWeakTopics(migrated);
    }
  }, [bankReady, attempts, questionLookup, weakTopics.length]);

  const perf = useMemo(() => buildQuestionPerformance(attempts), [attempts]);

  const triggerBackgroundCloudSync = () => {
    if (account.id !== 'guest' && loadCloudSyncUrl()) {
      syncAccountTwoWay(account)
        .then((res) => {
          if (res.ok && res.appliedFromCloud && !activeTestRef.current) {
            reloadAccountDataAfterImport();
          }
        })
        .catch(() => {});
    }
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarks(toggleBookmarkStorage(questionId));
    triggerBackgroundCloudSync();
  };

  const startNewTest = (cfg: ActiveTestConfig) => {
    setResumeSessionData(null);
    setActiveTest(cfg);
  };

  const handleSaveProgress = (session: SavedTestSession) => {
    saveActiveTestSession(session);
  };

  const handleSaveAndPause = (session: SavedTestSession) => {
    saveActiveTestSession(session);
    setSavedSession(session);
    setActiveTest(null);
    setResumeSessionData(null);
    setNavTab('chapters');
    triggerBackgroundCloudSync();
  };

  const handleResumeSaved = () => {
    if (!savedSession) return;
    setReviewAttempt(null);
    setResumeSessionData(savedSession);
    setActiveTest(savedSession.config);
  };

  const handleDiscardSaved = () => {
    clearSavedTestSession();
    setSavedSession(null);
    setResumeSessionData(null);
    triggerBackgroundCloudSync();
  };

  const handleTestComplete = (attempt: TestAttempt) => {
    const updated = saveAttempt(attempt);
    setAttempts(updated);
    const updatedNotebook = recordMistakesToNotebook(attempt);
    setNotebookEntries(updatedNotebook);
    const updatedWeakTopics = recordWeakTopicsFromAttempt(attempt, questionLookup);
    setWeakTopics(updatedWeakTopics);
    clearSavedTestSession();
    setSavedSession(null);
    setResumeSessionData(null);
    setActiveTest(null);
    setReviewAttempt(attempt);
    triggerBackgroundCloudSync();
  };

  const handleRemoveWeakTopic = (key: string) => {
    setWeakTopics(removeWeakTopic(key));
    triggerBackgroundCloudSync();
  };

  const handleRestoreWeakTopic = (entry: WeakTopicEntry) => {
    const next = [entry, ...weakTopics.filter((t) => t.key !== entry.key)];
    saveWeakTopics(next);
    setWeakTopics(next);
    triggerBackgroundCloudSync();
  };

  const handleReattemptAttempt = (attempt: TestAttempt) => {
    const cfg = buildReattemptFromAttempt(attempt, questionLookup);
    if (cfg.questions.length === 0) return;
    setReviewAttempt(null);
    startNewTest(cfg);
  };

  const handleOpenAttemptPdf = (attempt: TestAttempt) => {
    const qs = attempt.questionIds
      .map((id) => questionLookup.get(id))
      .filter((q): q is Question => Boolean(q));
    if (qs.length === 0) return;
    setTestPdfPayload({
      title: attempt.title,
      subtitle: `Completed on ${new Date(attempt.completedAt).toLocaleString()}`,
      questions: qs,
      negativeMarking: attempt.negativeMarking,
      timeLimitMinutes: attempt.timeLimitSeconds > 0 ? Math.round(attempt.timeLimitSeconds / 60) : undefined,
      scoreSummary: `${attempt.score}/${attempt.maxScore}`,
      filenamePrefix: attempt.title,
      answers: attempt.answers,
    });
  };

  const handleRemoveNotebookEntry = (questionId: string) => {
    setNotebookEntries(removeFromCorrectionNotebook(questionId));
    triggerBackgroundCloudSync();
  };

  const handleRestoreNotebookEntry = (entry: CorrectionEntry) => {
    const next = [entry, ...notebookEntries.filter((e) => e.questionId !== entry.questionId)];
    saveCorrectionNotebook(next);
    setNotebookEntries(next);
    triggerBackgroundCloudSync();
  };

  const handleUpdateNotebookNote = (questionId: string, note: string) => {
    setNotebookEntries(updateCorrectionNote(questionId, note));
    triggerBackgroundCloudSync();
  };

  const handleAddCustomQuestions = (newQs: Question[]) => {
    const merged = [...newQs, ...customQuestions];
    setCustomQuestions(merged);
    saveCustomQuestions(merged);
    triggerBackgroundCloudSync();
  };

  const handleDeleteCustomQuestion = (id: string) => {
    const next = customQuestions.filter((q) => q.id !== id);
    setCustomQuestions(next);
    saveCustomQuestions(next);
    triggerBackgroundCloudSync();
  };

  const handleClearCustomQuestions = () => {
    setCustomQuestions([]);
    saveCustomQuestions([]);
    triggerBackgroundCloudSync();
  };

  const handleClearHistory = () => {
    clearAllAttempts();
    setAttempts([]);
    triggerBackgroundCloudSync();
  };

  const handleRetryQuestions = (questions: Question[], title: string) => {
    setReviewAttempt(null);
    setActiveTest({
      id: `retry-${Date.now()}`,
      title,
      mode: 'custom-mix',
      subjectScope: 'group-a',
      questions,
      timeLimitSeconds: 0,
      instantFeedback: true,
      negativeMarking: false,
    });
  };

  const reloadAccountDataAfterImport = () => {
    setAttempts(loadAttempts());
    setNotebookEntries(loadCorrectionNotebook());
    setWeakTopics(loadWeakTopics());
    setCustomQuestions(loadCustomQuestions());
    setBookmarks(loadBookmarks());
    setSavedSession(loadSavedTestSession());
  };

  // Automatic 2-way Firebase Cloud Sync on boot, window focus, tab resume, and every 20s
  useEffect(() => {
    if (account.id === 'guest') return;
    let cancelled = false;
    let lastCheckedAt = 0;

    const runSync = async (force = false) => {
      if (cancelled || !loadCloudSyncUrl()) return;
      const now = Date.now();
      if (!force && now - lastCheckedAt < 5000) return;
      lastCheckedAt = now;
      const res = await syncAccountTwoWay(account);
      if (!cancelled && res.ok && res.appliedFromCloud && !activeTestRef.current) {
        reloadAccountDataAfterImport();
      }
    };

    const bootSync = window.setTimeout(() => runSync(true), 400);
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible' && !activeTestRef.current) {
        runSync(false);
      }
    }, 20000);
    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        runSync(false);
      }
    };

    document.addEventListener('visibilitychange', onFocusOrVisible);
    window.addEventListener('focus', onFocusOrVisible);
    return () => {
      cancelled = true;
      window.clearTimeout(bootSync);
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.removeEventListener('focus', onFocusOrVisible);
    };
  }, [account]);

  if (activeTest) {
    return (
      <Suspense fallback={<ViewFallback />}>
        <TestEngine
          config={activeTest}
          initialSession={resumeSessionData}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onSaveProgress={handleSaveProgress}
          onSaveAndPause={handleSaveAndPause}
          onComplete={handleTestComplete}
          onExit={() => {
            clearSavedTestSession();
            setSavedSession(null);
            setResumeSessionData(null);
            setActiveTest(null);
          }}
        />
      </Suspense>
    );
  }

  return (
    <div className="app-shell">
      <header className="top-navbar">
        <div className="navbar-inner">
          <button
            className="brand-btn"
            onClick={() => {
              setReviewAttempt(null);
              setNavTab('chapters');
            }}
          >
            <div className="brand-logo">
              <GraduationCap size={20} />
            </div>
            <div className="brand-text">
              <strong>GUJCET 2027 Pro</strong>
              <span className="desktop-only-inline">Group A · PCM CBT Suite</span>
            </div>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            <button
              className={`nav-btn ${!reviewAttempt && navTab === 'chapters' ? 'active' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('chapters');
              }}
            >
              <BookOpenCheck size={16} />
              Chapterwise
            </button>
            <button
              className={`nav-btn ${!reviewAttempt && navTab === 'mocks' ? 'active' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('mocks');
              }}
            >
              <Trophy size={16} />
              Full Mocks
            </button>
            <button
              className={`nav-btn ${!reviewAttempt && navTab === 'custom' ? 'active' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('custom');
              }}
            >
              <Sliders size={16} />
              Custom Builder
            </button>
            <button
              className={`nav-btn ${!reviewAttempt && navTab === 'notebook' ? 'active' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('notebook');
              }}
            >
              <BookMarked size={16} />
              Correction Notebook
              {notebookEntries.length > 0 && (
                <span className="nav-badge">{notebookEntries.length}</span>
              )}
            </button>
            <button
              className={`nav-btn ${!reviewAttempt && navTab === 'analytics' ? 'active' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('analytics');
              }}
            >
              <BarChart3 size={16} />
              Analytics
            </button>
            <button
              className={`nav-btn ${!reviewAttempt && navTab === 'bank' ? 'active' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('bank');
              }}
            >
              <Database size={16} />
              Question Bank
            </button>
          </nav>

          <div className="btn-row header-actions-row">
            <button
              className={`icon-btn mobile-only-btn ${!reviewAttempt && navTab === 'bank' ? 'active-icon-btn' : ''}`}
              onClick={() => {
                setReviewAttempt(null);
                setNavTab('bank');
              }}
              title="Question Bank"
              aria-label="Open Question Bank"
            >
              <Database size={16} />
            </button>
            <button
              className="btn btn-secondary btn-sm account-pill-btn"
              onClick={() => setAccountModalOpen(true)}
              title="Manage Account & Sync"
              aria-label="Manage Account and Sync"
            >
              <User size={14} />
              <span className="account-pill-name">{account.name}</span>
            </button>
            <button
              className="icon-btn"
              onClick={() => setUpdateModalOpen(true)}
              title="Check for App Updates"
              aria-label="Check for App Updates"
              style={{ position: 'relative' }}
            >
              <RefreshCw size={16} />
              {availableUpdate && (
                <span
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                  }}
                />
              )}
            </button>
            <button
              className={`btn btn-sm lite-toggle-btn ${liteMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={onToggleLite}
              title="Lite Mode disables shadows, blurs & animations for low-end devices"
              aria-label="Toggle Lite Mode"
            >
              <Zap size={14} />
              <span className="lite-label">{liteMode ? 'Lite: ON' : 'Lite Mode'}</span>
            </button>
            <button
              className="icon-btn theme-btn"
              onClick={onToggleTheme}
              title="Toggle Light / Dark Theme"
              aria-label="Toggle Light or Dark Theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <Suspense fallback={<ViewFallback />}>
          {reviewAttempt ? (
            <ResultReview
              attempt={reviewAttempt}
              questionLookup={questionLookup}
              bookmarks={bookmarks}
              onToggleBookmark={handleToggleBookmark}
              onRetryQuestions={handleRetryQuestions}
              onReattemptTest={handleReattemptAttempt}
              onDownloadPdf={() => handleOpenAttemptPdf(reviewAttempt)}
              onOpenNotebook={() => {
                setReviewAttempt(null);
                setNavTab('notebook');
              }}
              onBack={() => setReviewAttempt(null)}
            />
          ) : navTab === 'chapters' ? (
            <DashboardView
              allQuestions={allQuestions}
              attempts={attempts}
              perf={perf}
              bookmarks={bookmarks}
              notebookCount={notebookEntries.length}
              savedSession={savedSession}
              onResumeSaved={handleResumeSaved}
              onDiscardSaved={handleDiscardSaved}
              onStartTest={startNewTest}
              onInspectAttempt={(att) => setReviewAttempt(att)}
              onReattemptAttempt={handleReattemptAttempt}
              onExportTestPdf={(payload) => setTestPdfPayload(payload)}
              onExportAttemptPdf={handleOpenAttemptPdf}
              onNavigate={(tab) => setNavTab(tab)}
            />
          ) : navTab === 'mocks' ? (
            <MockSimulatorView
              allQuestions={allQuestions}
              onStartTest={startNewTest}
              onExportTestPdf={(payload) => setTestPdfPayload(payload)}
            />
          ) : navTab === 'custom' ? (
            <CustomBuilderView
              mainQuestions={allQuestions}
              outsideQuestions={outsideQuestions}
              perf={perf}
              bookmarks={bookmarks}
              onStartTest={startNewTest}
            />
          ) : navTab === 'notebook' ? (
            <CorrectionNotebookView
              studentName={account.name}
              entries={notebookEntries}
              questionLookup={questionLookup}
              onRemoveEntry={handleRemoveNotebookEntry}
              onRestoreEntry={handleRestoreNotebookEntry}
              onUpdateNote={handleUpdateNotebookNote}
              onStartTest={startNewTest}
            />
          ) : navTab === 'analytics' ? (
            <AnalyticsView
              accountUsername={account.username}
              allQuestions={allQuestions}
              combinedPool={combinedPool}
              attempts={attempts}
              perf={perf}
              weakTopics={weakTopics}
              onInspectAttempt={(att) => setReviewAttempt(att)}
              onReattemptAttempt={handleReattemptAttempt}
              onExportAttemptPdf={handleOpenAttemptPdf}
              onStartTest={startNewTest}
              onRemoveWeakTopic={handleRemoveWeakTopic}
              onRestoreWeakTopic={handleRestoreWeakTopic}
              onClearHistory={handleClearHistory}
            />
          ) : (
            <QuestionBankView
              builtInQuestions={builtinQuestions}
              customQuestions={customQuestions}
              onAddCustomQuestions={handleAddCustomQuestions}
              onDeleteCustomQuestion={handleDeleteCustomQuestion}
              onClearCustomQuestions={handleClearCustomQuestions}
            />
          )}
        </Suspense>
      </main>

      {/* Mobile Bottom Navigation Bar (hidden on desktop > 768px) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          className={`mbn-item ${!reviewAttempt && navTab === 'chapters' ? 'active' : ''}`}
          onClick={() => {
            setReviewAttempt(null);
            setNavTab('chapters');
          }}
        >
          <span className="mbn-icon-wrap">
            <BookOpenCheck size={19} />
          </span>
          <span className="mbn-label">Chapters</span>
        </button>
        <button
          className={`mbn-item ${!reviewAttempt && navTab === 'mocks' ? 'active' : ''}`}
          onClick={() => {
            setReviewAttempt(null);
            setNavTab('mocks');
          }}
        >
          <span className="mbn-icon-wrap">
            <Trophy size={19} />
          </span>
          <span className="mbn-label">Mocks</span>
        </button>
        <button
          className={`mbn-item ${!reviewAttempt && navTab === 'custom' ? 'active' : ''}`}
          onClick={() => {
            setReviewAttempt(null);
            setNavTab('custom');
          }}
        >
          <span className="mbn-icon-wrap">
            <Sliders size={19} />
          </span>
          <span className="mbn-label">Custom</span>
        </button>
        <button
          className={`mbn-item ${!reviewAttempt && navTab === 'notebook' ? 'active' : ''}`}
          onClick={() => {
            setReviewAttempt(null);
            setNavTab('notebook');
          }}
        >
          <span className="mbn-icon-wrap">
            <BookMarked size={19} />
            {notebookEntries.length > 0 && (
              <span className="mbn-badge">
                {notebookEntries.length > 99 ? '99+' : notebookEntries.length}
              </span>
            )}
          </span>
          <span className="mbn-label">Mistakes</span>
        </button>
        <button
          className={`mbn-item ${!reviewAttempt && navTab === 'analytics' ? 'active' : ''}`}
          onClick={() => {
            setReviewAttempt(null);
            setNavTab('analytics');
          }}
        >
          <span className="mbn-icon-wrap">
            <BarChart3 size={19} />
          </span>
          <span className="mbn-label">Analytics</span>
        </button>
      </nav>

      <UpdateModal
        open={updateModalOpen}
        updateAvailable={availableUpdate}
        sourceUrl={updateSourceUrl}
        onClose={() => setUpdateModalOpen(false)}
        onUpdateFound={(remote, url) => {
          setAvailableUpdate(remote);
          setUpdateSourceUrl(url);
        }}
      />

      <AccountModal
        open={accountModalOpen}
        account={account}
        onClose={() => setAccountModalOpen(false)}
        onSignOut={() => {
          setAccountModalOpen(false);
          onSignOut();
        }}
        onImportComplete={() => {
          reloadAccountDataAfterImport();
          setAccountModalOpen(false);
        }}
        onSyncComplete={() => {
          reloadAccountDataAfterImport();
        }}
      />

      <TestPdfModal
        payload={testPdfPayload}
        studentName={account.name}
        onClose={() => setTestPdfPayload(null)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  const [account, setAccount] = useState<UserAccount | null>(() =>
    restoreActiveSessionNamespace()
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadTheme());
  const [liteMode, setLiteMode] = useState<boolean>(() => loadLiteMode());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-lite', liteMode ? 'true' : 'false');
    saveLiteMode(liteMode);
  }, [liteMode]);

  if (!account) {
    return (
      <AuthView
        onAuthenticated={(acc) => {
          setActiveStorageUserId(acc.id);
          setAccount(acc);
        }}
      />
    );
  }

  return (
    <AuthenticatedApp
      key={account.id}
      account={account}
      theme={theme}
      liteMode={liteMode}
      onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      onToggleLite={() => setLiteMode((v) => !v)}
      onSignOut={() => {
        signOutAccount();
        setAccount(null);
      }}
    />
  );
};

export default App;
