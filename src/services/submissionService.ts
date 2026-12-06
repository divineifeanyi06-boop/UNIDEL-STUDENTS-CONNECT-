import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  GOOGLE_APPS_SCRIPT_WEB_APP_URL,
  MAX_ATTACHMENT_BYTES,
  isGoogleAppsScriptConfigured,
} from '../config/googleSheetsConfig';

export type SubmissionType =
  | 'sug-contact'
  | 'sports-registration'
  | 'association-membership'
  | 'club-enquiry'
  | 'innovation-idea'
  | 'welfare-feedback'
  | 'achievement-nomination';

export interface SubmissionResponse {
  submitted: boolean;
  referenceId?: string;
  routedTo?: string;
  worksheet?: string;
  submittedAt?: string;
  forwardedExternally?: boolean;
  attachmentAccepted?: boolean;
  attachmentName?: string;
  message?: string;
  error?: string;
}

function validateAttachment(file?: File | null): string | null {
  if (!file) return null;
  const dotIdx = file.name.lastIndexOf('.');
  const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : '';
  if (!ALLOWED_ATTACHMENT_EXTENSIONS.has(ext)) {
    return 'Only PDF, JPG, PNG, DOC, or DOCX files are permitted.';
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return 'Attached file exceeds the 2 MB maximum size limit.';
  }
  return null;
}

function sanitizeSubmissionFields(
  submissionType: SubmissionType,
  rawFields: Record<string, string>
): Record<string, string> {
  const clean: Record<string, string> = {};
  for (const [key, value] of Object.entries(rawFields)) {
    if (value !== undefined && value !== null) {
      clean[key] = String(value).trim();
    }
  }

  if (submissionType === 'welfare-feedback' && clean.anonymous === 'true') {
    clean.studentName = 'Anonymous';
    clean.matricNumber = '';
    clean.preferredContactMethod = 'Anonymous Submission';
    clean.contactDetail = '';
  }

  return clean;
}

export async function submitInstitutionalForm(
  submissionType: SubmissionType,
  fields: Record<string, string>,
  attachment?: File | null
): Promise<SubmissionResponse> {
  const fileError = validateAttachment(attachment);
  if (fileError) {
    return {
      submitted: false,
      error: fileError,
    };
  }

  const normalizedFields = sanitizeSubmissionFields(submissionType, fields);

  if (isGoogleAppsScriptConfigured()) {
    try {
      const res = await fetch(GOOGLE_APPS_SCRIPT_WEB_APP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        redirect: 'follow',
        body: JSON.stringify({
          submissionType,
          fields: normalizedFields,
          attachmentMeta: attachment
            ? {
                fileName: attachment.name,
                mimeType: attachment.type || 'application/octet-stream',
                sizeBytes: attachment.size,
              }
            : null,
        }),
      });

      const rawText = await res.text();
      let data: SubmissionResponse;
      try {
        data = JSON.parse(rawText) as SubmissionResponse;
      } catch {
        return {
          submitted: false,
          error:
            'The Google Sheets Web App endpoint returned an unexpected response. Verify that Code.gs is deployed with "Execute as: Me" and "Who has access: Anyone".',
        };
      }

      if (!res.ok || !data.submitted) {
        return {
          submitted: false,
          error:
            data.error ||
            'Unable to record submission in Google Sheets. Your entries have been preserved; please try again.',
        };
      }

      return data;
    } catch {
      return {
        submitted: false,
        error:
          'Could not connect to the Google Sheets intake service. Your entries have been kept intact—please check your connection and try again.',
      };
    }
  }

  const formData = new FormData();
  formData.append('submissionType', submissionType);

  for (const [key, value] of Object.entries(normalizedFields)) {
    formData.append(key, value);
  }

  if (attachment) {
    formData.append('attachment', attachment);
  }

  try {
    const res = await fetch('/api/submissions', {
      method: 'POST',
      body: formData,
    });

    const data = (await res.json()) as SubmissionResponse;
    if (!res.ok && !data.error) {
      return {
        submitted: false,
        error: 'Unable to record submission at this time. Please check your entries and try again.',
      };
    }
    return data;
  } catch {
    return {
      submitted: false,
      error:
        'Could not reach the submission service. Your entries have been kept intact; please try again.',
    };
  }
}
