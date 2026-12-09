import React from 'react';
import {SubmissionResponse} from '../services/submissionService';

interface ConfirmationBannerProps {
  result: SubmissionResponse | null;
  errorMsg: string;
  onReset?: () => void;
}

export const SubmissionStatusBanner: React.FC<ConfirmationBannerProps> = ({
  result,
  errorMsg,
  onReset,
}) => {
  if (errorMsg) {
    return (
      <div
        role="alert"
        className="bg-transparent border border-[#C62838] rounded-[8px] p-4 font-ui text-[14px] text-[#0F172A]"
      >
        <div className="font-bold text-[#C62838]">Please check your entry</div>
        <p className="mt-0.5 text-[#334155]">{errorMsg}</p>
      </div>
    );
  }

  if (!result?.submitted) return null;

  return (
    <div
      role="status"
      className="bg-transparent border border-[#103B82] rounded-[8px] p-5 space-y-2.5 font-ui text-[14px] text-[#0F172A]"
    >
      <div className="space-y-1 flex-1 min-w-0">
        <div className="font-heading font-bold text-[18px] text-[#071F49]">
          Submission Recorded
        </div>
        <p className="text-[#334155] leading-relaxed">{result.message}</p>
        <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px] text-[#334155]">
          <div>
            <strong className="text-[#0F172A]">Reference ID:</strong>{' '}
            <span className="font-semibold text-[#0F172A] tabular-nums">{result.referenceId}</span>
          </div>
          <div>
            <strong className="text-[#0F172A]">Assigned Office:</strong>{' '}
            <span className="font-semibold text-[#0F172A]">{result.routedTo}</span>
          </div>
          {result.worksheet && (
            <div className="sm:col-span-2">
              <strong className="text-[#0F172A]">Google Sheet Tab:</strong>{' '}
              <span className="font-semibold text-[#0F172A]">{result.worksheet}</span>
            </div>
          )}
          {result.attachmentAccepted && (
            <div className="sm:col-span-2">
              <strong className="text-[#0F172A]">Supporting File Verified:</strong>{' '}
              <span className="font-semibold text-[#0F172A]">{result.attachmentName}</span>
            </div>
          )}
        </div>
      </div>
      {onReset && (
        <div className="pt-1">
          <button
            type="button"
            onClick={onReset}
            className="font-ui text-[14px] px-3.5 py-2 unidel-btn-secondary"
          >
            Submit Another Entry
          </button>
        </div>
      )}
    </div>
  );
};

interface SecureFileUploadProps {
  id: string;
  label: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  helperText?: string;
}

export const SecureFileUpload: React.FC<SecureFileUploadProps> = ({
  id,
  label,
  file,
  onFileChange,
  helperText = 'Optional. Accepted formats: PDF, JPG, PNG, DOC, DOCX (max 2 MB). Stored restricted to authorised review staff.',
}) => {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block font-ui text-[14px] font-semibold text-[#0F172A]">
        {label}
      </label>
      <div className="border border-dashed border-[#103B82] bg-transparent rounded-[8px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          {file ? (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-ui text-[14px] font-semibold text-[#071F49] truncate max-w-xs">
                {file.name}
              </span>
              <span className="font-ui text-[14px] text-[#334155]">
                ({(file.size / 1024).toFixed(0)} KB)
              </span>
            </div>
          ) : (
            <span className="font-ui text-[14px] text-[#334155] block">
              Attach supporting document or evidence (optional)
            </span>
          )}
          <p className="font-ui text-[14px] text-[#334155] mt-0.5">{helperText}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label
            htmlFor={id}
            className="cursor-pointer font-ui font-semibold text-[14px] px-3.5 py-2 min-h-[40px] unidel-btn-secondary inline-flex items-center justify-center"
          >
            {file ? 'Replace File' : 'Choose File'}
          </label>
          {file && (
            <button
              type="button"
              onClick={() => onFileChange(null)}
              className="px-3 py-2 min-h-[40px] rounded-[6px] border border-[#C62838] bg-transparent text-[#C62838] hover:bg-[#C62838] hover:text-white text-[14px] font-semibold transition-colors"
              aria-label="Remove attached file"
            >
              Remove
            </button>
          )}
          <input
            id={id}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            className="sr-only"
            onChange={(e) => {
              const selected = e.target.files?.[0] || null;
              onFileChange(selected);
              e.target.value = '';
            }}
          />
        </div>
      </div>
    </div>
  );
};

interface PrivacyNoticeProps {
  text: string;
}

export const ConfidentialNotice: React.FC<PrivacyNoticeProps> = ({text}) => (
  <div className="bg-transparent border border-[#D4E2F7] rounded-[8px] p-3.5 font-ui text-[14px] text-[#334155]">
    <p className="leading-relaxed">
      <strong className="text-[#0F172A]">Confidential Handling: </strong>
      {text}
    </p>
  </div>
);
