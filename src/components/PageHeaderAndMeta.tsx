import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {Panel} from './Panel';

export interface PageQuickLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface PageIntroProps {
  title: string;
  purpose: string;
  verifiedBy: string;
  lastUpdated: string;
  breadcrumbs?: {label: string; route?: PageRoute; param?: string}[];
  sectionLinks?: PageQuickLink[];
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const PageIntroHeader: React.FC<PageIntroProps> = ({
  title,
  purpose,
  verifiedBy,
  lastUpdated,
  breadcrumbs,
  sectionLinks,
  onNavigate,
}) => {
  return (
    <section className="bg-gradient-to-r from-[#071F49] to-[#0B1220] text-white border-b-[3px] border-[#C8962E] py-8 md:py-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="font-ui text-[14px] text-[#C9DBF5] mb-3 flex flex-wrap items-center gap-1.5"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#C8962E]">
                    &gt;
                  </span>
                )}
                {crumb.route ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(crumb.route!, crumb.param)}
                    className="hover:text-[#C8962E] hover:underline font-medium text-[#E6EFFB]"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-white font-semibold">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <h1 className="unidel-hero-title text-white">
          {title}
        </h1>
        <p className="mt-2.5 text-[#E6EFFB] max-w-3xl unidel-body-text">
          {purpose}
        </p>

        {sectionLinks && sectionLinks.length > 0 && (
          <nav
            aria-label="In-page navigation"
            className="no-print mt-5 flex flex-wrap items-center gap-2.5"
          >
            {sectionLinks.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-ui text-[14px] font-semibold px-3.5 py-2 min-h-[42px] inline-flex items-center rounded-[6px] bg-transparent border border-[#C9DBF5]/50 text-white hover:border-[#C8962E] hover:text-[#C8962E] transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.onClick}
                  className="font-ui text-[14px] font-semibold px-3.5 py-2 min-h-[42px] inline-flex items-center rounded-[6px] bg-transparent border border-[#C9DBF5]/50 text-white hover:border-[#C8962E] hover:text-[#C8962E] transition-colors"
                >
                  {link.label}
                </button>
              )
            )}
          </nav>
        )}

        <div className="mt-5 pt-4 border-t border-[#103B82] flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-[14px] text-[#E6EFFB]">
          <span>
            <strong className="font-semibold text-[#C8962E]">Reference Source:</strong> {verifiedBy}
          </span>
          <span aria-hidden="true" className="text-[#C9DBF5] hidden sm:inline">
            |
          </span>
          <span>
            <strong className="font-semibold text-[#C8962E]">Status:</strong> {lastUpdated}
          </span>
        </div>
      </div>
    </section>
  );
};

interface NeedHelpFooterProps {
  officeName: string;
  officeEmail?: string;
  officeHours?: string;
  officeLocation: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const NeedHelpBox: React.FC<NeedHelpFooterProps> = ({
  officeName,
  officeEmail = UNIVERSITY_CONTACT.email,
  officeHours = UNIVERSITY_CONTACT.hours,
  officeLocation,
  onNavigate,
}) => {
  return (
    <section className="no-print bg-[#E6EFFB] py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <Panel contentClassName="p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 min-w-0">
            <h2 className="unidel-section-title text-[#071F49]">
              Need Official Clarification?
            </h2>
            <div className="w-[36px] h-[3px] bg-[#C8962E]" aria-hidden="true" />
            <p className="unidel-body-text text-[#334155] max-w-2xl pt-1">
              For official confirmation on policies covered on this page, please consult the{' '}
              <strong className="text-[#0F172A]">{officeName}</strong> or verify updates on{' '}
              <a
                href={UNIVERSITY_CONTACT.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#103B82] font-semibold hover:underline"
              >
                unidel.edu.ng
              </a>
              .
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 font-ui text-[14px] leading-[1.5] text-[#334155]">
              <a
                href={`mailto:${officeEmail}?subject=Enquiry%20from%20UNIDEL%20Student%20Information%20Portal`}
                className="text-[#103B82] font-semibold hover:underline break-all"
              >
                <strong className="text-[#0F172A]">Email:</strong> {officeEmail}
              </a>
              <span>
                <strong className="text-[#0F172A]">Hours:</strong> {officeHours}
              </span>
              <span>
                <strong className="text-[#0F172A]">Office:</strong> {officeLocation}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/help')}
              className="cta font-ui text-[15px] leading-[1.25] font-semibold px-4 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Student Help Centre</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="font-ui text-[15px] leading-[1.25] font-semibold px-4 py-2.5 min-h-[44px] unidel-btn-secondary whitespace-nowrap"
            >
              Contact Directory
            </button>
          </div>
        </Panel>
      </div>
    </section>
  );
};
