import React, {useState} from 'react';
import {ChevronRight} from 'lucide-react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {UniversityLogo} from './UniversityLogo';
import {submitInstitutionalForm} from '../services/submissionService';

interface FooterProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  const [updateEmail, setUpdateEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [updateNotice, setUpdateNotice] = useState('');
  const [updateIsError, setUpdateIsError] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribing) return;

    const cleanEmail = updateEmail.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setUpdateIsError(true);
      setUpdateNotice('Please enter a valid email address.');
      return;
    }

    setSubscribing(true);
    setUpdateNotice('');
    setUpdateIsError(false);

    try {
      const response = await submitInstitutionalForm('general-enquiry', {
        enquiryType: 'Updates Alert Subscription',
        recipientOffice: 'UNIDEL Portal Information & Updates Desk',
        email: cleanEmail,
        contactInfo: cleanEmail,
        category: 'Updates Alerts',
        details: 'Subscribed for official UNIDEL student portal updates alerts.',
      });

      if (!response.submitted) {
        setUpdateIsError(true);
        setUpdateNotice(
          response.error ||
            'Could not save your subscription to Google Sheets. Please try again.'
        );
        return;
      }

      setUpdateIsError(false);
      setUpdateNotice(
        response.message || 'Thank you. Your email update alert subscription has been saved.'
      );
      setUpdateEmail('');
    } catch {
      setUpdateIsError(true);
      setUpdateNotice('Network error while connecting to Google Sheets. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div className="no-print">
      {/* Slim near-black strip above footer */}
      <div className="h-2.5 w-full bg-[#0B1220]" aria-hidden="true" />

      <footer className="bg-[#071F49] text-white relative overflow-hidden reveal">
        <div className="h-[3px] w-full bg-[#C8962E]" aria-hidden="true" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 items-start">
            {/* University Identity */}
            <div className="lg:col-span-3 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-[6px] bg-[#E6EFFB] p-1 flex items-center justify-center shrink-0">
                  <UniversityLogo
                    className="w-full h-full object-contain"
                    fallbackClassName="font-heading font-extrabold text-[14px] text-[#071F49]"
                  />
                </div>
                <div className="leading-[1.3]">
                  <div className="font-heading font-extrabold text-[15px] tracking-tight text-white uppercase">
                    University of Delta
                  </div>
                  <div className="font-heading font-bold text-[14px] text-[#E6EFFB]">
                    (UNIDEL), Agbor
                  </div>
                </div>
              </div>
              <p className="font-ui italic text-[14px] leading-[1.6] text-[#C8962E] font-medium">
                Knowledge • Service • Progress
              </p>
              <p className="font-ui text-[14px] text-[#E6EFFB] leading-[1.6]">
                Independent student information and engagement initiative proposed for UNIDEL. Always
                verify official directives on{' '}
                <a
                  href={UNIVERSITY_CONTACT.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#C8962E] hover:text-white"
                >
                  unidel.edu.ng
                </a>
                .
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#103B82] lg:pl-4">
              <h3 className="font-heading font-bold text-[15px] text-[#C8962E] mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2 font-ui text-[14px] text-[#E6EFFB]">
                {[
                  {label: 'Home', route: '/' as PageRoute},
                  {label: 'About UNIDEL', route: '/about' as PageRoute},
                  {label: 'News & Updates', route: '/news' as PageRoute},
                  {label: 'Contact Us', route: '/contact' as PageRoute},
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="link-underline hover:text-[#C8962E] transition-colors inline-flex items-center gap-1.5 text-left"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#C8962E] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Academic Resources */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#103B82] lg:pl-4">
              <h3 className="font-heading font-bold text-[15px] text-[#C8962E] mb-3">
                Academic Resources
              </h3>
              <ul className="space-y-2 font-ui text-[14px] text-[#E6EFFB]">
                {[
                  {label: "Freshers' Guide", route: '/freshers-guide' as PageRoute},
                  {label: 'CGPA Calculator', route: '/cgpa' as PageRoute},
                  {label: 'Academic Calendar', route: '/calendar' as PageRoute},
                  {label: 'Library Services', route: '/library' as PageRoute},
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="link-underline hover:text-[#C8962E] transition-colors inline-flex items-center gap-1.5 text-left"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#C8962E] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Student Services */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#103B82] lg:pl-4">
              <h3 className="font-heading font-bold text-[15px] text-[#C8962E] mb-3">
                Student Services
              </h3>
              <ul className="space-y-2 font-ui text-[14px] text-[#E6EFFB]">
                {[
                  {label: 'SUG & Student Affairs', route: '/sug' as PageRoute},
                  {label: 'Welfare & Feedback', route: '/welfare' as PageRoute},
                  {label: 'Sports & Associations', route: '/sports' as PageRoute},
                  {label: 'Student Help Centre', route: '/help' as PageRoute},
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="link-underline hover:text-[#C8962E] transition-colors inline-flex items-center gap-1.5 text-left"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#C8962E] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Contact & Updates */}
            <div className="lg:col-span-3 lg:border-l lg:border-[#103B82] lg:pl-4 space-y-3">
              <h3 className="font-heading font-bold text-[15px] text-[#C8962E]">
                Connect With Us
              </h3>
              <ul className="space-y-1.5 font-ui text-[14px] text-[#E6EFFB]">
                <li>{UNIVERSITY_CONTACT.mailingAddress}</li>
                <li>
                  <a href={`mailto:${UNIVERSITY_CONTACT.email}`} className="link-underline text-[#C8962E]">
                    {UNIVERSITY_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={UNIVERSITY_CONTACT.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    unidel.edu.ng
                  </a>
                </li>
                <li>
                  <a
                    href={UNIVERSITY_CONTACT.kofaPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    unidel.waeup.org (Kofa Portal)
                  </a>
                </li>
              </ul>

              <form onSubmit={handleSubscribe} className="pt-1 space-y-1.5">
                <label
                  htmlFor="footer-updates-email"
                  className="block font-ui text-[14px] font-semibold text-[#C8962E]"
                >
                  Updates Alerts
                </label>
                <div className="flex items-stretch rounded-[6px] overflow-hidden bg-white border border-[#C9DBF5]">
                  <input
                    id="footer-updates-email"
                    type="email"
                    value={updateEmail}
                    disabled={subscribing}
                    onChange={(e) => setUpdateEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 px-3 py-2 text-[14px] text-[#0F172A] placeholder:text-[#64748B] bg-white focus:outline-none disabled:opacity-70"
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    aria-busy={subscribing}
                    className={`cta ${subscribing ? 'is-loading' : ''} px-3.5 min-h-[40px] unidel-btn-gold rounded-none border-0 border-l border-[#A97C20] text-[14px] flex items-center justify-center shrink-0`}
                  >
                    {subscribing ? 'Saving...' : 'Subscribe'}
                  </button>
                </div>
                {updateNotice && (
                  <p
                    role={updateIsError ? 'alert' : 'status'}
                    className={`font-ui text-[14px] text-white bg-[#0B1220] border rounded-[4px] px-2.5 py-1.5 leading-snug ${
                      updateIsError ? 'border-[#C62838]' : 'border-[#C8962E]'
                    }`}
                  >
                    {updateNotice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="bg-[#0B1220] border-t border-[#103B82] relative z-10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-ui text-[14px] text-[#E6EFFB]">
            <div>
              © 2026 University of Delta (UNIDEL). Independent student initiative proposed for UNIDEL.
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <button
                type="button"
                onClick={() => onNavigate('/privacy')}
                className="link-underline hover:text-[#C8962E] transition-colors"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('/terms')}
                className="link-underline hover:text-[#C8962E] transition-colors"
              >
                Terms of Use
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('/accessibility')}
                className="link-underline hover:text-[#C8962E] transition-colors"
              >
                Accessibility
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('/sitemap')}
                className="link-underline hover:text-[#C8962E] transition-colors"
              >
                Sitemap
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
