import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {
  CALENDAR_MILESTONES,
  CAMPUSES,
  DEPARTMENTS,
  FACULTIES,
  FAQ_ITEMS,
  FEE_CATEGORIES,
  HANDBOOK_EXPECTED_CONDUCT,
  HANDBOOK_PUNISHABLE_OFFENCES,
  HELP_OFFICES,
  NEWS_STORIES,
  STUDENT_PREPARATION_GUIDES,
} from '../data/universityData';
import {
  ACHIEVEMENT_CATEGORIES,
  CAMPUS_LIFE_STREAMS,
  CLUB_CATEGORIES,
  SOCIOCULTURAL_ASSOCIATIONS,
  WELFARE_CATEGORIES,
} from '../data/campusLifeData';
import {PageRoute} from '../types/university';

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category:
    | 'Page'
    | 'News'
    | 'Student Guide'
    | 'Student Handbook'
    | 'Academic Date'
    | 'FAQ'
    | 'Department'
    | 'Faculty'
    | 'Campus'
    | 'Office'
    | 'Fees'
    | 'Library'
    | 'CED'
    | 'Campus Life'
    | 'Welfare';
  route: PageRoute;
  param?: string;
  keywords: string;
}

export function buildSearchIndex(): SearchEntry[] {
  const staticPages: SearchEntry[] = [
    {
      id: 'page-home',
      title: 'Home — UNIDEL Student Information Portal',
      subtitle: 'Quick access cards, news & updates, academic resources, opportunities, and Vice-Chancellor briefing.',
      category: 'Page',
      route: '/',
      keywords: 'home unidel delta agbor student portal',
    },
    {
      id: 'page-about',
      title: 'About UNIDEL & Vice-Chancellor Profile',
      subtitle: 'Overview of the University of Delta, Agbor and Professor Eric Chiedum Eboh (Project RAISE UNIDEL Higher).',
      category: 'Page',
      route: '/about',
      keywords: 'about unidel university of delta agbor eric chiedum eboh vice chancellor project raise mission',
    },
    {
      id: 'page-academics',
      title: 'Explore UNIDEL — Campuses, Faculties & Departments Directory',
      subtitle: 'Browse all 11 official UNIDEL faculties and departments across Agbor, Owa-Alero, and Owa-Oyibu campuses.',
      category: 'Page',
      route: '/academics',
      keywords: 'academics faculties departments agbor owa-alero owa-oyibu directory explorer',
    },
    {
      id: 'page-academic-resources',
      title: 'Academic Resources Hub',
      subtitle: 'Freshers Guide, Student Handbook, CGPA Calculator, Change of Course, Fees, Calendar, SIWES, Library & CED.',
      category: 'Page',
      route: '/academic-resources',
      keywords: 'academic resources hub guides handbooks calculators fees siwes library ced',
    },
    {
      id: 'page-freshers',
      title: "Freshers' Guide & Screening Checklist",
      subtitle: 'JAMB CAPS O’Level upload, unidel.waeup.org screening, NIN verification, and Faculty Officer physical clearance.',
      category: 'Page',
      route: '/freshers-guide',
      keywords:
        'freshers guide clearance screening jamb caps olevel scratch card nin birth certificate lga acceptance kofa unidel.waeup.org',
    },
    {
      id: 'page-fees',
      title: 'Fees & Dues Guidance',
      subtitle: 'Acceptance & school charges via unidel.waeup.org Bursary invoice and approved faculty/departmental levies.',
      category: 'Fees',
      route: '/fees',
      keywords: 'fees dues school charges bursary acceptance payment portal kofa invoice',
    },
    {
      id: 'page-handbook',
      title: 'Student Handbook & Conduct Rules',
      subtitle: 'Expected student conduct, dress expectations, registration rules, and examination malpractice sanctions.',
      category: 'Student Handbook',
      route: '/handbook',
      keywords: 'student handbook conduct rules dress code exam malpractice cultism harassment plagiarism',
    },
    {
      id: 'page-cgpa',
      title: 'CGPA Calculator (5.0 / 4.0 / Custom Scale)',
      subtitle: 'Calculate semester GPA and cumulative CGPA with selectable grading scale and clear policy notice.',
      category: 'Page',
      route: '/cgpa',
      keywords: 'cgpa gpa grade point calculator 5.0 4.0 credit units semester scale',
    },
    {
      id: 'page-change-course',
      title: 'Change of Course Procedure',
      subtitle: 'Faculty transfer guidance, academic standing checks, JAMB CAPS / Admissions confirmation, and Faculty Desk steps.',
      category: 'Page',
      route: '/change-of-course',
      keywords: 'change of course programme transfer faculty admissions registry',
    },
    {
      id: 'page-calendar',
      title: 'Academic Calendar & Key Milestones',
      subtitle: 'Portal registration, matriculation, semester examinations, and SIWES schedule verification guide.',
      category: 'Academic Date',
      route: '/calendar',
      keywords: 'calendar academic dates registration matriculation exams resumption break siwes',
    },
    {
      id: 'page-projects-siwes',
      title: 'Projects and SIWES',
      subtitle: 'Final-year undergraduate research projects checklist and Industrial Training (SIWES) coordination.',
      category: 'Page',
      route: '/projects-siwes',
      keywords: 'projects thesis research siwes industrial training logbook supervisor placement',
    },
    {
      id: 'page-library',
      title: 'University Library Services',
      subtitle: 'Reading library cards, research study resources, library conduct, and digital/ICT support.',
      category: 'Library',
      route: '/library',
      keywords: 'university library books reading hall research e-library id card',
    },
    {
      id: 'page-ced',
      title: 'Centre for Entrepreneurship Development (CED)',
      subtitle: 'University entrepreneurship training, practical vocational skill pathways, and academic integration.',
      category: 'CED',
      route: '/ced',
      keywords: 'ced entrepreneurship development practical skills vocational business enterprise',
    },
    {
      id: 'page-news',
      title: 'News & Updates',
      subtitle: 'Verified UNIDEL university updates, portal guidance summaries, and downloadable student preparation sheet.',
      category: 'News',
      route: '/news',
      keywords: 'news updates announcements memos circulars unidel.edu.ng',
    },
    {
      id: 'page-campuses',
      title: 'Our Campuses — Agbor, Owa-Alero & Owa-Oyibu',
      subtitle: 'Explore UNIDEL’s three Delta State campuses, administrative offices, and campus locations.',
      category: 'Campus',
      route: '/campuses',
      keywords: 'campuses main campus agbor alihame owa-alero owa-oyibu locations directions',
    },
    {
      id: 'page-opportunities',
      title: 'Opportunities — Scholarships, Competitions & Innovation',
      subtitle: 'Scholarships notice status, competitions & awards, and Student Innovation & Achievements.',
      category: 'Campus Life',
      route: '/opportunities',
      keywords: 'opportunities scholarships competitions awards innovation achievements',
    },
    {
      id: 'page-campus-life',
      title: 'Campus Life Hub',
      subtitle: 'SUG, Football & Basketball Sports Registration, Sociocultural Associations, and Clubs.',
      category: 'Campus Life',
      route: '/campus-life',
      keywords: 'campus life student union sports football basketball associations clubs',
    },
    {
      id: 'page-sug',
      title: 'Student Union Government (SUG)',
      subtitle: 'Executive & legislative representation structures and official Student Union contact form.',
      category: 'Campus Life',
      route: '/sug',
      keywords: 'sug student union government executive legislative welfare advocacy',
    },
    {
      id: 'page-sports',
      title: 'Sports Registration (Football & Basketball)',
      subtitle: 'Register interest for UNIDEL Football or Basketball across campuses and select your playing position.',
      category: 'Campus Life',
      route: '/sports',
      keywords: 'sports football basketball goalkeeper defender midfielder forward point guard centre registration',
    },
    {
      id: 'page-associations',
      title: 'Sociocultural Associations',
      subtitle: 'Anioma / Ika, Urhobo & Isoko, Ijaw & Itsekiri, and wider cultural communities membership enquiry.',
      category: 'Campus Life',
      route: '/associations',
      keywords: 'sociocultural associations anioma ika urhobo isoko ijaw itsekiri igbo edo cultural',
    },
    {
      id: 'page-clubs',
      title: 'Clubs & Societies',
      subtitle: 'Computing, literary & debate, entrepreneurship, creative arts, and volunteer student communities.',
      category: 'Campus Life',
      route: '/clubs',
      keywords: 'clubs societies debate computing technology arts music drama volunteer',
    },
    {
      id: 'page-innovation',
      title: 'Student Innovation & Achievement Submission',
      subtitle: 'Submit technology prototypes, research initiatives, campus improvements, or achievement nominations.',
      category: 'Campus Life',
      route: '/innovation',
      keywords: 'innovation hub proposal technology research raise project nomination',
    },
    {
      id: 'page-welfare',
      title: 'Student Welfare & Feedback Centre',
      subtitle: 'Named or anonymous reporting across 8 welfare categories with optional supporting file upload.',
      category: 'Welfare',
      route: '/welfare',
      keywords: 'welfare feedback bullying harassment discrimination accommodation faculty difficulties anonymous report',
    },
    {
      id: 'page-achievements',
      title: 'Student Achievements & Recognition',
      subtitle: 'Verified achievement pathways and formal verification criteria.',
      category: 'Campus Life',
      route: '/achievements',
      keywords: 'achievements excellence senate dean commendation awards',
    },
    {
      id: 'page-help',
      title: 'Student Help Centre ("What would you like to know?")',
      subtitle: 'Search across admissions, fees, portal clearance, CGPA, housing, welfare, library, and CED.',
      category: 'Page',
      route: '/help',
      keywords: 'help centre search answers guidance desk support',
    },
    {
      id: 'page-contact',
      title: 'Official Contact Directory',
      subtitle: 'Verified UNIDEL emails (info@unidel.edu.ng, vc.info@unidel.edu.ng, dvc@unidel.edu.ng), P.M.B 2090, and portals.',
      category: 'Office',
      route: '/contact',
      keywords: 'contact directory email info@unidel.edu.ng vc dvc address pmb 2090 kofa portal',
    },
    {
      id: 'page-faq',
      title: 'Frequently Asked Questions (FAQ)',
      subtitle: 'Clear answers to common questions about UNIDEL screening, portal, academics, and student welfare.',
      category: 'FAQ',
      route: '/faq',
      keywords: 'faq questions answers help enquiries',
    },
    {
      id: 'page-sitemap',
      title: 'Portal Sitemap — Complete Directory',
      subtitle: 'Browse all UNIDEL student portal pages, academic resources, campuses, and policies.',
      category: 'Page',
      route: '/sitemap',
      keywords: 'sitemap directory pages links index navigation',
    },
  ];

  const newsEntries: SearchEntry[] = NEWS_STORIES.map((item) => ({
    id: `news-${item.id}`,
    title: item.title,
    subtitle: `${item.category} · ${item.shortDate} · ${item.publishingOffice}`,
    category: 'News',
    route: '/news',
    param: item.slug,
    keywords: `${item.title} ${item.summary} ${item.category}`,
  }));

  const guideEntries: SearchEntry[] = STUDENT_PREPARATION_GUIDES.map((g) => ({
    id: `guide-${g.id}`,
    title: g.shortTitle,
    subtitle: `${g.reference} · ${g.subject}`,
    category: 'Student Guide',
    route: '/news',
    param: g.slug,
    keywords: `${g.reference} ${g.shortTitle} ${g.subject}`,
  }));

  const streamEntries: SearchEntry[] = CAMPUS_LIFE_STREAMS.map((st) => ({
    id: `stream-${st.id}`,
    title: st.title,
    subtitle: `${st.statusNote} · ${st.description}`,
    category: 'Campus Life',
    route: st.route,
    keywords: `${st.title} ${st.description} ${st.statusNote}`,
  }));

  const assocEntries: SearchEntry[] = SOCIOCULTURAL_ASSOCIATIONS.map((a) => ({
    id: `assoc-${a.id}`,
    title: a.name,
    subtitle: `${a.status} — ${a.shortDescription}`,
    category: 'Campus Life',
    route: '/associations',
    param: a.id,
    keywords: `${a.name} ${a.shortDescription} sociocultural association`,
  }));

  const clubEntries: SearchEntry[] = CLUB_CATEGORIES.map((cl) => ({
    id: `club-${cl.id}`,
    title: `${cl.name} (Clubs & Societies)`,
    subtitle: cl.description,
    category: 'Campus Life',
    route: '/clubs',
    param: cl.id,
    keywords: `${cl.name} ${cl.description} ${cl.focusAreas.join(' ')}`,
  }));

  const welfareEntries: SearchEntry[] = WELFARE_CATEGORIES.map((w, i) => ({
    id: `wel-${i}`,
    title: `Welfare Category: ${w.title}`,
    subtitle: w.routingNote,
    category: 'Welfare',
    route: '/welfare',
    param: w.title,
    keywords: `${w.title} ${w.routingNote} welfare feedback report`,
  }));

  const achievementEntries: SearchEntry[] = ACHIEVEMENT_CATEGORIES.map((ac) => ({
    id: `ach-${ac.id}`,
    title: `${ac.title} — Student Achievements`,
    subtitle: ac.summary,
    category: 'Campus Life',
    route: '/achievements',
    keywords: `${ac.title} ${ac.summary} ${ac.verificationOffice}`,
  }));

  const feeEntries: SearchEntry[] = FEE_CATEGORIES.map((f) => ({
    id: `fee-${f.id}`,
    title: f.title,
    subtitle: f.whatIsIt,
    category: 'Fees',
    route: '/fees',
    keywords: `${f.title} ${f.whatIsIt} ${f.whoCollectsIt} ${f.whereToPay}`,
  }));

  const conductEntries: SearchEntry[] = HANDBOOK_EXPECTED_CONDUCT.map((entry) => ({
    id: `hb-${entry.id}`,
    title: `${entry.title} (Expected Conduct)`,
    subtitle: entry.explanation,
    category: 'Student Handbook',
    route: '/handbook',
    param: entry.title,
    keywords: `${entry.title} ${entry.explanation} ${entry.expectedBehaviour}`,
  }));

  const offenceEntries: SearchEntry[] = HANDBOOK_PUNISHABLE_OFFENCES.map((entry) => ({
    id: `hb-${entry.id}`,
    title: `${entry.title} (Offence & Sanction)`,
    subtitle: entry.simpleExplanation || entry.meaning,
    category: 'Student Handbook',
    route: '/handbook',
    param: entry.title,
    keywords: `${entry.title} ${entry.meaning} ${entry.simpleExplanation}`,
  }));

  const calendarEntries: SearchEntry[] = CALENDAR_MILESTONES.map((ev) => ({
    id: `cal-${ev.id}`,
    title: ev.title,
    subtitle: `${ev.semester} · ${ev.dateDisplay}`,
    category: 'Academic Date',
    route: '/calendar',
    keywords: `${ev.title} ${ev.description} ${ev.category} ${ev.semester}`,
  }));

  const faqEntries: SearchEntry[] = FAQ_ITEMS.map((faq) => ({
    id: `faq-${faq.id}`,
    title: faq.question,
    subtitle: `FAQ (${faq.category}) — ${faq.answer}`,
    category: 'FAQ',
    route: '/faq',
    param: faq.category,
    keywords: `${faq.question} ${faq.answer} ${faq.category}`,
  }));

  const campusEntries: SearchEntry[] = CAMPUSES.map((c) => ({
    id: `campus-${c.id}`,
    title: `${c.name} (${c.subtitle})`,
    subtitle: c.shortDescription,
    category: 'Campus',
    route: '/campuses',
    param: c.id,
    keywords: `${c.name} ${c.subtitle} ${c.shortDescription} ${c.location}`,
  }));

  const facultyEntries: SearchEntry[] = FACULTIES.map((fac) => ({
    id: `fac-${fac.id}`,
    title: fac.name,
    subtitle: fac.officeLocation,
    category: 'Faculty',
    route: '/academics',
    param: fac.id,
    keywords: `${fac.name} ${fac.officeLocation} ${fac.primaryCampusId}`,
  }));

  const deptEntries: SearchEntry[] = DEPARTMENTS.map((d) => ({
    id: `dept-${d.id}`,
    title: d.name,
    subtitle: `${d.degreeAwarded} · ${d.overview}`,
    category: 'Department',
    route: '/academics',
    param: d.facultyId,
    keywords: `${d.name} ${d.degreeAwarded} ${d.overview} ${d.campusId}`,
  }));

  const officeEntries: SearchEntry[] = HELP_OFFICES.map((o) => ({
    id: `office-${o.id}`,
    title: o.name,
    subtitle: o.officeLocation,
    category: 'Office',
    route: '/contact',
    param: o.id,
    keywords: `${o.name} ${o.problemsHandled.join(' ')} ${o.officeLocation} ${o.email || ''}`,
  }));

  return [
    ...staticPages,
    ...newsEntries,
    ...guideEntries,
    ...streamEntries,
    ...welfareEntries,
    ...assocEntries,
    ...clubEntries,
    ...achievementEntries,
    ...feeEntries,
    ...conductEntries,
    ...offenceEntries,
    ...calendarEntries,
    ...faqEntries,
    ...campusEntries,
    ...facultyEntries,
    ...deptEntries,
    ...officeEntries,
  ];
}

