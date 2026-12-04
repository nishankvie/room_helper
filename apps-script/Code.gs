var ALLOWED_ROOMS = ["danube", "prater", "kahlenberg", "phonebooth"];
var ALLOWED_CATEGORIES = [
  "No signal on screen",
  "Screen sharing",
  "Camera",
  "Audio / mic",
  "Wi-Fi",
  "Cables / adapters missing",
  "Other"
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Honeypot check
    if (data.website && data.website.trim() !== "") {
      return ok();
    }

    // Validate required fields
    if (!data.room || !data.category) return error("Missing fields");
    if (ALLOWED_ROOMS.indexOf(data.room) === -1) return error("Unknown room");
    if (ALLOWED_CATEGORIES.indexOf(data.category) === -1) return error("Unknown category");

    var note = (data.note || "").toString().trim().slice(0, 300);
    var status = data.status === "self-resolved" ? "self-resolved" : "open";

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Reports");
    sheet.appendRow([
      new Date(),
      data.room,
      data.category,
      note,
      status,
      "",
      ""
    ]);

    // Optional: email IT on new open reports
    // if (status === "open") {
    //   MailApp.sendEmail("it@youroffice.example", "New room report: " + data.room,
    //     "Room: " + data.room + "\nCategory: " + data.category + "\nNote: " + note +
    //     "\n\nSee the sheet: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID"
    //   );
    // }

    return ok();
  } catch (err) {
    return error(err.toString());
  }
}

function ok() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function error(msg) {
  return ContentService.createTextOutput(JSON.stringify({ ok: false, error: msg }))
    .setMimeType(ContentService.MimeType.JSON);
}
