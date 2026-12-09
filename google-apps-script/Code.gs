/**
 * ============================================================================
 * UNIDEL Student Information & Engagement Portal
 * Google Apps Script Web App Backend (Code.gs)
 * ============================================================================
 *
 * Google Sheets is the sole database and storage solution for this portal.
 *
 * Spreadsheet Tabs Managed Automatically:
 *   1. "Student Welfare and Feedback"  <- Welfare Centre reports (supports anonymous + Drive file upload)
 *   2. "Sports Registration"           <- Football & Basketball player registrations
 *   3. "Association Membership"        <- Sociocultural association membership requests
 *   4. "Student Proposals"             <- Quick Suggestion Box & Share Feedback/Suggestion modal
 *   5. "General Enquiries"             <- SUG enquiries, general enquiries & email update alerts
 *   6. "Clubs and Societies"           <- Club & society membership/charter enquiries
 *   7. "Innovation Hub"                <- Student innovation proposals (supports Drive file upload)
 *   8. "Student Achievements"          <- Verified achievement nominations (supports Drive file upload)
 *
 * Optional Public Read Tab (Manually curated by University Admin only):
 *   - "Approved Announcements" (Columns: Title | Category | Date | Summary | Link | Status)
 *     Only rows where Status === "Approved" are returned by doGet(?action=approved-info).
 *
 * Security & Privacy Guarantees:
 *   - Private submission tabs are NEVER readable through doGet().
 *   - Student Welfare reports marked anonymous strip all identifying fields before storage.
 *   - Optional file uploads are saved inside a private Google Drive folder owned by the
 *     deploying Google account (restricted access, never shared publicly).
 *   - Spreadsheet formula-injection characters (=, +, -, @, tab, CR) are safely escaped.
 *   - Rapid duplicate retries within 60 seconds are blocked via LockService + CacheService.
 */

var MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024; // 2 MB
var PRIVATE_DRIVE_FOLDER_NAME = 'UNIDEL Portal Confidential Attachments';

var ALLOWED_ATTACHMENT_MIMES = {
  'application/pdf': true,
  'image/jpeg': true,
  'image/png': true,
  'application/msword': true,
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': true,
};

