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

var ROOM_NAMES = {
  "danube": "Danube Room",
  "prater": "Prater Room",
  "kahlenberg": "Kahlenberg Room",
  "phonebooth": "Phone Booth"
};

var ROOM_FLOORS = {
  "danube": "2nd floor",
  "prater": "3rd floor",
  "kahlenberg": "4th floor",
  "phonebooth": "2nd floor"
};

// GET — returns current status for all rooms (used by status board)
function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Reports");
  var data = sheet.getDataRange().getValues();

  // Find the most recent open/in-progress report per room
  var roomStatus = {};
  ALLOWED_ROOMS.forEach(function(id) {
    roomStatus[id] = { id: id, name: ROOM_NAMES[id], floor: ROOM_FLOORS[id], status: "clear", category: "", note: "", timestamp: "" };
  });

  // Walk rows bottom-up, pick the latest active report per room
  for (var i = data.length - 1; i >= 1; i--) {
    var row = data[i];
    var room = row[1];
    var category = row[2];
    var note = row[3];
    var status = row[4];
    var ts = row[0];

    if (ALLOWED_ROOMS.indexOf(room) === -1) continue;
    if (roomStatus[room].status !== "clear") continue;

    if (status === "open" || status === "in progress") {
      roomStatus[room].status = status;
      roomStatus[room].category = category;
      roomStatus[room].note = note;
      roomStatus[room].timestamp = ts ? ts.toString() : "";
    }
  }

  // If ?room= param given, return last 5 reports for that room
  var roomFilter = e && e.parameter && e.parameter.room;
  if (roomFilter) {
    if (ALLOWED_ROOMS.indexOf(roomFilter) === -1) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Unknown room" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    var history = [];
    for (var j = data.length - 1; j >= 1 && history.length < 5; j--) {
      var r = data[j];
      if (r[1] === roomFilter) {
        history.push({ timestamp: r[0] ? r[0].toString() : "", category: r[2], note: r[3], status: r[4] });
      }
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, history: history }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  var result = ALLOWED_ROOMS.map(function(id) { return roomStatus[id]; });
  return ContentService.createTextOutput(JSON.stringify({ ok: true, rooms: result }))
    .setMimeType(ContentService.MimeType.JSON);
}

// POST — append a new report row
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    if (data.website && data.website.trim() !== "") return ok();

    if (!data.room || !data.category) return error("Missing fields");
    if (ALLOWED_ROOMS.indexOf(data.room) === -1) return error("Unknown room");
    if (ALLOWED_CATEGORIES.indexOf(data.category) === -1) return error("Unknown category");

    var note = (data.note || "").toString().trim().slice(0, 300);
    var status = data.status === "self-resolved" ? "self-resolved" : "open";

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Reports");
    sheet.appendRow([new Date(), data.room, data.category, note, status, "", ""]);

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
