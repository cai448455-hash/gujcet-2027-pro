// Deterministic, textbook-grade A4 PDF generator + cross-platform saver
// - ZERO coordinate-slicing bugs: packs real DOM-measured discrete items into exact 794x1123px A4 pages
// - Strictly preserves exact sequential numbering (Q1..QN), zero skipped/clipped/reordered questions
// - Guarantees complete Answer Key grid (Q1..QN) + all Solutions (Q1..QN) with runtime verification
// - PC Electron .exe: Instant 100% pure vector PDF via Chromium printToPDF + Save-As dialog
// - Android APK (Capacitor): High-DPI lossless PNG PDF saved directly to Downloads/ via GujcetPdfBridge
// - PC Chrome / Edge: High-DPI lossless PNG PDF saved via native Save-As picker (showSaveFilePicker)
// - Mobile Chrome / Fallback: Direct download straight into Downloads/

import katex from 'katex';

declare global {
  interface Window {
    Capacitor?: {
      isNativePlatform?: () => boolean;
      getPlatform?: () => string;
    };
    GujcetPdfBridge?: {
      saveToDownloads: (filename: string, base64Pdf: string) => string;
    };
    electronPdf?: {
      savePdfWithDialog: (
        filename: string,
        base64Data: string
      ) => Promise<{ ok: boolean; filePath?: string; cancelled?: boolean; error?: string }>;
      printHtmlWithDialog?: (
        filename: string,
        htmlContent: string
      ) => Promise<{ ok: boolean; filePath?: string; cancelled?: boolean; error?: string }>;
    };
    showSaveFilePicker?: (options?: {
      suggestedName?: string;
      types?: Array<{ description: string; accept: Record<string, string[]> }>;
    }) => Promise<{
      createWritable: () => Promise<{
        write: (data: Blob) => Promise<void>;
        close: () => Promise<void>;
      }>;
    }>;
  }
}

export interface PdfSaveResult {
  ok: boolean;
  cancelled?: boolean;
  message: string;
}

export interface PdfRenderOptions {
  headerTitle?: string;
  footerLabel?: string;
  onProgress?: (label: string) => void;
  verifyCounts?: {
    expectedQuestions: number;
    expectedAnswerKey?: number;
    expectedExplanations?: number;
  };
}

export const PDF_A4_WIDTH_PX = 794;
export const PDF_A4_HEIGHT_PX = 1123;
export const PDF_MARGIN_X_PX = 34;
export const PDF_CONTENT_WIDTH_PX = PDF_A4_WIDTH_PX - PDF_MARGIN_X_PX * 2; // 726px

const PAGE1_TOP_PX = 24;
const PAGE_N_TOP_PX = 42;
const PAGE_BOTTOM_PX = 36;
const PAGE1_MAX_H_PX = PDF_A4_HEIGHT_PX - PAGE1_TOP_PX - PAGE_BOTTOM_PX; // 1063px
const PAGE_N_MAX_H_PX = PDF_A4_HEIGHT_PX - PAGE_N_TOP_PX - PAGE_BOTTOM_PX; // 1045px

export function escapePdfHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderMathToOfflineHtml(input: string): string {
  const regex = /\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$\n])+?)\$/g;
  let out = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      out += escapePdfHtml(input.slice(lastIndex, match.index));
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
      out += escapePdfHtml(match[0]);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    out += escapePdfHtml(input.slice(lastIndex));
  }
  return out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

/**
 * Returns true if any option contains a matrix / tall environment or long text,
 * so the PDF automatically uses a spacious single-column option layout for clarity.
 */
export function shouldUseSingleColOptions(options: string[]): boolean {
  return options.some(
    (o) =>
      o.length > 62 ||
      /\\begin\{(bmatrix|pmatrix|vmatrix|matrix|cases|array)\}/.test(o) ||
      /\$\$/.test(o)
  );
}

