// Google Apps Script - paste into the script editor of a Google Sheet (Extensions > Apps Script)
const SHEET_NAME = 'Submissions';
const FOLDER_NAME = 'Timesheet Signatures';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return ok_();                      // honeypot: bots fill this
    const name = String(d.name || '').trim().slice(0, 100);
    const date = String(d.date || '').slice(0, 10);
    if (!name || !date || !/^data:image\/png;base64,/.test(d.signature || '')) return ok_();
    if (d.signature.length > 400000) return ok_();    // size guard

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0)
      sh.appendRow(['Timestamp', 'Full name', 'Date finished', 'Document', 'Comments', 'Signature file']);

    const bytes = Utilities.base64Decode(d.signature.split(',')[1]);
    const blob = Utilities.newBlob(bytes, 'image/png', name + ' - ' + date + ' - ' + Date.now() + '.png');
    const it = DriveApp.getFoldersByName(FOLDER_NAME);
    const folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
    const file = folder.createFile(blob);

    sh.appendRow([new Date(), name, date, String(d.document || '').slice(0, 200),
                  String(d.comments || '').slice(0, 1000), file.getUrl()]);
    return ok_();
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok: false, error: String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}
function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ok: true}))
    .setMimeType(ContentService.MimeType.JSON);
}
