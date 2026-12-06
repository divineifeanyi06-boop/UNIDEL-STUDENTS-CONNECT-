import React, {useRef, useState} from 'react';
import {CircularDocumentData} from '../types/university';
import {generateOnePageA4Pdf} from '../utils/pdfGenerator';
import {CircularA4Sheet} from './CircularA4Sheet';
import {PanelCard} from './Panel';

interface CircularDocumentProps {
  circular: CircularDocumentData;
}

export const CircularDocument: React.FC<CircularDocumentProps> = ({circular}) => {
  const fixedPdfRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [pdfNotice, setPdfNotice] = useState('');

  const handleDownloadPdf = async () => {
    if (!fixedPdfRef.current) return;
    setDownloading(true);
    setPdfNotice('');
    try {
      await generateOnePageA4Pdf(fixedPdfRef.current, circular.filename);
      setPdfNotice(`Saved ${circular.filename} (1 A4 Page)`);
    } catch {
      setPdfNotice('Could not download automatically. Use Print / Save as PDF.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-4">
      <PanelCard className="no-print flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="font-ui text-[14px] text-[#0F172A] font-semibold">
          Student Preparation Guide — {circular.reference} ({circular.filename})
          {pdfNotice && <span className="ml-2 text-[#103B82]">· {pdfNotice}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={downloading}
            aria-busy={downloading}
            onClick={handleDownloadPdf}
            className={`cta ${downloading ? 'is-loading' : ''} font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center whitespace-nowrap`}
          >
            {downloading ? 'Generating PDF...' : 'Download Guide PDF'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary inline-flex items-center whitespace-nowrap"
          >
            Print
          </button>
        </div>
      </PanelCard>

      <CircularA4Sheet circular={circular} />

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
        <CircularA4Sheet circular={circular} sheetRef={fixedPdfRef} fixedPdfMode />
      </div>
    </div>
  );
};
