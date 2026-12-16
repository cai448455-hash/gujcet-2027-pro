import React, { useMemo, useState } from 'react';
import { Filter, Globe2, Play, Sliders, Sparkles } from 'lucide-react';
import { ActiveTestConfig, Question, SubjectId } from '../types/exam';
import { CHAPTERS, SUBJECT_META } from '../data/syllabus';
import { QuestionPerformanceMap } from '../utils/storage';
import {
  buildCustomMixTest,
  CustomMixOptions,
  DifficultyPreset,
  filterCustomQuestions,
} from '../utils/testBuilder';

interface CustomBuilderViewProps {
  mainQuestions: Question[];
  outsideQuestions: Question[];
  perf: QuestionPerformanceMap;
  bookmarks: string[];
  onStartTest: (config: ActiveTestConfig) => void;
}

type BankSource = 'outside' | 'combined' | 'main';

export const CustomBuilderView: React.FC<CustomBuilderViewProps> = ({
  mainQuestions,
  outsideQuestions,
  perf,
  bookmarks,
  onStartTest,
}) => {
  const [bankSource, setBankSource] = useState<BankSource>('combined');
  const [selectedChapters, setSelectedChapters] = useState<string[]>(
    CHAPTERS.map((c) => c.id)
  );
  const [difficultyPreset, setDifficultyPreset] =
    useState<DifficultyPreset>('balanced');
  const [customRatio, setCustomRatio] = useState({ easy: 30, medium: 50, hard: 20 });
  const [filterMode, setFilterMode] =
    useState<CustomMixOptions['filterMode']>('all');
  const [questionCount, setQuestionCount] = useState(30);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(45);
  const [negativeMarking, setNegativeMarking] = useState(true);
  const [instantFeedback, setInstantFeedback] = useState(false);
  const [title, setTitle] = useState('Custom Combined GUJCET 2027 Test');

  const sourcePool = useMemo(() => {
    if (bankSource === 'outside') return outsideQuestions;
    if (bankSource === 'main') return mainQuestions;
    return [...outsideQuestions, ...mainQuestions];
  }, [bankSource, outsideQuestions, mainQuestions]);

  const options: CustomMixOptions = {
    title,
    chapterIds: selectedChapters,
    difficultyPreset,
    customRatio,
    filterMode,
    questionCount,
    timeLimitMinutes,
    negativeMarking,
    instantFeedback,
  };

  const matchingPool = useMemo(
    () => filterCustomQuestions(options, sourcePool, perf, bookmarks),
    [
      selectedChapters,
      difficultyPreset,
      filterMode,
      sourcePool,
      perf,
      bookmarks,
    ]
  );

  // Breakdown of all difficulties across selected chapters (regardless of single difficulty filter)
  const chapterBreakdown = useMemo(() => {
    const allDiffPool = filterCustomQuestions(
      { ...options, difficultyPreset: 'balanced' },
      sourcePool,
      perf,
      bookmarks
    );
    let easy = 0;
    let medium = 0;
    let hard = 0;
    for (const q of allDiffPool) {
      if (q.difficulty === 'Easy') easy++;
      else if (q.difficulty === 'Moderate') medium++;
      else hard++;
    }
    return { easy, medium, hard, total: allDiffPool.length };
  }, [selectedChapters, filterMode, sourcePool, perf, bookmarks]);

  const handleBankSourceChange = (src: BankSource) => {
    setBankSource(src);
    if (src === 'outside') setTitle('Custom Outside-Bank GUJCET Test');
    else if (src === 'combined') setTitle('Custom Combined GUJCET Test');
    else setTitle('Custom Chapterwise Mix Test');
  };

  const toggleChapter = (id: string) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSubjectGroup = (subject: SubjectId) => {
    const subjIds = CHAPTERS.filter((c) => c.subject === subject).map((c) => c.id);
    const allSelected = subjIds.every((id) => selectedChapters.includes(id));
    if (allSelected) {
      setSelectedChapters((prev) => prev.filter((id) => !subjIds.includes(id)));
    } else {
      setSelectedChapters((prev) => Array.from(new Set([...prev, ...subjIds])));
    }
  };

  const handleQuestionCountChange = (val: number) => {
    const clamped = Math.max(1, Math.min(120, val || 10));
    setQuestionCount(clamped);
    setTimeLimitMinutes(Math.max(5, Math.round(clamped * 1.5)));
  };

  const handleLaunch = () => {
    if (matchingPool.length === 0) return;
    const cfg = buildCustomMixTest(options, sourcePool, perf, bookmarks);
    onStartTest(cfg);
  };

  const subjects: SubjectId[] = ['physics', 'chemistry', 'mathematics'];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Custom Test Builder & Outside Question Bank</h1>
          <p className="muted-text">
            Build custom tests from our exclusive {outsideQuestions.length}-question Outside Bank (unseen in regular chapter tests) or combine with the main bank, with Easy / Medium / Hard difficulty control.
          </p>
        </div>
        <button
          className="btn btn-primary"
          disabled={matchingPool.length === 0}
          onClick={handleLaunch}
        >
          <Play size={16} />
          Start Test ({Math.min(questionCount, matchingPool.length)} Qs)
        </button>
      </div>

      {/* Outside Bank Highlight Banner */}
      <section className="card outside-bank-banner">
        <div className="ob-left">
          <div className="ob-icon">
            <Globe2 size={20} />
          </div>
          <div>
            <strong>Question Pool Source</strong>
            <p className="muted-text">
              Combined mode (default) pulls from BOTH our {outsideQuestions.length}-question Outside Bank and the {mainQuestions.length}-question Main Chapterwise Bank ({outsideQuestions.length + mainQuestions.length} total MCQs — 66+ per chapter!).
            </p>
          </div>
        </div>
        <div className="filter-pills">
          <button
            className={`pill-btn ${bankSource === 'combined' ? 'active' : ''}`}
            onClick={() => handleBankSourceChange('combined')}
          >
            Combined: Outside + Main ({outsideQuestions.length + mainQuestions.length})
          </button>
          <button
            className={`pill-btn ${bankSource === 'outside' ? 'active' : ''}`}
            onClick={() => handleBankSourceChange('outside')}
          >
            Outside Bank Only ({outsideQuestions.length})
          </button>
          <button
            className={`pill-btn ${bankSource === 'main' ? 'active' : ''}`}
            onClick={() => handleBankSourceChange('main')}
          >
            Main Bank Only ({mainQuestions.length})
          </button>
        </div>
      </section>

      <div className="builder-layout">
        {/* Left: Chapter Selector */}
        <section className="card">
          <div className="builder-sec-head">
            <h2 className="section-heading">
              <Filter size={18} />
              Select Chapters ({selectedChapters.length} / {CHAPTERS.length})
            </h2>
            <div className="btn-row">
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedChapters(CHAPTERS.map((c) => c.id))}
              >
                Select All
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedChapters([])}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="subject-chapter-groups">
            {subjects.map((subj) => {
              const meta = SUBJECT_META[subj];
              const chList = CHAPTERS.filter((c) => c.subject === subj);
              const allIn = chList.every((c) => selectedChapters.includes(c.id));
              return (
                <div key={subj} className="cb-subject-block">
                  <div className="cb-subject-head">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={allIn}
                        onChange={() => toggleSubjectGroup(subj)}
                      />
                      <strong style={{ color: meta.accentColor }}>{meta.name}</strong>
                    </label>
                    <span className="muted-text">{chList.length} Chapters</span>
                  </div>
                  <div className="cb-chapter-grid">
                    {chList.map((ch) => (
                      <label key={ch.id} className="cb-chip">
                        <input
                          type="checkbox"
                          checked={selectedChapters.includes(ch.id)}
                          onChange={() => toggleChapter(ch.id)}
                        />
                        <span>
                          {ch.number}. {ch.shortTitle}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Difficulty & Test Settings */}
        <aside className="card builder-settings">
          <h2 className="section-heading">
            <Sliders size={18} />
            Difficulty & Test Settings
          </h2>

          <div className="form-group">
            <label>Test Title</label>
            <input
              type="text"
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Difficulty Level (Easy / Medium / Hard)</label>
            <div className="pill-grid">
              {(
                [
                  ['easy', `Easy Only (${chapterBreakdown.easy})`],
                  ['medium', `Medium Only (${chapterBreakdown.medium})`],
                  ['hard', `Hard Only (${chapterBreakdown.hard})`],
                  ['balanced', 'Balanced GUJCET Mix'],
                ] as const
              ).map(([preset, label]) => (
                <button
                  key={preset}
                  className={`pill-btn ${difficultyPreset === preset ? 'active' : ''}`}
                  onClick={() => setDifficultyPreset(preset)}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              className={`pill-btn ${difficultyPreset === 'custom' ? 'active' : ''}`}
              style={{ marginTop: '6px', width: '100%', justifyContent: 'center' }}
              onClick={() => setDifficultyPreset('custom')}
            >
              Custom Difficulty Ratio (Easy % / Medium % / Hard %)
            </button>
          </div>

          {difficultyPreset === 'custom' && (
            <div className="custom-ratio-box">
              <div className="form-row-3">
                <div className="form-group">
                  <label>Easy %</label>
                  <input
                    type="number"
                    className="input"
                    min={0}
                    max={100}
                    value={customRatio.easy}
                    onChange={(e) =>
                      setCustomRatio((r) => ({ ...r, easy: Math.max(0, Number(e.target.value) || 0) }))
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Medium %</label>
                  <input
                    type="number"
                    className="input"
                    min={0}
                    max={100}
                    value={customRatio.medium}
                    onChange={(e) =>
                      setCustomRatio((r) => ({ ...r, medium: Math.max(0, Number(e.target.value) || 0) }))
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Hard %</label>
                  <input
                    type="number"
                    className="input"
                    min={0}
                    max={100}
                    value={customRatio.hard}
                    onChange={(e) =>
                      setCustomRatio((r) => ({ ...r, hard: Math.max(0, Number(e.target.value) || 0) }))
                    }
                  />
                </div>
              </div>
              <small className="muted-text">
                Questions are sampled proportionally across Easy, Medium & Hard.
              </small>
            </div>
          )}

          <div className="form-group">
            <label>Question Filter</label>
            <div className="pill-grid">
              {(
                [
                  ['all', 'All Matching'],
                  ['unattempted', 'Unattempted Only'],
                  ['mistakes', `Mistakes (${perf.wrongIds.size})`],
                  ['bookmarked', `Bookmarked (${bookmarks.length})`],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  className={`pill-btn ${filterMode === mode ? 'active' : ''}`}
                  onClick={() => setFilterMode(mode)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>No. of Questions</label>
              <input
                type="number"
                className="input"
                min={5}
                max={120}
                value={questionCount}
                onChange={(e) => handleQuestionCountChange(Number(e.target.value))}
              />
            </div>
            <div className="form-group">
              <label>Time (GUJCET: 1.5m/Q)</label>
              <input
                type="number"
                className="input"
                min={5}
                max={180}
                disabled={instantFeedback}
                value={timeLimitMinutes}
                onChange={(e) =>
                  setTimeLimitMinutes(Math.max(5, Math.min(180, Number(e.target.value) || 30)))
                }
              />
            </div>
          </div>

          <div className="toggle-stack">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={instantFeedback}
                onChange={(e) => setInstantFeedback(e.target.checked)}
              />
              <span>Practice Mode (Untimed + Instant Solution)</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={negativeMarking}
                disabled={instantFeedback}
                onChange={(e) => setNegativeMarking(e.target.checked)}
              />
              <span>GUJCET Negative Marking (+1 / -0.25)</span>
            </label>
          </div>

          <div className="pool-preview-box">
            <Sparkles size={17} />
            <div>
              <strong>{matchingPool.length} matching questions ready</strong>
              <p className="muted-text">
                {bankSource === 'outside'
                  ? 'All sampled from the exclusive Outside Bank.'
                  : bankSource === 'combined'
                    ? 'Sampled across Outside + Main banks.'
                    : 'Sampled from Main Chapterwise Bank.'}
                {' '}Will include {Math.min(questionCount, matchingPool.length)} Qs.
              </p>
            </div>
          </div>

          <button
            className="btn btn-primary btn-full"
            disabled={matchingPool.length === 0}
            onClick={handleLaunch}
          >
            <Play size={16} />
            Launch Custom Test
          </button>
        </aside>
      </div>
    </div>
  );
};
