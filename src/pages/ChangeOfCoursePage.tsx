import React from 'react';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface ChangeOfCoursePageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

const RESTRICTED_QUOTA_PROGRAMMES = [
  'Medicine and Surgery (MBBS)',
  'Nursing Science',
  'Medical Laboratory Science',
  'Radiography and Radiation Sciences',
  'Law (LL.B.)',
  'Accreditation-capped Engineering programmes',
];

const CHANGE_STEPS = [
  'Confirm your current cumulative CGPA standing and academic record on unidel.waeup.org.',
  'Verify that your O’Level credits and UTME subjects meet the entry requirements of the target UNIDEL department.',
  'Confirm with the receiving Department and Faculty Officer whether NUC carrying-capacity slots are open for that session.',
  'Obtain and complete the official University Change of Course application through the Admissions / Registry channel during the approved window.',
  'Submit required endorsements from both your current Head of Department and the receiving Head of Department.',
  'Await Faculty Dean verification and formal Senate / Central Registry approval before altering course registration.',
  'Complete JAMB CAPS regularisation / change-of-course processing where statutory admission alignment is required.',
];

const REQUIRED_DOCUMENTS = [
  'Formal written application addressed through your Faculty Dean to the Registrar',
  'Current UNIDEL Academic Transcript / Statement of Results from the Kofa portal',
  'Original JAMB Admission Letter and UNIDEL Admission Screening Slip',
  'Verified O’Level (WAEC / NECO / NABTEB) results matching target prerequisites',
  'Signed academic clearance and fee payment receipts for the current session',
];

export const ChangeOfCoursePage: React.FC<ChangeOfCoursePageProps> = ({onNavigate}) => {
  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Change of Course & Inter-Departmental Transfer Guidance"
        purpose="Guidance on prerequisite subject alignment, departmental carrying capacity, Faculty approvals, and JAMB CAPS confirmation before transferring programmes at UNIDEL."
        verifiedBy="Central Registry & Faculty Academic Advisory Desks"
        lastUpdated="Always Verify Session Window with Admissions"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'Change of Course'},
        ]}
        sectionLinks={[
          {label: 'Eligibility & Quotas', href: '#change-eligibility'},
          {label: 'Transfer Steps', href: '#change-steps'},
          {label: 'Documents Needed', href: '#change-documents'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Verification Disclaimer */}
        <Panel contentClassName="p-5 sm:p-6">
          <div className="space-y-1.5">
            <h2 className="font-heading font-bold text-[20px] text-[#071F49]">
              Confirm Current Session Transfer Cut-Offs with Your Faculty Officer
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#334155] leading-[1.6]">
              Exact minimum CGPA thresholds, transfer fees, and eligible levels are determined per
              academic session by the UNIDEL Senate and accreditation bodies. Always verify live
              transfer windows directly via the Admissions Office, Central Registry, or{' '}
              <a
                href={UNIVERSITY_CONTACT.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#103B82] font-semibold underline"
              >
                unidel.edu.ng
              </a>
              .
            </p>
          </div>
        </Panel>

        {/* Quota & Eligibility */}
        <div id="change-eligibility" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <Panel contentClassName="p-6 space-y-4">
              <div className="pb-2 border-b border-[#C9DBF5]">
                <PanelHeading title="Core Conditions Considered" />
              </div>
              <ul className="space-y-3 text-[15px] text-[#334155] list-disc pl-5">
                <li>
                  <strong className="text-[#0F172A]">O’Level &amp; UTME Alignment:</strong> You must
                  possess the mandatory O’Level credits and UTME subject combination of the receiving
                  UNIDEL department.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Good Academic &amp; Disciplinary Standing:</strong>{' '}
                  Applicants must satisfy minimum Senate academic thresholds with no unresolved
                  examination misconduct cases.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Departmental Capacity:</strong> Transfers depend
                  strictly on approved NUC student quota availability in the target department.
                </li>
              </ul>
            </Panel>
          </div>

          <div className="lg:col-span-6">
            <Panel contentClassName="p-6 space-y-4">
              <div className="pb-2 border-b border-[#C9DBF5]">
                <PanelHeading title="Quota-Regulated Professional Programmes" />
              </div>
              <p className="text-[15px] text-[#334155] leading-[1.6]">
                Professional programmes governed by statutory regulatory bodies (MDCN, NMCN, CLE, COREN)
                have strict admission quotas and rarely accept inter-faculty transfers:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {RESTRICTED_QUOTA_PROGRAMMES.map((prog) => (
                  <PanelCard
                    key={prog}
                    className="px-3 py-2.5 font-ui text-[14px] font-semibold text-[#0F172A]"
                  >
                    {prog}
                  </PanelCard>
                ))}
              </div>
            </Panel>
          </div>
        </div>

        {/* Step-by-Step Procedure */}
        <Panel id="change-steps" contentClassName="p-6 space-y-5">
          <div className="pb-2 border-b border-[#C9DBF5]">
            <PanelHeading title="Standard Transfer Steps" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CHANGE_STEPS.map((step, idx) => (
              <PanelCard key={step} className="p-4 space-y-1.5">
                <div className="font-ui text-[14px] font-bold uppercase tracking-wide text-[#103B82]">
                  Step {idx + 1}
                </div>
                <p className="text-[15px] text-[#334155] leading-[1.6]">{step}</p>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Required Documents */}
        <Panel id="change-documents" contentClassName="p-6 space-y-4">
          <div className="pb-2 border-b border-[#C9DBF5]">
            <PanelHeading title="Documents Typically Requested" />
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[15px] text-[#0F172A]">
            {REQUIRED_DOCUMENTS.map((doc) => (
              <li
                key={doc}
                className="bg-transparent p-3.5 rounded-[6px] border border-[#D4E2F7]"
              >
                {doc}
              </li>
            ))}
          </ul>
        </Panel>

        {/* Helpful Action Bar */}
        <Panel contentClassName="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
              Review Your CGPA &amp; Target Department
            </h3>
            <p className="text-[15px] text-[#334155]">
              Check your current cumulative CGPA estimate and browse target faculties across UNIDEL campuses.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/cgpa')}
              className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
            >
              Open CGPA Calculator
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/academics')}
              className="unidel-btn-secondary font-ui text-[14px] px-4 py-2.5 min-h-[44px]"
            >
              Browse Departments
            </button>
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Admissions Office & Central Registry"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
