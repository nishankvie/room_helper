# Room Helper: QR-based meeting-room help and problem reporting (project spec)

## 1. What this is

A small, low-maintenance tool for an office. Every meeting room gets a QR code sticker. Scanning it on a phone opens that room's page with:

1. **Room-specific help:** how to share your screen and start a video call *in this room*, plus fixes for common problems.
2. **A 3-tap problem report:** tap "Something's broken", pick what's wrong, send. The room is filled in automatically.

Reports go straight into a **Google Sheet**, which works as the IT dashboard: a list of reports with a status column, plus a summary tab showing which rooms break most often and what usually fails.

**The problem it solves:** meeting-room tech fails right before meetings. People don't report problems, they just move rooms, so the next person hits the same issue. The IT person is only in the office part-time. This tool lets people help themselves and gives IT one clear list of what's actually broken.

**Design principle:** small, free, no servers or databases, built on tools an office already uses, and easy for the next person to take over.

**Context:** proof-of-concept demo for a job application (office IT and event tech student role). It must look clean on a phone and be demoable in 60 seconds. Use generic, made-up office data. No real company names, logos or people.

## 2. Tech stack

- **Static website:** plain HTML, CSS and vanilla JavaScript (no framework, no build step). Tailwind via CDN is fine for styling.
- **Hosting:** Vercel (static deploy from a GitHub repo).
- **Reports:** Google Apps Script web app that appends a row to a Google Sheet.
- **QR codes:** generated in the browser with a small QR library from a CDN (e.g. `qrcode` on jsDelivr).
- No database, no backend server, no user accounts, no AI.

## 3. File structure

```
/index.html        → simple landing page listing all rooms (for the demo)
/room.html         → the room page; reads the room id from the URL
/qr.html           → printable QR code sheet
/rooms.js          → all room data (single source of truth)
/app.js            → room page logic + report sending
/styles.css        → (optional) small extra styles
/vercel.json       → rewrite /r/:id → /room.html?id=:id (clean QR links)
/apps-script/Code.gs → the Google Apps Script (kept in the repo for reference)
/README.md
```

## 4. Room data (`rooms.js`)

An array of rooms. Each room has:
- `id` (slug, e.g. `danube`)
- `name` (e.g. "Danube Room"), `floor`
- `equipment` (list, e.g. ["75\" display", "ClickShare", "USB-C cable on table", "Logitech Rally camera", "ceiling mic"])
- `shareSteps` (list of short steps: how to share your screen here)
- `callSteps` (list of short steps: how to start a Teams/Zoom/Meet call here)
- `quickFixes` (an object keyed by problem category, each with 2–3 short steps specific to this room)

Create 4 made-up rooms (e.g. Danube, Prater, Kahlenberg, Phone Booth) with realistic, slightly different equipment. To change any room's help text, you only edit this file.

## 5. Pages and flows

### 5.1 Room page `/r/[id]` (mobile-first, the main screen)
- Header: room name, floor, small equipment list.
- Three large tiles:
  - **"Share my screen"** → shows `shareSteps`
  - **"Start a call"** → shows `callSteps`
  - **"Something's broken"** → starts the report flow
- If the id is unknown, show "Room not found" with a link to the room list.

### 5.2 Report flow (on the room page)
1. **Pick what's wrong:** big buttons with short labels: No signal on screen · Screen sharing · Camera · Audio / mic · Wi-Fi · Cables / adapters missing · Other.
2. **Quick fix first:** show this room's `quickFixes` for that category (2–3 steps). This is plain lookup from `rooms.js`, not AI.
   - **"That fixed it"** → sends a report with status `self-resolved`
   - **"Still broken, report it"** → goes to step 3
3. **Optional note:** one text field ("Anything else?"), required only for "Other". Button: **Send**.
4. **Confirmation:** "Thanks, IT has been notified. If you need a room right now, try another one." Plus a "Back to room" link.

Sending must feel instant: show the confirmation right away and send in the background. If sending fails, show "Couldn't send, please tell IT directly" (never fail silently).

Add a hidden honeypot field so basic spam bots are ignored.

