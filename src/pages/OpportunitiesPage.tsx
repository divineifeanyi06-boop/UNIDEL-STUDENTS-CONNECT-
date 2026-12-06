import React, {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {
  ACHIEVEMENT_CATEGORIES,
  VERIFIED_COMPETITIONS,
  VERIFIED_SCHOLARSHIPS,
} from '../data/campusLifeData';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface OpportunitiesPageProps {
  initialSection?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({
  initialSection,
  onNavigate,
}) => {
  useEffect(() => {
    const idMap: Record<string, string> = {
      scholarships: 'scholarships-section',
      competitions: 'competitions-section',
      innovation: 'innovation-achievements-section',
    };
    const targetId = initialSection ? idMap[initialSection] : undefined;
    if (targetId) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = window.setTimeout(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'});
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [initialSection]);

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Student Opportunities & Excellence"
        purpose="Browse verified scholarship listings, academic/creative competitions, and UNIDEL student innovation & achievement submission pathways."
        verifiedBy="Student Affairs Division & Academic Advisory Desks"
        lastUpdated="Verified Status Board"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'Opportunities'}]}
        sectionLinks={[
          {label: 'A. Scholarships', href: '#scholarships-section'},
          {label: 'B. Competitions & Awards', href: '#competitions-section'},
          {label: 'C. Innovation & Achievements', href: '#innovation-achievements-section'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Strict Verification Notice */}
        <Panel contentClassName="p-4 sm:p-5">
          <p className="font-ui text-[15px] text-[#334155] leading-relaxed">
            <strong className="text-[#0F172A]">Verification Policy:</strong> This portal publishes
            only officially confirmed scholarships, awards, and external calls with verified
            deadlines and authentic links. Students should also monitor official announcements on{' '}
            <a
              href={UNIVERSITY_CONTACT.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#103B82] underline font-semibold"
            >
              unidel.edu.ng
            </a>
            .
          </p>
        </Panel>

        {/* Section A: Scholarships */}
        <Panel id="scholarships-section" contentClassName="p-6 space-y-4">
          <PanelHeading title="A. Scholarships" />

          {VERIFIED_SCHOLARSHIPS.length === 0 ? (
            <PanelCard className="p-6 sm:p-8 space-y-3">
              <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                No verified open opportunities are currently listed. Please check again for updates.
              </h3>
              <p className="font-ui text-[15px] text-[#334155] leading-relaxed max-w-3xl">
                When Delta State Bursary calls, federal scholarship windows, or accredited partner
                grants are officially released through Student Affairs or the Directorate of Academic
                Planning, verified eligibility rules, closing dates, and application portals will appear
                here.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={UNIVERSITY_CONTACT.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[42px] inline-flex items-center gap-1.5"
                >
                  <span>Check Official Website (unidel.edu.ng)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="unidel-btn-secondary font-ui text-[14px] px-4 py-2.5 min-h-[42px]"
                >
                  Contact Student Affairs Desk
                </button>
              </div>
            </PanelCard>
          ) : null}
        </Panel>

        {/* Section B: Competitions & Awards */}
        <Panel id="competitions-section" contentClassName="p-6 space-y-4">
          <PanelHeading title="B. Competitions & Awards" />

          {VERIFIED_COMPETITIONS.length === 0 ? (
            <PanelCard className="p-6 sm:p-8 space-y-3">
              <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                No verified open opportunities are currently listed. Please check again for updates.
              </h3>
              <p className="font-ui text-[15px] text-[#334155] leading-relaxed max-w-3xl">
                Verified inter-faculty debates, moot court challenges, engineering/ICT hackathons, and
                Senate academic prizes will be displayed here once confirmed by Faculty Officers and
                Student Affairs.
              </p>
            </PanelCard>
          ) : null}
        </Panel>

        {/* Section C: Innovation & Student Achievements */}
        <Panel id="innovation-achievements-section" contentClassName="p-6 space-y-5">
          <PanelHeading
            title="C. Innovation & Student Achievements"
            rightSlot={
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/innovation')}
                  className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[42px] inline-flex items-center gap-1.5"
                >
                  <span>Submit Innovation Idea</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/achievements')}
                  className="unidel-btn-secondary font-ui text-[14px] px-4 py-2.5 min-h-[42px] inline-flex items-center gap-1.5"
                >
                  <span>Submit Achievement Nomination</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger">
            {ACHIEVEMENT_CATEGORIES.map((cat) => (
              <PanelCard
                key={cat.id}
                className="card p-5 space-y-2.5"
              >
                <h3 className="font-heading font-bold text-[18px] text-[#071F49]">{cat.title}</h3>
                <p className="font-ui text-[15px] text-[#334155] leading-relaxed">{cat.summary}</p>
                <div className="pt-2 border-t border-[#D4E2F7] text-[14px] font-ui text-[#334155] space-y-1">
                  <div>
                    <strong className="text-[#0F172A]">Review Desk:</strong> {cat.verificationOffice}
                  </div>
                  <div>
                    <strong className="text-[#0F172A]">Evidence Needed:</strong> {cat.requirements}
                  </div>
                </div>
              </PanelCard>
            ))}
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Student Affairs Division & Directorate of Academic Planning"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
