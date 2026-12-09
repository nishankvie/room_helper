// Maintenance schedule — edit this file to put a room in/out of maintenance.
// Set active: true and fill until with an ISO date string.
// Set active: false (or leave the array empty) when the room is back online.

const MAINTENANCE = [
  // Example — uncomment to test:
  // { roomId: "prater", reason: "AV system replacement", until: "2026-12-15T18:00:00", active: true },
];

function getRoomMaintenance(roomId) {
  const now = new Date();
  return MAINTENANCE.find(m =>
    m.active &&
    m.roomId === roomId &&
    new Date(m.until) > now
  ) || null;
}
