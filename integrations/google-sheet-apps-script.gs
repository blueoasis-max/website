/**
 * Blue Oasis lead log — Google Apps Script web app.
 *
 * Receives contact-form enquiries, Cal.com bookings and anonymised Ask Oasis
 * questions from blueoasis.me and adds each one as a row in this spreadsheet:
 * enquiries in the "Enquiries" tab, bookings in the "Bookings" tab, questions
 * in the "Questions" tab. Tabs and column headings are created automatically
 * from the first row the website sends. The Bookings columns
 * (including one per Cal.com booking question, headed with its identifier) are
 * set in src/lib/integrations/cal-booking.ts on the website, not here.
 *
 * Setup (full steps in SETUP-INTEGRATIONS.md):
 *   1. In the Google Sheet: Extensions → Apps Script. Delete the sample code
 *      and paste this whole file.
 *   2. Replace the SECRET value below with a long random string. Put the same
 *      string in .env.local as GOOGLE_SHEET_WEBHOOK_SECRET.
 *   3. Deploy → New deployment → type "Web app". Execute as: Me.
 *      Who has access: Anyone. Deploy, authorise, and copy the Web app URL into
 *      .env.local as GOOGLE_SHEET_WEBHOOK_URL.
 *   4. After editing this script later: Deploy → Manage deployments → edit →
 *      Version: New version, so the same URL keeps working.
 *
 * "Anyone" only means anyone with the URL can call the script; without the
 * matching SECRET it writes nothing. Keep the URL and the secret private.
 */

const SECRET = 'PASTE-A-LONG-RANDOM-SECRET-HERE';

const TABS = { enquiry: 'Enquiries', booking: 'Bookings', question: 'Questions' };

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (SECRET.indexOf('PASTE-') === 0 || !data || data.secret !== SECRET) {
      return json_({ ok: false, error: 'unauthorised' });
    }
    const tabName = TABS[data.type];
    if (!tabName || !data.row || typeof data.row !== 'object') {
      return json_({ ok: false, error: 'bad_request' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName(tabName) || book.insertSheet(tabName);
      const headers = sheet.getLastColumn() > 0
        ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String)
        : [];
      Object.keys(data.row).forEach(function (key) {
        if (headers.indexOf(key) === -1) headers.push(key);
      });
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sheet.setFrozenRows(1);

      const row = headers.map(function (h) {
        const value = data.row[h] == null ? '' : String(data.row[h]).slice(0, 5000);
        // Stop anything a visitor typed from being treated as a formula.
        return /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
      });
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'server_error' });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
