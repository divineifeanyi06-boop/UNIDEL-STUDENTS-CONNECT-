import html2canvas from 'html2canvas';
import {jsPDF} from 'jspdf';

interface Html2PdfWorker {
  set: (opt: Record<string, unknown>) => Html2PdfWorker;
  from: (el: HTMLElement) => Html2PdfWorker;
  toPdf: () => Html2PdfWorker;
  get: (key: string) => Promise<{
    internal: {
      getNumberOfPages: () => number;
    };
    deletePage: (pageNumber: number) => void;
    save: (filename: string) => void;
    output: (type: string) => unknown;
  }>;
}

declare global {
  interface Window {
    html2pdf?: () => Html2PdfWorker;
    jspdf?: {
      jsPDF: typeof jsPDF;
    };
  }
}

async function ensureHtml2Pdf(): Promise<(() => Html2PdfWorker) | null> {
  if (typeof window === 'undefined') return null;
  if (typeof window.html2pdf === 'function') return window.html2pdf;

  for (let i = 0; i < 20; i += 1) {
    await new Promise((r) => setTimeout(r, 150));
    if (typeof window.html2pdf === 'function') return window.html2pdf;
  }

  return null;
}

function getJsPdfConstructor(): typeof jsPDF {
  if (typeof window !== 'undefined' && window.jspdf?.jsPDF) {
    return window.jspdf.jsPDF;
  }
  return jsPDF;
}

async function waitForImages(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const done = () => resolve();
          img.addEventListener('load', done, {once: true});
          img.addEventListener('error', done, {once: true});
          setTimeout(done, 1500);
        })
    )
  );
}

function triggerPdfSaveOrTabFallback(
  pdf: {save: (name: string) => void; output: (type: string) => unknown},
  filename: string
) {
  try {
    const blob = pdf.output('blob') as Blob;
    if (blob instanceof Blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Mobile / restricted iframe fallback if automatic download is suppressed
      const isMobileUa =
        typeof navigator !== 'undefined' &&
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      if (isMobileUa) {
        window.open(blobUrl, '_blank', 'noopener,noreferrer');
      }
      setTimeout(() => {
        try {
          URL.revokeObjectURL(blobUrl);
        } catch {
          // Ignore revoke error
        }
      }, 60000);
      return;
    }
    pdf.save(filename);
  } catch {
    try {
      const blobUrl = String(pdf.output('bloburl'));
      const win = window.open(blobUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        const link = document.createElement('a');
        link.href = blobUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch {
      pdf.save(filename);
    }
  }
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve(img);
      } else {
        reject(new Error('Loaded image has zero dimensions'));
      }
    };
    img.onerror = () => reject(new Error(`Unable to load memo image from ${src}`));
    img.src = src;
  });
}

/**
 * Generates a real, non-blank, one-page A4 Portrait PDF directly from an uploaded memo image,
 * using white background, 10mm margins, proportional fitting (no stretching/cropping),
 * and automatic download with new-tab fallback for mobile or download-blocked browsers.
 */