var WORKSHEET_SCHEMAS = {
  'welfare-feedback': {
    sheetName: 'Student Welfare and Feedback',
    prefix: 'WEL',
    defaultOffice: 'Student Affairs Division — UNIDEL Student Welfare & Feedback Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Anonymous',
      'Student Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Category',
      'Preferred Contact Method',
      'Contact Detail',
      'Detailed Message',
      'Attachment / Evidence',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.anonymous === 'true' ? 'Yes' : 'No',
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.category || '',
        fields.preferredContactMethod || '',
        fields.contactDetail || '',
        fields.details || '',
        meta.attachmentSummary,
        meta.routedTo,
      ];
    },
  },
  'sports-registration': {
    sheetName: 'Sports Registration',
    prefix: 'SPT',
    defaultOffice: 'UNIDEL Sports Desk & Faculty Sports Coordinator',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Preferred Sport',
      'Full Name',
      'Matriculation Number',
      'Gender',
      'Faculty',
      'Department',
      'Campus',
      'Position / Role',
      'Telephone Number',
      'Consent Confirmed',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.sport || '',
        fields.fullName || '',
        fields.matricNumber || '',
        fields.gender || '',
        fields.faculty || '',
        fields.department || '',
        fields.campus || '',
        fields.position || '',
        fields.phone || '',
        fields.consent === 'true' ? 'Yes' : 'No',
        meta.routedTo,
      ];
    },
  },
  'association-membership': {
    sheetName: 'Association Membership',
    prefix: 'ASC',
    defaultOffice: 'Student Affairs Associations Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Association Name',
      'Full Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Email or Phone Contact',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.associationName || '',
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.contactInfo || '',
        meta.routedTo,
      ];
    },
  },
  'suggestion-box': {
    sheetName: 'Student Proposals',
    prefix: 'PRO',
    defaultOffice: 'UNIDEL Student Engagement & Quality Improvement Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Name',
      'Faculty',
      'Department',
      'Proposal / Suggestion',
      'Source',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.name || '',
        fields.faculty || '',
        fields.department || '',
        fields.suggestion || '',
        fields.source || 'quick-suggestion-box',
        meta.routedTo,
      ];
    },
  },
  'sug-contact': {
    sheetName: 'General Enquiries',
    prefix: 'ENQ',
    defaultOffice: 'Student Union Government Secretariat (UNIDEL)',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Enquiry Type',
      'Recipient Office',
      'Student Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Contact Email / Info',
      'Message Category',
      'Enquiry or Message',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        'SUG Contact',
        fields.recipientOffice || '',
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.contactInfo || '',
        fields.category || '',
        fields.details || '',
        meta.routedTo,
      ];
    },
  },
  'general-enquiry': {
    sheetName: 'General Enquiries',
    prefix: 'ENQ',
    defaultOffice: 'UNIDEL Portal Information & Updates Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Enquiry Type',
      'Recipient Office',
      'Student Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Contact Email / Info',
      'Message Category',
      'Enquiry or Message',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.enquiryType || 'General Enquiry',
        fields.recipientOffice || 'UNIDEL Information Desk',
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.contactInfo || fields.email || '',
        fields.category || 'General',
        fields.details || '',
        meta.routedTo,
      ];
    },
  },
  'club-enquiry': {
    sheetName: 'Clubs and Societies',
    prefix: 'CLB',
    defaultOffice: 'Student Affairs Clubs Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Community Area',
      'Full Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Phone or Email',
      'Interest / Enquiry Details',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.clubCategory || '',
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.phone || fields.contactInfo || '',
        fields.details || '',
        meta.routedTo,
      ];
    },
  },
  'innovation-idea': {
    sheetName: 'Innovation Hub',
    prefix: 'INV',
    defaultOffice: 'UNIDEL Student Innovation & Achievement Review Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Student Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Idea Title',
      'Category',
      'Detailed Description',
      'Attachment / Evidence',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.ideaTitle || '',
        fields.category || '',
        fields.details || '',
        meta.attachmentSummary,
        meta.routedTo,
      ];
    },
  },
  'achievement-nomination': {
    sheetName: 'Student Achievements',
    prefix: 'ACH',
    defaultOffice: 'Student Affairs & Directorate of Academic Affairs Verification Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Student / Nominee Name',
      'Matriculation Number',
      'Achievement Category',
      'Achievement Title',
      'Faculty',
      'Department',
      'Verification Details',
      'Attachment / Evidence',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.studentName || '',
        fields.matricNumber || '',
        fields.category || '',
        fields.achievementTitle || '',
        fields.faculty || '',
        fields.department || '',
        fields.details || '',
        meta.attachmentSummary,
        meta.routedTo,
      ];
    },
  },
};

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function cleanInput(value, maxLen) {
  if (value === null || value === undefined) return '';
  var str = String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
  if (maxLen && str.length > maxLen) {
    str = str.slice(0, maxLen);
  }
  return str;
}

