/**
 * Lucas Games – beta access backend (Google Apps Script web app).
 *
 * Bound to a PRIVATE Google Sheet with two tabs:
 *   Codes: Code | Assigned To | Created | Note | Revoked | Revoked At | Admin
 *          (Revoked / Revoked At / Admin are added automatically on first use;
 *          older sheets without them keep working. Existing rows default to not admin.)
 *   Log:   Time | Code | Assigned To | Type
 *
 * Script Properties (Project Settings > Script properties):
 *   ADMIN_CODE   = the owner code (never put it in the website code)
 *   TOKEN_SECRET = (optional) long random string; auto-created on first run if missing
 *
 * Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone".
 * The sheet itself is never shared; testers only ever talk to this API, and the
 * API only returns yes/no + a session token to testers. Code lists and the log are
 * returned only to a valid admin token. Only the owner can promote or demote admins
 * or revoke/remove an admin code.
 */

var TESTER_DAYS = 30;     // tester session lifetime
var ADMIN_HOURS = 12;     // admin / owner session lifetime
var LOG_LIMIT_DEFAULT = 500;

function doGet(e) {
  return json_({ ok: true, service: 'lucas-games-beta', time: new Date().toISOString() });
}

function doPost(e) {
  var req;
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return json_({ ok: false, error: 'bad_request' }); }
  try {
    switch (req.action) {
      case 'login':      return json_(login_(req));
      case 'check':      return json_(check_(req));
      case 'listCodes':  return json_(admin_(req, listCodes_));
      case 'addCode':    return json_(admin_(req, addCode_));
      case 'removeCode': return json_(admin_(req, removeCode_));
      case 'revokeCode': return json_(admin_(req, revokeCode_));
      case 'setAdmin':   return json_(admin_(req, setAdmin_));
      case 'getLog':     return json_(admin_(req, getLog_));
      default:           return json_({ ok: false, error: 'unknown_action' });
    }
  } catch (err) {
    return json_({ ok: false, error: 'server_error' });
  }
}

/* ---------- tester + admin login ---------- */

function login_(req) {
  var code = cleanCode_(req.code);
  if (!code) { Utilities.sleep(800); return { ok: false, error: 'missing' }; }
  var now = Date.now();
  var adminCode = String(props_().getProperty('ADMIN_CODE') || '');
  if (adminCode && code === adminCode) {
    appendLog_(code, '(admin)', 'admin');
    var exp = now + ADMIN_HOURS * 3600e3;
    return { ok: true, admin: true, owner: true, assignedTo: 'Admin', token: sign_('admin', exp), exp: exp };
  }
  var row = findCode_(code);
  if (!row) { Utilities.sleep(1200); return { ok: false, error: 'invalid_code' }; }
  if (row.revoked) { appendLog_(code, row.assignedTo, 'blocked (revoked)'); Utilities.sleep(1200); return { ok: false, error: 'revoked' }; }
  if (row.isAdmin) {
    appendLog_(code, row.assignedTo, 'admin');
    var aexp = now + ADMIN_HOURS * 3600e3;
    // Token is bound to this code so demote / revoke / remove kills the session.
    return { ok: true, admin: true, owner: false, assignedTo: row.assignedTo, token: sign_('admin|' + code, aexp), exp: aexp };
  }
  appendLog_(code, row.assignedTo, 'tester');
  var texp = now + TESTER_DAYS * 86400e3;
  // Tester response: only their own session info. Never other codes, names or log rows.
  return { ok: true, admin: false, owner: false, assignedTo: row.assignedTo, token: sign_(code, texp), exp: texp };
}

// Validates a stored session (called by the launcher on load). Does not log.
function check_(req) {
  var exp = Number(req.exp), token = String(req.token || '');
  if (!exp || !token || exp < Date.now()) return { ok: false };
  if (req.admin) {
    if (isOwnerToken_(token, exp)) return { ok: true, admin: true, owner: true };
    var prow = promotedAdmin_(cleanCode_(req.sessionCode) || cleanCode_(req.code), token, exp);
    return prow ? { ok: true, admin: true, owner: false } : { ok: false };
  }
  var code = cleanCode_(req.code);
  if (!code || token !== sign_(code, exp)) return { ok: false };
  // Removing OR revoking a code kills its sessions. Sessions issued before the code's last revoke
  // (or before it was re-created) stay dead even if the code is later un-revoked.
  var row = findCode_(code);
  if (!row || row.revoked) return { ok: false };
  var issued = exp - TESTER_DAYS * 86400e3;
  if (row.revokedAt && issued <= row.revokedAt) return { ok: false };
  return { ok: true, admin: false, owner: false };
}

// Owner token (ADMIN_CODE) is unchanged: subject "admin". Promoted admins use "admin|<code>".
function isOwnerToken_(token, exp) { return token === sign_('admin', exp); }