### 5.3 QR sheet `/qr.html`
A printable page with one card per room: room name, a large QR code linking to the full production URL `/r/[id]`, and the line "Scan for help or to report a problem". Print CSS: A4, 2 cards per page, no browser headers needed.

### 5.4 Landing page `/`
A simple list of rooms linking to each room page, plus one sentence explaining the tool. (Useful in the demo and for people who open the link on a laptop.)

## 6. Google Sheet + Apps Script

### 6.1 Sheet tab "Reports"
Columns: `Timestamp | Room | Category | Note | Status | Fixed on | IT note`
- **Status** column: dropdown (data validation) with `open`, `in progress`, `fixed`, `self-resolved`.
- Conditional formatting: `open` = light red, `in progress` = light yellow, `fixed`/`self-resolved` = light green.
- Freeze the header row; newest rows at the bottom.

### 6.2 Apps Script (`Code.gs`)
- A `doPost(e)` function that:
  - parses the JSON body (`room`, `category`, `note`, `status`, `website` honeypot)
  - ignores the request if the honeypot is filled
  - checks that `room` and `category` are from the allowed lists
  - trims the note to 300 characters
  - appends a row with the current timestamp and status (`open` or `self-resolved`)
  - returns a small JSON response `{ ok: true }`
- Deploy as a **Web app**: Execute as *Me*, Access *Anyone*. Put the web app URL in `app.js` as a constant.

**Important gotcha:** to avoid CORS preflight problems with Apps Script, send the request from the browser with `fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(data) })`. With `no-cors` the response can't be read, so treat a resolved fetch as success and a thrown error as failure.

### 6.3 Sheet tab "Dashboard"
Built with formulas only (updates automatically):
- **Open reports right now** (count of `open` + `in progress`)
- **Reports in the last 30 days**
- **Fixed by people themselves** (count and % of `self-resolved`)
- **Most problematic room** (room with the most reports in 30 days)
- **Table + bar chart:** reports per room
- **Table + bar chart:** reports per category

### 6.4 Optional (only if everything else is done)
In Apps Script, send an email to an IT address (`MailApp.sendEmail`) when a new `open` report arrives, with the room, category and a link to the sheet.

## 7. Demo data
Fill the "Reports" tab with ~40 made-up rows over the last 30 days so the dashboard tells a story: one room (e.g. Prater) clearly has the most problems (mostly "No signal"), and around a third of reports are `self-resolved`.

## 8. Out of scope (do NOT build)
Databases, logins, AI features, native apps, device inventory, integrations with real AV hardware, multiple languages. Keep it small.

## 9. Build order
1. `rooms.js` with 4 rooms, and the room page with the three tiles (mobile-first).
2. Report flow (UI only, logging to the console).
3. Google Sheet + Apps Script; connect the Send button; test that rows appear.
4. Status dropdown, colours and the Dashboard tab with charts; add demo data.
5. QR sheet page and the `/r/:id` rewrite in `vercel.json`.
6. Deploy to Vercel; print a QR code and test by scanning with a real phone.
7. Polish: loading/confirmation states, favicon, README with a screenshot and setup steps.

## 10. Done when
- Scanning a printed QR code opens the right room page on a phone in under 2 seconds.
- A standard report takes 3 taps and appears in the Sheet within a few seconds.
- "That fixed it" is counted as self-resolved on the Dashboard.
- The Dashboard clearly shows the most problematic room and the most common problem.
- Changing a room's help text only needs an edit in `rooms.js`.
- The README explains the idea in 3 sentences and lists the setup steps (Sheet, Apps Script deploy, Vercel).

## 11. 60-second demo script (for a screen recording)
1. Show a printed QR card and scan it with a phone (5 s).
2. Room page: tap "Share my screen" and show the steps (10 s).
3. Back → "Something's broken" → "No signal" → room-specific quick fix → "Still broken, report it" → Send (20 s).
4. Switch to the laptop: the new row appears in the Sheet; set it to "in progress" (10 s).
5. Show the Dashboard tab: Prater has the most problems, about a third of issues were fixed by people themselves (15 s).