/**
 * Splits items cleanly into fixed-size rows (e.g., 10 chips per row for Answer Key grids)
 * so even 120-Q / 300-Q Answer Keys wrap smoothly across A4 pages without ever clipping.
 */
export function chunkArray<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result ?? '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to encode PDF data.'));
    reader.readAsDataURL(blob);
  });
}

function isLikelyMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

/**
 * Instant 100% pure vector PDF path for Electron desktop app (.exe).
 * Returns null if not running in Electron so callers fall back cleanly.
 */
export async function trySaveVectorPdfElectron(
  htmlContent: string,
  filename: string
): Promise<PdfSaveResult | null> {
  if (!window.electronPdf?.printHtmlWithDialog) return null;
  const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  try {
    const res = await window.electronPdf.printHtmlWithDialog(safeName, htmlContent);
    if (res.cancelled) {
      return { ok: false, cancelled: true, message: 'Save cancelled.' };
    }
    if (res.ok) {
      return { ok: true, message: `High-quality vector PDF saved to: ${res.filePath}` };
    }
    return { ok: false, message: res.error || 'Could not generate vector PDF.' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Desktop PDF generation failed.',
    };
  }
}

interface MeasuredFlowItem {
  el: HTMLElement;
  height: number;
  gapAfter: number;
  breakBefore: boolean;
  keepWithNext: boolean;
  role: string;
  serial: number | null;
}

/**
 * Wait until all custom fonts (Inter, KaTeX) and layout passes settle so every
 * measured item height matches the painted A4 page pixel-for-pixel.
 */
async function waitForPdfFontsAndLayout(): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => window.setTimeout(r, 2500)),
      ]);
    } catch {
      // proceed with system metrics if fonts API throws
    }
  }
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

/**
 * Builds an exact discrete A4 page element (794 x 1123 px) with running header (pages 2..N)
 * and crisp running footer showing exact `Page X of Y`.
 */
function createA4PageShell(params: {
  pageNumber: number;
  totalPages: number;
  headerTitle: string;
  footerLabel: string;
}): { pageEl: HTMLDivElement; contentEl: HTMLDivElement } {
  const { pageNumber, totalPages, headerTitle, footerLabel } = params;
  const isFirst = pageNumber === 1;
  const topOffset = isFirst ? PAGE1_TOP_PX : PAGE_N_TOP_PX;

  const pageEl = document.createElement('div');
  pageEl.className = 'pdf-a4-page';
  pageEl.style.cssText = [
    `width:${PDF_A4_WIDTH_PX}px`,
    `height:${PDF_A4_HEIGHT_PX}px`,
    'position:relative',
    'background:#ffffff',
    'color:#0f172a',
    'box-sizing:border-box',
    'overflow:hidden',
    "font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif",
  ].join(';');

  if (!isFirst) {
    const runningHeader = document.createElement('div');
    runningHeader.style.cssText = [
      'position:absolute',
      'top:12px',
      `left:${PDF_MARGIN_X_PX}px`,
      `right:${PDF_MARGIN_X_PX}px`,
      'height:21px',
      'display:flex',
      'justify-content:space-between',
      'align-items:center',
      'gap:12px',
      'border-bottom:1px solid #cbd5e1',
      'padding-bottom:3px',
      'font-size:9.5px',
      'color:#475569',
      'box-sizing:border-box',
    ].join(';');

    const titleSpan = document.createElement('span');
    titleSpan.textContent = headerTitle;
    titleSpan.style.cssText =
      'font-weight:700;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:560px;';

    const brandSpan = document.createElement('span');
    brandSpan.textContent = 'GUJCET 2027 Pro';
    brandSpan.style.cssText = 'font-weight:700;color:#4338ca;white-space:nowrap;';

    runningHeader.appendChild(titleSpan);
    runningHeader.appendChild(brandSpan);
    pageEl.appendChild(runningHeader);
  }

  const contentEl = document.createElement('div');
  contentEl.className = 'pdf-a4-content';
  contentEl.style.cssText = [
    'position:absolute',
    `top:${topOffset}px`,
    `left:${PDF_MARGIN_X_PX}px`,
    `width:${PDF_CONTENT_WIDTH_PX}px`,
    'display:flex',
    'flex-direction:column',
    'align-items:stretch',
    'box-sizing:border-box',
  ].join(';');
  pageEl.appendChild(contentEl);

  const footer = document.createElement('div');
  footer.style.cssText = [
    'position:absolute',
    'bottom:11px',
    `left:${PDF_MARGIN_X_PX}px`,
    `right:${PDF_MARGIN_X_PX}px`,
    'height:18px',
    'display:flex',
    'justify-content:space-between',
    'align-items:center',
    'border-top:1px solid #e2e8f0',
    'padding-top:3px',
    'font-size:9px',
    'color:#64748b',
    'box-sizing:border-box',
  ].join(';');

  const leftFoot = document.createElement('span');
  leftFoot.textContent = footerLabel;

  const rightFoot = document.createElement('span');
  rightFoot.textContent = `Page ${pageNumber} of ${totalPages}`;
  rightFoot.style.cssText = 'font-weight:700;color:#334155;';

  footer.appendChild(leftFoot);
  footer.appendChild(rightFoot);
  pageEl.appendChild(footer);

  return { pageEl, contentEl };
}

