import React, {useEffect, useMemo, useRef, useState} from 'react';
import {X} from 'lucide-react';
import {DEPARTMENTS, FACULTIES} from '../data/universityData';
import {getSuggestionStatus, submitSuggestion} from '../services/suggestionService';

interface SuggestionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuggestionModal: React.FC<SuggestionModalProps> = ({isOpen, onClose}) => {
  const [name, setName] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      getSuggestionStatus().then((st) => setConfigured(st.configured));
      setTimeout(() => nameInputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filteredDepartments = useMemo(() => {
    if (!facultyId) return [];
    return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
  }, [facultyId]);

  if (!isOpen) return null;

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
        source: 'suggestion-modal',
      });

      if (!result.delivered) {
        setErrorMsg(result.error || 'Submission failed. Your entries have been preserved.');
        return;
      }

      setSuccessMsg(result.message || 'Thank you. Your proposal has been submitted.');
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
    <div
      className="fixed inset-0 z-50 bg-[#071F49]/75 flex items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-suggest-title"
      onClick={onClose}
    >
      <div
        className="w-full h-[100dvh] sm:h-auto sm:max-h-[92dvh] sm:max-w-xl bg-[#E6EFFB] sm:border sm:border-[#C9DBF5] rounded-none sm:rounded-[8px] shadow-xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#071F49] text-white px-5 py-4 flex items-start justify-between gap-4 shrink-0 border-b-[3px] border-[#C8962E]">
          <div>
            <h2 id="modal-suggest-title" className="font-heading font-bold text-xl text-white">
              Share Feedback or Suggestion
            </h2>
            <p className="font-ui text-[14px] text-[#E6EFFB] mt-0.5">
              Have a practical idea to improve UNIDEL student life or portal guidance? Send it below.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[6px] bg-transparent border border-[#C9DBF5]/40 text-white hover:border-[#C8962E] transition-colors shrink-0"
            aria-label="Close form"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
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

          {configured === false && (
            <div className="bg-transparent border border-[#D4E2F7] rounded-[6px] p-3.5 font-ui text-[14px] text-[#071F49]">
              Google Sheets Apps Script URL is not yet connected in this environment; configure{' '}
              <code className="font-semibold">GOOGLE_SCRIPT_URL</code> in{' '}
              <code className="font-semibold">src/config/googleSheetsConfig.ts</code> or use the
              Student Welfare &amp; Feedback Centre.
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="bg-transparent border border-[#C62838] rounded-[6px] p-3.5 font-ui text-[14px] text-[#0F172A]"
            >
              <strong className="text-[#C62838]">Notice: </strong>
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="bg-transparent border border-[#103B82] rounded-[6px] p-3.5 font-ui text-[14px] text-[#071F49] font-semibold"
            >
              {successMsg}
            </div>
          )}

          <div>
            <label htmlFor="modal-name" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
              Name <span className="text-[#C62838]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="modal-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full unidel-input font-ui text-[15px] px-3.5 py-2.5 min-h-[44px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="modal-faculty" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
                Faculty <span className="text-[#C62838]">*</span>
              </label>
              <select
                id="modal-faculty"
                value={facultyId}
                onChange={(e) => handleFacultyChange(e.target.value)}
                className="w-full unidel-input font-ui text-[15px] px-3.5 py-2.5 min-h-[44px]"
              >
                <option value="">Select Faculty</option>
                {FACULTIES.map((fac) => (
                  <option key={fac.id} value={fac.id}>
                    {fac.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="modal-dept" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
                Department <span className="text-[#C62838]">*</span>
              </label>
              <select
                id="modal-dept"
                value={departmentId}
                disabled={!facultyId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full unidel-input font-ui text-[15px] px-3.5 py-2.5 min-h-[44px] disabled:bg-[#E6EFFB] disabled:text-[#334155]"
              >
                <option value="">
                  {facultyId ? 'Select Department' : 'Select Faculty First'}
                </option>
                {filteredDepartments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="modal-suggestion" className="block font-ui text-[14px] font-bold text-[#0F172A] mb-1.5">
              Your Suggestion <span className="text-[#C62838]">*</span>
            </label>
            <textarea
              id="modal-suggestion"
              rows={5}
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              placeholder="Write your suggestion clearly..."
              className="w-full unidel-input font-ui text-[15px] px-3.5 py-2.5"
            />
          </div>

          <p className="font-ui text-[14px] text-[#334155] leading-relaxed bg-transparent border border-[#D4E2F7] rounded-[6px] p-3">
            Your message is routed to authorised UNIDEL student support staff and reviewed respectfully.
          </p>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-[#C9DBF5]">
            <button
              type="button"
              onClick={onClose}
              className="font-ui text-[14px] px-4 py-2.5 min-h-[44px] unidel-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className={`cta ${submitting ? 'is-loading' : ''} font-ui text-[14.5px] px-6 py-2.5 min-h-[44px] unidel-btn-gold inline-flex items-center justify-center`}
            >
              {submitting ? 'Sending...' : 'Send Suggestion'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
