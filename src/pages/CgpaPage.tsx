import React, {useState} from 'react';
import {PageRoute} from '../types/university';
import {UNIVERSITY_CONTACT} from '../data/universityData';
import {NeedHelpBox, PageIntroHeader} from '../components/PageHeaderAndMeta';
import {Panel, PanelCard, PanelHeading} from '../components/Panel';

interface CgpaPageProps {
  onNavigate: (route: PageRoute, param?: string) => void;
}

type CalculatorMode = 'sessions' | 'single';
type ScaleOption = '5.0' | '4.0' | 'custom';

interface SessionLevelEntry {
  level: string;
  label: string;
  gpa: string;
  units: string;
}

const ALL_LEVEL_OPTIONS: {level: string; label: string}[] = [
  {level: '100', label: '100 Level'},
  {level: '200', label: '200 Level'},
  {level: '300', label: '300 Level'},
  {level: '400', label: '400 Level'},
  {level: '500', label: '500 Level'},
];

function createDefaultSessions(): SessionLevelEntry[] {
  return ALL_LEVEL_OPTIONS.slice(0, 2).map((opt) => ({
    level: opt.level,
    label: opt.label,
    gpa: '',
    units: '',
  }));
}

function validateGpa(
  raw: string,
  maxScale: number
): {valid: boolean; value: number | null; error?: string} {
  const trimmed = raw.trim();
  if (!trimmed) return {valid: true, value: null};
  const num = Number(trimmed);
  if (Number.isNaN(num)) return {valid: false, value: null, error: 'Enter a valid number.'};
  if (num < 0 || num > maxScale) {
    return {
      valid: false,
      value: null,
      error: `GPA must be between 0.00 and ${maxScale.toFixed(2)}.`,
    };
  }
  return {valid: true, value: num};
}

function validateUnits(raw: string): {valid: boolean; value: number | null; error?: string} {
  const trimmed = raw.trim();
  if (!trimmed) return {valid: true, value: null};
  const num = Number(trimmed);
  if (Number.isNaN(num) || num <= 0) {
    return {
      valid: false,
      value: null,
      error: 'Credit Units must be greater than 0 (or leave blank for equal weighting).',
    };
  }
  return {valid: true, value: num};
}

interface ComputedResult {
  score: number;
  maxScale: number;
  count: number;
  usedEqualWeighting: boolean;
  label: string;
}