function promotedAdmin_(code, token, exp) {
  if (!code || token !== sign_('admin|' + code, exp)) return null;
  var row = findCode_(code);
  if (!row || row.revoked || !row.isAdmin) return null;
  var issued = exp - ADMIN_HOURS * 3600e3;
  if (row.revokedAt && issued <= row.revokedAt) return null;
  return row;
}

function admin_(req, fn) {
  var exp = Number(req.exp), token = String(req.token || '');
  if (!exp || exp < Date.now()) {
    Utilities.sleep(800);
    return { ok: false, error: 'not_admin' };
  }
  var who = null;
  if (isOwnerToken_(token, exp)) who = { owner: true, code: '' };
  else {
    // sessionCode is the signed-in code. req.code is the target of add/revoke/remove/setAdmin.
    var row = promotedAdmin_(cleanCode_(req.sessionCode), token, exp);
    if (row) who = { owner: false, code: cleanCode_(req.sessionCode), assignedTo: row.assignedTo };
  }
  if (!who) {
    Utilities.sleep(800);
    return { ok: false, error: 'not_admin' };
  }
  req._who = who;
  return fn(req);
}

/* ---------- admin actions ---------- */

function listCodes_() {
  var sh = sheet_('Codes'), vals = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][0]) === '') continue;
    out.push({ code: String(vals[i][0]), assignedTo: String(vals[i][1] || ''),
               created: vals[i][2] ? new Date(vals[i][2]).toISOString() : '', note: String(vals[i][3] || ''),
               revoked: isRevoked_(vals[i][4]), revokedAt: vals[i][5] ? new Date(vals[i][5]).toISOString() : '',
               admin: isAdmin_(vals[i][6]) });
  }
  return { ok: true, codes: out };
}

function addCode_(req) {
  var code = cleanCode_(req.code);
  var who = cleanName_(req.assignedTo);
  if (!code) return { ok: false, error: 'code_must_be_3_to_12_digits' };
  if (!who) return { ok: false, error: 'assigned_to_required' };
  if (code === String(props_().getProperty('ADMIN_CODE') || '')) return { ok: false, error: 'reserved' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (findCode_(code)) return { ok: false, error: 'exists' };
    var now = new Date(); // 6th column = sessions issued before this moment are invalid (guards against re-created codes)
    sheet_('Codes').appendRow([safe_(code), safe_(who), now, safe_(String(req.note || '').slice(0, 100)), '', now, '']);
  } finally { lock.releaseLock(); }
  return listCodes_();
}

