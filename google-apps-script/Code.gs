/**
 * UNIDEL Student Information & Engagement Portal
 * Google Apps Script Web App Backend (Code.gs)
 *
 * Routes all 8 public portal forms into dedicated tabs of the bound private Google Sheet:
 *   1. suggestion-box         -> Suggestions and Proposals
 *   2. welfare-feedback       -> Welfare and Feedback
 *   3. sports-registration    -> Sports Registration
 *   4. association-membership -> Association Membership
 *   5. club-enquiry           -> Clubs and Societies
 *   6. sug-contact            -> SUG Enquiries
 *   7. innovation-idea        -> Innovation Hub
 *   8. achievement-nomination -> Student Achievements
 *
 * Security & Privacy Rules:
 *   - Public GET read access is disabled so student rows are never exposed publicly.
 *   - Anonymous Welfare reports strip identifying fields unconditionally.
 *   - Spreadsheet formula injection characters (=, +, -, @) are safely escaped.
 *   - Duplicate rapid retries within 60 seconds are filtered using ScriptCache + LockService.
 */

var WORKSHEET_SCHEMAS = {
  'suggestion-box': {
    sheetName: 'Suggestions and Proposals',
    prefix: 'SUG',
    defaultOffice: 'UNIDEL Student Engagement & Quality Improvement Desk',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Name',
      'Faculty',
      'Department',
      'Suggestion / Proposal',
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
  'welfare-feedback': {
    sheetName: 'Welfare and Feedback',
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
      'Attachment Metadata',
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
  'sug-contact': {
    sheetName: 'SUG Enquiries',
    prefix: 'SUGC',
    defaultOffice: 'Student Union Government Secretariat (UNIDEL)',
    headers: [
      'Submitted At (UTC)',
      'Reference ID',
      'Recipient Office',
      'Student Name',
      'Matriculation Number',
      'Faculty',
      'Department',
      'Message Category',
      'Enquiry or Concern',
      'Assigned Office',
    ],
    rowBuilder: function (fields, meta) {
      return [
        meta.submittedAt,
        meta.referenceId,
        fields.recipientOffice || '',
        fields.studentName || '',
        fields.matricNumber || '',
        fields.faculty || '',
        fields.department || '',
        fields.category || '',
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
      'Attachment Metadata',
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
      'Attachment Metadata',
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

function doGet() {
  return jsonOutput({
    ok: true,
    service: 'UNIDEL Student Information & Engagement Portal Intake',
    readAccess: 'disabled',
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (lockErr) {
    return jsonOutput({
      submitted: false,
      delivered: false,
      error: 'The portal intake service is momentarily busy. Please try again in a few seconds.',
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

    var attachmentMeta = body.attachmentMeta && typeof body.attachmentMeta === 'object' ? body.attachmentMeta : null;
    var attachmentSummary = 'None';
    var attachmentName = '';
    if (attachmentMeta && attachmentMeta.fileName) {
      attachmentName = cleanInput(attachmentMeta.fileName, 160);
      var sizeKb = attachmentMeta.sizeBytes ? Math.round(Number(attachmentMeta.sizeBytes) / 1024) : 0;
      attachmentSummary =
        attachmentName +
        ' (' +
        cleanInput(attachmentMeta.mimeType || 'file', 80) +
        ', ' +
        sizeKb +
        ' KB)';
    }

    var submittedAt = Utilities.formatDate(new Date(), 'UTC', "yyyy-MM-dd'T'HH:mm:ss'Z'");
    var referenceId =
      'UNIDEL-' +
      schema.prefix +
      '-' +
      Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
    var routedTo = resolveAssignedOffice(submissionType, fields);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getOrCreateSheet(ss, schema);
    var row = schema
      .rowBuilder(fields, {
        submittedAt: submittedAt,
        referenceId: referenceId,
        routedTo: routedTo,
        attachmentSummary: attachmentSummary,
      })
      .map(escapeSheetFormula);

    sheet.appendRow(row);

    var successMsg =
      submissionType === 'suggestion-box'
        ? 'Thank you. Your suggestion has been recorded (Ref: ' + referenceId + ').'
        : 'Submission recorded in Google Sheets (Ref: ' +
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
      attachmentAccepted: Boolean(attachmentName),
      attachmentName: attachmentName || undefined,
      message: successMsg,
    });
  } catch (err) {
    return jsonOutput({
      submitted: false,
      delivered: false,
      error: 'Unable to record submission in Google Sheets (' + (err && err.message ? err.message : 'Server error') + ').',
    });
  } finally {
    lock.releaseLock();
  }
}
