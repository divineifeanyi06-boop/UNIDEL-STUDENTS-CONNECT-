import React, {useMemo, useState} from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {WELFARE_CATEGORIES} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {
  ConfidentialNotice,
  SecureFileUpload,
  SubmissionStatusBanner,
} from '../components/SubmissionFormControls';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface WelfareCentrePageProps {
  initialCategory?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
  onOpenSuggestionModal?: () => void;
}

const CONTACT_METHOD_OPTIONS = [
  'Email',
  'Telephone Call',
  'In-Person Student Affairs Appointment',
  'No direct follow-up needed',
];

export const WelfareCentrePage: React.FC<WelfareCentrePageProps> = ({
  initialCategory,
  onNavigate,
  onOpenSuggestionModal,
}) => {
  const matchedCat =
    WELFARE_CATEGORIES.find((c) => c.title.toLowerCase() === (initialCategory || '').toLowerCase())
      ?.title || WELFARE_CATEGORIES[0].title;

  const [category, setCategory] = useState(matchedCat);
  const [anonymous, setAnonymous] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState(CONTACT_METHOD_OPTIONS[0]);
  const [contactDetail, setContactDetail] = useState('');
  const [details, setDetails] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<SubmissionResponse | null>(null);

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  const activeCategoryNote =
    WELFARE_CATEGORIES.find((w) => w.title === category)?.routingNote ||
    'Directed to the UNIDEL Student Affairs Division.';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setResult(null);

    if (honeypot.trim().length > 0) {
      return;
    }

    const facultyName = FACULTIES.find((f) => f.id === facultyId)?.name || 'Not disclosed';
    const departmentName = DEPARTMENTS.find((d) => d.id === departmentId)?.name || 'Not disclosed';

    if (!anonymous && !studentName.trim() && !contactDetail.trim()) {
      setErrorMsg(
        'Please enter your name or contact information, or tick the anonymous reporting option.'
      );
      return;
    }

    if (
      !anonymous &&
      (preferredContactMethod === 'Email' || preferredContactMethod === 'Telephone Call') &&
      !contactDetail.trim()
    ) {
      setErrorMsg(`Please enter your contact detail for ${preferredContactMethod}.`);
      return;
    }

    if (
      !anonymous &&
      preferredContactMethod === 'Email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactDetail.trim())
    ) {
      setErrorMsg('Please enter a valid Email address for follow-up.');
      return;
    }

    if (details.trim().length < 10) {
      setErrorMsg('Please provide clear details of your concern or enquiry (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm(
        'welfare-feedback',
        {
          anonymous: anonymous ? 'true' : 'false',
          category,
          studentName: anonymous ? '' : studentName.trim(),
          matricNumber: anonymous ? '' : matricNumber.trim(),
          faculty: facultyName,
          department: departmentName,
          preferredContactMethod: anonymous ? 'Anonymous Submission' : preferredContactMethod,
          contactDetail: anonymous ? '' : contactDetail.trim(),
          details: details.trim(),
        },
        attachment
      );
      if (!response.submitted) {
        setErrorMsg(response.error || 'Could not record your welfare report.');
        return;
      }
      setResult(response);
      setStudentName('');
      setMatricNumber('');
      setFacultyId('');
      setDepartmentId('');
      setContactDetail('');
      setDetails('');
      setAttachment(null);
      setAnonymous(false);
    } catch {
      setErrorMsg('Network error while submitting your welfare request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Student Welfare & Feedback Centre"
        purpose="Report bullying, harassment, union concerns, faculty challenges, accommodation issues, or academic difficulties confidentially—with optional anonymous reporting and file upload."
        verifiedBy="Student Affairs Division & Welfare Review Panel (UNIDEL)"
        lastUpdated="Confidential Reporting Channel"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'Student Welfare & Feedback Centre'}]}
        sectionLinks={[
          {label: 'Supported Categories', href: '#welfare-categories'},
          {label: 'Submit Report or Feedback', href: '#welfare-form'},
          {label: 'Confidential Handling', href: '#welfare-privacy'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Exact 8 Categories */}
        <Panel id="welfare-categories" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Select Category of Concern"
            subtitle="Choose the category below that best reflects your feedback, welfare concern, or enquiries."
            rightSlot={
              onOpenSuggestionModal ? (
                <button
                  type="button"
                  onClick={onOpenSuggestionModal}
                  className="unidel-btn-secondary font-ui text-[14px] px-4 py-2 min-h-[42px]"
                >
                  Open Quick Suggestion Form
                </button>
              ) : undefined
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {WELFARE_CATEGORIES.map((item) => {
              const selected = category === item.title;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setCategory(item.title)}
                  className={`text-left rounded-[8px] p-4 border transition-colors ${
                    selected
                      ? 'bg-[#071F49] text-white border-[#C8962E] ring-1 ring-[#C8962E]'
                      : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                  }`}
                >
                  <div
                    className={`font-heading font-bold text-[16px] ${
                      selected ? 'text-white' : 'text-[#071F49]'
                    }`}
                  >
                    {item.title}
                  </div>
                  <p
                    className={`font-ui text-[14px] mt-1 leading-snug ${
                      selected ? 'text-[#E6EFFB]' : 'text-[#334155]'
                    }`}
                  >
                    {item.routingNote}
                  </p>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Form + Sidebar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div id="welfare-form" className="lg:col-span-8">
            <Panel contentClassName="p-6 sm:p-8 space-y-5">
              <div className="border-b border-[#C9DBF5] pb-4">
                <PanelHeading
                  title="Submit Welfare Report or Feedback"
                  subtitle={`Routing channel: ${activeCategoryNote}`}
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
                <div>
                  <label
                    htmlFor="welfare-category"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Category of Concern <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="welfare-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  >
                    {WELFARE_CATEGORIES.map((w) => (
                      <option key={w.title} value={w.title}>
                        {w.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Anonymous Reporting Toggle */}
                <PanelCard className="p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="welfare-anonymous"
                      type="checkbox"
                      checked={anonymous}
                      onChange={(e) => setAnonymous(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#103B82] shrink-0"
                    />
                    <span className="font-ui text-[14px] text-[#334155] leading-relaxed">
                      <strong className="text-[#0F172A]">Submit anonymously</strong> — Check this box
                      if you prefer not to disclose your name, matriculation number, or personal
                      contact details.
                    </span>
                  </label>
                </PanelCard>

                {!anonymous && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="welfare-name"
                          className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                        >
                          Full Name <span className="font-normal text-[#334155]">(optional if contact provided)</span>
                        </label>
                        <input
                          id="welfare-name"
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Enter your full name"
                          className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="welfare-matric"
                          className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                        >
                          Matriculation Number{' '}
                          <span className="font-normal text-[#334155]">(optional)</span>
                        </label>
                        <input
                          id="welfare-matric"
                          type="text"
                          value={matricNumber}
                          onChange={(e) => setMatricNumber(e.target.value)}
                          placeholder="Optional"
                          className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="welfare-contact-method"
                          className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                        >
                          Preferred Follow-Up Method
                        </label>
                        <select
                          id="welfare-contact-method"
                          value={preferredContactMethod}
                          onChange={(e) => setPreferredContactMethod(e.target.value)}
                          className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                        >
                          {CONTACT_METHOD_OPTIONS.map((method) => (
                            <option key={method} value={method}>
                              {method}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="welfare-contact-detail"
                          className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                        >
                          Email or Phone Number{' '}
                          <span className="font-normal text-[#334155]">(for follow-up)</span>
                        </label>
                        <input
                          id="welfare-contact-detail"
                          type="text"
                          value={contactDetail}
                          onChange={(e) => setContactDetail(e.target.value)}
                          placeholder={
                            preferredContactMethod === 'Email'
                              ? 'e.g. student@example.com'
                              : preferredContactMethod === 'Telephone Call'
                              ? 'e.g. +234...'
                              : 'Optional contact note'
                          }
                          className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="welfare-faculty"
                      className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                    >
                      Faculty <span className="font-normal text-[#334155]">(optional)</span>
                    </label>
                    <select
                      id="welfare-faculty"
                      value={facultyId}
                      onChange={(e) => {
                        setFacultyId(e.target.value);
                        setDepartmentId('');
                      }}
                      className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                    >
                      <option value="">Select Faculty (Optional)</option>
                      {FACULTIES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="welfare-dept"
                      className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                    >
                      Department <span className="font-normal text-[#334155]">(optional)</span>
                    </label>
                    <select
                      id="welfare-dept"
                      value={departmentId}
                      disabled={!facultyId}
                      onChange={(e) => setDepartmentId(e.target.value)}
                      className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px] disabled:bg-[#E6EFFB] disabled:text-[#334155]"
                    >
                      <option value="">
                        {facultyId ? 'Select Department (Optional)' : 'Select Faculty First'}
                      </option>
                      {filteredDepartments.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="welfare-details"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Detailed Message <span className="text-[#C62838]">*</span>
                  </label>
                  <textarea
                    id="welfare-details"
                    rows={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe the incident, dates, campus location (Agbor, Owa-Alero, or Owa-Oyibu), or enquiry details..."
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5"
                  />
                </div>

                <SecureFileUpload
                  id="welfare-attachment"
                  label="Upload Supporting Documents, Images or PDF Evidence"
                  file={attachment}
                  onFileChange={setAttachment}
                />

                <ConfidentialNotice text="Reports submitted here are treated confidentially, routed only to authorised Student Affairs / Welfare personnel, and never published publicly." />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-busy={submitting}
                    className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
                  >
                    {submitting ? 'Submitting Report...' : 'Submit Confidential Report'}
                  </button>
                </div>
              </form>
            </Panel>
          </div>

          {/* Privacy & Routing Sidebar */}
          <aside id="welfare-privacy" className="lg:col-span-4 space-y-5">
            <div className="bg-[#071F49] text-white rounded-[8px] p-6 border-t-[3px] border-[#C8962E] space-y-3">
              <h3 className="font-heading font-bold text-[19px] text-white">
                Confidential Handling Policy
              </h3>
              <p className="font-ui text-[15px] text-[#E6EFFB] leading-relaxed">
                Reports submitted here are treated confidentially, routed only to authorised Student
                Affairs / Welfare personnel, and never published publicly.
              </p>
              <ul className="space-y-2 list-disc pl-5 font-ui text-[14px] text-[#E6EFFB]">
                <li>
                  <strong>Harassment &amp; Discrimination:</strong> Student Affairs Division &amp;
                  Welfare Review Panel (Restricted Access)
                </li>
                <li>
                  <strong>Academic &amp; Faculty Matters:</strong> Directorate of Academic Planning
                  &amp; Faculty Desk
                </li>
                <li>
                  <strong>Accommodation &amp; General Welfare:</strong> Student Affairs Housing
                  &amp; Welfare Desk
                </li>
              </ul>
            </div>

            <Panel contentClassName="p-5 space-y-2.5">
              <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                Direct Official Contact
              </h3>
              <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
                Students may also report urgent matters directly at the Student Affairs Office on
                Main Campus, Agbor or write officially via{' '}
                <a
                  href={`mailto:${UNIVERSITY_CONTACT.email}`}
                  className="font-semibold text-[#103B82] hover:underline"
                >
                  {UNIVERSITY_CONTACT.email}
                </a>
                .
              </p>
            </Panel>
          </aside>
        </section>
      </main>

      <NeedHelpBox
        officeName="Student Affairs Division — Welfare Desk (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
