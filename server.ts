import express, {NextFunction, Request, Response} from 'express';
import crypto from 'crypto';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import multer from 'multer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

/**
 * Optional server-side Google Apps Script Web App (/exec) URL.
 * Google Sheets (via Code.gs) is the sole database and data-storage solution.
 */
const GOOGLE_SCRIPT_URL = (
  process.env.GOOGLE_SCRIPT_URL ||
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbx69TuEj7ImgGO-BArg7bWnkg-d18983siGtYs8m7rVz8uKIG1XZwp75hlxAf0pFc0X/exec'
).trim();

interface SuggestionPayload {
  name: string;
  faculty: string;
  department: string;
  suggestion: string;
  source?: string;
  _gotcha?: string;
}

type SubmissionType =
  | 'sug-contact'
  | 'general-enquiry'
  | 'sports-registration'
  | 'association-membership'
  | 'club-enquiry'
  | 'innovation-idea'
  | 'welfare-feedback'
  | 'achievement-nomination';

const ALLOWED_UPLOAD_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const ALLOWED_UPLOAD_EXTS = new Set(['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx']);

const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB strict limit
    files: 1,
    fields: 20,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_UPLOAD_MIMES.has(file.mimetype) || !ALLOWED_UPLOAD_EXTS.has(ext)) {
      cb(
        new Error(
          'Only PDF, JPG, PNG, DOC, or DOCX files up to 2 MB are permitted for security reasons.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

function verifyMagicBytes(buffer: Buffer, mimetype: string): boolean {
  if (buffer.length < 4) return false;
  if (mimetype === 'application/pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (mimetype === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimetype === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimetype === 'application/msword') {
    return buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0;
  }
  if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return buffer[0] === 0x50 && buffer[1] === 0x4b;
  }
  return false;
}

function isAllowedAppsScriptUrl(urlString: string): boolean {
  if (!urlString) return false;
  try {
    const parsed = new URL(urlString);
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

function cleanText(val: unknown, maxLen = 1500): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function validateSubmissionFields(
  type: SubmissionType,
  rawBody: Record<string, unknown>
): {valid: boolean; error?: string; fields: Record<string, string>} {
  const fields: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawBody)) {
    if (typeof v === 'string') {
      fields[k] = cleanText(
        v,
        k === 'details' || k === 'experience' || k === 'additionalInfo' ? 2500 : 250
      );
    }
  }

  const requireField = (key: string, label: string, minLen = 2): string | null => {
    if (!fields[key] || fields[key].length < minLen) {
      return `Please complete the required "${label}" field.`;
    }
    return null;
  };

  switch (type) {
    case 'sug-contact': {
      const err =
        requireField('recipientOffice', 'Student Government Office') ||
        requireField('studentName', 'Student Name') ||
        requireField('faculty', 'Faculty') ||
        requireField('department', 'Department') ||
        requireField('category', 'Message Category') ||
        requireField('details', 'Message Details', 10);
      if (err) return {valid: false, error: err, fields};
      return {valid: true, fields};
    }
    case 'general-enquiry': {
      const email = fields.email || fields.contactInfo || '';
      if (!email || !email.includes('@')) {
        return {valid: false, error: 'Please enter a valid email address.', fields};
      }
      const err = requireField('details', 'Details', 4);
      if (err) return {valid: false, error: err, fields};
      return {valid: true, fields};
    }
    case 'sports-registration': {
      const err =
        requireField('sport', 'Preferred Sport') ||
        requireField('fullName', 'Full Name') ||
        requireField('matricNumber', 'Matriculation Number', 4) ||
        requireField('gender', 'Gender', 1) ||
        requireField('faculty', 'Faculty') ||
        requireField('phone', 'Contact Information', 5);
      if (err) return {valid: false, error: err, fields};
      if (fields.consent !== 'true') {
        return {
          valid: false,
          error: 'Please tick the consent statement to confirm your registration.',
          fields,
        };
      }
      return {valid: true, fields};
    }
    case 'association-membership': {
      const err =
        requireField('associationName', 'Association') ||
        requireField('studentName', 'Full Name') ||
        requireField('faculty', 'Faculty') ||
        requireField('contactInfo', 'Email or Contact Detail', 5);
      if (err) return {valid: false, error: err, fields};
      return {valid: true, fields};
    }
    case 'club-enquiry': {
      const err =
        requireField('clubCategory', 'Club or Society Area') ||
        requireField('studentName', 'Full Name') ||
        requireField('faculty', 'Faculty') ||
        requireField('details', 'Interest / Enquiry Details', 8);
      if (err) return {valid: false, error: err, fields};
      return {valid: true, fields};
    }
    case 'innovation-idea': {
      const err =
        requireField('studentName', 'Student Name') ||
        requireField('faculty', 'Faculty') ||
        requireField('ideaTitle', 'Project / Idea Title', 4) ||
        requireField('category', 'Category') ||
        requireField('details', 'Detailed Description', 15);
      if (err) return {valid: false, error: err, fields};
      return {valid: true, fields};
    }
    case 'welfare-feedback': {
      const isAnonymous = fields.anonymous === 'true';
      if (isAnonymous) {
        fields.studentName = 'Anonymous';
        fields.matricNumber = '';
        fields.preferredContactMethod = 'Anonymous Submission';
        fields.contactDetail = '';
      }
      const err =
        requireField('category', 'Category') ||
        requireField('details', 'Description', 10);
      if (err) return {valid: false, error: err, fields};
      if (!isAnonymous && !fields.studentName && !fields.contactDetail) {
        return {
          valid: false,
          error: 'Please provide your name/contact details or choose the anonymous reporting option.',
          fields,
        };
      }
      return {valid: true, fields};
    }
    case 'achievement-nomination': {
      const err =
        requireField('studentName', 'Student / Nominee Name') ||
        requireField('category', 'Achievement Category') ||
        requireField('achievementTitle', 'Achievement Title', 4) ||
        requireField('faculty', 'Faculty') ||
        requireField('details', 'Verification Details', 12);
      if (err) return {valid: false, error: err, fields};
      return {valid: true, fields};
    }
  }
}

async function postToGoogleAppsScript(payload: Record<string, unknown>) {
  const scriptRes = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    headers: {'Content-Type': 'text/plain;charset=utf-8'},
    redirect: 'follow',
    body: JSON.stringify(payload),
  });

  const rawText = await scriptRes.text();
  let parsed: {
    submitted?: boolean;
    delivered?: boolean;
    referenceId?: string;
    routedTo?: string;
    worksheet?: string;
    submittedAt?: string;
    attachmentAccepted?: boolean;
    attachmentName?: string;
    message?: string;
    error?: string;
  };
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error(
      'Google Apps Script returned an unexpected non-JSON response. Verify Web App deployment permissions ("Execute as: Me", "Who has access: Anyone").'
    );
  }

  return {ok: scriptRes.ok, data: parsed};
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({limit: '3mb'}));

  app.get('/api/suggestions/status', (_req, res) => {
    const appsScriptConfigured = isAllowedAppsScriptUrl(GOOGLE_SCRIPT_URL);
    res.json({
      googleFormConfigured: appsScriptConfigured,
      appsScriptConfigured,
      mode: appsScriptConfigured ? 'google-sheets-connected' : 'unavailable-until-configured',
    });
  });

  app.post('/api/suggestions', async (req, res) => {
    const body = req.body as Partial<SuggestionPayload>;
    if (body._gotcha && String(body._gotcha).trim().length > 0) {
      res.status(400).json({delivered: false, error: 'Automated submission rejected.'});
      return;
    }

    const required: (keyof SuggestionPayload)[] = ['name', 'faculty', 'department', 'suggestion'];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim().length === 0) {
        res.status(400).json({
          delivered: false,
          error: `Please complete the required "${field}" field before sending.`,
        });
        return;
      }
    }

    if (!isAllowedAppsScriptUrl(GOOGLE_SCRIPT_URL)) {
      res.status(503).json({
        delivered: false,
        unavailable: true,
        error:
          'Google Sheets connection is not configured yet. Deploy google-apps-script/Code.gs and paste the /exec URL into GOOGLE_SCRIPT_URL.',
      });
      return;
    }

    try {
      const {ok, data} = await postToGoogleAppsScript({
        submissionType: 'suggestion-box',
        fields: {
          name: cleanText(body.name, 250),
          faculty: cleanText(body.faculty, 250),
          department: cleanText(body.department, 250),
          suggestion: cleanText(body.suggestion, 2500),
          source: cleanText(body.source || 'quick-suggestion-box', 120),
        },
      });

      if (!ok || (!data.delivered && !data.submitted)) {
        res.status(502).json({
          delivered: false,
          error: data.error || 'Could not record suggestion in Google Sheets.',
        });
        return;
      }

      res.json({
        delivered: true,
        referenceId: data.referenceId,
        submittedAt: data.submittedAt || new Date().toISOString(),
        message:
          data.message || 'Thank you. Your suggestion has been saved to Google Sheets.',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      res.status(502).json({
        delivered: false,
        error: `Could not deliver suggestion to Google Sheets (${msg}).`,
      });
    }
  });

  // Unified confidential Google Sheets forwarding endpoint for all portal forms
  app.post(
    '/api/submissions',
    (req: Request, res: Response, next: NextFunction) => {
      uploadMiddleware.single('attachment')(req, res, (err: unknown) => {
        if (err) {
          const message =
            err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE'
              ? 'Attached file exceeds the 2 MB maximum limit.'
              : err instanceof Error
              ? err.message
              : 'Invalid file upload.';
          res.status(400).json({submitted: false, error: message});
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      const rawBody = (req.body || {}) as Record<string, unknown>;
      if (typeof rawBody._gotcha === 'string' && rawBody._gotcha.trim().length > 0) {
        res.status(400).json({submitted: false, error: 'Automated submission rejected.'});
        return;
      }

      const submissionType = cleanText(rawBody.submissionType, 40) as SubmissionType;
      const validTypes: SubmissionType[] = [
        'sug-contact',
        'general-enquiry',
        'sports-registration',
        'association-membership',
        'club-enquiry',
        'innovation-idea',
        'welfare-feedback',
        'achievement-nomination',
      ];

      if (!validTypes.includes(submissionType)) {
        res.status(400).json({
          submitted: false,
          error: 'Invalid submission category specified.',
        });
        return;
      }

      const validation = validateSubmissionFields(submissionType, rawBody);
      if (!validation.valid) {
        res.status(400).json({
          submitted: false,
          error: validation.error,
        });
        return;
      }

      let attachmentMeta:
        | {
            fileName: string;
            mimeType: string;
            sizeBytes: number;
            base64Data: string;
          }
        | undefined;

      if (req.file) {
        if (!verifyMagicBytes(req.file.buffer, req.file.mimetype)) {
          res.status(400).json({
            submitted: false,
            error:
              'The uploaded file content does not match its declared PDF, image, or Word document format.',
          });
          return;
        }
        const safeExt = path.extname(req.file.originalname || '').toLowerCase();
        const sha256 = crypto.createHash('sha256').update(req.file.buffer).digest('hex');
        attachmentMeta = {
          fileName: `upload-${sha256.slice(0, 12)}${safeExt}`,
          mimeType: req.file.mimetype,
          sizeBytes: req.file.size,
          base64Data: req.file.buffer.toString('base64'),
        };
      }

      if (!isAllowedAppsScriptUrl(GOOGLE_SCRIPT_URL)) {
        res.status(503).json({
          submitted: false,
          error:
            'Google Sheets connection is not configured yet. Deploy google-apps-script/Code.gs and paste your /exec URL into GOOGLE_SCRIPT_URL.',
        });
        return;
      }

      try {
        const {ok, data} = await postToGoogleAppsScript({
          submissionType,
          fields: validation.fields,
          attachmentMeta: attachmentMeta || null,
        });

        if (!ok || !data.submitted) {
          res.status(502).json({
            submitted: false,
            error: data.error || 'Could not record submission in Google Sheets.',
          });
          return;
        }

        res.status(201).json({
          submitted: true,
          referenceId: data.referenceId,
          routedTo: data.routedTo,
          worksheet: data.worksheet,
          submittedAt: data.submittedAt || new Date().toISOString(),
          forwardedExternally: true,
          attachmentAccepted: Boolean(data.attachmentAccepted),
          attachmentName: data.attachmentName,
          message:
            data.message ||
            `Submission saved to Google Sheets (Ref: ${data.referenceId}).`,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Network error';
        res.status(502).json({
          submitted: false,
          error: `Unable to save submission to Google Sheets (${msg}).`,
        });
      }
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UNIDEL Student Information & Engagement Portal running on http://localhost:${PORT}`);
  });
}

createServer();
