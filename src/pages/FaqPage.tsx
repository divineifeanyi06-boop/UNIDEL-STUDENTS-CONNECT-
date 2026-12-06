import React, {useMemo, useState} from 'react';
import {ArrowRight, ChevronDown, Search} from 'lucide-react';
import {FAQ_ITEMS, UNIVERSITY_CONTACT} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard} from '../components/Panel';

interface FaqPageProps {
  initialCategory?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({initialCategory, onNavigate}) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(FAQ_ITEMS.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const validInitial = categories.includes(initialCategory || '') ? initialCategory! : 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(validInitial);
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({'faq-1': true, 'faq-2': true});

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      const qOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Frequently Asked Questions (FAQs)"
        purpose={`Verified answers across ${FAQ_ITEMS.length} core student questions covering UNIDEL admissions screening, Kofa portal clearance, school fees, CGPA scales, campuses, and confidential welfare reporting.`}
        verifiedBy="Office of the Registrar & Student Affairs Guidance (UNIDEL)"
        lastUpdated="Verified Institutional Guidance"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'FAQs'}]}
        onNavigate={onNavigate}
      />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Search & Category Filter Tabs */}
        <Panel contentClassName="p-5 space-y-4">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#334155] absolute left-3.5 top-1/2 -translate-y-1/2"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search UNIDEL FAQs (e.g. screening, Kofa portal, CGPA, Owa-Alero, welfare)..."
              className="unidel-input w-full pl-10 pr-4 py-2.5 min-h-[44px] font-ui text-[16px]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`font-ui text-[14px] font-semibold px-3.5 py-2 min-h-[40px] rounded-[6px] border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#071F49] text-white border-[#071F49]'
                    : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Panel>

        {/* Accordion List */}
        <Panel contentClassName="p-4 sm:p-5 space-y-3">
          {filteredFaqs.length === 0 ? (
            <PanelCard className="p-8 text-center space-y-3">
              <p className="font-heading font-bold text-[20px] text-[#071F49]">
                No matching questions found
              </p>
              <p className="font-ui text-[15px] text-[#334155]">
                Visit the Student Help Centre or Contact Directory to locate the responsible UNIDEL
                office.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/help')}
                className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2.5 min-h-[42px] inline-flex items-center gap-1.5"
              >
                <span>Open Student Help Centre</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </PanelCard>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = Boolean(openIds[faq.id]);
              return (
                <PanelCard
                  key={faq.id}
                  className="overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#D4E2F7]/40 transition-colors"
                  >
                    <div>
                      <div className="font-ui text-[14px] font-bold text-[#103B82]">
                        Q{faq.number} · {faq.category}
                      </div>
                      <div className="font-heading font-bold text-[18px] sm:text-[19px] text-[#071F49] mt-0.5">
                        {faq.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#103B82] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#D4E2F7] space-y-3 text-[16px] text-[#334155] leading-[1.65]">
                      <p>{faq.answer}</p>
                      {faq.route && faq.routeLabel && (
                        <button
                          type="button"
                          onClick={() => onNavigate(faq.route!)}
                          className="cta unidel-btn-gold font-ui text-[14px] px-4 py-2 min-h-[40px] inline-flex items-center gap-1.5"
                        >
                          <span>{faq.routeLabel}</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </PanelCard>
              );
            })
          )}
        </Panel>
      </main>

      <NeedHelpBox
        officeName="UNIDEL Registry & Student Help Centre"
        officeEmail={UNIVERSITY_CONTACT.email}
        officeLocation="Main Campus, Agbor (P.M.B 2090)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
