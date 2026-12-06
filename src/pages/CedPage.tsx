import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface CedPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

const ENTREPRENEURSHIP_FOUNDATIONS = [
  {
    title: 'Business Idea Development',
    detail: 'Identifying everyday needs, validating feasible solutions, and planning sustainable operations.',
  },
  {
    title: 'Branding & Value Communication',
    detail: 'Building clear product or service identity and communicating value clearly to customers.',
  },
  {
    title: 'Digital Literacy & Marketing',
    detail: 'Reaching audiences responsibly using digital tools, online visibility, and customer trust.',
  },
  {
    title: 'Feasibility & Venture Pitching',
    detail: 'Preparing concise business concepts, basic costing, and practical execution plans.',
  },
];

const PRACTICAL_SKILL_AREAS = [
  'Software & Digital Media Skills',
  'Graphic Design & Branding',
  'Catering, Baking & Food Processing',
  'Fashion Design & Textiles',
  'Photography & Video Production',
  'Technical & Vocational Trades',
];

const WHY_IT_MATTERS = [
  {
    title: 'Practical Competence',
    description: 'Students acquire hands-on enterprise and vocational skills alongside their academic degree programme.',
  },
  {
    title: 'Curriculum Integration',
    description: 'Structured GST/ENT and practical CED modules form part of recognised university graduation requirements.',
  },
  {
    title: 'Project RAISE Alignment',
    description: 'Connects student creativity and ICT skills directly with innovation and real-world problem solving.',
  },
  {
    title: 'Business Readiness',
    description: 'Builds practical confidence in planning, costing, branding, and presenting sustainable enterprise ideas.',
  },
  {
    title: 'Graduate Employability',
    description: 'Equips UNIDEL graduates with marketable digital, commercial, and technical capabilities.',
  },
  {
    title: 'Self-Reliance',
    description: 'Prepares students to create services, launch ventures responsibly, and support independent livelihoods.',
  },
];

