import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import katex from 'katex';
import { CheckCircle2, Download, FileDown, Loader2, Printer, X } from 'lucide-react';
import { Question, SubjectId } from '../types/exam';
import { CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';
import {
  renderBlocksToPdfBlob,
  savePdfCrossPlatform,
  trySaveVectorPdfElectron,
} from '../utils/pdfExporter';

export interface TestPdfPayload {
  title: string;
  subtitle?: string;
  questions: Question[];
  negativeMarking?: boolean;
  timeLimitMinutes?: number;
  scoreSummary?: string;
  filenamePrefix?: string;
  answers?: Record<string, number | null>;
}

interface TestPdfModalProps {
  payload: TestPdfPayload | null;
  studentName?: string;
  onClose: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const SUBJECT_ORDER: SubjectId[] = ['physics', 'chemistry', 'mathematics'];
const QUESTIONS_PER_CHUNK = 10;

function escapeHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMathToOfflineHtml(input: string): string {
  const regex = /\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$\n])+?)\$/g;
  let out = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(input.slice(lastIndex, match.index));
    }
    const isBlock = match[1] !== undefined;
    const latex = (match[1] ?? match[2] ?? '').trim();
    try {
      out += katex.renderToString(latex, {
        displayMode: isBlock,
        output: 'mathml',
        throwOnError: false,
        strict: false,
      });
    } catch {
      out += escapeHtml(match[0]);
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < input.length) {
    out += escapeHtml(input.slice(lastIndex));
  }
  return out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function sanitizeFilename(raw: string): string {
  return raw
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

interface NumberedItem {
  q: Question;
  serial: number;
}

function groupQuestions(questions: Question[], groupBySubject: boolean) {
  let serial = 1;
  if (!groupBySubject) {
    const items = questions.map((q) => ({ q, serial: serial++ }));
    return {
      sections: [
        {
          key: 'all',
          title: '',
          accentColor: '#4338ca',
          count: items.length,
          items,
        },
      ],
      flat: items,
    };
  }

  const presentSubjects = SUBJECT_ORDER.filter((s) => questions.some((q) => q.subject === s));
  if (presentSubjects.length <= 1) {
    const subj = presentSubjects[0];
    const items = questions.map((q) => ({ q, serial: serial++ }));
    return {
      sections: [
        {
          key: subj ?? 'all',
          title: subj ? SUBJECT_META[subj].name.toUpperCase() : '',
          accentColor: subj ? SUBJECT_META[subj].accentColor : '#4338ca',
          count: items.length,
          items,
        },
      ],
      flat: items,
    };
  }

  const flat: NumberedItem[] = [];
  const sections = presentSubjects.map((subj) => {
    const meta = SUBJECT_META[subj];
    const list = questions.filter((q) => q.subject === subj);
    const items = list.map((q) => {
      const n = { q, serial: serial++ };
      flat.push(n);
      return n;
    });
    return {
      key: subj,
      title: meta.name.toUpperCase(),
      accentColor: meta.accentColor,
      count: items.length,
      items,
    };
  });
  return { sections, flat };
}

function buildStandaloneHtml(params: {
  title: string;
  subtitle: string;
  studentName: string;
  generatedDate: string;
  markingLine: string;
  scoreSummary?: string;
  sections: ReturnType<typeof groupQuestions>['sections'];
  flat: NumberedItem[];
  includeAnswerKey: boolean;
  includeExplanations: boolean;
  includeTags: boolean;
  twoColOptions: boolean;
}): string {
  const {
    title,
    subtitle,
    studentName,
    generatedDate,
    markingLine,
    scoreSummary,
    sections,
    flat,
    includeAnswerKey,
    includeExplanations,
    includeTags,
    twoColOptions,
  } = params;

  const sectionHtml = sections
    .map((sec) => {
      const header = sec.title
        ? `<div class="subject-bar" style="border-left-color:${sec.accentColor}"><span class="subj-name" style="color:${sec.accentColor}">${escapeHtml(sec.title)}</span><span class="subj-count">${sec.count} Question${sec.count === 1 ? '' : 's'}</span></div>`
        : '';
      const qs = sec.items
        .map(({ q, serial }) => {
          const ch = CHAPTER_MAP[q.chapterId];
          const tags: string[] = [];
          if (includeTags) {
            if (ch) tags.push(`Ch ${ch.number}`);
            tags.push(q.difficulty);
            if (q.topic) tags.push(q.topic);
          }
          const opts = q.options
            .map(
              (o, i) =>
                `<div class="opt"><strong>(${OPTION_LABELS[i]})</strong> <span>${renderMathToOfflineHtml(o)}</span></div>`
            )
            .join('');
          return `<div class="q-card">
            <div class="q-head"><strong>Q${serial}.</strong>${tags.length ? `<span class="q-meta">${escapeHtml(tags.join(' · '))}</span>` : ''}</div>
            <div class="q-stem">${renderMathToOfflineHtml(q.question)}</div>
            <div class="opts ${twoColOptions ? 'opts-2col' : ''}">${opts}</div>
          </div>`;
        })
        .join('');
      return `<section>${header}${qs}</section>`;
    })
    .join('');

  const keyHtml = includeAnswerKey
    ? `<section class="answer-key-section">
        <h2 class="ak-title">Answer Key ${includeExplanations ? '&amp; Step-by-Step Solutions' : ''}</h2>
        <div class="ak-grid">
          ${flat.map(({ q, serial }) => `<div class="ak-chip"><strong>Q${serial}:</strong> ${OPTION_LABELS[q.correctIndex]}</div>`).join('')}
        </div>
        ${
          includeExplanations
            ? `<div class="ak-exp-list">${flat
                .map(({ q, serial }) => {
                  const ch = CHAPTER_MAP[q.chapterId];
                  const tag = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                  return `<div class="ak-exp-item"><strong>Q${serial} (${escapeHtml(tag)}) — Option ${OPTION_LABELS[q.correctIndex]}:</strong> <span>${renderMathToOfflineHtml(q.explanation)}</span></div>`;
                })
                .join('')}</div>`
            : ''
        }
      </section>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 18px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #111827; background: #fff; font-size: 12.5px; line-height: 1.48; }
    .print-bar { display: flex; justify-content: flex-end; margin-bottom: 14px; }
    .print-btn { background: #4338ca; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; }
    .sheet-header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap; }
    .sheet-header h1 { margin: 0 0 4px; font-size: 18px; color: #0f172a; }
    .sub-line { font-size: 11.5px; color: #475569; }
    .subject-bar { display: flex; justify-content: space-between; align-items: center; border-left: 5px solid #4338ca; background: #f1f5f9; padding: 7px 12px; margin: 12px 0 8px; border-radius: 4px; break-after: avoid; page-break-after: avoid; }
    .subj-name { font-size: 13px; font-weight: 800; letter-spacing: 0.04em; }
    .subj-count { font-size: 11.5px; font-weight: 700; color: #475569; }
    .q-card { padding: 8px 10px; margin-bottom: 8px; border: 1px solid #cbd5e1; border-radius: 7px; break-inside: avoid; page-break-inside: avoid; }
    .q-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px; }
    .q-meta { font-size: 10px; color: #64748b; }
    .q-stem { margin-bottom: 5px; font-size: 12.5px; }
    .opts { display: grid; grid-template-columns: 1fr; gap: 3px 14px; }
    .opts-2col { grid-template-columns: 1fr 1fr; }
    .opt { display: flex; gap: 5px; font-size: 12px; align-items: baseline; }
    .answer-key-section { break-before: page; page-break-before: always; padding-top: 4px; }
    .ak-title { margin: 0 0 10px; font-size: 16px; border-bottom: 2px solid #0f172a; padding-bottom: 5px; }
    .ak-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 5px; margin-bottom: 12px; }
    .ak-chip { border: 1px solid #cbd5e1; border-radius: 5px; padding: 4px 6px; font-size: 11px; background: #f8fafc; text-align: center; }
    .ak-exp-list { display: flex; flex-direction: column; gap: 6px; }
    .ak-exp-item { border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 9px; font-size: 11px; break-inside: avoid; page-break-inside: avoid; }
    @media print { body { padding: 0; } .print-bar { display: none; } }
  </style>
</head>
<body>
  <div class="print-bar"><button class="print-btn" onclick="window.print()">Print / Save as PDF</button></div>
  <header class="sheet-header">
    <div>
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<div class="sub-line">${escapeHtml(subtitle)}</div>` : ''}
      <div class="sub-line">${studentName ? `Student: <strong>${escapeHtml(studentName)}</strong> · ` : ''}Date: ${escapeHtml(generatedDate)} · <strong>${flat.length} Questions</strong> · ${escapeHtml(markingLine)}${scoreSummary ? ` · Score: <strong>${escapeHtml(scoreSummary)}</strong>` : ''}</div>
    </div>
    <div class="sub-line" style="text-align:right"><strong>GUJCET 2027 Pro</strong><br/>Question Paper PDF</div>
  </header>
  ${sectionHtml}
  ${keyHtml}
</body>
</html>`;
}

export const TestPdfModal: React.FC<TestPdfModalProps> = ({
  payload,
  studentName = '',
  onClose,
}) => {
  const [titleInput, setTitleInput] = useState('');
  const [nameInput, setNameInput] = useState(studentName);
  const [groupBySubject, setGroupBySubject] = useState(true);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const [includeExplanations, setIncludeExplanations] = useState(true);
  const [includeTags, setIncludeTags] = useState(true);
  const [twoColOptions, setTwoColOptions] = useState(true);
  const [printPending, setPrintPending] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfStageMounted, setPdfStageMounted] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [saveNotice, setSaveNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (payload) {
      setTitleInput(payload.title);
      setNameInput(studentName);
      setSaveNotice(null);
      setProgressText('');
    }
  }, [payload, studentName]);

  const { sections, flat } = useMemo(
    () => groupQuestions(payload?.questions ?? [], groupBySubject),
    [payload, groupBySubject]
  );

  const generatedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    [payload]
  );

  useEffect(() => {
    if (!printPending) return;
    document.body.classList.add('printing-correction-pdf');

    const cleanup = () => {
      document.body.classList.remove('printing-correction-pdf');
      setPrintPending(false);
    };

    window.addEventListener('afterprint', cleanup, { once: true });
    const t = window.setTimeout(() => {
      try {
        window.print();
      } catch {
        cleanup();
      }
    }, 100);
    const safety = window.setTimeout(cleanup, 60000);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(safety);
      window.removeEventListener('afterprint', cleanup);
      document.body.classList.remove('printing-correction-pdf');
    };
  }, [printPending]);

  if (!payload) return null;

  const markingLine = payload.negativeMarking
    ? `Marking: +1 / -0.25${payload.timeLimitMinutes ? ` · ${payload.timeLimitMinutes} Min` : ''}`
    : `Practice Mode (+1 / No Negative)`;

  const buildFilename = (ext: 'pdf' | 'html') => {
    const base = sanitizeFilename(payload.filenamePrefix || titleInput || 'GUJCET-Test');
    const dateStr = new Date().toISOString().slice(0, 10);
    return `${base}-${dateStr}.${ext}`;
  };

  const handleDirectDownloadPdf = async () => {
    if (flat.length === 0 || isGeneratingPdf) return;
    setSaveNotice(null);
    setIsGeneratingPdf(true);
    const filename = buildFilename('pdf');

    // Instant 100% pure-vector PDF on PC Electron (.exe)
    if (window.electronPdf?.printHtmlWithDialog) {
      setProgressText('Opening Save As…');
      try {
        const html = buildStandaloneHtml({
          title: titleInput.trim() || payload.title,
          subtitle: payload.subtitle || '',
          studentName: nameInput.trim(),
          generatedDate,
          markingLine,
          scoreSummary: payload.scoreSummary,
          sections,
          flat,
          includeAnswerKey,
          includeExplanations,
          includeTags,
          twoColOptions,
        });
        const vecRes = await trySaveVectorPdfElectron(html, filename);
        if (vecRes) {
          setSaveNotice({ ok: vecRes.ok, text: vecRes.message });
          setIsGeneratingPdf(false);
          setProgressText('');
          return;
        }
      } catch {
        // fallback cleanly below
      }
    }

    setPdfStageMounted(true);
    setProgressText('Building crisp PDF…');

    try {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const stageEl = stageRef.current;
      if (!stageEl) throw new Error('PDF stage unavailable.');

      const blob = await renderBlocksToPdfBlob(stageEl, (lbl) => setProgressText(lbl));
      const res = await savePdfCrossPlatform(blob, filename);
      setSaveNotice({ ok: res.ok, text: res.message });
    } catch (err) {
      setSaveNotice({
        ok: false,
        text: err instanceof Error ? err.message : 'PDF generation failed. Try Print Dialog.',
      });
    } finally {
      setPdfStageMounted(false);
      setIsGeneratingPdf(false);
      setProgressText('');
    }
  };

  const handleDownloadHtml = () => {
    if (flat.length === 0) return;
    const html = buildStandaloneHtml({
      title: titleInput.trim() || payload.title,
      subtitle: payload.subtitle || '',
      studentName: nameInput.trim(),
      generatedDate,
      markingLine,
      scoreSummary: payload.scoreSummary,
      sections,
      flat,
      includeAnswerKey,
      includeExplanations,
      includeTags,
      twoColOptions,
    });
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = buildFilename('html');
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    setSaveNotice({ ok: true, text: 'Offline HTML copy downloaded!' });
  };

  // Partition questions and explanations into safe ~10-item chunks so even 120-Q Full Mocks
  // stay way below Android WebView canvas height caps while rendering blazing fast!
  const renderChunkedWorksheet = (forChunkedCanvas: boolean) => {
    const bp = (extra?: Record<string, string>) =>
      forChunkedCanvas ? { 'data-pdf-block': 'true', ...extra } : {};

    const qChunks: Array<{ key: string; header?: React.ReactNode; items: NumberedItem[] }> = [];
    for (const sec of sections) {
      for (let i = 0; i < sec.items.length; i += QUESTIONS_PER_CHUNK) {
        qChunks.push({
          key: `${sec.key}-${i}`,
          header:
            i === 0 && sec.title ? (
              <div
                className="pdf-subject-bar"
                style={{ borderLeftColor: sec.accentColor }}
                {...bp({ 'data-pdf-keep-with-next': 'true' })}
              >
                <span className="pdf-subj-name" style={{ color: sec.accentColor }}>
                  {sec.title}
                </span>
                <span className="pdf-subj-count">
                  {sec.count} Question{sec.count === 1 ? '' : 's'}
                </span>
              </div>
            ) : undefined,
          items: sec.items.slice(i, i + QUESTIONS_PER_CHUNK),
        });
      }
    }

    const expChunks: NumberedItem[][] = [];
    if (includeAnswerKey && includeExplanations) {
      for (let i = 0; i < flat.length; i += 14) {
        expChunks.push(flat.slice(i, i + 14));
      }
    }

    return (
      <>
        {qChunks.map((chunk, idx) => (
          <div
            key={chunk.key}
            {...(forChunkedCanvas ? { 'data-pdf-chunk': 'true' } : {})}
          >
            {idx === 0 && (
              <header className="pdf-sheet-header" {...bp()}>
                <div>
                  <h1>{titleInput.trim() || payload.title}</h1>
                  {payload.subtitle && <div className="pdf-sub-line">{payload.subtitle}</div>}
                  <div className="pdf-sub-line">
                    {nameInput.trim() && (
                      <>
                        Student: <strong>{nameInput.trim()}</strong> ·{' '}
                      </>
                    )}
                    Date: {generatedDate} · <strong>{flat.length} Questions</strong> · {markingLine}
                    {payload.scoreSummary && (
                      <>
                        {' '}
                        · Score: <strong>{payload.scoreSummary}</strong>
                      </>
                    )}
                  </div>
                </div>
                <div className="pdf-sub-line" style={{ textAlign: 'right' }}>
                  <strong>GUJCET 2027 Pro</strong>
                  <br />
                  Question Paper PDF
                </div>
              </header>
            )}
            {chunk.header}
            {chunk.items.map(({ q, serial }) => {
              const ch = CHAPTER_MAP[q.chapterId];
              const tags: string[] = [];
              if (includeTags) {
                if (ch) tags.push(`Ch ${ch.number}`);
                tags.push(q.difficulty);
                if (q.topic) tags.push(q.topic);
              }
              return (
                <div key={q.id} className="pdf-q-card" {...bp()}>
                  <div className="pdf-q-head">
                    <strong>Q{serial}.</strong>
                    {tags.length > 0 && <span className="pdf-q-meta">{tags.join(' · ')}</span>}
                  </div>
                  <div className="pdf-q-stem">
                    <MathText text={q.question} />
                  </div>
                  <div className={`pdf-opts ${twoColOptions ? 'pdf-opts-2col' : ''}`}>
                    {q.options.map((opt, oIdx) => (
                      <div key={oIdx} className="pdf-opt">
                        <strong>({OPTION_LABELS[oIdx]})</strong>{' '}
                        <span>
                          <MathText text={opt} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {includeAnswerKey && (
          <div
            className="pdf-answer-key-section"
            {...(forChunkedCanvas
              ? { 'data-pdf-chunk': 'true', 'data-pdf-break-before': 'true' }
              : {})}
          >
            <div {...bp({ 'data-pdf-keep-with-next': 'true' })}>
              <h2 className="pdf-ak-title">
                Answer Key {includeExplanations ? '& Step-by-Step Solutions' : ''}
              </h2>
              <div className="pdf-ak-grid">
                {flat.map(({ q, serial }) => (
                  <div key={q.id} className="pdf-ak-chip">
                    <strong>Q{serial}:</strong> {OPTION_LABELS[q.correctIndex]}
                  </div>
                ))}
              </div>
            </div>
            {expChunks.length === 1 &&
              expChunks[0].map(({ q, serial }) => {
                const ch = CHAPTER_MAP[q.chapterId];
                const tag = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                return (
                  <div key={q.id} className="pdf-ak-exp-item" {...bp()}>
                    <strong>
                      Q{serial} ({tag}) — Option {OPTION_LABELS[q.correctIndex]}:
                    </strong>{' '}
                    <MathText text={q.explanation} />
                  </div>
                );
              })}
          </div>
        )}

        {includeAnswerKey &&
          includeExplanations &&
          expChunks.length > 1 &&
          expChunks.map((group, gIdx) => (
            <div
              key={`exp-chunk-${gIdx}`}
              {...(forChunkedCanvas ? { 'data-pdf-chunk': 'true' } : {})}
            >
              {group.map(({ q, serial }) => {
                const ch = CHAPTER_MAP[q.chapterId];
                const tag = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                return (
                  <div key={q.id} className="pdf-ak-exp-item" {...bp()}>
                    <strong>
                      Q{serial} ({tag}) — Option {OPTION_LABELS[q.correctIndex]}:
                    </strong>{' '}
                    <MathText text={q.explanation} />
                  </div>
                );
              })}
            </div>
          ))}
      </>
    );
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}>
        <div className="modal-card pdf-modal-card" onClick={(e) => e.stopPropagation()}>
          <div className="modal-title" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileDown size={20} />
              <h3>Download Test Paper PDF</h3>
            </div>
            <button className="icon-btn" onClick={onClose} aria-label="Close modal">
              <X size={16} />
            </button>
          </div>

          <div className="pdf-preview-box">
            <div className="pdf-preview-head">
              <strong>{flat.length} Questions · {markingLine}</strong>
              {payload.scoreSummary && (
                <span className="mhc-score-pill">{payload.scoreSummary}</span>
              )}
            </div>
            <div className="pdf-preview-subjects">
              {sections.map((s) => (
                <div
                  key={s.key}
                  className="pdf-subj-pill"
                  style={{ borderColor: s.accentColor }}
                >
                  <strong style={{ color: s.accentColor }}>
                    {s.title || 'Mixed Paper'}
                  </strong>
                  <span>{s.count} Qs</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-row-2" style={{ gap: '8px' }}>
            <div className="nb-note-box">
              <label className="nb-note-label">Paper Title</label>
              <input
                type="text"
                className="input"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
              />
            </div>
            <div className="nb-note-box">
              <label className="nb-note-label">Student Name (optional)</label>
              <input
                type="text"
                className="input"
                placeholder="e.g., Suraj Hasani"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
            </div>
          </div>

          <div className="pdf-options-grid">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeAnswerKey}
                onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              />
              <span>Answer key at end</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeExplanations}
                disabled={!includeAnswerKey}
                onChange={(e) => setIncludeExplanations(e.target.checked)}
              />
              <span>Solutions in key</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={groupBySubject}
                onChange={(e) => setGroupBySubject(e.target.checked)}
              />
              <span>Group by subject</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeTags}
                onChange={(e) => setIncludeTags(e.target.checked)}
              />
              <span>Chapter & difficulty tags</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={twoColOptions}
                onChange={(e) => setTwoColOptions(e.target.checked)}
              />
              <span>2-column options</span>
            </label>
          </div>

          {saveNotice && (
            <div className={`pdf-save-notice ${saveNotice.ok ? 'ok' : 'warn'}`}>
              {saveNotice.ok && <CheckCircle2 size={15} />}
              <span>{saveNotice.text}</span>
            </div>
          )}

          <div className="modal-actions pdf-modal-actions">
            <button
              className="btn btn-primary"
              disabled={flat.length === 0 || isGeneratingPdf}
              onClick={handleDirectDownloadPdf}
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 size={15} className="spin-icon" />
                  <span>{progressText || 'Generating PDF…'}</span>
                </>
              ) : (
                <>
                  <FileDown size={15} />
                  <span>Download PDF ({flat.length} Qs)</span>
                </>
              )}
            </button>
            <div className="pdf-secondary-btns">
              <button
                className="btn btn-secondary btn-sm"
                disabled={flat.length === 0 || isGeneratingPdf}
                onClick={() => setPrintPending(true)}
                title="Instant zero-render vector PDF via Print / Save as PDF"
              >
                <Printer size={14} />
                Print Dialog
              </button>
              <button
                className="btn btn-secondary btn-sm"
                disabled={flat.length === 0 || isGeneratingPdf}
                onClick={handleDownloadHtml}
                title="Instant offline HTML sheet with MathML"
              >
                <Download size={14} />
                .html Copy
              </button>
            </div>
          </div>
        </div>
      </div>

      {pdfStageMounted &&
        createPortal(
          <div id="gujcet-pdf-export-stage" ref={stageRef} aria-hidden="true">
            {renderChunkedWorksheet(true)}
          </div>,
          document.body
        )}

      {printPending &&
        createPortal(
          <div id="gujcet-pdf-print-root">{renderChunkedWorksheet(false)}</div>,
          document.body
        )}
    </>
  );
};
