import React, {useCallback, useRef, useState} from 'react';
import {CircularDocumentData} from '../types/university';
import {CircularA4Sheet} from './CircularA4Sheet';
import {generateOnePageA4Pdf} from '../utils/pdfGenerator';

export function useCircularPdfDownloader() {
  const [activeCircular, setActiveCircular] = useState<CircularDocumentData | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const offscreenRef = useRef<HTMLDivElement>(null);

  const downloadCircularPdf = useCallback(async (circular: CircularDocumentData) => {
    setErrorMsg('');
    setDownloadingId(circular.id);
    setActiveCircular(circular);

    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(resolve, 160);
        });
      });
    });

    try {
      if (offscreenRef.current) {
        await generateOnePageA4Pdf(offscreenRef.current, circular.filename);
      }
    } catch {
      setErrorMsg(`Unable to generate ${circular.filename} directly. Open the memo to Print/Save PDF.`);
    } finally {
      setDownloadingId(null);
    }
  }, []);

  const OffscreenRenderer = () =>
    activeCircular ? (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '0px',
          width: '210mm',
          height: '297mm',
          backgroundColor: '#FFFFFF',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      >
        <CircularA4Sheet circular={activeCircular} sheetRef={offscreenRef} fixedPdfMode />
      </div>
    ) : null;

  return {
    downloadingId,
    errorMsg,
    downloadCircularPdf,
    OffscreenRenderer,
  };
}
