/**
 * Central Google Sheets (Apps Script Web App) Configuration
 *
 * After deploying google-apps-script/Code.gs as a Web App ("Execute as: Me",
 * "Who has access: Anyone"), set VITE_GOOGLE_APPS_SCRIPT_URL in your environment
 * or paste your live https://script.google.com/macros/s/.../exec URL below.
 */
export const GOOGLE_APPS_SCRIPT_WEB_APP_URL = (
  import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || ''
).trim();

export function isGoogleAppsScriptConfigured(): boolean {
  if (!GOOGLE_APPS_SCRIPT_WEB_APP_URL) return false;
  try {
    const parsed = new URL(GOOGLE_APPS_SCRIPT_WEB_APP_URL);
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

export const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.doc',
  '.docx',
]);

export const MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024; // 2 MB
