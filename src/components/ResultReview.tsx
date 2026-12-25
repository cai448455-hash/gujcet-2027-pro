import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookMarked,
  Bookmark,
  CheckCircle2,
  Clock,
  FileDown,
  Gauge,
  Layers,
  Lightbulb,
  MinusCircle,
  RotateCcw,
  Target,
  Timer,
  XCircle,
} from 'lucide-react';
import { Question, SubjectId, TestAttempt } from '../types/exam';
import { CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';
import { PercentileCollegeCard } from './PercentileCollegeCard';
import { VideoSolutionLinks } from './VideoSolutionLinks';

interface ResultReviewProps {
  attempt: TestAttempt;
  questionLookup: Map<string, Question>;
  bookmarks: string[];
  onToggleBookmark: (questionId: string) => void;
  onRetryQuestions: (questions: Question[], title: string) => void;
  onReattemptTest: (attempt: TestAttempt) => void;
  onDownloadPdf: () => void;
  onOpenNotebook: () => void;
  onBack: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const GUJCET_IDEAL_SEC_PER_Q = 90; // 40 Qs in 60 min = 90s per question

function formatDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}h ${m}m ${rem}s`;
  if (m > 0) return `${m}m ${rem}s`;
  return `${rem}s`;
}

function displayDiffLabel(diff: Question['difficulty']): string {
  if (diff === 'Moderate') return 'Medium';
  if (diff === 'Tricky') return 'Hard';
  return diff;
}

export const ResultReview: React.FC<ResultReviewProps> = ({
  attempt,
  questionLookup,
  bookmarks,
  onToggleBookmark,
  onRetryQuestions,
  onReattemptTest,
  onDownloadPdf,
  onOpenNotebook,
  onBack,
}) => {
  const [filter, setFilter] = useState<'all' | 'correct' | 'wrong' | 'skipped' | 'bookmarked'>('all');
  const [visibleLimit, setVisibleLimit] = useState(20);
  const [showAllTimeRows, setShowAllTimeRows] = useState(false);

  const questions = useMemo(
    () =>
      attempt.questionIds
        .map((id) => questionLookup.get(id))
        .filter((q): q is Question => Boolean(q)),
    [attempt.questionIds, questionLookup]
  );

  const attemptedCount = attempt.correctCount + attempt.wrongCount;
  const accuracy =
    attemptedCount > 0 ? Math.round((attempt.correctCount / attemptedCount) * 100) : 0;
  const pctScore =
    attempt.maxScore > 0 ? Math.max(0, Math.round((attempt.score / attempt.maxScore) * 100)) : 0;
  const avgSec =
    questions.length > 0 ? Math.round(attempt.durationSeconds / questions.length) : 0;
  const gujcetTargetSeconds = questions.length * GUJCET_IDEAL_SEC_PER_Q;

  const subjectBreakdown = useMemo(() => {
    const order: SubjectId[] = ['physics', 'chemistry', 'mathematics'];
    return order
      .map((subj) => {
        const qs = questions.filter((q) => q.subject === subj);
        if (qs.length === 0) return null;
        let correct = 0;
        let wrong = 0;
        let skipped = 0;
        let timeSec = 0;
        for (const q of qs) {
          timeSec += attempt.timePerQuestion[q.id] ?? 0;
          const chosen = attempt.answers[q.id];
          if (chosen === null || chosen === undefined) skipped++;
          else if (chosen === q.correctIndex) correct++;
          else wrong++;
        }
        const att = correct + wrong;
        const acc = att > 0 ? Math.round((correct / att) * 100) : 0;
        const score = attempt.negativeMarking ? correct - wrong * 0.25 : correct;
        return {
          subject: subj,
          meta: SUBJECT_META[subj],
          total: qs.length,
          correct,
          wrong,
          skipped,
          accuracy: acc,
          timeSec,
          score: Number(score.toFixed(2)),
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [questions, attempt]);

  // Question-wise time analysis
  const questionTimeRows = useMemo(() => {
    return questions.map((q, idx) => {
      const chosen = attempt.answers[q.id];
      const status: 'correct' | 'wrong' | 'skipped' =
        chosen === null || chosen === undefined
          ? 'skipped'
          : chosen === q.correctIndex
            ? 'correct'
            : 'wrong';
      const timeSec = attempt.timePerQuestion[q.id] ?? 0;
      const pace: 'fast' | 'on-pace' | 'overtime' =
        timeSec <= 45 ? 'fast' : timeSec <= GUJCET_IDEAL_SEC_PER_Q ? 'on-pace' : 'overtime';
      return {
        index: idx + 1,
        q,
        status,
        timeSec,
        pace,
      };
    });
  }, [questions, attempt]);

  const timeSummary = useMemo(() => {
    const correctTimes = questionTimeRows.filter((r) => r.status === 'correct').map((r) => r.timeSec);
    const wrongTimes = questionTimeRows.filter((r) => r.status === 'wrong').map((r) => r.timeSec);
    const skippedTimes = questionTimeRows.filter((r) => r.status === 'skipped').map((r) => r.timeSec);
    const avgOf = (arr: number[]) =>
      arr.length > 0 ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;

    let fastest = questionTimeRows[0] ?? null;
    let slowest = questionTimeRows[0] ?? null;
    let overtimeCount = 0;
    let onPaceCount = 0;

    for (const row of questionTimeRows) {
      if (row.pace === 'overtime') overtimeCount++;
      else onPaceCount++;
      if (fastest && row.timeSec < fastest.timeSec) fastest = row;
      if (slowest && row.timeSec > slowest.timeSec) slowest = row;
    }

    return {
      avgCorrect: avgOf(correctTimes),
      avgWrong: avgOf(wrongTimes),
      avgSkipped: avgOf(skippedTimes),
      totalWrongTime: wrongTimes.reduce((a, b) => a + b, 0),
      fastest,
      slowest,
      overtimeCount,
      onPaceCount,
    };
  }, [questionTimeRows]);

  // Topic-wise analysis
  const topicBreakdown = useMemo(() => {
    interface TopicBucket {
      key: string;
      topic: string;
      subject: SubjectId;
      chapterId: string;
      items: Array<{ qNum: number; status: 'correct' | 'wrong' | 'skipped'; timeSec: number }>;
      correct: number;
      wrong: number;
      skipped: number;
      timeSec: number;
    }

    const map = new Map<string, TopicBucket>();
    questionTimeRows.forEach(({ index, q, status, timeSec }) => {
      const key = `${q.subject}::${q.chapterId}::${q.topic}`;
      let bucket = map.get(key);
      if (!bucket) {
        bucket = {
          key,
          topic: q.topic,
          subject: q.subject,
          chapterId: q.chapterId,
          items: [],
          correct: 0,
          wrong: 0,
          skipped: 0,
          timeSec: 0,
        };
        map.set(key, bucket);
      }
      bucket.items.push({ qNum: index, status, timeSec });
      bucket.timeSec += timeSec;
      if (status === 'correct') bucket.correct++;
      else if (status === 'wrong') bucket.wrong++;
      else bucket.skipped++;
    });

    return Array.from(map.values()).map((b) => {
      const attempted = b.correct + b.wrong;
      const accuracyPct = attempted > 0 ? Math.round((b.correct / attempted) * 100) : 0;
      const netScore = attempt.negativeMarking ? b.correct - b.wrong * 0.25 : b.correct;
      const avgTime = b.items.length > 0 ? Math.round(b.timeSec / b.items.length) : 0;
      return {
        ...b,
        attempted,
        accuracyPct,
        netScore: Number(netScore.toFixed(2)),
        avgTime,
      };
    });
  }, [questionTimeRows, attempt.negativeMarking]);

  const missedQuestions = useMemo(
    () =>
      questions.filter((q) => {
        const chosen = attempt.answers[q.id];
        return chosen === null || chosen === undefined || chosen !== q.correctIndex;
      }),
    [questions, attempt.answers]
  );

  const filteredQuestions = useMemo(() => {
    const bmSet = new Set(bookmarks);
    return questions.filter((q) => {
      const chosen = attempt.answers[q.id];
      const isSkipped = chosen === null || chosen === undefined;
      const isCorrect = !isSkipped && chosen === q.correctIndex;
      const isWrong = !isSkipped && chosen !== q.correctIndex;
      if (filter === 'correct') return isCorrect;
      if (filter === 'wrong') return isWrong;
      if (filter === 'skipped') return isSkipped;
      if (filter === 'bookmarked') return bmSet.has(q.id);
      return true;
    });
  }, [questions, attempt.answers, filter, bookmarks]);

  const visibleTimeRows = showAllTimeRows ? questionTimeRows : questionTimeRows.slice(0, 20);

  return (
    <div className="page-container">
      <div className="review-top-bar">
        <button className="btn btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        <div className="btn-row">
          <button
            className="btn btn-secondary"
            onClick={onDownloadPdf}
            title="Download this test paper PDF with answer key & solutions"
          >
            <FileDown size={16} />
            Download PDF
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onReattemptTest(attempt)}
          >
            <RotateCcw size={16} />
            Re-attempt This Test
          </button>
          {missedQuestions.length > 0 && (
            <button className="btn btn-warning" onClick={onOpenNotebook}>
              <BookMarked size={16} />
              Open Correction Notebook ({missedQuestions.length} added)
            </button>
          )}
          {missedQuestions.length > 0 && (
            <button
              className="btn btn-primary"
              onClick={() =>
                onRetryQuestions(
                  missedQuestions,
                  `Retry Mistakes: ${attempt.title}`
                )
              }
            >
              <RotateCcw size={16} />
              Retry {missedQuestions.length} Wrong / Skipped Qs
            </button>
          )}
        </div>
      </div>

      {/* Scorecard Banner */}
      <section className="card score-banner">
        <div className="score-banner-main">
          <div>
            <span className="badge-pill">GUJCET Pattern Scorecard</span>
            <h1 className="review-title">{attempt.title}</h1>
            <p className="muted-text">
              Completed {new Date(attempt.completedAt).toLocaleString()} ·{' '}
              {attempt.negativeMarking ? 'GUJCET Marking (+1 / -0.25)' : 'Practice Mode (+1 / 0)'}
              {' · '}
              GUJCET Target Time: {formatDuration(gujcetTargetSeconds)} (90s/Q)
            </p>
          </div>
          <div className="score-circle-card">
            <div className="score-big">
              {attempt.score}
              <span>/{attempt.maxScore}</span>
            </div>
            <div className="score-pct">{pctScore}% Net Score · {accuracy}% Accuracy</div>
          </div>
        </div>

        <div className="kpi-grid-4">
          <div className="kpi-mini ok">
            <CheckCircle2 size={18} />
            <div>
              <div className="kpi-label">Correct (+1)</div>
              <div className="kpi-val">{attempt.correctCount}</div>
            </div>
          </div>
          <div className="kpi-mini bad">
            <XCircle size={18} />
            <div>
              <div className="kpi-label">
                Wrong ({attempt.negativeMarking ? '-0.25' : '0'})
              </div>
              <div className="kpi-val">
                {attempt.wrongCount}{' '}
                {attempt.negativeMarking && attempt.wrongCount > 0 && (
                  <small>(-{(attempt.wrongCount * 0.25).toFixed(2)})</small>
                )}
              </div>
            </div>
          </div>
          <div className="kpi-mini">
            <Target size={18} />
            <div>
              <div className="kpi-label">Attempted Accuracy</div>
              <div className="kpi-val">
                {accuracy}% <small>({attempt.correctCount}/{attemptedCount || 0})</small>
              </div>
            </div>
          </div>
          <div className="kpi-mini">
            <Clock size={18} />
            <div>
              <div className="kpi-label">Pace ({avgSec}s / Q vs 90s)</div>
              <div className="kpi-val">{formatDuration(attempt.durationSeconds)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* GUJCET 2027 Percentile, ACPC Rank & College Branch Predictor */}
      <PercentileCollegeCard
        rawScore={attempt.score}
        maxScore={attempt.maxScore}
        heading="Predicted GUJCET 2027 Percentile, Rank & Gujarat Colleges"
      />

      {/* Subject Breakdown if multiple subjects */}
      {subjectBreakdown.length > 1 && (
        <section className="card">
          <h2 className="section-heading">
            <Award size={18} />
            Subject-Wise Breakdown (GUJCET Pattern)
          </h2>
          <div className="subject-breakdown-grid">
            {subjectBreakdown.map((sb) => (
              <div key={sb.subject} className="sb-card">
                <div className="sb-head">
                  <strong style={{ color: sb.meta.accentColor }}>{sb.meta.name}</strong>
                  <span>
                    {sb.score} / {sb.total} ({sb.accuracy}% Acc)
                  </span>
                </div>
                <div className="sb-stats">
                  <span className="ok-text">✓ {sb.correct}</span>
                  <span className="bad-text">✗ {sb.wrong}</span>
                  <span className="muted-text">○ {sb.skipped}</span>
                  <span className="muted-text">⏱ {formatDuration(sb.timeSec)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Topic-Wise Analysis */}
      <section className="card">
        <h2 className="section-heading">
          <Layers size={18} />
          Topic-Wise Analysis ({topicBreakdown.length} Topics Covered)
        </h2>
        <div className="history-table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Topic & Chapter</th>
                <th>Questions & Outcome</th>
                <th>Correct / Wrong / Skip</th>
                <th>Accuracy %</th>
                <th>GUJCET Net</th>
                <th>Time (Avg)</th>
              </tr>
            </thead>
            <tbody>
              {topicBreakdown.map((tb) => {
                const ch = CHAPTER_MAP[tb.chapterId];
                const meta = SUBJECT_META[tb.subject];
                return (
                  <tr key={tb.key}>
                    <td>
                      <strong>{tb.topic}</strong>
                      <div className="muted-text" style={{ fontSize: '12px' }}>
                        <span style={{ color: meta.accentColor, fontWeight: 600 }}>
                          {meta.shortName}
                        </span>
                        {ch ? ` · Ch ${ch.number}: ${ch.shortTitle}` : ''}
                      </div>
                    </td>
                    <td>
                      <div className="topic-q-chips">
                        {tb.items.map((it) => (
                          <span
                            key={it.qNum}
                            className={`tq-chip tq-${it.status}`}
                            title={`Q${it.qNum}: ${it.status} (${it.timeSec}s)`}
                          >
                            Q{it.qNum}{' '}
                            {it.status === 'correct' ? '✓' : it.status === 'wrong' ? '✗' : '○'}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <span className="ok-text">+{tb.correct}</span> ·{' '}
                      <span className="bad-text">-{tb.wrong}</span> ·{' '}
                      <span className="muted-text">{tb.skipped} skip</span>
                    </td>
                    <td>
                      <strong>{tb.attempted > 0 ? `${tb.accuracyPct}%` : '—'}</strong>
                    </td>
                    <td>
                      <strong>
                        {tb.netScore} / {tb.items.length}
                      </strong>
                    </td>
                    <td className="muted-text">
                      {formatDuration(tb.timeSec)} ({tb.avgTime}s/Q)
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Question-Wise Time Analysis */}
      <section className="card">
        <div className="builder-sec-head">
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            <Timer size={18} />
            Question-Wise Time Analysis (GUJCET Target: 90s / Question)
          </h2>
          <span className="muted-text">
            {timeSummary.onPaceCount} on pace (≤90s) · {timeSummary.overtimeCount} overtime (&gt;90s)
          </span>
        </div>

        <div className="kpi-grid-4" style={{ marginBottom: '16px' }}>
          <div className="kpi-mini ok">
            <Gauge size={17} />
            <div>
              <div className="kpi-label">Avg Time (Correct Qs)</div>
              <div className="kpi-val">{timeSummary.avgCorrect}s</div>
            </div>
          </div>
          <div className="kpi-mini bad">
            <Gauge size={17} />
            <div>
              <div className="kpi-label">Avg Time (Wrong Qs)</div>
              <div className="kpi-val">
                {timeSummary.avgWrong}s{' '}
                <small>({formatDuration(timeSummary.totalWrongTime)} total)</small>
              </div>
            </div>
          </div>
          <div className="kpi-mini">
            <Clock size={17} />
            <div>
              <div className="kpi-label">Fastest Question</div>
              <div className="kpi-val">
                {timeSummary.fastest ? `Q${timeSummary.fastest.index} (${timeSummary.fastest.timeSec}s)` : '—'}
              </div>
            </div>
          </div>
          <div className="kpi-mini">
            <Clock size={17} />
            <div>
              <div className="kpi-label">Slowest Question</div>
              <div className="kpi-val">
                {timeSummary.slowest ? `Q${timeSummary.slowest.index} (${timeSummary.slowest.timeSec}s)` : '—'}
              </div>
            </div>
          </div>
        </div>

        <div className="history-table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Q#</th>
                <th>Subject · Topic</th>
                <th>Difficulty</th>
                <th>Outcome</th>
                <th>Time Taken</th>
                <th>Pace vs 90s GUJCET Target</th>
              </tr>
            </thead>
            <tbody>
              {visibleTimeRows.map((row) => {
                const barPct = Math.min(100, Math.round((row.timeSec / 120) * 100));
                return (
                  <tr key={row.q.id}>
                    <td>
                      <strong>Q{row.index}</strong>
                    </td>
                    <td>
                      <span style={{ color: SUBJECT_META[row.q.subject].accentColor, fontWeight: 600 }}>
                        {SUBJECT_META[row.q.subject].shortName}
                      </span>
                      {' · '}
                      {row.q.topic}
                    </td>
                    <td>
                      <span className={`diff-pill diff-${row.q.difficulty.toLowerCase()}`}>
                        {displayDiffLabel(row.q.difficulty)}
                      </span>
                    </td>
                    <td>
                      {row.status === 'correct' ? (
                        <span className="status-tag correct">Correct (+1)</span>
                      ) : row.status === 'wrong' ? (
                        <span className="status-tag wrong">
                          Wrong ({attempt.negativeMarking ? '-0.25' : '0'})
                        </span>
                      ) : (
                        <span className="status-tag skipped">Skipped (0)</span>
                      )}
                    </td>
                    <td>
                      <strong>{row.timeSec}s</strong>
                    </td>
                    <td style={{ minWidth: '190px' }}>
                      <div className="pace-cell">
                        <div className="progress-track" style={{ flex: 1 }}>
                          <div
                            className={`progress-fill pace-bar-${row.pace}`}
                            style={{ width: `${Math.max(4, barPct)}%` }}
                          />
                        </div>
                        <span className={`pace-label pace-${row.pace}`}>
                          {row.pace === 'fast'
                            ? 'Fast'
                            : row.pace === 'on-pace'
                              ? 'On Pace'
                              : 'Overtime'}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {questionTimeRows.length > 20 && (
          <div className="load-more-bar">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowAllTimeRows((v) => !v)}
            >
              {showAllTimeRows
                ? 'Collapse Time Table (Show First 20)'
                : `Show All ${questionTimeRows.length} Questions`}
            </button>
          </div>
        )}
      </section>

      {/* Detailed Solutions */}
      <section className="card">
        <div className="solutions-header">
          <h2 className="section-heading">Detailed Solutions ({filteredQuestions.length})</h2>
          <div className="filter-pills">
            {(
              [
                ['all', `All (${questions.length})`],
                ['wrong', `Wrong (${attempt.wrongCount})`],
                ['correct', `Correct (${attempt.correctCount})`],
                ['skipped', `Skipped (${attempt.skippedCount})`],
                ['bookmarked', 'Bookmarked'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                className={`pill-btn ${filter === key ? 'active' : ''}`}
                onClick={() => {
                  setFilter(key);
                  setVisibleLimit(20);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="review-questions-list">
          {filteredQuestions.slice(0, visibleLimit).map((q) => {
            const origIndex = attempt.questionIds.indexOf(q.id);
            const chosen = attempt.answers[q.id];
            const isSkipped = chosen === null || chosen === undefined;
            const isCorrect = !isSkipped && chosen === q.correctIndex;
            const ch = CHAPTER_MAP[q.chapterId];
            const isBookmarked = bookmarks.includes(q.id);
            const qTime = attempt.timePerQuestion[q.id] ?? 0;

            return (
              <article
                key={q.id}
                className={`review-q-card ${
                  isSkipped ? 'rq-skipped' : isCorrect ? 'rq-correct' : 'rq-wrong'
                }`}
              >
                <div className="rq-header">
                  <div className="rq-badges">
                    <span className="q-number-badge">Q{origIndex + 1}</span>
                    {isSkipped ? (
                      <span className="status-tag skipped">
                        <MinusCircle size={13} /> Skipped
                      </span>
                    ) : isCorrect ? (
                      <span className="status-tag correct">
                        <CheckCircle2 size={13} /> Correct (+1)
                      </span>
                    ) : (
                      <span className="status-tag wrong">
                        <XCircle size={13} /> Incorrect ({attempt.negativeMarking ? '-0.25' : '0'})
                      </span>
                    )}
                    {ch && (
                      <span className="chapter-pill">
                        {SUBJECT_META[q.subject].shortName} · Ch {ch.number}: {ch.shortTitle}
                      </span>
                    )}
                    <span className="topic-tag">{q.topic}</span>
                    <span className="muted-text">⏱ {qTime}s</span>
                  </div>
                  <button
                    className={`icon-btn ${isBookmarked ? 'bookmarked' : ''}`}
                    onClick={() => onToggleBookmark(q.id)}
                    title="Bookmark question"
                  >
                    <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="rq-stem">
                  <MathText text={q.question} />
                </div>

                <div className="rq-options">
                  {q.options.map((opt, idx) => {
                    const isAns = idx === q.correctIndex;
                    const isUser = idx === chosen;
                    return (
                      <div
                        key={idx}
                        className={`rq-opt ${isAns ? 'opt-correct' : ''} ${
                          isUser && !isAns ? 'opt-wrong' : ''
                        }`}
                      >
                        <span className="opt-letter">{OPTION_LABELS[idx]}</span>
                        <span className="opt-content">
                          <MathText text={opt} />
                        </span>
                        {isAns && <span className="opt-tag ok">Correct Answer</span>}
                        {isUser && !isAns && <span className="opt-tag bad">Your Answer</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="instant-explanation">
                  <div className="exp-header">
                    <Lightbulb size={15} />
                    <strong>Explanation</strong>
                  </div>
                  <p className="exp-body">
                    <MathText text={q.explanation} />
                  </p>
                  <VideoSolutionLinks question={q} />
                </div>
              </article>
            );
          })}
        </div>

        {filteredQuestions.length > visibleLimit && (
          <div className="load-more-bar">
            <button
              className="btn btn-secondary"
              onClick={() => setVisibleLimit((v) => v + 20)}
            >
              Show Next 20 ({filteredQuestions.length - visibleLimit} remaining)
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => setVisibleLimit(filteredQuestions.length)}
            >
              Show All
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
