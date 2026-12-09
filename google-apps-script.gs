/**
 * Optional 2-Minute Zero-OAuth Google Sheets Sync
 * 1. Open your Google Sheet -> Extensions -> Apps Script
 * 2. Paste this code -> Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone)
 * 3. Copy the Web App URL into GOOGLE_SHEETS_WEBHOOK_URL in Vercel Environment Variables
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var payload = JSON.parse(e.postData.contents);
    var headers = payload.headers || [];
    var row = payload.row || [];

    if (sheet.getLastRow() === 0 && headers.length > 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#EAF5EE");
    }
    sheet.appendRow(row);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
