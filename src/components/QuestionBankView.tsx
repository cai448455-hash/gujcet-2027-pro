import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileJson,
  Plus,
  Search,
  Trash2,
  Upload,
  AlertCircle,
} from 'lucide-react';
import { Difficulty, Question, SubjectId } from '../types/exam';
import { CHAPTERS, CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';

interface QuestionBankViewProps {
  builtInQuestions: Question[];
  customQuestions: Question[];
  onAddCustomQuestions: (newQs: Question[]) => void;
  onDeleteCustomQuestion: (id: string) => void;
  onClearCustomQuestions: () => void;
}

const SAMPLE_JSON_TEMPLATE = [
  {
    id: 'CUSTOM-PHY-01',
    subject: 'physics',
    chapterId: 'phy-1',
    question:
      'Two point charges $+4\\,\\mu\\text{C}$ and $-2\\,\\mu\\text{C}$ are separated by $10\\,\\text{cm}$ in air. Find the magnitude of electrostatic force between them.',
    options: ['$7.2\\,\\text{N}$', '$3.6\\,\\text{N}$', '$1.8\\,\\text{N}$', '$14.4\\,\\text{N}$'],
    correctIndex: 0,
    explanation:
      'Using Coulomb’s law: $F = k\\frac{|q_1 q_2|}{r^2} = \\frac{9\\times 10^9 \\times 4\\times 10^{-6} \\times 2\\times 10^{-6}}{(0.1)^2} = 7.2\\,\\text{N}$.',
    difficulty: 'Easy',
    topic: "Coulomb's Law",
  },
];

function validateImportedArray(raw: unknown): {
  valid: Question[];
  errors: string[];
} {
  if (!Array.isArray(raw)) {
    return { valid: [], errors: ['Root JSON must be an array of question objects.'] };
  }
  const valid: Question[] = [];
  const errors: string[] = [];

  raw.forEach((item, idx) => {
    if (!item || typeof item !== 'object') {
      errors.push(`Item #${idx + 1}: Not a valid object.`);
      return;
    }
    const obj = item as Record<string, unknown>;
    const subject = obj.subject as SubjectId;
    const chapterId = String(obj.chapterId ?? '');
    const question = String(obj.question ?? '').trim();
    const options = obj.options;
    const correctIndex = obj.correctIndex;
    const explanation = String(obj.explanation ?? '').trim();
    const difficulty = (obj.difficulty as Difficulty) || 'Moderate';
    const topic = String(obj.topic ?? 'Custom Topic').trim();

    if (!['physics', 'chemistry', 'mathematics'].includes(subject)) {
      errors.push(`Item #${idx + 1}: Invalid subject "${String(obj.subject)}". Use physics, chemistry, or mathematics.`);
      return;
    }
    if (!CHAPTER_MAP[chapterId]) {
      errors.push(`Item #${idx + 1}: Unknown chapterId "${chapterId}".`);
      return;
    }
    if (!question) {
      errors.push(`Item #${idx + 1}: Missing question text.`);
      return;
    }
    if (!Array.isArray(options) || options.length !== 4 || options.some((o) => !String(o).trim())) {
      errors.push(`Item #${idx + 1}: "options" must be an array of 4 non-empty strings.`);
      return;
    }
    if (typeof correctIndex !== 'number' || ![0, 1, 2, 3].includes(correctIndex)) {
      errors.push(`Item #${idx + 1}: "correctIndex" must be 0, 1, 2, or 3.`);
      return;
    }

    valid.push({
      id: String(obj.id ?? `CUSTOM-${Date.now()}-${idx}`),
      subject,
      chapterId,
      question,
      options: [
        String(options[0]),
        String(options[1]),
        String(options[2]),
        String(options[3]),
      ],
      correctIndex: correctIndex as 0 | 1 | 2 | 3,
      explanation: explanation || 'No explanation provided.',
      difficulty: ['Easy', 'Moderate', 'Tricky'].includes(difficulty)
        ? difficulty
        : 'Moderate',
      topic,
      source: 'Custom Imported',
    });
  });

  return { valid, errors };
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  builtInQuestions,
  customQuestions,
  onAddCustomQuestions,
  onDeleteCustomQuestion,
  onClearCustomQuestions,
}) => {
  const [activeTab, setActiveTab] = useState<'browse' | 'add' | 'import'>('browse');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'pyq' | 'self' | 'custom'>('all');
  const [visibleLimit, setVisibleLimit] = useState(25);

  // Single MCQ Form State
  const [formSubject, setFormSubject] = useState<SubjectId>('physics');
  const [formChapterId, setFormChapterId] = useState('phy-1');
  const [formDifficulty, setFormDifficulty] = useState<Difficulty>('Moderate');
  const [formTopic, setFormTopic] = useState('');
  const [formQuestion, setFormQuestion] = useState('');
  const [formOpts, setFormOpts] = useState<[string, string, string, string]>(['', '', '', '']);
  const [formCorrectIdx, setFormCorrectIdx] = useState<0 | 1 | 2 | 3>(0);
  const [formExplanation, setFormExplanation] = useState('');
  const [formStatus, setFormStatus] = useState<string | null>(null);

  // Bulk JSON Import State
  const [jsonText, setJsonText] = useState('');
  const [importFeedback, setImportFeedback] = useState<{
    ok?: string;
    errors: string[];
  } | null>(null);

  const allQuestions = useMemo(
    () => [...customQuestions, ...builtInQuestions],
    [customQuestions, builtInQuestions]
  );

  const filteredQuestions = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return allQuestions.filter((q) => {
      if (sourceFilter === 'custom' && q.source !== 'Custom Imported') return false;
      if (sourceFilter === 'pyq' && q.source !== 'GUJCET PYQ Pattern') return false;
      if (sourceFilter === 'self' && q.source !== 'Self-Made GUJCET 2027' && q.source !== 'GUJCET 2027 Bank') return false;
      if (subjectFilter !== 'all' && q.subject !== subjectFilter) return false;
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (qLower) {
        const match =
          q.question.toLowerCase().includes(qLower) ||
          q.topic.toLowerCase().includes(qLower) ||
          q.id.toLowerCase().includes(qLower);
        if (!match) return false;
      }
      return true;
    });
  }, [allQuestions, sourceFilter, subjectFilter, chapterFilter, search]);

  const chaptersForFormSubject = useMemo(
    () => CHAPTERS.filter((c) => c.subject === formSubject),
    [formSubject]
  );

  const handleSubjectChangeInForm = (subj: SubjectId) => {
    setFormSubject(subj);
    const first = CHAPTERS.find((c) => c.subject === subj);
    if (first) setFormChapterId(first.id);
  };

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQuestion.trim() || formOpts.some((o) => !o.trim())) {
      setFormStatus('Please fill in the question and all 4 options.');
      return;
    }
    const newQ: Question = {
      id: `CUSTOM-${Date.now()}`,
      subject: formSubject,
      chapterId: formChapterId,
      question: formQuestion.trim(),
      options: [
        formOpts[0].trim(),
        formOpts[1].trim(),
        formOpts[2].trim(),
        formOpts[3].trim(),
      ],
      correctIndex: formCorrectIdx,
      explanation: formExplanation.trim() || 'Added manually to your custom GUJCET bank.',
      difficulty: formDifficulty,
      topic: formTopic.trim() || CHAPTER_MAP[formChapterId]?.shortTitle || 'Custom',
      source: 'Custom Imported',
    };
    onAddCustomQuestions([newQ]);
    setFormQuestion('');
    setFormOpts(['', '', '', '']);
    setFormExplanation('');
    setFormTopic('');
    setFormStatus('Question added! It is now included in chapter tests & custom mixes.');
  };

  const handleParseAndImport = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const { valid, errors } = validateImportedArray(parsed);
      if (valid.length > 0) {
        onAddCustomQuestions(valid);
      }
      setImportFeedback({
        ok:
          valid.length > 0
            ? `Successfully imported ${valid.length} question(s) into your local bank.`
            : undefined,
        errors,
      });
    } catch (err) {
      setImportFeedback({
        errors: [`Invalid JSON syntax: ${err instanceof Error ? err.message : String(err)}`],
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setJsonText(content);
      handleParseAndImport(content);
    };
    reader.readAsText(file);
  };

  const downloadJson = (data: unknown, filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Question Bank & Custom MCQ Importer</h1>
          <p className="muted-text">
            {builtInQuestions.length} built-in GUJCET 2027 MCQs + {customQuestions.length} custom MCQs.
          </p>
        </div>
        <div className="btn-row">
          <button
            className={`pill-btn ${activeTab === 'browse' ? 'active' : ''}`}
            onClick={() => setActiveTab('browse')}
          >
            Browse Bank ({allQuestions.length})
          </button>
          <button
            className={`pill-btn ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            <Plus size={14} /> Add Single MCQ
          </button>
          <button
            className={`pill-btn ${activeTab === 'import' ? 'active' : ''}`}
            onClick={() => setActiveTab('import')}
          >
            <FileJson size={14} /> Bulk JSON Import
          </button>
        </div>
      </div>

      {activeTab === 'browse' && (
        <section className="card">
          <div className="bank-filters">
            <div className="search-box">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search by keyword, topic, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="input"
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value as SubjectId | 'all');
                setChapterFilter('all');
              }}
            >
              <option value="all">All Subjects</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="mathematics">Mathematics</option>
            </select>
            <select
              className="input"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
            >
              <option value="all">All Chapters</option>
              {CHAPTERS.filter(
                (c) => subjectFilter === 'all' || c.subject === subjectFilter
              ).map((c) => (
                <option key={c.id} value={c.id}>
                  {SUBJECT_META[c.subject].shortName} Ch {c.number}: {c.shortTitle}
                </option>
              ))}
            </select>
            <select
              className="input"
              value={sourceFilter}
              onChange={(e) =>
                setSourceFilter(e.target.value as 'all' | 'pyq' | 'self' | 'custom')
              }
            >
              <option value="all">All Sources</option>
              <option value="pyq">GUJCET PYQ Pattern</option>
              <option value="self">Self-Made GUJCET</option>
              <option value="custom">Custom Imported</option>
            </select>
          </div>

          <div className="muted-text" style={{ marginBottom: '12px' }}>
            Showing {Math.min(filteredQuestions.length, visibleLimit)} of {filteredQuestions.length} matching questions
          </div>

          <div className="bank-list">
            {filteredQuestions.slice(0, visibleLimit).map((q) => {
              const ch = CHAPTER_MAP[q.chapterId];
              return (
                <div key={q.id} className="bank-item">
                  <div className="bank-item-head">
                    <div className="rq-badges">
                      <span className="q-number-badge">{q.id}</span>
                      <span className="chapter-pill">
                        {SUBJECT_META[q.subject].shortName} · Ch {ch?.number}
                      </span>
                      <span className={`diff-pill diff-${q.difficulty.toLowerCase()}`}>
                        {q.difficulty}
                      </span>
                      <span className="topic-tag">{q.topic}</span>
                      {q.source && (
                        <span className="chapter-pill">{q.source}</span>
                      )}
                    </div>
                    {q.source === 'Custom Imported' && (
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => onDeleteCustomQuestion(q.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <div className="bank-item-q">
                    <MathText text={q.question} />
                  </div>
                </div>
              );
            })}
          </div>

          {filteredQuestions.length > visibleLimit && (
            <div className="load-more-bar">
              <button
                className="btn btn-secondary"
                onClick={() => setVisibleLimit((v) => v + 25)}
              >
                Show Next 25 ({filteredQuestions.length - visibleLimit} remaining)
              </button>
            </div>
          )}
        </section>
      )}

      {activeTab === 'add' && (
        <section className="card">
          <h2 className="section-heading">Create Custom MCQ (Supports $LaTeX$)</h2>
          <form onSubmit={handleAddSingle} className="single-q-form">
            <div className="form-row-3">
              <div className="form-group">
                <label>Subject</label>
                <select
                  className="input"
                  value={formSubject}
                  onChange={(e) => handleSubjectChangeInForm(e.target.value as SubjectId)}
                >
                  <option value="physics">Physics</option>
                  <option value="chemistry">Chemistry</option>
                  <option value="mathematics">Mathematics</option>
                </select>
              </div>
              <div className="form-group">
                <label>Chapter</label>
                <select
                  className="input"
                  value={formChapterId}
                  onChange={(e) => setFormChapterId(e.target.value)}
                >
                  {chaptersForFormSubject.map((c) => (
                    <option key={c.id} value={c.id}>
                      Ch {c.number}: {c.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Difficulty</label>
                <select
                  className="input"
                  value={formDifficulty}
                  onChange={(e) => setFormDifficulty(e.target.value as Difficulty)}
                >
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Tricky">Tricky</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Topic Tag</label>
              <input
                type="text"
                className="input"
                placeholder="e.g., Gauss's Law, Nernst Equation, Bayes' Theorem"
                value={formTopic}
                onChange={(e) => setFormTopic(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Question Stem (wrap math in $...$)</label>
              <textarea
                className="input textarea"
                rows={3}
                placeholder="e.g., Find $\\int_0^1 x^2\\,dx$"
                value={formQuestion}
                onChange={(e) => setFormQuestion(e.target.value)}
              />
            </div>

            {formQuestion.trim() && (
              <div className="latex-preview-box">
                <small className="muted-text">Live Math Preview:</small>
                <div>
                  <MathText text={formQuestion} />
                </div>
              </div>
            )}

            <div className="form-row-2">
              {([0, 1, 2, 3] as const).map((idx) => (
                <div key={idx} className="form-group">
                  <label>
                    Option {['A', 'B', 'C', 'D'][idx]}
                    {formCorrectIdx === idx ? ' (Correct)' : ''}
                  </label>
                  <div className="opt-input-row">
                    <input
                      type="radio"
                      name="correctOpt"
                      checked={formCorrectIdx === idx}
                      onChange={() => setFormCorrectIdx(idx)}
                    />
                    <input
                      type="text"
                      className="input"
                      value={formOpts[idx]}
                      onChange={(e) => {
                        const next = [...formOpts] as [string, string, string, string];
                        next[idx] = e.target.value;
                        setFormOpts(next);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="form-group">
              <label>Step-by-step Solution / Explanation</label>
              <textarea
                className="input textarea"
                rows={3}
                value={formExplanation}
                onChange={(e) => setFormExplanation(e.target.value)}
              />
            </div>

            {formStatus && <div className="status-banner">{formStatus}</div>}

            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              Save Question to Bank
            </button>
          </form>
        </section>
      )}

      {activeTab === 'import' && (
        <section className="card">
          <div className="builder-sec-head">
            <h2 className="section-heading">Bulk JSON Question Importer</h2>
            <div className="btn-row">
              <button
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  downloadJson(SAMPLE_JSON_TEMPLATE, 'gujcet-sample-template.json')
                }
              >
                <Download size={14} /> Download Template
              </button>
              {customQuestions.length > 0 && (
                <>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      downloadJson(customQuestions, 'gujcet-custom-questions.json')
                    }
                  >
                    <Download size={14} /> Export Custom ({customQuestions.length})
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={onClearCustomQuestions}
                  >
                    <Trash2 size={14} /> Clear Custom
                  </button>
                </>
              )}
            </div>
          </div>

          <p className="muted-text">
            Import your own chapterwise MCQ sheets (JSON array). Valid <code>chapterId</code> values:
            <code> phy-1</code>..<code>phy-14</code>, <code>chem-1</code>..<code>chem-10</code>,{' '}
            <code>math-1</code>..<code>math-13</code>.
          </p>

          <div className="upload-row">
            <label className="btn btn-secondary">
              <Upload size={15} />
              Upload .json File
              <input
                type="file"
                accept=".json,application/json"
                hidden
                onChange={handleFileUpload}
              />
            </label>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setJsonText(JSON.stringify(SAMPLE_JSON_TEMPLATE, null, 2))}
            >
              Load Example JSON
            </button>
          </div>

          <textarea
            className="input textarea mono"
            rows={10}
            placeholder="Paste JSON array of MCQs here..."
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
          />

          <div style={{ marginTop: '12px' }}>
            <button
              className="btn btn-primary"
              disabled={!jsonText.trim()}
              onClick={() => handleParseAndImport(jsonText)}
            >
              <FileJson size={16} />
              Validate & Import JSON
            </button>
          </div>

          {importFeedback && (
            <div className="import-feedback">
              {importFeedback.ok && (
                <div className="feedback-ok">
                  <CheckCircle2 size={16} />
                  <span>{importFeedback.ok}</span>
                </div>
              )}
              {importFeedback.errors.length > 0 && (
                <div className="feedback-err">
                  <AlertCircle size={16} />
                  <div>
                    <strong>Validation Issues:</strong>
                    <ul>
                      {importFeedback.errors.slice(0, 10).map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
