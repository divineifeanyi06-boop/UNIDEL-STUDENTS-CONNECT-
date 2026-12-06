import React, {useEffect, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard} from '../components/Panel';
import {UniversityLogo} from '../components/UniversityLogo';
import {generateOnePageA4Pdf} from '../utils/pdfGenerator';

interface ProjectsSiwesPageProps {
  initialSection?: 'all' | 'projects' | 'siwes';
  onNavigate: (route: PageRoute, param?: string) => void;
}

const FINAL_YEAR_PROJECT_TOPICS = [
  {
    title: '1. Eligibility',
    body: 'Students must attain final-year standing in their degree programme and register for the compulsory final-year research project course on unidel.waeup.org.',
  },
  {
    title: '2. Topic selection',
    body: 'Prepare two to three focused, original research topics addressing genuine academic or practical problems in your discipline.',
  },
  {
    title: '3. Supervisor allocation',
    body: 'Following Departmental Project Committee screening, your Department assigns an academic supervisor to guide your research.',
  },
  {
    title: '4. Research Proposal',
    body: 'Submit a structured proposal covering background, problem statement, objectives, scope, and planned methods before data collection.',
  },
  {
    title: '5. Methodology & Chapter Structure',
    body: 'Follow your Faculty’s approved format (typically five chapters covering Introduction, Literature Review, Methodology, Results/Discussion, and Conclusion).',
  },
  {
    title: '6. Referencing & Defence',
    body: 'Cite all consulted literature using your departmental style (APA, IEEE, etc.) and prepare for oral defence before your Departmental Panel.',
  },
];

const PROJECT_PREPARATION_CHECKLIST = [
  'Final-year standing and research project course registration verified on unidel.waeup.org',
  'Research topics screened and approved by your Department',
  'Academic Project Supervisor formally assigned',
  'Research proposal approved prior to fieldwork, clinical work, or system implementation',
  'Data collection instruments or engineering prototypes validated',
  'All five chapters drafted, referenced accurately, and free of plagiarism',
  'Supervisor review corrections effected across all preliminary and body sections',
  'Approved hardbound copies and required digital copies submitted before deadline',
  'Oral defence presentation or demonstration rehearsed thoroughly',
];

const SIWES_TOPICS = [
  {
    title: '1. Purpose',
    body: 'SIWES (Students Industrial Work Experience Scheme) provides eligible UNIDEL undergraduates with practical industry exposure aligned with their coursework.',
  },
  {
    title: '2. Placement Letters & SCAF',
    body: 'Eligible students obtain official UNIDEL SIWES placement documentation from their Departmental / Directorate coordinator before starting industrial attachment.',
  },
  {
    title: '3. Logbook & Supervision',
    body: 'Record weekly practical activities clearly in your official SIWES logbook for sign-off by your workplace Industrial Supervisor and visiting University Supervisor.',
  },
  {
    title: '4. Assessment & Technical Report',
    body: 'After attachment completion, compile and defend your bound SIWES technical report alongside your endorsed logbook and employer evaluation form.',
  },
];