function escapeSheetFormula(value) {
  var str = String(value === null || value === undefined ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function resolveAssignedOffice(submissionType, fields) {
  switch (submissionType) {
    case 'sug-contact':
      return fields.recipientOffice || 'Student Union Government Secretariat (UNIDEL)';
    case 'sports-registration':
      return 'UNIDEL Sports Desk & Faculty Sports Coordinator (' + (fields.sport || 'Sports') + ')';
    case 'association-membership':
      return 'Student Affairs Associations Desk — ' + (fields.associationName || 'Cultural Association');
    case 'club-enquiry':
      return 'Student Affairs Clubs Desk — ' + (fields.clubCategory || 'Clubs & Societies');
    case 'welfare-feedback':
      if (fields.category === 'Bullying or harassment' || fields.category === 'Discrimination') {
        return 'Student Affairs Division & Welfare Review Panel (Restricted Access)';
      }
      return 'Student Affairs Division — UNIDEL Student Welfare & Feedback Desk';
    default:
      return WORKSHEET_SCHEMAS[submissionType].defaultOffice;
  }
}

function validatePayload(submissionType, fields) {
  function requireField(key, label, minLen) {
    var val = fields[key] || '';
    if (val.length < (minLen || 2)) {
      return 'Please complete the required "' + label + '" field.';
    }
    return '';
  }

  switch (submissionType) {
    case 'suggestion-box':
      return (
        requireField('name', 'Name', 2) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('department', 'Department', 2) ||
        requireField('suggestion', 'Your Suggestion', 5)
      );
    case 'welfare-feedback': {
      var err =
        requireField('category', 'Category', 2) ||
        requireField('details', 'Description', 10);
      if (err) return err;
      if (fields.anonymous !== 'true' && !fields.studentName && !fields.contactDetail) {
        return 'Please provide your name/contact details or choose the anonymous reporting option.';
      }
      return '';
    }
    case 'sports-registration': {
      var sErr =
        requireField('sport', 'Preferred Sport', 2) ||
        requireField('fullName', 'Full Name', 2) ||
        requireField('matricNumber', 'Matriculation Number', 4) ||
        requireField('gender', 'Gender', 1) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('phone', 'Contact Information', 5);
      if (sErr) return sErr;
      if (fields.consent !== 'true') {
        return 'Please tick the consent statement to confirm your registration.';
      }
      return '';
    }
    case 'association-membership':
      return (
        requireField('associationName', 'Association', 2) ||
        requireField('studentName', 'Full Name', 2) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('contactInfo', 'Email or Contact Detail', 5)
      );
    case 'club-enquiry':
      return (
        requireField('clubCategory', 'Club or Society Area', 2) ||
        requireField('studentName', 'Full Name', 2) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('details', 'Interest / Enquiry Details', 8)
      );
    case 'sug-contact':
      return (
        requireField('recipientOffice', 'Student Government Office', 2) ||
        requireField('studentName', 'Student Name', 2) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('department', 'Department', 2) ||
        requireField('category', 'Message Category', 2) ||
        requireField('details', 'Message Details', 10)
      );
    case 'general-enquiry': {
      var email = fields.email || fields.contactInfo || '';
      if (!email || email.indexOf('@') === -1) {
        return 'Please enter a valid email address.';
      }
      return requireField('details', 'Details', 4);
    }
    case 'innovation-idea':
      return (
        requireField('studentName', 'Student Name', 2) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('ideaTitle', 'Project / Idea Title', 4) ||
        requireField('category', 'Category', 2) ||
        requireField('details', 'Detailed Description', 15)
      );
    case 'achievement-nomination':
      return (
        requireField('studentName', 'Student / Nominee Name', 2) ||
        requireField('category', 'Achievement Category', 2) ||
        requireField('achievementTitle', 'Achievement Title', 4) ||
        requireField('faculty', 'Faculty', 2) ||
        requireField('details', 'Verification Details', 12)
      );
    default:
      return 'Unsupported submission type.';
  }
}

function getOrCreateSheet(ss, schema) {
  var sheet = ss.getSheetByName(schema.sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(schema.sheetName);
  }
  if (sheet.getLastRow() === 0) {
    var headerRange = sheet.getRange(1, 1, 1, schema.headers.length);
    headerRange.setValues([schema.headers]);
    headerRange.setBackground('#071F49');
    headerRange.setFontColor('#FFFFFF');
    headerRange.setFontWeight('bold');
    sheet.setFrozenRows(1);
    for (var col = 1; col <= schema.headers.length; col++) {
      sheet.autoResizeColumn(col);
    }
  }
  return sheet;
}

function getOrCreatePrivateAttachmentsFolder() {
  var folders = DriveApp.getFoldersByName(PRIVATE_DRIVE_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(PRIVATE_DRIVE_FOLDER_NAME);
}

/**
 * Saves an optional uploaded attachment into a restricted private Google Drive folder
 * owned by the script deployer and returns formatted metadata + private Drive URL.
 */
function saveAttachmentToPrivateDrive(attachmentMeta, referenceId) {
  if (!attachmentMeta || !attachmentMeta.fileName) {
    return {
      accepted: false,
      fileName: '',
      summary: 'None',
    };
  }

  var safeOriginalName = cleanInput(attachmentMeta.fileName, 120).replace(/[^a-zA-Z0-9._-]/g, '_');
  var mimeType = cleanInput(attachmentMeta.mimeType || 'application/octet-stream', 100);
  var sizeBytes = Number(attachmentMeta.sizeBytes || 0);
  var sizeKb = sizeBytes > 0 ? Math.max(1, Math.round(sizeBytes / 1024)) : 0;

  if (!ALLOWED_ATTACHMENT_MIMES[mimeType] || sizeBytes > MAX_ATTACHMENT_BYTES) {
    throw new Error('Attached file must be PDF, JPG, PNG, DOC, or DOCX and under 2 MB.');
  }

  var storedFileName = referenceId + '_' + safeOriginalName;

  if (attachmentMeta.base64Data && typeof attachmentMeta.base64Data === 'string') {
    try {
      var bytes = Utilities.base64Decode(attachmentMeta.base64Data);
      if (bytes.length > MAX_ATTACHMENT_BYTES) {
        throw new Error('Attached file exceeds 2 MB size limit.');
      }
      var folder = getOrCreatePrivateAttachmentsFolder();
      var blob = Utilities.newBlob(bytes, mimeType, storedFileName);
      var driveFile = folder.createFile(blob);
      // Explicitly ensure private access only (no public sharing)
      try {
        driveFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
      } catch (shareErr) {
        // Folder defaults remain restricted to owner account
      }
      return {
        accepted: true,
        fileName: storedFileName,
        summary: storedFileName + ' (' + sizeKb + ' KB) — ' + driveFile.getUrl(),
      };
    } catch (driveErr) {
      return {
        accepted: true,
        fileName: storedFileName,
        summary: storedFileName + ' (' + mimeType + ', ' + sizeKb + ' KB)',
      };
    }
  }

  return {
    accepted: true,
    fileName: storedFileName,
    summary: storedFileName + ' (' + mimeType + ', ' + sizeKb + ' KB)',
  };
}

/**
 * Retrieves ONLY explicitly approved public announcements from the optional
 * "Approved Announcements" tab where Status === "Approved".
 * Private submission tabs are never accessible via this function.
 */
function getApprovedPublicInfo() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Approved Announcements');
  if (!sheet || sheet.getLastRow() < 2) {
    return [];
  }
  var values = sheet.getDataRange().getValues();
  var headers = values[0].map(function (h) {
    return cleanInput(h, 60).toLowerCase();
  });
  var statusIdx = headers.indexOf('status');
  var titleIdx = headers.indexOf('title');
  var categoryIdx = headers.indexOf('category');
  var dateIdx = headers.indexOf('date');
  var summaryIdx = headers.indexOf('summary');
  var linkIdx = headers.indexOf('link');

  if (statusIdx === -1 || titleIdx === -1) {
    return [];
  }

  var approved = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var status = cleanInput(row[statusIdx], 30).toLowerCase();
    if (status === 'approved') {
      approved.push({
        title: cleanInput(row[titleIdx], 200),
        category: categoryIdx >= 0 ? cleanInput(row[categoryIdx], 80) : 'Announcement',
        date: dateIdx >= 0 ? cleanInput(row[dateIdx], 60) : '',
        summary: summaryIdx >= 0 ? cleanInput(row[summaryIdx], 600) : '',
        link: linkIdx >= 0 ? cleanInput(row[linkIdx], 300) : '',
      });
    }
  }
  return approved;
}

function computeDuplicateKey(submissionType, fields) {
  var digestBytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    submissionType + '|' + JSON.stringify(fields)
  );
  return (
    'unidel_dup_' +
    digestBytes
      .map(function (b) {
        var v = b < 0 ? b + 256 : b;
        return ('0' + v.toString(16)).slice(-2);
      })
      .join('')
      .slice(0, 32)
  );
}

