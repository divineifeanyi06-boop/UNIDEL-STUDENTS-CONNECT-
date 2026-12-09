import {
  GOOGLE_SCRIPT_URL,
  isGoogleScriptConfigured,
} from '../config/googleSheetsConfig';

/**
 * Central Suggestion Submission Client
 *
 * Routes Quick Suggestion Box & Modal entries directly to Google Sheets via
 * GOOGLE_SCRIPT_URL when configured, or proxies through /api/suggestions.
 */

export interface SuggestionSubmissionPayload {
  name: string;
  faculty: string;
  department: string;
  suggestion: string;
  source?: string;
}

export interface SuggestionSubmissionResult {
  delivered: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
}

const DUPLICATE_COOLDOWN_MS = 60_000;
const inFlightSuggestions = new Set<string>();
const recentSuggestions = new Map<string, number>();

export async function getSuggestionStatus(): Promise<{configured: boolean}> {
  if (isGoogleScriptConfigured()) {
    return {configured: true};
  }
  try {
    const res = await fetch('/api/suggestions/status');
    const data = await res.json();
    return {configured: Boolean(data?.appsScriptConfigured || data?.googleFormConfigured)};
  } catch {
    return {configured: false};
  }
}

export async function submitSuggestion(
  payload: SuggestionSubmissionPayload
): Promise<SuggestionSubmissionResult> {
  const cleanedFields = {
    name: payload.name.trim(),
    faculty: payload.faculty.trim(),
    department: payload.department.trim(),
    suggestion: payload.suggestion.trim(),
    source: (payload.source || 'quick-suggestion-box').trim(),
  };

  const fingerprint = `${cleanedFields.name.toLowerCase()}|${cleanedFields.faculty}|${cleanedFields.department}|${cleanedFields.suggestion.toLowerCase()}`;

  if (inFlightSuggestions.has(fingerprint)) {
    return {
      delivered: false,
      error: 'Your suggestion is already being sent. Please wait a moment.',
    };
  }

  const lastSent = recentSuggestions.get(fingerprint);
  if (lastSent && Date.now() - lastSent < DUPLICATE_COOLDOWN_MS) {
    return {
      delivered: false,
      error:
        'A matching suggestion was just recorded. Please wait 60 seconds before sending the same entry again.',
    };
  }

  inFlightSuggestions.add(fingerprint);

  try {
    if (isGoogleScriptConfigured()) {
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {'Content-Type': 'text/plain;charset=utf-8'},
        redirect: 'follow',
        body: JSON.stringify({
          submissionType: 'suggestion-box',
          fields: cleanedFields,
        }),
      });

      const rawText = await res.text();
      let data: {
        submitted?: boolean;
        delivered?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };
      try {
        data = JSON.parse(rawText);
      } catch {
        return {
          delivered: false,
          error:
            'The Google Sheets endpoint returned an unexpected response. Verify deployment permissions and try again.',
        };
      }

      if (!res.ok || (!data.delivered && !data.submitted)) {
        return {
          delivered: false,
          error: data.error || 'Could not record your suggestion in Google Sheets.',
        };
      }

      recentSuggestions.set(fingerprint, Date.now());
      return {
        delivered: true,
        referenceId: data.referenceId,
        message:
          data.message ||
          'Thank you. Your suggestion has been saved to the UNIDEL Google Sheet.',
      };
    }

    const res = await fetch('/api/suggestions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(cleanedFields),
    });

    const data = await res.json();
    if (!res.ok || !data?.delivered) {
      return {
        delivered: false,
        error:
          data?.error ||
          'Google Sheets connection is not configured yet. Deploy google-apps-script/Code.gs and paste your /exec URL into GOOGLE_SCRIPT_URL.',
      };
    }

    recentSuggestions.set(fingerprint, Date.now());
    return {
      delivered: true,
      referenceId: data?.referenceId,
      message:
        data?.message || 'Thank you. Your suggestion has been saved to Google Sheets.',
    };
  } catch {
    return {
      delivered: false,
      error:
        'Network error while connecting to the Google Sheets endpoint. Your text has been preserved; please try again.',
    };
  } finally {
    inFlightSuggestions.delete(fingerprint);
  }
}
