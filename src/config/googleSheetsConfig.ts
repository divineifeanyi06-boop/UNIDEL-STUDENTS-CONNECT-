/**
 * Central Google Sheets (Google Apps Script Web App) Configuration
 *
 * SETUP INSTRUCTIONS:
 * 1. Deploy google-apps-script/Code.gs as a Web App ("Execute as: Me", "Who has access: Anyone").
 * 2. Copy the resulting Web App URL ending in "/exec"
 *    (e.g. "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec").
 * 3. Paste it as the fallback string below OR set VITE_GOOGLE_SCRIPT_URL in your environment.
 */
export const GOOGLE_SCRIPT_URL = (
  import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
  import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbx69TuEj7ImgGO-BArg7bWnkg-d18983siGtYs8m7rVz8uKIG1XZwp75hlxAf0pFc0X/exec'
).trim();

// Alias retained for internal module clarity
export const GOOGLE_APPS_SCRIPT_WEB_APP_URL = GOOGLE_SCRIPT_URL;

export function isGoogleScriptConfigured(): boolean {
  if (!GOOGLE_SCRIPT_URL) return false;
  try {
    const parsed = new URL(GOOGLE_SCRIPT_URL);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'script.google.com' &&
      parsed.pathname.includes('/macros/s/') &&
      parsed.pathname.endsWith('/exec')
    );
  } catch {
    return false;
  }
}

export const isGoogleAppsScriptConfigured = isGoogleScriptConfigured;

export const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.doc',
  '.docx',
]);

export const MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024; // 2 MB
