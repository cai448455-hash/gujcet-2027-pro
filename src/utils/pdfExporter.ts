// Lazy-loaded real A4 PDF generator + cross-platform saver
// - Android APK (Capacitor): Saves directly into phone's Downloads folder via GujcetPdfBridge
// - PC Electron .exe: Opens native Save As dialog via electronPdf.savePdfWithDialog
// - PC Chrome / Edge: Opens native Save As dialog via showSaveFilePicker
// - Mobile Chrome / Fallback: Triggers direct <a download="*.pdf"> into Downloads folder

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

export async function renderBlocksToPdfBlob(
  stageEl: HTMLElement,
  onProgress?: (label: string) => void
): Promise<Blob> {
  onProgress?.('Loading PDF engine…');
  const [{ jsPDF }, html2canvasMod] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
  ]);
  const html2canvas = html2canvasMod.default;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 10;
  const marginTop = 10;
  const marginBottom = 12;
  const contentWidthMm = pageWidth - marginX * 2;
  const maxPageY = pageHeight - marginBottom;

  const blocks = Array.from(stageEl.querySelectorAll<HTMLElement>('[data-pdf-block]'));
  const totalBlocks = Math.max(1, blocks.length);

  let cursorY = marginTop;
  let hasDrawnAnyOnPage = false;

  // Keep canvas scale crisp without blowing up memory on low-end Android phones
  const renderScale = isLikelyMobileDevice() ? 1.6 : 2;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (i === 0 || i % 3 === 0 || i === blocks.length - 1) {
      onProgress?.(`Rendering PDF (${i + 1}/${totalBlocks})…`);
    }

    const forceBreak = block.dataset.pdfBreakBefore === 'true';
    if (forceBreak && hasDrawnAnyOnPage) {
      pdf.addPage();
      cursorY = marginTop;
      hasDrawnAnyOnPage = false;
    }

    const canvas = await html2canvas(block, {
      scale: renderScale,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
      windowWidth: 794,
    });

    const imgWidthMm = contentWidthMm;
    const imgHeightMm = (canvas.height * imgWidthMm) / canvas.width;
    const gapMm = block.dataset.pdfGap ? Number(block.dataset.pdfGap) : 2.2;

    // Avoid orphaned section headings at bottom of a page
    const minNeededMm =
      block.dataset.pdfKeepWithNext === 'true' ? imgHeightMm + 28 : imgHeightMm;

    if (hasDrawnAnyOnPage && cursorY + minNeededMm > maxPageY) {
      pdf.addPage();
      cursorY = marginTop;
      hasDrawnAnyOnPage = false;
    }

    // If a single block is taller than one full A4 page, slice it across pages safely
    if (imgHeightMm > maxPageY - marginTop) {
      const pageContentHeightMm = maxPageY - marginTop;
      const pxPerMm = canvas.height / imgHeightMm;
      let offsetPx = 0;

      while (offsetPx < canvas.height) {
        if (hasDrawnAnyOnPage) {
          pdf.addPage();
          cursorY = marginTop;
          hasDrawnAnyOnPage = false;
        }
        const sliceHeightPx = Math.min(
          canvas.height - offsetPx,
          Math.floor(pageContentHeightMm * pxPerMm)
        );
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = sliceHeightPx;
        const ctx = sliceCanvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
          ctx.drawImage(
            canvas,
            0,
            offsetPx,
            canvas.width,
            sliceHeightPx,
            0,
            0,
            canvas.width,
            sliceHeightPx
          );
          const sliceImgData = sliceCanvas.toDataURL('image/jpeg', 0.92);
          const sliceMm = sliceHeightPx / pxPerMm;
          pdf.addImage(sliceImgData, 'JPEG', marginX, cursorY, imgWidthMm, sliceMm);
          cursorY += sliceMm + gapMm;
          hasDrawnAnyOnPage = true;
        }
        offsetPx += sliceHeightPx;
      }
    } else {
      const imgData = canvas.toDataURL('image/jpeg', 0.93);
      pdf.addImage(imgData, 'JPEG', marginX, cursorY, imgWidthMm, imgHeightMm);
      cursorY += imgHeightMm + gapMm;
      hasDrawnAnyOnPage = true;
    }
  }

  // Stamp clean page numbers at bottom center
  const pageCount = pdf.getNumberOfPages();
  pdf.setFontSize(8.5);
  pdf.setTextColor(100, 116, 139);
  for (let p = 1; p <= pageCount; p++) {
    pdf.setPage(p);
    pdf.text(`GUJCET 2027 Pro · Correction Notebook Sheet · Page ${p} of ${pageCount}`, pageWidth / 2, pageHeight - 5, {
      align: 'center',
    });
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
  //     Never show a fake "Downloading" message — try Android Share Sheet or prompt in-place APK update.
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
      // Fall through cleanly to <a download> if file picker is blocked by browser context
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
  // Keep blob URL alive for 30s so slower Android download managers never abort mid-read
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);

  return {
    ok: true,
    message: isLikelyMobileDevice()
      ? `PDF download triggered: ${safeName} (check your browser Downloads bar / Files → Downloads).`
      : `PDF download started: ${safeName}`,
  };
}