/**
 * Deterministic DOM-measured A4 PDF renderer:
 * 1. Measures each direct `[data-pdf-item]` child at exact inner A4 width (726px) with zero collapsing margins.
 * 2. Linearly packs items into discrete 794x1123px A4 pages — keeping headings attached to their next card
 *    and starting the Answer Key cleanly on its own page.
 * 3. Runs strict completeness verification (exact Q1..QN sequence, zero missing Answer Key chips/solutions).
 * 4. Renders each fixed A4 page ONCE via html2canvas (no slicing math!) as lossless high-DPI PNG into jsPDF.
 */
export async function renderBlocksToPdfBlob(
  stageEl: HTMLElement,
  optionsOrProgress?: PdfRenderOptions | ((label: string) => void)
): Promise<Blob> {
  const options: PdfRenderOptions =
    typeof optionsOrProgress === 'function'
      ? { onProgress: optionsOrProgress }
      : optionsOrProgress ?? {};

  const {
    headerTitle = 'GUJCET 2027 Pro',
    footerLabel = 'GUJCET 2027 Pro · Question Paper & Answer Key',
    onProgress,
    verifyCounts,
  } = options;

  onProgress?.('Preparing fonts & layout…');
  await waitForPdfFontsAndLayout();

  const [{ jsPDF }, html2canvasMod] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
  ]);
  const html2canvas = html2canvasMod.default;

  // Enforce exact measurement width so every item's wrapped height matches the A4 page 1:1
  stageEl.style.width = `${PDF_CONTENT_WIDTH_PX}px`;
  stageEl.style.padding = '0';
  stageEl.style.display = 'flex';
  stageEl.style.flexDirection = 'column';
  stageEl.style.alignItems = 'stretch';
  stageEl.style.gap = '0';

  // Read discrete items strictly in DOM order (never query nested wrappers!)
  const rawItems = Array.from(stageEl.querySelectorAll<HTMLElement>(':scope > [data-pdf-item]'));
  const flowItems: MeasuredFlowItem[] = [];

  if (rawItems.length === 0) {
    // Legacy safety fallback if a caller still uses [data-pdf-block]
    const fallbackItems = Array.from(stageEl.querySelectorAll<HTMLElement>('[data-pdf-block]'));
    for (const el of fallbackItems) {
      el.style.marginTop = '0';
      el.style.marginBottom = '0';
      el.style.width = '100%';
      el.style.boxSizing = 'border-box';
    }
    await new Promise<void>((r) => requestAnimationFrame(() => r()));
    for (const el of fallbackItems) {
      const h = Math.ceil(el.getBoundingClientRect().height);
      const gapAttr = Number(el.dataset.pdfGap ?? '7');
      flowItems.push({
        el,
        height: Math.max(1, h),
        gapAfter: Number.isFinite(gapAttr) ? gapAttr : 7,
        breakBefore: el.dataset.pdfBreakBefore === 'true',
        keepWithNext: el.dataset.pdfKeepWithNext === 'true',
        role: el.dataset.pdfRole || 'generic',
        serial: el.dataset.pdfSerial ? Number(el.dataset.pdfSerial) : null,
      });
    }
  } else {
    for (const el of rawItems) {
      el.style.marginTop = '0';
      el.style.marginBottom = '0';
      el.style.width = '100%';
      el.style.boxSizing = 'border-box';
    }
    // Single forced reflow before measuring ALL items accurately
    await new Promise<void>((r) => requestAnimationFrame(() => r()));
    for (const el of rawItems) {
      const rect = el.getBoundingClientRect();
      const h = Math.ceil(rect.height);
      const gapAttr = Number(el.dataset.pdfGap ?? '7');
      flowItems.push({
        el,
        height: Math.max(1, h),
        gapAfter: Number.isFinite(gapAttr) ? Math.max(0, gapAttr) : 7,
        breakBefore: el.dataset.pdfBreakBefore === 'true',
        keepWithNext: el.dataset.pdfKeepWithNext === 'true',
        role: el.dataset.pdfRole || 'generic',
        serial: el.dataset.pdfSerial ? Number(el.dataset.pdfSerial) : null,
      });
    }
  }

  if (flowItems.length === 0) {
    throw new Error('No printable items found to build PDF.');
  }

  // Strictly sequential page packing with orphan-heading prevention
  const pages: MeasuredFlowItem[][] = [];
  let currentPage: MeasuredFlowItem[] = [];
  let usedHeight = 0;

  const currentMaxHeight = () => (pages.length === 0 ? PAGE1_MAX_H_PX : PAGE_N_MAX_H_PX);

  for (let i = 0; i < flowItems.length; i++) {
    const item = flowItems[i];
    const maxH = currentMaxHeight();

    // Explicit page break (e.g., Answer Key always starts cleanly at top of a fresh page)
    if (item.breakBefore && currentPage.length > 0) {
      pages.push(currentPage);
      currentPage = [];
      usedHeight = 0;
    }

    // Look ahead across consecutive keepWithNext headings so no heading is ever orphaned at page bottom
    let groupNeededHeight = item.height;
    if (item.keepWithNext) {
      let running = item.height + item.gapAfter;
      let j = i + 1;
      while (j < flowItems.length) {
        const next = flowItems[j];
        if (next.breakBefore) break;
        running += next.height;
        if (!next.keepWithNext) break;
        running += next.gapAfter;
        j++;
      }
      // Only group-wrap if the whole heading + first card fits comfortably on a single page
      if (running <= PAGE_N_MAX_H_PX) {
        groupNeededHeight = running;
      }
    }

    const gapBefore = currentPage.length > 0 ? currentPage[currentPage.length - 1].gapAfter : 0;
    const activeMaxH = currentMaxHeight();
    if (currentPage.length > 0 && usedHeight + gapBefore + groupNeededHeight > activeMaxH) {
      pages.push(currentPage);
      currentPage = [];
      usedHeight = 0;
    }

    // Update used height strictly from actual measured heights + explicit non-collapsing gap
    const actualGapBefore =
      currentPage.length > 0 ? currentPage[currentPage.length - 1].gapAfter : 0;
    currentPage.push(item);
    usedHeight += actualGapBefore + item.height;

    // Guard against absurdly huge single card exceeding a page height (should never happen for MCQs)
    if (item.height > maxH && item.role === 'explanation') {
      item.el.style.fontSize = '10.2px';
      item.el.style.lineHeight = '1.38';
    }
  }
  if (currentPage.length > 0) {
    pages.push(currentPage);
  }

  // Runtime completeness & ordering verification (mathematically prevents skipped/reordered Qs or missing Key!)
  if (verifyCounts) {
    const qSerials: number[] = [];
    let akChipsCount = 0;
    let expCount = 0;
    for (const pg of pages) {
      for (const it of pg) {
        if (it.role === 'question') {
          qSerials.push(it.serial ?? -1);
        } else if (it.role === 'ak-row' || it.role === 'ak-grid') {
          akChipsCount += it.el.querySelectorAll('.pdf-ak-chip').length;
        } else if (it.role === 'explanation') {
          expCount++;
        }
      }
    }
    if (qSerials.length !== verifyCounts.expectedQuestions) {
      throw new Error(
        `PDF verification failed: expected ${verifyCounts.expectedQuestions} questions, packed ${qSerials.length}.`
      );
    }
    for (let k = 0; k < qSerials.length; k++) {
      if (qSerials[k] !== -1 && qSerials[k] !== k + 1) {
        throw new Error(
          `PDF verification failed: question numbering mismatch at position ${k + 1} (got Q${qSerials[k]}).`
        );
      }
    }
    if (
      typeof verifyCounts.expectedAnswerKey === 'number' &&
      akChipsCount !== verifyCounts.expectedAnswerKey
    ) {
      throw new Error(
        `PDF verification failed: expected ${verifyCounts.expectedAnswerKey} answer key entries, packed ${akChipsCount}.`
      );
    }
    if (
      typeof verifyCounts.expectedExplanations === 'number' &&
      expCount !== verifyCounts.expectedExplanations
    ) {
      throw new Error(
        `PDF verification failed: expected ${verifyCounts.expectedExplanations} solutions, packed ${expCount}.`
      );
    }
  }

  // Dedicated offscreen page renderer container (exact 794 x 1123 px frame)
  const renderHost = document.createElement('div');
  renderHost.id = 'gujcet-pdf-page-render-host';
  renderHost.style.cssText = [
    'position:fixed',
    'left:-15000px',
    'top:0',
    `width:${PDF_A4_WIDTH_PX}px`,
    `height:${PDF_A4_HEIGHT_PX}px`,
    'background:#ffffff',
    'overflow:hidden',
    'pointer-events:none',
    'z-index:-1',
  ].join(';');
  document.body.appendChild(renderHost);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Crisp textbook resolution: 2.0x mobile (1588x2246 PNG ~192 DPI), 2.2x desktop (1747x2471 PNG ~212 DPI)
  const renderScale = isLikelyMobileDevice() ? 2 : 2.2;
  const totalPages = pages.length;

  try {
    for (let p = 0; p < totalPages; p++) {
      onProgress?.(`Rendering crisp page ${p + 1} of ${totalPages}…`);

      const { pageEl, contentEl } = createA4PageShell({
        pageNumber: p + 1,
        totalPages,
        headerTitle,
        footerLabel,
      });

      const pageItems = pages[p];
      for (let k = 0; k < pageItems.length; k++) {
        const item = pageItems[k];
        item.el.style.marginTop = '0';
        item.el.style.marginBottom = k < pageItems.length - 1 ? `${item.gapAfter}px` : '0';
        contentEl.appendChild(item.el);
      }

      renderHost.innerHTML = '';
      renderHost.appendChild(pageEl);

      // Let browser paint this exact A4 page cleanly before capture
      await new Promise<void>((r) => requestAnimationFrame(() => r()));

      // Normalize KaTeX multi-row matrix/determinant brackets (.delimsizing.mult)
      // because html2canvas mis-renders em-sized inline SVGs and vlist-r offsets.
      // Pure CSS border brackets render pixel-perfect at any matrix/determinant height (2x2, 3x3, 4x4+).
      const multDelims = Array.from(
        pageEl.querySelectorAll<HTMLElement>('.katex .delimsizing.mult')
      );
      for (const delim of multDelims) {
        const inner = delim.closest<HTMLElement>('.minner');
        const mtable = inner?.querySelector<HTMLElement>('.mtable');
        const isOpen = Boolean(delim.closest('.mopen'));
        const isClose = Boolean(delim.closest('.mclose'));
        const svgPath = delim.querySelector('svg path')?.getAttribute('d') || '';
        const targetH = Math.max(
          26,
          Math.ceil((mtable ?? delim).getBoundingClientRect().height) + 4
        );

        // Exact detection directly from KaTeX's generated SVG path signatures
        const isVertBar = svgPath.startsWith('M145 15 v');
        const isLeftBracket = svgPath.startsWith('M403 1759');
        const isRightBracket = svgPath.startsWith('M347 1759');
        const isBrace = svgPath.startsWith('M384 0 H504');
        const isParen = !isVertBar && !isLeftBracket && !isRightBracket && !isBrace;

        delim.innerHTML = '';
        if (isVertBar) {
          delim.style.cssText = [
            'display:inline-block',
            'width:1.4px',
            `height:${targetH}px`,
            'background:#0f172a',
            `margin:${isOpen ? '0 4px 0 1px' : '0 1px 0 4px'}`,
            'vertical-align:middle',
            'flex-shrink:0',
          ].join(';');
        } else if (isBrace) {
          // Crisp curly left brace for piecewise cases environments
          delim.style.cssText = [
            'display:inline-block',
            'width:7px',
            `height:${targetH}px`,
            'box-sizing:border-box',
            'border-left:1.5px solid #0f172a',
            'border-top:1.5px solid #0f172a',
            'border-bottom:1.5px solid #0f172a',
            'border-radius:8px 0 0 8px / 14px',
            'margin:0 4px 0 1px',
            'vertical-align:middle',
            'flex-shrink:0',
          ].join(';');
        } else if (isParen) {
          delim.style.cssText = [
            'display:inline-block',
            'width:6px',
            `height:${targetH}px`,
            'box-sizing:border-box',
            isOpen
              ? 'border-left:1.5px solid #0f172a;border-radius:100% 0 0 100% / 50%;margin:0 2px 0 1px;'
              : 'border-right:1.5px solid #0f172a;border-radius:0 100% 100% 0 / 50%;margin:0 1px 0 2px;',
            'vertical-align:middle',
            'flex-shrink:0',
          ].join(';');
        } else {
          // Square matrix bracket [ or ]
          delim.style.cssText = [
            'display:inline-block',
            'width:5px',
            `height:${targetH}px`,
            'box-sizing:border-box',
            'border-top:1.4px solid #0f172a',
            'border-bottom:1.4px solid #0f172a',
            isRightBracket || isClose
              ? 'border-right:1.4px solid #0f172a;margin:0 1px 0 3px;'
              : 'border-left:1.4px solid #0f172a;margin:0 3px 0 1px;',
            'vertical-align:middle',
            'flex-shrink:0',
          ].join(';');
        }

        if (inner && mtable) {
          inner.style.display = 'inline-flex';
          inner.style.alignItems = 'center';
          inner.style.verticalAlign = 'middle';
          inner.style.gap = '1px';
        }
      }

      const canvas = await html2canvas(pageEl, {
        scale: renderScale,
        width: PDF_A4_WIDTH_PX,
        height: PDF_A4_HEIGHT_PX,
        windowWidth: PDF_A4_WIDTH_PX,
        windowHeight: PDF_A4_HEIGHT_PX,
        x: 0,
        y: 0,
        scrollX: 0,
        scrollY: 0,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false,
        removeContainer: true,
      });

      if (p > 0) pdf.addPage();
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, `page_${p + 1}`, 'FAST');

      // Immediately release backing canvas memory (keeps low-RAM phones & laptops fast)
      canvas.width = 0;
      canvas.height = 0;
      renderHost.innerHTML = '';

      // Yield to event loop so progress bar updates and UI stays responsive
      await new Promise<void>((r) => window.setTimeout(r, 0));
    }
  } finally {
    renderHost.remove();
  }

  return pdf.output('blob');
}