export const ProjectsSiwesPage: React.FC<ProjectsSiwesPageProps> = ({
  initialSection = 'all',
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'projects' | 'siwes'>(initialSection);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState('');
  const projectChecklistPdfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveTab(initialSection);
  }, [initialSection]);

  const handleDownloadProjectChecklist = async () => {
    if (!projectChecklistPdfRef.current) return;
    setDownloadingPdf(true);
    setPdfNotice('');
    try {
      await generateOnePageA4Pdf(
        projectChecklistPdfRef.current,
        'UNIDEL_Final_Year_Project_Preparation_Checklist.pdf'
      );
      setPdfNotice('Downloaded UNIDEL_Final_Year_Project_Preparation_Checklist.pdf');
    } catch {
      setPdfNotice('Unable to generate PDF directly. Use Print Checklist instead.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Projects & SIWES Guidance"
        purpose="Practical academic guidance for UNIDEL undergraduate final-year research projects and Industrial Training (SIWES) industrial attachment."
        verifiedBy="Departmental Project Committees & SIWES Coordination Unit"
        lastUpdated="Verified Preparation Guide"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'Projects & SIWES'},
        ]}
        sectionLinks={[
          {label: 'Final-Year Projects', href: '#projects-section'},
          {label: 'Industrial Training (SIWES)', href: '#siwes-section'},
          {label: 'Library Support', onClick: () => onNavigate('/library')},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Tabs */}
        <Panel className="no-print" contentClassName="p-3.5">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Projects and SIWES sections"
          >
            <span className="font-ui text-[14px] font-bold text-[#0F172A] px-2">View Section:</span>
            {[
              {id: 'all', label: 'Both Sections'},
              {id: 'projects', label: 'Final-Year Projects'},
              {id: 'siwes', label: 'Industrial Training (SIWES)'},
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id as 'all' | 'projects' | 'siwes')}
                className={`font-ui text-[14px] font-semibold px-4 py-2 min-h-[42px] rounded-[6px] border transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#071F49] text-white border-[#071F49]'
                    : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Panel>

        {/* SECTION ONE: FINAL-YEAR PROJECTS */}
        {(activeTab === 'all' || activeTab === 'projects') && (
          <section id="projects-section" className="space-y-6">
            <div className="bg-[#0B1220] text-white rounded-[8px] p-6 border-b-2 border-[#C8962E]">
              <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-white">
                Final-Year Research Projects
              </h2>
              <p className="font-ui text-[15px] text-[#E6EFFB] mt-1 leading-[1.6]">
                Structured stages from research topic selection to binding and departmental panel defence.
              </p>
            </div>

            <Panel contentClassName="p-5 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {FINAL_YEAR_PROJECT_TOPICS.map((item) => (
                  <PanelCard key={item.title} as="article" className="p-5 space-y-2">
                    <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                      {item.title}
                    </h3>
                    <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                      {item.body}
                    </p>
                  </PanelCard>
                ))}
              </div>
            </Panel>

            {/* Downloadable Checklist */}
            <Panel contentClassName="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C9DBF5] pb-4">
                <div>
                  <h3 className="font-heading font-bold text-[20px] text-[#071F49]">
                    Project Preparation Checklist (Printable &amp; Downloadable)
                  </h3>
                  <p className="font-ui text-[14px] text-[#334155] mt-0.5">
                    Verify each stage with your Departmental Project Coordinator.
                  </p>
                </div>
                <div className="no-print flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={downloadingPdf}
                    aria-busy={downloadingPdf}
                    onClick={handleDownloadProjectChecklist}
                    className={`cta ${downloadingPdf ? 'is-loading' : ''} unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px]`}
                  >
                    {downloadingPdf ? 'Saving PDF...' : 'Download Checklist PDF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="unidel-btn-secondary font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
                  >
                    Print Checklist
                  </button>
                </div>
              </div>

              {pdfNotice && (
                <div className="font-ui text-[14px] font-semibold text-[#103B82]">{pdfNotice}</div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {PROJECT_PREPARATION_CHECKLIST.map((step, idx) => (
                  <PanelCard key={step} className="p-3.5 font-ui text-[14px] text-[#334155]">
                    <strong className="text-[#0F172A]">{idx + 1}.</strong> {step}
                  </PanelCard>
                ))}
              </div>
            </Panel>
          </section>
        )}

        {/* SECTION TWO: SIWES */}
        {(activeTab === 'all' || activeTab === 'siwes') && (
          <section id="siwes-section" className="space-y-6">
            <div className="bg-[#071F49] text-white rounded-[8px] p-6 border-b-2 border-[#C8962E]">
              <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-white">
                Industrial Training (SIWES)
              </h2>
              <p className="font-ui text-[15px] text-[#E6EFFB] mt-1 leading-[1.6]">
                Essential workflow for UNIDEL students undertaking Students Industrial Work
                Experience Scheme placements.
              </p>
            </div>

            <Panel contentClassName="p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SIWES_TOPICS.map((item) => (
                  <PanelCard key={item.title} as="article" className="p-5 space-y-2">
                    <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                      {item.title}
                    </h3>
                    <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                      {item.body}
                    </p>
                  </PanelCard>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-ui text-[14px] text-[#334155]">
                {[
                  'SIWES Introduction Letter collected before placement',
                  'SCAF completed and endorsed after resumption',
                  'Weekly Logbook entries signed by Industrial Supervisor',
                  'Technical SIWES Report submitted with endorsed logbook',
                ].map((stage, i) => (
                  <PanelCard key={stage} className="p-3.5">
                    <strong className="text-[#103B82]">Step {i + 1}:</strong> {stage}
                  </PanelCard>
                ))}
              </div>
            </Panel>
          </section>
        )}

        {/* Library Link Card */}
        <Panel contentClassName="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-1">
            <h2 className="font-heading font-bold text-[20px] text-[#071F49]">
              University Library Research Support
            </h2>
            <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
              Visit the UNIDEL Library guide for information on reading halls, library registration,
              and reference support for final-year research.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/library')}
            className="cta unidel-btn-gold font-ui text-[14px] px-5 py-3 min-h-[44px] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>Open Library Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </Panel>

        {/* Off-screen A4 PDF Container */}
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
            ref={projectChecklistPdfRef}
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
                    FINAL-YEAR PROJECT PREPARATION CHECKLIST
                  </div>
                </div>
              </div>

              <h3
                style={{
                  marginTop: '18px',
                  marginBottom: '8px',
                  fontSize: '13pt',
                  fontWeight: 700,
                  color: '#103B82',
                }}
              >
                Core Research &amp; Submission Milestones
              </h3>

              <ol
                style={{
                  marginTop: '8px',
                  paddingLeft: '20px',
                  fontSize: '12pt',
                  lineHeight: 1.5,
                }}
              >
                {PROJECT_PREPARATION_CHECKLIST.map((item) => (
                  <li key={item} style={{marginBottom: '8px'}}>
                    [ &nbsp; ] {item}
                  </li>
                ))}
              </ol>

              <div
                style={{
                  marginTop: '20px',
                  padding: '12px 14px',
                  backgroundColor: '#E6EFFB',
                  border: '1px solid #C9DBF5',
                  fontSize: '12pt',
                  lineHeight: 1.5,
                  color: '#334155',
                }}
              >
                Confirm departmental formatting templates, referencing style, and submission deadlines
                directly through your Departmental Project Coordinator.
              </div>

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
                <span>University of Delta (UNIDEL), Agbor — Project Preparation Guide</span>
                <span style={{fontWeight: 700, color: '#071F49'}}>Page 1 of 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NeedHelpBox
        officeName="Departmental Project & SIWES Coordinators"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
