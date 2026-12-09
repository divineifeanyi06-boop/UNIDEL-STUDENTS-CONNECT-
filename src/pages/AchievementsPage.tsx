import React, {useMemo, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {ACHIEVEMENT_CATEGORIES} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {
  ConfidentialNotice,
  SecureFileUpload,
  SubmissionStatusBanner,
} from '../components/SubmissionFormControls';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface AchievementsPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({onNavigate}) => {
  const [studentName, setStudentName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [category, setCategory] = useState(ACHIEVEMENT_CATEGORIES[0].title);
  const [achievementTitle, setAchievementTitle] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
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
      setErrorMsg('Please enter the Student / Nominee Name.');
      return;
    }
    if (achievementTitle.trim().length < 4) {
      setErrorMsg('Please enter an Achievement Title.');
      return;
    }
    if (!facultyName || !departmentName) {
      setErrorMsg('Please select the Faculty and Department.');
      return;
    }
    if (details.trim().length < 12) {
      setErrorMsg('Please provide verification details (at least 12 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm(
        'achievement-nomination',
        {
          studentName: studentName.trim(),
          matricNumber: matricNumber.trim(),
          category,
          achievementTitle: achievementTitle.trim(),
          faculty: facultyName,
          department: departmentName,
          details: details.trim(),
        },
        attachment
      );
      if (!response.submitted) {
        setErrorMsg(response.error || 'Could not submit nomination.');
        return;
      }
      setResult(response);
      setStudentName('');
      setMatricNumber('');
      setAchievementTitle('');
      setFacultyId('');
      setDepartmentId('');
      setDetails('');
      setAttachment(null);
    } catch {
      setErrorMsg('Network error while submitting nomination.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Student Achievements & Recognition"
        purpose="Recognising verified UNIDEL student honours across academic research, technology innovation, inter-university sports, and creative competitions."
        verifiedBy="Directorate of Academic Planning & Student Affairs Division (UNIDEL)"
        lastUpdated="Verification Notice Active"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Campus Life', route: '/campus-life'},
          {label: 'Student Achievements'},
        ]}
        sectionLinks={[
          {label: 'Recognition Categories', href: '#achievement-categories'},
          {label: 'Submit for Verification', href: '#nominate-achievement'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Authentic Verification Standard Banner */}
        <Panel contentClassName="p-5">
          <div className="font-ui text-[15px] text-[#334155] leading-relaxed space-y-1">
            <div className="font-bold text-[#071F49]">
              Published Highlights Await Official Verification
            </div>
            <p>
              Individual award recipients and competition winners are featured publicly only after
              official UNIDEL Senate or Student Affairs verification. No fictional student profiles
              or invented awards are displayed. Submit verified accomplishments below for official
              review.
            </p>
          </div>
        </Panel>

        {/* Recognition Categories */}
        <Panel id="achievement-categories" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Categories of Excellence"
            subtitle="Official verification tracks reviewed by UNIDEL Academic Planning and Student Affairs."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ACHIEVEMENT_CATEGORIES.map((item) => (
              <PanelCard
                key={item.id}
                as="article"
                className="p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                      {item.title}
                    </h3>
                    <span className="font-ui text-[14px] font-semibold px-2.5 py-0.5 rounded-[6px] bg-transparent text-[#334155] border border-[#C9DBF5]">
                      Awaiting Verified Entries
                    </span>
                  </div>
                  <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                    {item.summary}
                  </p>
                  <div className="bg-transparent border border-[#C9DBF5] rounded-[6px] p-3 font-ui text-[14px] text-[#334155] space-y-1">
                    <div>
                      <strong className="text-[#0F172A]">Verification Office:</strong> {item.verificationOffice}
                    </div>
                    <div>{item.requirements}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCategory(item.title);
                    document.getElementById('nominate-achievement')?.scrollIntoView({behavior: 'smooth'});
                  }}
                  className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2 min-h-[40px] self-start inline-flex items-center gap-1"
                >
                  <span>Select Category for Verification</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Official Nomination / Verification Form */}
        <Panel id="nominate-achievement" contentClassName="p-6 sm:p-8 space-y-5">
          <div className="border-b border-[#C9DBF5] pb-4">
            <PanelHeading
              title="Submit Student Achievement for Verification"
              subtitle="Submit verified awards, research publications, technology prototypes, or sporting honours for review by Student Affairs and Directorate of Academic Planning."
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
                  htmlFor="ach-name"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Student / Nominee Full Name <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="ach-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter full name of student"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="ach-matric"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Matriculation Number <span className="font-normal text-[#334155]">(optional)</span>
                </label>
                <input
                  id="ach-matric"
                  type="text"
                  value={matricNumber}
                  onChange={(e) => setMatricNumber(e.target.value)}
                  placeholder="Enter matriculation number"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="ach-category"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Achievement Category <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="ach-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  {ACHIEVEMENT_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ach-title"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Achievement / Award Title <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="ach-title"
                  type="text"
                  value={achievementTitle}
                  onChange={(e) => setAchievementTitle(e.target.value)}
                  placeholder="e.g. National Debate Finalist or Research Grant Recipient"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="ach-faculty"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Faculty <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="ach-faculty"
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
                  htmlFor="ach-dept"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Department <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="ach-dept"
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
                htmlFor="ach-details"
                className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
              >
                Verification Details <span className="text-[#C62838]">*</span>
              </label>
              <textarea
                id="ach-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="State the awarding body, date, competition or publication citation, and Faculty Officer contact for verification..."
                className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5"
              />
            </div>

            <SecureFileUpload
              id="ach-attachment"
              label="Optional Supporting Certificate or Letter"
              file={attachment}
              onFileChange={setAttachment}
            />

            <ConfidentialNotice text="Submitted achievement nominations and documents are reviewed privately by authorised Student Affairs and Directorate of Academic Planning officers before any public listing is approved." />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
              >
                {submitting ? 'Submitting...' : 'Submit for Verification'}
              </button>
            </div>
          </form>
        </Panel>
      </main>

      <NeedHelpBox
        officeName="Student Affairs Division & Directorate of Academic Planning (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
