import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  chunkArray,
  escapePdfHtml,
  renderBlocksToPdfBlob,
  renderMathToOfflineHtml,
  savePdfCrossPlatform,
  shouldUseSingleColOptions,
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
        `<span class="head-pill" style="border-color:${s.accentColor};color:${s.accentColor}">${escapePdfHtml(s.name)}: ${s.totalCount} Qs</span>`
    )
    .join(' ');

  const bodySections = subjects
    .map((s) => {
      const chaptersHtml = s.chapters
        .map((ch) => {
          const chHeading = ch.chapterTitle
            ? `<div class="chapter-bar"><strong>${escapePdfHtml(ch.chapterTitle)}</strong><span>${ch.items.length} Q${ch.items.length === 1 ? '' : 's'}</span></div>`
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
                ? `<span class="q-meta">${tags.map((t) => escapePdfHtml(t)).join(' · ')}</span>`
                : '';
              const useTwoCol = twoColOptions && !shouldUseSingleColOptions(q.options);
              const optsHtml = q.options
                .map(
                  (opt, idx) =>
                    `<div class="opt"><span class="opt-lbl">(${OPTION_LABELS[idx]})</span> <span>${renderMathToOfflineHtml(opt)}</span></div>`
                )
                .join('');
              const noteHtml =
                includeNotes && entry.note?.trim()
                  ? `<div class="note-line"><strong>My Note:</strong> ${escapePdfHtml(entry.note.trim())}</div>`
                  : '';

              return `
                <div class="q-card">
                  <div class="q-head">
                    <span class="q-num">Q${serial}</span>
                    ${metaLine}
                  </div>
                  <div class="q-stem">${renderMathToOfflineHtml(q.question)}</div>
                  <div class="opts ${useTwoCol ? 'opts-2col' : ''}">${optsHtml}</div>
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
            <span class="subj-name" style="color:${s.accentColor}">${escapePdfHtml(s.name.toUpperCase())}</span>
            <span class="subj-count">${s.totalCount} Question${s.totalCount === 1 ? '' : 's'}</span>
          </div>
          ${chaptersHtml}
        </section>`;
    })
    .join('');

  const akRows = chunkArray(flatOrdered, 10)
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

  const answerKeyHtml = includeAnswerKey
    ? `
      <section class="answer-key-section">
        <div class="ak-banner">
          <h2 class="ak-title">Answer Key ${includeExplanations ? '&amp; Step-by-Step Solutions' : ''}</h2>
          <span class="ak-sub">All ${flatOrdered.length} Questions (Q1–Q${flatOrdered.length})</span>
        </div>
        <div class="ak-grid-wrap">${akRows}</div>
        ${
          includeExplanations
            ? `<div class="sol-header">Step-by-Step Solutions (Q1–Q${flatOrdered.length})</div>
               <div class="ak-exp-list">
                ${flatOrdered
                  .map(({ q, serial }) => {
                    const ch = CHAPTER_MAP[q.chapterId];
                    const label = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
                    return `
                      <div class="ak-exp-item">
                        <span class="ak-exp-head">Q${serial} (${escapePdfHtml(label)})</span>
                        <span class="ak-exp-ans">Ans: ${OPTION_LABELS[q.correctIndex]}</span>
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
    .subject-section { margin-bottom: 12px; }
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
    .note-line { margin-top: 5px; padding: 4px 7px; background: #fffbeb; border-left: 3px solid #f59e0b; font-size: 10.4px; color: #78350f; }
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
      <div class="sub-line">
        ${studentName ? `Student: <strong>${escapePdfHtml(studentName)}</strong> · ` : ''}Generated: ${escapePdfHtml(generatedDate)} · Total: <strong>${flatOrdered.length} Questions</strong>
      </div>
      <div class="pill-row">${subjectSummaryHtml}</div>
    </div>
    <div class="brand-badge"><strong>GUJCET 2027 Pro</strong><br/>Correction Practice Sheet</div>
  </header>
  ${bodySections}
  ${answerKeyHtml}
</body>
</html>`;
}

function buildSmartFilename(
  selectedSubjects: SubjectId[],
  selectedChapterIds: string[],
  availableChapters: Array<{ chapterId: string; subject: SubjectId; chapterNumber: number }>,
  ext: 'pdf' | 'html'
): string {
  const dateStr = new Date().toISOString().slice(0, 10);
  if (selectedChapterIds.length === 1) {
    const ch = availableChapters.find((c) => c.chapterId === selectedChapterIds[0]);
    if (ch) {
      return `GUJCET-${SUBJECT_META[ch.subject].shortName}-Ch${ch.chapterNumber}-Doubts-${dateStr}.${ext}`;
    }
  }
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
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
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

  const availableChapters = useMemo(() => {
    const map = new Map<
      string,
      { chapterId: string; subject: SubjectId; chapterNumber: number; title: string; count: number }
    >();
    for (const item of subjectFilteredItems) {
      const chId = item.q.chapterId;
      const existing = map.get(chId);
      if (existing) {
        existing.count++;
      } else {
        const ch = CHAPTER_MAP[chId];
        map.set(chId, {
          chapterId: chId,
          subject: item.q.subject,
          chapterNumber: ch?.number ?? 999,
          title: ch ? `Ch ${ch.number}: ${ch.shortTitle || ch.title}` : chId,
          count: 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => {
      const sDiff = SUBJECT_ORDER.indexOf(a.subject) - SUBJECT_ORDER.indexOf(b.subject);
      if (sDiff !== 0) return sDiff;
      return a.chapterNumber - b.chapterNumber || a.chapterId.localeCompare(b.chapterId);
    });
  }, [subjectFilteredItems]);

  // Keep selected chapters synced cleanly whenever modal opens, scope changes, or subject filter changes
  useEffect(() => {
    if (!open) return;
    setSelectedChapterIds(availableChapters.map((c) => c.chapterId));
  }, [open, scope, availableChapters]);

  const chapterFilteredItems = useMemo(() => {
    const set = new Set(selectedChapterIds);
    return subjectFilteredItems.filter((item) => set.has(item.q.chapterId));
  }, [subjectFilteredItems, selectedChapterIds]);

  const { subjects, flatOrdered } = useMemo(
    () => buildGroupedData(chapterFilteredItems, groupChapterwise),
    [chapterFilteredItems, groupChapterwise]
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

  const resolvedTitle = sheetTitle.trim() || 'GUJCET 2027 — Correction Notebook Practice Sheet';

  const toggleSubject = (subj: SubjectId) => {
    setSaveNotice(null);
    setSelectedSubjects((prev) =>
      prev.includes(subj) ? prev.filter((s) => s !== subj) : [...prev, subj]
    );
  };

  const handleSelectAllSubjects = () => {
    setSaveNotice(null);
    setSelectedSubjects(['physics', 'chemistry', 'mathematics']);
  };

  const toggleChapter = (chapterId: string) => {
    setSaveNotice(null);
    setSelectedChapterIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleSelectAllChapters = () => {
    setSaveNotice(null);
    setSelectedChapterIds(availableChapters.map((c) => c.chapterId));
  };

  const handleClearChapters = () => {
    setSaveNotice(null);
    setSelectedChapterIds([]);
  };

  const handleDirectDownloadPdf = async () => {
    if (flatOrdered.length === 0 || isGeneratingPdf) return;
    setSaveNotice(null);
    setIsGeneratingPdf(true);
    const filename = buildSmartFilename(
      selectedSubjects,
      selectedChapterIds,
      availableChapters,
      'pdf'
    );

    // Fast path on PC Electron (.exe): instant pure-vector PDF via Chromium printToPDF
    if (window.electronPdf?.printHtmlWithDialog) {
      setProgressText('Opening Save As…');
      try {
        const html = buildStandaloneHtml({
          title: resolvedTitle,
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
        // Fall through cleanly to deterministic A4 page packer
      }
    }

    setPdfStageMounted(true);
    setProgressText('Preparing crisp A4 pages…');

    try {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const stageEl = stageRef.current;
      if (!stageEl) {
        throw new Error('Could not prepare PDF export stage.');
      }

      const blob = await renderBlocksToPdfBlob(stageEl, {
        headerTitle: resolvedTitle,
        footerLabel: `GUJCET 2027 Pro · Correction Notebook (${flatOrdered.length} Qs)`,
        onProgress: (lbl) => setProgressText(lbl),
        verifyCounts: {
          expectedQuestions: flatOrdered.length,
          expectedAnswerKey: includeAnswerKey ? flatOrdered.length : 0,
          expectedExplanations: includeAnswerKey && includeExplanations ? flatOrdered.length : 0,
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
    if (flatOrdered.length === 0) return;
    const html = buildStandaloneHtml({
      title: resolvedTitle,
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
    a.download = buildSmartFilename(
      selectedSubjects,
      selectedChapterIds,
      availableChapters,
      'html'
    );
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    setSaveNotice({ ok: true, text: 'Offline HTML sheet downloaded!' });
  };

  /**
   * Emits a FLAT sequence of direct `[data-pdf-item]` elements strictly in reading order
   * so every subject header, chapter header, question Q1..QN, Answer Key row, and solution
   * packs cleanly onto fixed A4 pages with ZERO clipping, reordering, or skipped items.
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

    const akRows = chunkArray(flatOrdered, 10);
    const elements: React.ReactNode[] = [];

    elements.push(
      <header key="sheet-header" className="pdf-sheet-header" {...itemProps('header', { gap: 10 })}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h1>{resolvedTitle}</h1>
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
        <div className="pdf-brand-badge">
          <strong>GUJCET 2027 Pro</strong>
          <br />
          Correction Practice Sheet
        </div>
      </header>
    );

    for (const s of subjects) {
      elements.push(
        <div
          key={`subj-${s.subject}`}
          className="pdf-subject-bar"
          style={{ borderLeftColor: s.accentColor }}
          {...itemProps('subject-bar', { gap: 6, keepWithNext: true })}
        >
          <span className="pdf-subj-name" style={{ color: s.accentColor }}>
            {s.name.toUpperCase()}
          </span>
          <span className="pdf-subj-count">
            {s.totalCount} Question{s.totalCount === 1 ? '' : 's'}
          </span>
        </div>
      );

      for (const ch of s.chapters) {
        if (ch.chapterTitle) {
          elements.push(
            <div
              key={`ch-${s.subject}-${ch.chapterId}`}
              className="pdf-chapter-bar"
              {...itemProps('chapter-bar', { gap: 5, keepWithNext: true })}
            >
              <strong>{ch.chapterTitle}</strong>
              <span>
                {ch.items.length} Q{ch.items.length === 1 ? '' : 's'}
              </span>
            </div>
          );
        }

        for (const { entry, q, serial } of ch.items) {
          const tags: string[] = [];
          if (includeTags) {
            tags.push(q.difficulty);
            if (q.topic) tags.push(q.topic);
            tags.push(q.id);
          }
          if (includeNotes && entry.wrongCount > 0) {
            tags.push(`Missed ${entry.wrongCount}×`);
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
                {q.options.map((opt, idx) => (
                  <div key={idx} className="pdf-opt">
                    <span className="pdf-opt-label">({OPTION_LABELS[idx]})</span>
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
        }
      }
    }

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
            Complete Key · Q1–Q{flatOrdered.length} ({flatOrdered.length} Qs)
          </span>
        </div>
      );

      akRows.forEach((row, rIdx) => {
        elements.push(
          <div
            key={`ak-row-${rIdx}`}
            className="pdf-ak-row"
            {...itemProps('ak-row', { gap: rIdx === akRows.length - 1 ? 10 : 4.5 })}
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
            Step-by-Step Solutions (Q1–Q{flatOrdered.length})
          </div>
        );

        for (const { q, serial } of flatOrdered) {
          const ch = CHAPTER_MAP[q.chapterId];
          const label = `${SUBJECT_META[q.subject].shortName}${ch ? ` Ch ${ch.number}` : ''}`;
          elements.push(
            <div
              key={`exp-${q.id}-${serial}`}
              className="pdf-ak-exp-item"
              {...itemProps('explanation', { gap: 5.5, serial })}
            >
              <span className="pdf-ak-exp-head">
                Q{serial} ({label})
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
              <h3>Generate Correction Notebook PDF</h3>
            </div>
            <button className="icon-btn" onClick={onClose} aria-label="Close modal">
              <X size={16} />
            </button>
          </div>

          <p className="modal-desc">
            Select which subjects to include. <strong>Download PDF</strong> saves directly to your
            phone’s <strong>Downloads</strong> folder on Android and asks{' '}
            <strong>where to save</strong> on PC.
          </p>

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
                        ? {
                            borderColor: meta.accentColor,
                            backgroundColor: meta.softBg,
                            color: meta.accentColor,
                          }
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

          {availableChapters.length > 0 && (
            <div className="pdf-subject-picker">
              <div className="pdf-preview-head">
                <strong>
                  Select Chapters ({selectedChapterIds.length}/{availableChapters.length})
                </strong>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {selectedChapterIds.length < availableChapters.length && (
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={handleSelectAllChapters}
                    >
                      Select All
                    </button>
                  )}
                  {selectedChapterIds.length > 0 && (
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={handleClearChapters}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              <div className="pdf-chapter-chips">
                {availableChapters.map((ch) => {
                  const meta = SUBJECT_META[ch.subject];
                  const active = selectedChapterIds.includes(ch.chapterId);
                  return (
                    <button
                      key={ch.chapterId}
                      type="button"
                      className={`pdf-ch-toggle ${active ? 'active' : ''}`}
                      style={
                        active
                          ? {
                              borderColor: meta.accentColor,
                              backgroundColor: meta.softBg,
                              color: meta.accentColor,
                            }
                          : undefined
                      }
                      onClick={() => toggleChapter(ch.chapterId)}
                    >
                      <span className="pdf-check-dot">
                        {active && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="pdf-ch-subj">{meta.shortName}</span>
                      <span>{ch.title}</span>
                      <strong>({ch.count})</strong>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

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
                  <div
                    key={s.subject}
                    className="pdf-subj-pill"
                    style={{ borderColor: s.accentColor }}
                  >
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
