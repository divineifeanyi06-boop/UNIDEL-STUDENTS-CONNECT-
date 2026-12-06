import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface LibraryPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

const READING_LIBRARY_ITEMS = [
  'Books and reference texts across all 11 academic faculties',
  'Core undergraduate textbooks and academic periodicals',
  'Print research journals and reserved reading materials',
  'Quiet study spaces for individual reading and exam preparation',
];

const E_LIBRARY_SERVICES = [
  'Digital academic research databases and e-journals',
  'Workstation support for coursework and online assignments',
  'Reference support for final-year research projects and citations',
  'Guided access to UNIDEL digital learning and portal resources',
];

const LIBRARY_RULES_AND_TIPS = [
  'Maintain silence across all reading halls, reference wings, and study areas.',
  'Food and drinks are not permitted inside reading halls or computer workstations.',
  'Handle textbooks, journals, and e-library terminals responsibly.',
  'Carry a valid UNIDEL Student ID Card and Library Card when using library facilities.',
  'Observe approved loan periods and return borrowed materials promptly.',
];

export const LibraryPage: React.FC<LibraryPageProps> = ({onNavigate}) => {
  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="University Library Services"
        purpose="The University of Delta (UNIDEL) Library supports teaching, learning, and research with print reading collections and e-library access based at Main Campus, Agbor."
        verifiedBy="University Library Services & Office of the Registrar (UNIDEL)"
        lastUpdated="Verified Institutional Summary"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'University Library'},
        ]}
        sectionLinks={[
          {label: 'Location', href: '#library-location'},
          {label: 'Reading & E-Library', href: '#library-services'},
          {label: 'Rules & Tips', href: '#library-rules'},
          {label: 'Opening Schedule', href: '#library-hours'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Overview Panels */}
        <Panel ariaLabel="University Library overview panels" contentClassName="p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                key: 'main-library',
                title: 'UNIDEL Central Library',
                caption:
                  'Houses central print collections, reading halls, and administrative circulation desks on the Main Campus, Agbor.',
              },
              {
                key: 'reading-hall',
                title: 'Reading & Reference Hall',
                caption:
                  'Faculty textbooks, academic journals, and quiet individual reading tables for registered UNIDEL students.',
              },
              {
                key: 'e-library',
                title: 'E-Library & Digital Wing',
                caption:
                  'Digital databases, academic e-resources, and workstation support for coursework and project research.',
              },
            ].map((panel) => (
              <PanelCard key={panel.key} className="p-5 space-y-2">
                <h2 className="font-heading text-[18px] font-bold text-[#0F172A]">{panel.title}</h2>
                <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">{panel.caption}</p>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Location */}
        <Panel id="library-location" contentClassName="p-6 sm:p-7 space-y-5">
          <PanelHeading
            title="Campus Location & Access"
            rightSlot={
              <button
                type="button"
                onClick={() => onNavigate('/campuses', 'agbor')}
                className="cta font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-1.5"
              >
                <span>Main Campus, Agbor Profile</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-8 space-y-3 font-ui text-[16px] text-[#0F172A] leading-[1.65]">
              <p>
                The University Central Library is situated at the{' '}
                <strong className="font-semibold text-[#0F172A]">Main Campus, Agbor</strong>{' '}
                (P.M.B 2090, Agbor, Delta State), providing central reading halls and digital
                research facilities.
              </p>
              <p className="text-[#334155]">
                Registered students across Main Campus (Agbor), Owa-Alero Campus, and Owa-Oyibu
                Campus may access library collections and digital research services upon presenting
                valid student identification and completing library registration.
              </p>
            </div>

            <PanelCard className="md:col-span-4 p-4 space-y-2">
              <div className="font-ui font-bold text-[15px] text-[#0F172A]">Main Campus Facility</div>
              <p className="font-ui text-[14px] text-[#334155] leading-[1.6]">
                Confirm faculty-specific departmental reading rooms directly with your Faculty Officer
                at Owa-Alero or Owa-Oyibu Campus.
              </p>
            </PanelCard>
          </div>
        </Panel>

        {/* Reading Library and E-Library */}
        <Panel id="library-services" contentClassName="p-6 sm:p-7 space-y-5">
          <PanelHeading title="Library Services" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PanelCard as="article" className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#D4E2F7]">
                  <h3 className="font-heading font-bold text-[19px] text-[#0F172A]">
                    Reading &amp; Reference Library
                  </h3>
                </div>

                <div>
                  <h4 className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82] mb-2">
                    Collections &amp; Study Facilities
                  </h4>
                  <ul className="space-y-2 text-[15px] text-[#334155] list-disc pl-5">
                    {READING_LIBRARY_ITEMS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-transparent border border-[#D4E2F7] rounded-[8px] p-4 space-y-2">
                  <div className="font-ui text-[14px] font-bold text-[#0F172A]">Access Requirements</div>
                  <ul className="space-y-1 font-ui text-[14px] text-[#334155] list-disc pl-5">
                    <li>Valid UNIDEL Student Identity Card</li>
                    <li>Completed Library Registration / Library Card</li>
                  </ul>
                  <p className="font-ui text-[14px] text-[#334155] leading-[1.6] pt-1">
                    Present your session school charge / portal registration evidence at the Library
                    Circulation Desk to complete your student library registration.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/fees')}
                  className="cta font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-2"
                >
                  <span>Check Fees &amp; Portal Clearance</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </PanelCard>

            <PanelCard as="article" className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#D4E2F7]">
                  <h3 className="font-heading font-bold text-[19px] text-[#0F172A]">
                    E-Library Services
                  </h3>
                  <span className="font-ui text-[14px] font-semibold text-[#071F49] border border-[#C8962E] px-2.5 py-0.5 rounded-[4px]">
                    Registered Students
                  </span>
                </div>

                <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                  The E-Library supports digital research, online academic journals, and project
                  writing for registered undergraduate and postgraduate students.
                </p>

                <div>
                  <h4 className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82] mb-2">
                    Services Available
                  </h4>
                  <ul className="space-y-2 text-[15px] text-[#334155] list-disc pl-5">
                    {E_LIBRARY_SERVICES.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-transparent border border-[#D4E2F7] rounded-[8px] p-4 space-y-1.5">
                  <div className="font-ui text-[14px] font-bold text-[#0F172A]">Entry Requirement</div>
                  <p className="font-ui text-[14px] text-[#334155] leading-[1.6]">
                    Present your valid <strong className="text-[#0F172A]">Student ID card</strong> at
                    the e-library desk when signing in for workstation and digital database use.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/projects-siwes')}
                  className="font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary inline-flex items-center gap-2"
                >
                  <span>Projects &amp; SIWES Guide</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </PanelCard>
          </div>
        </Panel>

        {/* Rules and Tips + Opening Hours */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div id="library-rules" className="lg:col-span-7">
            <Panel contentClassName="p-6 sm:p-7 space-y-4">
              <PanelHeading title="Library Rules & Student Tips" />
              <ul className="space-y-2.5 text-[15px] text-[#334155] leading-[1.6] list-disc pl-5 pt-1">
                {LIBRARY_RULES_AND_TIPS.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </Panel>
          </div>

          <div
            id="library-hours"
            className="lg:col-span-5 bg-[#071F49] text-white rounded-[8px] p-6 sm:p-7 space-y-4 border-t-[3px] border-[#C8962E]"
          >
            <h2 className="font-heading font-bold text-[22px] leading-tight text-white">
              Opening Schedule Notice
            </h2>

            <div className="bg-[#0B1220] border border-[#103B82] rounded-[8px] p-4 space-y-1.5">
              <div className="font-ui text-[14px] uppercase tracking-wider font-semibold text-[#C8962E]">
                Administrative &amp; Semester Hours
              </div>
              <div className="font-ui text-[16px] font-bold text-white">
                {UNIVERSITY_CONTACT.hours}
              </div>
            </div>

            <p className="font-ui text-[14px] text-[#E6EFFB] leading-[1.6]">
              Confirm weekend or examination-period extended reading hours directly at the Library
              Circulation Desk or via{' '}
              <a
                href={`mailto:${UNIVERSITY_CONTACT.email}`}
                className="text-[#C8962E] font-semibold hover:underline"
              >
                {UNIVERSITY_CONTACT.email}
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <NeedHelpBox
        officeName="University Library & Student Services Desk"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