export const CgpaPage: React.FC<CgpaPageProps> = ({onNavigate}) => {
  const [mode, setMode] = useState<CalculatorMode>('sessions');
  const [scaleOption, setScaleOption] = useState<ScaleOption>('5.0');
  const [customMaxScale, setCustomMaxScale] = useState('7.0');
  const [sessions, setSessions] = useState<SessionLevelEntry[]>(createDefaultSessions);
  const [singleFirst, setSingleFirst] = useState({gpa: '', units: ''});
  const [singleSecond, setSingleSecond] = useState({gpa: '', units: ''});
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState<ComputedResult | null>(null);

  const activeMaxScale =
    scaleOption === '5.0'
      ? 5.0
      : scaleOption === '4.0'
      ? 4.0
      : Math.max(1, Number(customMaxScale) || 5.0);

  const handleModeSwitch = (nextMode: CalculatorMode) => {
    setMode(nextMode);
    setErrors([]);
    setResult(null);
  };

  const handleScaleChange = (nextScale: ScaleOption) => {
    setScaleOption(nextScale);
    setErrors([]);
    setResult(null);
  };

  const nextAvailableLevel = ALL_LEVEL_OPTIONS.find(
    (opt) => !sessions.some((s) => s.level === opt.level)
  );

  const handleAddLevel = () => {
    if (!nextAvailableLevel) return;
    setSessions((prev) => [
      ...prev,
      {level: nextAvailableLevel.level, label: nextAvailableLevel.label, gpa: '', units: ''},
    ]);
  };

  const handleRemoveLevel = (levelToRemove: string) => {
    if (levelToRemove === '100' || levelToRemove === '200') return;
    setSessions((prev) => prev.filter((item) => item.level !== levelToRemove));
    setErrors([]);
  };

  const handleUpdateSession = (idx: number, field: 'gpa' | 'units', value: string) => {
    setSessions((prev) =>
      prev.map((item, i) => (i === idx ? {...item, [field]: value} : item))
    );
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors: string[] = [];

    if (scaleOption === 'custom') {
      const parsedMax = Number(customMaxScale);
      if (Number.isNaN(parsedMax) || parsedMax < 1 || parsedMax > 20) {
        validationErrors.push('Custom maximum scale must be between 1.0 and 20.0.');
      }
    }

    if (mode === 'sessions') {
      const validEntries: {gpa: number; units: number | null}[] = [];

      sessions.forEach((lvl) => {
        const g = validateGpa(lvl.gpa, activeMaxScale);
        const u = validateUnits(lvl.units);
        if (!g.valid && g.error) validationErrors.push(`${lvl.label}: ${g.error}`);
        if (!u.valid && u.error) validationErrors.push(`${lvl.label} Credit Units: ${u.error}`);
        if (g.valid && g.value !== null && u.valid) {
          validEntries.push({gpa: g.value, units: u.value});
        }
      });

      if (validationErrors.length === 0 && validEntries.length === 0) {
        validationErrors.push(
          `Please enter at least one level GPA between 0.00 and ${activeMaxScale.toFixed(2)}.`
        );
      }

      setErrors(validationErrors);
      if (validationErrors.length > 0) {
        setResult(null);
        return;
      }

      const anyBlankUnits = validEntries.some((entry) => entry.units === null);
      const score = anyBlankUnits
        ? validEntries.reduce((sum, entry) => sum + entry.gpa, 0) / validEntries.length
        : validEntries.reduce((sum, entry) => sum + entry.gpa * (entry.units || 0), 0) /
          validEntries.reduce((sum, entry) => sum + (entry.units || 0), 0);

      setResult({
        score,
        maxScale: activeMaxScale,
        count: validEntries.length,
        usedEqualWeighting: anyBlankUnits,
        label: 'Your Estimated CGPA',
      });
      return;
    }

    const entries: {label: string; gpa: number; units: number | null}[] = [];
    [
      {label: 'First Semester', data: singleFirst},
      {label: 'Second Semester', data: singleSecond},
    ].forEach((sem) => {
      const g = validateGpa(sem.data.gpa, activeMaxScale);
      const u = validateUnits(sem.data.units);
      if (!g.valid && g.error) validationErrors.push(`${sem.label} GPA: ${g.error}`);
      if (!u.valid && u.error) validationErrors.push(`${sem.label} Credit Units: ${u.error}`);
      if (g.valid && g.value !== null && u.valid) {
        entries.push({label: sem.label, gpa: g.value, units: u.value});
      }
    });

    if (validationErrors.length === 0 && entries.length === 0) {
      validationErrors.push(
        `Please enter your First or Second Semester GPA between 0.00 and ${activeMaxScale.toFixed(2)}.`
      );
    }

    setErrors(validationErrors);
    if (validationErrors.length > 0) {
      setResult(null);
      return;
    }

    const anyBlankUnits = entries.some((entry) => entry.units === null);
    const score = anyBlankUnits
      ? entries.reduce((sum, entry) => sum + entry.gpa, 0) / entries.length
      : entries.reduce((sum, entry) => sum + entry.gpa * (entry.units || 0), 0) /
        entries.reduce((sum, entry) => sum + (entry.units || 0), 0);

    setResult({
      score,
      maxScale: activeMaxScale,
      count: entries.length,
      usedEqualWeighting: anyBlankUnits,
      label: 'Your Estimated Session GPA',
    });
  };

  const handleReset = () => {
    setSessions(createDefaultSessions());
    setSingleFirst({gpa: '', units: ''});
    setSingleSecond({gpa: '', units: ''});
    setErrors([]);
    setResult(null);
  };

  return (
    <main className="bg-[#E6EFFB]">
      <PageIntroHeader
        title="UNIDEL CGPA Calculator"
        purpose="Estimate your semester GPA or cumulative CGPA across completed academic levels using selectable 5.0-point, 4.0-point, or custom grade-point scales."
        verifiedBy="Academic Planning & Student Guidance Tool"
        lastUpdated="Supports 5.0 / 4.0 / Custom Scales"
        breadcrumbs={[
          {label: 'Home', route: '/'},
          {label: 'Academic Resources', route: '/academic-resources'},
          {label: 'CGPA Calculator'},
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-6">
        {/* Transparent Policy Notice */}
        <Panel contentClassName="p-4 sm:p-5 font-ui text-[15px] text-[#334155]">
          <p className="leading-relaxed">
            <strong className="text-[#0F172A]">Grading Scale Notice:</strong> Nigerian public
            universities predominantly adopt a 5.00 grade-point scale, while specific professional
            programmes or transfer evaluations may reference a 4.00 or custom point scale. Always
            verify official grade boundaries and degree class cut-offs in your Faculty Handbook or on{' '}
            <span className="font-semibold text-[#103B82]">unidel.waeup.org</span>.
          </p>
        </Panel>

        {/* Calculation Mode & Scale Selector */}
        <Panel contentClassName="p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#C9DBF5]">
            <PanelHeading
              title="1. Choose Grading Scale & Calculation Mode"
              subtitle="Select your maximum GPA scale and whether to compute multi-session CGPA or a single session."
            />

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(['5.0', '4.0', 'custom'] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => handleScaleChange(sc)}
                  className={`font-ui text-[14px] font-semibold px-3.5 py-2 min-h-[40px] rounded-[6px] border transition-colors ${
                    scaleOption === sc
                      ? 'bg-[#071F49] text-white border-[#071F49]'
                      : 'bg-transparent text-[#0F172A] border-[#D4E2F7] hover:border-[#103B82]'
                  }`}
                >
                  {sc === 'custom' ? 'Custom Scale' : `${sc} Scale`}
                </button>
              ))}
              {scaleOption === 'custom' && (
                <input
                  type="number"
                  min={1}
                  max={20}
                  step={0.1}
                  value={customMaxScale}
                  onChange={(e) => setCustomMaxScale(e.target.value)}
                  aria-label="Custom maximum GPA scale"
                  className="unidel-input w-24 font-ui text-[14px] px-2.5 py-2 min-h-[40px]"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => handleModeSwitch('sessions')}
              className={`text-left p-4 rounded-[8px] border-2 transition-colors min-h-[60px] ${
                mode === 'sessions'
                  ? 'border-[#071F49] bg-[#D4E2F7]/50'
                  : 'border-[#D4E2F7] bg-transparent hover:border-[#103B82]'
              }`}
            >
              <div className="font-heading font-bold text-[18px] text-[#071F49]">
                Cumulative CGPA Across Levels
              </div>
              <div className="font-ui text-[14px] text-[#334155] mt-1">
                Start with 100 Level and 200 Level and add higher levels up to 500 Level.
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleModeSwitch('single')}
              className={`text-left p-4 rounded-[8px] border-2 transition-colors min-h-[60px] ${
                mode === 'single'
                  ? 'border-[#071F49] bg-[#D4E2F7]/50'
                  : 'border-[#D4E2F7] bg-transparent hover:border-[#103B82]'
              }`}
            >
              <div className="font-heading font-bold text-[18px] text-[#071F49]">
                Single Academic Session (1st &amp; 2nd Semester)
              </div>
              <div className="font-ui text-[14px] text-[#334155] mt-1">
                Estimate your session GPA from First and Second Semester results.
              </div>
            </button>
          </div>
        </Panel>

        {/* Main Calculator + Output Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <Panel contentClassName="p-6">
              <form onSubmit={handleCalculate} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#C9DBF5]">
                  <h2 className="font-heading font-bold text-[20px] text-[#071F49]">
                    {mode === 'sessions'
                      ? '2. Enter Level GPAs & Credit Units'
                      : '2. Enter Semester GPAs & Credit Units'}
                  </h2>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="unidel-btn-secondary font-ui text-[14px] px-3.5 py-2 min-h-[40px]"
                  >
                    Reset
                  </button>
                </div>

                {errors.length > 0 && (
                  <div
                    role="alert"
                    className="bg-transparent border border-[#C62838] rounded-[6px] p-4 space-y-1.5 font-ui text-[14px] text-[#0F172A]"
                  >
                    <div className="font-bold text-[#C62838]">Please check your entries:</div>
                    <ul className="list-disc pl-5 space-y-0.5 text-[#334155]">
                      {errors.map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {mode === 'sessions' ? (
                  <div className="space-y-4">
                    {sessions.map((lvl, idx) => {
                      const isAddedLevel = lvl.level !== '100' && lvl.level !== '200';
                      return (
                        <PanelCard key={lvl.level} className="p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-heading font-bold text-[17px] text-[#071F49]">
                              {lvl.label} CGPA / GPA
                            </div>
                            {isAddedLevel && (
                              <button
                                type="button"
                                onClick={() => handleRemoveLevel(lvl.level)}
                                className="font-ui font-semibold text-[14px] px-3 py-1.5 rounded-[6px] border border-[#C62838] text-[#C62838] bg-transparent hover:bg-[#C62838] hover:text-white transition-colors"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor={`lvl-gpa-${lvl.level}`}
                                className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1"
                              >
                                GPA (0.00 – {activeMaxScale.toFixed(2)})
                              </label>
                              <input
                                id={`lvl-gpa-${lvl.level}`}
                                type="number"
                                min={0}
                                max={activeMaxScale}
                                step={0.01}
                                value={lvl.gpa}
                                onChange={(e) => handleUpdateSession(idx, 'gpa', e.target.value)}
                                placeholder={`e.g. ${(activeMaxScale * 0.82).toFixed(2)}`}
                                className="unidel-input w-full font-ui text-[16px] tabular-nums px-3 py-2 min-h-[42px]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor={`lvl-units-${lvl.level}`}
                                className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1"
                              >
                                Total Credit Units (Optional)
                              </label>
                              <input
                                id={`lvl-units-${lvl.level}`}
                                type="number"
                                min={1}
                                step={1}
                                value={lvl.units}
                                onChange={(e) => handleUpdateSession(idx, 'units', e.target.value)}
                                placeholder="Optional (e.g. 42)"
                                className="unidel-input w-full font-ui text-[16px] tabular-nums px-3 py-2 min-h-[42px]"
                              />
                            </div>
                          </div>
                        </PanelCard>
                      );
                    })}

                    {nextAvailableLevel && (
                      <button
                        type="button"
                        onClick={handleAddLevel}
                        className="font-ui font-semibold text-[14px] px-4 py-2.5 min-h-[42px] rounded-[6px] border border-dashed border-[#103B82] text-[#103B82] bg-transparent hover:bg-[#D4E2F7]/50 transition-colors"
                      >
                        + Add {nextAvailableLevel.label}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[
                      {
                        id: 'first',
                        title: 'First Semester',
                        state: singleFirst,
                        setter: setSingleFirst,
                      },
                      {
                        id: 'second',
                        title: 'Second Semester',
                        state: singleSecond,
                        setter: setSingleSecond,
                      },
                    ].map((sem) => (
                      <PanelCard
                        key={sem.id}
                        className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                      >
                        <div className="sm:col-span-4 font-heading font-bold text-[17px] text-[#071F49] pb-2">
                          {sem.title}
                        </div>
                        <div className="sm:col-span-4">
                          <label
                            htmlFor={`single-gpa-${sem.id}`}
                            className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1"
                          >
                            GPA (0.00 – {activeMaxScale.toFixed(2)})
                          </label>
                          <input
                            id={`single-gpa-${sem.id}`}
                            type="number"
                            min={0}
                            max={activeMaxScale}
                            step={0.01}
                            value={sem.state.gpa}
                            onChange={(e) => sem.setter({...sem.state, gpa: e.target.value})}
                            placeholder={`e.g. ${(activeMaxScale * 0.84).toFixed(2)}`}
                            className="unidel-input w-full font-ui text-[16px] tabular-nums px-3 py-2 min-h-[42px]"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label
                            htmlFor={`single-units-${sem.id}`}
                            className="block font-ui text-[14px] font-semibold text-[#0F172A] mb-1"
                          >
                            Credit Units (Optional)
                          </label>
                          <input
                            id={`single-units-${sem.id}`}
                            type="number"
                            min={1}
                            step={1}
                            value={sem.state.units}
                            onChange={(e) => sem.setter({...sem.state, units: e.target.value})}
                            placeholder="Optional (e.g. 22)"
                            className="unidel-input w-full font-ui text-[16px] tabular-nums px-3 py-2 min-h-[42px]"
                          />
                        </div>
                      </PanelCard>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="cta unidel-btn-gold w-full sm:w-auto font-ui text-[15px] px-6 py-3 min-h-[44px]"
                  >
                    {mode === 'sessions' ? 'Calculate Total CGPA' : 'Calculate Session GPA'}
                  </button>
                </div>
              </form>
            </Panel>
          </div>

          {/* Result & Assumption Notice */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#071F49] text-white rounded-[8px] p-6 space-y-4 border-t-2 border-[#C8962E]">
              <div>
                <div className="font-ui text-[14px] font-bold text-[#C8962E]">
                  {result ? result.label : 'Estimated Result'}
                </div>
                <div className="font-heading font-extrabold text-4xl sm:text-5xl text-white tabular-nums mt-2">
                  {result ? result.score.toFixed(2) : '—'}
                  <span className="text-lg font-normal text-[#E6EFFB] ml-1.5">
                    / {(result ? result.maxScale : activeMaxScale).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#103B82] space-y-1.5 font-ui text-[14px] text-[#E6EFFB]">
                {result ? (
                  <>
                    <div>
                      <strong>Entries Included:</strong> {result.count}{' '}
                      {mode === 'sessions' ? 'level(s)' : 'semester(s)'}
                    </div>
                    <div>
                      <strong>Weighting Applied:</strong>{' '}
                      {result.usedEqualWeighting
                        ? 'Equal weighting assumed (credit units left blank).'
                        : 'Credit-unit weighted calculation.'}
                    </div>
                  </>
                ) : (
                  <div>
                    Enter your GPAs on the left and press{' '}
                    <strong>{mode === 'sessions' ? 'Calculate Total CGPA' : 'Calculate Session GPA'}</strong>.
                  </div>
                )}
              </div>
            </div>

            <Panel contentClassName="p-4 font-ui text-[14px]">
              <div className="space-y-1">
                <div className="font-bold text-[#0F172A]">Planning Estimate Only</div>
                <p className="text-[#334155] leading-[1.6]">
                  Official cumulative standings, carryover recalculations, and degree classifications
                  are issued exclusively on your verified transcript via your Department, Senate,
                  and the Kofa portal (unidel.waeup.org).
                </p>
              </div>
            </Panel>
          </div>
        </div>
      </div>

      <NeedHelpBox
        officeName="Directorate of Academic Planning & Faculty Examination Officers"
        officeLocation={UNIVERSITY_CONTACT.mailingAddress}
        onNavigate={onNavigate}
      />
    </main>
  );
};
