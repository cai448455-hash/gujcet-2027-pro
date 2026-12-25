import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileDown,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  StickyNote,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ActiveTestConfig, CorrectionEntry, Question, SubjectId } from '../types/exam';
import { CHAPTERS, CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';
import { CorrectionPdfModal } from './CorrectionPdfModal';
import { VideoSolutionLinks } from './VideoSolutionLinks';

interface CorrectionNotebookViewProps {
  studentName?: string;
  entries: CorrectionEntry[];
  questionLookup: Map<string, Question>;
  onRemoveEntry: (questionId: string) => void;
  onRestoreEntry: (entry: CorrectionEntry) => void;
  onUpdateNote: (questionId: string, note: string) => void;
  onStartTest: (config: ActiveTestConfig) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const CorrectionNotebookView: React.FC<CorrectionNotebookViewProps> = ({
  studentName = '',
  entries,
  questionLookup,
  onRemoveEntry,
  onRestoreEntry,
  onUpdateNote,
  onStartTest,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [retestSelection, setRetestSelection] = useState<Record<string, number | null>>({});
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [lastRemoved, setLastRemoved] = useState<CorrectionEntry | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(15);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const noteTimersRef = React.useRef<Record<string, number>>({});

  const handleNoteChange = (questionId: string, val: string) => {
    setDraftNotes((prev) => ({ ...prev, [questionId]: val }));
    const existingTimer = noteTimersRef.current[questionId];
    if (existingTimer) window.clearTimeout(existingTimer);
    noteTimersRef.current[questionId] = window.setTimeout(() => {
      onUpdateNote(questionId, val);
    }, 300);
  };

  const enriched = useMemo(() => {
    return entries
      .map((entry) => {
        const q = questionLookup.get(entry.questionId);
        return q ? { entry, q } : null;
      })
      .filter((item): item is { entry: CorrectionEntry; q: Question } => Boolean(item));
  }, [entries, questionLookup]);

  const subjectCounts = useMemo(() => {
    const counts: Record<SubjectId, number> = {
      physics: 0,
      chemistry: 0,
      mathematics: 0,
    };
    for (const item of enriched) {
      counts[item.q.subject]++;
    }
    return counts;
  }, [enriched]);

  const chapterCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of enriched) {
      map.set(item.q.chapterId, (map.get(item.q.chapterId) ?? 0) + 1);
    }
    return map;
  }, [enriched]);

  const chaptersWithMistakes = useMemo(() => {
    const subjectOrder: Record<SubjectId, number> = {
      physics: 0,
      chemistry: 1,
      mathematics: 2,
    };
    return CHAPTERS.filter(
      (c) =>
        (subjectFilter === 'all' || c.subject === subjectFilter) &&
        (chapterCounts.get(c.id) ?? 0) > 0
    ).sort((a, b) => {
      const sDiff = subjectOrder[a.subject] - subjectOrder[b.subject];
      return sDiff !== 0 ? sDiff : a.number - b.number;
    });
  }, [subjectFilter, chapterCounts]);

  const activeSubjectTotal =
    subjectFilter === 'all' ? enriched.length : subjectCounts[subjectFilter];

  const filtered = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return enriched.filter(({ q }) => {
      if (subjectFilter !== 'all' && q.subject !== subjectFilter) return false;
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (qLower) {
        return (
          q.question.toLowerCase().includes(qLower) ||
          q.topic.toLowerCase().includes(qLower) ||
          q.id.toLowerCase().includes(qLower)
        );
      }
      return true;
    });
  }, [enriched, subjectFilter, chapterFilter, search]);

  const handlePracticeAll = (timed: boolean) => {
    const qs = filtered.map((item) => item.q);
    if (qs.length === 0) return;
    onStartTest({
      id: `notebook-${Date.now()}`,
      title: `Correction Notebook ${timed ? 'Timed Drill' : 'Practice'} (${qs.length} Qs)`,
      mode: 'custom-mix',
      subjectScope: subjectFilter === 'all' ? 'group-a' : subjectFilter,
      questions: qs,
      timeLimitSeconds: timed ? qs.length * 90 : 0,
      instantFeedback: !timed,
      negativeMarking: timed,
    });
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleRemoveOne = (entry: CorrectionEntry) => {
    setLastRemoved(entry);
    onRemoveEntry(entry.questionId);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Correction Notebook</h1>
          <p className="muted-text">
            Every question you answer incorrectly, skip, or leave unattempted is automatically saved here. Re-solve each one, add a mistake note, and remove it once cleared.
          </p>
        </div>
        <div className="btn-row">
          <button
            className="btn btn-secondary"
            disabled={enriched.length === 0}
            onClick={() => setPdfModalOpen(true)}
            title="Generate subjectwise & chapterwise PDF practice sheet with answer key"
          >
            <FileDown size={15} />
            Export PDF Sheet
          </button>
          <button
            className="btn btn-secondary"
            disabled={filtered.length === 0}
            onClick={() => handlePracticeAll(false)}
          >
            <Play size={15} />
            Practice ({filtered.length})
          </button>
          <button
            className="btn btn-primary"
            disabled={filtered.length === 0}
            onClick={() => handlePracticeAll(true)}
          >
            <Clock size={15} />
            Timed Drill ({filtered.length})
          </button>
        </div>
      </div>

      {/* Undo Banner if user just removed an item */}
      {lastRemoved && (
        <div className="undo-banner">
          <span>
            Removed <strong>{lastRemoved.questionId}</strong> from your Correction Notebook.
          </span>
          <div className="btn-row">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onRestoreEntry(lastRemoved);
                setLastRemoved(null);
              }}
            >
              <RotateCcw size={14} /> Undo
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setLastRemoved(null)}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Summary KPIs */}
      <div className="kpi-grid-4">
        <div className="card kpi-card">
          <div className="kpi-icon amber">
            <BookMarked size={20} />
          </div>
          <div>
            <div className="kpi-label">Pending Corrections</div>
            <div className="kpi-big">{enriched.length}</div>
          </div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-icon blue">
            <strong style={{ fontSize: '13px' }}>PHY</strong>
          </div>
          <div>
            <div className="kpi-label">Physics Mistakes</div>
            <div className="kpi-big">{subjectCounts.physics}</div>
          </div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-icon green">
            <strong style={{ fontSize: '12px' }}>CHEM</strong>
          </div>
          <div>
            <div className="kpi-label">Chemistry Mistakes</div>
            <div className="kpi-big">{subjectCounts.chemistry}</div>
          </div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-icon purple">
            <strong style={{ fontSize: '12px' }}>MATH</strong>
          </div>
          <div>
            <div className="kpi-label">Maths Mistakes</div>
            <div className="kpi-big">{subjectCounts.mathematics}</div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="card">
        <div className="notebook-filters">
          <div className="filter-pills">
            {(
              [
                ['all', `All (${enriched.length})`],
                ['physics', `Physics (${subjectCounts.physics})`],
                ['chemistry', `Chemistry (${subjectCounts.chemistry})`],
                ['mathematics', `Mathematics (${subjectCounts.mathematics})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                className={`pill-btn ${subjectFilter === key ? 'active' : ''}`}
                onClick={() => {
                  setSubjectFilter(key);
                  setChapterFilter('all');
                  setVisibleLimit(15);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="chapter-controls-right">
            <select
              className="input"
              style={{ minWidth: '210px' }}
              value={chapterFilter}
              onChange={(e) => {
                setChapterFilter(e.target.value);
                setVisibleLimit(15);
              }}
              aria-label="Filter by chapter"
            >
              <option value="all">
                All {subjectFilter === 'all' ? '' : `${SUBJECT_META[subjectFilter].name} `}Chapters ({activeSubjectTotal})
              </option>
              {chaptersWithMistakes.map((c) => (
                <option key={c.id} value={c.id}>
                  {subjectFilter === 'all' ? `${SUBJECT_META[c.subject].shortName} ` : ''}Ch {c.number}: {c.shortTitle} ({chapterCounts.get(c.id) ?? 0})
                </option>
              ))}
            </select>
            <div className="search-box">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search mistakes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {chaptersWithMistakes.length > 0 && (
          <div className="nb-chapter-pills-row">
            <span className="nb-chapter-pills-label">
              {subjectFilter === 'all' ? 'Chapters:' : `${SUBJECT_META[subjectFilter].name} Chapters:`}
            </span>
            <button
              type="button"
              className={`pill-btn pill-btn-sm ${chapterFilter === 'all' ? 'active' : ''}`}
              onClick={() => {
                setChapterFilter('all');
                setVisibleLimit(15);
              }}
            >
              All ({activeSubjectTotal})
            </button>
            {chaptersWithMistakes.map((c) => {
              const cnt = chapterCounts.get(c.id) ?? 0;
              const isSelected = chapterFilter === c.id;
              const meta = SUBJECT_META[c.subject];
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`pill-btn pill-btn-sm ${isSelected ? 'active' : ''}`}
                  style={
                    isSelected
                      ? {
                          borderColor: meta.accentColor,
                          backgroundColor: meta.softBg,
                          color: meta.accentColor,
                        }
                      : undefined
                  }
                  onClick={() => {
                    setChapterFilter(isSelected ? 'all' : c.id);
                    setVisibleLimit(15);
                  }}
                >
                  {subjectFilter === 'all' ? `${meta.shortName} ` : ''}Ch {c.number}: {c.shortTitle} ({cnt})
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Notebook Cards */}
      {filtered.length === 0 ? (
        <div className="card empty-state">
          <CheckCircle2 size={36} className="text-green" style={{ marginBottom: '10px' }} />
          <h3>
            {enriched.length === 0
              ? 'Your Correction Notebook is Clean!'
              : 'No matching mistakes for this filter.'}
          </h3>
          <p className="muted-text">
            {enriched.length === 0
              ? 'Any question you get wrong, skip, or leave unattempted in a practice test or mock exam will automatically appear here until you clear and remove it.'
              : 'Try changing the subject, chapter, or search filter.'}
          </p>
        </div>
      ) : (
        <div className="notebook-list">
          {filtered.slice(0, visibleLimit).map(({ entry, q }) => {
            const ch = CHAPTER_MAP[q.chapterId];
            const subjMeta = SUBJECT_META[q.subject];
            const picked = retestSelection[q.id] ?? null;
            const isSolvedCorrectly = picked === q.correctIndex;
            const showSol = revealedIds.has(q.id) || picked !== null;

            return (
              <article key={q.id} className="card notebook-card">
                <div className="nb-card-head">
                  <div className="rq-badges">
                    <span className="q-number-badge">{q.id}</span>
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
                    {ch && (
                      <span className="chapter-pill">
                        Ch {ch.number}: {ch.shortTitle}
                      </span>
                    )}
                    <span className={`diff-pill diff-${q.difficulty.toLowerCase()}`}>
                      {q.difficulty}
                    </span>
                    <span className="mistake-count-pill">
                      Missed {entry.wrongCount}×
                    </span>
                  </div>

                  <button
                    className="btn btn-success-outline btn-sm"
                    onClick={() => handleRemoveOne(entry)}
                    title="Mark as cleared and remove from Correction Notebook"
                  >
                    <Trash2 size={14} />
                    Mark Cleared & Remove
                  </button>
                </div>

                <div className="nb-meta-line muted-text">
                  Last missed in <strong>{entry.lastTestTitle}</strong>{' '}
                  {entry.lastWrongOptionIndex !== null && entry.lastWrongOptionIndex !== undefined ? (
                    <>
                      (you picked Option{' '}
                      <strong>{OPTION_LABELS[entry.lastWrongOptionIndex] ?? '?'}</strong>)
                    </>
                  ) : (
                    <>(<strong>skipped / unattempted</strong>)</>
                  )}{' '}
                  · {new Date(entry.lastWrongAt).toLocaleDateString()}
                </div>

                <div className="rq-stem">
                  <MathText text={q.question} />
                </div>

                {/* Inline Re-attempt Options */}
                <div className="nb-options-grid">
                  {q.options.map((opt, idx) => {
                    const isUserPick = picked === idx;
                    const isCorrectOpt = idx === q.correctIndex;
                    let cls = '';
                    if (picked !== null) {
                      if (isCorrectOpt) cls = 'opt-correct';
                      else if (isUserPick) cls = 'opt-wrong';
                    }
                    return (
                      <button
                        key={idx}
                        className={`q-option-btn ${cls}`}
                        onClick={() =>
                          setRetestSelection((prev) => ({ ...prev, [q.id]: idx }))
                        }
                      >
                        <span className="opt-letter">{OPTION_LABELS[idx]}</span>
                        <span className="opt-content">
                          <MathText text={opt} />
                        </span>
                        {picked !== null && isCorrectOpt && (
                          <CheckCircle2 size={17} className="opt-status-icon ok" />
                        )}
                        {picked !== null && isUserPick && !isCorrectOpt && (
                          <XCircle size={17} className="opt-status-icon bad" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isSolvedCorrectly && (
                  <div className="cleared-prompt-bar">
                    <span>
                      <CheckCircle2 size={15} /> Nice! You solved this correctly now. Ready to remove it from your notebook?
                    </span>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleRemoveOne(entry)}
                    >
                      Remove from Notebook
                    </button>
                  </div>
                )}

                {/* Solution Toggle + Personal Note */}
                <div className="nb-footer-tools">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => toggleReveal(q.id)}
                  >
                    {showSol ? <EyeOff size={14} /> : <Eye size={14} />}
                    {showSol ? 'Hide Solution' : 'Show Solution'}
                  </button>
                  {picked !== null && (
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        setRetestSelection((prev) => ({ ...prev, [q.id]: null }))
                      }
                    >
                      Reset Re-attempt
                    </button>
                  )}
                </div>

                {showSol && (
                  <div className="instant-explanation">
                    <div className="exp-header">
                      <Lightbulb size={15} />
                      <strong>
                        Solution (Correct Answer: Option {OPTION_LABELS[q.correctIndex]})
                      </strong>
                    </div>
                    <p className="exp-body">
                      <MathText text={q.explanation} />
                    </p>
                    <VideoSolutionLinks question={q} />
                  </div>
                )}

                <div className="nb-note-box">
                  <label className="nb-note-label">
                    <StickyNote size={14} />
                    My Mistake Note (auto-saved)
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., Forgot unit conversion cm -> m, or missed negative sign..."
                    value={draftNotes[q.id] ?? entry.note}
                    onChange={(e) => handleNoteChange(q.id, e.target.value)}
                  />
                </div>
              </article>
            );
          })}

          {filtered.length > visibleLimit && (
            <div className="load-more-bar">
              <button
                className="btn btn-secondary"
                onClick={() => setVisibleLimit((v) => v + 15)}
              >
                Load 15 More ({filtered.length - visibleLimit} remaining)
              </button>
            </div>
          )}
        </div>
      )}

      <CorrectionPdfModal
        open={pdfModalOpen}
        studentName={studentName}
        allItems={enriched}
        filteredItems={filtered}
        isFiltered={subjectFilter !== 'all' || chapterFilter !== 'all' || Boolean(search.trim())}
        onClose={() => setPdfModalOpen(false)}
      />
    </div>
  );
};
