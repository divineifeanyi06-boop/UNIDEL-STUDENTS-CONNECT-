import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from './types/university';
import {UNIVERSITY_CONTACT} from './data/universityData';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {SearchModal} from './components/SearchModal';
import {SuggestionModal} from './components/SuggestionModal';
import {NeedHelpBox, PageIntroHeader} from './components/PageHeaderAndMeta';
import {Panel} from './components/Panel';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {AcademicsDirectoryPage} from './pages/AcademicsDirectoryPage';
import {AcademicResourcesPage} from './pages/AcademicResourcesPage';
import {FreshersGuidePage} from './pages/FreshersGuidePage';
import {FeesPage} from './pages/FeesPage';
import {HandbookPage} from './pages/HandbookPage';
import {CgpaPage} from './pages/CgpaPage';
import {ChangeOfCoursePage} from './pages/ChangeOfCoursePage';
import {CalendarPage} from './pages/CalendarPage';
import {ProjectsSiwesPage} from './pages/ProjectsSiwesPage';
import {LibraryPage} from './pages/LibraryPage';
import {CedPage} from './pages/CedPage';
import {NewsPage} from './pages/NewsPage';
import {CampusesPage} from './pages/CampusesPage';
import {HelpPage} from './pages/HelpPage';
import {FaqPage} from './pages/FaqPage';
import {PolicyPage} from './pages/PolicyPage';
import {CampusLifePage} from './pages/CampusLifePage';
import {SugPage} from './pages/SugPage';
import {OpportunitiesPage} from './pages/OpportunitiesPage';
import {SportsPage} from './pages/SportsPage';
import {AssociationsPage} from './pages/AssociationsPage';
import {ClubsPage} from './pages/ClubsPage';
import {InnovationHubPage} from './pages/InnovationHubPage';
import {WelfareCentrePage} from './pages/WelfareCentrePage';
import {AchievementsPage} from './pages/AchievementsPage';
import {SitemapPage} from './pages/SitemapPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/academics',
  '/academic-resources',
  '/freshers-guide',
  '/fees',
  '/handbook',
  '/cgpa',
  '/change-of-course',
  '/calendar',
  '/projects-siwes',
  '/library',
  '/ced',
  '/news',
  '/campuses',
  '/help',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/accessibility',
  '/campus-life',
  '/sug',
  '/opportunities',
  '/sports',
  '/sports/football',
  '/sports/basketball',
  '/associations',
  '/clubs',
  '/innovation',
  '/welfare',
  '/achievements',
  '/sitemap',
];

interface ParsedLocation {
  route: PageRoute;
  param?: string;
  notFound: boolean;
  invalidPath?: string;
}

