import React, {useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {PageRoute} from '../types/university';
import {
  LATEST_OFFICIAL_MEMO,
  NEWS_STORIES,
  UNIVERSITY_ASSETS,
  UNIVERSITY_CONTACT,
  VICE_CHANCELLOR_INFO,
} from '../data/universityData';
import {UniversityLogo} from '../components/UniversityLogo';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';
import {generateMemoImageA4Pdf} from '../utils/pdfGenerator';

interface HomePageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
  onTriggerSearch?: (query: string) => void;
  onOpenSuggestionModal?: () => void;
}

const ACADEMIC_RESOURCE_CARDS: {
  title: string;
  description: string;
  ctaLabel: string;
  route: PageRoute;
}[] = [
  {
    title: "Freshers' Guide",
    description: 'Admission, orientation and clearance guidance.',
    ctaLabel: 'Get started',
    route: '/freshers-guide',
  },
  {
    title: 'Student Handbook',
    description: 'Conduct, regulations and student policies.',
    ctaLabel: 'Read rules',
    route: '/handbook',
  },
  {
    title: 'CGPA Calculator',
    description: 'Work out your GPA and cumulative GPA.',
    ctaLabel: 'Calculate',
    route: '/cgpa',
  },
  {
    title: 'Change of Course',
    description: 'Eligibility and the process for changing programmes.',
    ctaLabel: 'Check eligibility',
    route: '/change-of-course',
  },
  {
    title: 'Fees and Dues',
    description: 'School fees, faculty dues and departmental dues explained.',
    ctaLabel: 'View fees',
    route: '/fees',
  },
  {
    title: 'Academic Calendar',
    description: 'Registration, lectures, examinations and results.',
    ctaLabel: 'View dates',
    route: '/calendar',
  },
  {
    title: 'Projects and SIWES',
    description: 'Final-year projects and industrial training guidance.',
    ctaLabel: 'Get guidance',
    route: '/projects-siwes',
  },
  {
    title: 'Library Services',
    description: 'Reading library and e-library information.',
    ctaLabel: 'Explore',
    route: '/library',
  },
  {
    title: 'Centre for Entrepreneurship Development',
    description: 'Training and business skills.',
    ctaLabel: 'Explore',
    route: '/ced',
  },
];

const EXPLORE_UNIDEL_CARDS: {
  title: string;
  description: string;
  ctaLabel: string;
  route: PageRoute;
}[] = [
  {
    title: 'Our Campuses',
    description: 'Explore the campuses.',
    ctaLabel: 'Explore Campuses',
    route: '/campuses',
  },
  {
    title: 'Campus Life',
    description: 'Join campus life.',
    ctaLabel: 'View Campus Life',
    route: '/campus-life',
  },
  {
    title: 'Student Welfare and Feedback',
    description: 'Share your concern.',
    ctaLabel: 'Send Feedback',
    route: '/welfare',
  },
  {
    title: 'Student Help Centre',
    description: 'Ask a question.',
    ctaLabel: 'Get Help',
    route: '/help',
  },
];

