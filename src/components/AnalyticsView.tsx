import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileDown,
  Flame,
  HardDrive,
  Layers,
  Play,
  RotateCcw,
  Search,
  Trash2,
  TrendingUp,
  Upload,
} from 'lucide-react';
import {
  ActiveTestConfig,
  Question,
  SubjectId,
  TestAttempt,
  WeakTopicEntry,
} from '../types/exam';
import { CHAPTERS, CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import {
  computeChapterStats,
  computeSubjectSummary,
  exportAllBackupData,
  getDesktopDataFilePath,
  importAllBackupData,
  QuestionPerformanceMap,
} from '../utils/storage';
import {
  buildWeakTopicsTest,
  getQuestionsForWeakTopics,
} from '../utils/testBuilder';
import { PercentileCollegeCard } from './PercentileCollegeCard';

interface AnalyticsViewProps {
  accountUsername: string;
  allQuestions: Question[];
  combinedPool: Question[];
  attempts: TestAttempt[];
  perf: QuestionPerformanceMap;
  weakTopics: WeakTopicEntry[];
  onInspectAttempt: (attempt: TestAttempt) => void;
  onReattemptAttempt: (attempt: TestAttempt) => void;
  onExportAttemptPdf: (attempt: TestAttempt) => void;
  onStartTest: (config: ActiveTestConfig) => void;
  onRemoveWeakTopic: (key: string) => void;
  onRestoreWeakTopic: (entry: WeakTopicEntry) => void;
  onClearHistory: () => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  accountUsername,
  allQuestions,
  combinedPool,
  attempts,
  perf,
  weakTopics,
  onInspectAttempt,
  onReattemptAttempt,
  onExportAttemptPdf,
  onStartTest,
  onRemoveWeakTopic,
  onRestoreWeakTopic,
  onClearHistory,
}) => {
  const desktopDataPath = useMemo(() => getDesktopDataFilePath(), []);

  const [topicSubjectFilter, setTopicSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [topicChapterFilter, setTopicChapterFilter] = useState<string>('all');
  const [topicChapterSearch, setTopicChapterSearch] = useState('');
  const [selectedTopicKeys, setSelectedTopicKeys] = useState<string[]>([]);
  const [timedTopicTest, setTimedTopicTest] = useState(true);
  const [lastRemovedTopic, setLastRemovedTopic] = useState<WeakTopicEntry | null>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  const handleExportBackup = () => {
    const json = exportAllBackupData(accountUsername);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gujcet-${accountUsername}-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice(`Backup downloaded for @${accountUsername}! You can import this file on your Android phone or PC.`);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importAllBackupData(String(reader.result ?? ''), accountUsername);
      setBackupNotice(res.message);
      if (res.ok) {
        window.setTimeout(() => window.location.reload(), 600);
      }
    };
    reader.readAsText(file);
  };

  const overall = useMemo(() => {
    const totalTests = attempts.length;
    const totalSolved = perf.attemptedIds.size;
    const totalCorrect = perf.correctIds.size;
    const accuracy =
      totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;
    const avgScorePct =
      totalTests > 0
        ? Math.round(
            attempts.reduce(
              (acc, a) => acc + Math.max(0, (a.score / Math.max(1, a.maxScore)) * 100),
              0
            ) / totalTests
          )
        : 0;
    const totalMinutes = Math.round(
      attempts.reduce((acc, a) => acc + a.durationSeconds, 0) / 60
    );
    return { totalTests, totalSolved, totalCorrect, accuracy, avgScorePct, totalMinutes };
  }, [attempts, perf]);

  const subjects: SubjectId[] = ['physics', 'chemistry', 'mathematics'];

  const predictedScore = useMemo(() => {
    const p = computeSubjectSummary('physics', allQuestions, perf);
    const c = computeSubjectSummary('chemistry', allQuestions, perf);
    const m = computeSubjectSummary('mathematics', allQuestions, perf);
    const est =
      (p.accuracy / 100) * 40 + (c.accuracy / 100) * 40 + (m.accuracy / 100) * 40;
    return {
      total: Math.round(est),
      hasData: p.attempted + c.attempted + m.attempted > 0,
    };
  }, [allQuestions, perf]);

  const topicQuestionCountMap = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of combinedPool) {
      const k = `${q.subject}::${q.chapterId}::${q.topic}`;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    return counts;
  }, [combinedPool]);

  const weakTopicChapterCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of weakTopics) {
      map.set(t.chapterId, (map.get(t.chapterId) ?? 0) + 1);
    }
    return map;
  }, [weakTopics]);

  const weakTopicChapters = useMemo(() => {
    const subjectOrder: Record<SubjectId, number> = {
      physics: 0,
      chemistry: 1,
      mathematics: 2,
    };
    return CHAPTERS.filter(
      (c) =>
        (topicSubjectFilter === 'all' || c.subject === topicSubjectFilter) &&
        (weakTopicChapterCounts.get(c.id) ?? 0) > 0
    ).sort((a, b) => {
      const sDiff = subjectOrder[a.subject] - subjectOrder[b.subject];
      return sDiff !== 0 ? sDiff : a.number - b.number;
    });
  }, [topicSubjectFilter, weakTopicChapterCounts]);

  const topicSubjectTotal = useMemo(() => {
    if (topicSubjectFilter === 'all') return weakTopics.length;
    return weakTopics.filter((t) => t.subject === topicSubjectFilter).length;
  }, [weakTopics, topicSubjectFilter]);

  const filteredWeakTopics = useMemo(() => {
    const qLower = topicChapterSearch.trim().toLowerCase();
    return weakTopics.filter((t) => {
      if (topicSubjectFilter !== 'all' && t.subject !== topicSubjectFilter) return false;
      if (topicChapterFilter !== 'all' && t.chapterId !== topicChapterFilter) return false;
      if (qLower) {
        const ch = CHAPTER_MAP[t.chapterId];
        const chLabel = ch ? `ch ${ch.number} chapter ${ch.number} ${ch.title} ${ch.shortTitle}` : t.chapterId;
        return (
          t.topic.toLowerCase().includes(qLower) ||
          chLabel.toLowerCase().includes(qLower) ||
          SUBJECT_META[t.subject].name.toLowerCase().includes(qLower)
        );
      }
      return true;
    });
  }, [weakTopics, topicSubjectFilter, topicChapterFilter, topicChapterSearch]);

  const selectedWeakTopicEntries = useMemo(() => {
    const keySet = new Set(selectedTopicKeys);
    return filteredWeakTopics.filter((t) => keySet.has(t.key));
  }, [filteredWeakTopics, selectedTopicKeys]);

  const selectedPoolCount = useMemo(
    () => getQuestionsForWeakTopics(selectedWeakTopicEntries, combinedPool).length,
    [selectedWeakTopicEntries, combinedPool]
  );

  const filteredAllPoolCount = useMemo(
    () => getQuestionsForWeakTopics(filteredWeakTopics, combinedPool).length,
    [filteredWeakTopics, combinedPool]
  );

  const toggleTopicSelection = (key: string) => {
    setSelectedTopicKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleRemoveOneTopic = (entry: WeakTopicEntry) => {
    setLastRemovedTopic(entry);
    setSelectedTopicKeys((prev) => prev.filter((k) => k !== entry.key));
    onRemoveWeakTopic(entry.key);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Performance Analytics & Attempt History</h1>
          <p className="muted-text">
            Track your GUJCET 2027 Group A readiness across all 37 chapters.
          </p>
          {desktopDataPath && (
            <p className="muted-text" style={{ marginTop: '4px', fontSize: '12px' }}>
              <HardDrive size={12} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              Auto-saved locally at: <code>{desktopDataPath}</code>
            </p>
          )}
        </div>
        <div className="btn-row">
          <button className="btn btn-secondary btn-sm" onClick={handleExportBackup}>
            <Download size={14} />
            Export Backup
          </button>
          <label className="btn btn-secondary btn-sm">
            <Upload size={14} />
            Restore Backup
            <input type="file" accept=".json,application/json" hidden onChange={handleImportBackup} />
          </label>
          {attempts.length > 0 && (
            <button className="btn btn-danger btn-sm" onClick={onClearHistory}>
              <Trash2 size={15} />
              Reset History
            </button>
          )}
        </div>
      </div>

      {backupNotice && (
        <div className="status-banner" style={{ marginBottom: '4px' }}>
          {backupNotice}
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="kpi-grid-4">
        <div className="card kpi-card">
          <div className="kpi-icon blue">
            <BarChart3 size={20} />
          </div>
          <div>
            <div className="kpi-label">Tests Completed</div>
            <div className="kpi-big">{overall.totalTests}</div>
          </div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-icon green">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="kpi-label">Unique Qs Mastered</div>
            <div className="kpi-big">
              {overall.totalCorrect} <small>/ {allQuestions.length}</small>
            </div>
          </div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-icon purple">
            <TrendingUp size={20} />
          </div>
          <div>
            <div className="kpi-label">Overall Accuracy</div>
            <div className="kpi-big">{overall.accuracy}%</div>
          </div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-icon amber">
            <Flame size={20} />
          </div>
          <div>
            <div className="kpi-label">Projected GUJCET Score</div>
            <div className="kpi-big">
              {predictedScore.hasData ? `${predictedScore.total} / 120` : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Subject Progress */}
      <section className="card">
        <h2 className="section-heading">Subject Mastery (Group A)</h2>
        <div className="subject-analytics-grid">
          {subjects.map((subj) => {
            const meta = SUBJECT_META[subj];
            const summary = computeSubjectSummary(subj, allQuestions, perf);
            const coveragePct =
              summary.total > 0
                ? Math.round((summary.attempted / summary.total) * 100)
                : 0;
            return (
              <div key={subj} className="subj-analytics-card">
                <div className="sa-top">
                  <strong style={{ color: meta.accentColor }}>{meta.name}</strong>
                  <span>{summary.accuracy}% Accuracy</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${coveragePct}%`,
                      backgroundColor: meta.accentColor,
                    }}
                  />
                </div>
                <div className="sa-foot muted-text">
                  <span>
                    {summary.attempted} / {summary.total} attempted
                  </span>
                  <span>{summary.correct} correct</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Percentile, ACPC Merit Rank & College Predictor */}
      <PercentileCollegeCard
        rawScore={
          attempts.find((a) => a.maxScore === 120)?.score ??
          (predictedScore.hasData ? predictedScore.total : 95)
        }
        maxScore={120}
        heading={
          attempts.some((a) => a.maxScore === 120)
            ? 'Latest 120-Mark Mock → GUJCET 2027 Percentile, Rank & Colleges'
            : predictedScore.hasData
              ? 'Projected GUJCET Score → 2027 Percentile, Rank & Colleges'
              : 'GUJCET 2027 Percentile, ACPC Rank & College Explorer'
        }
        allowScoreExplorer={true}
      />

      {/* Chapter Heatmap */}
      <section className="card">
        <h2 className="section-heading">37-Chapter Accuracy Heatmap</h2>
        <div className="heatmap-subjects">
          {subjects.map((subj) => {
            const meta = SUBJECT_META[subj];
            const chs = CHAPTERS.filter((c) => c.subject === subj);
            return (
              <div key={subj} className="hm-group">
                <h3 style={{ color: meta.accentColor }}>{meta.name}</h3>
                <div className="hm-grid">
                  {chs.map((ch) => {
                    const stats = computeChapterStats(
                      ch.id,
                      allQuestions,
                      attempts,
                      perf
                    );
                    let heatClass = 'heat-none';
                    if (stats.attemptedUnique > 0) {
                      if (stats.accuracyPct >= 80) heatClass = 'heat-high';
                      else if (stats.accuracyPct >= 50) heatClass = 'heat-mid';
                      else heatClass = 'heat-low';
                    }
                    return (
                      <div key={ch.id} className={`hm-cell ${heatClass}`}>
                        <div className="hm-ch-num">Ch {ch.number}</div>
                        <div className="hm-ch-name">{ch.shortTitle}</div>
                        <div className="hm-ch-val">
                          {stats.attemptedUnique > 0
                            ? `${stats.accuracyPct}% (${stats.attemptedUnique}/${stats.totalQuestions})`
                            : 'Not started'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Attempt History */}
      <section className="card">
        <h2 className="section-heading">
          <Clock size={18} />
          Attempt History ({attempts.length})
        </h2>
        {attempts.length === 0 ? (
          <p className="muted-text">
            No tests completed yet. Take a chapterwise test or full GUJCET mock to see detailed analytics here!
          </p>
        ) : (
          <>
            <div className="history-table-wrap desktop-only-block">
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Test Title</th>
                    <th>Date</th>
                    <th>Score</th>
                    <th>Correct / Wrong / Skip</th>
                    <th>Duration</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((att) => (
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
                        <span className="bad-text">-{att.wrongCount}</span> ·{' '}
                        <span className="muted-text">{att.skippedCount} skip</span>
                      </td>
                      <td className="muted-text">
                        {Math.floor(att.durationSeconds / 60)}m {att.durationSeconds % 60}s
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
              {attempts.map((att) => (
                <div key={att.id} className="mobile-history-card">
                  <div className="mhc-top">
                    <strong className="mhc-title">{att.title}</strong>
                    <span className="mhc-score-pill">
                      {att.score}/{att.maxScore}
                    </span>
                  </div>
                  <div className="mhc-meta">
                    <span>
                      {new Date(att.completedAt).toLocaleDateString()} ·{' '}
                      {Math.floor(att.durationSeconds / 60)}m {att.durationSeconds % 60}s
                    </span>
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
          </>
        )}
      </section>

      {/* Bottom Section: Topics to Clear (Wrong & Skipped Topics) */}
      <section className="card" id="weak-topics-section">
        <div className="builder-sec-head">
          <div>
            <h2 className="section-heading" style={{ marginBottom: '4px' }}>
              <Layers size={18} />
              Topics to Clear (Wrong & Skipped Topics · {weakTopics.length})
            </h2>
            <p className="muted-text">
              Topics whose questions you answered incorrectly or skipped are saved here. Generate a targeted test for any topic(s) and remove them once cleared.
            </p>
          </div>
          <div className="btn-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={timedTopicTest}
                onChange={(e) => setTimedTopicTest(e.target.checked)}
              />
              <span>Timed Exam (+1 / -0.25)</span>
            </label>
            {selectedWeakTopicEntries.length > 0 && (
              <button
                className="btn btn-primary btn-sm"
                disabled={selectedPoolCount === 0}
                onClick={() =>
                  onStartTest(
                    buildWeakTopicsTest(
                      selectedWeakTopicEntries,
                      combinedPool,
                      timedTopicTest
                    )
                  )
                }
              >
                <Play size={14} />
                Generate Test for Selected ({selectedWeakTopicEntries.length} Topics ·{' '}
                {Math.min(60, selectedPoolCount)} Qs)
              </button>
            )}
            {filteredWeakTopics.length > 0 && (
              <button
                className="btn btn-secondary btn-sm"
                disabled={filteredAllPoolCount === 0}
                onClick={() =>
                  onStartTest(
                    buildWeakTopicsTest(
                      filteredWeakTopics,
                      combinedPool,
                      timedTopicTest
                    )
                  )
                }
              >
                <Play size={14} />
                Test All ({Math.min(60, filteredAllPoolCount)} Qs)
              </button>
            )}
          </div>
        </div>

        {lastRemovedTopic && (
          <div className="undo-banner" style={{ marginBottom: '12px' }}>
            <span>
              Cleared & removed topic <strong>{lastRemovedTopic.topic}</strong> (
              {SUBJECT_META[lastRemovedTopic.subject].name}).
            </span>
            <div className="btn-row">
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  onRestoreWeakTopic(lastRemovedTopic);
                  setLastRemovedTopic(null);
                }}
              >
                <RotateCcw size={14} /> Undo
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setLastRemovedTopic(null)}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <div className="notebook-filters" style={{ marginBottom: weakTopicChapters.length > 0 ? '0' : '14px' }}>
          <div className="filter-pills">
            {(
              [
                ['all', `All (${weakTopics.length})`],
                [
                  'physics',
                  `Physics (${weakTopics.filter((t) => t.subject === 'physics').length})`,
                ],
                [
                  'chemistry',
                  `Chemistry (${weakTopics.filter((t) => t.subject === 'chemistry').length})`,
                ],
                [
                  'mathematics',
                  `Mathematics (${weakTopics.filter((t) => t.subject === 'mathematics').length})`,
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                className={`pill-btn ${topicSubjectFilter === key ? 'active' : ''}`}
                onClick={() => {
                  setTopicSubjectFilter(key);
                  setTopicChapterFilter('all');
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="chapter-controls-right">
            {weakTopicChapters.length > 0 && (
              <select
                className="input"
                style={{ minWidth: '205px' }}
                value={topicChapterFilter}
                onChange={(e) => setTopicChapterFilter(e.target.value)}
                aria-label="Filter weak topics by chapter"
              >
                <option value="all">
                  All {topicSubjectFilter === 'all' ? '' : `${SUBJECT_META[topicSubjectFilter].name} `}Chapters ({topicSubjectTotal})
                </option>
                {weakTopicChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {topicSubjectFilter === 'all' ? `${SUBJECT_META[c.subject].shortName} ` : ''}Ch {c.number}: {c.shortTitle} ({weakTopicChapterCounts.get(c.id) ?? 0})
                  </option>
                ))}
              </select>
            )}
            <div className="search-box">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search chapter or topic..."
                value={topicChapterSearch}
                onChange={(e) => setTopicChapterSearch(e.target.value)}
              />
            </div>
            {filteredWeakTopics.length > 0 && (
              <div className="btn-row">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    setSelectedTopicKeys(filteredWeakTopics.map((t) => t.key))
                  }
                >
                  Select All
                </button>
                {selectedTopicKeys.length > 0 && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelectedTopicKeys([])}
                  >
                    Clear Selection
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {weakTopicChapters.length > 0 && (
          <div className="nb-chapter-pills-row" style={{ marginBottom: '14px' }}>
            <span className="nb-chapter-pills-label">
              {topicSubjectFilter === 'all'
                ? 'Chapters:'
                : `${SUBJECT_META[topicSubjectFilter].name} Chapters:`}
            </span>
            <button
              type="button"
              className={`pill-btn pill-btn-sm ${topicChapterFilter === 'all' ? 'active' : ''}`}
              onClick={() => setTopicChapterFilter('all')}
            >
              All ({topicSubjectTotal})
            </button>
            {weakTopicChapters.map((c) => {
              const cnt = weakTopicChapterCounts.get(c.id) ?? 0;
              const isSelected = topicChapterFilter === c.id;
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
                  onClick={() => setTopicChapterFilter(isSelected ? 'all' : c.id)}
                >
                  {topicSubjectFilter === 'all' ? `${meta.shortName} ` : ''}Ch {c.number}: {c.shortTitle} ({cnt})
                </button>
              );
            })}
          </div>
        )}

        {filteredWeakTopics.length === 0 ? (
          <div className="empty-state" style={{ padding: '24px' }}>
            <CheckCircle2 size={32} className="text-green" style={{ marginBottom: '8px' }} />
            <p className="muted-text">
              {weakTopics.length === 0
                ? 'No pending wrong or skipped topics right now. Any topic with wrong or skipped questions at the end of a test will appear here.'
                : 'No pending topics for this subject filter.'}
            </p>
          </div>
        ) : (
          <div className="weak-topics-grid">
            {filteredWeakTopics.map((entry) => {
              const ch = CHAPTER_MAP[entry.chapterId];
              const meta = SUBJECT_META[entry.subject];
              const availCount = topicQuestionCountMap.get(entry.key) ?? 0;
              const isChecked = selectedTopicKeys.includes(entry.key);

              return (
                <article key={entry.key} className="weak-topic-card">
                  <div className="wt-top">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleTopicSelection(entry.key)}
                      />
                      <span
                        className="subject-pill"
                        style={{
                          backgroundColor: meta.softBg,
                          color: meta.accentColor,
                          borderColor: meta.borderColor,
                        }}
                      >
                        {meta.name}
                      </span>
                    </label>
                    {ch && (
                      <span className="chapter-pill">
                        Ch {ch.number}: {ch.shortTitle}
                      </span>
                    )}
                  </div>

                  <h3 className="wt-title">{entry.topic}</h3>

                  <div className="wt-stats">
                    {entry.wrongCount > 0 && (
                      <span className="status-tag wrong">
                        Wrong: {entry.wrongCount}×
                      </span>
                    )}
                    {entry.skippedCount > 0 && (
                      <span className="status-tag skipped">
                        Skipped: {entry.skippedCount}×
                      </span>
                    )}
                    <span className="topic-tag">{availCount} Qs in library</span>
                  </div>

                  <div className="muted-text" style={{ fontSize: '12px' }}>
                    From: {entry.lastTestTitle}
                  </div>

                  <div className="wt-actions">
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={availCount === 0}
                      onClick={() =>
                        onStartTest(
                          buildWeakTopicsTest([entry], combinedPool, timedTopicTest)
                        )
                      }
                    >
                      <Play size={14} />
                      Generate Topic Test ({availCount})
                    </button>
                    <button
                      className="btn btn-success-outline btn-sm"
                      onClick={() => handleRemoveOneTopic(entry)}
                      title="Mark topic as cleared and remove"
                    >
                      <Trash2 size={14} />
                      Clear & Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
