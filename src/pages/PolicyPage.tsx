import React from 'react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {Panel, PanelCard} from '../components/Panel';

interface PolicyPageProps {
  mode: 'privacy' | 'terms' | 'accessibility';
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({mode, onNavigate}) => {
  const config = {
    privacy: {
      title: 'Privacy Policy',
      purpose:
        'How public UNIDEL student information pages, browser-local checklists, and confidential student submission forms process data.',
      office: 'Independent Student Portal Initiative · Reference: UNIDEL Registry & ICT Guidelines',
      sections: [
        {
          heading: 'Independent Initiative & Public Information Access',
          body: 'This platform is an independent student information and engagement initiative proposed for the University of Delta (UNIDEL), Agbor. It does not require personal student accounts, logins, or passwords to browse faculty directories, clearance guides, academic calendars, or student support pages.',
        },
        {
          heading: 'Local Browser Storage',
          body: "Interactive preparation tools such as the Freshers' Guide checklist remain stored locally in your browser so your personal preparation progress stays private on your device.",
        },
        {
          heading: 'Confidential Welfare, Campus Life & Feedback Submissions',
          body: 'Submissions and supporting documents sent through the Student Welfare & Feedback Centre, Student Union Government contact form, Sports registration, Sociocultural Associations, Clubs, Innovation Hub, or Student Achievements nomination forms are treated confidentially for routing to authorised personnel and are never published on any public dashboard. Anonymous reporting is supported on the Welfare Centre.',
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      purpose:
        'Terms governing use of informational guides, calculators, and reference checklists on this UNIDEL Student Information & Engagement Portal.',
      office: 'Independent Student Portal Initiative · Reference: UNIDEL Registry',
      sections: [
        {
          heading: 'Informational Guidance & Official Website Distinction',
          body: 'This portal is an independent student information and engagement initiative proposed for the University of Delta, Agbor. It does not replace official UNIDEL platforms. Always confirm admission deadlines, fee amounts, Senate rules, and examination calendars directly on unidel.edu.ng, unidel.waeup.org, or with your Faculty Officer.',
        },
        {
          heading: 'Official Fee Payments & Student Portal',
          body: 'All official UNIDEL acceptance fees, school charges, and course registrations must be processed strictly through https://unidel.waeup.org. Never pay university fees to unauthorised individuals or personal accounts.',
        },
        {
          heading: 'CGPA Calculator Disclaimer',
          body: 'The CGPA calculator offers selectable 5.0-point, 4.0-point, and custom grade weights as a personal academic planning aid and does not replace official transcripts issued by the UNIDEL Registry.',
        },
      ],
    },
    accessibility: {
      title: 'Accessibility Statement',
      purpose:
        'Our commitment to clear typography, strong visual contrast, responsive phone and desktop layouts, and keyboard-accessible controls across all portal pages.',
      office: 'Portal Accessibility Reference · UNIDEL ICT Contact: info@unidel.edu.ng',
      sections: [
        {
          heading: 'Legible Design & Keyboard Navigation',
          body: 'Pages pair high-contrast dark ink typography with calm institutional surfaces, maintain structured heading hierarchies, and support keyboard focus navigation across menus, search drawers, and interactive forms.',
        },
        {
          heading: 'Responsive & Printable Reference Guides',
          body: 'Academic preparation guides, fee verification checklists, and Student Preparation Sheets support clean desktop and mobile browsing as well as Times New Roman A4 printable layouts.',
        },
        {
          heading: 'Reporting Accessibility Issues',
          body: 'Students needing navigation assistance or alternative document formats may reach the Student Help Centre or consult UNIDEL ICT via info@unidel.edu.ng.',
        },
      ],
    },
  }[mode];

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title={config.title}
        purpose={config.purpose}
        verifiedBy={config.office}
        lastUpdated="Verified Institutional Policy"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: config.title}]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Panel contentClassName="p-5 sm:p-6 space-y-4">
          {config.sections.map((sec) => (
            <PanelCard key={sec.heading} as="article" className="p-6">
              <h2 className="font-heading font-bold text-[20px] sm:text-[22px] text-[#071F49]">
                {sec.heading}
              </h2>
              <div className="w-[36px] h-[3px] bg-[#C8962E] mt-2" aria-hidden="true" />
              <p className="mt-3 text-[16px] text-[#334155] leading-[1.65]">{sec.body}</p>
            </PanelCard>
          ))}
        </Panel>
      </main>

      <NeedHelpBox
        officeName={config.office}
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
