import React, { useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  Clock,
  Eye,
  FileDown,
  FlaskConical,
  History,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Trophy,
} from 'lucide-react';
import {
  ActiveTestConfig,
  Question,
  SavedTestSession,
  SubjectId,
  TestAttempt,
} from '../types/exam';
import { CHAPTERS, SUBJECT_META } from '../data/syllabus';
import {
  computeChapterStats,
  computeSubjectSummary,
  QuestionPerformanceMap,
} from '../utils/storage';
import { buildChapterTest, buildFullGroupAMock } from '../utils/testBuilder';
import { TestPdfPayload } from './TestPdfModal';

interface DashboardViewProps {
  allQuestions: Question[];
  attempts: TestAttempt[];
  perf: QuestionPerformanceMap;
  bookmarks: string[];
  notebookCount: number;
  savedSession: SavedTestSession | null;
  onResumeSaved: () => void;
  onDiscardSaved: () => void;
  onStartTest: (config: ActiveTestConfig) => void;
  onInspectAttempt: (attempt: TestAttempt) => void;
  onReattemptAttempt: (attempt: TestAttempt) => void;
  onExportTestPdf: (payload: TestPdfPayload) => void;
  onExportAttemptPdf: (attempt: TestAttempt) => void;
  onNavigate: (tab: 'mocks' | 'custom' | 'notebook' | 'analytics' | 'bank') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  allQuestions,
  attempts,
  perf,
  bookmarks,
  notebookCount,
  savedSession,
  onResumeSaved,
  onDiscardSaved,
  onStartTest,
  onInspectAttempt,
  onReattemptAttempt,
  onExportTestPdf,
  onExportAttemptPdf,
  onNavigate,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('physics');
  const [search, setSearch] = useState('');
  const [shuffleChapterQs, setShuffleChapterQs] = useState(true);

