/**
 * Tejora Media: saves contact form entries to this Google Sheet.
 *
 * Setup (once):
 *  1. Open the Google Sheet, then Extensions > Apps Script.
 *  2. Replace everything in Code.gs with this file and set SECRET below.
 *     Use the same value as GOOGLE_SHEETS_SECRET on Vercel.
 *  3. Deploy > New deployment > type "Web app".
 *     Execute as: Me. Who has access: Anyone. Then Deploy and allow access.
 *  4. Copy the Web app URL (ends in /exec) into GOOGLE_SHEETS_WEBHOOK_URL on Vercel.
 *
 * If you edit this script later, use Deploy > Manage deployments > Edit >
 * Version: New version, so the URL stays the same.
 */

const SECRET = "PASTE-THE-SAME-SECRET-AS-ON-VERCEL";
const SHEET_NAME = "Leads";
const COLUMNS = [
  ["Received", null],
  ["Name", "name"],
  ["Phone", "phone"],
  ["Email", "email"],
  ["Business", "business"],
  ["Services", "services"],
  ["Package", "package"],
  ["Message", "message"],
  ["Page", "page"],
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return reply({ ok: false, error: "Wrong secret" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(COLUMNS.map(([title]) => title));
        sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
        sheet.setFrozenRows(1);
      }
      sheet.appendRow(COLUMNS.map(([, key]) => (key ? asText(data[key]) : new Date())));
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  }
}

/** Keeps values as plain text, so "+91…" stays a phone number and nothing runs as a formula. */
function asText(value) {
  const text = value == null ? "" : String(value).slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