export const CedPage: React.FC<CedPageProps> = ({onNavigate}) => {
  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Centre for Entrepreneurship Development (CED)"
        purpose="The UNIDEL Centre for Entrepreneurship Development (CED) equips undergraduate students with entrepreneurship theory, business planning, and hands-on practical skill acquisition."
        verifiedBy="Centre for Entrepreneurship Development & Directorate of Academic Planning (UNIDEL)"
        lastUpdated="Verified Institutional Summary"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'Centre for Entrepreneurship Development'},
        ]}
        sectionLinks={[
          {label: 'About the CED', href: '#about-ced'},
          {label: 'Theory & Practical Tracks', href: '#ced-tracks'},
          {label: 'How to Register', href: '#ced-register'},
          {label: 'Why It Matters', href: '#ced-why'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Intro Panel */}
        <Panel id="about-ced" contentClassName="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <PanelCard className="lg:col-span-4 p-5 space-y-2">
            <div className="font-heading font-bold text-[18px] text-[#0F172A]">
              Entrepreneurship &amp; Practical Skills
            </div>
            <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
              Combining academic entrepreneurship modules with hands-on practical training for
              UNIDEL students across faculties.
            </p>
          </PanelCard>

          <div className="lg:col-span-8 space-y-4">
            <PanelHeading title="About the CED at UNIDEL" />
            <p className="font-ui text-[16px] text-[#0F172A] leading-[1.65]">
              The Centre for Entrepreneurship Development (CED) coordinates entrepreneurship
              education, enterprise ideation, and practical vocational training at the University of
              Delta, Agbor.
            </p>
            <p className="font-ui text-[15px] text-[#334155] leading-[1.65]">
              Alongside core degree studies and the Centre for General Studies (CGS), CED
              programmes introduce students to business planning and hands-on skill tracks. Exact
              level scheduling and approved skill lists for each session are released by the CED
              Office and Directorate of Academic Planning.
            </p>
          </div>
        </Panel>

        {/* Two-Column Track Overview */}
        <Panel id="ced-tracks" contentClassName="p-6 sm:p-7 space-y-5">
          <PanelHeading title="Theory & Practical Tracks" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <PanelCard as="article" className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#D4E2F7]">
                  <h3 className="font-heading font-bold text-[19px] text-[#0F172A]">
                    Entrepreneurship Foundations &amp; Digital Modules
                  </h3>
                </div>

                <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                  Core entrepreneurship coursework typically introduces students to key venture concepts:
                </p>

                <ul className="space-y-2.5 text-[15px] text-[#334155] list-disc pl-5">
                  {ENTREPRENEURSHIP_FOUNDATIONS.map((topic) => (
                    <li key={topic.title}>
                      <strong className="text-[#0F172A]">{topic.title}:</strong> {topic.detail}
                    </li>
                  ))}
                </ul>

                <div className="border border-[#D4E2F7] rounded-[8px] p-4 space-y-2">
                  <div className="font-ui text-[14px] font-bold text-[#0F172A]">
                    Coursework &amp; Assessments
                  </div>
                  <p className="font-ui text-[14px] text-[#334155] leading-[1.6]">
                    Confirm current semester ENT/CED course codes on your{' '}
                    <a
                      href={UNIVERSITY_CONTACT.kofaPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#103B82] font-semibold hover:underline"
                    >
                      unidel.waeup.org
                    </a>{' '}
                    course registration form and complete required assessments within the published
                    session schedule.
                  </p>
                </div>
              </div>
            </PanelCard>

            <PanelCard as="article" className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#D4E2F7]">
                  <h3 className="font-heading font-bold text-[19px] text-[#0F172A]">
                    Hands-On Practical Skill Acquisition
                  </h3>
                </div>

                <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                  Students select an approved vocational or creative skill trade, attend practical
                  sessions with certified instructors, and present practical outputs for evaluation.
                </p>

                <div>
                  <h4 className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82] mb-2.5">
                    Illustrative Practical Skill Areas
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRACTICAL_SKILL_AREAS.map((skill) => (
                      <div
                        key={skill}
                        className="bg-transparent border border-[#D4E2F7] rounded-[8px] px-3.5 py-2.5 font-ui text-[14px] font-semibold text-[#0F172A]"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-[#D4E2F7] rounded-[8px] p-4">
                  <p className="font-ui text-[14px] font-semibold text-[#0F172A]">
                    Confirm the active skill list, workshop groups, and assessment dates directly at the
                    CED Office or via your Faculty Officer.
                  </p>
                </div>
              </div>
            </PanelCard>
          </div>
        </Panel>

        {/* How to Register */}
        <Panel id="ced-register" contentClassName="p-6 sm:p-7 space-y-5">
          <PanelHeading
            title="How to Register for CED Training"
            rightSlot={
              <button
                type="button"
                onClick={() => onNavigate('/innovation')}
                className="cta font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-1.5"
              >
                <span>Open Innovation &amp; Ideas Hub</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PanelCard className="p-5 space-y-2">
              <div className="font-heading font-bold text-[18px] text-[#0F172A]">
                1. Confirm Portal &amp; CED Desk
              </div>
              <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                Ensure your semester ENT/CED course is registered on unidel.waeup.org and visit the
                CED Office on the Main Campus, Agbor.
              </p>
            </PanelCard>
            <PanelCard className="p-5 space-y-2">
              <div className="font-heading font-bold text-[18px] text-[#0F172A]">
                2. Bring Student Credentials
              </div>
              <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                Present your valid UNIDEL Student ID card and printed Kofa course registration slip.
              </p>
            </PanelCard>
            <PanelCard className="p-5 space-y-2">
              <div className="font-heading font-bold text-[18px] text-[#0F172A]">
                3. Confirm Skill Group &amp; Dates
              </div>
              <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                Confirm assigned practical group venues, instructor schedules, and practical defence
                dates.
              </p>
            </PanelCard>
          </div>
        </Panel>

        {/* Why It Matters */}
        <section
          id="ced-why"
          className="bg-[#071F49] text-white rounded-[8px] p-6 sm:p-8 space-y-5 border-t-[3px] border-[#C8962E]"
        >
          <h2 className="font-heading font-bold text-[22px] lg:text-[26px] leading-tight text-white">
            Why Entrepreneurship Training Matters
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_IT_MATTERS.map((item) => (
              <div
                key={item.title}
                className="bg-[#0B1220] border border-[#103B82] rounded-[8px] p-4 space-y-1.5"
              >
                <div className="font-heading font-bold text-[16px] text-[#C8962E]">
                  {item.title}
                </div>
                <p className="font-ui text-[14.5px] text-[#E6EFFB] leading-[1.6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <NeedHelpBox
        officeName="Centre for Entrepreneurship Development (CED)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
