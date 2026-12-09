// Device inventory — one entry per physical device.
// id: unique slug used for QR codes and linking to reports
// assetTag: human-readable IT reference number
// lastChecked: ISO date of last IT inspection (update when IT checks the device)

const INVENTORY = {
  danube: [
    { id: "dan-display",  name: "75\" Display",         assetTag: "AV-001", type: "Display",   brand: "Samsung",  model: "QM75B",          lastChecked: "2026-11-10" },
    { id: "dan-clickshare", name: "ClickShare Button",  assetTag: "AV-002", type: "Sharing",   brand: "Barco",    model: "CX-30",           lastChecked: "2026-11-10" },
    { id: "dan-camera",   name: "Rally Camera",          assetTag: "AV-003", type: "Camera",    brand: "Logitech", model: "Rally Camera",    lastChecked: "2026-10-22" },
    { id: "dan-mic",      name: "Ceiling Mic",           assetTag: "AV-004", type: "Audio",     brand: "Logitech", model: "Rally Mic",       lastChecked: "2026-10-22" },
    { id: "dan-cable",    name: "USB-C Cable",           assetTag: "AC-011", type: "Cable",     brand: "Anker",    model: "USB-C 2m",        lastChecked: "2026-11-10" },
  ],
  prater: [
    { id: "pra-display",  name: "86\" Display",          assetTag: "AV-010", type: "Display",   brand: "LG",       model: "86UH5F",          lastChecked: "2026-11-05" },
    { id: "pra-clickshare", name: "ClickShare CX-50",   assetTag: "AV-011", type: "Sharing",   brand: "Barco",    model: "CX-50",           lastChecked: "2026-11-05" },
    { id: "pra-owl",      name: "Meeting Owl Pro",        assetTag: "AV-012", type: "Camera",    brand: "Owl Labs", model: "Meeting Owl Pro", lastChecked: "2026-10-15" },
    { id: "pra-soundbar", name: "Soundbar",               assetTag: "AV-013", type: "Audio",     brand: "Sonos",    model: "Arc",             lastChecked: "2026-10-15" },
  ],
  kahlenberg: [
    { id: "kah-display",  name: "65\" Display",          assetTag: "AV-020", type: "Display",   brand: "LG",       model: "65UH5F",          lastChecked: "2026-11-01" },
    { id: "kah-appletv",  name: "Apple TV",               assetTag: "AV-021", type: "Sharing",   brand: "Apple",    model: "Apple TV 4K",     lastChecked: "2026-11-01" },
    { id: "kah-jabra",    name: "Jabra Speak 750",        assetTag: "AV-022", type: "Audio",     brand: "Jabra",    model: "Speak 750",       lastChecked: "2026-10-20" },
    { id: "kah-hub",      name: "USB-C Hub",              assetTag: "AC-030", type: "Cable",     brand: "Belkin",   model: "Connect Pro Hub", lastChecked: "2026-11-01" },
  ],
  phonebooth: [
    { id: "pb-monitor",   name: "27\" Monitor",           assetTag: "AV-030", type: "Display",   brand: "Dell",     model: "U2722D",          lastChecked: "2026-11-08" },
    { id: "pb-headset",   name: "Jabra Evolve2 Headset",  assetTag: "AV-031", type: "Audio",     brand: "Jabra",    model: "Evolve2 55",      lastChecked: "2026-11-08" },
    { id: "pb-webcam",    name: "Webcam",                 assetTag: "AV-032", type: "Camera",    brand: "Logitech", model: "C920",            lastChecked: "2026-10-30" },
    { id: "pb-cable",     name: "USB-C Cable",            assetTag: "AC-040", type: "Cable",     brand: "Anker",    model: "USB-C 1m",        lastChecked: "2026-11-08" },
  ]
};

const TYPE_ICONS = {
  "Display": "🖥️",
  "Sharing": "📡",
  "Camera":  "📷",
  "Audio":   "🎙️",
  "Cable":   "🔌"
};

function getRoomInventory(roomId) {
  return INVENTORY[roomId] || [];
}

function getDevice(deviceId) {
  for (const roomId in INVENTORY) {
    const device = INVENTORY[roomId].find(d => d.id === deviceId);
    if (device) return { ...device, roomId };
  }
  return null;
}

function daysSinceChecked(lastChecked) {
  const diff = Date.now() - new Date(lastChecked).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}
