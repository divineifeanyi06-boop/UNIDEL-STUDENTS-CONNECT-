import React, {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {CAMPUSES, DEPARTMENTS, FACULTIES, UNIVERSITY_CONTACT} from '../data/universityData';
import {CampusId, PageRoute} from '../types/university';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface CampusesPageProps {
  selectedCampusId?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
}

export const CampusesPage: React.FC<CampusesPageProps> = ({selectedCampusId, onNavigate}) => {
  const [activeCampusId, setActiveCampusId] = useState<CampusId>(
    selectedCampusId === 'agbor' ||
      selectedCampusId === 'owa-alero' ||
      selectedCampusId === 'owa-oyibu'
      ? selectedCampusId
      : 'agbor'
  );
  const [dirSearch, setDirSearch] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('All');
  const [failedCampusImages, setFailedCampusImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (
      selectedCampusId === 'agbor' ||
      selectedCampusId === 'owa-alero' ||
      selectedCampusId === 'owa-oyibu'
    ) {
      setActiveCampusId(selectedCampusId);
    }
  }, [selectedCampusId]);

  const activeCampus = CAMPUSES.find((c) => c.id === activeCampusId) || CAMPUSES[0];

  const campusFaculties = useMemo(
    () =>
      FACULTIES.filter(
        (f) =>
          f.primaryCampusId === activeCampus.id ||
          DEPARTMENTS.some((d) => d.facultyId === f.id && d.campusId === activeCampus.id)
      ),
    [activeCampus.id]
  );

  const campusDepartments = useMemo(
    () => DEPARTMENTS.filter((d) => d.campusId === activeCampus.id),
    [activeCampus.id]
  );

  const filteredDirectoryDepts = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    return DEPARTMENTS.filter((dept) => {
      const facMatch = facultyFilter === 'All' || dept.facultyId === facultyFilter;
      const facName = FACULTIES.find((f) => f.id === dept.facultyId)?.name || '';
      const qMatch =
        !q ||
        dept.name.toLowerCase().includes(q) ||
        facName.toLowerCase().includes(q) ||
        dept.degreeAwarded.toLowerCase().includes(q);
      return facMatch && qMatch;
    });
  }, [dirSearch, facultyFilter]);

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="UNIDEL Campuses & Academic Directory"
        purpose={`Explore Main Campus (Agbor), Owa-Alero Campus, and Owa-Oyibu Campus, along with all ${FACULTIES.length} faculties and ${DEPARTMENTS.length} verified programmes.`}
        verifiedBy="UNIDEL Official Website & Academics Directory"
        lastUpdated="Three Official Campuses"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Our Campuses', route: '/campuses'},
          {label: activeCampus.name},
        ]}
        sectionLinks={[
          {label: 'Main Campus, Agbor', onClick: () => setActiveCampusId('agbor')},
          {label: 'Owa-Alero Campus', onClick: () => setActiveCampusId('owa-alero')},
          {label: 'Owa-Oyibu Campus', onClick: () => setActiveCampusId('owa-oyibu')},
          {label: 'Departments Search', href: '#directory-section'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Campus Selector Tabs & Profile */}
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {CAMPUSES.map((c) => {
              const selected = c.id === activeCampus.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCampusId(c.id)}
                  className={`font-ui font-semibold text-[14px] px-4 py-2.5 min-h-[44px] rounded-[6px] border transition-colors ${
                    selected
                      ? 'bg-[#071F49] text-white border-[#071F49]'
                      : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>

          <Panel contentClassName="p-0 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C9DBF5]">
              {activeCampus.image && !failedCampusImages[activeCampus.id] ? (
                <div className="h-56 sm:h-64 overflow-hidden">
                  <img
                    src={activeCampus.image}
                    alt={activeCampus.imageAlt}
                    onError={() =>
                      setFailedCampusImages((prev) => ({...prev, [activeCampus.id]: true}))
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-56 sm:h-64 bg-gradient-to-br from-[#071F49] to-[#0B1220] text-white flex flex-col items-center justify-center p-6 text-center gap-2">
                  <div className="font-heading font-bold text-[19px]">{activeCampus.name}</div>
                  <div className="font-ui text-[14px] text-[#E6EFFB] max-w-xs">
                    {activeCampus.imageStatus} — Real campus image will be placed once verified by UNIDEL ICT.
                  </div>
                </div>
              )}

              <div className="p-5 border-t border-[#D4E2F7] space-y-2">
                <div className="font-ui font-bold text-[15px] text-[#071F49]">
                  Directions &amp; Access — {activeCampus.name}
                </div>
                <p className="font-ui text-[14px] text-[#334155] leading-[1.6]">
                  {activeCampus.directions}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
              <div>
                <div className="font-ui text-[14px] font-bold text-[#103B82]">
                  {activeCampus.subtitle}
                </div>
                <h2 className="font-heading font-extrabold text-[24px] lg:text-[30px] leading-tight text-[#071F49] mt-1">
                  {activeCampus.name}
                </h2>
                <p className="mt-3 text-[16px] text-[#334155] leading-[1.65]">
                  {activeCampus.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C9DBF5] text-[14px] font-ui">
                <div className="space-y-2">
                  <div className="text-[#334155]">
                    <strong className="text-[#0F172A]">Location:</strong> {activeCampus.location}
                  </div>
                </div>

                <div className="space-y-2">
                  <a
                    href={`mailto:${activeCampus.contactEmail}`}
                    className="block text-[#103B82] font-semibold hover:underline"
                  >
                    {activeCampus.contactEmail}
                  </a>
                  <a
                    href={UNIVERSITY_CONTACT.academicsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#103B82] font-semibold hover:underline text-[14px]"
                  >
                    <span>Confirm live venue notices on unidel.edu.ng</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#C9DBF5]">
                <div>
                  <h3 className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#071F49] mb-2">
                    Primary Faculties ({campusFaculties.length})
                  </h3>
                  <ul className="space-y-1 text-[14px] font-ui text-[#0F172A]">
                    {campusFaculties.map((f) => (
                      <li key={f.id} className="font-semibold">
                        • {f.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#071F49] mb-2">
                    Academic Units ({campusDepartments.length})
                  </h3>
                  <ul className="space-y-1 text-[14px] font-ui text-[#334155]">
                    {campusDepartments.map((d) => (
                      <li key={d.id}>• {d.name}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-ui text-[14px] font-bold uppercase tracking-wider text-[#071F49] mb-2">
                    Campus Desks
                  </h3>
                  <ul className="space-y-1 text-[14px] font-ui text-[#334155]">
                    {activeCampus.administrativeOffices.map((o) => (
                      <li key={o}>• {o}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Panel>
        </section>

        {/* Organised Faculty and Department Directory */}
        <Panel id="directory-section" contentClassName="p-5 sm:p-6 space-y-6">
          <div className="pb-3 border-b border-[#C9DBF5]">
            <PanelHeading
              title="Faculties and Departments Directory"
              subtitle={`Search all ${FACULTIES.length} faculties and ${DEPARTMENTS.length} departments across Agbor, Owa-Alero, and Owa-Oyibu.`}
              actionLabel="Open Full Academic Explorer"
              onAction={() => onNavigate('/academics')}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#334155] absolute left-3 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="text"
                value={dirSearch}
                onChange={(e) => setDirSearch(e.target.value)}
                placeholder="Search departments, faculties, or degree titles..."
                className="unidel-input w-full pl-9 pr-3 py-2 min-h-[44px] font-ui text-[16px]"
              />
            </div>
            <select
              value={facultyFilter}
              onChange={(e) => setFacultyFilter(e.target.value)}
              className="unidel-input font-ui text-[16px] px-3 py-2 min-h-[44px]"
              aria-label="Filter by faculty"
            >
              <option value="All">All Faculties ({FACULTIES.length})</option>
              {FACULTIES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDirectoryDepts.map((dept) => {
              const fac = FACULTIES.find((f) => f.id === dept.facultyId);
              const camp = CAMPUSES.find((c) => c.id === dept.campusId);
              return (
                <PanelCard
                  key={dept.id}
                  className="p-5 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="font-ui text-[14px] font-bold text-[#103B82]">
                      {fac?.name} · {camp?.name}
                    </div>
                    <h3 className="mt-1 font-heading font-bold text-[18px] text-[#071F49]">
                      {dept.name}
                    </h3>
                    <div className="font-ui text-[14px] font-semibold text-[#334155] mt-0.5">
                      {dept.degreeAwarded}
                    </div>
                    <p className="mt-2 text-[15px] text-[#334155] leading-[1.6]">{dept.overview}</p>
                  </div>

                  <div className="pt-3 border-t border-[#D4E2F7] flex items-center justify-between gap-2">
                    <span className="font-ui text-[14px] text-[#334155]">{camp?.name}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/freshers-guide', dept.id)}
                      className="cta unidel-btn-gold font-ui text-[14px] px-3.5 py-1.5 min-h-[38px] inline-flex items-center gap-1"
                    >
                      <span>Freshers&apos; Guide</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                </PanelCard>
              );
            })}
          </div>
        </Panel>
      </div>

      <NeedHelpBox
        officeName="Office of the Registrar & Campus Coordinators"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
