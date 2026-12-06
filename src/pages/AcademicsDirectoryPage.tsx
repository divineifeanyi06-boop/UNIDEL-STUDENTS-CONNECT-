import React, {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {CampusId, PageRoute} from '../types/university';
import {CAMPUSES, DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface AcademicsDirectoryPageProps {
  initialParam?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const AcademicsDirectoryPage: React.FC<AcademicsDirectoryPageProps> = ({
  initialParam,
  onNavigate,
}) => {
  const isCampusParam =
    initialParam === 'agbor' || initialParam === 'owa-alero' || initialParam === 'owa-oyibu';
  const isFacultyParam = FACULTIES.some((f) => f.id === initialParam);

  const [selectedCampus, setSelectedCampus] = useState<'all' | CampusId>(
    isCampusParam ? (initialParam as CampusId) : 'all'
  );
  const [selectedFacultyId, setSelectedFacultyId] = useState<string>(
    isFacultyParam && initialParam ? initialParam : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialParam === 'agbor' || initialParam === 'owa-alero' || initialParam === 'owa-oyibu') {
      setSelectedCampus(initialParam);
      setSelectedFacultyId('all');
    } else if (initialParam && FACULTIES.some((f) => f.id === initialParam)) {
      setSelectedFacultyId(initialParam);
      setSelectedCampus('all');
    }
  }, [initialParam]);

  const filteredFaculties = useMemo(() => {
    return FACULTIES.filter((fac) => {
      if (selectedCampus !== 'all' && fac.primaryCampusId !== selectedCampus) return false;
      if (selectedFacultyId !== 'all' && fac.id !== selectedFacultyId) return false;
      return true;
    });
  }, [selectedCampus, selectedFacultyId]);

  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEPARTMENTS.filter((dept) => {
      if (selectedCampus !== 'all' && dept.campusId !== selectedCampus) return false;
      if (selectedFacultyId !== 'all' && dept.facultyId !== selectedFacultyId) return false;
      if (!q) return true;
      const fac = FACULTIES.find((f) => f.id === dept.facultyId)?.name || '';
      const hay = `${dept.name} ${dept.degreeAwarded} ${dept.overview} ${fac}`.toLowerCase();
      return hay.includes(q);
    });
  }, [selectedCampus, selectedFacultyId, searchQuery]);

  const getCampusName = (id: CampusId) => CAMPUSES.find((c) => c.id === id)?.name || id;
  const getFacultyName = (id: string) => FACULTIES.find((f) => f.id === id)?.name || id;

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="Explore UNIDEL — Campuses, Faculties & Departments"
        purpose="Search and filter across UNIDEL’s three Delta State campuses, all 11 academic faculties, and verified degree programmes."
        verifiedBy="UNIDEL Academics Directory (unidel.edu.ng/academics/)"
        lastUpdated="Verified Programme Listing"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academics & Programmes'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Multi-Campus Note */}
        <Panel contentClassName="p-4 sm:p-5">
          <div className="font-ui text-[15px] text-[#334155] leading-relaxed">
            <strong className="text-[#0F172A]">Multi-Campus Note:</strong> As UNIDEL expands permanent buildings across Agbor,
            Owa-Alero, and Owa-Oyibu, lecture hall placements for individual departments (such as
            Law or Clinical postings) may be updated by Management. Always verify current semester
            timetables directly at{' '}
            <a
              href={UNIVERSITY_CONTACT.academicsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#103B82] underline font-semibold"
            >
              unidel.edu.ng/academics/
            </a>
            .
          </div>
        </Panel>

        {/* Filter Bar */}
        <Panel contentClassName="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5">
              <label
                htmlFor="dir-search"
                className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5"
              >
                Search Department or Degree
              </label>
              <div className="relative flex items-center border border-[#C9DBF5] rounded-[6px] bg-white focus-within:border-[#103B82]">
                <Search className="w-4 h-4 text-[#103B82] shrink-0 ml-3 mr-2" aria-hidden="true" />
                <input
                  id="dir-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Computer Science, Nursing, Law, Engineering..."
                  className="w-full py-2.5 pr-3 bg-white font-ui text-[15px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none rounded-[6px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-2.5 text-[14px] font-ui font-semibold text-[#103B82] hover:underline"
                    aria-label="Clear search"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="dir-campus"
                className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5"
              >
                Filter by Campus
              </label>
              <select
                id="dir-campus"
                value={selectedCampus}
                onChange={(e) => {
                  setSelectedCampus(e.target.value as 'all' | CampusId);
                  setSelectedFacultyId('all');
                }}
                className="w-full unidel-input font-ui text-[15px] px-3 py-2.5 min-h-[44px]"
              >
                <option value="all">All 3 UNIDEL Campuses</option>
                {CAMPUSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="dir-faculty"
                className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5"
              >
                Filter by Faculty
              </label>
              <select
                id="dir-faculty"
                value={selectedFacultyId}
                onChange={(e) => setSelectedFacultyId(e.target.value)}
                className="w-full unidel-input font-ui text-[15px] px-3 py-2.5 min-h-[44px]"
              >
                <option value="all">All {FACULTIES.length} Verified Faculties</option>
                {FACULTIES.filter(
                  (f) => selectedCampus === 'all' || f.primaryCampusId === selectedCampus
                ).map((fac) => (
                  <option key={fac.id} value={fac.id}>
                    {fac.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#C9DBF5] font-ui text-[14px] text-[#334155]">
            <span>
              Showing <strong className="text-[#0F172A]">{filteredDepartments.length}</strong> academic
              departments across <strong className="text-[#0F172A]">{filteredFaculties.length}</strong>{' '}
              faculties
            </span>
            {(selectedCampus !== 'all' || selectedFacultyId !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCampus('all');
                  setSelectedFacultyId('all');
                  setSearchQuery('');
                }}
                className="text-[#C62838] font-semibold hover:underline"
              >
                Reset all filters
              </button>
            )}
          </div>
        </Panel>

        {/* Faculty Overview Cards */}
        <Panel contentClassName="p-5 sm:p-6 space-y-5">
          <PanelHeading title={`Official Faculties (${filteredFaculties.length})`} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFaculties.map((fac) => {
              const deptCount = DEPARTMENTS.filter((d) => d.facultyId === fac.id).length;
              const isSelected = selectedFacultyId === fac.id;
              return (
                <PanelCard
                  key={fac.id}
                  className={`p-5 flex flex-col justify-between gap-3 ${
                    isSelected ? 'border-[#103B82] ring-1 ring-[#103B82]' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-ui text-[14px] font-bold text-[#103B82]">
                        {getCampusName(fac.primaryCampusId)}
                      </span>
                      <span className="font-ui text-[14px] font-semibold text-[#0F172A] border border-[#D4E2F7] px-2 py-0.5 rounded-[4px]">
                        {deptCount} {deptCount === 1 ? 'Dept' : 'Depts'}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-[18px] text-[#0F172A] leading-snug">
                      {fac.name}
                    </h3>
                    <p className="font-ui text-[14px] text-[#334155]">{fac.officeLocation}</p>
                    {fac.verificationNote && (
                      <p className="font-ui text-[14px] text-[#334155] border border-[#C9DBF5] rounded-[4px] p-2">
                        {fac.verificationNote}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#D4E2F7] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedFacultyId(isSelected ? 'all' : fac.id)}
                      className="font-ui text-[14px] font-semibold text-[#103B82] hover:underline"
                    >
                      {isSelected ? 'Show All Faculties' : 'Filter Departments'}
                    </button>
                    <a
                      href={fac.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui text-[14px] font-semibold text-[#103B82] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Official List</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </PanelCard>
              );
            })}
          </div>
        </Panel>

        {/* Department Directory Listing */}
        <Panel contentClassName="p-5 sm:p-6 space-y-5">
          <PanelHeading
            title={`Academic Departments & Programmes (${filteredDepartments.length})`}
          />

          {filteredDepartments.length === 0 ? (
            <PanelCard className="p-8 text-center space-y-2">
              <p className="font-heading font-bold text-[#0F172A] text-[18px]">
                No matching department found
              </p>
              <p className="font-ui text-[15px] text-[#334155]">
                Try clearing your filters or verifying the complete programme catalogue on{' '}
                <a
                  href={UNIVERSITY_CONTACT.academicsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#103B82] underline font-semibold"
                >
                  unidel.edu.ng/academics/
                </a>
                .
              </p>
            </PanelCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDepartments.map((dept) => (
                <PanelCard key={dept.id} className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-ui text-[14px] font-bold text-[#103B82]">
                      {getCampusName(dept.campusId)}
                    </span>
                    <span className="font-ui text-[14px] font-semibold text-[#334155]">
                      {getFacultyName(dept.facultyId)}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-[18px] text-[#0F172A]">{dept.name}</h3>

                  <div className="font-ui text-[14px] font-semibold text-[#103B82]">
                    Degree: {dept.degreeAwarded}
                  </div>

                  <p className="font-ui text-[15px] text-[#334155] leading-relaxed">{dept.overview}</p>

                  {dept.campusNote && (
                    <p className="font-ui text-[14px] text-[#C62838] font-medium pt-1">
                      Note: {dept.campusNote}
                    </p>
                  )}
                </PanelCard>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Directorate of Academic Planning & Faculty Officers"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