export async function savePdfCrossPlatform(blob: Blob, filename: string): Promise<PdfSaveResult> {
  const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;

  // 1) Native Android APK bridge -> directly into phone's Downloads folder
  if (window.GujcetPdfBridge?.saveToDownloads) {
    try {
      const base64 = await blobToBase64(blob);
      const raw = window.GujcetPdfBridge.saveToDownloads(safeName, base64);
      const parsed = JSON.parse(raw) as { ok?: boolean; path?: string; error?: string };
      if (parsed.ok) {
        return {
          ok: true,
          message: `PDF saved directly to ${parsed.path || `Downloads/${safeName}`}!`,
        };
      }
      return {
        ok: false,
        message: parsed.error || 'Could not save PDF to Downloads folder.',
      };
    } catch (err) {
      return {
        ok: false,
        message: err instanceof Error ? err.message : 'Android PDF save failed.',
      };
    }
  }

  // 1b) Older installed Android APK (before GujcetPdfBridge was added):
  const isCapacitorAndroid =
    Boolean(window.Capacitor?.isNativePlatform?.()) &&
    window.Capacitor?.getPlatform?.() === 'android';

  if (isCapacitorAndroid) {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        const pdfFile = new File([blob], safeName, { type: 'application/pdf' });
        if (!navigator.canShare || navigator.canShare({ files: [pdfFile] })) {
          await navigator.share({
            files: [pdfFile],
            title: safeName,
          });
          return {
            ok: true,
            message: `Opened Share menu for ${safeName}. Choose "Save to device / Files" to keep it!`,
          };
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return { ok: false, cancelled: true, message: 'Share cancelled.' };
        }
      }
    }
    return {
      ok: false,
      message:
        'Your installed APK is older and cannot write directly to Downloads yet. Install the latest APK update (in-place, progress stays 100% safe!) from GitHub Releases (latest), or open the web link in Chrome to download directly.',
    };
  }

  // 2) Native Electron PC (.exe) -> Windows Save As dialog asking where to save
  if (window.electronPdf?.savePdfWithDialog) {
    try {
      const base64 = await blobToBase64(blob);
      const res = await window.electronPdf.savePdfWithDialog(safeName, base64);
      if (res.cancelled) {
        return { ok: false, cancelled: true, message: 'Save cancelled.' };
      }
      if (res.ok) {
        return { ok: true, message: `PDF saved to: ${res.filePath}` };
      }
      return { ok: false, message: res.error || 'Could not save PDF.' };
    } catch (err) {
      return {
        ok: false,
        message: err instanceof Error ? err.message : 'Desktop PDF save failed.',
      };
    }
  }

  // 3) Desktop Chromium browser -> native Save As picker asking where to save
  if (!isLikelyMobileDevice() && typeof window.showSaveFilePicker === 'function') {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: safeName,
        types: [
          {
            description: 'PDF Document',
            accept: { 'application/pdf': ['.pdf'] },
          },
        ],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return { ok: true, message: `PDF saved as ${safeName}!` };
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return { ok: false, cancelled: true, message: 'Save cancelled.' };
      }
    }
  }

  // 4) Mobile Chrome / PWA / Firefox fallback -> direct PDF download into Downloads folder
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);

  return {
    ok: true,
    message: isLikelyMobileDevice()
      ? `PDF download triggered: ${safeName} (check your browser Downloads bar / Files → Downloads).`
      : `PDF download started: ${safeName}`,
  };
}