export async function generateMemoImageA4Pdf(
  imageUrl: string,
  filename = 'UNIDEL_Circular_0018.pdf'
): Promise<void> {
  const img = await loadImageElement(imageUrl);

  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);

  const imgData = canvas.toDataURL('image/jpeg', 0.96);
  const JsPdfCtor = getJsPdfConstructor();
  const pdf = new JsPdfCtor({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 10;
  const maxWidth = pageWidth - margin * 2; // 190mm
  const maxHeight = pageHeight - margin * 2; // 277mm

  // Pure white page background
  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  const imgRatio = img.naturalWidth / img.naturalHeight;
  let renderWidth = maxWidth;
  let renderHeight = renderWidth / imgRatio;

  if (renderHeight > maxHeight) {
    renderHeight = maxHeight;
    renderWidth = renderHeight * imgRatio;
  }

  const offsetX = margin + (maxWidth - renderWidth) / 2;
  const offsetY = margin + (maxHeight - renderHeight) / 2;

  pdf.addImage(imgData, 'JPEG', offsetX, offsetY, renderWidth, renderHeight, undefined, 'FAST');
  triggerPdfSaveOrTabFallback(pdf, filename);
}

/**
 * Generates an exact ONE-PAGE A4 Portrait PDF using html2pdf.js (cdnjs),
 * using fixed 210mm x 297mm container dimensions, 15mm internal margins,
 * scrollTo(0,0), font & image readiness waits, and proportional scaling
 * so nothing spills onto a second page.
 */
export async function generateOnePageA4Pdf(
  element: HTMLElement,
  filename: string
): Promise<void> {
  const prevScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
  if (typeof window !== 'undefined') {
    window.scrollTo(0, 0);
  }

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  await waitForImages(element);

  try {
    const contentWrapper = element.querySelector<HTMLElement>('[data-a4-scale-target="true"]');
    if (contentWrapper) {
      contentWrapper.style.transform = 'none';
      contentWrapper.style.width = '100%';
      const maxPrintableHeightPx = 990; // Fits safely inside 297mm height with 15mm top & bottom padding
      const measuredHeight = contentWrapper.scrollHeight;
      if (measuredHeight > maxPrintableHeightPx) {
        const scaleRatio = Math.max(0.72, maxPrintableHeightPx / measuredHeight);
        contentWrapper.style.transform = `scale(${scaleRatio.toFixed(4)})`;
        contentWrapper.style.transformOrigin = 'top left';
        contentWrapper.style.width = `${(100 / scaleRatio).toFixed(2)}%`;
      }
    }

    const html2pdfFactory = await ensureHtml2Pdf();

    if (html2pdfFactory) {
      try {
        const worker = html2pdfFactory().set({
          margin: 0,
          filename,
          image: {type: 'jpeg', quality: 0.98},
          html2canvas: {
            scale: 2,
            windowWidth: 794,
            scrollX: 0,
            scrollY: 0,
            useCORS: true,
            backgroundColor: '#FFFFFF',
            logging: false,
            onclone: (clonedDoc: Document) => {
              const styles = clonedDoc.querySelectorAll('style');
              styles.forEach((styleTag) => {
                if (styleTag.textContent && styleTag.textContent.includes('oklch')) {
                  styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]*\)/g, '#103B82');
                }
              });
            },
          },
          jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait',
          },
          pagebreak: {mode: 'avoid-all'},
        });

        const pdf = await worker.from(element).toPdf().get('pdf');
        while (pdf.internal.getNumberOfPages() > 1) {
          pdf.deletePage(pdf.internal.getNumberOfPages());
        }

        triggerPdfSaveOrTabFallback(pdf, filename);
        return;
      } catch {
        // Fall through to bundled html2canvas + jsPDF safety fallback
      }
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      windowWidth: 794,
      scrollX: 0,
      scrollY: 0,
      useCORS: true,
      backgroundColor: '#FFFFFF',
      logging: false,
      onclone: (clonedDoc) => {
        const styles = clonedDoc.querySelectorAll('style');
        styles.forEach((styleTag) => {
          if (styleTag.textContent && styleTag.textContent.includes('oklch')) {
            styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]*\)/g, '#103B82');
          }
        });
      },
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.96);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const imgRatio = canvas.height / canvas.width;
    let renderWidth = pageWidth;
    let renderHeight = renderWidth * imgRatio;

    if (renderHeight > pageHeight) {
      renderHeight = pageHeight;
      renderWidth = renderHeight / imgRatio;
    }

    const offsetX = (pageWidth - renderWidth) / 2;
    pdf.addImage(imgData, 'JPEG', offsetX, 0, renderWidth, renderHeight, undefined, 'FAST');
    triggerPdfSaveOrTabFallback(pdf, filename);
  } finally {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, prevScrollY);
    }
  }
}

/**
 * Multi-page safe A4 PDF generator for longer checklists (e.g. Freshers' Guide Checklist).
 */
export async function generateMultiPageA4Pdf(
  element: HTMLElement,
  filename: string
): Promise<void> {
  const prevScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
  if (typeof window !== 'undefined') {
    window.scrollTo(0, 0);
  }

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore
    }
  }

  await waitForImages(element);

  try {
    const html2pdfFactory = await ensureHtml2Pdf();

    if (html2pdfFactory) {
      try {
        const worker = html2pdfFactory().set({
          margin: [15, 15, 15, 15],
          filename,
          image: {type: 'jpeg', quality: 0.96},
          html2canvas: {
            scale: 2,
            windowWidth: 794,
            scrollX: 0,
            scrollY: 0,
            useCORS: true,
            backgroundColor: '#FFFFFF',
            logging: false,
            onclone: (clonedDoc: Document) => {
              const styles = clonedDoc.querySelectorAll('style');
              styles.forEach((styleTag) => {
                if (styleTag.textContent && styleTag.textContent.includes('oklch')) {
                  styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]*\)/g, '#103B82');
                }
              });
            },
          },
          jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait',
          },
          pagebreak: {mode: ['avoid-all', 'css']},
        });

        const pdf = await worker.from(element).toPdf().get('pdf');
        triggerPdfSaveOrTabFallback(pdf, filename);
        return;
      } catch {
        // Fall back below
      }
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      windowWidth: 794,
      scrollX: 0,
      scrollY: 0,
      useCORS: true,
      backgroundColor: '#FFFFFF',
      logging: false,
      onclone: (clonedDoc) => {
        const styles = clonedDoc.querySelectorAll('style');
        styles.forEach((styleTag) => {
          if (styleTag.textContent && styleTag.textContent.includes('oklch')) {
            styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]*\)/g, '#103B82');
          }
        });
      },
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 15;
    const usableWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * usableWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = margin;

    pdf.addImage(imgData, 'JPEG', margin, position, usableWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pageHeight - margin * 2;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight + margin;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', margin, position, usableWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight - margin * 2;
    }

    triggerPdfSaveOrTabFallback(pdf, filename);
  } finally {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, prevScrollY);
    }
  }
}

export const generateElementPdf = generateOnePageA4Pdf;