  const visibleChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      if (selectedSubject !== 'all' && ch.subject !== selectedSubject) return false;
      if (q) {
        return (
          ch.title.toLowerCase().includes(q) ||
          ch.keyTopics.some((t) => t.toLowerCase().includes(q)) ||
          `ch ${ch.number}`.includes(q)
        );
      }
      return true;
    });
  }, [selectedSubject, search]);

  const subjects: SubjectId[] = ['physics', 'chemistry', 'mathematics'];

  const renderSubjectIcon = (subj: SubjectId) => {
    if (subj === 'physics') return <Atom size={18} />;
    if (subj === 'chemistry') return <FlaskConical size={18} />;
    return <Calculator size={18} />;
  };

  return (
    <div className="page-container">
      {/* Resume In-Progress Test Banner */}
      {savedSession && (
        <section className="card resume-banner">
          <div className="resume-info">
            <span className="badge-pill">Saved In-Progress Test</span>
            <h3>{savedSession.config.title}</h3>
            <p className="muted-text">
              {Object.values(savedSession.answers).filter((v) => v !== null && v !== undefined).length}
              {' / '}
              {savedSession.config.questions.length} answered · Saved{' '}
              {new Date(savedSession.savedAt).toLocaleString()}
            </p>
          </div>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={onResumeSaved}>
              <Play size={15} />
              Resume Test
            </button>
            <button className="btn btn-ghost btn-sm" onClick={onDiscardSaved}>
              <Trash2 size={14} />
              Discard
            </button>
          </div>
        </section>
      )}

      {/* Hero Banner */}
      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-badge">GUJCET 2027 · Group A (PCM) · GSEB Class 12 Syllabus</div>
          <h1>Dedicated Chapterwise Test Series & CBT Simulator</h1>
          <p>
            Master all 37 chapters across Physics, Chemistry & Mathematics with GUJCET-pattern MCQs
            (+1 / -0.25 marking), instant step-by-step solutions, and full 120-mark mock papers.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => onStartTest(buildFullGroupAMock(allQuestions))}
            >
              <Trophy size={16} />
              Start 120-Mark Full Mock
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => onNavigate('mocks')}
            >
              Paper 1 & Paper 2 Mocks
            </button>
            {notebookCount > 0 && (
              <button
                className="btn btn-warning"
                onClick={() => onNavigate('notebook')}
              >
                <RotateCcw size={15} />
                Correction Notebook ({notebookCount})
              </button>
            )}
          </div>
        </div>

        <div className="hero-stats-grid">
          <div className="hero-stat">
            <span>Total MCQ Bank</span>
            <strong>{allQuestions.length}</strong>
          </div>
          <div className="hero-stat">
            <span>Syllabus Chapters</span>
            <strong>37</strong>
          </div>
          <div className="hero-stat">
            <span>Solved Unique</span>
            <strong>{perf.attemptedIds.size}</strong>
          </div>
          <div className="hero-stat">
            <span>Bookmarked</span>
            <strong>{bookmarks.length}</strong>
          </div>
        </div>
      </section>

      {/* Subject Summary Strip */}
      <section className="subject-strip">
        {subjects.map((subj) => {
          const meta = SUBJECT_META[subj];
          const sum = computeSubjectSummary(subj, allQuestions, perf);
          const pct = sum.total > 0 ? Math.round((sum.attempted / sum.total) * 100) : 0;
          const active = selectedSubject === subj;
          return (
            <button
              key={subj}
              className={`subject-card-btn ${active ? 'active' : ''}`}
              style={{
                borderColor: active ? meta.accentColor : undefined,
              }}
              onClick={() => setSelectedSubject(subj)}
            >
              <div className="sc-top">
                <span
                  className="sc-icon"
                  style={{ backgroundColor: meta.softBg, color: meta.accentColor }}
                >
                  {renderSubjectIcon(subj)}
                </span>
                <div className="sc-title-wrap">
                  <strong>{meta.name}</strong>
                  <small>{meta.paperLabel}</small>
                </div>
                <span className="sc-acc">{sum.accuracy}% acc</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${pct}%`, backgroundColor: meta.accentColor }}
                />
              </div>
              <div className="sc-foot">
                <span>
                  {sum.attempted}/{sum.total} Qs solved
                </span>
                <span>{CHAPTERS.filter((c) => c.subject === subj).length} Chapters</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Chapter Filter Controls */}
      <div className="chapter-controls-bar">
        <div className="filter-pills">
          <button
            className={`pill-btn ${selectedSubject === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedSubject('all')}
          >
            All (37)
          </button>
          <button
            className={`pill-btn ${selectedSubject === 'physics' ? 'active' : ''}`}
            onClick={() => setSelectedSubject('physics')}
          >
            Physics (14)
          </button>
          <button
            className={`pill-btn ${selectedSubject === 'chemistry' ? 'active' : ''}`}
            onClick={() => setSelectedSubject('chemistry')}
          >
            Chemistry (10)
          </button>
          <button
            className={`pill-btn ${selectedSubject === 'mathematics' ? 'active' : ''}`}
            onClick={() => setSelectedSubject('mathematics')}
          >
            Mathematics (13)
          </button>
        </div>

        <div className="chapter-controls-right">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={shuffleChapterQs}
              onChange={(e) => setShuffleChapterQs(e.target.checked)}
            />
            <span>Shuffle Qs</span>
          </label>
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              placeholder="Filter chapters or topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Chapterwise Grid */}
      <section className="chapters-grid">
        {visibleChapters.map((ch) => {
          const meta = SUBJECT_META[ch.subject];
          const stats = computeChapterStats(ch.id, allQuestions, attempts, perf);
          const pct =
            stats.totalQuestions > 0
              ? Math.round((stats.attemptedUnique / stats.totalQuestions) * 100)
              : 0;

          return (
            <article key={ch.id} className="card chapter-card">
              <div className="ch-card-head">
                <span
                  className="subject-pill"
                  style={{
                    backgroundColor: meta.softBg,
                    color: meta.accentColor,
                    borderColor: meta.borderColor,
                  }}
                >
                  {meta.shortName} · Ch {ch.number}
                </span>
                <span className={`weight-badge weight-${ch.weightage.toLowerCase()}`}>
                  <Sparkles size={12} /> {ch.weightage} · {ch.expectedQuestions}
                </span>
              </div>

              <h3 className="ch-title">{ch.title}</h3>

              <div className="ch-topics">
                {ch.keyTopics.map((topic) => (
                  <span key={topic} className="topic-chip">
                    {topic}
                  </span>
                ))}
              </div>

              <div className="ch-progress-block">
                <div className="ch-progress-meta">
                  <span>
                    {allQuestions.length > 0
                      ? `${stats.totalQuestions} MCQs · ${stats.attemptedUnique} solved`
                      : '50 MCQs · Loading…'}
                  </span>
                  <strong>
                    {stats.attemptedUnique > 0 ? `${stats.accuracyPct}% acc` : 'Unattempted'}
                  </strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, backgroundColor: meta.accentColor }}
                  />
                </div>
              </div>

              <div className="ch-actions ch-actions-3">
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={stats.totalQuestions === 0}
                  onClick={() =>
                    onStartTest(
                      buildChapterTest(
                        ch.id,
                        allQuestions,
                        'chapter-practice',
                        shuffleChapterQs
                      )
                    )
                  }
                >
                  <BookOpen size={14} />
                  Practice
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  disabled={stats.totalQuestions === 0}
                  onClick={() =>
                    onStartTest(
                      buildChapterTest(
                        ch.id,
                        allQuestions,
                        'chapter-exam',
                        shuffleChapterQs
                      )
                    )
                  }
                >
                  <Clock size={14} />
                  Timed Exam
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={stats.totalQuestions === 0}
                  title={`Download ${ch.title} PDF with Answer Key`}
                  aria-label={`Download ${ch.title} PDF`}
                  onClick={() => {
                    const chQs = allQuestions.filter((q) => q.chapterId === ch.id);
                    onExportTestPdf({
                      title: `${meta.name} · Chapter ${ch.number}: ${ch.title}`,
                      subtitle: `GSEB Class 12 · GUJCET 2027 Chapterwise Question Paper`,
                      questions: chQs,
                      negativeMarking: true,
                      timeLimitMinutes: Math.max(15, Math.round(chQs.length * 1.5)),
                      filenamePrefix: `GUJCET-${meta.shortName}-Ch${ch.number}`,
                    });
                  }}
                >
                  <FileDown size={14} />
                  PDF
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {visibleChapters.length === 0 && (
        <div className="card empty-state">
          <p>No chapters matched "{search}".</p>
          <button className="btn btn-secondary btn-sm" onClick={() => setSearch('')}>
            Clear Filter
          </button>
        </div>
      )}

      {/* Recent Test History */}
      {attempts.length > 0 && (
        <section className="card">
          <div className="builder-sec-head">
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              <History size={18} />
              Recent Test History ({attempts.length})
            </h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('analytics')}
            >
              View Full Analytics & History
            </button>
          </div>
          <div className="history-table-wrap desktop-only-block">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Test Title</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Correct / Wrong</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {attempts.slice(0, 5).map((att) => (
                  <tr key={att.id}>
                    <td>
                      <strong>{att.title}</strong>
                    </td>
                    <td className="muted-text">
                      {new Date(att.completedAt).toLocaleString()}
                    </td>
                    <td>
                      <strong>
                        {att.score} / {att.maxScore}
                      </strong>
                    </td>
                    <td>
                      <span className="ok-text">+{att.correctCount}</span> ·{' '}
                      <span className="bad-text">-{att.wrongCount}</span>
                    </td>
                    <td>
                      <div className="btn-row">
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => onInspectAttempt(att)}
                        >
                          <Eye size={14} />
                          Review
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => onReattemptAttempt(att)}
                        >
                          <RotateCcw size={14} />
                          Re-attempt
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => onExportAttemptPdf(att)}
                          title="Download test paper PDF with answer key"
                        >
                          <FileDown size={14} />
                          PDF
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-history-list mobile-only-flex">
            {attempts.slice(0, 5).map((att) => (
              <div key={att.id} className="mobile-history-card">
                <div className="mhc-top">
                  <strong className="mhc-title">{att.title}</strong>
                  <span className="mhc-score-pill">
                    {att.score}/{att.maxScore}
                  </span>
                </div>
                <div className="mhc-meta">
                  <span>{new Date(att.completedAt).toLocaleDateString()}</span>
                  <span>
                    <b className="ok-text">+{att.correctCount}</b> ·{' '}
                    <b className="bad-text">-{att.wrongCount}</b> · {att.skippedCount} skip
                  </span>
                </div>
                <div className="mhc-actions mhc-actions-3">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onInspectAttempt(att)}
                  >
                    <Eye size={14} />
                    Review
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onReattemptAttempt(att)}
                  >
                    <RotateCcw size={14} />
                    Re-attempt
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onExportAttemptPdf(att)}
                    aria-label="Download PDF"
                  >
                    <FileDown size={14} />
                    PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
