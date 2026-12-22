import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Download, FileDown, Loader2, Printer, X } from 'lucide-react';
import { Question, SubjectId } from '../types/exam';
import { CHAPTER_MAP, SUBJECT_META } from '../data/syllabus';
import { MathText } from './MathText';
import {
  chunkArray,
  escapePdfHtml,
  renderBlocksToPdfBlob,
  renderMathToOfflineHtml,
  savePdfCrossPlatform,
  shouldUseSingleColOptions,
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

interface GroupedChapter {
  key: string;
  title: string;
  items: NumberedItem[];
}

interface GroupedSection {
  key: string;
  title: string;
  accentColor: string;
  count: number;
  chapters: GroupedChapter[];
}

function groupQuestions(
  questions: Question[],
  groupBySubject: boolean,
  groupByChapter: boolean
): { sections: GroupedSection[]; flat: NumberedItem[]; uniqueChapterCount: number } {
  const uniqueChapters = new Set(questions.map((q) => q.chapterId));
  const shouldChapterGroup = groupByChapter && uniqueChapters.size > 1;
  let serial = 1;
  const flat: NumberedItem[] = [];

  const packIntoChapters = (list: Question[], prefix: string): GroupedChapter[] => {
    if (!shouldChapterGroup) {
      const items = list.map((q) => {
        const n = { q, serial: serial++ };
        flat.push(n);
        return n;
      });
      return [{ key: `${prefix}-all`, title: '', items }];
    }

    const byCh = new Map<string, Question[]>();
    for (const q of list) {
      const arr = byCh.get(q.chapterId);
      if (arr) arr.push(q);
      else byCh.set(q.chapterId, [q]);
    }
    const chKeys = Array.from(byCh.keys()).sort((a, b) => {
      const chA = CHAPTER_MAP[a]?.number ?? 999;
      const chB = CHAPTER_MAP[b]?.number ?? 999;
      return chA - chB || a.localeCompare(b);
    });
    return chKeys.map((chId) => {
      const ch = CHAPTER_MAP[chId];
      const items = (byCh.get(chId) ?? []).map((q) => {
        const n = { q, serial: serial++ };
        flat.push(n);
        return n;
      });
      return {
        key: `${prefix}-${chId}`,
        title: ch ? `Chapter ${ch.number}: ${ch.title}` : chId,
        items,
      };
    });
  };

  if (!groupBySubject) {
    const chapters = packIntoChapters(questions, 'all');
    return {
      sections: [
        {
          key: 'all',
          title: '',
          accentColor: '#4338ca',
          count: questions.length,
          chapters,
        },
      ],
      flat,
      uniqueChapterCount: uniqueChapters.size,
    };
  }

  const presentSubjects = SUBJECT_ORDER.filter((s) => questions.some((q) => q.subject === s));
  const sections: GroupedSection[] = presentSubjects.map((subj) => {
    const meta = SUBJECT_META[subj];
    const list = questions.filter((q) => q.subject === subj);
    return {
      key: subj,
      title: presentSubjects.length > 1 || shouldChapterGroup ? meta.name.toUpperCase() : '',
      accentColor: meta.accentColor,
      count: list.length,
      chapters: packIntoChapters(list, subj),
    };
  });

  return { sections, flat, uniqueChapterCount: uniqueChapters.size };
}

function buildStandaloneHtml(params: {
  title: string;
  subtitle: string;
  studentName: string;
  generatedDate: string;
  markingLine: string;
  scoreSummary?: string;
  sections: GroupedSection[];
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

  const subjectPills = sections
    .filter((s) => s.title)
    .map(
      (s) =>
        `<span class="head-pill" style="border-color:${s.accentColor};color:${s.accentColor}">${escapePdfHtml(s.title)}: ${s.count} Qs</span>`
    )
    .join('');

  const sectionHtml = sections
    .map((sec) => {
      const header = sec.title
        ? `<div class="subject-bar" style="border-left-color:${sec.accentColor}"><span class="subj-name" style="color:${sec.accentColor}">${escapePdfHtml(sec.title)}</span><span class="subj-count">${sec.count} Question${sec.count === 1 ? '' : 's'}</span></div>`
        : '';
      const chaptersHtml = sec.chapters
        .map((ch) => {
          const chBar = ch.title
            ? `<div class="chapter-bar">${escapePdfHtml(ch.title)} <span>(${ch.items.length} Qs)</span></div>`
            : '';
          const qs = ch.items
            .map(({ q, serial }) => {
              const chInfo = CHAPTER_MAP[q.chapterId];
              const tags: string[] = [];
              if (includeTags) {
                if (chInfo) tags.push(`Ch ${chInfo.number}`);
                tags.push(q.difficulty);
                if (q.topic) tags.push(q.topic);
              }
              const useTwoCol = twoColOptions && !shouldUseSingleColOptions(q.options);
              const opts = q.options
                .map(
                  (o, i) =>
                    `<div class="opt"><span class="opt-lbl">(${OPTION_LABELS[i]})</span> <span>${renderMathToOfflineHtml(o)}</span></div>`
                )
                .join('');
              return `<div class="q-card">
                <div class="q-head"><span class="q-num">Q${serial}</span>${tags.length ? `<span class="q-meta">${escapePdfHtml(tags.join(' · '))}</span>` : ''}</div>
                <div class="q-stem">${renderMathToOfflineHtml(q.question)}</div>
                <div class="opts ${useTwoCol ? 'opts-2col' : ''}">${opts}</div>
              </div>`;
            })
            .join('');
          return `${chBar}${qs}`;
        })
        .join('');
      return `<section>${header}${chaptersHtml}</section>`;
    })
    .join('');

  const akRows = chunkArray(flat, 10)
    .map(
      (row) =>
        `<div class="ak-row">${row
          .map(
            ({ q, serial }) =>
              `<div class="ak-chip"><strong>Q${serial}:</strong><span class="ak-ans">${OPTION_LABELS[q.correctIndex]}</span></div>`
          )
          .join('')}</div>`
    )
    .join('');

  const keyHtml = includeAnswerKey
    ? `<section class="answer-key-section">
        <div class="ak-banner">
          <h2 class="ak-title">Answer Key ${includeExplanations ? '&amp; Step-by-Step Solutions' : ''}</h2>
          <span class="ak-sub">All ${flat.length} Questions (Q1–Q${flat.length})</span>
        </div>
        <div class="ak-grid-wrap">${akRows}</div>
        ${
          includeExplanations
            ? `<div class="sol-header">Step-by-Step Solutions (Q1–Q${flat.length})</div>
               <div class="ak-exp-list">${flat
                 .map(({ q, serial }) => {
                   const ch = CHAPTER_MAP[q.chapterId];
                   const tag = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                   return `<div class="ak-exp-item"><span class="ak-exp-head">Q${serial} (${escapePdfHtml(tag)})</span> <span class="ak-exp-ans">Ans: ${OPTION_LABELS[q.correctIndex]}</span> <span>${renderMathToOfflineHtml(q.explanation)}</span></div>`;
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
  <title>${escapePdfHtml(title)}</title>
  <style>
    @page { size: A4; margin: 11mm; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 18px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0f172a; background: #fff; font-size: 12px; line-height: 1.5; }
    .print-bar { display: flex; justify-content: flex-end; margin-bottom: 14px; }
    .print-btn { background: #4338ca; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; }
    .sheet-header { border-top: 4px solid #312e81; border-bottom: 2px solid #0f172a; background: #f8fafc; padding: 12px 14px 10px; border-radius: 6px 6px 0 0; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; }
    .sheet-header h1 { margin: 0 0 4px; font-size: 18px; font-weight: 800; color: #0f172a; }
    .sub-line { font-size: 10.8px; color: #475569; line-height: 1.45; }
    .brand-badge { text-align: right; white-space: nowrap; padding: 5px 10px; background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 6px; font-size: 10px; color: #3730a3; }
    .pill-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
    .head-pill { font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid #cbd5e1; background: #fff; }
    .subject-bar { display: flex; justify-content: space-between; align-items: center; border-left: 5px solid #4338ca; background: #f1f5f9; padding: 6.5px 12px; margin: 12px 0 7px; border-radius: 4px; break-after: avoid; page-break-after: avoid; }
    .subj-name { font-size: 12.5px; font-weight: 800; letter-spacing: 0.05em; }
    .subj-count { font-size: 10.5px; font-weight: 700; color: #475569; background: #fff; border: 1px solid #cbd5e1; border-radius: 999px; padding: 1px 8px; }
    .chapter-bar { font-size: 11.4px; font-weight: 700; color: #1e293b; background: #f8fafc; border-bottom: 1.5px solid #cbd5e1; padding: 4px 8px; margin: 9px 0 6px; display: flex; justify-content: space-between; break-after: avoid; page-break-after: avoid; }
    .chapter-bar span { color: #64748b; font-weight: 600; font-size: 10.2px; }
    .q-card { padding: 8px 10px; margin-bottom: 7.5px; border: 1px solid #cbd5e1; border-radius: 6px; break-inside: avoid; page-break-inside: avoid; }
    .q-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px; }
    .q-num { display: inline-block; font-size: 11px; font-weight: 800; color: #fff; background: #1e293b; border-radius: 4px; padding: 1.5px 7px; }
    .q-meta { font-size: 9.5px; font-weight: 600; color: #475569; background: #f1f5f9; border-radius: 999px; padding: 1.5px 7px; }
    .q-stem { margin-bottom: 5.5px; font-size: 12px; font-weight: 500; }
    .opts { display: grid; grid-template-columns: 1fr; gap: 4px 16px; }
    .opts-2col { grid-template-columns: 1fr 1fr; }
    .opt { display: flex; gap: 5px; font-size: 11.4px; align-items: baseline; }
    .opt-lbl { font-weight: 700; color: #334155; flex-shrink: 0; }
    .answer-key-section { break-before: page; page-break-before: always; padding-top: 2px; }
    .ak-banner { border-top: 4px solid #0f766e; border-bottom: 2px solid #0f172a; background: #f0fdfa; padding: 9px 12px 8px; border-radius: 6px 6px 0 0; display: flex; justify-content: space-between; align-items: center; margin-bottom: 9px; break-after: avoid; page-break-after: avoid; }
    .ak-title { margin: 0; font-size: 15.5px; font-weight: 800; color: #0f172a; }
    .ak-sub { font-size: 10.2px; font-weight: 700; color: #0f766e; }
    .ak-grid-wrap { display: flex; flex-direction: column; gap: 4.5px; margin-bottom: 12px; }
    .ak-row { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4.5px; break-inside: avoid; page-break-inside: avoid; }
    .ak-chip { border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 3px; font-size: 10.5px; background: #f8fafc; text-align: center; }
    .ak-ans { color: #0f766e; font-weight: 800; margin-left: 2px; }
    .sol-header { font-size: 12px; font-weight: 800; color: #1e293b; border-bottom: 1.5px solid #334155; padding: 5px 0 3px; margin-bottom: 7px; text-transform: uppercase; break-after: avoid; page-break-after: avoid; }
    .ak-exp-list { display: flex; flex-direction: column; gap: 5.5px; }
    .ak-exp-item { border: 1px solid #e2e8f0; border-left: 3.5px solid #0f766e; border-radius: 4px; padding: 5.5px 9px; font-size: 10.8px; break-inside: avoid; page-break-inside: avoid; }
    .ak-exp-head { font-weight: 800; color: #0f172a; }
    .ak-exp-ans { display: inline-block; margin: 0 4px 0 2px; padding: 0.5px 5px; border-radius: 3px; background: #ccfbf1; color: #0f766e; font-weight: 800; font-size: 10px; }
    @media print { body { padding: 0; } .print-bar { display: none; } }
  </style>
</head>
<body>
  <div class="print-bar"><button class="print-btn" onclick="window.print()">Print / Save as PDF</button></div>
  <header class="sheet-header">
    <div>
      <h1>${escapePdfHtml(title)}</h1>
      ${subtitle ? `<div class="sub-line">${escapePdfHtml(subtitle)}</div>` : ''}
      <div class="sub-line">${studentName ? `Student: <strong>${escapePdfHtml(studentName)}</strong> · ` : ''}Date: ${escapePdfHtml(generatedDate)} · <strong>${flat.length} Questions</strong> · ${escapePdfHtml(markingLine)}${scoreSummary ? ` · Score: <strong>${escapePdfHtml(scoreSummary)}</strong>` : ''}</div>
      ${subjectPills ? `<div class="pill-row">${subjectPills}</div>` : ''}
    </div>
    <div class="brand-badge"><strong>GUJCET 2027 Pro</strong><br/>Question Paper PDF</div>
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
  const [groupByChapter, setGroupByChapter] = useState(true);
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

  const { sections, flat, uniqueChapterCount } = useMemo(
    () => groupQuestions(payload?.questions ?? [], groupBySubject, groupByChapter),
    [payload, groupBySubject, groupByChapter]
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

  const resolvedTitle = titleInput.trim() || payload.title;

  const buildFilename = (ext: 'pdf' | 'html') => {
    const base = sanitizeFilename(payload.filenamePrefix || resolvedTitle || 'GUJCET-Test');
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
          title: resolvedTitle,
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
        // fallback cleanly to deterministic A4 page packer
      }
    }

    setPdfStageMounted(true);
    setProgressText('Preparing crisp A4 pages…');

    try {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const stageEl = stageRef.current;
      if (!stageEl) throw new Error('PDF stage unavailable.');

      const blob = await renderBlocksToPdfBlob(stageEl, {
        headerTitle: resolvedTitle,
        footerLabel: `GUJCET 2027 Pro · ${flat.length} Qs${includeAnswerKey ? ' · With Answer Key' : ''}`,
        onProgress: (lbl) => setProgressText(lbl),
        verifyCounts: {
          expectedQuestions: flat.length,
          expectedAnswerKey: includeAnswerKey ? flat.length : 0,
          expectedExplanations: includeAnswerKey && includeExplanations ? flat.length : 0,
        },
      });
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
      title: resolvedTitle,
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

  /**
   * Emits a FLAT list of direct `[data-pdf-item]` elements strictly in reading order
   * (zero nested chunk wrappers, zero collapsing margins -> impossible to skip/reorder/clip!).
   */
  const renderFlatWorksheetItems = (forCanvasPacker: boolean) => {
    const itemProps = (
      role: string,
      opts?: { gap?: number; breakBefore?: boolean; keepWithNext?: boolean; serial?: number }
    ) =>
      forCanvasPacker
        ? {
            'data-pdf-item': 'true',
            'data-pdf-role': role,
            'data-pdf-gap': String(opts?.gap ?? 7),
            ...(opts?.breakBefore ? { 'data-pdf-break-before': 'true' } : {}),
            ...(opts?.keepWithNext ? { 'data-pdf-keep-with-next': 'true' } : {}),
            ...(opts?.serial !== undefined ? { 'data-pdf-serial': String(opts.serial) } : {}),
          }
        : {};

    const akRows = chunkArray(flat, 10);
    const elements: React.ReactNode[] = [];

    // 1) Page 1 Title Header
    elements.push(
      <header key="sheet-header" className="pdf-sheet-header" {...itemProps('header', { gap: 10 })}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h1>{resolvedTitle}</h1>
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
          {sections.some((s) => s.title) && (
            <div className="pdf-pill-row">
              {sections
                .filter((s) => s.title)
                .map((s) => (
                  <span
                    key={s.key}
                    className="pdf-head-pill"
                    style={{ borderColor: s.accentColor, color: s.accentColor }}
                  >
                    {s.title}: {s.count} Qs
                  </span>
                ))}
            </div>
          )}
        </div>
        <div className="pdf-brand-badge">
          <strong>GUJCET 2027 Pro</strong>
          <br />
          Question Paper PDF
        </div>
      </header>
    );

    // 2) Subjects -> Chapters -> Questions (strictly Q1, Q2, ..., QN)
    for (const sec of sections) {
      if (sec.title) {
        elements.push(
          <div
            key={`subj-${sec.key}`}
            className="pdf-subject-bar"
            style={{ borderLeftColor: sec.accentColor }}
            {...itemProps('subject-bar', { gap: 6, keepWithNext: true })}
          >
            <span className="pdf-subj-name" style={{ color: sec.accentColor }}>
              {sec.title}
            </span>
            <span className="pdf-subj-count">
              {sec.count} Question{sec.count === 1 ? '' : 's'}
            </span>
          </div>
        );
      }

      for (const ch of sec.chapters) {
        if (ch.title) {
          elements.push(
            <div
              key={`ch-${ch.key}`}
              className="pdf-chapter-bar"
              {...itemProps('chapter-bar', { gap: 5, keepWithNext: true })}
            >
              <strong>{ch.title}</strong>
              <span>
                {ch.items.length} Q{ch.items.length === 1 ? '' : 's'}
              </span>
            </div>
          );
        }

        for (const { q, serial } of ch.items) {
          const chInfo = CHAPTER_MAP[q.chapterId];
          const tags: string[] = [];
          if (includeTags) {
            if (chInfo) tags.push(`Ch ${chInfo.number}`);
            tags.push(q.difficulty);
            if (q.topic) tags.push(q.topic);
          }
          const useTwoCol = twoColOptions && !shouldUseSingleColOptions(q.options);

          elements.push(
            <div
              key={`q-${q.id}-${serial}`}
              className="pdf-q-card"
              {...itemProps('question', { gap: 7, serial })}
            >
              <div className="pdf-q-head">
                <span className="pdf-q-num-badge">Q{serial}</span>
                {tags.length > 0 && <span className="pdf-q-meta">{tags.join(' · ')}</span>}
              </div>
              <div className="pdf-q-stem">
                <MathText text={q.question} />
              </div>
              <div className={`pdf-opts ${useTwoCol ? 'pdf-opts-2col' : ''}`}>
                {q.options.map((opt, oIdx) => (
                  <div key={oIdx} className="pdf-opt">
                    <span className="pdf-opt-label">({OPTION_LABELS[oIdx]})</span>
                    <span>
                      <MathText text={opt} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        }
      }
    }

    // 3) Dedicated Answer Key Section (always starts cleanly on a NEW page!)
    if (includeAnswerKey) {
      elements.push(
        <div
          key="ak-banner"
          className="pdf-ak-banner"
          {...itemProps('ak-header', { gap: 8, breakBefore: true, keepWithNext: true })}
        >
          <h2 className="pdf-ak-title">
            Answer Key {includeExplanations ? '& Step-by-Step Solutions' : ''}
          </h2>
          <span className="pdf-ak-sub">
            Complete Key · Q1–Q{flat.length} ({flat.length} Qs)
          </span>
        </div>
      );

      // 10-column rows wrap smoothly even for 120-Q Full Mocks without clipping a single answer!
      akRows.forEach((row, rIdx) => {
        elements.push(
          <div
            key={`ak-row-${rIdx}`}
            className="pdf-ak-row"
            {...itemProps('ak-row', {
              gap: rIdx === akRows.length - 1 ? 10 : 4.5,
            })}
          >
            {row.map(({ q, serial }) => (
              <div key={`ak-${q.id}-${serial}`} className="pdf-ak-chip">
                <strong>Q{serial}:</strong>
                <span className="pdf-ak-ans">{OPTION_LABELS[q.correctIndex]}</span>
              </div>
            ))}
          </div>
        );
      });

      if (includeExplanations) {
        elements.push(
          <div
            key="sol-header"
            className="pdf-sol-header"
            {...itemProps('sol-header', { gap: 7, keepWithNext: true })}
          >
            Step-by-Step Solutions (Q1–Q{flat.length})
          </div>
        );

        for (const { q, serial } of flat) {
          const ch = CHAPTER_MAP[q.chapterId];
          const tag = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
          elements.push(
            <div
              key={`exp-${q.id}-${serial}`}
              className="pdf-ak-exp-item"
              {...itemProps('explanation', { gap: 5.5, serial })}
            >
              <span className="pdf-ak-exp-head">
                Q{serial} ({tag})
              </span>
              <span className="pdf-ak-exp-ans">Ans: {OPTION_LABELS[q.correctIndex]}</span>
              <MathText text={q.explanation} />
            </div>
          );
        }
      }
    }

    return <>{elements}</>;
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
              <strong>
                {flat.length} Questions · {markingLine}
              </strong>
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
                    {s.title || (uniqueChapterCount === 1 ? 'Single Chapter' : 'Mixed Paper')}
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
            {uniqueChapterCount > 1 && (
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={groupByChapter}
                  onChange={(e) => setGroupByChapter(e.target.checked)}
                />
                <span>Chapterwise headings</span>
              </label>
            )}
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
            {renderFlatWorksheetItems(true)}
          </div>,
          document.body
        )}

      {printPending &&
        createPortal(
          <div id="gujcet-pdf-print-root">{renderFlatWorksheetItems(false)}</div>,
          document.body
        )}
    </>
  );
};
