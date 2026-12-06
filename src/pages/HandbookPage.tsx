import React, {useMemo, useState} from 'react';
import {ChevronDown, Search} from 'lucide-react';
import {
  HANDBOOK_EXPECTED_CONDUCT,
  HANDBOOK_PUNISHABLE_OFFENCES,
  UNIVERSITY_CONTACT,
} from '../data/universityData';
import {PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface HandbookPageProps {
  initialSearch?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

const FAIR_HEARING_PRINCIPLES = [
  'Fair hearing before an established Student Disciplinary Committee',
  'Restricted confidentiality in harassment and welfare investigations',
  'Evidence-based findings rather than hearsay or social media rumour',
  'Right of the student to respond formally in writing or in person',
  'Access to formal appeal channels through approved University governance',
];

export const HandbookPage: React.FC<HandbookPageProps> = ({initialSearch = '', onNavigate}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [activeCategory, setActiveCategory] = useState<'all' | 'conduct' | 'offences' | 'procedure'>('all');
  const [expandedOffences, setExpandedOffences] = useState<Record<string, boolean>>({
    'offence-1': true,
  });

  const toggleOffence = (id: string) => {
    setExpandedOffences((prev) => ({...prev, [id]: !prev[id]}));
  };

  const filteredConduct = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HANDBOOK_EXPECTED_CONDUCT;
    return HANDBOOK_EXPECTED_CONDUCT.filter((item) =>
      `${item.title} ${item.explanation} ${item.expectedBehaviour} ${item.consequence} ${item.responsibleOffice}`
        .toLowerCase()
        .includes(q)
    );
  }, [searchQuery]);

  const filteredOffences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HANDBOOK_PUNISHABLE_OFFENCES;
    return HANDBOOK_PUNISHABLE_OFFENCES.filter((item) =>
      `${item.title} ${item.meaning} ${item.simpleExplanation} ${item.typicalSanctions} ${item.responsibleOffice}`
        .toLowerCase()
        .includes(q)
    );
  }, [searchQuery]);

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Student Handbook & Campus Conduct Guide"
        purpose="Summary of expected student conduct across Agbor, Owa-Alero, and Owa-Oyibu campuses, academic integrity rules, and due-process safeguards."
        verifiedBy="Student Affairs Division & Central Registry Regulations"
        lastUpdated="Verified Conduct Summary"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'Student Handbook'},
        ]}
        sectionLinks={[
          {label: 'Expected Conduct', onClick: () => setActiveCategory('conduct')},
          {label: 'Punishable Offences', onClick: () => setActiveCategory('offences')},
          {label: 'Fair Hearing Principles', onClick: () => setActiveCategory('procedure')},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Search & Category Filter */}
        <Panel contentClassName="p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#334155] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conduct rules (e.g. attire, registration, malpractice, harassment)..."
                className="unidel-input w-full pl-10 pr-4 py-2.5 min-h-[44px] font-ui text-[16px]"
              />
            </div>
            <div className="font-ui text-[14px] text-[#334155]">
              Showing <strong className="text-[#0F172A]">{filteredConduct.length}</strong> conduct standards &amp;{' '}
              <strong className="text-[#0F172A]">{filteredOffences.length}</strong> major offence categories
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              {id: 'all', label: 'All Sections'},
              {id: 'conduct', label: `Expected Conduct (${HANDBOOK_EXPECTED_CONDUCT.length})`},
              {id: 'offences', label: `Punishable Offences (${HANDBOOK_PUNISHABLE_OFFENCES.length})`},
              {id: 'procedure', label: 'Fair-Hearing Safeguards'},
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setActiveCategory(cat.id as 'all' | 'conduct' | 'offences' | 'procedure')
                }
                className={`font-ui text-[14px] font-semibold px-4 py-2 min-h-[42px] rounded-[6px] border transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#071F49] text-white border-[#071F49]'
                    : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Panel>

        {/* Expected Conduct */}
        {(activeCategory === 'all' || activeCategory === 'conduct') && (
          <Panel contentClassName="p-5 sm:p-6 space-y-5">
            <div className="pb-3 border-b border-[#C9DBF5]">
              <PanelHeading
                title="Expected Conduct"
                subtitle="Core standards of academic responsibility, attire, and respect across UNIDEL."
              />
            </div>

            {filteredConduct.length === 0 ? (
              <PanelCard className="p-6 text-[15px] text-[#334155]">
                No expected conduct entries match your search.
              </PanelCard>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredConduct.map((item) => (
                  <PanelCard key={item.id} as="article" className="p-6 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-[6px] bg-[#0B1220] text-white font-ui font-bold text-[14px] flex items-center justify-center shrink-0">
                        {item.number}
                      </span>
                      <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[15px] text-[#334155] leading-[1.6]">
                      {item.explanation}
                    </p>

                    <div className="bg-transparent border border-[#C9DBF5] rounded-[6px] p-3.5 text-[14px]">
                      <strong className="text-[#0F172A]">Expected Standard:</strong>{' '}
                      <span className="text-[#334155]">{item.expectedBehaviour}</span>
                    </div>

                    <div className="pt-2 border-t border-[#D4E2F7] space-y-1 font-ui text-[14px] text-[#334155]">
                      <div>
                        <strong className="text-[#0F172A]">Consequence:</strong> {item.consequence}
                      </div>
                      <div>
                        <strong className="text-[#0F172A]">Responsible Office:</strong>{' '}
                        {item.responsibleOffice}
                      </div>
                    </div>
                  </PanelCard>
                ))}
              </div>
            )}
          </Panel>
        )}

        {/* Punishable Offences */}
        {(activeCategory === 'all' || activeCategory === 'offences') && (
          <Panel contentClassName="p-5 sm:p-6 space-y-5">
            <div className="pb-3 border-b border-[#C9DBF5]">
              <PanelHeading
                title="Major Offences & Sanctions Overview"
                subtitle="Select an item to read explanations and responsible UNIDEL review units."
              />
            </div>

            {filteredOffences.length === 0 ? (
              <PanelCard className="p-6 text-[15px] text-[#334155]">
                No punishable offence entries match your search.
              </PanelCard>
            ) : (
              <div className="space-y-3">
                {filteredOffences.map((off) => {
                  const isOpen = Boolean(expandedOffences[off.id]) || Boolean(searchQuery.trim());
                  return (
                    <PanelCard key={off.id} as="article" className="overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleOffence(off.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#D4E2F7]/40 transition-colors min-h-[54px]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-[6px] bg-transparent border border-[#C9DBF5] text-[#071F49] font-ui font-bold text-[14px] flex items-center justify-center shrink-0">
                            {off.number}
                          </span>
                          <h3 className="font-heading font-bold text-[18px] text-[#071F49]">
                            {off.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-[#103B82] shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-4 border-t border-[#D4E2F7] space-y-3">
                          <div>
                            <div className="font-ui text-[14px] font-bold uppercase tracking-wide text-[#103B82]">
                              Meaning
                            </div>
                            <p className="mt-0.5 text-[15px] text-[#0F172A] leading-[1.6]">
                              {off.meaning}
                            </p>
                            <p className="mt-1 font-ui text-[14px] text-[#334155] leading-[1.6]">
                              {off.simpleExplanation}
                            </p>
                          </div>

                          <div>
                            <div className="font-ui text-[14px] font-bold uppercase tracking-wide text-[#0F172A]">
                              Sanctions &amp; Process
                            </div>
                            <p className="mt-0.5 text-[15px] text-[#334155] leading-[1.6]">
                              {off.typicalSanctions}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-[#C9DBF5] font-ui text-[14px] text-[#334155]">
                            <strong className="text-[#0F172A]">Responsible Office:</strong>{' '}
                            {off.responsibleOffice}
                          </div>
                        </div>
                      )}
                    </PanelCard>
                  );
                })}
              </div>
            )}
          </Panel>
        )}

        {/* Fair Hearing Safeguards */}
        {(activeCategory === 'all' || activeCategory === 'procedure') && (
          <section className="bg-[#071F49] text-white rounded-[8px] p-6 sm:p-8 space-y-5 border-t-2 border-[#C8962E]">
            <div>
              <h2 className="font-heading font-bold text-[22px] text-white">
                Fair Hearing &amp; Reporting Safeguards
              </h2>
              <p className="font-ui text-[15px] text-[#E6EFFB] mt-1 leading-[1.6]">
                Disciplinary actions follow formal committee verification under Senate rules rather
                than arbitrary penalties. Students may report harassment or discrimination safely
                via the Student Welfare &amp; Feedback Centre.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 font-ui text-[14px] text-[#E6EFFB]">
              {FAIR_HEARING_PRINCIPLES.map((p, i) => (
                <div
                  key={p}
                  className="bg-[#0B1220] border border-[#103B82] rounded-[6px] p-3.5"
                >
                  <div className="text-[14px] font-bold text-[#C8962E] mb-1">Principle {i + 1}</div>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <NeedHelpBox
        officeName="Student Affairs Division & Central Registry"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
