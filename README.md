# Room Helper

**QR-based meeting room help and problem reporting for offices.**

Every meeting room gets a QR code sticker on the door. Scanning it on a phone opens that room's page — room-specific setup guides, a 3-tap problem report flow, and a live IT dashboard — all with no app to install and no account to create.

**Live demo:** https://roomhelper-six.vercel.app

---

## What it does

| Feature | Description |
|---|---|
| **Room page** | Scan → instant room-specific help for screen sharing and calls |
| **3-tap report** | Broken something? Pick the issue, see a quick fix, or report to IT |
| **Self-resolve tracking** | "That fixed it" is counted separately — IT sees what people fix themselves |
| **Room status board** | Live lobby screen showing which rooms have open issues (`/status`) |
| **Maintenance schedule** | IT marks a room offline with a return date — users see a banner (`/admin/maintenance`) |
| **Report history** | Last 5 reports per room, visible on the room page |
| **Device inventory** | Full AV register per room with check-in tracking and overdue alerts (`/inventory`) |
| **QR code sheet** | Printable A4 cards, one per room, generated in the browser (`/qr`) |
| **Built-in QR scanner** | Demo without printing — scan from the landing page |

---

## Tech stack

- **Frontend:** Plain HTML + vanilla JS + Tailwind CSS via CDN — no framework, no build step
- **Hosting:** Vercel (static deploy from GitHub, auto-deploys on push to `main`)
- **Backend:** Google Apps Script web app — appends rows to a Google Sheet
- **Storage:** Google Sheets — one tab for reports, one dashboard tab with formulas
- **No database, no server, no logins, no AI**

---

## Setup

### 1. Google Sheet

1. Create a new Google Sheet named **Room Helper**
2. Rename the first tab to **Reports**
3. Add these headers in row 1 (A–G): `Timestamp | Room | Category | Note | Status | Fixed on | IT note`
4. Column E (Status): Data → Data validation → Dropdown → `open`, `in progress`, `fixed`, `self-resolved`
5. Add a second tab named **Dashboard** with summary formulas (see `/apps-script/Code.gs` comments)

### 2. Apps Script

1. In the Sheet: **Extensions → Apps Script**
2. Paste the contents of [`apps-script/Code.gs`](apps-script/Code.gs)
3. **Deploy → New deployment**
   - Type: Web app
   - Execute as: Me
   - Who has access: **Anyone**
4. Copy the web app URL

### 3. Connect the app

In `app.js` line 2, replace the placeholder with your web app URL:
```js
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_ID/exec";
```

In `status.html`, do the same.

### 4. Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Click Deploy — no settings needed, it's a static site

### 5. Print QR codes

Go to `/qr` on your deployed URL → print the page → stick one card on each room door.

---

## Project structure

```
/index.html          Landing page with room list and QR scanner
/room.html           Room page (screen share, call help, report flow, history)
/status.html         Live room status board for lobby screens
/inventory.html      Device inventory register for IT
/admin-maintenance.html  Maintenance scheduling for IT
/qr.html             Printable QR code sheet
/rooms.js            All room data — single source of truth
/inventory.js        All device data — asset tags, models, check dates
/maintenance.js      Maintenance schedule data
/app.js              Room page logic
/vercel.json         URL rewrites (/r/:id, /status, /inventory, etc.)
/apps-script/Code.gs Google Apps Script (doGet + doPost)
```

---

## Rooms in the demo

| Room | Floor | Key equipment |
|---|---|---|
| Danube Room | 2nd floor | ClickShare, Logitech Rally Camera |
| Prater Room | 3rd floor | Barco ClickShare, Meeting Owl Pro |
| Kahlenberg Room | 4th floor | Apple TV AirPlay, Jabra Speak 750 |
| Phone Booth | 2nd floor | Solo booth, Jabra Evolve2 headset |

To add or change rooms, edit `rooms.js` and `inventory.js` only.

---

## Changing room data

All room help text lives in `rooms.js`. To update a room's setup steps or quick fixes, edit that file and push — no other files need to change.

---

Built as a proof-of-concept for an office IT and event tech role. Uses made-up office data.
