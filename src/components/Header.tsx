import React, {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, Search, X} from 'lucide-react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {UniversityLogo} from './UniversityLogo';

interface NavDropdownItem {
  label: string;
  route?: PageRoute;
  param?: string;
  externalUrl?: string;
  sectionHeading?: string;
}

interface MainNavItem {
  label: string;
  route: PageRoute;
  dropdown?: NavDropdownItem[];
}

const MAIN_NAV_ITEMS: MainNavItem[] = [
  {
    label: 'Home',
    route: '/',
  },
  {
    label: 'About UNIDEL',
    route: '/about',
    dropdown: [
      {label: 'About UNIDEL & Portal Mission', route: '/about'},
      {label: 'Vice-Chancellor’s Profile', route: '/about', param: 'vc'},
      {label: 'Campuses (Agbor, Owa-Alero, Owa-Oyibu)', route: '/campuses'},
      {label: 'Official Contact Directory', route: '/contact'},
    ],
  },
  {
    label: 'Academics',
    route: '/academics',
    dropdown: [
      {label: 'Faculties & Departments Directory', route: '/academics'},
      {label: 'Academic Resources Hub', route: '/academic-resources'},
      {label: "Freshers' Guide & Screening", route: '/freshers-guide'},
      {label: 'CGPA Calculator', route: '/cgpa'},
      {label: 'Change of Course Guidance', route: '/change-of-course'},
      {label: 'Projects & SIWES', route: '/projects-siwes'},
    ],
  },
  {
    label: 'Campus Life',
    route: '/campus-life',
    dropdown: [
      {label: 'Campus Life Overview', route: '/campus-life'},
      {label: 'Student Union Government (SUG)', route: '/sug'},
      {label: 'Football Registration', route: '/sports/football'},
      {label: 'Basketball Registration', route: '/sports/basketball'},
      {label: 'Sociocultural Associations', route: '/associations'},
      {label: 'Clubs & Societies', route: '/clubs'},
    ],
  },
  {
    label: 'Resources',
    route: '/academic-resources',
    dropdown: [
      {label: 'All Academic Resources', route: '/academic-resources'},
      {label: 'Student Handbook & Rules', route: '/handbook'},
      {label: 'Fees & Dues Guidance', route: '/fees'},
      {label: 'Academic Calendar', route: '/calendar'},
      {label: 'Library Services', route: '/library'},
      {label: 'Centre for Entrepreneurship (CED)', route: '/ced'},
      {
        sectionHeading: 'Support & Reporting',
        label: 'Student Welfare & Feedback Centre',
        route: '/welfare',
      },
      {label: 'Student Help Centre (Search)', route: '/help'},
      {label: 'Frequently Asked Questions', route: '/faq'},
    ],
  },
  {
    label: 'Opportunities',
    route: '/opportunities',
    dropdown: [
      {label: 'Scholarships', route: '/opportunities', param: 'scholarships'},
      {label: 'Competitions & Awards', route: '/opportunities', param: 'competitions'},
      {label: 'Innovation & Student Achievements', route: '/opportunities', param: 'innovation'},
      {label: 'Submit Achievement / Idea', route: '/innovation'},
    ],
  },
  {
    label: 'News',
    route: '/news',
  },
];

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, param?: string) => void;
  onTriggerSearch: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onTriggerSearch,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerExpanded, setDrawerExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        const h = headerRef.current.getBoundingClientRect().height;
        document.documentElement.style.setProperty('--unidel-header-height', `${Math.ceil(h)}px`);
      }
    };
    updateHeight();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeight) : null;
    if (ro && headerRef.current) ro.observe(headerRef.current);
    window.addEventListener('resize', updateHeight);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  useEffect(() => {
    const handleOutsideOrEsc = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key === 'Escape') {
        setOpenDropdown(null);
        setDrawerOpen(false);
        return;
      }
      if (e instanceof MouseEvent && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideOrEsc);
    window.addEventListener('keydown', handleOutsideOrEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideOrEsc);
      window.removeEventListener('keydown', handleOutsideOrEsc);
    };
  }, []);

  const isActive = (item: MainNavItem) => {
    if (item.route === currentRoute) return true;
    return item.dropdown?.some((sub) => sub.route === currentRoute && !sub.externalUrl) ?? false;
  };

  const handleSubItemClick = (sub: NavDropdownItem) => {
    setOpenDropdown(null);
    setDrawerOpen(false);
    if (sub.externalUrl) {
      window.open(sub.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (sub.route) {
      onNavigate(sub.route, sub.param);
    }
  };

  return (
    <header
      ref={headerRef}
      style={{position: 'sticky', top: 0}}
      className="no-print z-50 w-full bg-[#FFFFFF] border-b border-[#C9DBF5]"
    >
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* University Crest + Official Title */}
        <button
          type="button"
          onClick={() => {
            onNavigate('/');
            setDrawerOpen(false);
            setOpenDropdown(null);
          }}
          className="flex items-center gap-2.5 sm:gap-3 text-left rounded-[6px] min-w-0 min-h-[44px] pr-2"
          aria-label="Go to University of Delta (UNIDEL), Agbor homepage"
        >
          <UniversityLogo className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0" />
          <span className="font-heading font-extrabold text-[14px] sm:text-[16px] lg:text-[17px] leading-snug tracking-tight text-[#071F49]">
            University of Delta (UNIDEL), Agbor
          </span>
        </button>

        {/* Clean Typographic Desktop Navigation (No filled pills) */}
        <nav
          className="hidden xl:flex items-center gap-4 min-w-0"
          aria-label="Main navigation"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isActive(item);
            const hasDropdown = Boolean(item.dropdown?.length);
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative shrink-0"
                onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
              >
                <div className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.route);
                      setOpenDropdown(null);
                    }}
                    className={`font-ui text-[14px] font-semibold py-2 transition-colors whitespace-nowrap border-b-2 ${
                      active
                        ? 'text-[#071F49] border-[#C8962E]'
                        : 'text-[#334155] border-transparent hover:text-[#103B82]'
                    }`}
                  >
                    {item.label}
                  </button>
                  {hasDropdown && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDropdown(isOpen ? null : item.label);
                      }}
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isOpen}
                      className="pl-1 py-2 text-[#334155] hover:text-[#103B82] inline-flex items-center"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                {hasDropdown && isOpen && (
                  <div className="absolute left-0 top-full pt-1.5 w-76 z-50">
                    <div className="bg-[#E6EFFB] border border-[#C9DBF5] rounded-[8px] shadow-md py-1.5 max-h-[75vh] overflow-y-auto">
                      {item.dropdown!.map((sub) => (
                        <React.Fragment key={`${sub.label}-${sub.route || sub.externalUrl}`}>
                          {sub.sectionHeading && (
                            <div className="mt-1.5 pt-2 pb-1 px-4 border-t border-[#C9DBF5] font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82]">
                              {sub.sectionHeading}
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSubItemClick(sub)}
                            className={`w-full text-left px-4 py-2 font-ui text-[14px] transition-colors ${
                              sub.route && currentRoute === sub.route && !sub.param
                                ? 'text-[#071F49] font-bold underline decoration-[#C8962E] underline-offset-4'
                                : 'text-[#334155] hover:text-[#071F49] hover:bg-[#D4E2F7]/60 font-medium'
                            }`}
                          >
                            {sub.label}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Functional Search Icon + Hamburger Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onTriggerSearch('');
            }}
            className="w-[42px] h-[42px] rounded-[8px] border border-[#C9DBF5] bg-transparent text-[#071F49] hover:border-[#103B82] hover:text-[#103B82] transition-colors inline-flex items-center justify-center shrink-0"
            aria-label="Search UNIDEL portal"
            title="Search portal"
          >
            <Search className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="w-[42px] h-[42px] rounded-[8px] border border-[#C9DBF5] bg-transparent text-[#071F49] hover:border-[#103B82] hover:text-[#103B82] transition-colors inline-flex items-center justify-center shrink-0"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? (
              <X className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation Drawer */}
      {drawerOpen && (
        <div className="bg-[#E6EFFB] border-t border-[#C9DBF5] max-h-[80vh] overflow-y-auto shadow-lg">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-3 pb-2 border-b border-[#C9DBF5] flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <UniversityLogo className="w-8 h-8 object-contain shrink-0" />
              <div className="font-heading font-bold text-[15px] text-[#071F49]">
                University of Delta (UNIDEL), Agbor
              </div>
            </div>
            <span className="font-ui text-[14px] font-semibold text-[#103B82] hidden sm:inline">
              Portal Directory
            </span>
          </div>

          <nav
            className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 space-y-1"
            aria-label="Portal navigation menu"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const expanded = drawerExpanded === item.label;
              return (
                <div key={item.label} className="border-b border-[#C9DBF5] last:border-none pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(item.route);
                        setDrawerOpen(false);
                      }}
                      className={`flex-1 text-left font-ui text-[15px] font-semibold py-2.5 px-3 min-h-[44px] rounded-[6px] ${
                        isActive(item)
                          ? 'text-[#071F49] font-bold border-l-4 border-[#C8962E]'
                          : 'text-[#0F172A] hover:text-[#103B82]'
                      }`}
                    >
                      {item.label}
                    </button>
                    {hasDropdown && (
                      <button
                        type="button"
                        onClick={() => setDrawerExpanded(expanded ? null : item.label)}
                        className="p-2.5 min-w-[44px] min-h-[44px] text-[#103B82] flex items-center justify-center rounded-[6px] hover:bg-[#D4E2F7]/50"
                        aria-label={`Expand ${item.label} submenu`}
                        aria-expanded={expanded}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          strokeWidth={1.75}
                        />
                      </button>
                    )}
                  </div>
                  {hasDropdown && expanded && (
                    <div className="pl-4 pb-2 space-y-1">
                      {item.dropdown!.map((sub) => (
                        <React.Fragment key={sub.label}>
                          {sub.sectionHeading && (
                            <div className="pt-2 pb-0.5 px-3 font-ui text-[14px] font-bold uppercase tracking-wider text-[#103B82]">
                              {sub.sectionHeading}
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSubItemClick(sub)}
                            className="w-full text-left font-ui text-[14px] py-2 px-3 min-h-[42px] rounded-[6px] text-[#334155] hover:text-[#071F49] hover:bg-[#D4E2F7]/50 flex items-center justify-between"
                          >
                            <span>{sub.label}</span>
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onNavigate('/campuses');
                  setDrawerOpen(false);
                }}
                className="cta flex-1 font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-gold text-center"
              >
                Explore Our Campuses
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/help');
                  setDrawerOpen(false);
                }}
                className="flex-1 font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary text-center"
              >
                Student Help Centre
              </button>
              <a
                href={UNIVERSITY_CONTACT.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary text-center inline-flex items-center justify-center"
              >
                unidel.edu.ng
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