const OPPORTUNITY_CARDS: {
  title: string;
  description: string;
  ctaLabel: string;
  route: PageRoute;
  param?: string;
}[] = [
  {
    title: 'Scholarships',
    description: 'Available scholarships for UNIDEL students.',
    ctaLabel: 'View Scholarships',
    route: '/opportunities',
    param: 'scholarships',
  },
  {
    title: 'Competitions & Awards',
    description: 'Academic competitions and awards.',
    ctaLabel: 'Explore Competitions',
    route: '/opportunities',
    param: 'competitions',
  },
  {
    title: 'Innovation & Achievements',
    description: 'Student innovations and success stories.',
    ctaLabel: 'View Achievements',
    route: '/opportunities',
    param: 'innovation',
  },
];

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  const [heroSearchQuery, setHeroSearchQuery] = useState('');
  const [heroGateFailed, setHeroGateFailed] = useState(false);
  const [newsGateFailed, setNewsGateFailed] = useState(false);
  const [vcGateFailed, setVcGateFailed] = useState(false);
  const [memoImageState, setMemoImageState] = useState<'loading' | 'loaded' | 'missing'>('loading');
  const [memoPdfBusy, setMemoPdfBusy] = useState(false);
  const [memoPdfMessage, setMemoPdfMessage] = useState('');

  const featuredNews = NEWS_STORIES[0];
  const secondaryNews = NEWS_STORIES.slice(1, 3);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearchQuery.trim();
    onNavigate('/help', q || undefined);
  };

  const handleDownloadLatestMemoPdf = async () => {
    setMemoPdfMessage('');
    if (memoImageState !== 'loaded') {
      setMemoPdfMessage(
        'Official memo image (memo-0018.jpg) is not available in the project yet. Verify circulars directly on unidel.edu.ng.'
      );
      return;
    }

    setMemoPdfBusy(true);
    try {
      await generateMemoImageA4Pdf(
        LATEST_OFFICIAL_MEMO.imageUrl,
        LATEST_OFFICIAL_MEMO.filename
      );
      setMemoPdfMessage(`Generated ${LATEST_OFFICIAL_MEMO.filename} (One-Page A4 PDF).`);
    } catch {
      setMemoPdfMessage(
        'Unable to download automatically. Please check unidel.edu.ng or allow PDF downloads in your browser.'
      );
    } finally {
      setMemoPdfBusy(false);
    }
  };

  return (
    <main className="bg-[#E6EFFB] pb-10 space-y-6">
      {/* HERO SECTION */}
      <section className="relative bg-[#071F49] overflow-hidden border-b-[3px] border-[#C8962E]">
        <div className="max-w-[1280px] mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left Deep Navy Content */}
            <div className="md:col-span-7 relative z-10 bg-[#071F49] px-4 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 flex flex-col justify-center">
              <h1 className="unidel-hero-title text-white">
                Welcome to the
                <span className="block mt-1">
                  University of Delta{' '}
                  <span className="text-[#C8962E]">(UNIDEL)</span>
                </span>
              </h1>

              <p className="mt-3.5 unidel-body-text text-[#E6EFFB] max-w-xl">
                Find official university announcements, academic information, clearance requirements,
                fee guidance and more.
              </p>

              {/* Hero Search Bar connected directly to Student Help Centre search */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="mt-5 max-w-xl"
                role="search"
                aria-label="Search Student Help Centre"
              >
                <div className="flex items-stretch bg-white border border-[#C9DBF5] rounded-[8px] p-1">
                  <div className="flex-1 flex items-center pl-3 pr-2 min-w-0">
                    <Search
                      className="w-4 h-4 text-[#334155] shrink-0 mr-2 hidden sm:block"
                      aria-hidden="true"
                    />
                    <label htmlFor="hero-help-search" className="sr-only">
                      Search for news, memos or information
                    </label>
                    <input
                      id="hero-help-search"
                      type="text"
                      value={heroSearchQuery}
                      onChange={(e) => setHeroSearchQuery(e.target.value)}
                      placeholder="Search for news, memos or information..."
                      className="w-full bg-white py-2 text-[16px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none min-w-0"
                    />
                  </div>
                  <button
                    type="submit"
                    className="cta px-4 sm:px-6 py-2.5 min-h-[44px] unidel-btn-gold font-ui text-[15px] inline-flex items-center justify-center shrink-0 whitespace-nowrap"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* Three Small Text Shortcuts */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-ui text-[14px] leading-[1.4] text-[#E6EFFB]">
                <button
                  type="button"
                  onClick={() => onNavigate('/freshers-guide')}
                  className="link-underline hover:text-[#C8962E] font-semibold transition-colors"
                >
                  Freshers&apos; Guide
                </button>
                <span aria-hidden="true" className="text-[#C9DBF5]">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/fees')}
                  className="link-underline hover:text-[#C8962E] font-semibold transition-colors"
                >
                  Fees and Dues
                </button>
                <span aria-hidden="true" className="text-[#C9DBF5]">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/calendar')}
                  className="link-underline hover:text-[#C8962E] font-semibold transition-colors"
                >
                  Academic Calendar
                </button>
              </div>

              {/* Explore Our Campuses Gold CTA */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/campuses')}
                  className="cta font-ui text-[15px] sm:text-[16px] px-5 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center gap-2"
                >
                  <span>Explore Our Campuses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Proposal Call-to-Action Line */}
              <p className="mt-4 font-ui text-[14px] sm:text-[15px] leading-[1.6] text-[#E6EFFB]">
                Want to suggest an improvement to the university?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/welfare')}
                  className="cta text-[#C8962E] font-semibold underline underline-offset-2 px-1.5 py-0.5 rounded-[4px] hover:text-[#071F49] hover:no-underline transition-colors"
                >
                  Send us your proposal
                </button>
                .
              </p>
            </div>

            {/* Right Gate Photograph with Gold Diagonal Accent Divider */}
            <div className="md:col-span-5 relative min-h-[210px] sm:min-h-[250px] md:min-h-full bg-[#071F49]">
              <div
                aria-hidden="true"
                className="md:hidden h-1 w-full bg-[#C8962E]"
              />
              <div
                aria-hidden="true"
                className="hidden md:block absolute inset-y-0 -left-8 w-16 bg-[#C8962E] z-10"
                style={{clipPath: 'polygon(64% 0, 84% 0, 20% 100%, 0% 100%)'}}
              />
              {!heroGateFailed && (
                <div className="w-full h-full md:pl-2 relative">
                  <img
                    src={UNIVERSITY_ASSETS.mainGate}
                    alt="University of Delta (UNIDEL) Main Campus Gatehouse, Agbor"
                    onError={() => setHeroGateFailed(true)}
                    className="w-full h-full object-cover object-center md:[clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — ACADEMIC RESOURCES (IMMEDIATELY AFTER HERO) */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <Panel>
          <PanelHeading
            title="Academic Resources"
            subtitle="Select a resource below to get started."
            actionLabel="View All"
            onAction={() => onNavigate('/academic-resources')}
          />

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 stagger">
            {ACADEMIC_RESOURCE_CARDS.map((card, index) => {
              const isNinth = index === 8;
              return (
                <PanelCard
                  key={card.title}
                  className={`resource-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 ${
                    isNinth ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="font-heading font-bold text-[18px] text-[#0F172A] leading-[1.3]">
                      {card.title}
                    </h3>
                    <p className="font-ui font-normal text-[15px] text-[#334155] leading-[1.5]">
                      {card.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="cta unidel-ar-btn self-start sm:self-center"
                  >
                    {card.ctaLabel}
                  </button>
                </PanelCard>
              );
            })}
          </div>
        </Panel>
      </div>

      {/* SECTION 2 — LATEST NEWS AND OFFICIAL MEMOS */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 reveal">
        <Panel>
          <PanelHeading
            title="Latest News and Official Memos"
            actionLabel="View All"
            onAction={() => onNavigate('/news')}
          />

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Desktop Left / Mobile First: News List */}
            <div className="lg:col-span-6 space-y-3.5 stagger">
              {/* Featured Story */}
              <PanelCard as="article" className="card p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {!newsGateFailed && (
                    <div className="w-full sm:w-44 h-40 sm:h-32 rounded-[6px] overflow-hidden border border-[#D4E2F7] shrink-0">
                      <img
                        src={UNIVERSITY_ASSETS.mainGate}
                        alt="University of Delta (UNIDEL) Main Campus Gatehouse, Agbor"
                        onError={() => setNewsGateFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="font-ui text-[14px] font-bold leading-[1.4] text-[#C62838]">
                      Official memo · {featuredNews.shortDate}
                    </div>
                    <h3 className="unidel-card-title text-[#0F172A]">
                      {featuredNews.title}
                    </h3>
                    <p className="unidel-card-desc text-[#334155]">
                      {featuredNews.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/news', featuredNews.slug)}
                      className="link-underline font-ui text-[15px] leading-[1.25] font-semibold text-[#103B82] inline-flex items-center gap-1 pt-1"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </PanelCard>

              {/* Secondary News Items */}
              <div className="space-y-3 stagger">
                {secondaryNews.map((story) => (
                  <PanelCard key={story.id} as="article" className="card p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="space-y-1 min-w-0">
                        <div className="font-ui text-[14px] font-semibold leading-[1.4] text-[#103B82]">
                          {story.category} · {story.shortDate}
                        </div>
                        <h3 className="unidel-card-title text-[#0F172A]">
                          {story.title}
                        </h3>
                        <p className="unidel-card-desc text-[#334155] line-clamp-2">
                          {story.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('/news', story.slug)}
                        className="link-underline font-ui text-[15px] leading-[1.25] font-semibold text-[#103B82] inline-flex items-center gap-1 shrink-0 self-start sm:self-center whitespace-nowrap"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </PanelCard>
                ))}
              </div>
            </div>

            {/* Desktop Right / Mobile Second: Official Memo Box */}
            <aside className="lg:col-span-6">
              <PanelCard className="overflow-hidden">
                <div className="bg-[#071F49] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#C8962E]">
                  <h3 className="font-heading font-bold text-[16px] text-white">
                    Latest Official Memo
                  </h3>
                  <span className="font-ui text-[14px] font-semibold text-[#C8962E]">
                    {LATEST_OFFICIAL_MEMO.reference}
                  </span>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  {/* Memo Preview Container */}
                  <div className="w-full lg:max-w-[460px] mx-auto">
                    <div className="font-ui text-[14px] font-bold text-[#C62838] mb-2">
                      Official memo
                    </div>

                    {memoImageState !== 'missing' && (
                      <div className="border border-[#D4E2F7] rounded-[6px] p-2">
                        <img
                          src={LATEST_OFFICIAL_MEMO.imageUrl}
                          alt={`Official UNIDEL Circular ${LATEST_OFFICIAL_MEMO.reference} — ${LATEST_OFFICIAL_MEMO.title}`}
                          onLoad={() => setMemoImageState('loaded')}
                          onError={() => setMemoImageState('missing')}
                          className="w-full h-auto object-contain mx-auto block"
                          style={{objectFit: 'contain'}}
                        />
                      </div>
                    )}

                    {memoImageState === 'missing' && (
                      <div className="border border-[#D4E2F7] rounded-[6px] p-4 text-left space-y-1.5">
                        <div className="font-heading font-bold text-[15px] text-[#0F172A]">
                          Official Memo Preview Pending
                        </div>
                        <p className="font-ui text-[14px] text-[#334155] leading-relaxed">
                          The uploaded memo image (<code>memo-0018.jpg</code>) is not currently
                          available in project assets. Please verify live Registrar circulars directly
                          on{' '}
                          <a
                            href={UNIVERSITY_CONTACT.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#103B82] font-semibold underline"
                          >
                            unidel.edu.ng
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Supplied Memo Information + Gold Download PDF Button */}
                  <div className="space-y-3 lg:max-w-[460px] mx-auto">
                    <h4 className="font-heading font-bold text-[18px] text-[#0F172A] leading-snug">
                      {LATEST_OFFICIAL_MEMO.title}
                    </h4>

                    <dl className="space-y-1 font-ui text-[14px] text-[#334155]">
                      <div>
                        <dt className="inline font-semibold text-[#0F172A]">Ref: </dt>
                        <dd className="inline break-all">{LATEST_OFFICIAL_MEMO.reference}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#0F172A]">Date: </dt>
                        <dd className="inline">{LATEST_OFFICIAL_MEMO.date}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#0F172A]">Issued by: </dt>
                        <dd className="inline">{LATEST_OFFICIAL_MEMO.issuingAuthority}</dd>
                      </div>
                    </dl>

                    <div className="pt-1">
                      <button
                        type="button"
                        disabled={memoPdfBusy}
                        aria-busy={memoPdfBusy}
                        onClick={handleDownloadLatestMemoPdf}
                        className={`cta ${memoPdfBusy ? 'is-loading' : ''} unidel-btn-gold font-ui text-[15px] px-5 py-2.5 min-h-[44px] inline-flex items-center justify-center whitespace-nowrap`}
                      >
                        {memoPdfBusy ? 'Generating PDF...' : 'Download PDF'}
                      </button>
                    </div>

                    {memoPdfMessage && (
                      <p className="font-ui text-[14px] text-[#0F172A] border border-[#C9DBF5] rounded-[6px] px-3 py-2 leading-[1.6]">
                        {memoPdfMessage}
                      </p>
                    )}
                  </div>
                </div>
              </PanelCard>
            </aside>
          </div>
        </Panel>
      </div>

      {/* SECTION 3 — EXPLORE UNIDEL */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 reveal">
        <Panel>
          <PanelHeading
            title="Explore UNIDEL"
            actionLabel="View Campuses"
            onAction={() => onNavigate('/campuses')}
          />

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
            {EXPLORE_UNIDEL_CARDS.map((card) => (
              <PanelCard
                key={card.title}
                className="card p-4 sm:p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-1.5">
                  <h3 className="unidel-card-title text-[#0F172A]">
                    {card.title}
                  </h3>
                  <p className="unidel-card-desc text-[#334155]">
                    {card.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.route)}
                  className="cta unidel-btn-gold font-ui text-[15px] px-4 py-2 min-h-[42px] self-start"
                >
                  {card.ctaLabel}
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>
      </div>

      {/* SECTION 4 — OPPORTUNITIES */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 reveal">
        <Panel>
          <PanelHeading
            title="Opportunities"
            actionLabel="View All"
            onAction={() => onNavigate('/opportunities')}
          />

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 stagger">
            {OPPORTUNITY_CARDS.map((card) => (
              <PanelCard
                key={card.title}
                className="card p-4 sm:p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-1.5">
                  <h3 className="unidel-card-title text-[#0F172A]">
                    {card.title}
                  </h3>
                  <p className="unidel-card-desc text-[#334155]">
                    {card.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.route, card.param)}
                  className="cta unidel-btn-gold font-ui text-[15px] px-4 py-2 min-h-[42px] self-start"
                >
                  {card.ctaLabel}
                </button>
              </PanelCard>
            ))}
          </div>
        </Panel>
      </div>

      {/* SECTION 5 — VICE-CHANCELLOR MESSAGE (DEEP NAVY BAND) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 reveal">
        <div className="rounded-[8px] bg-[#071F49] text-white border border-[#103B82] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Portrait Container (clean crest plaque — no fabricated portrait) */}
          <div className="md:col-span-3 p-6 flex flex-col items-center justify-center text-center bg-[#0B1220] md:bg-transparent">
            <div className="w-full max-w-[200px] bg-[#0B1220] border border-[#103B82] rounded-[8px] p-4 space-y-2.5">
              <div className="w-16 h-16 mx-auto rounded-[6px] bg-[#E6EFFB] p-1.5 flex items-center justify-center">
                <UniversityLogo
                  className="w-full h-full object-contain"
                  fallbackClassName="font-heading font-extrabold text-[14px] text-[#071F49]"
                />
              </div>
              <div className="font-heading font-bold text-[14px] text-[#C8962E] leading-[1.3]">
                Office of the Vice-Chancellor
              </div>
              <div className="font-ui text-[14px] text-[#E6EFFB] leading-[1.4]">
                University of Delta, Agbor
              </div>
            </div>
          </div>

          {/* Centre Message with Gold Divider */}
          <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-center space-y-2.5 border-t-2 md:border-t-0 md:border-l-2 border-[#C8962E]">
            <h2 className="unidel-section-title text-white">
              A Message from the Vice-Chancellor
            </h2>
            <div className="font-heading font-bold text-[18px] leading-[1.3] text-[#C8962E]">
              {VICE_CHANCELLOR_INFO.name}
            </div>
            <div className="font-ui text-[14px] font-medium leading-[1.4] text-[#E6EFFB]">
              Vice-Chancellor, University of Delta
            </div>
            <p className="unidel-body-text text-[#E6EFFB]">
              {VICE_CHANCELLOR_INFO.bioSummary}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/about', 'vc')}
                className="cta unidel-btn-gold font-ui text-[15px] px-5 py-2.5 min-h-[44px] inline-flex items-center gap-1.5"
              >
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Campus Gate Photograph */}
          {!vcGateFailed && (
            <div className="hidden md:block md:col-span-3 relative min-h-[220px]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 -left-4 w-8 bg-[#C8962E] z-10"
                style={{clipPath: 'polygon(64% 0, 88% 0, 24% 100%, 0% 100%)'}}
              />
              <img
                src={UNIVERSITY_ASSETS.mainGate}
                alt="University of Delta (UNIDEL) Main Campus Gatehouse, Agbor"
                onError={() => setVcGateFailed(true)}
                className="w-full h-full object-cover object-center [clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]"
              />
            </div>
          )}
        </div>
      </section>

      {/* Independent Initiative Transparency Bar */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <Panel contentClassName="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-ui text-[14px] text-[#334155]">
          <p>
            <strong className="text-[#0F172A]">Independent Student Information Initiative:</strong>{' '}
            Proposed student portal complementing (not replacing){' '}
            <a
              href={UNIVERSITY_CONTACT.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[#103B82] font-semibold"
            >
              unidel.edu.ng
            </a>{' '}
            and{' '}
            <a
              href={UNIVERSITY_CONTACT.kofaPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[#103B82] font-semibold"
            >
              unidel.waeup.org
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="link-underline text-[#103B82] font-semibold shrink-0 self-start sm:self-center inline-flex items-center gap-1"
          >
            <span>About This Platform</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </Panel>
      </div>
    </main>
  );
};
