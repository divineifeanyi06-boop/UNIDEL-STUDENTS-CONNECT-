import React, {useMemo, useState} from 'react';
import {DEPARTMENTS, FACULTIES} from '../data/universityData';
import {submitSuggestion} from '../services/suggestionService';

interface SuggestionBoxProps {
  onOpenModal?: () => void;
  title?: string;
}

export const SuggestionBox: React.FC<SuggestionBoxProps> = ({
  onOpenModal,
  title = 'Quick Suggestion Box',
}) => {
  const [name, setName] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  const handleFacultyChange = (nextFacId: string) => {
    setFacultyId(nextFacId);
    setDepartmentId('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSuccessMsg('');

    if (honeypot.trim().length > 0) {
      return;
    }

    const selectedFaculty = FACULTIES.find((f) => f.id === facultyId)?.name || '';
    const selectedDepartment = DEPARTMENTS.find((d) => d.id === departmentId)?.name || '';

    if (!name.trim()) {
      setErrorMsg('Please enter your Name.');
      return;
    }
    if (!selectedFaculty) {
      setErrorMsg('Please select your Faculty.');
      return;
    }
    if (!selectedDepartment) {
      setErrorMsg('Please select your Department.');
      return;
    }
    if (suggestion.trim().length < 5) {
      setErrorMsg('Please enter your suggestion (at least 5 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitSuggestion({
        name,
        faculty: selectedFaculty,
        department: selectedDepartment,
        suggestion,
        source: 'quick-suggestion-box',
      });

      if (!result.delivered) {
        setErrorMsg(
          result.error ||
            'Suggestion could not be delivered right now. Your entries have been preserved.'
        );
        return;
      }

      setSuccessMsg(result.message || 'Thank you. Your suggestion has been submitted.');
      setName('');
      setFacultyId('');
      setDepartmentId('');
      setSuggestion('');
    } catch {
      setErrorMsg(
        'Network error while connecting to the suggestion submission endpoint. Your entries have been preserved.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="suggestion-box-section"
      className="relative overflow-hidden bg-transparent border border-[#C9DBF5] rounded-[8px]"
      aria-labelledby="home-suggestion-box-title"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[5px] bg-[#C8962E]" />
      <div className="pl-[5px]">
        <div className="bg-[#071F49] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#C8962E]">
          <h2 id="home-suggestion-box-title" className="font-heading font-bold text-base sm:text-lg text-white">
            {title}
          </h2>

          <div className="flex items-center gap-3">
            <span className="font-ui text-[14px] text-[#E6EFFB] hidden sm:inline">
              Share practical ideas for UNIDEL campus life.
            </span>
            {onOpenModal && (
              <button
                type="button"
                onClick={onOpenModal}
                className="font-ui text-[14px] px-3 py-1.5 min-h-[38px] unidel-btn-secondary-dark"
              >
                Open Full Form
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 bg-transparent space-y-2.5">
          <input
            type="text"
            name="_gotcha"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
            <div className="md:col-span-2">
              <label htmlFor="inline-sb-name" className="sr-only">
                Full Name
              </label>
              <input
                id="inline-sb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full h-full min-h-[44px] unidel-input px-3 py-2 font-ui text-[14px]"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="inline-sb-faculty" className="sr-only">
                Faculty
              </label>
              <select
                id="inline-sb-faculty"
                value={facultyId}
                onChange={(e) => handleFacultyChange(e.target.value)}
                className="w-full h-full min-h-[44px] unidel-input px-2.5 py-2 font-ui text-[14px]"
              >
                <option value="">Faculty</option>
                {FACULTIES.map((fac) => (
                  <option key={fac.id} value={fac.id}>
                    {fac.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="inline-sb-dept" className="sr-only">
                Department
              </label>
              <select
                id="inline-sb-dept"
                value={departmentId}
                disabled={!facultyId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full h-full min-h-[44px] unidel-input px-2.5 py-2 font-ui text-[14px] disabled:bg-[#E6EFFB] disabled:text-[#334155]"
              >
                <option value="">Department</option>
                {filteredDepartments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label htmlFor="inline-sb-text" className="sr-only">
                Your Suggestion
              </label>
              <input
                id="inline-sb-text"
                type="text"
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="Your Suggestion..."
                className="w-full h-full min-h-[44px] unidel-input px-3 py-2 font-ui text-[14px]"
              />
            </div>

            <div className="md:col-span-1 flex">
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className={`cta ${submitting ? 'is-loading' : ''} w-full font-ui text-[14px] px-3 py-2 min-h-[44px] unidel-btn-gold inline-flex items-center justify-center whitespace-nowrap`}
              >
                <span>{submitting ? 'Sending...' : 'Send'}</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="bg-transparent border border-[#C62838] rounded-[6px] px-3 py-2 font-ui text-[14px] text-[#0F172A]"
            >
              <strong className="text-[#C62838]">Notice: </strong>
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="bg-transparent border border-[#103B82] rounded-[6px] px-3 py-2 font-ui text-[14px] text-[#071F49] font-semibold"
            >
              {successMsg}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