function removeCode_(req) {
  var code = cleanCode_(req.code);
  var guarded = guardAdminCode_(req, code);
  if (guarded) return guarded;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_('Codes'), vals = sh.getDataRange().getValues();
    for (var i = vals.length - 1; i >= 1; i--) if (String(vals[i][0]).replace(/^'/, '') === code) sh.deleteRow(i + 1);
  } finally { lock.releaseLock(); }
  return listCodes_();
}

// Revoke (or un-revoke with revoked:false) a code. The row is kept for history; the event is logged.
// A revoked code cannot log in and every existing session using it fails its next 'check'.
function revokeCode_(req) {
  var code = cleanCode_(req.code);
  if (!code) return { ok: false, error: 'bad_code' };
  var guarded = guardAdminCode_(req, code);
  if (guarded) return guarded;
  var revoke = req.revoked !== false, found = null;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_('Codes'), vals = sh.getDataRange().getValues();
    ensureCodeHeaders_(sh);
    for (var i = 1; i < vals.length; i++) {
      if (String(vals[i][0]).replace(/^'/, '') !== code) continue;
      found = { assignedTo: String(vals[i][1] || '') };
      sh.getRange(i + 1, 5).setValue(revoke ? 'revoked' : '');
      if (revoke) sh.getRange(i + 1, 6).setValue(new Date()); // kept after un-revoke so old sessions stay dead
    }
  } finally { lock.releaseLock(); }
  if (!found) return { ok: false, error: 'not_found' };
  appendLog_(code, found.assignedTo, revoke ? 'revoked' : 'unrevoked');
  return listCodes_();
}

// Owner only. Promote (admin:true) or demote (admin:false) a sheet code.
// Demoting, revoking or removing the code makes its bound admin token fail at the next check.
function setAdmin_(req) {
  if (!(req._who && req._who.owner)) return { ok: false, error: 'not_owner' };
  var code = cleanCode_(req.code);
  if (!code) return { ok: false, error: 'bad_code' };
  if (code === String(props_().getProperty('ADMIN_CODE') || '')) return { ok: false, error: 'reserved' };
  var make = req.admin !== false, found = null, changed = false;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_('Codes'), vals = sh.getDataRange().getValues();
    ensureCodeHeaders_(sh);
    for (var i = 1; i < vals.length; i++) {
      if (String(vals[i][0]).replace(/^'/, '') !== code) continue;
      found = { assignedTo: String(vals[i][1] || ''), isAdmin: isAdmin_(vals[i][6]), revoked: isRevoked_(vals[i][4]) };
      if (make && found.revoked) { found.blocked = true; break; }
      if (found.isAdmin !== make) {
        sh.getRange(i + 1, 7).setValue(make ? 'admin' : '');
        changed = true;
      }
    }
  } finally { lock.releaseLock(); }
  if (!found) return { ok: false, error: 'not_found' };
  if (found.blocked) return { ok: false, error: 'revoked' };
  if (changed) appendLog_(code, found.assignedTo, make ? 'made admin' : 'admin removed');
  return listCodes_();
}

function getLog_(req) {
  var limit = Math.min(Number(req.limit) || LOG_LIMIT_DEFAULT, 5000);
  var sh = sheet_('Log'), last = sh.getLastRow();
  if (last < 2) return { ok: true, log: [] };
  var start = Math.max(2, last - limit + 1);
  var cols = sh.getLastColumn();
  var vals = sh.getRange(start, 1, last - start + 1, cols).getValues(), out = [];
  var header = String(sh.getRange(1, 2).getValue());
  var oldNameCol = /name entered/i.test(header); // tolerate a leftover 5-column sheet
  for (var i = vals.length - 1; i >= 0; i--) { // newest first
    out.push(oldNameCol
      ? { time: new Date(vals[i][0]).toISOString(), code: String(vals[i][2]), assignedTo: String(vals[i][3] || ''), type: String(vals[i][4] || '') }
      : { time: new Date(vals[i][0]).toISOString(), code: String(vals[i][1]), assignedTo: String(vals[i][2] || ''), type: String(vals[i][3] || '') });
  }
  return { ok: true, log: out };
}

/* ---------- helpers ---------- */

function findCode_(code) {
  var vals = sheet_('Codes').getDataRange().getValues();
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][0]).replace(/^'/, '') === code) {
      return { row: i + 1, assignedTo: String(vals[i][1] || ''), revoked: isRevoked_(vals[i][4]),
               revokedAt: vals[i][5] ? new Date(vals[i][5]).getTime() : 0, isAdmin: isAdmin_(vals[i][6]) };
    }
  }
  return null;
}

// Only the owner may revoke or remove a code that is currently marked admin.
function guardAdminCode_(req, code) {
  var row = findCode_(code);
  if (row && row.isAdmin && !(req._who && req._who.owner)) return { ok: false, error: 'not_owner' };
  return null;
}

function isRevoked_(v) { return String(v || '').toLowerCase() === 'revoked'; }
function isAdmin_(v) { return String(v || '').toLowerCase() === 'admin'; }

function ensureCodeHeaders_(sh) {
  if (String(sh.getRange(1, 5).getValue()) === '') sh.getRange(1, 5).setValue('Revoked');
  if (String(sh.getRange(1, 6).getValue()) === '') sh.getRange(1, 6).setValue('Revoked At');
  if (String(sh.getRange(1, 7).getValue()) === '') sh.getRange(1, 7).setValue('Admin');
}

function appendLog_(code, assignedTo, type) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { sheet_('Log').appendRow([new Date(), safe_(code), safe_(assignedTo || ''), type]); }
  finally { lock.releaseLock(); }
}

function sheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(name === 'Codes' ? ['Code', 'Assigned To', 'Created', 'Note', 'Revoked', 'Revoked At', 'Admin'] : ['Time', 'Code', 'Assigned To', 'Type']);
    sh.setFrozenRows(1);
    if (name === 'Codes') sh.getRange('A:A').setNumberFormat('@'); // keep codes as text
  }
  return sh;
}

function props_() { return PropertiesService.getScriptProperties(); }

function secret_() {
  var p = props_(), s = p.getProperty('TOKEN_SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('TOKEN_SECRET', s); }
  return s;
}

function sign_(subject, exp) {
  var raw = Utilities.computeHmacSha256Signature(subject + '|' + exp, secret_());
  return Utilities.base64EncodeWebSafe(raw).replace(/=+$/, '');
}

function cleanName_(s) { return String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40); }
function cleanCode_(s) { s = String(s || '').trim(); return /^\d{3,12}$/.test(s) ? s : ''; }
// Prevent spreadsheet formula injection from user-entered text.
function safe_(s) { s = String(s); return /^[=+\-@]/.test(s) ? "'" + s : (/^\d+$/.test(s) ? "'" + s : s); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Optional: run once from the editor to create both tabs with headers. */
function setup() { sheet_('Codes'); sheet_('Log'); secret_(); }
