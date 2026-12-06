import React, {useMemo, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {
  NEWS_STORIES,
  STUDENT_PREPARATION_GUIDES,
  UNIVERSITY_ASSETS,
  UNIVERSITY_CONTACT,
} from '../data/universityData';
import {NewsCategory, PageRoute} from '../types/university';
import {CircularDocument} from '../components/CircularDocument';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface NewsPageProps {
  selectedSlug?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

const NEWS_CATEGORIES: ('All' | NewsCategory)[] = [
  'All',
  'Official Memos',
  'Academic Updates',
  'Important Notices',
  'University Events',
  'Registration Notices',
  'Examination Updates',
  'Other Official Announcements',
];

export const NewsPage: React.FC<NewsPageProps> = ({selectedSlug, onNavigate}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'News' | 'Guides'>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>('All');
  const [gateImageFailed, setGateImageFailed] = useState(false);

  const activeStory = useMemo(
    () => (selectedSlug ? NEWS_STORIES.find((s) => s.slug === selectedSlug) : undefined),
    [selectedSlug]
  );

  const activeGuide = useMemo(
    () =>
      selectedSlug
        ? STUDENT_PREPARATION_GUIDES.find((c) => c.slug === selectedSlug)
        : undefined,
    [selectedSlug]
  );

  const filteredStories = useMemo(() => {
    if (filterType === 'Guides') return [];
    const q = searchQuery.trim().toLowerCase();
    return NEWS_STORIES.filter((s) => {
      const catMatch = selectedCategory === 'All' || s.category === selectedCategory;
      const qMatch =
        !q ||
        `${s.title} ${s.summary} ${s.category} ${s.publishingOffice}`.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [searchQuery, filterType, selectedCategory]);

  const filteredGuides = useMemo(() => {
    if (filterType === 'News') return [];
    if (selectedCategory !== 'All' && selectedCategory !== 'Academic Updates') return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return STUDENT_PREPARATION_GUIDES;
    return STUDENT_PREPARATION_GUIDES.filter((c) =>
      `${c.reference} ${c.shortTitle} ${c.subject} ${c.paragraphs.join(' ')}`
        .toLowerCase()
        .includes(q)
    );
  }, [searchQuery, filterType, selectedCategory]);

  // Individual Article View
  if (activeStory) {
    return (
      <main className="bg-[#E6EFFB]">
        <PageIntroHeader
          title={activeStory.title}
          purpose={activeStory.summary}
          verifiedBy={activeStory.publishingOffice}
          lastUpdated={activeStory.lastUpdated}
          breadcrumbs={[
            {label: 'Home', route: '/'},
            {label: 'News & Updates', route: '/news'},
            {label: activeStory.category},
          ]}
          onNavigate={onNavigate}
        />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/news')}
              className="unidel-btn-secondary font-ui text-[14px] px-4 py-2 min-h-[44px]"
            >
              Back to News &amp; Updates
            </button>
            <span className="font-ui text-[14px] text-[#334155]">
              Classification: <strong className="text-[#0F172A]">{activeStory.sourceLabel}</strong>
            </span>
          </div>

          <Panel contentClassName="p-0">
            <article>
              <div className="border-b border-[#D4E2F7] px-6 sm:px-10 py-6 space-y-1.5">
                <span
                  className={`inline-block text-white font-ui font-semibold text-[14px] px-2.5 py-0.5 rounded-[4px] ${
                    activeStory.category === 'Official Memos' || activeStory.category === 'Important Notices'
                      ? 'bg-[#C62838]'
                      : 'bg-[#103B82]'
                  }`}
                >
                  {activeStory.category}
                </span>
                <div className="font-heading font-bold text-[18px] text-[#071F49]">
                  {activeStory.publishingOffice}
                </div>
              </div>

              <div className="p-6 sm:p-10 space-y-4 font-ui text-[16px] leading-[1.65] text-[#334155] max-w-3xl">
                {activeStory.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}

                {activeStory.externalVerificationUrl && (
                  <div className="pt-4 border-t border-[#C9DBF5]">
                    <a
                      href={activeStory.externalVerificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[44px] inline-flex items-center gap-1.5"
                    >
                      <span>Verify Official Announcements Directly</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          </Panel>
        </div>

        <NeedHelpBox
          officeName={activeStory.publishingOffice}
          officeLocation={UNIVERSITY_CONTACT.mailingAddress}
          onNavigate={onNavigate}
        />
      </main>
    );
  }

  // Focused Student Preparation Guide View
  if (activeGuide) {
    return (
      <main className="bg-[#E6EFFB]">
        <PageIntroHeader
          title={activeGuide.shortTitle}
          purpose={`Downloadable student preparation guide (${activeGuide.reference}). Always confirm live official schedules on unidel.edu.ng.`}
          verifiedBy={activeGuide.responsibleOffice}
          lastUpdated={activeGuide.date}
          breadcrumbs={[
            {label: 'Home', route: '/'},
            {label: 'News & Updates', route: '/news'},
            {label: activeGuide.reference},
          ]}
          onNavigate={onNavigate}
        />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/news')}
              className="unidel-btn-secondary font-ui text-[14px] px-4 py-2 min-h-[44px]"
            >
              Back to News &amp; Updates
            </button>
          </div>

          <CircularDocument circular={activeGuide} />
        </div>

        <NeedHelpBox
          officeName="Admissions & Faculty Clearance Desks"
          officeLocation={UNIVERSITY_CONTACT.mailingAddress}
          onNavigate={onNavigate}
        />
      </main>
    );
  }

  // Archive View
  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="News, Official Briefings & Student Preparation Guides"
        purpose="Verified UNIDEL university updates, academic registration guidance, and printable student reference sheets. Check unidel.edu.ng for real-time circulars."
        verifiedBy="University of Delta Portal Editorial Reference"
        lastUpdated="Verified Institutional Summary"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'News & Updates'}]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Search, Type Tabs & Category Filters */}
        <Panel className="no-print" contentClassName="p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#334155] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search updates, screening guidance, or titles..."
                className="unidel-input w-full pl-10 pr-4 py-2.5 min-h-[44px] font-ui text-[16px]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(['All', 'News', 'Guides'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterType(tab)}
                  className={`font-ui text-[14px] font-semibold px-4 py-2 min-h-[42px] rounded-[6px] border transition-colors ${
                    filterType === tab
                      ? 'bg-[#071F49] text-white border-[#071F49]'
                      : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                  }`}
                >
                  {tab === 'All' ? 'All Updates' : tab === 'News' ? 'Briefings & Notices' : 'Preparation Guides'}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#C9DBF5] flex flex-wrap items-center gap-2">
            <span className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#0F172A] mr-1">
              Categories:
            </span>
            {NEWS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  if (filterType === 'Guides' && cat !== 'All') setFilterType('All');
                }}
                className={`font-ui text-[14px] font-semibold px-3 py-1.5 rounded-[6px] border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#071F49] text-white border-[#071F49]'
                    : 'bg-transparent text-[#103B82] border-[#D4E2F7] hover:border-[#103B82]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Panel>

        {/* News Stories */}
        {filteredStories.length > 0 && (
          <Panel contentClassName="p-5 sm:p-6 space-y-5">
            <div className="border-b border-[#C9DBF5] pb-3">
              <PanelHeading
                title="Verified Briefings & Academic Notices"
                rightSlot={
                  <span className="font-ui text-[14px] font-semibold text-[#334155]">
                    {filteredStories.length} Items
                  </span>
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredStories.map((story, idx) => (
                <PanelCard
                  key={story.id}
                  as="article"
                  className="overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {idx % 2 === 1 && !gateImageFailed ? (
                      <div className="h-36 overflow-hidden border-b border-[#D4E2F7] bg-[#E6EFFB] relative">
                        <img
                          src={UNIVERSITY_ASSETS.mainGate}
                          alt="University of Delta Agbor Main Gate"
                          onError={() => setGateImageFailed(true)}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 text-white font-ui font-semibold text-[14px] px-2.5 py-0.5 rounded-[4px] ${
                            story.category === 'Official Memos' || story.category === 'Important Notices'
                              ? 'bg-[#C62838]'
                              : 'bg-[#103B82]'
                          }`}
                        >
                          {story.category}
                        </span>
                      </div>
                    ) : (
                      <div className="h-36 bg-gradient-to-r from-[#071F49] to-[#0B1220] px-6 py-4 border-b border-[#D4E2F7] flex items-center justify-between">
                        <div className="space-y-1.5">
                          <span
                            className={`inline-block text-white font-ui font-semibold text-[14px] px-2.5 py-0.5 rounded-[4px] ${
                              story.category === 'Official Memos' || story.category === 'Important Notices'
                                ? 'bg-[#C62838]'
                                : 'bg-[#103B82]'
                            }`}
                          >
                            {story.category}
                          </span>
                          <div className="font-ui text-[14px] text-[#E6EFFB]">
                            {story.publishingOffice}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between gap-2 font-ui text-[14px] text-[#103B82] font-semibold">
                        <span>{story.publishingOffice}</span>
                        <span className="text-[#334155]">{story.sourceLabel}</span>
                      </div>
                      <h3 className="font-heading font-bold text-[18px] text-[#071F49] leading-snug">
                        {story.title}
                      </h3>
                      <p className="text-[15px] text-[#334155] leading-[1.6]">{story.summary}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-3 border-t border-[#D4E2F7] flex items-center justify-between">
                    <span className="font-ui text-[14px] text-[#334155]">{story.publishedDate}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/news', story.slug)}
                      className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2 min-h-[40px] inline-flex items-center gap-1"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </PanelCard>
              ))}
            </div>
          </Panel>
        )}

        {/* Downloadable Student Preparation Reference Sheets */}
        {filteredGuides.length > 0 && (
          <section className="space-y-6">
            <div className="bg-[#071F49] text-white px-5 py-4 rounded-[8px] flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#C8962E]">
              <h2 className="font-heading font-bold text-[20px] text-white">
                Printable Student Preparation Guides (Times New Roman A4)
              </h2>
              <a
                href={UNIVERSITY_CONTACT.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-[14px] font-semibold text-[#C8962E] hover:underline inline-flex items-center gap-1"
              >
                <span>Official Registrar Circulars on unidel.edu.ng</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-8">
              {filteredGuides.map((guide) => (
                <Panel key={guide.id} contentClassName="p-4 sm:p-6 space-y-4">
                  <div className="no-print flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#C9DBF5]">
                    <div>
                      <span className="font-ui text-[14px] font-bold text-[#103B82]">
                        {guide.reference} · Informational Student Guide
                      </span>
                      <h3 className="font-heading font-bold text-[19px] text-[#071F49]">
                        {guide.shortTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/news', guide.slug)}
                      className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2 min-h-[40px] inline-flex items-center gap-1"
                    >
                      <span>Open Standalone Sheet</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <CircularDocument circular={guide} />
                </Panel>
              ))}
            </div>
          </section>
        )}

        {filteredStories.length === 0 && filteredGuides.length === 0 && (
          <Panel contentClassName="p-10 text-center space-y-3">
            <div className="font-heading font-bold text-[19px] text-[#071F49]">
              No verified updates currently filed under &ldquo;{selectedCategory}&rdquo;
            </div>
            <p className="font-ui text-[15px] text-[#334155] max-w-xl mx-auto">
              This portal publishes only verified university briefings without inventing dates or events. Check live university announcements directly on{' '}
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
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setFilterType('All');
                setSearchQuery('');
              }}
              className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2 min-h-[42px]"
            >
              View All Briefings &amp; Guides
            </button>
          </Panel>
        )}
      </div>

      <NeedHelpBox
        officeName="Information Desk & Central Registry"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
