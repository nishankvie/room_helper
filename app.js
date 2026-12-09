// Replace with your deployed Apps Script web app URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzbGZvi3BYEfKkjahQHAbOSPa16rOQ0WqNR6DXrc4I3tK_ogbc5KNH2sPzumRyHLPvPXw/exec";

const CATEGORIES = [
  "No signal on screen",
  "Screen sharing",
  "Camera",
  "Audio / mic",
  "Wi-Fi",
  "Cables / adapters missing",
  "Other"
];

const CATEGORY_ICONS = {
  "No signal on screen": "🖥️",
  "Screen sharing": "📡",
  "Camera": "📷",
  "Audio / mic": "🎙️",
  "Wi-Fi": "📶",
  "Cables / adapters missing": "🔌",
  "Other": "❓"
};

let currentRoom = null;
let selectedCategory = null;

function init() {
  const params = new URLSearchParams(window.location.search);
  // Try ?id= param first, then extract from /r/:id path (Vercel rewrite keeps path in browser URL)
  let id = params.get("id");
  if (!id) {
    const match = window.location.pathname.match(/^\/r\/([^/]+)$/);
    if (match) id = match[1];
  }

  if (!id) {
    showNotFound();
    return;
  }

  currentRoom = ROOMS.find(r => r.id === id);

  if (!currentRoom) {
    showNotFound();
    return;
  }

  document.title = currentRoom.name + " · Room Helper";
  document.getElementById("room-name").textContent = currentRoom.name;
  document.getElementById("room-floor").textContent = currentRoom.floor;

  const eqEl = document.getElementById("room-equipment");
  currentRoom.equipment.forEach(item => {
    const chip = document.createElement("span");
    chip.className = "text-xs bg-white/20 rounded-full px-2.5 py-0.5 text-white/90";
    chip.textContent = item;
    eqEl.appendChild(chip);
  });

  buildStepList("share-steps", currentRoom.shareSteps);
  buildStepList("call-steps", currentRoom.callSteps);
  buildCategoryButtons();

  // Check maintenance
  const maint = getRoomMaintenance(currentRoom.id);
  if (maint) {
    document.getElementById("maintenance-banner").classList.remove("hidden");
    document.getElementById("maintenance-reason").textContent = maint.reason;
    const until = new Date(maint.until);
    document.getElementById("maintenance-until").textContent =
      "Back online: " + until.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }) +
      " at " + until.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    document.getElementById("main-tiles").classList.add("hidden");
  }

  document.getElementById("room-view").classList.remove("hidden");
  document.getElementById("room-view").classList.add("flex", "flex-col");
}

function buildStepList(containerId, steps) {
  const el = document.getElementById(containerId);
  steps.forEach((step, i) => {
    const li = document.createElement("li");
    li.className = "flex gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100";
    li.innerHTML = `
      <span class="flex-shrink-0 w-7 h-7 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center">${i + 1}</span>
      <span class="text-sm text-gray-700 leading-relaxed">${step}</span>
    `;
    el.appendChild(li);
  });
}

function buildCategoryButtons() {
  const container = document.getElementById("category-buttons");
  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-left flex items-center gap-3 active:scale-[0.98] transition-transform";
    btn.innerHTML = `
      <span class="text-2xl">${CATEGORY_ICONS[cat]}</span>
      <span class="font-medium text-gray-800 text-sm">${cat}</span>
      <span class="ml-auto text-gray-300 text-xl">›</span>
    `;
    btn.onclick = () => selectCategory(cat);
    container.appendChild(btn);
  });
}

function selectCategory(cat) {
  selectedCategory = cat;
  const fixes = currentRoom.quickFixes[cat] || ["Check the category and try again."];

  document.getElementById("quickfix-title").textContent = cat;
  const stepsEl = document.getElementById("quickfix-steps");
  stepsEl.innerHTML = "";
  fixes.forEach((fix, i) => {
    const li = document.createElement("li");
    li.className = "flex gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100";
    li.innerHTML = `
      <span class="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">${i + 1}</span>
      <span class="text-sm text-gray-700 leading-relaxed">${fix}</span>
    `;
    stepsEl.appendChild(li);
  });

  if (cat === "Other") {
    document.getElementById("note-hint").textContent = "Please describe what's wrong (required).";
  } else {
    document.getElementById("note-hint").textContent = "Optional — add details to help IT.";
  }
  document.getElementById("note-field").value = "";

  showSection("quickfix");
}

function selfResolved() {
  sendReport("self-resolved", "");
}

function submitReport() {
  const note = document.getElementById("note-field").value.trim();
  const honeypot = document.getElementById("website").value;

  if (honeypot) {
    // Bot detected — fake success
    showSection("confirm");
    return;
  }

  if (selectedCategory === "Other" && !note) {
    document.getElementById("note-field").focus();
    document.getElementById("note-field").classList.add("ring-2", "ring-red-400");
    return;
  }
  document.getElementById("note-field").classList.remove("ring-2", "ring-red-400");

  sendReport("open", note);
}

function sendReport(status, note) {
  // Show confirmation immediately (optimistic UI)
  showSection("confirm");

  const payload = {
    room: currentRoom.id,
    category: selectedCategory,
    note: note.slice(0, 300),
    status: status,
    website: document.getElementById("website").value
  };

  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("timeout")), 7000)
  );

  if (APPS_SCRIPT_URL === "YOUR_APPS_SCRIPT_URL_HERE") {
    // Dev mode: log to console instead of sending
    console.log("[Room Helper] Report (dev mode, not sent):", payload);
    return;
  }

  Promise.race([
    fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload)
    }),
    timeout
  ]).catch(() => {
    // Only show error if the user is still on the confirmation screen
    if (document.getElementById("section-confirm").style.display !== "none") {
      showSection("error");
    }
  });
}

// --- Navigation ---

function showNotFound() {
  document.getElementById("not-found").classList.remove("hidden");
  document.getElementById("not-found").classList.add("flex");
}

const SECTIONS = ["share", "call", "report", "quickfix", "note", "confirm", "error"];

function showSection(name) {
  SECTIONS.forEach(s => {
    document.getElementById("section-" + s).classList.add("hidden");
  });
  document.getElementById("main-tiles").classList.add("hidden");
  document.getElementById("section-" + name).classList.remove("hidden");
  window.scrollTo(0, 0);
}

function showMain() {
  SECTIONS.forEach(s => {
    document.getElementById("section-" + s).classList.add("hidden");
  });
  document.getElementById("main-tiles").classList.remove("hidden");
  window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", init);
