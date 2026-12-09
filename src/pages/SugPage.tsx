import React, {useMemo, useState} from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {
  SUG_ARMS,
  SUG_CONTACT_OFFICES,
  SUG_MESSAGE_CATEGORIES,
} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {ConfidentialNotice, SubmissionStatusBanner} from '../components/SubmissionFormControls';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface SugPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

const SUG_PARTICIPATION_POINTS = [
  'Represent student academic, shuttle, and campus welfare concerns through structured university channels.',
  'Develop accountable leadership, policy deliberation, and administrative communication skills.',
  'Collaborate constructively with Student Affairs across Agbor, Owa-Alero, and Owa-Oyibu campuses.',
  'Support freshers orientation, inter-faculty sports, and verified campus community events.',
];

export const SugPage: React.FC<SugPageProps> = ({onNavigate}) => {
  const [recipientOffice, setRecipientOffice] = useState(SUG_CONTACT_OFFICES[0]);
  const [studentName, setStudentName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [category, setCategory] = useState(SUG_MESSAGE_CATEGORIES[0]);
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<SubmissionResponse | null>(null);

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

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
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!facultyName || !departmentName) {
      setErrorMsg('Please select your faculty and department.');
      return;
    }
    if (details.trim().length < 10) {
      setErrorMsg('Please provide clear message details (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm('sug-contact', {
        recipientOffice,
        studentName: studentName.trim(),
        matricNumber: matricNumber.trim(),
        faculty: facultyName,
        department: departmentName,
        category,
        details: details.trim(),
      });
      if (!response.submitted) {
        setErrorMsg(response.error || 'Could not submit your message.');
        return;
      }
      setResult(response);
      setStudentName('');
      setMatricNumber('');
      setFacultyId('');
      setDepartmentId('');
      setDetails('');
    } catch {
      setErrorMsg('Network error while routing your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Student Union Government (SUG)"
        purpose="Explore UNIDEL student governance structures, representative responsibilities, verified leadership status, and the official Student Government enquiry form."
        verifiedBy="Student Affairs Division & Office of the Registrar (UNIDEL)"
        lastUpdated="Verified Institutional Summary"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Campus Life', route: '/campus-life'},
          {label: 'Student Union Government'},
        ]}
        sectionLinks={[
          {label: 'Governance Structure', href: '#sug-arms'},
          {label: 'Leadership Roster Status', href: '#sug-directory'},
          {label: 'Student Participation', href: '#sug-participation'},
          {label: 'Contact SUG', href: '#contact-sug'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Governance Structure */}
        <Panel id="sug-arms" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Student Governance Structure"
            subtitle="Student Union Government operates alongside Student Affairs to represent student welfare across all 11 faculties and three UNIDEL campuses."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUG_ARMS.map((arm) => (
              <PanelCard
                key={arm.id}
                as="article"
                className="p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="pb-3 border-b border-[#D4E2F7]">
                    <h3 className="font-heading font-bold text-[19px] text-[#071F49] leading-snug">
                      {arm.title}
                    </h3>
                  </div>

                  <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">{arm.summary}</p>

                  <ul className="space-y-2 list-disc pl-5 font-ui text-[15px] text-[#334155]">
                    {arm.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Honest Leadership Directory Notice */}
        <Panel id="sug-directory" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Student Union Leadership Roster"
            subtitle="Official SUG leadership names and contacts pending confirmation from Student Affairs."
            rightSlot={
              <span className="font-ui text-[14px] font-semibold px-3 py-1.5 rounded-[6px] bg-transparent border border-[#C9DBF5] text-[#071F49]">
                Pending Student Affairs Confirmation
              </span>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                arm: 'Executive Structure Desks',
                offices: [
                  'Office of the SUG President',
                  'Office of the General Secretary',
                  'Office of the Welfare Director',
                  'Office of the Director of Sports',
                ],
              },
              {
                arm: 'Representative / Council Desks',
                offices: [
                  'Students’ Representative Council Secretariat',
                  'Faculty Representative Delegates',
                  'Student Affairs Advisory Liaison',
                ],
              },
            ].map((group) => (
              <PanelCard key={group.arm} className="p-5 space-y-2.5">
                <div className="font-heading font-bold text-[17px] text-[#071F49] pb-2 border-b border-[#D4E2F7]">
                  {group.arm}
                </div>
                <ul className="space-y-2 font-ui text-[14px] text-[#334155]">
                  {group.offices.map((office) => (
                    <li key={office} className="flex items-center justify-between gap-2">
                      <span className="text-[#0F172A] font-medium">{office}</span>
                      <span className="text-[14px] italic text-[#334155] shrink-0">
                        Pending confirmation
                      </span>
                    </li>
                  ))}
                </ul>
              </PanelCard>
            ))}
          </div>

          <PanelCard className="p-4">
            <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
              <strong className="text-[#0F172A]">Verification Policy:</strong> Unverified personal
              phone numbers or social handles are intentionally omitted. Use the official Student
              Government form below to reach the union secretariat or Student Affairs advisory desk.
            </p>
          </PanelCard>
        </Panel>

        {/* Benefits of Participation */}
        <section
          id="sug-participation"
          className="bg-[#071F49] text-white rounded-[8px] p-6 sm:p-8 border-t-[3px] border-[#C8962E] space-y-5"
        >
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-[22px] lg:text-[26px] text-white">
              Student Participation &amp; Leadership
            </h2>
            <p className="font-ui text-[16px] text-[#E6EFFB]">
              Responsible student representation strengthens campus welfare and academic life across
              all UNIDEL campuses.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {SUG_PARTICIPATION_POINTS.map((benefit) => (
              <div
                key={benefit}
                className="bg-[#0B1220] border border-[#103B82] rounded-[8px] p-4"
              >
                <p className="font-ui text-[15px] text-white leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Student Government Form */}
        <Panel id="contact-sug" contentClassName="p-6 sm:p-8 space-y-5">
          <div className="border-b border-[#C9DBF5] pb-4">
            <PanelHeading
              title="Contact Student Government"
              subtitle="Submit an enquiry, welfare suggestion, or student representation message to the selected SUG office."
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
                  htmlFor="sug-office"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Recipient Office <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sug-office"
                  value={recipientOffice}
                  onChange={(e) => setRecipientOffice(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  {SUG_CONTACT_OFFICES.map((office) => (
                    <option key={office} value={office}>
                      {office}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sug-category"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Message Category <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sug-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  {SUG_MESSAGE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sug-name"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Student Name <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="sug-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="sug-matric"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Matriculation Number <span className="font-normal text-[#334155]">(if issued)</span>
                </label>
                <input
                  id="sug-matric"
                  type="text"
                  value={matricNumber}
                  onChange={(e) => setMatricNumber(e.target.value)}
                  placeholder="Optional for newly admitted students"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sug-faculty"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Faculty <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sug-faculty"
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
                  htmlFor="sug-dept"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Department <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sug-dept"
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

            <div>
              <label
                htmlFor="sug-details"
                className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
              >
                Enquiry or Concern <span className="text-[#C62838]">*</span>
              </label>
              <textarea
                id="sug-details"
                rows={5}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Write your enquiry, concern, or student welfare proposal clearly..."
                className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5"
              />
            </div>

            <ConfidentialNotice text="Messages submitted here are treated confidentially, routed only to the selected Student Government office and Student Affairs advisory desk, and never published publicly." />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
              >
                {submitting ? 'Sending...' : 'Send Message to Student Government'}
              </button>
            </div>
          </form>
        </Panel>
      </main>

      <NeedHelpBox
        officeName="Student Affairs Division (SUG Advisory Desk)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
