import React, {useMemo, useRef, useState} from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {SOCIOCULTURAL_ASSOCIATIONS} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {ConfidentialNotice, SubmissionStatusBanner} from '../components/SubmissionFormControls';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface AssociationsPageProps {
  initialAssocId?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const AssociationsPage: React.FC<AssociationsPageProps> = ({
  initialAssocId,
  onNavigate,
}) => {
  const defaultAssoc =
    SOCIOCULTURAL_ASSOCIATIONS.find((a) => a.id === initialAssocId)?.name ||
    SOCIOCULTURAL_ASSOCIATIONS[0].name;

  const [associationName, setAssociationName] = useState(defaultAssoc);
  const [studentName, setStudentName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<SubmissionResponse | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  const selectAssociation = (name: string) => {
    setAssociationName(name);
    setErrorMsg('');
    setResult(null);
    formRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setResult(null);

    if (honeypot.trim().length > 0) {
      return;
    }

    const facultyName = FACULTIES.find((f) => f.id === facultyId)?.name || '';
    const departmentName = DEPARTMENTS.find((d) => d.id === departmentId)?.name || '';

    if (!studentName.trim()) {
      setErrorMsg('Please enter your Full Name.');
      return;
    }
    if (matricNumber.trim().length < 4) {
      setErrorMsg('Please enter your Matriculation Number.');
      return;
    }
    if (!facultyName || !departmentName) {
      setErrorMsg('Please select your Faculty and Department.');
      return;
    }
    if (!contactInfo.trim() || contactInfo.trim().length < 5) {
      setErrorMsg('Please enter a valid Email or Phone Contact.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm('association-membership', {
        associationName,
        studentName: studentName.trim(),
        matricNumber: matricNumber.trim(),
        faculty: facultyName,
        department: departmentName,
        contactInfo: contactInfo.trim(),
      });
      if (!response.submitted) {
        setErrorMsg(response.error || 'Unable to submit membership request.');
        return;
      }
      setResult(response);
      setStudentName('');
      setMatricNumber('');
      setFacultyId('');
      setDepartmentId('');
      setContactInfo('');
    } catch {
      setErrorMsg('Network error while submitting membership request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Sociocultural Associations"
        purpose="Connect with fellow UNIDEL students across cultural heritage communities while respecting Student Affairs registration verification."
        verifiedBy="Student Affairs Division — Associations & Societies Desk (UNIDEL)"
        lastUpdated="Verification Notice Active"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Campus Life', route: '/campus-life'},
          {label: 'Sociocultural Associations'},
        ]}
        sectionLinks={[
          {label: 'Cultural Communities', href: '#assoc-list'},
          {label: 'Membership Request Form', href: '#assoc-request-form'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Status Distinction Notice */}
        <Panel contentClassName="p-5">
          <div className="font-ui text-[15px] text-[#334155] leading-relaxed space-y-1">
            <div className="font-bold text-[#071F49]">Student Affairs Verification Notice</div>
            <p>
              The sociocultural groups below are currently marked{' '}
              <strong className="text-[#0F172A]">Awaiting Student Affairs Verification</strong>.
              Unverified external WhatsApp group links or private phone contacts are never invented.
              Use the membership form below to register interest through the Student Affairs
              Associations Desk.
            </p>
          </div>
        </Panel>

        {/* Association Cards */}
        <Panel id="assoc-list" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Sociocultural Community Channels"
            subtitle="Select a cultural student community below to submit an enquiry or membership request."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SOCIOCULTURAL_ASSOCIATIONS.map((assoc) => (
              <PanelCard
                key={assoc.id}
                as="article"
                className="p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h3 className="font-heading font-bold text-[19px] text-[#071F49] leading-snug">
                      {assoc.name}
                    </h3>
                    <span className="font-ui text-[14px] font-semibold px-2.5 py-1 rounded-[6px] bg-transparent text-[#071F49] border border-[#C9DBF5]">
                      {assoc.status}
                    </span>
                  </div>

                  <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                    {assoc.shortDescription}
                  </p>
                  <p className="font-ui text-[14px] text-[#334155] bg-transparent border border-[#C9DBF5] rounded-[6px] p-3 leading-relaxed">
                    <strong className="text-[#0F172A]">Status Note:</strong> {assoc.enquiryNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => selectAssociation(assoc.name)}
                  className="cta unidel-btn-gold w-full font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
                >
                  Request Membership
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Membership Request Form */}
        <div id="assoc-request-form" ref={formRef}>
          <Panel contentClassName="p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#C9DBF5] pb-4">
              <PanelHeading
                title="Association Membership Enquiry Form"
                subtitle="Register your cultural community membership interest for routing through the UNIDEL Student Affairs Associations Desk."
              />
            </div>

            <SubmissionStatusBanner
              result={result}
              errorMsg={errorMsg}
              onReset={() => setResult(null)}
            />

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="_gotcha"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="assoc-select"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Select Association <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="assoc-select"
                    value={associationName}
                    onChange={(e) => setAssociationName(e.target.value)}
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  >
                    {SOCIOCULTURAL_ASSOCIATIONS.map((a) => (
                      <option key={a.id} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="assoc-name"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Full Name <span className="text-[#C62838]">*</span>
                  </label>
                  <input
                    id="assoc-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your full name"
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="assoc-matric"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Matriculation Number <span className="text-[#C62838]">*</span>
                  </label>
                  <input
                    id="assoc-matric"
                    type="text"
                    value={matricNumber}
                    onChange={(e) => setMatricNumber(e.target.value)}
                    placeholder="Enter your matriculation number"
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="assoc-contact"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Email or Phone Contact <span className="text-[#C62838]">*</span>
                  </label>
                  <input
                    id="assoc-contact"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="e.g. name@example.com or +234..."
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="assoc-faculty"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Faculty <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="assoc-faculty"
                    value={facultyId}
                    onChange={(e) => {
                      setFacultyId(e.target.value);
                      setDepartmentId('');
                    }}
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  >
                    <option value="">Select Faculty</option>
                    {FACULTIES.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="assoc-dept"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Department <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="assoc-dept"
                    value={departmentId}
                    disabled={!facultyId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px] disabled:bg-[#E6EFFB] disabled:text-[#334155]"
                  >
                    <option value="">
                      {facultyId ? 'Select Department' : 'Select Faculty First'}
                    </option>
                    {filteredDepartments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <ConfidentialNotice text="Membership requests are treated confidentially, routed only to authorised Student Affairs / Associations personnel, and never published publicly." />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
                >
                  {submitting ? 'Submitting...' : 'Submit Membership Request'}
                </button>
              </div>
            </form>
          </Panel>
        </div>
      </main>

      <NeedHelpBox
        officeName="Student Affairs Division — Associations Desk (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
