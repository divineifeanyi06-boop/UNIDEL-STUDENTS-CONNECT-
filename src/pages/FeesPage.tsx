import React from 'react';
import {ArrowRight} from 'lucide-react';
import {FEE_CATEGORIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface FeesPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const FeesPage: React.FC<FeesPageProps> = ({onNavigate}) => {
  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Fees & Dues Guidance"
        purpose="How official University of Delta (UNIDEL) acceptance charges, school fees, and approved faculty or departmental levies work via the Kofa student portal."
        verifiedBy="UNIDEL Bursary & Student Portal Guidance (unidel.waeup.org)"
        lastUpdated="Verified Payment Protocol"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'Fees & Dues'},
        ]}
        sectionLinks={[
          {label: 'Official Payment Rule', href: '#fees-notice'},
          {label: 'Fee Categories Explained', href: '#fees-categories'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Official Confirmation Notice */}
        <Panel
          id="fees-notice"
          contentClassName="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <h2 className="font-heading font-bold text-[20px] text-[#071F49]">
              Official UNIDEL Payment Verification Notice
            </h2>
            <div className="w-[36px] h-[3px] bg-[#C8962E]" aria-hidden="true" />
            <p className="pt-1 font-ui font-semibold text-[15px] sm:text-base text-[#0F172A]">
              Always generate official school charge invoices inside{' '}
              <span className="text-[#103B82]">unidel.waeup.org</span> before making any payment.
            </p>
            <p className="font-ui text-[15px] text-[#334155] leading-[1.6]">
              This portal explains charge categories without publishing unverified fee schedules or
              private bank account numbers. Confirm current programme-specific charges directly on
              your student portal account.
            </p>
          </div>

          <a
            href={UNIVERSITY_CONTACT.kofaPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta font-ui text-[14.5px] px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <span>Open Kofa Portal</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </Panel>

        {/* Fee Categories */}
        <Panel id="fees-categories" contentClassName="p-5 sm:p-6 space-y-5">
          <PanelHeading title="Fee and Levy Categories" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {FEE_CATEGORIES.map((fee) => (
              <PanelCard
                key={fee.id}
                as="article"
                className="p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#D4E2F7]">
                    <h3 className="font-heading font-bold text-[18px] sm:text-[19px] text-[#0F172A]">
                      {fee.title}
                    </h3>
                    <span className="font-ui text-[14px] font-semibold text-[#071F49] px-2.5 py-0.5 rounded-[4px] border border-[#C8962E] shrink-0">
                      Portal Guidance
                    </span>
                  </div>

                  <dl className="space-y-3 text-[15px]">
                    <div>
                      <dt className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82]">
                        1. What Is It?
                      </dt>
                      <dd className="mt-1 text-[#0F172A] leading-[1.6]">{fee.whatIsIt}</dd>
                    </div>

                    <div>
                      <dt className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82]">
                        2. Purpose
                      </dt>
                      <dd className="mt-1 text-[#334155] leading-[1.6]">{fee.whyItExists}</dd>
                    </div>

                    {fee.pointsCovered && fee.pointsCovered.length > 0 && (
                      <div className="bg-transparent border border-[#C9DBF5] rounded-[6px] p-4">
                        <div className="font-ui text-[14px] font-bold text-[#0F172A] mb-2">
                          Important Student Safeguards:
                        </div>
                        <ul className="space-y-1.5 text-[15px] text-[#334155] list-disc pl-4">
                          {fee.pointsCovered.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="pt-4 border-t border-[#D4E2F7] space-y-2 font-ui text-[14px] text-[#334155]">
                  <div>
                    <strong className="text-[#0F172A]">Collected By:</strong> {fee.whoCollectsIt}
                  </div>
                  <div>
                    <strong className="text-[#0F172A]">Where to Pay:</strong> {fee.whereToPay}
                  </div>
                  <div>
                    <strong className="text-[#0F172A]">Confirm Current Figure:</strong>{' '}
                    {fee.whereToConfirmAmount}
                  </div>
                </div>
              </PanelCard>
            ))}
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="UNIDEL Bursary & Kofa Portal Support Desk"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
