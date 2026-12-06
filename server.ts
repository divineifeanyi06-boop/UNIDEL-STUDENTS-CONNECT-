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

export const GOOGLE_FORM_URL = (process.env.GOOGLE_FORM_URL || '').trim();
const GOOGLE_APPS_SCRIPT_URL = (process.env.GOOGLE_APPS_SCRIPT_URL || '').trim();
const INSTITUTIONAL_INTAKE_WEBHOOK_URL = (
  process.env.INSTITUTIONAL_INTAKE_WEBHOOK_URL || ''
).trim();

const GOOGLE_FORM_ENTRY_MAP: Record<string, string> = (() => {
  try {
    return process.env.GOOGLE_FORM_ENTRY_MAP
      ? (JSON.parse(process.env.GOOGLE_FORM_ENTRY_MAP) as Record<string, string>)
      : {
          name: 'entry.name',
          faculty: 'entry.faculty',
          department: 'entry.department',
          suggestion: 'entry.suggestion',
        };
  } catch {
    return {};
  }
})();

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
  | 'sports-registration'
  | 'association-membership'
  | 'club-enquiry'
  | 'innovation-idea'
  | 'welfare-feedback'
  | 'achievement-nomination';

interface StoredSubmission {
  referenceId: string;
  submissionType: SubmissionType;
  routedTo: string;
  submittedAt: string;
  fields: Record<string, string>;
  attachmentMeta?: {
    safeName: string;
    mimeType: string;
    sizeBytes: number;
    sha256: string;
  };
}

// Bounded confidential in-memory staging queue — never exposed via any public GET endpoint
const PRIVATE_INTAKE_QUEUE: StoredSubmission[] = [];
const MAX_QUEUE_SIZE = 500;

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

function isAllowedGoogleFormUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'docs.google.com' &&
      parsed.pathname.includes('/forms/') &&
      parsed.pathname.endsWith('/formResponse')
    );
  } catch {
    return false;
  }
}

