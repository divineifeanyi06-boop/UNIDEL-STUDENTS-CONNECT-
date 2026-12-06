import React, {useEffect, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {
  CAMPUSES,
  FACULTIES,
  UNIVERSITY_ASSETS,
  UNIVERSITY_CONTACT,
  VICE_CHANCELLOR_INFO,
} from '../data/universityData';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {UniversityLogo} from '../components/UniversityLogo';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface AboutPageProps {
  initialSection?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({initialSection, onNavigate}) => {
  const [gateImageFailed, setGateImageFailed] = useState(false);

  useEffect(() => {
    if (initialSection === 'vc') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = window.setTimeout(() => {
        document
          .getElementById('vc-profile')
          ?.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'});
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [initialSection]);

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="About University of Delta (UNIDEL), Agbor"
        purpose="Learn about UNIDEL’s multi-campus institutional identity, strategic vision, and how this independent Student Information & Engagement Portal initiative is structured to support student guidance."
        verifiedBy="University of Delta Official Sources (unidel.edu.ng)"
        lastUpdated="Active Portal Reference"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'About UNIDEL'}]}
        sectionLinks={[
          {label: 'About This Platform & Relationship', href: '#portal-relationship'},
          {label: 'Vice-Chancellor & Project RAISE', href: '#vc-profile'},
          {label: 'Three Campuses Summary', href: '#campuses-summary'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Institutional Identity + Gatehouse Image */}
        <Panel contentClassName="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82]">
              University Overview
            </div>
            <h2 className="font-heading font-extrabold text-[24px] sm:text-[28px] text-[#071F49] leading-tight">
              Building Academic Excellence Across Three Campuses in Delta State
            </h2>
            <div className="w-[36px] h-[3px] bg-[#C8962E]" aria-hidden="true" />
            <p className="text-[16px] text-[#334155] leading-[1.65]">
              The <strong className="text-[#0F172A]">University of Delta (UNIDEL), Agbor</strong> operates with the motto{' '}
              <em>Knowledge</em> and institutional guiding tagline{' '}
              <strong className="text-[#0F172A]">Knowledge • Innovation • Excellence</strong>. Serving students across{' '}
              <strong className="text-[#0F172A]">{CAMPUSES.length} campuses</strong> (Agbor Main Campus, Owa-Alero Campus, and
              Owa-Oyibu Campus) and <strong className="text-[#0F172A]">{FACULTIES.length} academic faculties</strong>, UNIDEL
              combines professional degree training, scientific research, digital advancement, and
              entrepreneurial readiness.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/academics')}
                className="cta font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-1.5"
              >
                <span>Browse Faculties &amp; Departments</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={UNIVERSITY_CONTACT.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary inline-flex items-center gap-1.5"
              >
                <span>Visit unidel.edu.ng</span>
              </a>
            </div>
          </div>

          {!gateImageFailed && (
            <div className="lg:col-span-5">
              <div className="rounded-[8px] overflow-hidden border border-[#C9DBF5]">
                <img
                  src={UNIVERSITY_ASSETS.mainGate}
                  alt="University of Delta Main Campus Gatehouse, Agbor"
                  onError={() => setGateImageFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="px-4 py-2.5 bg-[#071F49] text-white font-ui text-[14px] flex items-center justify-between">
                  <span>Main Campus Gatehouse · Agbor</span>
                  <span className="text-[#C8962E] font-semibold">P.M.B 2090</span>
                </div>
              </div>
            </div>
          )}
        </Panel>

        {/* Honest Relationship Disclaimer */}
        <Panel id="portal-relationship" contentClassName="p-6 sm:p-8 space-y-3">
          <PanelHeading title="About This Platform & Relationship to Official UNIDEL Channels" />
          <p className="text-[16px] text-[#334155] leading-[1.65] pt-1">
            This platform is an{' '}
            <strong className="text-[#0F172A]">
              independent student information and engagement initiative proposed for the University
              of Delta (UNIDEL), Agbor
            </strong>
            . It is designed to present verified university information, faculty directories, academic
            checklists, student life channels, and confidential feedback workflows in one accessible
            place.{' '}
            <strong className="text-[#0F172A]">
              It is not an officially adopted replacement for the university’s official web systems
              and never supersedes Registry circulars, admission lists, fee schedules, or academic
              directives published on{' '}
              <a
                href={UNIVERSITY_CONTACT.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#103B82] underline font-semibold"
              >
                unidel.edu.ng
              </a>{' '}
              and the official Kofa Student Portal (
              <a
                href={UNIVERSITY_CONTACT.kofaPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#103B82] underline font-semibold"
              >
                unidel.waeup.org
              </a>
              ).
            </strong>
          </p>
        </Panel>

        {/* Vice-Chancellor Profile */}
        <Panel id="vc-profile" contentClassName="p-6 sm:p-8 space-y-6">
          <PanelHeading title="Our Vice-Chancellor" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <PanelCard className="lg:col-span-4 p-6 text-center space-y-3">
              <div className="w-24 h-24 mx-auto rounded-[8px] bg-[#E6EFFB] border border-[#C9DBF5] p-2.5 flex items-center justify-center">
                <UniversityLogo className="w-full h-full" fallbackClassName="text-lg" />
              </div>
              <div className="font-ui text-[14px] font-semibold text-[#334155]">
                Official Portrait Pending Verification
              </div>
              <div className="pt-2 border-t border-[#D4E2F7]">
                <h3 className="font-heading font-extrabold text-[18px] text-[#0F172A]">
                  {VICE_CHANCELLOR_INFO.name}
                </h3>
                <p className="font-ui text-[14px] font-semibold text-[#103B82] mt-1">
                  {VICE_CHANCELLOR_INFO.title}
                </p>
              </div>
            </PanelCard>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-block px-3 py-1.5 rounded-[6px] border border-[#C8962E] text-[#071F49] font-ui text-[14px] font-bold uppercase tracking-wide">
                Strategic Blueprint: {VICE_CHANCELLOR_INFO.visionTitle}
              </div>

              <p className="text-[16px] text-[#334155] leading-[1.65]">
                {VICE_CHANCELLOR_INFO.bioSummary}
              </p>

              <PanelCard className="p-4 sm:p-5 space-y-2.5">
                <h3 className="font-heading font-bold text-[18px] text-[#0F172A]">
                  Five Pillars of Project RAISE UNIDEL Higher
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-ui text-[15px] text-[#334155]">
                  {VICE_CHANCELLOR_INFO.pillars.map((pillar, i) => (
                    <li key={pillar} className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-[4px] bg-[#0B1220] text-white text-[14px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </PanelCard>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={VICE_CHANCELLOR_INFO.officialProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-1.5"
                >
                  <span>Read Official Briefings on unidel.edu.ng</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${UNIVERSITY_CONTACT.vcEmail}`}
                  className="font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary inline-flex items-center gap-1.5"
                >
                  <span>Email VC Desk: {UNIVERSITY_CONTACT.vcEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </Panel>

        {/* Quick 3-Campus Summary */}
        <Panel id="campuses-summary" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="UNIDEL Campuses Overview"
            actionLabel="View Detailed Campus Profiles"
            onAction={() => onNavigate('/campuses')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger">
            {CAMPUSES.map((c) => (
              <PanelCard key={c.id} className="card p-5 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-[18px] text-[#0F172A]">{c.name}</h3>
                  <p className="font-ui text-[14px] font-semibold text-[#103B82]">{c.subtitle}</p>
                  <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
                    {c.shortDescription}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/campuses', c.id)}
                  className="link-underline font-ui text-[14px] font-semibold text-[#103B82] inline-flex items-center gap-1 pt-2 border-t border-[#D4E2F7]"
                >
                  <span>Explore {c.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Office of the Registrar / Information Desk"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
