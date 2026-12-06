import React, {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {HELP_OFFICES, UNIVERSITY_CONTACT} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface HelpPageProps {
  selectedParam?: string;
  initialMode?: 'help' | 'contact';
  onNavigate: (route: PageRoute, param?: string) => void;
}

interface HelpTopicItem {
  id: string;
  topic: string;
  summary: string;
  route: PageRoute;
  param?: string;
  actionLabel: string;
  keywords: string;
}

const HELP_CENTRE_TOPICS: HelpTopicItem[] = [
  {
    id: 'topic-news-memos',
    topic: 'Official News, Memos & Registrar Circulars',
    summary:
      'Access verified university briefings, official Registry circulars such as Circular 0018 on portal reopening fees, and printable student preparation sheets.',
    route: '/news',
    actionLabel: 'Open News & Official Memos',
    keywords: 'news memos circulars announcements bulletin portal reopening 0018 registrar',
  },
  {
    id: 'topic-admissions-screening',
    topic: 'Admissions Screening & Post-UTME Policy',
    summary:
      'UNIDEL conducts screening online without a written Post-UTME exam unless officially announced. Candidates upload O’Levels on JAMB CAPS and complete Kofa screening.',
    route: '/freshers-guide',
    actionLabel: "Open Freshers' Guide",
    keywords: 'admissions post utme screening exam jamb caps olevel upload',
  },
  {
    id: 'topic-kofa-clearance',
    topic: 'Online Clearance on UNIDEL Kofa Portal',
    summary:
      'Complete NIN entry, O’Level scratch card verification, and acceptance fee receipts on https://unidel.waeup.org before visiting your Faculty Officer.',
    route: '/freshers-guide',
    actionLabel: 'View Clearance Checklist',
    keywords: 'online clearance kofa unidel.waeup.org nin scratch card acceptance',
  },
  {
    id: 'topic-fees',
    topic: 'School Fees, Invoices & Dues Payment',
    summary:
      'Generate payment invoices exclusively inside unidel.waeup.org. Confirm faculty/departmental levies directly with your Faculty Finance Officer.',
    route: '/fees',
    actionLabel: 'Fees & Dues Guidance',
    keywords: 'fees school charges tuition bursary invoice payment receipt dues',
  },
  {
    id: 'topic-course-reg',
    topic: 'Course Registration & Examination Eligibility',
    summary:
      'Fee clearance and approved online course registration on unidel.waeup.org are required before matriculation and semester examination entry.',
    route: '/news',
    param: 'course-registration-fees-and-examination-eligibility',
    actionLabel: 'Read Policy Briefing',
    keywords: 'course registration exams eligibility matriculation gown kofa',
  },
  {
    id: 'topic-cgpa',
    topic: 'CGPA & Session GPA Calculation',
    summary:
      'Calculate GPA or multi-session CGPA using selectable 5.0-point, 4.0-point, or custom grade weights.',
    route: '/cgpa',
    actionLabel: 'Launch CGPA Calculator',
    keywords: 'cgpa gpa grade point calculator 5.0 4.0 transcript',
  },
  {
    id: 'topic-change-course',
    topic: 'Change of Course / Inter-Faculty Transfer',
    summary:
      'Eligibility depends on departmental vacancy, O’Level/UTME requirements, good academic standing, Faculty Officer clearance, and JAMB CAPS regularisation.',
    route: '/change-of-course',
    actionLabel: 'Change of Course Guide',
    keywords: 'change of course transfer faculty department jamb caps standing',
  },
  {
    id: 'topic-handbook',
    topic: 'Student Handbook, Dress Expectations & Conduct',
    summary:
      'Expected respectful campus behaviour, lab/moot/clinical attire, and Senate examination malpractice zero tolerance.',
    route: '/handbook',
    actionLabel: 'Open Student Handbook',
    keywords: 'handbook rules conduct dress code malpractice cultism',
  },
  {
    id: 'topic-siwes',
    topic: 'Final-Year Projects & SIWES Industrial Training',
    summary:
      'Guidelines on supervisor allocation, final-year research project preparation, and SIWES placement/logbook endorsement.',
    route: '/projects-siwes',
    actionLabel: 'Projects & SIWES Guide',
    keywords: 'projects thesis dissertation siwes industrial training logbook',
  },
  {
    id: 'topic-library',
    topic: 'University Library & Digital Research Support',
    summary:
      'Accessing UNIDEL University Library reading halls, registration cards, borrowing rules, and research desk support.',
    route: '/library',
    actionLabel: 'Visit Library Guide',
    keywords: 'library reading hall books research id card borrowing',
  },
  {
    id: 'topic-ced',
    topic: 'Centre for Entrepreneurship Development (CED)',
    summary:
      'University-wide entrepreneurship coursework and practical skill acquisition coordinated by CED.',
    route: '/ced',
    actionLabel: 'Explore CED Programmes',
    keywords: 'ced entrepreneurship vocational skills enterprise development',
  },
  {
    id: 'topic-campuses',
    topic: 'Three Campuses & Faculty Locations',
    summary:
      'Browse faculties and academic units across Main Campus (Agbor), Owa-Alero Campus, and Owa-Oyibu Campus.',
    route: '/academics',
    actionLabel: 'Explore Faculties & Campuses',
    keywords: 'agbor owa-alero owa-oyibu campuses faculties departments location',
  },
  {
    id: 'topic-sug-sports',
    topic: 'SUG, Football, Basketball, Associations & Clubs',
    summary:
      'Connect with Student Union representation, register interest for Football/Basketball, or enquire about cultural associations and clubs.',
    route: '/campus-life',
    actionLabel: 'Campus Life Hub',
    keywords: 'sug student union sports football basketball associations clubs',
  },
  {
    id: 'topic-opportunities',
    topic: 'Scholarships, Competitions & Innovation',
    summary:
      'View verified scholarship status notices and submit campus innovation ideas or verified achievement nominations.',
    route: '/opportunities',
    actionLabel: 'Open Opportunities',
    keywords: 'scholarships awards competitions innovation achievements',
  },
  {
    id: 'topic-welfare',
    topic: 'Bullying, Harassment, Discrimination & Welfare Support',
    summary:
      'Submit named or anonymous reports safely across 8 welfare categories with optional evidence uploads.',
    route: '/welfare',
    actionLabel: 'Open Welfare Centre',
    keywords: 'bullying harassment discrimination welfare accommodation faculty complaint anonymous proposal',
  },
  {
    id: 'topic-contact',
    topic: 'Official Emails, Mailing Address & Portals',
    summary:
      'Direct verified UNIDEL emails (info@unidel.edu.ng, vc.info@unidel.edu.ng, dvc@unidel.edu.ng), P.M.B 2090, and unidel.edu.ng.',
    route: '/contact',
    actionLabel: 'Jump to Contact Directory',
    keywords: 'email phone address contact pmb 2090 info@unidel.edu.ng vc dvc',
  },
];

export const HelpPage: React.FC<HelpPageProps> = ({
  selectedParam,
  initialMode = 'help',
  onNavigate,
}) => {
  const [helpSearch, setHelpSearch] = useState(
    selectedParam && !HELP_OFFICES.some((o) => o.id === selectedParam) ? selectedParam : ''
  );

  useEffect(() => {
    if (selectedParam && !HELP_OFFICES.some((o) => o.id === selectedParam)) {
      setHelpSearch(selectedParam);
    } else if (!selectedParam) {
      setHelpSearch('');
    }
  }, [selectedParam]);

  const matchingTopics = useMemo(() => {
    const q = helpSearch.trim().toLowerCase();
    if (!q) return HELP_CENTRE_TOPICS;
    const terms = q.split(/\s+/);
    return HELP_CENTRE_TOPICS.filter((item) => {
      const hay = `${item.topic} ${item.summary} ${item.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [helpSearch]);

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title={
          initialMode === 'contact'
            ? 'Official UNIDEL Contact Directory'
            : 'Student Help Centre & Contact Directory'
        }
        purpose={
          initialMode === 'contact'
            ? 'Verified University of Delta (UNIDEL), Agbor mailing details, official institutional emails, Kofa portal links, and campus support desks.'
            : 'Search answers across academic procedures, screening, Kofa portal clearance, CGPA, welfare reporting, and verified university offices.'
        }
        verifiedBy="University of Delta Verified Channels (unidel.edu.ng)"
        lastUpdated="Verified Institutional Contacts Only"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: initialMode === 'contact' ? 'Contact Directory' : 'Student Help Centre'},
        ]}
        sectionLinks={[
          {label: 'Search Help Topics', href: '#help-search-section'},
          {label: 'Verified Email & Address', href: '#verified-channels'},
          {label: 'University Office Directory', href: '#office-directory'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Prominent Client-Side Search */}
        <section
          id="help-search-section"
          className="bg-[#071F49] text-white rounded-[8px] p-6 sm:p-8 space-y-5 border-b-2 border-[#C8962E]"
        >
          <div className="max-w-3xl space-y-1.5">
            <div className="text-[14px] font-ui font-bold uppercase tracking-wider text-[#C8962E]">
              Student Help Centre
            </div>
            <h2 className="font-heading font-extrabold text-[24px] sm:text-[30px] text-white">
              What would you like to know?
            </h2>
            <p className="font-ui text-[15px] sm:text-[16px] text-[#E6EFFB]">
              Search verified UNIDEL portal guides across {HELP_CENTRE_TOPICS.length} institutional topics — no guessing, no
              fabricated answers.
            </p>
          </div>

          <div className="relative max-w-2xl">
            <Search
              className="w-5 h-5 text-[#103B82] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={helpSearch}
              onChange={(e) => setHelpSearch(e.target.value)}
              placeholder="Type a question or topic (e.g. screening, unidel.waeup.org, change of course, welfare)..."
              aria-label="What would you like to know?"
              className="unidel-input w-full pl-12 pr-20 py-3 min-h-[48px] text-[16px]"
            />
            {helpSearch && (
              <button
                type="button"
                onClick={() => setHelpSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-[14px] font-ui font-semibold text-[#103B82] hover:underline"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 text-[14px] font-ui">
            {['news', 'memos', 'screening', 'fees', 'CGPA', 'welfare', 'Owa-Alero', 'SIWES'].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setHelpSearch(chip)}
                className="px-3 py-1.5 rounded-[4px] bg-[#103B82] border border-[#C9DBF5]/40 hover:bg-[#0B1220] text-white transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </section>

        {/* Filtered Help Topics */}
        <Panel contentClassName="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#C9DBF5]">
            <PanelHeading
              title={`Help Index (${matchingTopics.length} matching ${matchingTopics.length === 1 ? 'topic' : 'topics'})`}
            />
            {helpSearch && (
              <button
                type="button"
                onClick={() => setHelpSearch('')}
                className="font-ui text-[14px] font-semibold text-[#C62838] hover:underline"
              >
                Show all {HELP_CENTRE_TOPICS.length} topics
              </button>
            )}
          </div>

          {matchingTopics.length === 0 ? (
            <PanelCard className="p-6 sm:p-8 space-y-3">
              <h3 className="font-heading font-bold text-[19px] text-[#071F49]">
                No verified guide matched &ldquo;{helpSearch}&rdquo;
              </h3>
              <p className="font-ui text-[15px] text-[#334155] leading-relaxed max-w-2xl">
                We only publish verified university guidance. If your question requires specific
                official clarification, please check{' '}
                <a
                  href={UNIVERSITY_CONTACT.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#103B82] underline font-semibold"
                >
                  unidel.edu.ng
                </a>{' '}
                or email <strong className="text-[#0F172A]">{UNIVERSITY_CONTACT.email}</strong>.
              </p>
            </PanelCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchingTopics.map((item) => (
                <PanelCard
                  key={item.id}
                  className="p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-[18px] text-[#071F49] leading-snug">
                      {item.topic}
                    </h3>
                    <p className="font-ui text-[15px] text-[#334155] leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="pt-2 border-t border-[#D4E2F7]">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route, item.param)}
                      className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2 min-h-[40px] inline-flex items-center gap-1"
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </PanelCard>
              ))}
            </div>
          )}
        </Panel>

        {/* Verified Official Contact Channels */}
        <Panel id="verified-channels" contentClassName="p-6 sm:p-8 space-y-5">
          <PanelHeading
            title="Verified Institutional Contact Channels"
            subtitle={UNIVERSITY_CONTACT.phoneStatusNote}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-ui text-[14px]">
            <PanelCard className="p-4 space-y-1">
              <div className="font-bold text-[#071F49]">Mailing Address</div>
              <p className="text-[#334155]">{UNIVERSITY_CONTACT.mailingAddress}</p>
            </PanelCard>

            <PanelCard className="p-4 space-y-1.5">
              <div className="font-bold text-[#071F49]">Official Emails</div>
              <div className="space-y-1 text-[14px]">
                <a href={`mailto:${UNIVERSITY_CONTACT.email}`} className="block text-[#103B82] font-semibold hover:underline">
                  {UNIVERSITY_CONTACT.email}
                </a>
                <a href={`mailto:${UNIVERSITY_CONTACT.vcEmail}`} className="block text-[#103B82] font-semibold hover:underline">
                  {UNIVERSITY_CONTACT.vcEmail}
                </a>
                <a href={`mailto:${UNIVERSITY_CONTACT.dvcEmail}`} className="block text-[#103B82] font-semibold hover:underline">
                  {UNIVERSITY_CONTACT.dvcEmail}
                </a>
              </div>
            </PanelCard>

            <PanelCard className="p-4 space-y-1.5">
              <div className="font-bold text-[#071F49]">Official Web Portals</div>
              <div className="space-y-1 text-[14px]">
                <a
                  href={UNIVERSITY_CONTACT.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#103B82] font-semibold hover:underline"
                >
                  unidel.edu.ng
                </a>
                <a
                  href={UNIVERSITY_CONTACT.kofaPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#103B82] font-semibold hover:underline"
                >
                  unidel.waeup.org (Kofa)
                </a>
              </div>
            </PanelCard>

            <PanelCard className="p-4 space-y-1">
              <div className="font-bold text-[#071F49]">Administrative Hours</div>
              <p className="text-[#334155]">{UNIVERSITY_CONTACT.hours}</p>
            </PanelCard>
          </div>
        </Panel>

        {/* Office Directory */}
        <Panel id="office-directory" contentClassName="p-5 sm:p-6 space-y-5">
          <PanelHeading
            title="University Offices & Student Support Desks"
            subtitle="Find which office handles enquiries, admissions records, ICT portal access, or welfare matters."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HELP_OFFICES.map((office) => {
              const highlighted = selectedParam === office.id;
              return (
                <article
                  key={office.id}
                  className={`border rounded-[8px] p-6 flex flex-col justify-between space-y-4 transition-colors ${
                    highlighted
                      ? 'bg-[#D4E2F7]/50 border-[#103B82]'
                      : 'bg-transparent border-[#D4E2F7] hover:border-[#103B82]'
                  }`}
                >
                  <div className="space-y-3">
                    <span className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82]">
                      {office.group}
                    </span>
                    <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                      {office.name}
                    </h3>

                    <ul className="list-disc pl-5 space-y-1 text-[15px] text-[#334155]">
                      {office.problemsHandled.map((prob) => (
                        <li key={prob}>{prob}</li>
                      ))}
                    </ul>

                    <div className="bg-transparent border border-[#C9DBF5] rounded-[6px] p-3 font-ui text-[14px] text-[#334155]">
                      <strong className="text-[#0F172A]">When to Contact:</strong>{' '}
                      {office.whenToContact}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#D4E2F7] space-y-1.5 font-ui text-[14px] text-[#334155]">
                    <div className="text-[#0F172A]">{office.officeLocation}</div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
                      {office.email && (
                        <a
                          href={`mailto:${office.email}`}
                          className="text-[#103B82] font-semibold hover:underline"
                        >
                          {office.email}
                        </a>
                      )}
                      {office.portalUrl && (
                        <a
                          href={office.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#103B82] font-semibold hover:underline"
                        >
                          {office.portalUrl.replace('https://', '')}
                        </a>
                      )}
                    </div>
                    <div className="text-[14px] text-[#334155] italic">{office.verificationNote}</div>
                  </div>
                </article>
              );
            })}
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="UNIDEL General Enquiries & Registry Desk"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