interface SearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  initialQuery = '',
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const allEntries = useMemo(() => buildSearchIndex(), []);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 14);
    const terms = q.split(/\s+/);
    return allEntries
      .filter((entry) => {
        const hay = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 22);
  }, [query, allEntries]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071F49]/75 flex items-start justify-center pt-12 sm:pt-16 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global UNIDEL Portal Search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#E6EFFB] border border-[#C9DBF5] rounded-[8px] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#C9DBF5] bg-[#E6EFFB]">
          <div className="flex-1 flex items-center gap-2.5 bg-white border border-[#C9DBF5] rounded-[6px] px-3 py-2">
            <Search className="w-5 h-5 text-[#103B82] shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search faculties, departments, CGPA, screening, campuses, welfare, or contacts..."
              className="w-full bg-white font-ui text-[15px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[6px] text-[#071F49] hover:border-[#103B82] border border-[#C9DBF5] transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
            aria-label="Close search"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[#D4E2F7] bg-[#E6EFFB]">
          {results.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-heading font-bold text-[#071F49] text-[18px]">
                No matching portal topic found for &ldquo;{query}&rdquo;
              </p>
              <p className="font-ui text-[15px] text-[#334155] mt-1">
                Try searching for &ldquo;Agbor&rdquo;, &ldquo;Computer Science&rdquo;, &ldquo;Screening&rdquo;, &ldquo;CGPA&rdquo;, &ldquo;Welfare&rdquo;, or visit the Student Help Centre.
              </p>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/help', query);
                  onClose();
                }}
                className="cta mt-4 font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold"
              >
                Open Student Help Centre
              </button>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.route, item.param);
                  onClose();
                }}
                className="w-full text-left px-4 py-3.5 hover:bg-[#D4E2F7]/50 transition-colors flex items-start justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="font-ui text-[14px] font-semibold text-[#103B82]">
                    {item.category}
                  </div>
                  <div className="font-heading font-bold text-[16px] text-[#0F172A] group-hover:text-[#103B82] truncate">
                    {item.title}
                  </div>
                  <div className="font-ui text-[14px] text-[#334155] line-clamp-1 mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#334155] group-hover:text-[#103B82] shrink-0 mt-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#E6EFFB] border-t border-[#C9DBF5] flex flex-wrap items-center justify-between gap-2 font-ui text-[14px] text-[#334155]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#0F172A]">Quick Links:</span>
            <button
              type="button"
              onClick={() => {
                onNavigate('/academics');
                onClose();
              }}
              className="link-underline text-[#103B82] font-semibold"
            >
              Faculties
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                onNavigate('/freshers-guide');
                onClose();
              }}
              className="link-underline text-[#103B82] font-semibold"
            >
              Freshers&apos; Guide
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                onNavigate('/welfare');
                onClose();
              }}
              className="link-underline text-[#103B82] font-semibold"
            >
              Welfare Centre
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                onNavigate('/help');
                onClose();
              }}
              className="link-underline text-[#103B82] font-semibold"
            >
              Help Centre
            </button>
          </div>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
};
