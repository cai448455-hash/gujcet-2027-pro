import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import katex from 'katex';
import {
  Check,
  CheckCircle2,
  Download,
  FileDown,
  Loader2,
  Printer,
  X,
} from 'lucide-react';
import { CorrectionEntry, Question, SubjectId } from '../types/exam';
import { CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';
import {
  renderBlocksToPdfBlob,
  savePdfCrossPlatform,
  trySaveVectorPdfElectron,
} from '../utils/pdfExporter';

export interface NotebookEnrichedItem {
  entry: CorrectionEntry;
  q: Question;
}

interface CorrectionPdfModalProps {
  open: boolean;
  studentName?: string;
  allItems: NotebookEnrichedItem[];
  filteredItems: NotebookEnrichedItem[];
  isFiltered: boolean;
  onClose: () => void;
}

interface GroupedChapter {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  items: Array<NotebookEnrichedItem & { serial: number }>;
}

interface GroupedSubject {
  subject: SubjectId;
  name: string;
  shortName: string;
  accentColor: string;
  totalCount: number;
  chapters: GroupedChapter[];
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const SUBJECT_ORDER: SubjectId[] = ['physics', 'chemistry', 'mathematics'];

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

function buildGroupedData(
  items: NotebookEnrichedItem[],
  groupChapterwise: boolean
): { subjects: GroupedSubject[]; flatOrdered: Array<NotebookEnrichedItem & { serial: number }> } {
  const bySubject = new Map<SubjectId, NotebookEnrichedItem[]>();
  for (const subj of SUBJECT_ORDER) bySubject.set(subj, []);

  for (const item of items) {
    const list = bySubject.get(item.q.subject);
    if (list) list.push(item);
  }

  let serial = 1;
  const subjects: GroupedSubject[] = [];
  const flatOrdered: Array<NotebookEnrichedItem & { serial: number }> = [];

  for (const subj of SUBJECT_ORDER) {
    const rawList = bySubject.get(subj) ?? [];
    if (rawList.length === 0) continue;

    const meta = SUBJECT_META[subj];
    const sortedList = [...rawList].sort((a, b) => {
      const chA = CHAPTER_MAP[a.q.chapterId]?.number ?? 999;
      const chB = CHAPTER_MAP[b.q.chapterId]?.number ?? 999;
      if (chA !== chB) return chA - chB;
      return a.q.id.localeCompare(b.q.id);
    });

    const chapters: GroupedChapter[] = [];
    if (groupChapterwise) {
      const byCh = new Map<string, GroupedChapter>();
      for (const item of sortedList) {
        const ch = CHAPTER_MAP[item.q.chapterId];
        const chId = item.q.chapterId;
        if (!byCh.has(chId)) {
          byCh.set(chId, {
            chapterId: chId,
            chapterNumber: ch?.number ?? 99,
            chapterTitle: ch ? `Chapter ${ch.number}: ${ch.title}` : chId,
            items: [],
          });
        }
        const numbered = { ...item, serial: serial++ };
        byCh.get(chId)!.items.push(numbered);
        flatOrdered.push(numbered);
      }
      chapters.push(...Array.from(byCh.values()).sort((a, b) => a.chapterNumber - b.chapterNumber));
    } else {
      const singleItems = sortedList.map((item) => {
        const numbered = { ...item, serial: serial++ };
        flatOrdered.push(numbered);
        return numbered;
      });
      chapters.push({
        chapterId: `${subj}-all`,
        chapterNumber: 0,
        chapterTitle: '',
        items: singleItems,
      });
    }

    subjects.push({
      subject: subj,
      name: meta.name,
      shortName: meta.shortName,
      accentColor: meta.accentColor,
      totalCount: sortedList.length,
      chapters,
    });
  }

  return { subjects, flatOrdered };
}

function buildStandaloneHtml(params: {
  title: string;
  studentName: string;
  generatedDate: string;
  subjects: GroupedSubject[];
  flatOrdered: Array<NotebookEnrichedItem & { serial: number }>;
  includeAnswerKey: boolean;
  includeExplanations: boolean;
  includeNotes: boolean;
  includeTags: boolean;
  twoColOptions: boolean;
}): string {
  const {
    title,
    studentName,
    generatedDate,
    subjects,
    flatOrdered,
    includeAnswerKey,
    includeExplanations,
    includeNotes,
    includeTags,
    twoColOptions,
  } = params;

  const subjectSummaryHtml = subjects
    .map(
      (s) =>
        `<span class="pill" style="border-color:${s.accentColor};color:${s.accentColor}">${escapeHtml(s.name)}: ${s.totalCount} Qs</span>`
    )
    .join(' ');

  const bodySections = subjects
    .map((s) => {
      const chaptersHtml = s.chapters
        .map((ch) => {
          const chHeading = ch.chapterTitle
            ? `<div class="chapter-bar">${escapeHtml(ch.chapterTitle)} <span>(${ch.items.length})</span></div>`
            : '';
          const qsHtml = ch.items
            .map(({ entry, q, serial }) => {
              const tags: string[] = [];
              if (includeTags) {
                tags.push(q.difficulty);
                if (q.topic) tags.push(q.topic);
                tags.push(q.id);
              }
              if (includeNotes && entry.wrongCount > 0) {
                tags.push(`Missed ${entry.wrongCount}×`);
              }
              const metaLine = tags.length
                ? `<span class="q-meta">${tags.map((t) => escapeHtml(t)).join(' · ')}</span>`
                : '';
              const optsHtml = q.options
                .map(
                  (opt, idx) =>
                    `<div class="opt"><strong>(${OPTION_LABELS[idx]})</strong> <span>${renderMathToOfflineHtml(opt)}</span></div>`
                )
                .join('');
              const noteHtml =
                includeNotes && entry.note?.trim()
                  ? `<div class="note-line"><strong>My Note:</strong> ${escapeHtml(entry.note.trim())}</div>`
                  : '';

              return `
                <div class="q-card">
                  <div class="q-head">
                    <strong class="q-num">Q${serial}.</strong>
                    ${metaLine}
                  </div>
                  <div class="q-stem">${renderMathToOfflineHtml(q.question)}</div>
                  <div class="opts ${twoColOptions ? 'opts-2col' : ''}">${optsHtml}</div>
                  ${noteHtml}
                </div>`;
            })
            .join('');
          return `${chHeading}${qsHtml}`;
        })
        .join('');

      return `
        <section class="subject-section">
          <div class="subject-bar" style="border-left-color:${s.accentColor};">
            <span class="subj-name" style="color:${s.accentColor}">${escapeHtml(s.name.toUpperCase())}</span>
            <span class="subj-count">${s.totalCount} Question${s.totalCount === 1 ? '' : 's'}</span>
          </div>
          ${chaptersHtml}
        </section>`;
    })
    .join('');

  const answerKeyHtml = includeAnswerKey
    ? `
      <section class="answer-key-section">
        <h2 class="ak-title">Answer Key ${includeExplanations ? '&amp; Brief Solutions' : ''}</h2>
        <div class="ak-grid">
          ${flatOrdered
            .map(
              ({ q, serial }) =>
                `<div class="ak-chip"><strong>Q${serial}:</strong> ${OPTION_LABELS[q.correctIndex]}</div>`
            )
            .join('')}
        </div>
        ${
          includeExplanations
            ? `<div class="ak-exp-list">
                ${flatOrdered
                  .map(({ q, serial }) => {
                    const ch = CHAPTER_MAP[q.chapterId];
                    const label = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                    return `
                      <div class="ak-exp-item">
                        <strong>Q${serial} (${escapeHtml(label)}) — Option ${OPTION_LABELS[q.correctIndex]}:</strong>
                        <span>${renderMathToOfflineHtml(q.explanation)}</span>
                      </div>`;
                  })
                  .join('')}
              </div>`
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
    body {
      margin: 0;
      padding: 18px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
      color: #111827;
      background: #fff;
      font-size: 12.5px;
      line-height: 1.48;
    }
    .print-bar { display: flex; justify-content: flex-end; margin-bottom: 14px; }
    .print-btn {
      background: #4338ca; color: #fff; border: none; padding: 8px 16px;
      border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .sheet-header {
      border-bottom: 2px solid #1e293b; padding-bottom: 10px; margin-bottom: 14px;
      display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap;
    }
    .sheet-header h1 { margin: 0 0 4px; font-size: 19px; color: #0f172a; }
    .sub-line { font-size: 11.5px; color: #475569; }
    .pill-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
    .pill { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid #cbd5e1; }
    .subject-section { margin-bottom: 16px; }
    .subject-bar {
      display: flex; justify-content: space-between; align-items: center;
      border-left: 5px solid #4338ca; background: #f1f5f9; padding: 7px 11px;
      margin: 14px 0 8px; border-radius: 4px; break-after: avoid; page-break-after: avoid;
    }
    .subj-name { font-size: 13.5px; font-weight: 800; letter-spacing: 0.04em; }
    .subj-count { font-size: 11.5px; font-weight: 700; color: #475569; }
    .chapter-bar {
      font-size: 12px; font-weight: 700; color: #1e293b; border-bottom: 1px solid #cbd5e1;
      padding: 5px 2px 3px; margin: 10px 0 7px; break-after: avoid; page-break-after: avoid;
    }
    .chapter-bar span { color: #64748b; font-weight: 600; }
    .q-card {
      padding: 8px 10px; margin-bottom: 8px; border: 1px solid #e2e8f0; border-radius: 7px;
      break-inside: avoid; page-break-inside: avoid;
    }
    .q-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
    .q-num { font-size: 12.5px; color: #0f172a; }
    .q-meta { font-size: 10px; color: #64748b; }
    .q-stem { margin-bottom: 6px; font-size: 12.5px; }
    .opts { display: grid; grid-template-columns: 1fr; gap: 3px 14px; }
    .opts-2col { grid-template-columns: 1fr 1fr; }
    .opt { display: flex; gap: 5px; font-size: 12px; align-items: baseline; }
    .note-line {
      margin-top: 5px; padding: 4px 7px; background: #fffbeb; border-left: 3px solid #f59e0b;
      font-size: 11px; color: #78350f;
    }
    .answer-key-section { break-before: page; page-break-before: always; padding-top: 6px; }
    .ak-title { margin: 0 0 10px; font-size: 16px; border-bottom: 2px solid #0f172a; padding-bottom: 6px; }
    .ak-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; margin-bottom: 14px; }
    .ak-chip { border: 1px solid #cbd5e1; border-radius: 5px; padding: 4px 7px; font-size: 11.5px; background: #f8fafc; text-align: center; }
    .ak-exp-list { display: flex; flex-direction: column; gap: 6px; }
    .ak-exp-item { border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 9px; font-size: 11.5px; break-inside: avoid; page-break-inside: avoid; }
    @media print { body { padding: 0; } .print-bar { display: none; } }
  </style>
</head>
<body>
  <div class="print-bar"><button class="print-btn" onclick="window.print()">Print / Save as PDF</button></div>
  <header class="sheet-header">
    <div>
      <h1>${escapeHtml(title)}</h1>
      <div class="sub-line">
        ${studentName ? `Student: <strong>${escapeHtml(studentName)}</strong> · ` : ''}Generated: ${escapeHtml(generatedDate)} · Total: <strong>${flatOrdered.length} Questions</strong>
      </div>
      <div class="pill-row">${subjectSummaryHtml}</div>
    </div>
    <div class="sub-line" style="text-align:right"><strong>GUJCET 2027 Pro</strong><br/>Correction Practice Sheet</div>
  </header>
  ${bodySections}
  ${answerKeyHtml}
</body>
</html>`;
}

function buildSmartFilename(selectedSubjects: SubjectId[], ext: 'pdf' | 'html'): string {
  const dateStr = new Date().toISOString().slice(0, 10);
  const ordered = SUBJECT_ORDER.filter((s) => selectedSubjects.includes(s));
  const tag =
    ordered.length === 3
      ? 'All-Subjects'
      : ordered.map((s) => SUBJECT_META[s].shortName).join('-');
  return `GUJCET-${tag || 'Correction'}-Doubts-${dateStr}.${ext}`;
}

export const CorrectionPdfModal: React.FC<CorrectionPdfModalProps> = ({
  open,
  studentName = '',
  allItems,
  filteredItems,
  isFiltered,
  onClose,
}) => {
  const [scope, setScope] = useState<'filtered' | 'all'>(isFiltered ? 'filtered' : 'all');
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectId[]>([
    'physics',
    'chemistry',
    'mathematics',
  ]);
  const [sheetTitle, setSheetTitle] = useState('GUJCET 2027 — Correction Notebook Practice Sheet');
  const [nameInput, setNameInput] = useState(studentName);
  const [groupChapterwise, setGroupChapterwise] = useState(true);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const [includeExplanations, setIncludeExplanations] = useState(true);
  const [includeNotes, setIncludeNotes] = useState(true);
  const [includeTags, setIncludeTags] = useState(true);
  const [twoColOptions, setTwoColOptions] = useState(true);
  const [printPending, setPrintPending] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfStageMounted, setPdfStageMounted] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [saveNotice, setSaveNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setScope(isFiltered && filteredItems.length > 0 ? 'filtered' : 'all');
      setSelectedSubjects(['physics', 'chemistry', 'mathematics']);
      setSaveNotice(null);
      setProgressText('');
      if (studentName) setNameInput(studentName);
    }
  }, [open, isFiltered, filteredItems.length, studentName]);

  const baseItems = scope === 'filtered' ? filteredItems : allItems;

  const availableSubjectCounts = useMemo(() => {
    const map: Record<SubjectId, number> = { physics: 0, chemistry: 0, mathematics: 0 };
    for (const item of baseItems) {
      map[item.q.subject]++;
    }
    return map;
  }, [baseItems]);

  const subjectFilteredItems = useMemo(() => {
    const set = new Set(selectedSubjects);
    return baseItems.filter((item) => set.has(item.q.subject));
  }, [baseItems, selectedSubjects]);

  const { subjects, flatOrdered } = useMemo(
    () => buildGroupedData(subjectFilteredItems, groupChapterwise),
    [subjectFilteredItems, groupChapterwise]
  );

  const generatedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    [open]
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
    }, 120);

    const safety = window.setTimeout(cleanup, 60000);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(safety);
      window.removeEventListener('afterprint', cleanup);
      document.body.classList.remove('printing-correction-pdf');
    };
  }, [printPending]);

  if (!open) return null;

  const toggleSubject = (subj: SubjectId) => {
    setSaveNotice(null);
    setSelectedSubjects((prev) => {
      if (prev.includes(subj)) {
        return prev.filter((s) => s !== subj);
      }
      return [...prev, subj];
    });
  };

  const handleSelectAllSubjects = () => {
    setSaveNotice(null);
    setSelectedSubjects(['physics', 'chemistry', 'mathematics']);
  };

  const handleDirectDownloadPdf = async () => {
    if (flatOrdered.length === 0 || isGeneratingPdf) return;
    setSaveNotice(null);
    setIsGeneratingPdf(true);
    const filename = buildSmartFilename(selectedSubjects, 'pdf');

    // Fast path on PC Electron (.exe): instant pure-vector PDF via Chromium printToPDF (~0.2s!)
    if (window.electronPdf?.printHtmlWithDialog) {
      setProgressText('Opening Save As…');
      try {
        const html = buildStandaloneHtml({
          title: sheetTitle.trim() || 'GUJCET 2027 — Correction Notebook Practice Sheet',
          studentName: nameInput.trim(),
          generatedDate,
          subjects,
          flatOrdered,
          includeAnswerKey,
          includeExplanations,
          includeNotes,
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
        // Fall through cleanly to lossless high-DPI PNG PDF generator
      }
    }

    setPdfStageMounted(true);
    setProgressText('Building crisp A4 PDF…');

    try {
      // Single frame wait lets KaTeX paint sharply without wasting time
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      const stageEl = stageRef.current;
      if (!stageEl) {
        throw new Error('Could not prepare PDF export stage.');
      }

      const blob = await renderBlocksToPdfBlob(stageEl, (lbl) => setProgressText(lbl));
      const res = await savePdfCrossPlatform(blob, filename);

      if (res.cancelled) {
        setSaveNotice({ ok: false, text: res.message });
      } else {
        setSaveNotice({ ok: res.ok, text: res.message });
      }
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
    if (flatOrdered.length === 0) return;
    const html = buildStandaloneHtml({
      title: sheetTitle.trim() || 'GUJCET 2027 — Correction Notebook Practice Sheet',
      studentName: nameInput.trim(),
      generatedDate,
      subjects,
      flatOrdered,
      includeAnswerKey,
      includeExplanations,
      includeNotes,
      includeTags,
      twoColOptions,
    });
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = buildSmartFilename(selectedSubjects, 'html');
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaveNotice({ ok: true, text: 'Offline HTML sheet downloaded!' });
  };

  const renderWorksheetMarkup = (forCanvasExport: boolean) => {
    const bp = (extra?: Record<string, string>) =>
      forCanvasExport ? { 'data-pdf-block': 'true', ...extra } : {};

    return (
      <>
        <header className="pdf-sheet-header" {...bp({ 'data-pdf-gap': '3' })}>
          <div>
            <h1>{sheetTitle.trim() || 'GUJCET 2027 — Correction Notebook Practice Sheet'}</h1>
            <div className="pdf-sub-line">
              {nameInput.trim() && (
                <>
                  Student: <strong>{nameInput.trim()}</strong> ·{' '}
                </>
              )}
              Generated: {generatedDate} · Total: <strong>{flatOrdered.length} Questions</strong>
            </div>
            <div className="pdf-pill-row">
              {subjects.map((s) => (
                <span
                  key={s.subject}
                  className="pdf-head-pill"
                  style={{ borderColor: s.accentColor, color: s.accentColor }}
                >
                  {s.name}: {s.totalCount} Qs
                </span>
              ))}
            </div>
          </div>
          <div className="pdf-sub-line" style={{ textAlign: 'right' }}>
            <strong>GUJCET 2027 Pro</strong>
            <br />
            Correction Practice Sheet
          </div>
        </header>

        {subjects.map((s) => (
          <section key={s.subject} className="pdf-subject-section">
            <div
              className="pdf-subject-bar"
              style={{ borderLeftColor: s.accentColor }}
              {...bp({ 'data-pdf-keep-with-next': 'true', 'data-pdf-gap': '1.6' })}
            >
              <span className="pdf-subj-name" style={{ color: s.accentColor }}>
                {s.name.toUpperCase()}
              </span>
              <span className="pdf-subj-count">
                {s.totalCount} Question{s.totalCount === 1 ? '' : 's'}
              </span>
            </div>

            {s.chapters.map((ch) => (
              <React.Fragment key={ch.chapterId}>
                {ch.chapterTitle && (
                  <div
                    className="pdf-chapter-bar"
                    {...bp({ 'data-pdf-keep-with-next': 'true', 'data-pdf-gap': '1.5' })}
                  >
                    {ch.chapterTitle} <span>({ch.items.length})</span>
                  </div>
                )}
                {ch.items.map(({ entry, q, serial }) => {
                  const tags: string[] = [];
                  if (includeTags) {
                    tags.push(q.difficulty);
                    if (q.topic) tags.push(q.topic);
                    tags.push(q.id);
                  }
                  if (includeNotes && entry.wrongCount > 0) {
                    tags.push(`Missed ${entry.wrongCount}×`);
                  }
                  return (
                    <div key={q.id} className="pdf-q-card" {...bp({ 'data-pdf-gap': '2' })}>
                      <div className="pdf-q-head">
                        <strong>Q{serial}.</strong>
                        {tags.length > 0 && <span className="pdf-q-meta">{tags.join(' · ')}</span>}
                      </div>
                      <div className="pdf-q-stem">
                        <MathText text={q.question} />
                      </div>
                      <div className={`pdf-opts ${twoColOptions ? 'pdf-opts-2col' : ''}`}>
                        {q.options.map((opt, idx) => (
                          <div key={idx} className="pdf-opt">
                            <strong>({OPTION_LABELS[idx]})</strong>{' '}
                            <span>
                              <MathText text={opt} />
                            </span>
                          </div>
                        ))}
                      </div>
                      {includeNotes && entry.note?.trim() && (
                        <div className="pdf-note-line">
                          <strong>My Note:</strong> {entry.note.trim()}
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </section>
        ))}

        {includeAnswerKey && (
          <section className="pdf-answer-key-section">
            <div
              {...bp({
                'data-pdf-break-before': 'true',
                'data-pdf-keep-with-next': 'true',
                'data-pdf-gap': '2.5',
              })}
            >
              <h2 className="pdf-ak-title">
                Answer Key {includeExplanations ? '& Brief Solutions' : ''}
              </h2>
              <div className="pdf-ak-grid">
                {flatOrdered.map(({ q, serial }) => (
                  <div key={q.id} className="pdf-ak-chip">
                    <strong>Q{serial}:</strong> {OPTION_LABELS[q.correctIndex]}
                  </div>
                ))}
              </div>
            </div>

            {includeExplanations && (
              <div className="pdf-ak-exp-list">
                {flatOrdered.map(({ q, serial }) => {
                  const ch = CHAPTER_MAP[q.chapterId];
                  const label = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                  return (
                    <div key={q.id} className="pdf-ak-exp-item" {...bp({ 'data-pdf-gap': '1.6' })}>
                      <strong>
                        Q{serial} ({label}) — Option {OPTION_LABELS[q.correctIndex]}:
                      </strong>{' '}
                      <MathText text={q.explanation} />
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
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
              <h3>Generate Correction Notebook PDF</h3>
            </div>
            <button className="icon-btn" onClick={onClose} aria-label="Close modal">
              <X size={16} />
            </button>
          </div>

          <p className="modal-desc">
            Select which subjects to include. <strong>Download PDF</strong> saves directly to your phone’s <strong>Downloads</strong> folder on Android and asks <strong>where to save</strong> on PC.
          </p>

          {/* Subject Doubt Multi-Select Picker */}
          <div className="pdf-subject-picker">
            <div className="pdf-preview-head">
              <strong>Select Subject Doubts for PDF</strong>
              {selectedSubjects.length < 3 && (
                <button className="btn-link-inline" onClick={handleSelectAllSubjects}>
                  Select All
                </button>
              )}
            </div>
            <div className="pdf-subject-chips">
              {SUBJECT_ORDER.map((subj) => {
                const meta = SUBJECT_META[subj];
                const cnt = availableSubjectCounts[subj];
                const active = selectedSubjects.includes(subj);
                return (
                  <button
                    key={subj}
                    type="button"
                    className={`pdf-subj-toggle ${active ? 'active' : ''}`}
                    style={
                      active
                        ? { borderColor: meta.accentColor, backgroundColor: meta.softBg, color: meta.accentColor }
                        : undefined
                    }
                    onClick={() => toggleSubject(subj)}
                  >
                    <span className="pdf-check-dot">
                      {active && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span>{meta.name}</span>
                    <strong>({cnt})</strong>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Sheet Outline */}
          <div className="pdf-preview-box">
            <div className="pdf-preview-head">
              <strong>Sheet Outline ({flatOrdered.length} Questions)</strong>
              <span className="muted-text">
                {subjects.length} Subject{subjects.length === 1 ? '' : 's'}
              </span>
            </div>
            {subjects.length === 0 ? (
              <span className="muted-text" style={{ fontSize: '12px' }}>
                Select at least one subject above with saved mistakes to build your PDF.
              </span>
            ) : (
              <div className="pdf-preview-subjects">
                {subjects.map((s) => (
                  <div key={s.subject} className="pdf-subj-pill" style={{ borderColor: s.accentColor }}>
                    <strong style={{ color: s.accentColor }}>{s.name}</strong>
                    <span>
                      {s.totalCount} Qs
                      {groupChapterwise ? ` · ${s.chapters.length} ch` : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Scope Selector */}
          {isFiltered && (
            <div className="filter-pills">
              <button
                className={`pill-btn ${scope === 'filtered' ? 'active' : ''}`}
                onClick={() => setScope('filtered')}
              >
                Current Filter ({filteredItems.length} Qs)
              </button>
              <button
                className={`pill-btn ${scope === 'all' ? 'active' : ''}`}
                onClick={() => setScope('all')}
              >
                Entire Notebook ({allItems.length} Qs)
              </button>
            </div>
          )}

          {/* Header fields */}
          <div className="form-row-2" style={{ gap: '8px' }}>
            <div className="nb-note-box">
              <label className="nb-note-label">Sheet Title</label>
              <input
                type="text"
                className="input"
                value={sheetTitle}
                onChange={(e) => setSheetTitle(e.target.value)}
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

          {/* Checkboxes */}
          <div className="pdf-options-grid">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={groupChapterwise}
                onChange={(e) => setGroupChapterwise(e.target.checked)}
              />
              <span>Chapterwise sub-headings</span>
            </label>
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
              <span>Brief solutions in key</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeNotes}
                onChange={(e) => setIncludeNotes(e.target.checked)}
              />
              <span>My mistake notes</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeTags}
                onChange={(e) => setIncludeTags(e.target.checked)}
              />
              <span>Topic & difficulty tags</span>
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
              disabled={flatOrdered.length === 0 || isGeneratingPdf}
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
                  <span>Download PDF ({flatOrdered.length})</span>
                </>
              )}
            </button>
            <div className="pdf-secondary-btns">
              <button
                className="btn btn-secondary btn-sm"
                disabled={flatOrdered.length === 0 || isGeneratingPdf}
                onClick={() => setPrintPending(true)}
                title="Open system print dialog to save vector PDF"
              >
                <Printer size={14} />
                Print Dialog
              </button>
              <button
                className="btn btn-secondary btn-sm"
                disabled={flatOrdered.length === 0 || isGeneratingPdf}
                onClick={handleDownloadHtml}
                title="Lightweight offline HTML copy with MathML"
              >
                <Download size={14} />
                .html Copy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Offscreen A4 stage used exclusively while generating a direct .pdf blob */}
      {pdfStageMounted &&
        createPortal(
          <div id="gujcet-pdf-export-stage" ref={stageRef} aria-hidden="true">
            {renderWorksheetMarkup(true)}
          </div>,
          document.body
        )}

      {/* Print Portal used exclusively for system Print / Save as PDF dialog */}
      {printPending &&
        createPortal(
          <div id="gujcet-pdf-print-root">{renderWorksheetMarkup(false)}</div>,
          document.body
        )}
    </>
  );
};
