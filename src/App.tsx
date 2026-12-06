import {useCallback, useEffect, useState} from 'react';
import {PageRoute} from './types/university';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {SearchModal} from './components/SearchModal';
import {SuggestionModal} from './components/SuggestionModal';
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

function parseHashRoute(): {route: PageRoute; param?: string} {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) {
    const [pathPart, queryPart] = hash.split('?');
    const route = VALID_ROUTES.includes(pathPart as PageRoute) ? (pathPart as PageRoute) : '/';
    const params = new URLSearchParams(queryPart || '');
    const param = params.get('item') || undefined;
    return {route, param};
  }
  const pathname = window.location.pathname as PageRoute;
  if (VALID_ROUTES.includes(pathname) && pathname !== '/') {
    const params = new URLSearchParams(window.location.search);
    const param = params.get('item') || undefined;
    return {route: pathname, param};
  }
  return {route: '/'};
}

export default function App() {
  const initial = parseHashRoute();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [routeParam, setRouteParam] = useState<string | undefined>(initial.param);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [suggestionModalOpen, setSuggestionModalOpen] = useState(false);

  const handleNavigate = useCallback((route: PageRoute, param?: string) => {
    setCurrentRoute(route);
    setRouteParam(param);
    const nextHash = param ? `#${route}?item=${encodeURIComponent(param)}` : `#${route}`;
    const targetUrl = `/${nextHash}`;
    if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentRoute(parsed.route);
      setRouteParam(parsed.param);
      window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleTriggerSearch = useCallback((query: string) => {
    setSearchInitialQuery(query);
    setSearchOpen(true);
  }, []);

  const openSuggestionModal = useCallback(() => {
    setSuggestionModalOpen(true);
  }, []);

  const renderPage = () => {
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
        return <HomePage onNavigate={handleNavigate} onTriggerSearch={handleTriggerSearch} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#E6EFFB] text-[#0F172A]">
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onTriggerSearch={handleTriggerSearch}
      />

      <div className="flex-1">{renderPage()}</div>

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
