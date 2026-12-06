import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard} from '../components/Panel';

interface SitemapPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

interface SitemapGroup {
  title: string;
  links: {label: string; route: PageRoute; param?: string; description: string}[];
}

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    title: 'Main & University Identity',
    links: [
      {label: 'Home', route: '/', description: 'UNIDEL Student Information & Engagement Portal homepage'},
      {label: 'About UNIDEL', route: '/about', description: 'Institutional overview & portal mission'},
      {
        label: 'Vice-Chancellor’s Profile',
        route: '/about',
        param: 'vc',
        description: 'Professor Eric Chiedum Eboh & Project RAISE UNIDEL Higher',
      },
      {label: 'News & Updates', route: '/news', description: 'Briefings, academic notices & preparation sheets'},
    ],
  },
  {
    title: 'Campuses, Faculties & Departments',
    links: [
      {label: 'Our Campuses', route: '/campuses', description: 'Agbor Main Campus, Owa-Alero, and Owa-Oyibu'},
      {
        label: 'Main Campus, Agbor',
        route: '/campuses',
        param: 'agbor',
        description: 'Central Registry, Library, Computing, Science, Arts & Education',
      },
      {
        label: 'Owa-Alero Campus',
        route: '/campuses',
        param: 'owa-alero',
        description: 'Engineering and Environmental Sciences facilities',
      },
      {
        label: 'Owa-Oyibu Campus',
        route: '/campuses',
        param: 'owa-oyibu',
        description: 'Law, Management Sciences, and Social Sciences facilities',
      },
      {
        label: 'Faculties & Departments Explorer',
        route: '/academics',
        description: 'Browse all 11 verified faculties and degree units',
      },
    ],
  },
  {
    title: 'Academic Resources (9 Services)',
    links: [
      {label: 'Academic Resources Hub', route: '/academic-resources', description: 'Overview of all student academic tools'},
      {label: "Freshers' Guide", route: '/freshers-guide', description: 'JAMB CAPS, Kofa clearance & screening checklist'},
      {label: 'Student Handbook', route: '/handbook', description: 'Expected conduct rules & disciplinary guidance'},
      {label: 'CGPA Calculator', route: '/cgpa', description: 'Calculate semester GPA & cumulative CGPA (5.0 / 4.0)'},
      {label: 'Change of Course', route: '/change-of-course', description: 'Departmental & inter-faculty transfer guidance'},
      {label: 'Fees & Dues', route: '/fees', description: 'Official Kofa invoice guidance & faculty dues verification'},
      {label: 'Academic Calendar', route: '/calendar', description: 'Key registration, matriculation & exam checkpoints'},
      {label: 'Projects & SIWES', route: '/projects-siwes', description: 'Final-year project & industrial training guide'},
      {label: 'Library Services', route: '/library', description: 'Central library access, borrowing & ICT study hubs'},
      {label: 'Centre for Entrepreneurship (CED)', route: '/ced', description: 'Practical skill acquisition & enterprise training'},
    ],
  },
  {
    title: 'Campus Life & Student Engagement',
    links: [
      {label: 'Campus Life Overview', route: '/campus-life', description: 'Student leadership, athletics & societies'},
      {label: 'Student Union Government (SUG)', route: '/sug', description: 'Executive & legislative offices + contact form'},
      {label: 'Sports Hub (Football & Basketball)', route: '/sports', description: 'Campus sports interest registration'},
      {label: 'Football Registration', route: '/sports/football', description: 'Register interest for UNIDEL Football trials'},
      {label: 'Basketball Registration', route: '/sports/basketball', description: 'Register interest for UNIDEL Basketball trials'},
      {label: 'Sociocultural Associations', route: '/associations', description: 'Cultural unions & membership enquiry'},
      {label: 'Clubs & Societies', route: '/clubs', description: 'Computing, debate, creative arts & volunteer clubs'},
    ],
  },
  {
    title: 'Opportunities, Innovation & Welfare',
    links: [
      {label: 'Opportunities & Awards', route: '/opportunities', description: 'Verified scholarship status, competitions & innovation'},
      {label: 'Innovation Hub', route: '/innovation', description: 'Submit student technology or campus improvement ideas'},
      {label: 'Student Achievements', route: '/achievements', description: 'Nominate verified student honours and awards'},
      {label: 'Student Welfare & Feedback Centre', route: '/welfare', description: 'Named or anonymous confidential reporting'},
    ],
  },
  {
    title: 'Help, Support & Portal Policies',
    links: [
      {label: 'Student Help Centre', route: '/help', description: 'Search answers across UNIDEL student guidance topics'},
      {label: 'Official Contact Directory', route: '/contact', description: 'Verified university emails, P.M.B 2090 & portals'},
      {label: 'Frequently Asked Questions', route: '/faq', description: 'Common questions on clearance, Kofa & rules'},
      {label: 'Privacy Policy', route: '/privacy', description: 'Confidential intake & portal data handling'},
      {label: 'Terms of Use', route: '/terms', description: 'Informational scope vs official Registry circulars'},
      {label: 'Accessibility Statement', route: '/accessibility', description: 'Keyboard, mobile & contrast standards'},
    ],
  },
];

export const SitemapPage: React.FC<SitemapPageProps> = ({onNavigate}) => {
  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="UNIDEL Student Portal Sitemap"
        purpose="Complete directory of all verified pages, academic resources, campus profiles, student engagement channels, and policy sections in this portal."
        verifiedBy="University of Delta Student Information Portal"
        lastUpdated="Full Portal Directory"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'Sitemap'}]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <Panel contentClassName="p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITEMAP_GROUPS.map((group) => (
              <PanelCard key={group.title} className="overflow-hidden flex flex-col">
                <div className="bg-[#0B1220] text-white px-5 py-3.5 border-b-2 border-[#C8962E]">
                  <h2 className="font-heading font-bold text-[18px] text-white">{group.title}</h2>
                </div>
                <div className="p-4 divide-y divide-[#D4E2F7] flex-1">
                  {group.links.map((item) => (
                    <button
                      key={`${item.route}-${item.label}`}
                      type="button"
                      onClick={() => onNavigate(item.route, item.param)}
                      className="w-full text-left py-2.5 px-2 rounded-[6px] hover:bg-[#D4E2F7]/50 transition-colors flex items-start justify-between gap-2 group"
                    >
                      <div>
                        <div className="font-ui font-semibold text-[15px] text-[#0F172A] group-hover:text-[#103B82]">
                          {item.label}
                        </div>
                        <div className="font-ui text-[14px] text-[#334155] mt-0.5 leading-snug">
                          {item.description}
                        </div>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#103B82] shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* External Official Channels */}
        <Panel contentClassName="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[14px] font-ui font-bold uppercase tracking-wider text-[#071F49]">
              External Official UNIDEL Channels
            </div>
            <p className="font-ui text-[15px] text-[#334155]">
              Official admissions lists, Registrar circulars, and fee payment invoices are hosted
              directly on UNIDEL’s core university domains.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={UNIVERSITY_CONTACT.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="cta font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-1.5"
            >
              <span>unidel.edu.ng</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={UNIVERSITY_CONTACT.kofaPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary inline-flex items-center gap-1.5"
            >
              <span>unidel.waeup.org</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Panel>
      </main>

      <NeedHelpBox
        officeName="UNIDEL Student Information & Help Desk"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </div>
  );
};
