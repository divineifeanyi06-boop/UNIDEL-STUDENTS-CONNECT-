import React, {useEffect, useMemo, useState} from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {
  SPORTS_BASKETBALL_POSITIONS,
  SPORTS_CAMPUS_OPTIONS,
  SPORTS_FOOTBALL_POSITIONS,
} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {ConfidentialNotice, SubmissionStatusBanner} from '../components/SubmissionFormControls';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface SportsPageProps {
  initialSport?: 'Football' | 'Basketball';
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const SportsPage: React.FC<SportsPageProps> = ({initialSport, onNavigate}) => {
  const [selectedSport, setSelectedSport] = useState<'Football' | 'Basketball'>(
    initialSport || 'Football'
  );
  const [fullName, setFullName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [gender, setGender] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [campus, setCampus] = useState(SPORTS_CAMPUS_OPTIONS[0]);
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState(
    (initialSport || 'Football') === 'Football'
      ? SPORTS_FOOTBALL_POSITIONS[0]
      : SPORTS_BASKETBALL_POSITIONS[0]
  );
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<SubmissionResponse | null>(null);

  useEffect(() => {
    if (initialSport) {
      setSelectedSport(initialSport);
      setPosition(
        initialSport === 'Football'
          ? SPORTS_FOOTBALL_POSITIONS[0]
          : SPORTS_BASKETBALL_POSITIONS[0]
      );
      setErrorMsg('');
      setResult(null);
    }
  }, [initialSport]);

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  const positionOptions =
    selectedSport === 'Football' ? SPORTS_FOOTBALL_POSITIONS : SPORTS_BASKETBALL_POSITIONS;

  const handleSelectSport = (sport: 'Football' | 'Basketball') => {
    setSelectedSport(sport);
    setPosition(
      sport === 'Football' ? SPORTS_FOOTBALL_POSITIONS[0] : SPORTS_BASKETBALL_POSITIONS[0]
    );
    setErrorMsg('');
    setResult(null);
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

    if (!fullName.trim()) {
      setErrorMsg('Please enter your Full Name.');
      return;
    }
    if (matricNumber.trim().length < 4) {
      setErrorMsg('Please enter your Matriculation Number.');
      return;
    }
    if (!gender) {
      setErrorMsg('Please select your Gender.');
      return;
    }
    if (!facultyName || !departmentName) {
      setErrorMsg('Please select your Faculty and Department.');
      return;
    }
    if (!campus) {
      setErrorMsg('Please select your Campus.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setErrorMsg('Please enter a valid Contact Telephone Number.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm the consent statement before submitting your registration.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm('sports-registration', {
        sport: selectedSport,
        fullName: fullName.trim(),
        matricNumber: matricNumber.trim(),
        gender,
        faculty: facultyName,
        department: departmentName,
        campus,
        position,
        phone: phone.trim(),
        consent: consent ? 'true' : 'false',
      });
      if (!response.submitted) {
        setErrorMsg(response.error || 'Unable to complete sports registration.');
        return;
      }
      setResult(response);
      setFullName('');
      setMatricNumber('');
      setGender('');
      setFacultyId('');
      setDepartmentId('');
      setPhone('');
      setConsent(false);
    } catch {
      setErrorMsg('Network error while submitting registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Sports & Faculty Registration"
        purpose="Register interest for UNIDEL faculty football, basketball, and campus sports trials across Main Campus (Agbor), Owa-Alero Campus, and Owa-Oyibu Campus."
        verifiedBy="University Sports Directorate & Student Affairs Division (UNIDEL)"
        lastUpdated="Verified Institutional Registration"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Campus Life', route: '/campus-life'},
          {label: 'Sports & Faculty Registration'},
        ]}
        sectionLinks={[
          {label: 'Football & Basketball', href: '#priority-sports'},
          {label: 'Registration Process', href: '#sports-workflow'},
          {label: `${selectedSport} Registration Form`, href: '#sports-registration-form'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Sport Selector Cards */}
        <Panel id="priority-sports" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Football & Basketball Registration"
            subtitle="Registered UNIDEL students across Agbor, Owa-Alero, and Owa-Oyibu campuses can submit player registration interest below. Trial schedules and fixture notices are released only when confirmed by the Sports Directorate."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {(['Football', 'Basketball'] as const).map((sport) => {
              const active = selectedSport === sport;
              return (
                <button
                  key={sport}
                  type="button"
                  onClick={() => handleSelectSport(sport)}
                  className={`text-left rounded-[8px] p-6 border transition-all flex flex-col justify-between gap-4 ${
                    active
                      ? 'bg-[#071F49] text-white border-[#C8962E] ring-2 ring-[#C8962E]'
                      : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <h3
                        className={`font-heading font-bold text-[22px] ${
                          active ? 'text-white' : 'text-[#071F49]'
                        }`}
                      >
                        {sport}
                      </h3>
                      <span
                        className={`font-ui text-[14px] font-semibold px-2.5 py-1 rounded-[6px] ${
                          active
                            ? 'bg-[#103B82] text-white border border-[#C8962E]'
                            : 'bg-transparent text-[#103B82] border border-[#C9DBF5]'
                        }`}
                      >
                        {active ? 'Selected for Registration' : `Select ${sport}`}
                      </span>
                    </div>

                    <p
                      className={`font-ui text-[15px] leading-relaxed ${
                        active ? 'text-[#E6EFFB]' : 'text-[#334155]'
                      }`}
                    >
                      {sport === 'Football'
                        ? 'Faculty football trials across Goalkeeper, Defender, Midfielder, and Forward positions.'
                        : 'Faculty basketball trials across Point Guard, Shooting Guard, Small Forward, Power Forward, and Centre positions.'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Registration Workflow */}
        <Panel id="sports-workflow" contentClassName="p-6 space-y-4">
          <PanelHeading title="Registration & Routing Process" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-ui text-[14px]">
            {[
              'Choose Football or Basketball as your preferred sport.',
              'Enter your UNIDEL matriculation number, faculty, campus, position, and telephone.',
              'Your entry routes directly to the UNIDEL Sports Desk and Faculty Sports Coordinator.',
              'Retain your generated UNIDEL reference ID for trial verification.',
            ].map((step, i) => (
              <PanelCard
                key={step}
                className="p-3.5 flex items-start gap-2.5"
              >
                <span className="w-6 h-6 rounded-[6px] bg-[#0B1220] text-white font-bold text-[14px] flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-[#334155] leading-snug">{step}</span>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Registration Form */}
        <Panel id="sports-registration-form" contentClassName="p-6 sm:p-8 space-y-5">
          <div className="border-b border-[#C9DBF5] pb-4 flex flex-wrap items-center justify-between gap-3">
            <PanelHeading
              title={`${selectedSport} Player Registration Form`}
              subtitle="Complete all required fields below to register for faculty or university sports selection."
            />
            <span className="font-ui text-[14px] font-semibold uppercase tracking-wider bg-transparent text-[#071F49] border border-[#C9DBF5] px-3 py-1.5 rounded-[6px]">
              Sport: {selectedSport}
            </span>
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
                  htmlFor="sports-name"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Full Name <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="sports-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="sports-matric"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Matriculation Number <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="sports-matric"
                  type="text"
                  value={matricNumber}
                  onChange={(e) => setMatricNumber(e.target.value)}
                  placeholder="Enter your UNIDEL matriculation number"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="sports-gender"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Gender <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sports-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="sports-faculty"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Faculty <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sports-faculty"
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
                  htmlFor="sports-dept"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Department <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sports-dept"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label
                  htmlFor="sports-campus"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Campus <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sports-campus"
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  {SPORTS_CAMPUS_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sports-sport"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Preferred Sport <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sports-sport"
                  value={selectedSport}
                  onChange={(e) => handleSelectSport(e.target.value as 'Football' | 'Basketball')}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  <option value="Football">Football</option>
                  <option value="Basketball">Basketball</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="sports-position"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Position / Role <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="sports-position"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  {positionOptions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sports-phone"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Telephone Number <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="sports-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +234..."
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>
            </div>

            <PanelCard className="p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  id="sports-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#103B82] shrink-0"
                />
                <span className="font-ui text-[14px] text-[#334155] leading-relaxed">
                  <strong className="text-[#0F172A]">Consent Statement:</strong> I confirm that the
                  information submitted above is accurate and consent to my registration being
                  shared with the UNIDEL Sports Directorate and designated Faculty Sports
                  Coordinator for team coordination and trials. <span className="text-[#C62838]">*</span>
                </span>
              </label>
            </PanelCard>

            <ConfidentialNotice text="Player details are treated confidentially, routed only to authorised UNIDEL Sports Directorate and Faculty Sports personnel, and never published publicly." />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="font-ui text-[14px] font-medium text-[#334155]">
                Selected: {selectedSport} ({position}) · {campus}
              </div>
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
              >
                {submitting ? 'Submitting Registration...' : `Submit ${selectedSport} Registration`}
              </button>
            </div>
          </form>
        </Panel>
      </main>

      <NeedHelpBox
        officeName="University Sports Directorate & Student Affairs (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
