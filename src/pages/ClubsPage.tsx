import React, {useMemo, useRef, useState} from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {CLUB_CATEGORIES} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {ConfidentialNotice, SubmissionStatusBanner} from '../components/SubmissionFormControls';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface ClubsPageProps {
  initialClubId?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const ClubsPage: React.FC<ClubsPageProps> = ({initialClubId, onNavigate}) => {
  const defaultClub =
    CLUB_CATEGORIES.find((c) => c.id === initialClubId)?.name || CLUB_CATEGORIES[0].name;

  const [clubCategory, setClubCategory] = useState(defaultClub);
  const [studentName, setStudentName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<SubmissionResponse | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  const handleSelectClub = (name: string) => {
    setClubCategory(name);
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
    if (!facultyName || !departmentName) {
      setErrorMsg('Please select your Faculty and Department.');
      return;
    }
    if (details.trim().length < 8) {
      setErrorMsg('Please describe your interest or enquiry (at least 8 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm('club-enquiry', {
        clubCategory,
        studentName: studentName.trim(),
        matricNumber: matricNumber.trim(),
        faculty: facultyName,
        department: departmentName,
        phone: phone.trim(),
        details: details.trim(),
      });
      if (!response.submitted) {
        setErrorMsg(response.error || 'Could not submit enquiry.');
        return;
      }
      setResult(response);
      setStudentName('');
      setMatricNumber('');
      setFacultyId('');
      setDepartmentId('');
      setPhone('');
      setDetails('');
    } catch {
      setErrorMsg('Network error while submitting enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Clubs, Societies & Creative Communities"
        purpose="Explore technology, debate, entrepreneurship, creative arts, and volunteer interest communities across UNIDEL with transparent Student Affairs charter verification notices."
        verifiedBy="Student Affairs Division — Clubs & Societies Registration Desk (UNIDEL)"
        lastUpdated="Verification Notice Active"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Campus Life', route: '/campus-life'},
          {label: 'Clubs & Societies'},
        ]}
        sectionLinks={[
          {label: 'Charter Status Notice', href: '#clubs-status'},
          {label: 'Community Categories', href: '#clubs-grid'},
          {label: 'Enquiry Form', href: '#club-enquiry-form'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Explicit Confirmed vs Pending Verification Distinction */}
        <section id="clubs-status" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Panel contentClassName="p-5 space-y-2 h-full">
            <h2 className="font-heading font-bold text-[19px] text-[#071F49]">
              Confirmed Chartered Clubs
            </h2>
            <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
              No finalised club charter roster has been published yet. Verified UNIDEL clubs,
              departmental societies, and Faculty Staff Patrons are listed only after formal Student
              Affairs ratification.
            </p>
          </Panel>

          <Panel contentClassName="p-5 space-y-2 h-full">
            <h2 className="font-heading font-bold text-[19px] text-[#071F49]">
              Recognition Verification Pending
            </h2>
            <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
              The five broad interest tracks below let students express interest or submit
              society registration enquiries directly to the Student Affairs Clubs Desk.
            </p>
          </Panel>
        </section>

        {/* Club Categories */}
        <Panel id="clubs-grid" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Student Club & Society Categories"
            subtitle="Select a community focus area below to request information or submit a registration enquiry."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLUB_CATEGORIES.map((club) => (
              <PanelCard
                key={club.id}
                as="article"
                className="p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h3 className="font-heading font-bold text-[18px] text-[#071F49] leading-snug">
                      {club.name}
                    </h3>
                    <span className="font-ui text-[14px] font-semibold px-2.5 py-0.5 rounded-[6px] bg-transparent text-[#071F49] border border-[#C9DBF5]">
                      {club.status}
                    </span>
                  </div>
                  <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                    {club.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {club.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="font-ui text-[14px] px-2.5 py-1 rounded-[6px] bg-transparent border border-[#C9DBF5] text-[#0F172A]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectClub(club.name)}
                  className="cta unidel-btn-gold w-full font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
                >
                  Request Membership / Enquire
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Enquiry Form */}
        <div id="club-enquiry-form" ref={formRef}>
          <Panel contentClassName="p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#C9DBF5] pb-4">
              <PanelHeading
                title="Club & Society Enquiry Form"
                subtitle="Submit your interest to join an active group or enquire about club recognition through Student Affairs."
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
                    htmlFor="club-select"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Community Area <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="club-select"
                    value={clubCategory}
                    onChange={(e) => setClubCategory(e.target.value)}
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  >
                    {CLUB_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="club-name"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Full Name <span className="text-[#C62838]">*</span>
                  </label>
                  <input
                    id="club-name"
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
                    htmlFor="club-matric"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Matriculation Number <span className="font-normal text-[#334155]">(optional)</span>
                  </label>
                  <input
                    id="club-matric"
                    type="text"
                    value={matricNumber}
                    onChange={(e) => setMatricNumber(e.target.value)}
                    placeholder="Enter matriculation number if issued"
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="club-phone"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Phone or Email <span className="font-normal text-[#334155]">(optional)</span>
                  </label>
                  <input
                    id="club-phone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +234... or email"
                    className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="club-faculty"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Faculty <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="club-faculty"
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
                    htmlFor="club-dept"
                    className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                  >
                    Department <span className="text-[#C62838]">*</span>
                  </label>
                  <select
                    id="club-dept"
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
                  htmlFor="club-details"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Your Interest or Enquiry <span className="text-[#C62838]">*</span>
                </label>
                <textarea
                  id="club-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe your club interest, proposed society details, or enquiry..."
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5"
                />
              </div>

              <ConfidentialNotice text="Your club enquiry is treated confidentially, routed only to authorised Student Affairs personnel, and never published publicly." />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
                >
                  {submitting ? 'Submitting...' : 'Submit Club Request'}
                </button>
              </div>
            </form>
          </Panel>
        </div>
      </main>

      <NeedHelpBox
        officeName="Student Affairs Division — Clubs & Societies Desk (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
