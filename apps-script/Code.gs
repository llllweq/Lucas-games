/**
 * Lucas Games – beta access backend (Google Apps Script web app).
 *
 * Bound to a PRIVATE Google Sheet with two tabs:
 *   Codes: Code | Assigned To | Created | Note
 *   Log:   Time | Name Entered | Code | Assigned To | Type
 *
 * Script Properties (Project Settings > Script properties):
 *   ADMIN_CODE   = your admin code (never put it in the website code)
 *   TOKEN_SECRET = (optional) long random string; auto-created on first run if missing
 *
 * Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone".
 * The sheet itself is never shared; testers only ever talk to this API, and the
 * API only returns yes/no + a session token to testers. Code lists and the log are
 * returned only to a valid admin token.
 */

var TESTER_DAYS = 30;     // tester session lifetime
var ADMIN_HOURS = 12;     // admin session lifetime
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
      case 'getLog':     return json_(admin_(req, getLog_));
      default:           return json_({ ok: false, error: 'unknown_action' });
    }
  } catch (err) {
    return json_({ ok: false, error: 'server_error' });
  }
}

/* ---------- tester + admin login ---------- */

function login_(req) {
  var name = cleanName_(req.name);
  var code = cleanCode_(req.code);
  if (!name || !code) { Utilities.sleep(800); return { ok: false, error: 'missing' }; }
  var now = Date.now();
  var adminCode = String(props_().getProperty('ADMIN_CODE') || '');
  if (adminCode && code === adminCode) {
    appendLog_(name, code, '(admin)', 'admin');
    var exp = now + ADMIN_HOURS * 3600e3;
    return { ok: true, admin: true, name: name, token: sign_('admin', name, exp), exp: exp };
  }
  var row = findCode_(code);
  if (!row) { Utilities.sleep(1200); return { ok: false, error: 'invalid_code' }; }
  appendLog_(name, code, row.assignedTo, 'tester');
  var texp = now + TESTER_DAYS * 86400e3;
  // Tester response: only their own session info. Never codes, names or log rows.
  return { ok: true, admin: false, name: name, token: sign_(code, name, texp), exp: texp };
}

// Validates a stored session (called by the launcher on load). Does not log.
function check_(req) {
  var name = cleanName_(req.name), exp = Number(req.exp), token = String(req.token || '');
  if (!name || !exp || !token || exp < Date.now()) return { ok: false };
  if (req.admin) return { ok: token === sign_('admin', name, exp), admin: true };
  var code = cleanCode_(req.code);
  if (!code || token !== sign_(code, name, exp)) return { ok: false };
  return { ok: !!findCode_(code), admin: false }; // removing a code revokes its sessions
}

function admin_(req, fn) {
  var name = cleanName_(req.name), exp = Number(req.exp), token = String(req.token || '');
  if (!name || !exp || exp < Date.now() || token !== sign_('admin', name, exp)) {
    Utilities.sleep(800);
    return { ok: false, error: 'not_admin' };
  }
  return fn(req);
}

/* ---------- admin actions ---------- */

function listCodes_() {
  var sh = sheet_('Codes'), vals = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][0]) === '') continue;
    out.push({ code: String(vals[i][0]), assignedTo: String(vals[i][1] || ''),
               created: vals[i][2] ? new Date(vals[i][2]).toISOString() : '', note: String(vals[i][3] || '') });
  }
  return { ok: true, codes: out };
}

function addCode_(req) {
  var code = cleanCode_(req.code);
  if (!code) return { ok: false, error: 'code_must_be_3_to_12_digits' };
  if (code === String(props_().getProperty('ADMIN_CODE') || '')) return { ok: false, error: 'reserved' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (findCode_(code)) return { ok: false, error: 'exists' };
    sheet_('Codes').appendRow([safe_(code), safe_(cleanName_(req.assignedTo) || ''), new Date(), safe_(String(req.note || '').slice(0, 100))]);
  } finally { lock.releaseLock(); }
  return listCodes_();
}

function removeCode_(req) {
  var code = cleanCode_(req.code);
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_('Codes'), vals = sh.getDataRange().getValues();
    for (var i = vals.length - 1; i >= 1; i--) if (String(vals[i][0]) === code) sh.deleteRow(i + 1);
  } finally { lock.releaseLock(); }
  return listCodes_();
}

function getLog_(req) {
  var limit = Math.min(Number(req.limit) || LOG_LIMIT_DEFAULT, 5000);
  var sh = sheet_('Log'), last = sh.getLastRow();
  if (last < 2) return { ok: true, log: [] };
  var start = Math.max(2, last - limit + 1);
  var vals = sh.getRange(start, 1, last - start + 1, 5).getValues(), out = [];
  for (var i = vals.length - 1; i >= 0; i--) { // newest first
    out.push({ time: new Date(vals[i][0]).toISOString(), name: String(vals[i][1]), code: String(vals[i][2]),
               assignedTo: String(vals[i][3] || ''), type: String(vals[i][4] || '') });
  }
  return { ok: true, log: out };
}

/* ---------- helpers ---------- */

function findCode_(code) {
  var vals = sheet_('Codes').getDataRange().getValues();
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][0]).replace(/^'/, '') === code) return { row: i + 1, assignedTo: String(vals[i][1] || '') };
  }
  return null;
}

function appendLog_(name, code, assignedTo, type) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { sheet_('Log').appendRow([new Date(), safe_(name), safe_(code), safe_(assignedTo || ''), type]); }
  finally { lock.releaseLock(); }
}

function sheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(name === 'Codes' ? ['Code', 'Assigned To', 'Created', 'Note'] : ['Time', 'Name Entered', 'Code', 'Assigned To', 'Type']);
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

function sign_(subject, name, exp) {
  var raw = Utilities.computeHmacSha256Signature(subject + '|' + name + '|' + exp, secret_());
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
