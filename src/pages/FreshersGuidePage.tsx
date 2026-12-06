import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {
  CAMPUSES,
  DEPARTMENTS,
  FACULTIES,
  ONLINE_CLEARANCE_DOCUMENTS,
  PHYSICAL_CLEARANCE_INSTRUCTIONS,
  UNIVERSITY_CONTACT,
} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';
import {UniversityLogo} from '../components/UniversityLogo';
import {generateOnePageA4Pdf} from '../utils/pdfGenerator';

interface FreshersGuidePageProps {
  initialDepartmentId?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

const STORAGE_KEY = 'unidel_freshers_clearance_checked_v1';

export const FreshersGuidePage: React.FC<FreshersGuidePageProps> = ({
  initialDepartmentId,
  onNavigate,
}) => {
  const initialDept = DEPARTMENTS.find((d) => d.id === initialDepartmentId);

  const [studentName, setStudentName] = useState('');
  const [facultyId, setFacultyId] = useState(initialDept?.facultyId || '');
  const [departmentId, setDepartmentId] = useState(initialDept?.id || '');
  const [formError, setFormError] = useState('');
  const [submittedProfile, setSubmittedProfile] = useState<{
    name: string;
    facultyId: string;
    departmentId: string;
  } | null>(null);

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState('');
  const printableChecklistRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialDepartmentId) {
      const matched = DEPARTMENTS.find((d) => d.id === initialDepartmentId);
      if (matched) {
        setFacultyId(matched.facultyId);
        setDepartmentId(matched.id);
      }
    }
  }, [initialDepartmentId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedDocs));
    } catch {
      // Ignore storage quota issues
    }
  }, [checkedDocs]);

  const facultyDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  const activeFaculty = useMemo(() => {
    const id = submittedProfile?.facultyId || facultyId;
    return FACULTIES.find((f) => f.id === id);
  }, [submittedProfile, facultyId]);

  const activeDepartment = useMemo(() => {
    const id = submittedProfile?.departmentId || departmentId;
    return DEPARTMENTS.find((d) => d.id === id);
  }, [submittedProfile, departmentId]);

  const activeCampus = useMemo(() => {
    if (!activeDepartment) return undefined;
    return CAMPUSES.find((c) => c.id === activeDepartment.campusId);
  }, [activeDepartment]);

  const handleFacultyChange = (nextFacId: string) => {
    setFacultyId(nextFacId);
    setDepartmentId('');
    setFormError('');
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!studentName.trim()) {
      setFormError('Please enter your Full Name to personalise your checklist.');
      return;
    }
    if (!facultyId) {
      setFormError('Please select your admitted Faculty.');
      return;
    }
    if (!departmentId) {
      setFormError('Please select your admitted Department.');
      return;
    }

    setSubmittedProfile({
      name: studentName.trim(),
      facultyId,
      departmentId,
    });
  };

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleResetChecklist = () => {
    setCheckedDocs({});
    setPdfNotice('Checklist selections have been reset.');
  };

  const completedCount = ONLINE_CLEARANCE_DOCUMENTS.filter((d) => Boolean(checkedDocs[d.id])).length;

  const handleDownloadChecklistPdf = async () => {
    if (!printableChecklistRef.current) return;
    setDownloadingPdf(true);
    setPdfNotice('');
    try {
      await generateOnePageA4Pdf(
        printableChecklistRef.current,
        'UNIDEL_Freshers_Clearance_Checklist.pdf'
      );
      setPdfNotice('Downloaded UNIDEL_Freshers_Clearance_Checklist.pdf');
    } catch {
      setPdfNotice('Could not download automatically. Use Print Checklist instead.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Freshers' Guide — Screening, Clearance & Campus Orientation"
        purpose="Step-by-step orientation for newly admitted University of Delta (UNIDEL) students: JAMB CAPS verification, online Kofa portal screening, and physical clearance readiness."
        verifiedBy="Admissions Guidance & Kofa Portal Protocol (unidel.waeup.org)"
        lastUpdated="Ongoing Admissions Guidance"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: "Freshers' Guide"},
        ]}
        sectionLinks={[
          {label: 'Three Campuses Orientation', href: '#freshers-welcome'},
          {label: 'Personalise My Placement', href: '#freshers-form'},
          {label: 'Online Screening & Clearance', href: '#online-clearance'},
          {label: 'Physical Clearance Notes', href: '#physical-clearance'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Welcome & 3 Campuses */}
        <Panel id="freshers-welcome" contentClassName="p-6 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#C9DBF5] pb-4">
            <PanelHeading
              title="Getting Started as a New UNIDEL Student"
              subtitle="Welcome to University of Delta, Agbor — prepare your online and physical clearance smoothly."
            />
            <a
              href={UNIVERSITY_CONTACT.kofaPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px] inline-flex items-center gap-1.5 self-start shrink-0"
            >
              <span>Open Kofa Portal (unidel.waeup.org)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <p className="text-[16px] text-[#334155] leading-[1.65]">
            UNIDEL conducts admission screening online via{' '}
            <strong className="text-[#0F172A]">unidel.waeup.org</strong> alongside JAMB CAPS —
            candidates do not attend a physical Post-UTME written examination unless officially
            announced on <strong className="text-[#0F172A]">unidel.edu.ng</strong>. Use the
            placement selector below to check which of UNIDEL’s three campuses (
            <strong className="text-[#0F172A]">Main Campus Agbor</strong>,{' '}
            <strong className="text-[#0F172A]">Owa-Alero Campus</strong>, or{' '}
            <strong className="text-[#0F172A]">Owa-Oyibu Campus</strong>) hosts your faculty and
            prepare your clearance documents cleanly.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {CAMPUSES.map((c) => (
              <PanelCard key={c.id} className="p-4 space-y-1.5">
                <div className="font-heading font-bold text-[18px] text-[#071F49]">{c.name}</div>
                <div className="font-ui text-[14px] font-semibold text-[#103B82]">{c.subtitle}</div>
                <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                  {c.shortDescription}
                </p>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Personalised Faculty & Department Placement Selector */}
        <Panel id="freshers-form" className="no-print" contentClassName="p-0">
          <div className="bg-[#0B1220] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#C8962E]">
            <div>
              <h2 className="font-heading font-bold text-[20px] sm:text-[22px] text-white">
                Check Your Faculty, Campus &amp; Clearance Checklist
              </h2>
              <p className="font-ui text-[14px] text-[#E6EFFB] mt-0.5">
                Enter your name and select your Faculty and Department for a tailored placement view.
              </p>
            </div>
            {submittedProfile && (
              <button
                type="button"
                onClick={() => setSubmittedProfile(null)}
                className="unidel-btn-secondary-dark font-ui text-[14px] px-4 py-2 min-h-[42px]"
              >
                Edit Selection
              </button>
            )}
          </div>

          <form onSubmit={handleContinue} className="p-6 space-y-4">
            {formError && (
              <div
                role="alert"
                className="bg-transparent border border-[#C62838] rounded-[6px] p-3.5 font-ui text-[14px] font-medium text-[#C62838]"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="fg-name" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
                  Full Name <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="fg-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>

              <div>
                <label htmlFor="fg-faculty" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
                  Faculty <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="fg-faculty"
                  value={facultyId}
                  onChange={(e) => handleFacultyChange(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  <option value="">Select Faculty</option>
                  {FACULTIES.map((fac) => (
                    <option key={fac.id} value={fac.id}>
                      {fac.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="fg-department" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
                  Department <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="fg-department"
                  value={departmentId}
                  disabled={!facultyId}
                  onChange={(e) => setDepartmentId(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px] disabled:bg-[#E6EFFB] disabled:text-[#334155]"
                >
                  <option value="">
                    {facultyId ? 'Select Department' : 'Select Faculty First'}
                  </option>
                  {facultyDepartments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="cta unidel-btn-gold font-ui text-[14px] sm:text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center gap-2"
              >
                <span>Show My Placement &amp; Checklist</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </Panel>

        {/* Personalised Output */}
        {submittedProfile && activeFaculty && activeDepartment && activeCampus && (
          <section className="space-y-6">
            <div className="bg-[#071F49] text-white rounded-[8px] p-6 sm:p-8 border-t-2 border-[#C8962E]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <div className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#C8962E]">
                    Personalised Freshers&apos; Summary
                  </div>
                  <h2 className="font-heading font-extrabold text-[24px] lg:text-[28px] text-white">
                    Welcome, {submittedProfile.name}
                  </h2>
                  <p className="font-ui text-[15px] text-[#E6EFFB] max-w-2xl">
                    Review your primary faculty campus details below and complete both online and
                    faculty physical clearance via unidel.waeup.org.
                  </p>
                </div>

                <div className="no-print flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={downloadingPdf}
                    aria-busy={downloadingPdf}
                    onClick={handleDownloadChecklistPdf}
                    className={`cta ${downloadingPdf ? 'is-loading' : ''} unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px]`}
                  >
                    {downloadingPdf ? 'Generating PDF...' : 'Download Checklist PDF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="unidel-btn-secondary-dark font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
                  >
                    Print Checklist
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#103B82]">
                <div className="bg-[#0B1220] border border-[#103B82] rounded-[6px] p-4">
                  <div className="font-ui text-[14px] uppercase text-[#C8962E] font-bold">Faculty</div>
                  <div className="font-heading font-bold text-[17px] text-white mt-0.5">
                    {activeFaculty.name}
                  </div>
                  <div className="font-ui text-[14px] text-[#E6EFFB] mt-1">
                    {activeFaculty.officeLocation}
                  </div>
                </div>
                <div className="bg-[#0B1220] border border-[#103B82] rounded-[6px] p-4">
                  <div className="font-ui text-[14px] uppercase text-[#C8962E] font-bold">Department</div>
                  <div className="font-heading font-bold text-[17px] text-white mt-0.5">
                    {activeDepartment.name}
                  </div>
                  <div className="font-ui text-[14px] text-[#E6EFFB] mt-1">
                    {activeDepartment.degreeAwarded}
                  </div>
                </div>
                <div className="bg-[#0B1220] border border-[#103B82] rounded-[6px] p-4">
                  <div className="font-ui text-[14px] uppercase text-[#C8962E] font-bold">Primary Campus</div>
                  <div className="font-heading font-bold text-[17px] text-white mt-0.5">
                    {activeCampus.name}
                  </div>
                  <div className="font-ui text-[14px] text-[#E6EFFB] mt-1">
                    {activeCampus.location}
                  </div>
                </div>
              </div>
            </div>

            <Panel contentClassName="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PanelCard className="p-5 space-y-2.5">
                  <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                    Campus Access &amp; Verification Note
                  </h3>
                  <p className="text-[15px] text-[#334155] leading-[1.6]">{activeCampus.directions}</p>
                  {activeFaculty.verificationNote && (
                    <p className="text-[14px] text-[#C62838] font-ui font-medium pt-1">
                      {activeFaculty.verificationNote}
                    </p>
                  )}
                </PanelCard>

                <PanelCard className="p-5 space-y-2.5">
                  <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                    Programme Summary
                  </h3>
                  <p className="text-[15px] text-[#334155] leading-[1.6]">{activeDepartment.overview}</p>
                  <a
                    href={activeFaculty.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-ui text-[14px] font-semibold text-[#103B82] hover:underline pt-1"
                  >
                    <span>Verify curriculum on unidel.edu.ng/academics/</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </PanelCard>
              </div>
            </Panel>
          </section>
        )}

        {/* Online Screening & Clearance Checklist */}
        <Panel id="online-clearance" contentClassName="p-0">
          <div className="bg-[#0B1220] text-white px-6 py-5 border-b-2 border-[#C8962E] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#C8962E]">
                Step 1 · Online Portal Readiness
              </div>
              <h2 className="font-heading font-extrabold text-[22px] lg:text-[26px] text-white">
                Core Screening &amp; Clearance Requirements
              </h2>
              <p className="font-ui text-[14px] sm:text-[15px] text-[#E6EFFB]">
                Prepare these verified credentials before logging into{' '}
                <strong className="text-[#C8962E]">unidel.waeup.org</strong>. Exact session opening
                and closing windows are posted exclusively on unidel.edu.ng.
              </p>
            </div>

            <span className="font-ui font-bold text-[14px] px-4 py-2 rounded-[6px] bg-[#103B82] text-white tabular-nums shrink-0 self-start lg:self-center">
              {completedCount} / {ONLINE_CLEARANCE_DOCUMENTS.length} Checked
            </span>
          </div>

          <div className="divide-y divide-[#C9DBF5]">
            {ONLINE_CLEARANCE_DOCUMENTS.map((doc, idx) => {
              const checked = Boolean(checkedDocs[doc.id]);
              return (
                <label
                  key={doc.id}
                  className={`flex items-start gap-4 p-5 cursor-pointer transition-colors ${
                    checked ? 'bg-[#D4E2F7]/50' : 'bg-transparent hover:bg-[#D4E2F7]/30'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleDoc(doc.id)}
                    className="mt-1 w-4 h-4 accent-[#103B82] shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading font-bold text-[18px] text-[#071F49]">
                        {idx + 1}. {doc.name}
                      </span>
                      <span
                        className={`font-ui text-[14px] font-bold px-2.5 py-0.5 rounded-[4px] ${
                          checked
                            ? 'bg-[#071F49] text-white'
                            : 'bg-transparent text-[#334155] border border-[#C9DBF5]'
                        }`}
                      >
                        {checked ? 'Ready' : 'Pending'}
                      </span>
                    </div>
                    <p className="mt-1 text-[15px] text-[#334155] leading-[1.6]">
                      {doc.explanation}
                    </p>
                    <p className="mt-1 font-ui text-[14px] text-[#334155]">
                      <strong className="text-[#0F172A]">Portal Check:</strong> {doc.verificationNote}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </Panel>

        {/* Physical Clearance Notes */}
        <Panel id="physical-clearance" contentClassName="p-0">
          <div className="bg-[#0B1220] text-white px-6 py-5 border-b-2 border-[#C8962E]">
            <div className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#C8962E]">
              Step 2 · Faculty Verification
            </div>
            <h2 className="font-heading font-bold text-[22px] text-white mt-0.5">
              Faculty Physical Clearance Notes
            </h2>
          </div>

          <div className="p-6 space-y-4">
            <PanelCard className="p-5 space-y-2">
              <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                Required Preparation Before Visiting Your Faculty Officer
              </h3>
              <ul className="space-y-1.5 font-ui text-[15px] text-[#334155] list-disc pl-5">
                {PHYSICAL_CLEARANCE_INSTRUCTIONS.map((instruction) => (
                  <li key={instruction}>{instruction}</li>
                ))}
              </ul>
            </PanelCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ONLINE_CLEARANCE_DOCUMENTS.map((doc, idx) => (
                <PanelCard key={`phys-${doc.id}`} className="p-4">
                  <div className="font-heading font-bold text-[16px] text-[#071F49]">
                    {idx + 1}. {doc.name}
                  </div>
                  <div className="font-ui text-[14px] text-[#334155] mt-1">
                    Present original for sighting plus printed copies requested by your Faculty Officer.
                  </div>
                </PanelCard>
              ))}
            </div>
          </div>
        </Panel>

        {/* Actions */}
        <Panel className="no-print" contentClassName="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading font-bold text-[20px] text-[#071F49]">
              Print or Save Preparation Checklist
            </h2>
            <p className="font-ui text-[15px] text-[#334155] mt-0.5">
              Checklist progress: <strong className="text-[#0F172A]">{completedCount}</strong> of{' '}
              <strong className="text-[#0F172A]">{ONLINE_CLEARANCE_DOCUMENTS.length}</strong> items checked.
            </p>
            {pdfNotice && (
              <p className="font-ui text-[14px] font-semibold text-[#103B82] mt-2">{pdfNotice}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="unidel-btn-secondary font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
            >
              Print Checklist
            </button>

            <button
              type="button"
              disabled={downloadingPdf}
              aria-busy={downloadingPdf}
              onClick={handleDownloadChecklistPdf}
              className={`cta ${downloadingPdf ? 'is-loading' : ''} unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px]`}
            >
              {downloadingPdf ? 'Generating PDF...' : 'Download Checklist PDF'}
            </button>

            <button
              type="button"
              onClick={handleResetChecklist}
              className="unidel-btn-secondary font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
            >
              Reset
            </button>
          </div>
        </Panel>

        {/* Offscreen A4 Printable Checklist */}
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
            ref={printableChecklistRef}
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
                    FRESHERS&apos; PREPARATION CHECKLIST — ONLINE &amp; FACULTY CLEARANCE
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: '14px',
                  padding: '12px 14px',
                  backgroundColor: '#E6EFFB',
                  border: '1px solid #C9DBF5',
                  fontSize: '12pt',
                  lineHeight: 1.5,
                }}
              >
                <div>
                  <strong>Student Name:</strong> {submittedProfile?.name || studentName || 'Newly Admitted Student'}
                </div>
                <div>
                  <strong>Faculty:</strong> {activeFaculty?.name || 'To be selected'}
                </div>
                <div>
                  <strong>Department:</strong>{' '}
                  {activeDepartment
                    ? `${activeDepartment.name} (${activeDepartment.degreeAwarded})`
                    : 'To be selected'}
                </div>
                <div>
                  <strong>Campus &amp; Official Portal:</strong>{' '}
                  {activeCampus ? activeCampus.name : 'Agbor / Owa-Alero / Owa-Oyibu'} · https://unidel.waeup.org
                </div>
              </div>

              <h3
                style={{
                  marginTop: '16px',
                  marginBottom: '6px',
                  fontSize: '13pt',
                  fontWeight: 700,
                  color: '#103B82',
                }}
              >
                Core Documents &amp; Clearance Checklist
              </h3>
              <table style={{width: '100%', borderCollapse: 'collapse', fontSize: '12pt', lineHeight: 1.5}}>
                <thead>
                  <tr style={{backgroundColor: '#0B1220', color: '#FFFFFF'}}>
                    <th style={{padding: '6px 8px', textAlign: 'left', border: '1px solid #C9DBF5'}}>#</th>
                    <th style={{padding: '6px 8px', textAlign: 'left', border: '1px solid #C9DBF5'}}>
                      Document / Step
                    </th>
                    <th style={{padding: '6px 8px', textAlign: 'left', border: '1px solid #C9DBF5'}}>
                      Verification Note
                    </th>
                    <th style={{padding: '6px 8px', textAlign: 'center', border: '1px solid #C9DBF5'}}>
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ONLINE_CLEARANCE_DOCUMENTS.map((doc, idx) => (
                    <tr key={doc.id}>
                      <td style={{padding: '5px 8px', border: '1px solid #C9DBF5'}}>{idx + 1}</td>
                      <td style={{padding: '5px 8px', border: '1px solid #C9DBF5', fontWeight: 700}}>
                        {doc.name}
                      </td>
                      <td style={{padding: '5px 8px', border: '1px solid #C9DBF5'}}>
                        {doc.verificationNote}
                      </td>
                      <td style={{padding: '5px 8px', border: '1px solid #C9DBF5', textAlign: 'center'}}>
                        {checkedDocs[doc.id] ? '[X] Ready' : '[ ] Pending'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3
                style={{
                  marginTop: '14px',
                  marginBottom: '6px',
                  fontSize: '12pt',
                  fontWeight: 700,
                  color: '#103B82',
                }}
              >
                Physical Clearance Preparation Notes
              </h3>
              <ul style={{margin: 0, paddingLeft: '18px', fontSize: '12pt', lineHeight: 1.5}}>
                {PHYSICAL_CLEARANCE_INSTRUCTIONS.map((inst) => (
                  <li key={inst} style={{marginBottom: '4px'}}>
                    {inst}
                  </li>
                ))}
              </ul>

              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '8px',
                  borderTop: '1px solid #C9DBF5',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '10pt',
                  color: '#334155',
                }}
              >
                <span>University of Delta (UNIDEL), Agbor — Student Preparation Guide</span>
                <span>Page 1 of 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NeedHelpBox
        officeName="Admissions & Faculty Clearance Desks"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