function normalizePath(raw: string): string {
  if (!raw) return '/';
  const trimmed = raw.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function parseLocation(): ParsedLocation {
  const rawHash = window.location.hash;
  // Only treat hashes beginning with "#/" as legacy hash-based routes.
  // Plain "#section-id" hashes belong to same-page anchor links and must never redirect to Home.
  if (rawHash.startsWith('#/')) {
    const hashBody = rawHash.slice(1);
    const [pathPart, queryPart] = hashBody.split('?');
    const cleanPath = normalizePath(pathPart || '/');
    const param = new URLSearchParams(queryPart || '').get('item') || undefined;
    if (VALID_ROUTES.includes(cleanPath as PageRoute)) {
      return {route: cleanPath as PageRoute, param, notFound: false};
    }
    return {route: '/', param: undefined, notFound: true, invalidPath: cleanPath};
  }

  const cleanPath = normalizePath(window.location.pathname);
  const param = new URLSearchParams(window.location.search).get('item') || undefined;
  if (VALID_ROUTES.includes(cleanPath as PageRoute)) {
    return {route: cleanPath as PageRoute, param, notFound: false};
  }
  return {route: '/', param: undefined, notFound: true, invalidPath: cleanPath};
}

function buildRouteUrl(route: PageRoute, param?: string): string {
  const base = route === '/' ? '/' : route;
  return param ? `${base}?item=${encodeURIComponent(param)}` : base;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function waitForCurtainPhase(
  el: HTMLElement | null,
  expectedAnimName: string,
  fallbackMs: number
): Promise<void> {
  return new Promise((resolve) => {
    if (!el) {
      window.setTimeout(resolve, fallbackMs);
      return;
    }
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      el.removeEventListener('animationend', onAnimEnd);
      window.clearTimeout(timer);
      resolve();
    };
    const onAnimEnd = (e: AnimationEvent) => {
      if (e.target === el && e.animationName === expectedAnimName) {
        finish();
      }
    };
    el.addEventListener('animationend', onAnimEnd);
    const timer = window.setTimeout(finish, fallbackMs);
  });
}

export default function App() {
  const initial = parseLocation();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [routeParam, setRouteParam] = useState<string | undefined>(initial.param);
  const [notFound, setNotFound] = useState<boolean>(initial.notFound);
  const [invalidPath, setInvalidPath] = useState<string>(initial.invalidPath || '');
  const [transitionTick, setTransitionTick] = useState<number>(0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [suggestionModalOpen, setSuggestionModalOpen] = useState(false);

  const curtainRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const transitionIdRef = useRef(0);
  const routeCommitResolverRef = useRef<(() => void) | null>(null);

  const activeStateRef = useRef({
    route: initial.route,
    param: initial.param,
    notFound: initial.notFound,
    invalidPath: initial.invalidPath || '',
  });
  activeStateRef.current = {
    route: currentRoute,
    param: routeParam,
    notFound,
    invalidPath,
  };

  const clearCurtainAndProgress = useCallback(() => {
    const curtain = curtainRef.current;
    const progress = progressRef.current;
    curtain?.classList.remove('is-covering', 'is-revealing');
    progress?.classList.remove('is-running');
    isTransitioningRef.current = false;
  }, []);

  useEffect(() => {
    if (routeCommitResolverRef.current) {
      const resolve = routeCommitResolverRef.current;
      routeCommitResolverRef.current = null;
      const safety = window.setTimeout(resolve, 60);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.clearTimeout(safety);
          resolve();
        });
      });
    }
  }, [transitionTick]);

  // If the page loaded on an in-page section hash (e.g. /about#vc-profile), ensure it aligns cleanly
  useEffect(() => {
    const rawHash = window.location.hash;
    if (rawHash && !rawHash.startsWith('#/')) {
      const targetId = rawHash.slice(1);
      const timer = window.setTimeout(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start'});
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const executeTransition = useCallback(
    async (
      targetRoute: PageRoute,
      targetParam: string | undefined,
      targetNotFound: boolean,
      targetInvalidPath: string,
      historyMode: 'push' | 'none'
    ) => {
      // Invalid route must clear curtain/progress and show Not Found page instead of silently loading Home
      if (targetNotFound || !VALID_ROUTES.includes(targetRoute)) {
        clearCurtainAndProgress();
        if (historyMode === 'push') {
          const nextUrl = targetInvalidPath || '/not-found';
          if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
            window.history.pushState(null, '', nextUrl);
          }
        }
        setNotFound(true);
        setInvalidPath(targetInvalidPath || String(targetRoute));
        setCurrentRoute('/');
        setRouteParam(undefined);
        setTransitionTick((t) => t + 1);
        window.scrollTo({top: 0, behavior: 'auto'});
        return;
      }

      const active = activeStateRef.current;
      // Same route & same param click: scroll smoothly to top without locking or curtain flicker
      if (
        historyMode === 'push' &&
        !active.notFound &&
        active.route === targetRoute &&
        active.param === targetParam
      ) {
        if (window.location.hash && !window.location.hash.startsWith('#/')) {
          window.history.pushState(null, '', buildRouteUrl(targetRoute, targetParam));
        }
        window.scrollTo({top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth'});
        return;
      }

      // Guard against double-clicks creating overlapping transitions
      if (isTransitioningRef.current) {
        return;
      }

      const nextUrl = buildRouteUrl(targetRoute, targetParam);

      if (prefersReducedMotion()) {
        clearCurtainAndProgress();
        if (historyMode === 'push') {
          if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
            window.history.pushState(null, '', nextUrl);
          }
        }
        setNotFound(false);
        setInvalidPath('');
        setCurrentRoute(targetRoute);
        setRouteParam(targetParam);
        setTransitionTick((t) => t + 1);
        window.scrollTo({top: 0, behavior: 'auto'});
        return;
      }

      const myId = ++transitionIdRef.current;
      isTransitioningRef.current = true;

      const curtain = curtainRef.current;
      const progress = progressRef.current;

      try {
        // 1. Immediately run top progress indicator
        progress?.classList.add('is-running');

        // 2. Cover screen with navy curtain
        curtain?.classList.remove('is-revealing');
        void curtain?.offsetHeight;
        curtain?.classList.add('is-covering');

        // 3. Allow curtain to cover cleanly (~420ms)
        await waitForCurtainPhase(curtain, 'curtain-in', 440);
        if (transitionIdRef.current !== myId) return;

        // 4. Commit route state, update URL, and reset scroll position behind curtain
        if (historyMode === 'push') {
          if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
            window.history.pushState(null, '', nextUrl);
          }
        }

        const mountedReady = new Promise<void>((resolve) => {
          routeCommitResolverRef.current = resolve;
        });

        setNotFound(false);
        setInvalidPath('');
        setCurrentRoute(targetRoute);
        setRouteParam(targetParam);
        setTransitionTick((t) => t + 1);
        window.scrollTo({top: 0, behavior: 'auto'});

        // 5. Wait until the new route has rendered and painted; progress bar remains running if > 1.5s
        await Promise.race([
          mountedReady,
          new Promise<void>((resolve) => window.setTimeout(resolve, 1800)),
        ]);
        if (transitionIdRef.current !== myId) return;

        // 6. Reveal new page by lifting curtain
        curtain?.classList.remove('is-covering');
        void curtain?.offsetHeight;
        curtain?.classList.add('is-revealing');

        await waitForCurtainPhase(curtain, 'curtain-out', 450);
      } finally {
        if (transitionIdRef.current === myId) {
          // 7. Clean up running & revealing states so UI is never blocked
          clearCurtainAndProgress();
        }
      }
    },
    [clearCurtainAndProgress]
  );

  const handleNavigate = useCallback(
    (route: PageRoute, param?: string) => {
      const valid = VALID_ROUTES.includes(route);
      void executeTransition(route, param, !valid, valid ? '' : String(route), 'push');
    },
    [executeTransition]
  );

  useEffect(() => {
    const syncFromBrowserLocation = () => {
      const parsed = parseLocation();
      const active = activeStateRef.current;

      // If only an in-page section hash (#section-id) changed on the same route, scroll to that section
      if (
        parsed.notFound === active.notFound &&
        parsed.route === active.route &&
        parsed.param === active.param
      ) {
        const rawHash = window.location.hash;
        if (rawHash && !rawHash.startsWith('#/')) {
          const anchorEl = document.getElementById(rawHash.slice(1));
          if (anchorEl) {
            anchorEl.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }
        return;
      }

      if (isTransitioningRef.current) {
        transitionIdRef.current++;
        clearCurtainAndProgress();
      }
      void executeTransition(
        parsed.route,
        parsed.param,
        parsed.notFound,
        parsed.invalidPath || '',
        'none'
      );
    };

    window.addEventListener('popstate', syncFromBrowserLocation);
    window.addEventListener('hashchange', syncFromBrowserLocation);
    return () => {
      window.removeEventListener('popstate', syncFromBrowserLocation);
      window.removeEventListener('hashchange', syncFromBrowserLocation);
    };
  }, [clearCurtainAndProgress, executeTransition]);

  const handleTriggerSearch = useCallback((query: string) => {
    setSearchInitialQuery(query);
    setSearchOpen(true);
  }, []);

  const openSuggestionModal = useCallback(() => {
    setSuggestionModalOpen(true);
  }, []);

  const renderNotFoundPage = () => (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Page Not Found"
        purpose="The requested UNIDEL Connect address could not be matched to an active portal page."
        verifiedBy="UNIDEL Connect Navigation & Directory"
        lastUpdated="Route Verification"
        breadcrumbs={[{label: 'Home', route: '/'}, {label: 'Page Not Found'}]}
        onNavigate={handleNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Panel contentClassName="p-6 sm:p-8 space-y-4">
          <h2 className="unidel-section-title text-[#071F49]">
            We could not find &ldquo;{invalidPath || window.location.pathname}&rdquo;
          </h2>
          <div className="w-[36px] h-[3px] bg-[#C8962E]" aria-hidden="true" />
          <p className="unidel-body-text text-[#334155] max-w-2xl">
            Check the web address for typos, or return to the homepage, sitemap, or Student Help
            Centre to locate the academic guide or campus service you need.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleNavigate('/')}
              className="cta unidel-btn-gold font-ui text-[15px] px-5 py-2.5 min-h-[44px] inline-flex items-center gap-2"
            >
              <span>Return to Home</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('/sitemap')}
              className="unidel-btn-secondary font-ui text-[15px] px-5 py-2.5 min-h-[44px]"
            >
              Open Portal Sitemap
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('/help')}
              className="unidel-btn-secondary font-ui text-[15px] px-5 py-2.5 min-h-[44px]"
            >
              Student Help Centre
            </button>
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Student Help Centre & Information Desk"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={handleNavigate}
      />
    </main>
  );

  const renderPage = () => {
    if (notFound) {
      return renderNotFoundPage();
    }

    switch (currentRoute) {
      case '/':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onTriggerSearch={handleTriggerSearch}
            onOpenSuggestionModal={openSuggestionModal}
          />
        );
      case '/about':
        return <AboutPage initialSection={routeParam} onNavigate={handleNavigate} />;
      case '/academics':
        return <AcademicsDirectoryPage initialParam={routeParam} onNavigate={handleNavigate} />;
      case '/academic-resources':
        return <AcademicResourcesPage onNavigate={handleNavigate} />;
      case '/freshers-guide':
        return <FreshersGuidePage initialDepartmentId={routeParam} onNavigate={handleNavigate} />;
      case '/fees':
        return <FeesPage onNavigate={handleNavigate} />;
      case '/handbook':
        return <HandbookPage initialSearch={routeParam || ''} onNavigate={handleNavigate} />;
      case '/cgpa':
        return <CgpaPage onNavigate={handleNavigate} />;
      case '/change-of-course':
        return <ChangeOfCoursePage onNavigate={handleNavigate} />;
      case '/calendar':
        return <CalendarPage onNavigate={handleNavigate} />;
      case '/projects-siwes':
        return (
          <ProjectsSiwesPage
            initialSection={routeParam === 'siwes' ? 'siwes' : 'all'}
            onNavigate={handleNavigate}
          />
        );
      case '/library':
        return <LibraryPage onNavigate={handleNavigate} />;
      case '/ced':
        return <CedPage onNavigate={handleNavigate} />;
      case '/news':
        return <NewsPage selectedSlug={routeParam} onNavigate={handleNavigate} />;
      case '/campuses':
        return <CampusesPage selectedCampusId={routeParam} onNavigate={handleNavigate} />;
      case '/help':
        return <HelpPage selectedParam={routeParam} onNavigate={handleNavigate} />;
      case '/contact':
        return <HelpPage selectedParam={routeParam} initialMode="contact" onNavigate={handleNavigate} />;
      case '/faq':
        return <FaqPage initialCategory={routeParam} onNavigate={handleNavigate} />;
      case '/campus-life':
        return <CampusLifePage onNavigate={handleNavigate} />;
      case '/sug':
        return <SugPage onNavigate={handleNavigate} />;
      case '/opportunities':
        return <OpportunitiesPage initialSection={routeParam} onNavigate={handleNavigate} />;
      case '/sports':
        return <SportsPage onNavigate={handleNavigate} />;
      case '/sports/football':
        return <SportsPage initialSport="Football" onNavigate={handleNavigate} />;
      case '/sports/basketball':
        return <SportsPage initialSport="Basketball" onNavigate={handleNavigate} />;
      case '/associations':
        return <AssociationsPage initialAssocId={routeParam} onNavigate={handleNavigate} />;
      case '/clubs':
        return <ClubsPage initialClubId={routeParam} onNavigate={handleNavigate} />;
      case '/innovation':
        return <InnovationHubPage onNavigate={handleNavigate} />;
      case '/welfare':
        return (
          <WelfareCentrePage
            initialCategory={routeParam}
            onNavigate={handleNavigate}
            onOpenSuggestionModal={openSuggestionModal}
          />
        );
      case '/achievements':
        return <AchievementsPage onNavigate={handleNavigate} />;
      case '/privacy':
        return <PolicyPage mode="privacy" onNavigate={handleNavigate} />;
      case '/terms':
        return <PolicyPage mode="terms" onNavigate={handleNavigate} />;
      case '/accessibility':
        return <PolicyPage mode="accessibility" onNavigate={handleNavigate} />;
      case '/sitemap':
        return <SitemapPage onNavigate={handleNavigate} />;
      default:
        return renderNotFoundPage();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#E6EFFB] text-[#0F172A]">
      <div ref={curtainRef} className="route-curtain" aria-hidden="true" />
      <div ref={progressRef} className="route-progress" aria-hidden="true" />

      <Header
        currentRoute={notFound ? ('/__not-found__' as PageRoute) : currentRoute}
        onNavigate={handleNavigate}
        onTriggerSearch={handleTriggerSearch}
      />

      <div
        key={`${notFound ? 'not-found' : currentRoute}:${routeParam ?? ''}:${transitionTick}`}
        className="flex-1 page-enter"
      >
        {renderPage()}
      </div>

      <Footer onNavigate={handleNavigate} />

      <SearchModal
        isOpen={searchOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <SuggestionModal
        isOpen={suggestionModalOpen}
        onClose={() => setSuggestionModalOpen(false)}
      />
    </div>
  );
}
