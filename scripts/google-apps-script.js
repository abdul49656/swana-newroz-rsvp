/**
 * SWANA Newroz RSVP — Google Apps Script
 *
 * Setup Instructions:
 * 1. Create a new Google Sheet with the following headers in Row 1:
 *    Timestamp | First Name | Last Name | Bringing Food | Food Type | Servings
 *
 * 2. In the Google Sheet, go to: Extensions → Apps Script
 *
 * 3. Delete any existing code and paste this entire file.
 *
 * 4. Click "Deploy" → "New deployment"
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Click "Deploy" and authorize when prompted.
 *
 * 5. Copy the Web App URL.
 *
 * 6. In your project, create a .env.local file with:
 *    GOOGLE_SCRIPT_URL=<paste URL here>
 *
 * 7. On Vercel, add GOOGLE_SCRIPT_URL as an Environment Variable.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var timestamp = new Date().toLocaleString("en-US", {
      timeZone: "America/New_York",
      dateStyle: "short",
      timeStyle: "short",
    });

    sheet.appendRow([
      timestamp,
      data.firstName || "",
      data.lastName || "",
      data.bringingFood ? "Yes" : "No",
      data.foodType || "",
      data.servings !== null && data.servings !== undefined ? data.servings : "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function — run manually to verify the sheet works
function testAppend() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    new Date().toLocaleString(),
    "Test",
    "User",
    "Yes",
    "main",
    "6",
  ]);
  Logger.log("Test row appended successfully.");
}
