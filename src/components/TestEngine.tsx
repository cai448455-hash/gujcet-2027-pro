import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  PauseCircle,
  Save,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import {
  ActiveTestConfig,
  PaletteState,
  SavedTestSession,
  SubjectId,
  TestAttempt,
} from '../types/exam';
import { CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';
import { VideoSolutionLinks } from './VideoSolutionLinks';

interface TestEngineProps {
  config: ActiveTestConfig;
  initialSession?: SavedTestSession | null;
  bookmarks: string[];
  onToggleBookmark: (questionId: string) => void;
  onSaveProgress: (session: SavedTestSession) => void;
  onSaveAndPause: (session: SavedTestSession) => void;
  onComplete: (attempt: TestAttempt) => void;
  onExit: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const ExamTimer: React.FC<{
  initialElapsedSeconds: number;
  timeLimitSeconds: number;
  elapsedRef: React.MutableRefObject<number>;
  currentQuestionId: string | undefined;
  timePerQuestionRef: React.MutableRefObject<Record<string, number>>;
  onPeriodicSave: () => void;
  onTimeUp: () => void;
}> = React.memo(
  ({
    initialElapsedSeconds,
    timeLimitSeconds,
    elapsedRef,
    currentQuestionId,
    timePerQuestionRef,
    onPeriodicSave,
    onTimeUp,
  }) => {
    const [tickSeconds, setTickSeconds] = useState(initialElapsedSeconds);
    const isTimed = timeLimitSeconds > 0;
    const onTimeUpRef = useRef(onTimeUp);
    onTimeUpRef.current = onTimeUp;
    const onSaveRef = useRef(onPeriodicSave);
    onSaveRef.current = onPeriodicSave;

    const currentQRef = useRef(currentQuestionId);
    currentQRef.current = currentQuestionId;

    useEffect(() => {
      const id = window.setInterval(() => {
        elapsedRef.current += 1;
        const qId = currentQRef.current;
        if (qId) {
          timePerQuestionRef.current[qId] =
            (timePerQuestionRef.current[qId] ?? 0) + 1;
        }
        setTickSeconds(elapsedRef.current);
        if (elapsedRef.current % 5 === 0) {
          onSaveRef.current();
        }
        if (isTimed && elapsedRef.current >= timeLimitSeconds) {
          onTimeUpRef.current();
        }
      }, 1000);
      return () => window.clearInterval(id);
    }, [isTimed, timeLimitSeconds, elapsedRef, timePerQuestionRef]);

    const displaySeconds = isTimed
      ? Math.max(0, timeLimitSeconds - tickSeconds)
      : tickSeconds;
    const lowTime = isTimed && displaySeconds <= 300;

    return (
      <div className={`cbt-timer ${lowTime ? 'timer-danger' : ''}`}>
        <Clock size={15} />
        <span className="cbt-desktop-label">{isTimed ? 'Time Left:' : 'Elapsed:'}</span>
        <strong>{formatClock(displaySeconds)}</strong>
      </div>
    );
  }
);

export const TestEngine: React.FC<TestEngineProps> = ({
  config,
  initialSession,
  bookmarks,
  onToggleBookmark,
  onSaveProgress,
  onSaveAndPause,
  onComplete,
  onExit,
}) => {
  const [currentIdx, setCurrentIdx] = useState(initialSession?.currentIdx ?? 0);
  const [answers, setAnswers] = useState<Record<string, number | null>>(
    initialSession?.answers ?? {}
  );
  const [visited, setVisited] = useState<Set<string>>(() => {
    if (initialSession?.visitedIds?.length) {
      return new Set(initialSession.visitedIds);
    }
    const first = config.questions[0]?.id;
    return first ? new Set([first]) : new Set();
  });
  const [marked, setMarked] = useState<Set<string>>(
    () => new Set(initialSession?.markedIds ?? [])
  );
  const [revealed, setRevealed] = useState<Set<string>>(
    () => new Set(initialSession?.revealedIds ?? [])
  );
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const startedAtRef = useRef<string>(
    initialSession?.startedAt ?? new Date().toISOString()
  );
  const submittedRef = useRef(false);
  const elapsedRef = useRef<number>(initialSession?.elapsedSeconds ?? 0);
  const timePerQuestionRef = useRef<Record<string, number>>(
    initialSession?.timePerQuestion ? { ...initialSession.timePerQuestion } : {}
  );

  const questions = config.questions;
  const currentQ = questions[currentIdx];

  const buildSnapshot = useCallback((): SavedTestSession => {
    return {
      config,
      currentIdx,
      answers,
      visitedIds: Array.from(visited),
      markedIds: Array.from(marked),
      revealedIds: Array.from(revealed),
      elapsedSeconds: elapsedRef.current,
      timePerQuestion: { ...timePerQuestionRef.current },
      startedAt: startedAtRef.current,
      savedAt: new Date().toISOString(),
    };
  }, [config, currentIdx, answers, visited, marked, revealed]);

  const snapshotRef = useRef(buildSnapshot);
  snapshotRef.current = buildSnapshot;
  const onSaveProgressRef = useRef(onSaveProgress);
  onSaveProgressRef.current = onSaveProgress;

  // Auto-save whenever answers, current index, or marks change (ref prevents parent re-render loop)
  useEffect(() => {
    if (!submittedRef.current) {
      onSaveProgressRef.current(buildSnapshot());
    }
  }, [buildSnapshot]);

  // Flush progress if window is closed abruptly
  useEffect(() => {
    const onBeforeUnload = () => {
      if (!submittedRef.current) {
        onSaveProgressRef.current(snapshotRef.current());
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, []);

  const presentSubjects = useMemo(() => {
    const order: SubjectId[] = ['physics', 'chemistry', 'mathematics'];
    return order.filter((subj) => questions.some((q) => q.subject === subj));
  }, [questions]);

  const finishTest = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    const correctMap: Record<string, boolean> = {};

    for (const q of questions) {
      const chosen = answers[q.id];
      if (chosen === null || chosen === undefined) {
        skippedCount++;
        correctMap[q.id] = false;
      } else if (chosen === q.correctIndex) {
        correctCount++;
        correctMap[q.id] = true;
      } else {
        wrongCount++;
        correctMap[q.id] = false;
      }
    }

    const rawScore = config.negativeMarking
      ? correctCount - wrongCount * 0.25
      : correctCount;

    const attempt: TestAttempt = {
      id: `att-${Date.now()}`,
      title: config.title,
      mode: config.mode,
      subjectScope: config.subjectScope,
      chapterId: config.chapterId,
      startedAt: startedAtRef.current,
      completedAt: new Date().toISOString(),
      durationSeconds: elapsedRef.current,
      timeLimitSeconds: config.timeLimitSeconds,
      questionIds: questions.map((q) => q.id),
      answers,
      correctMap,
      timePerQuestion: { ...timePerQuestionRef.current },
      score: Number(rawScore.toFixed(2)),
      maxScore: questions.length,
      correctCount,
      wrongCount,
      skippedCount,
      negativeMarking: config.negativeMarking,
    };

    onComplete(attempt);
  }, [answers, config, onComplete, questions]);

  const goToIndex = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= questions.length) return;
      setCurrentIdx(idx);
      const qId = questions[idx].id;
      setVisited((prev) => {
        if (prev.has(qId)) return prev;
        const next = new Set(prev);
        next.add(qId);
        return next;
      });
    },
    [questions]
  );

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (!currentQ) return;
      if (!config.instantFeedback && answers[currentQ.id] === optIdx) {
        setAnswers((prev) => ({ ...prev, [currentQ.id]: null }));
        return;
      }
      setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
      if (config.instantFeedback) {
        setRevealed((prev) => {
          if (prev.has(currentQ.id)) return prev;
          const next = new Set(prev);
          next.add(currentQ.id);
          return next;
        });
      }
    },
    [currentQ, config.instantFeedback, answers]
  );

  const handleClearResponse = () => {
    if (!currentQ) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: null }));
  };

  const handleToggleMark = useCallback(() => {
    if (!currentQ) return;
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
  }, [currentQ]);

  const handleSaveAndNext = () => {
    if (currentIdx < questions.length - 1) {
      goToIndex(currentIdx + 1);
    } else {
      setShowSubmitModal(true);
    }
  };

  const handleMarkAndNext = () => {
    if (!currentQ) return;
    if (marked.has(currentQ.id)) {
      handleToggleMark();
      return;
    }
    handleToggleMark();
    if (currentIdx < questions.length - 1) {
      goToIndex(currentIdx + 1);
    }
  };

  const handleQuickSave = () => {
    onSaveProgress(buildSnapshot());
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showSubmitModal || showExitConfirm) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        handleSelectOption(Number(e.key) - 1);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'n') {
        goToIndex(currentIdx + 1);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'p') {
        goToIndex(currentIdx - 1);
      } else if (e.key.toLowerCase() === 'm') {
        handleToggleMark();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIdx, showSubmitModal, showExitConfirm, handleSelectOption, goToIndex, handleToggleMark]);

  const getPaletteState = (qId: string): PaletteState => {
    const hasAns = answers[qId] !== null && answers[qId] !== undefined;
    const isMarked = marked.has(qId);
    const isVisited = visited.has(qId);

    if (hasAns && isMarked) return 'answered-marked';
    if (isMarked) return 'marked-review';
    if (hasAns) return 'answered';
    if (isVisited) return 'not-answered';
    return 'not-visited';
  };

  const counts = useMemo(() => {
    let answered = 0;
    let notAnswered = 0;
    let markedOnly = 0;
    let answeredMarked = 0;
    let notVisited = 0;
    for (const q of questions) {
      const state = getPaletteState(q.id);
      if (state === 'answered') answered++;
      else if (state === 'not-answered') notAnswered++;
      else if (state === 'marked-review') markedOnly++;
      else if (state === 'answered-marked') answeredMarked++;
      else notVisited++;
    }
    return { answered, notAnswered, markedOnly, answeredMarked, notVisited };
  }, [questions, answers, marked, visited]);

  if (!currentQ) {
    return (
      <div className="empty-state">
        <p>No questions matched this test configuration.</p>
        <button className="btn btn-primary" onClick={onExit}>
          Return to Dashboard
        </button>
      </div>
    );
  }

  const chosenOption = answers[currentQ.id] ?? null;
  const isRevealed = config.instantFeedback && revealed.has(currentQ.id);
  const chapter = CHAPTER_MAP[currentQ.chapterId];
  const subjMeta = SUBJECT_META[currentQ.subject];
  const isBookmarked = bookmarks.includes(currentQ.id);

  return (
    <div className="cbt-shell">
      <header className="cbt-header">
        <div className="cbt-header-left">
          <button
            className="btn btn-ghost btn-sm cbt-exit-btn"
            onClick={() => setShowExitConfirm(true)}
            aria-label="Exit Test"
          >
            <ChevronLeft size={18} className="cbt-mobile-only-inline" />
            <span className="cbt-desktop-label">Exit</span>
          </button>
          <div className="cbt-title-wrap">
            <div className="cbt-title">{config.title}</div>
            <div className="cbt-subtitle">
              {config.negativeMarking ? 'GUJCET Marking: +1 / -0.25' : 'Practice Mode (+1 / No Negative)'}
              {' · '}
              {questions.length} Questions
              {savedToast ? ' · Progress Saved!' : ' · Auto-saved'}
            </div>
          </div>
        </div>

        <div className="cbt-header-right">
          <ExamTimer
            initialElapsedSeconds={initialSession?.elapsedSeconds ?? 0}
            timeLimitSeconds={config.timeLimitSeconds}
            elapsedRef={elapsedRef}
            currentQuestionId={currentQ.id}
            timePerQuestionRef={timePerQuestionRef}
            onPeriodicSave={() => {
              if (!submittedRef.current) onSaveProgress(snapshotRef.current());
            }}
            onTimeUp={finishTest}
          />
          <button
            className="btn btn-secondary btn-sm cbt-save-btn cbt-desktop-only-flex"
            onClick={handleQuickSave}
            title="Save current test progress"
          >
            <Save size={15} />
            <span>{savedToast ? 'Saved!' : 'Save'}</span>
          </button>
          <button
            className="btn btn-warning btn-sm cbt-pause-btn"
            onClick={() => {
              submittedRef.current = true;
              onSaveAndPause(buildSnapshot());
            }}
            title="Save your work and return to Dashboard to resume later"
            aria-label="Save and Pause"
          >
            <PauseCircle size={15} />
            <span className="cbt-desktop-label">Save & Pause</span>
          </button>
          <button
            className="btn btn-secondary btn-sm mobile-palette-toggle"
            onClick={() => setMobilePaletteOpen((v) => !v)}
            title="Open Question Palette"
            aria-label="Open Question Palette"
          >
            <LayoutGrid size={15} />
            <span>
              {counts.answered + counts.answeredMarked}/{questions.length}
            </span>
          </button>
          <button
            className="btn btn-primary cbt-submit-btn"
            onClick={() => setShowSubmitModal(true)}
            aria-label="Submit Test"
          >
            <Send size={15} />
            <span className="cbt-desktop-label">Submit Test</span>
            <span className="cbt-mobile-only-inline">Submit</span>
          </button>
        </div>
      </header>

      {presentSubjects.length > 1 && (
        <div className="cbt-subject-bar">
          {presentSubjects.map((subj) => {
            const firstIdx = questions.findIndex((q) => q.subject === subj);
            const subjTotal = questions.filter((q) => q.subject === subj).length;
            const subjAnswered = questions.filter(
              (q) => q.subject === subj && answers[q.id] !== null && answers[q.id] !== undefined
            ).length;
            const active = currentQ.subject === subj;
            return (
              <button
                key={subj}
                className={`cbt-subject-tab ${active ? 'active' : ''}`}
                onClick={() => goToIndex(firstIdx)}
              >
                <span
                  className="dot"
                  style={{ backgroundColor: SUBJECT_META[subj].accentColor }}
                />
                {SUBJECT_META[subj].name}
                <span className="tab-count">
                  {subjAnswered}/{subjTotal}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="cbt-body">
        <main className="cbt-question-pane">
          <div className="q-meta-bar">
            <div className="q-meta-left">
              <span className="q-number-badge">
                Q {currentIdx + 1} / {questions.length}
              </span>
              <span
                className="subject-pill"
                style={{
                  backgroundColor: subjMeta.softBg,
                  color: subjMeta.accentColor,
                  borderColor: subjMeta.borderColor,
                }}
              >
                {subjMeta.name}
              </span>
              {chapter && (
                <span className="chapter-pill">
                  Ch {chapter.number}: {chapter.shortTitle}
                </span>
              )}
              <span className={`diff-pill diff-${currentQ.difficulty.toLowerCase()}`}>
                {currentQ.difficulty}
              </span>
            </div>
            <div className="q-meta-right">
              <span className="topic-tag">{currentQ.topic}</span>
              <button
                className={`icon-btn ${isBookmarked ? 'bookmarked' : ''}`}
                onClick={() => onToggleBookmark(currentQ.id)}
                title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              >
                <Bookmark size={17} fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          <div className="q-stem-card">
            <div className="q-stem-text">
              <MathText text={currentQ.question} />
            </div>

            <div className="q-options-list">
              {currentQ.options.map((opt, idx) => {
                const isSelected = chosenOption === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let stateClass = '';
                if (isRevealed) {
                  if (isCorrect) stateClass = 'opt-correct';
                  else if (isSelected && !isCorrect) stateClass = 'opt-wrong';
                } else if (isSelected) {
                  stateClass = 'opt-selected';
                }

                return (
                  <button
                    key={idx}
                    className={`q-option-btn ${stateClass}`}
                    onClick={() => handleSelectOption(idx)}
                  >
                    <span className="opt-letter">{OPTION_LABELS[idx]}</span>
                    <span className="opt-content">
                      <MathText text={opt} />
                    </span>
                    {isRevealed && isCorrect && (
                      <CheckCircle2 size={18} className="opt-status-icon ok" />
                    )}
                    {isRevealed && isSelected && !isCorrect && (
                      <XCircle size={18} className="opt-status-icon bad" />
                    )}
                  </button>
                );
              })}
            </div>

            {config.instantFeedback && (
              <div className="practice-reveal-bar">
                {!isRevealed ? (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      setRevealed((prev) => new Set(prev).add(currentQ.id))
                    }
                  >
                    <Lightbulb size={15} />
                    Show Solution
                  </button>
                ) : (
                  <div className="instant-explanation">
                    <div className="exp-header">
                      <Lightbulb size={16} />
                      <strong>
                        Solution (Correct Answer: Option {OPTION_LABELS[currentQ.correctIndex]})
                      </strong>
                    </div>
                    <p className="exp-body">
                      <MathText text={currentQ.explanation} />
                    </p>
                    <VideoSolutionLinks question={currentQ} />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="cbt-action-bar">
            <div className="cbt-action-left">
              <button
                className="btn btn-secondary cbt-prev-btn"
                onClick={() => goToIndex(currentIdx - 1)}
                disabled={currentIdx === 0}
                aria-label="Previous question"
              >
                <ChevronLeft size={17} />
                <span className="cbt-desktop-label">Previous</span>
              </button>
              <button
                className="btn btn-ghost cbt-clear-btn"
                onClick={handleClearResponse}
                disabled={chosenOption === null}
                aria-label="Clear response"
                title="Clear selected option"
              >
                <Eraser size={16} />
                <span className="cbt-desktop-label">Clear</span>
              </button>
              <button
                className={`btn cbt-mark-btn ${marked.has(currentQ.id) ? 'btn-warning' : 'btn-secondary'}`}
                onClick={handleMarkAndNext}
                aria-label={marked.has(currentQ.id) ? 'Unmark for review' : 'Mark for review and next'}
                title={marked.has(currentQ.id) ? 'Click to unmark for review' : 'Mark for review & next'}
              >
                <Flag size={16} />
                <span className="cbt-desktop-label">
                  {marked.has(currentQ.id) ? 'Unmark' : 'Mark & Next'}
                </span>
              </button>
            </div>
            <button className="btn btn-primary cbt-next-btn" onClick={handleSaveAndNext}>
              <span className="cbt-desktop-label">
                {currentIdx === questions.length - 1 ? 'Review & Submit' : 'Save & Next'}
              </span>
              <span className="cbt-mobile-only-inline">
                {currentIdx === questions.length - 1 ? 'Submit' : 'Save & Next'}
              </span>
              <ChevronRight size={17} />
            </button>
          </div>
        </main>

        {mobilePaletteOpen && (
          <div
            className="mobile-palette-backdrop"
            onClick={() => setMobilePaletteOpen(false)}
            aria-hidden="true"
          />
        )}

        <aside className={`cbt-palette-pane ${mobilePaletteOpen ? 'mobile-open' : ''}`}>
          <div className="palette-header">
            <h3>Question Palette</h3>
            <div className="btn-row">
              <span className="palette-hint">Keys: 1-4 · N/P · M</span>
              <button
                className="icon-btn mobile-palette-close"
                onClick={() => setMobilePaletteOpen(false)}
                aria-label="Close palette"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="palette-legend">
            <div className="legend-item">
              <span className="pal-dot pal-answered">{counts.answered}</span>
              <span>Answered</span>
            </div>
            <div className="legend-item">
              <span className="pal-dot pal-not-answered">{counts.notAnswered}</span>
              <span>Not Answered</span>
            </div>
            <div className="legend-item">
              <span className="pal-dot pal-not-visited">{counts.notVisited}</span>
              <span>Not Visited</span>
            </div>
            <div className="legend-item">
              <span className="pal-dot pal-marked-review">{counts.markedOnly}</span>
              <span>Marked Review</span>
            </div>
            <div className="legend-item legend-wide">
              <span className="pal-dot pal-answered-marked">{counts.answeredMarked}</span>
              <span>Answered & Marked</span>
            </div>
          </div>

          <div className="palette-grid">
            {questions.map((q, idx) => {
              const state = getPaletteState(q.id);
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  className={`pal-btn pal-${state} ${isCurrent ? 'pal-current' : ''}`}
                  onClick={() => {
                    goToIndex(idx);
                    setMobilePaletteOpen(false);
                  }}
                  title={`Q${idx + 1} (${SUBJECT_META[q.subject].shortName})`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {showSubmitModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-title">
              <HelpCircle size={20} />
              <h3>Submit Test?</h3>
            </div>
            <p className="modal-desc">
              Review your question summary before finalizing your GUJCET score.
            </p>
            <div className="modal-summary-grid">
              <div className="ms-item">
                <span>Total Questions</span>
                <strong>{questions.length}</strong>
              </div>
              <div className="ms-item ok">
                <span>Answered</span>
                <strong>{counts.answered + counts.answeredMarked}</strong>
              </div>
              <div className="ms-item warn">
                <span>Marked for Review</span>
                <strong>{counts.markedOnly + counts.answeredMarked}</strong>
              </div>
              <div className="ms-item muted">
                <span>Unattempted</span>
                <strong>{counts.notAnswered + counts.notVisited}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowSubmitModal(false)}
              >
                Continue Test
              </button>
              <button className="btn btn-primary" onClick={finishTest}>
                Confirm & View Result
              </button>
            </div>
          </div>
        </div>
      )}

      {showExitConfirm && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-title">
              <AlertTriangle size={20} className="text-warning" />
              <h3>Leave This Test?</h3>
            </div>
            <p className="modal-desc">
              You can save your current answers & timer to resume later from the Dashboard, or discard this session.
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowExitConfirm(false)}
              >
                Keep Solving
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  submittedRef.current = true;
                  onExit();
                }}
              >
                Discard
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  submittedRef.current = true;
                  onSaveAndPause(buildSnapshot());
                }}
              >
                <PauseCircle size={15} />
                Save & Resume Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