function isAllowedAppsScriptUrl(urlString: string): boolean {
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

function isAllowedWebhookUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.endsWith('.local') ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function cleanText(val: unknown, maxLen = 1500): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function getRoutingOffice(type: SubmissionType, fields: Record<string, string>): string {
  switch (type) {
    case 'sug-contact':
      return fields.recipientOffice || 'Student Union Government Secretariat (UNIDEL)';
    case 'sports-registration':
      return `UNIDEL Sports Desk & Faculty Sports Coordinator (${fields.sport || 'Sports'})`;
    case 'association-membership':
      return `Student Affairs Associations Desk — ${fields.associationName || 'Cultural Association'}`;
    case 'club-enquiry':
      return `Student Affairs Clubs Desk — ${fields.clubCategory || 'Clubs & Societies'}`;
    case 'innovation-idea':
      return 'UNIDEL Student Innovation & Achievement Review Desk';
    case 'welfare-feedback':
      return fields.category === 'Bullying or harassment' || fields.category === 'Discrimination'
        ? 'Student Affairs Division & Welfare Review Panel (Restricted Access)'
        : 'Student Affairs Division — UNIDEL Student Welfare & Feedback Desk';
    case 'achievement-nomination':
      return 'Student Affairs & Directorate of Academic Affairs Verification Desk';
  }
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

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({limit: '1mb'}));

  app.get('/api/suggestions/status', (_req, res) => {
    const appsScriptConfigured = isAllowedAppsScriptUrl(GOOGLE_APPS_SCRIPT_URL);
    const googleFormConfigured = isAllowedGoogleFormUrl(GOOGLE_FORM_URL);
    const configured = appsScriptConfigured || googleFormConfigured;
    res.json({
      googleFormConfigured: configured,
      appsScriptConfigured,
      mode: appsScriptConfigured
        ? 'google-sheets-connected'
        : googleFormConfigured
        ? 'google-forms-connected'
        : 'unavailable-until-configured',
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

    if (isAllowedAppsScriptUrl(GOOGLE_APPS_SCRIPT_URL)) {
      try {
        const scriptRes = await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: 'POST',
          headers: {'Content-Type': 'text/plain;charset=utf-8'},
          redirect: 'follow',
          body: JSON.stringify({
            submissionType: 'suggestion-box',
            fields: {
              name: cleanText(body.name, 250),
              faculty: cleanText(body.faculty, 250),
              department: cleanText(body.department, 250),
              suggestion: cleanText(body.suggestion, 2500),
              source: cleanText(body.source || 'quick-suggestion-box', 120),
            },
          }),
        });
        const scriptData = (await scriptRes.json()) as {
          submitted?: boolean;
          delivered?: boolean;
          referenceId?: string;
          message?: string;
          error?: string;
        };
        if (!scriptRes.ok || (!scriptData.delivered && !scriptData.submitted)) {
          res.status(502).json({
            delivered: false,
            error: scriptData.error || 'Could not deliver suggestion to Google Sheets.',
          });
          return;
        }
        res.json({
          delivered: true,
          referenceId: scriptData.referenceId,
          submittedAt: new Date().toISOString(),
          message:
            scriptData.message || 'Thank you. Your suggestion has been submitted successfully.',
        });
        return;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Network error';
        res.status(502).json({
          delivered: false,
          error: `Could not deliver suggestion to Google Sheets (${msg}).`,
        });
        return;
      }
    }

    const targetUrl = GOOGLE_FORM_URL;

    if (!targetUrl) {
      res.status(503).json({
        delivered: false,
        unavailable: true,
        error: 'Suggestion submission is not yet connected.',
      });
      return;
    }

    if (!isAllowedGoogleFormUrl(targetUrl)) {
      res.status(400).json({
        delivered: false,
        error:
          'Invalid GOOGLE_FORM_URL. Only official https://docs.google.com/forms/.../formResponse endpoints are supported.',
      });
      return;
    }

    const params = new URLSearchParams();
    const values: Record<string, string> = {
      name: String(body.name).trim(),
      faculty: String(body.faculty).trim(),
      department: String(body.department).trim(),
      suggestion: String(body.suggestion).trim(),
    };

    for (const [fieldKey, value] of Object.entries(values)) {
      const mappedKey = GOOGLE_FORM_ENTRY_MAP[fieldKey] || fieldKey;
      params.append(mappedKey, value);
    }

    try {
      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: params.toString(),
      });

      if (!response.ok) {
        res.status(502).json({
          delivered: false,
          error: `The configured Google Form returned HTTP ${response.status}. Please check GOOGLE_FORM_URL and entry field mappings.`,
        });
        return;
      }

      res.json({
        delivered: true,
        submittedAt: new Date().toISOString(),
        message: 'Thank you. Your suggestion has been submitted successfully.',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      res.status(502).json({
        delivered: false,
        error: `Could not deliver submission to Google Forms (${msg}).`,
      });
    }
  });

  // Unified confidential student submission endpoint for Welfare Centre, SUG Contact, Sports,
  // Associations, Clubs, Innovation Hub, and Achievement Nominations (supports secure file upload).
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

      let attachmentMeta: StoredSubmission['attachmentMeta'];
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
          safeName: `upload-${sha256.slice(0, 12)}${safeExt}`,
          mimeType: req.file.mimetype,
          sizeBytes: req.file.size,
          sha256,
        };
      }

      const referenceId = `UNIDEL-${submissionType.slice(0, 3).toUpperCase()}-${crypto
        .randomBytes(4)
        .toString('hex')
        .toUpperCase()}`;
      const submittedAt = new Date().toISOString();
      const routedTo = getRoutingOffice(submissionType, validation.fields);

      const record: StoredSubmission = {
        referenceId,
        submissionType,
        routedTo,
        submittedAt,
        fields: validation.fields,
        attachmentMeta,
      };

      if (PRIVATE_INTAKE_QUEUE.length >= MAX_QUEUE_SIZE) {
        PRIVATE_INTAKE_QUEUE.shift();
      }
      PRIVATE_INTAKE_QUEUE.push(record);

      let forwardedExternally = false;
      if (isAllowedAppsScriptUrl(GOOGLE_APPS_SCRIPT_URL)) {
        try {
          const scriptRes = await fetch(GOOGLE_APPS_SCRIPT_URL, {
            method: 'POST',
            headers: {'Content-Type': 'text/plain;charset=utf-8'},
            redirect: 'follow',
            body: JSON.stringify({
              submissionType,
              fields: validation.fields,
              attachmentMeta: attachmentMeta
                ? {
                    fileName: attachmentMeta.safeName,
                    mimeType: attachmentMeta.mimeType,
                    sizeBytes: attachmentMeta.sizeBytes,
                  }
                : null,
            }),
          });
          forwardedExternally = scriptRes.ok;
        } catch {
          forwardedExternally = false;
        }
      } else if (
        INSTITUTIONAL_INTAKE_WEBHOOK_URL &&
        isAllowedWebhookUrl(INSTITUTIONAL_INTAKE_WEBHOOK_URL)
      ) {
        try {
          const webhookRes = await fetch(INSTITUTIONAL_INTAKE_WEBHOOK_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
              referenceId,
              submissionType,
              routedTo,
              submittedAt,
              fields: validation.fields,
              hasAttachment: Boolean(attachmentMeta),
              attachmentMeta,
            }),
          });
          forwardedExternally = webhookRes.ok;
        } catch {
          forwardedExternally = false;
        }
      }

      res.status(201).json({
        submitted: true,
        referenceId,
        routedTo,
        submittedAt,
        forwardedExternally,
        attachmentAccepted: Boolean(attachmentMeta),
        attachmentName: attachmentMeta?.safeName,
        message: `Submission recorded confidentially (Ref: ${referenceId}) and routed to ${routedTo}.`,
      });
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