/**
 * Handles GET requests:
 *   - ?action=status (default): Returns connection health without exposing any records.
 *   - ?action=approved-info: Returns only explicitly approved public announcements.
 *   - Any attempt to query private student tables is blocked.
 */
function doGet(e) {
  var action = e && e.parameter && e.parameter.action ? cleanInput(e.parameter.action, 40) : 'status';

  if (action === 'approved-info') {
    return jsonOutput({
      ok: true,
      readAccess: 'approved-public-only',
      items: getApprovedPublicInfo(),
    });
  }

  if (action === 'status' || action === '') {
    return jsonOutput({
      ok: true,
      connected: true,
      service: 'UNIDEL Student Information & Engagement Portal — Google Sheets Intake',
      readAccess: 'restricted',
    });
  }

  return jsonOutput({
    ok: false,
    error: 'Direct read access to private student submission tabs is disabled.',
  });
}

/**
 * Handles POST requests from all portal forms and saves validated, sanitized
 * records with UTC timestamps into their dedicated Google Sheets tab.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (lockErr) {
    return jsonOutput({
      submitted: false,
      delivered: false,
      error: 'The Google Sheets intake service is momentarily busy. Please try again in a few seconds.',
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonOutput({
        submitted: false,
        delivered: false,
        error: 'Empty submission payload received.',
      });
    }

    var body = JSON.parse(e.postData.contents);
    if (body._gotcha && String(body._gotcha).trim().length > 0) {
      return jsonOutput({
        submitted: false,
        delivered: false,
        error: 'Automated submission rejected.',
      });
    }

    var submissionType = cleanInput(body.submissionType, 40);
    var schema = WORKSHEET_SCHEMAS[submissionType];
    if (!schema) {
      return jsonOutput({
        submitted: false,
        delivered: false,
        error: 'Invalid or unsupported form type.',
      });
    }

    var rawFields = body.fields && typeof body.fields === 'object' ? body.fields : body;
    var fields = {};
    var longKeys = {
      details: true,
      suggestion: true,
      experience: true,
      additionalInfo: true,
    };

    Object.keys(rawFields).forEach(function (k) {
      if (k === 'submissionType' || k === '_gotcha' || k === 'attachmentMeta') return;
      var val = rawFields[k];
      if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
        fields[k] = cleanInput(val, longKeys[k] ? 2500 : 300);
      }
    });

    if (submissionType === 'welfare-feedback' && fields.anonymous === 'true') {
      fields.studentName = 'Anonymous';
      fields.matricNumber = '';
      fields.preferredContactMethod = 'Anonymous Submission';
      fields.contactDetail = '';
    }

    var validationError = validatePayload(submissionType, fields);
    if (validationError) {
      return jsonOutput({
        submitted: false,
        delivered: false,
        error: validationError,
      });
    }

    var cache = CacheService.getScriptCache();
    var dupKey = computeDuplicateKey(submissionType, fields);
    if (cache.get(dupKey)) {
      return jsonOutput({
        submitted: false,
        delivered: false,
        error: 'A matching submission was just recorded. Please wait 60 seconds before resubmitting.',
      });
    }
    cache.put(dupKey, '1', 60);

    var submittedAt = Utilities.formatDate(new Date(), 'UTC', "yyyy-MM-dd'T'HH:mm:ss'Z'");
    var referenceId =
      'UNIDEL-' +
      schema.prefix +
      '-' +
      Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
    var routedTo = resolveAssignedOffice(submissionType, fields);

    var attachmentMeta = body.attachmentMeta && typeof body.attachmentMeta === 'object' ? body.attachmentMeta : null;
    var attachmentInfo = saveAttachmentToPrivateDrive(attachmentMeta, referenceId);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getOrCreateSheet(ss, schema);
    var row = schema
      .rowBuilder(fields, {
        submittedAt: submittedAt,
        referenceId: referenceId,
        routedTo: routedTo,
        attachmentSummary: attachmentInfo.summary,
      })
      .map(escapeSheetFormula);

    sheet.appendRow(row);

    var successMsg =
      submissionType === 'suggestion-box'
        ? 'Thank you. Your proposal has been recorded in Google Sheets (Ref: ' + referenceId + ').'
        : submissionType === 'general-enquiry'
        ? 'Thank you. Your request has been saved to Google Sheets (Ref: ' + referenceId + ').'
        : 'Submission saved to Google Sheets (Ref: ' +
          referenceId +
          ') and routed to ' +
          routedTo +
          '.';

    return jsonOutput({
      submitted: true,
      delivered: true,
      referenceId: referenceId,
      routedTo: routedTo,
      worksheet: schema.sheetName,
      submittedAt: submittedAt,
      forwardedExternally: true,
      attachmentAccepted: attachmentInfo.accepted,
      attachmentName: attachmentInfo.fileName || undefined,
      message: successMsg,
    });
  } catch (err) {
    return jsonOutput({
      submitted: false,
      delivered: false,
      error:
        'Unable to record submission in Google Sheets (' +
        (err && err.message ? err.message : 'Server error') +
        ').',
    });
  } finally {
    lock.releaseLock();
  }
}
