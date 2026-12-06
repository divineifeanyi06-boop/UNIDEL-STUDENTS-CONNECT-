import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {CAMPUS_LIFE_STREAMS} from '../data/campusLifeData';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface CampusLifePageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const CampusLifePage: React.FC<CampusLifePageProps> = ({onNavigate}) => {
  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Campus Life & Student Engagement"
        purpose="Connect with UNIDEL student governance, faculty sports, cultural student associations, clubs and societies, innovation initiatives, and student welfare across Agbor, Owa-Alero, and Owa-Oyibu campuses."
        verifiedBy="Student Affairs Division & University Communications (UNIDEL)"
        lastUpdated="Verified Institutional Guide"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'Campus Life & Student Engagement'}]}
        sectionLinks={[
          {label: 'Campus Life Streams', href: '#engagement-pillars'},
          {label: 'Opportunities & Innovation', href: '#opportunities-innovation'},
          {label: 'Welfare & Achievements', href: '#support-recognition'},
        ]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Core Campus Life Streams */}
        <Panel id="engagement-pillars" contentClassName="p-6 sm:p-7 space-y-5">
          <PanelHeading
            title="Explore Campus Life Streams"
            subtitle="Select a stream below to view verified university governance structures, sports registration, and student community channels."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger">
            {CAMPUS_LIFE_STREAMS.map((stream) => (
              <PanelCard
                key={stream.id}
                as="article"
                className="card p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="font-ui text-[14px] font-semibold text-[#071F49] bg-transparent border border-[#C9DBF5] px-2.5 py-1 rounded-[6px]">
                      {stream.statusNote}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-[19px] text-[#071F49] leading-snug">
                    {stream.title}
                  </h3>
                  <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                    {stream.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(stream.route)}
                  className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px] inline-flex items-center justify-center gap-2 self-start"
                >
                  <span>Open {stream.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>

        {/* Opportunities & Innovation */}
        <section id="opportunities-innovation" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Panel contentClassName="p-6 flex flex-col justify-between gap-4 h-full">
            <div className="space-y-2.5">
              <h2 className="font-heading font-bold text-[21px] text-[#071F49]">
                Scholarships, Competitions &amp; Awards
              </h2>
              <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                View verified UNIDEL scholarships, academic competitions, and verified student
                opportunities without unconfirmed listings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/opportunities')}
              className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px] inline-flex items-center gap-2 self-start"
            >
              <span>Open Opportunities Hub</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </Panel>

          <Panel contentClassName="p-6 flex flex-col justify-between gap-4 h-full">
            <div className="space-y-2.5">
              <h2 className="font-heading font-bold text-[21px] text-[#071F49]">
                Innovation &amp; Idea Hub
              </h2>
              <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                Submit student technology proposals, research ideas, campus environment solutions,
                and entrepreneurship concepts aligned with Project RAISE.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/innovation')}
              className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px] inline-flex items-center gap-2 self-start"
            >
              <span>Open Innovation &amp; Idea Hub</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </Panel>
        </section>

        {/* Welfare & Achievements Highlight Band */}
        <section id="support-recognition" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Panel contentClassName="p-6 sm:p-7 flex flex-col justify-between gap-5 h-full">
            <div className="space-y-2.5">
              <h2 className="font-heading font-bold text-[21px] text-[#071F49]">
                Student Welfare &amp; Feedback Centre
              </h2>
              <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
                Report bullying, harassment, discrimination, accommodation, or academic concerns
                confidentially—including anonymously if preferred.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/welfare')}
              className="cta unidel-btn-gold font-ui text-[14px] px-5 py-2.5 min-h-[44px] inline-flex items-center gap-2 self-start"
            >
              <span>Open Student Welfare Centre</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </Panel>

          <div className="bg-[#071F49] rounded-[8px] p-6 sm:p-7 text-white flex flex-col justify-between gap-5 border-t-[3px] border-[#C8962E]">
            <div className="space-y-2.5">
              <h2 className="font-heading font-bold text-[21px] text-white">
                Student Achievements &amp; Recognition
              </h2>
              <p className="font-ui text-[15px] text-[#E6EFFB] leading-[1.6]">
                Submit verified Senate honours, technology prototypes, research awards, and sporting
                medals for official verification.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/achievements')}
              className="cta unidel-btn-gold font-ui text-[14px] px-5 py-2.5 min-h-[44px] inline-flex items-center gap-2 self-start"
            >
              <span>Explore Student Achievements</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      <NeedHelpBox
        officeName="Student Affairs Division (UNIDEL)"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
