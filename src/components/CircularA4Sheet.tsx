import React from 'react';
import {CircularDocumentData} from '../types/university';
import {UniversityLogo} from './UniversityLogo';

interface CircularA4SheetProps {
  circular: CircularDocumentData;
  sheetRef?: React.Ref<HTMLDivElement>;
  fixedPdfMode?: boolean;
}

/**
 * Dedicated A4 Portrait Reference Guide Sheet.
 * Enforces Times New Roman 12pt body typography with 1.5 line spacing and UNIDEL institutional colours.
 */
export const CircularA4Sheet: React.FC<CircularA4SheetProps> = ({
  circular,
  sheetRef,
  fixedPdfMode = false,
}) => {
  return (
    <div
      ref={sheetRef}
      className="print-document font-memo"
      style={{
        width: fixedPdfMode ? '210mm' : '100%',
        maxWidth: fixedPdfMode ? '210mm' : '794px',
        height: fixedPdfMode ? '297mm' : 'auto',
        minHeight: fixedPdfMode ? '297mm' : '960px',
        margin: '0 auto',
        padding: '15mm',
        backgroundColor: '#FFFFFF',
        color: '#0B1220',
        border: fixedPdfMode ? 'none' : '1px solid #C9DBF5',
        fontFamily: '"Times New Roman", Times, Georgia, serif',
        boxSizing: 'border-box',
        overflow: fixedPdfMode ? 'hidden' : 'visible',
      }}
    >
      <div data-a4-scale-target="true">
        {/* Institutional Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            paddingBottom: '12px',
            borderBottom: '2px solid #103B82',
          }}
        >
          <UniversityLogo
            preferLocal
            className="w-16 h-16 object-contain shrink-0"
            fallbackClassName="font-heading font-extrabold text-[14px] text-[#071F49] px-2 py-1 border border-[#C9DBF5]"
          />
          <div style={{flex: 1}}>
            <div
              style={{
                fontWeight: 700,
                fontSize: '13px',
                letterSpacing: '0.04em',
                color: '#103B82',
                textTransform: 'uppercase',
              }}
            >
              {circular.office}
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '19px',
                color: '#071F49',
                marginTop: '2px',
                lineHeight: 1.2,
              }}
            >
              {circular.institution}
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '12px',
                letterSpacing: '0.04em',
                color: '#103B82',
                marginTop: '2px',
              }}
            >
              {circular.location}
            </div>
          </div>
        </div>

        {/* Reference left / Date right */}
        <div
          style={{
            marginTop: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12pt',
            lineHeight: 1.5,
            color: '#0F172A',
          }}
        >
          <div>
            <strong>Reference:</strong> {circular.reference}
          </div>
          <div>
            <strong>Session:</strong> {circular.date}
          </div>
        </div>

        {/* Centered Document Heading */}
        <h2
          style={{
            marginTop: '28px',
            marginBottom: '0',
            textAlign: 'center',
            fontWeight: 700,
            fontSize: '15pt',
            textDecoration: 'underline',
            textUnderlineOffset: '4px',
            letterSpacing: '0.02em',
            color: '#103B82',
          }}
        >
          {circular.heading}
        </h2>

        {/* Bold Subject Line */}
        <p
          style={{
            marginTop: '22px',
            marginBottom: '0',
            fontWeight: 700,
            fontSize: '12pt',
            lineHeight: 1.5,
            color: '#071F49',
          }}
        >
          {circular.subject}
        </p>

        {/* Body Paragraphs (Times New Roman 12pt, 1.5 line spacing) */}
        <div
          style={{
            marginTop: '16px',
            fontSize: '12pt',
            lineHeight: 1.5,
            textAlign: 'left',
            color: '#0F172A',
          }}
        >
          {circular.paragraphs.map((para, idx) => (
            <p key={idx} style={{marginTop: idx === 0 ? 0 : '12px', marginBottom: 0}}>
              {para}
            </p>
          ))}
        </div>

        {/* Closing Line */}
        <p
          style={{
            marginTop: '20px',
            marginBottom: 0,
            fontSize: '12pt',
            lineHeight: 1.5,
            color: '#0F172A',
          }}
        >
          {circular.closingLine}
        </p>

        {/* Attribution Block */}
        <div
          style={{
            marginTop: '28px',
            paddingTop: '12px',
            borderTop: '1px solid #C9DBF5',
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: '12pt',
              color: '#071F49',
            }}
          >
            {circular.signatoryName}
          </div>
          <div
            style={{
              fontWeight: 600,
              fontSize: '11pt',
              color: '#334155',
              marginTop: '2px',
            }}
          >
            {circular.signatoryTitle}
          </div>
          <div
            style={{
              fontWeight: 700,
              fontSize: '11pt',
              color: '#103B82',
              marginTop: '2px',
            }}
          >
            {circular.forTitle} · {circular.responsibleOffice}
          </div>
        </div>

        {/* Bottom A4 Page Numbering */}
        <div
          style={{
            marginTop: '32px',
            paddingTop: '10px',
            borderTop: '1px solid #C9DBF5',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '10pt',
            color: '#334155',
          }}
        >
          <span>University of Delta (UNIDEL), Agbor — Student Information Reference</span>
          <span style={{fontWeight: 700, color: '#071F49'}}>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
};
