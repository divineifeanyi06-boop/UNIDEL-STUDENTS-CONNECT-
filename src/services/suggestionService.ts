import {
  GOOGLE_APPS_SCRIPT_WEB_APP_URL,
  isGoogleAppsScriptConfigured,
} from '../config/googleSheetsConfig';

/**
 * Central Suggestion Submission Client
 *
 * Routes Quick Suggestion Box & Modal entries directly to the Google Apps Script
 * Web App when VITE_GOOGLE_APPS_SCRIPT_URL is configured, or falls back to
 * /api/suggestions on the Express backend.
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

export async function getSuggestionStatus(): Promise<{configured: boolean}> {
  if (isGoogleAppsScriptConfigured()) {
    return {configured: true};
  }
  try {
    const res = await fetch('/api/suggestions/status');
    const data = await res.json();
    return {configured: Boolean(data?.googleFormConfigured)};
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

  if (isGoogleAppsScriptConfigured()) {
    try {
      const res = await fetch(GOOGLE_APPS_SCRIPT_WEB_APP_URL, {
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

      return {
        delivered: true,
        referenceId: data.referenceId,
        message:
          data.message ||
          'Thank you. Your suggestion has been submitted to the UNIDEL portal sheet.',
      };
    } catch {
      return {
        delivered: false,
        error:
          'Could not connect to the suggestion submission endpoint. Your text has been preserved; please try again.',
      };
    }
  }

  try {
    const res = await fetch('/api/suggestions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(cleanedFields),
    });

    const data = await res.json();
    if (!res.ok || !data?.delivered) {
      return {
        delivered: false,
        error: data?.error || 'Suggestion submission is not yet connected.',
      };
    }

    return {
      delivered: true,
      referenceId: data?.referenceId,
      message: data?.message || 'Thank you. Your suggestion has been submitted successfully.',
    };
  } catch {
    return {
      delivered: false,
      error:
        'Network error while connecting to the suggestion service. Your text has been preserved; please try again.',
    };
  }
}
