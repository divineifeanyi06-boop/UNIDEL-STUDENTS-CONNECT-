import React, {useMemo, useState} from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {INNOVATION_CATEGORIES} from '../data/campusLifeData';
import {SubmissionResponse, submitInstitutionalForm} from '../services/submissionService';
import {
  ConfidentialNotice,
  SecureFileUpload,
  SubmissionStatusBanner,
} from '../components/SubmissionFormControls';
import {Panel, PanelHeading} from '../components/Panel';

interface InnovationHubPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const InnovationHubPage: React.FC<InnovationHubPageProps> = ({onNavigate}) => {
  const [studentName, setStudentName] = useState('');
  const [matricNumber, setMatricNumber] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [ideaTitle, setIdeaTitle] = useState('');
  const [category, setCategory] = useState(INNOVATION_CATEGORIES[0]);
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
      setErrorMsg('Please enter your Student Name.');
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
    if (ideaTitle.trim().length < 4) {
      setErrorMsg('Please enter an Idea Title (at least 4 characters).');
      return;
    }
    if (details.trim().length < 15) {
      setErrorMsg('Please provide a clear Detailed Description (at least 15 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInstitutionalForm(
        'innovation-idea',
        {
          studentName: studentName.trim(),
          matricNumber: matricNumber.trim(),
          faculty: facultyName,
          department: departmentName,
          ideaTitle: ideaTitle.trim(),
          category,
          details: details.trim(),
        },
        attachment
      );
      if (!response.submitted) {
        setErrorMsg(response.error || 'Could not submit proposal.');
        return;
      }
      setResult(response);
      setStudentName('');
      setMatricNumber('');
      setFacultyId('');
      setDepartmentId('');
      setIdeaTitle('');
      setDetails('');
      setAttachment(null);
    } catch {
      setErrorMsg('Network error while uploading your idea. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="UNIDEL Innovation & Idea Hub"
        purpose="Submit student technology concepts, research ideas, campus environment solutions, and entrepreneurship proposals supporting Project RAISE UNIDEL Higher."
        verifiedBy="Centre for Entrepreneurship Development & ICT Innovation Desk (UNIDEL)"
        lastUpdated="Verified Submission Portal"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Campus Life', route: '/campus-life'},
          {label: 'Innovation & Idea Hub'},
        ]}
        sectionLinks={[
          {label: 'Proposal Categories', href: '#innovation-areas'},
          {label: 'Submit an Idea', href: '#innovation-submit'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Highlight Banner + Categories */}
        <section
          id="innovation-areas"
          className="bg-[#071F49] text-white rounded-[8px] p-6 sm:p-8 border-t-[3px] border-[#C8962E] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-heading font-bold text-[24px] leading-snug text-white">
              Submit Proposals for Review
            </h2>
            <p className="font-ui text-[15px] sm:text-[16px] text-[#E6EFFB] leading-relaxed">
              Share software tools, research initiatives, campus environment improvements, and
              entrepreneurship concepts aligned with UNIDEL’s innovation mission.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {INNOVATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`text-left rounded-[6px] px-4 py-3 border transition-colors font-ui text-[14px] font-semibold ${
                  category === cat
                    ? 'bg-[#103B82] text-white border-[#C8962E] ring-1 ring-[#C8962E]'
                    : 'bg-[#0B1220] text-[#E6EFFB] border-[#103B82] hover:bg-[#103B82]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <Panel contentClassName="p-4 sm:p-5">
          <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
            <strong className="text-[#0F172A]">Review Notice:</strong> Submitting an idea logs your
            proposal for confidential review by the designated UNIDEL academic and entrepreneurship
            panel. Submission does not imply automatic project funding or institutional adoption.
          </p>
        </Panel>

        {/* Submission Form */}
        <Panel id="innovation-submit" contentClassName="p-6 sm:p-8 space-y-5">
          <div className="border-b border-[#C9DBF5] pb-4">
            <PanelHeading
              title="Submit Your Innovation or Proposal"
              subtitle="Provide clear project details below and optionally attach a concept note or sketch."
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
                  htmlFor="inn-name"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Student Name <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="inn-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your full name"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="inn-matric"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Matriculation Number <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="inn-matric"
                  type="text"
                  value={matricNumber}
                  onChange={(e) => setMatricNumber(e.target.value)}
                  placeholder="Enter your matriculation number"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inn-faculty"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Faculty <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="inn-faculty"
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
                  htmlFor="inn-dept"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Department <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="inn-dept"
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inn-title"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Idea Title <span className="text-[#C62838]">*</span>
                </label>
                <input
                  id="inn-title"
                  type="text"
                  value={ideaTitle}
                  onChange={(e) => setIdeaTitle(e.target.value)}
                  placeholder="Give your proposal a concise title"
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="inn-category"
                  className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
                >
                  Category <span className="text-[#C62838]">*</span>
                </label>
                <select
                  id="inn-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5 min-h-[44px]"
                >
                  {INNOVATION_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="inn-details"
                className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1.5"
              >
                Detailed Description <span className="text-[#C62838]">*</span>
              </label>
              <textarea
                id="inn-details"
                rows={5}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Explain the problem, your proposed solution, expected campus benefit, and execution steps..."
                className="unidel-input w-full font-ui text-[16px] px-3.5 py-2.5"
              />
            </div>

            <SecureFileUpload
              id="inn-attachment"
              label="Optional Supporting Document or Sketch"
              file={attachment}
              onFileChange={setAttachment}
            />

            <ConfidentialNotice text="Submitted proposals, personal details, and attached documents are treated confidentially, routed only to authorised UNIDEL review personnel, and never published publicly." />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className={`cta ${submitting ? 'is-loading' : ''} unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-2.5 min-h-[44px] inline-flex items-center justify-center`}
              >
                {submitting ? 'Submitting Proposal...' : 'Submit Innovation Idea'}
              </button>
            </div>
          </form>
        </Panel>
      </main>

      <NeedHelpBox
        officeName="Centre for Entrepreneurship Development & Student Affairs (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
