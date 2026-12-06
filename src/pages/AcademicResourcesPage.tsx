import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface AcademicResourcesPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

const RESOURCE_MODULES: {
  title: string;
  description: string;
  route: PageRoute;
  ctaLabel: string;
}[] = [
  {
    title: "Freshers' Guide",
    description:
      'Step-by-step orientation covering JAMB CAPS O’Level upload, online screening at unidel.waeup.org, NIN verification, and Faculty Officer physical clearance.',
    route: '/freshers-guide',
    ctaLabel: 'Get started',
  },
  {
    title: 'Student Handbook',
    description:
      'Expected student conduct across UNIDEL campuses, academic attire norms, examination regulations, and Senate disciplinary processes.',
    route: '/handbook',
    ctaLabel: 'Read rules',
  },
  {
    title: 'CGPA Calculator',
    description:
      'Compute semester GPA and cumulative CGPA using selectable 5.0-point, 4.0-point, or custom grade weights with transparent policy notices.',
    route: '/cgpa',
    ctaLabel: 'Calculate',
  },
  {
    title: 'Change of Course',
    description:
      'Guidance on inter-departmental transfers, academic standing criteria, JAMB CAPS regularisation, and Faculty Officer approval steps.',
    route: '/change-of-course',
    ctaLabel: 'Check eligibility',
  },
  {
    title: 'Fees & Dues',
    description:
      'How official acceptance and school charges work through the unidel.waeup.org Bursary invoice portal plus approved faculty/departmental levies.',
    route: '/fees',
    ctaLabel: 'View fees',
  },
  {
    title: 'Academic Calendar',
    description:
      'Key academic cycle milestones including Kofa registration, matriculation, semester examinations, and how to confirm live Senate dates.',
    route: '/calendar',
    ctaLabel: 'View dates',
  },
  {
    title: 'Projects & SIWES',
    description:
      'Preparation checklists for final-year research dissertations and the Student Industrial Work Experience Scheme (SIWES) logbook workflow.',
    route: '/projects-siwes',
    ctaLabel: 'Get guidance',
  },
  {
    title: 'Library Services',
    description:
      'Accessing UNIDEL University Library reading halls, student library registration, borrowing expectations, and digital academic study aids.',
    route: '/library',
    ctaLabel: 'Explore',
  },
  {
    title: 'Centre for Entrepreneurship Development (CED)',
    description:
      'Practical vocational and enterprise skill pathways coordinated through CED to strengthen career readiness alongside degree studies.',
    route: '/ced',
    ctaLabel: 'Explore',
  },
];

export const AcademicResourcesPage: React.FC<AcademicResourcesPageProps> = ({onNavigate}) => {
  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Academic Resources Hub"
        purpose="Access all nine essential UNIDEL student academic tools, onboarding guides, calculation utilities, and campus support units in one place."
        verifiedBy="Directorate of Academic Planning & Student Support Units"
        lastUpdated="Current Session Guide"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'Academic Resources'}]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Official Kofa Banner */}
        <div className="bg-[#071F49] text-white rounded-[8px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-[3px] border-[#C8962E]">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-[20px] leading-[1.3] text-white">
              Official UNIDEL Student Records &amp; Course Registration Portal
            </h2>
            <p className="unidel-body-text text-[#E6EFFB]">
              All official fee invoices, screening uploads, and semester course registrations take
              place directly on the Kofa Student Portal.
            </p>
          </div>
          <a
            href={UNIVERSITY_CONTACT.kofaPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta font-ui text-[15px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-2 shrink-0 whitespace-nowrap"
          >
            <span>Open unidel.waeup.org</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 9 Resource Cards */}
        <Panel>
          <PanelHeading
            title="Academic Tools & Student Guides"
            subtitle="Select a resource below to view verified guidance."
          />

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 stagger">
            {RESOURCE_MODULES.map((mod, idx) => (
              <PanelCard
                key={mod.title}
                className={`resource-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  idx === 8 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h3 className="font-heading font-bold text-[18px] text-[#0F172A] leading-[1.3]">
                    {mod.title}
                  </h3>
                  <p className="font-ui font-normal text-[15px] text-[#334155] leading-[1.5]">
                    {mod.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(mod.route)}
                  className="cta unidel-ar-btn self-start sm:self-center"
                >
                  {mod.ctaLabel}
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Directorate of Academic Planning & Faculty Officers"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
