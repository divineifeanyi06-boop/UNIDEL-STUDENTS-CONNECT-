import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  GOOGLE_SCRIPT_URL,
  MAX_ATTACHMENT_BYTES,
  isGoogleScriptConfigured,
} from '../config/googleSheetsConfig';

export type SubmissionType =
  | 'sug-contact'
  | 'general-enquiry'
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

const DUPLICATE_COOLDOWN_MS = 60_000;
const inFlightSubmissions = new Set<string>();
const recentSubmissions = new Map<string, number>();

function buildSubmissionFingerprint(
  submissionType: SubmissionType,
  fields: Record<string, string>,
  attachment?: File | null
): string {
  const sortedEntries = Object.keys(fields)
    .sort()
    .map((k) => [k, fields[k]]);
  const fileKey = attachment ? `${attachment.name}:${attachment.size}` : '';
  return `${submissionType}|${JSON.stringify(sortedEntries)}|${fileKey}`;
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

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(new Error('Unable to read attached file.'));
    reader.readAsDataURL(file);
  });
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
  const fingerprint = buildSubmissionFingerprint(submissionType, normalizedFields, attachment);

  if (inFlightSubmissions.has(fingerprint)) {
    return {
      submitted: false,
      error: 'Your submission is already being processed. Please wait a moment.',
    };
  }

  const lastSubmittedAt = recentSubmissions.get(fingerprint);
  if (lastSubmittedAt && Date.now() - lastSubmittedAt < DUPLICATE_COOLDOWN_MS) {
    return {
      submitted: false,
      error:
        'A matching submission was just recorded. Please wait 60 seconds before submitting the same entry again.',
    };
  }

  inFlightSubmissions.add(fingerprint);

  try {
    if (isGoogleScriptConfigured()) {
      let base64Data: string | undefined;
      if (attachment) {
        try {
          base64Data = await readFileAsBase64(attachment);
        } catch {
          return {
            submitted: false,
            error: 'Could not read the attached file. Please select the file again.',
          };
        }
      }

      const res = await fetch(GOOGLE_SCRIPT_URL, {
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
                base64Data,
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

      recentSubmissions.set(fingerprint, Date.now());
      return data;
    }

    const formData = new FormData();
    formData.append('submissionType', submissionType);
    for (const [key, value] of Object.entries(normalizedFields)) {
      formData.append(key, value);
    }
    if (attachment) {
      formData.append('attachment', attachment);
    }

    const res = await fetch('/api/submissions', {
      method: 'POST',
      body: formData,
    });

    const data = (await res.json()) as SubmissionResponse;
    if (!res.ok || !data.submitted) {
      return {
        submitted: false,
        error:
          data.error ||
          'Google Sheets connection is not configured yet. Deploy google-apps-script/Code.gs and paste your /exec URL into GOOGLE_SCRIPT_URL.',
      };
    }

    recentSubmissions.set(fingerprint, Date.now());
    return data;
  } catch {
    return {
      submitted: false,
      error:
        'Could not connect to the Google Sheets intake service. Your entries have been kept intact—please check your connection and try again.',
    };
  } finally {
    inFlightSubmissions.delete(fingerprint);
  }
}
