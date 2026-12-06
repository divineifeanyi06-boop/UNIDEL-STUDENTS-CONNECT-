import React, {useMemo, useRef, useState} from 'react';
import {
  CALENDAR_MILESTONES,
  UNIVERSITY_CONTACT,
} from '../data/universityData';
import {CalendarMilestone, PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel} from '../components/Panel';
import {UniversityLogo} from '../components/UniversityLogo';
import {generateOnePageA4Pdf} from '../utils/pdfGenerator';

interface CalendarPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

const CATEGORIES: ('All' | CalendarMilestone['category'])[] = [
  'All',
  'Registration',
  'Orientation',
  'Examinations',
  'SIWES',
];

export const CalendarPage: React.FC<CalendarPageProps> = ({onNavigate}) => {
  const [semesterFilter, setSemesterFilter] = useState<'All' | CalendarMilestone['semester']>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | CalendarMilestone['category']>('All');
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState('');
  const printableCalendarRef = useRef<HTMLDivElement>(null);

  const filteredEvents = useMemo(() => {
    return CALENDAR_MILESTONES.filter((ev) => {
      const matchSem = semesterFilter === 'All' || ev.semester === semesterFilter;
      const matchCat = categoryFilter === 'All' || ev.category === categoryFilter;
      return matchSem && matchCat;
    });
  }, [semesterFilter, categoryFilter]);

  const handleDownloadCalendar = async () => {
    if (!printableCalendarRef.current) return;
    setDownloadingPdf(true);
    setPdfNotice('');
    try {
      await generateOnePageA4Pdf(
        printableCalendarRef.current,
        'UNIDEL_Academic_Milestones_Guide.pdf'
      );
      setPdfNotice('Downloaded UNIDEL_Academic_Milestones_Guide.pdf');
    } catch {
      setPdfNotice('Could not download PDF automatically. Use Print Guide instead.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Academic Calendar & Key Session Milestones"
        purpose="Overview of UNIDEL semester milestones including Kofa portal registration, matriculation, examinations, and SIWES cycles. Verify exact Senate dates on unidel.edu.ng."
        verifiedBy="Directorate of Academic Planning & Senate Calendar Protocol"
        lastUpdated="Always Verify Live Senate Dates"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'Academic Calendar'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8 print-document">
        {/* Verification Banner */}
        <section className="bg-[#071F49] text-white rounded-[8px] p-6 border-t-2 border-[#C8962E]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#C8962E]">
                University of Delta, Agbor · Academic Cycle Guide
              </div>
              <h2 className="font-heading font-extrabold text-[22px] lg:text-[26px] text-white mt-1">
                Key Academic Milestones
              </h2>
              <p className="font-ui text-[15px] text-[#E6EFFB] mt-1 max-w-2xl">
                Official opening/closing registration windows and examination timetables are issued
                by the UNIDEL Senate and posted directly on{' '}
                <a
                  href={UNIVERSITY_CONTACT.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#C8962E] font-semibold"
                >
                  unidel.edu.ng
                </a>
                .
              </p>
            </div>
            <div className="no-print flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                disabled={downloadingPdf}
                aria-busy={downloadingPdf}
                onClick={handleDownloadCalendar}
                className={`cta ${downloadingPdf ? 'is-loading' : ''} unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px]`}
              >
                {downloadingPdf ? 'Generating PDF...' : 'Download Summary PDF'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="unidel-btn-secondary-dark font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
              >
                Print
              </button>
            </div>
          </div>

          {pdfNotice && (
            <div className="no-print mt-3 bg-[#0B1220] border border-[#103B82] rounded-[6px] px-3.5 py-2 font-ui text-[14px] text-white">
              {pdfNotice}
            </div>
          )}
        </section>

        {/* Controls */}
        <Panel className="no-print" contentClassName="p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-ui text-[14px] font-bold text-[#0F172A] mr-1">Semester:</span>
            {(['All', 'First Semester', 'Second Semester', 'General'] as const).map((sem) => (
              <button
                key={sem}
                type="button"
                onClick={() => setSemesterFilter(sem)}
                className={`font-ui text-[14px] font-semibold px-3.5 py-2 min-h-[40px] rounded-[6px] border transition-colors ${
                  semesterFilter === sem
                    ? 'bg-[#071F49] text-white border-[#071F49]'
                    : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                }`}
              >
                {sem}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#C9DBF5]">
            <span className="font-ui text-[14px] font-bold text-[#0F172A] mr-1">Category:</span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`font-ui text-[14px] font-semibold px-3.5 py-1.5 min-h-[38px] rounded-[6px] border transition-colors ${
                  categoryFilter === cat
                    ? 'bg-[#071F49] text-white border-[#071F49]'
                    : 'bg-transparent text-[#334155] border-[#D4E2F7] hover:border-[#103B82]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Panel>

        {/* Table View */}
        {filteredEvents.length === 0 ? (
          <Panel contentClassName="p-10 text-center space-y-2">
            <div className="font-heading font-bold text-[19px] text-[#071F49]">
              No milestones match your selected filter
            </div>
            <p className="font-ui text-[15px] text-[#334155]">
              Reset your Semester or Category filter to view all UNIDEL academic cycle milestones.
            </p>
          </Panel>
        ) : (
          <Panel contentClassName="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B1220] text-white font-ui text-[14px] uppercase tracking-wider">
                    <th className="py-3.5 px-5">Academic Activity</th>
                    <th className="py-3.5 px-5">Semester</th>
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Schedule Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C9DBF5]">
                  {filteredEvents.map((ev) => (
                    <tr key={ev.id} className="bg-transparent hover:bg-[#D4E2F7]/40 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-heading font-bold text-[17px] text-[#071F49]">
                          {ev.title}
                        </div>
                        <div className="font-ui text-[14px] text-[#334155] mt-0.5">
                          {ev.description}
                        </div>
                      </td>
                      <td className="py-4 px-5 font-ui text-[14px] font-semibold text-[#0F172A] whitespace-nowrap">
                        {ev.semester}
                      </td>
                      <td className="py-4 px-5 font-ui text-[14px] text-[#103B82] font-semibold whitespace-nowrap">
                        {ev.category}
                      </td>
                      <td className="py-4 px-5 font-ui text-[14px] font-semibold text-[#0F172A] whitespace-nowrap">
                        {ev.dateDisplay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        )}

        {/* Offscreen A4 PDF Container */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: '-9999px',
            top: '0px',
            width: '210mm',
            backgroundColor: '#FFFFFF',
            pointerEvents: 'none',
            zIndex: -1,
          }}
        >
          <div
            ref={printableCalendarRef}
            style={{
              width: '210mm',
              height: '297mm',
              padding: '15mm',
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              fontFamily: '"Times New Roman", Times, Georgia, serif',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <div data-a4-scale-target="true">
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
                  className="w-[60px] h-[60px] object-contain shrink-0"
                  fallbackClassName="font-heading font-extrabold text-[14px] text-[#071F49] px-2 py-1 border border-[#C9DBF5]"
                />
                <div>
                  <div style={{fontSize: '18px', fontWeight: 700, color: '#103B82'}}>
                    UNIVERSITY OF DELTA (UNIDEL), AGBOR
                  </div>
                  <div style={{fontSize: '12.5px', fontWeight: 700, color: '#071F49'}}>
                    ACADEMIC MILESTONES REFERENCE SHEET (VERIFY LIVE DATES ON UNIDEL.EDU.NG)
                  </div>
                </div>
              </div>

              <p style={{marginTop: '14px', marginBottom: 0, fontSize: '12pt', lineHeight: 1.5, color: '#0F172A'}}>
                This summary outlines recurring session activities at the University of Delta, Agbor.
                Always confirm approved opening and closing dates on <strong>unidel.edu.ng</strong>.
              </p>

              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '12pt',
                  lineHeight: 1.5,
                  marginTop: '14px',
                }}
              >
                <thead>
                  <tr style={{backgroundColor: '#0B1220', color: '#FFFFFF'}}>
                    <th style={{padding: '6px 8px', textAlign: 'left', border: '1px solid #C9DBF5'}}>
                      Activity
                    </th>
                    <th style={{padding: '6px 8px', textAlign: 'left', border: '1px solid #C9DBF5'}}>
                      Semester
                    </th>
                    <th style={{padding: '6px 8px', textAlign: 'left', border: '1px solid #C9DBF5'}}>
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CALENDAR_MILESTONES.map((ev) => (
                    <tr key={`pdf-${ev.id}`}>
                      <td style={{padding: '6px 8px', border: '1px solid #C9DBF5'}}>
                        <div style={{fontWeight: 700, color: '#103B82'}}>{ev.title}</div>
                        <div style={{color: '#334155', marginTop: '4px'}}>{ev.description}</div>
                      </td>
                      <td style={{padding: '6px 8px', border: '1px solid #C9DBF5'}}>{ev.semester}</td>
                      <td style={{padding: '6px 8px', border: '1px solid #C9DBF5', fontWeight: 700}}>
                        {ev.dateDisplay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div
                style={{
                  marginTop: '24px',
                  paddingTop: '10px',
                  borderTop: '1px solid #C9DBF5',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '10pt',
                  color: '#334155',
                }}
              >
                <span>University of Delta (UNIDEL), Agbor — Academic Calendar Reference</span>
                <span style={{fontWeight: 700, color: '#071F49'}}>Page 1 of 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NeedHelpBox
        officeName="Directorate of Academic Planning & Central Registry"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
