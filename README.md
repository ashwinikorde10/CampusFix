# CampusFix – Smart Campus Issue Management System

CampusFix is a web app for college students to report campus problems (broken fans, damaged benches, projector failures, Wi-Fi issues, water leakage, cleanliness problems) without having to know which department to contact.

A built-in **rule-based decision engine** analyzes each report and automatically:

- Assigns the correct **department** (Electrical, Plumbing, IT/Network, Housekeeping, Safety, etc.)
- Detects the **priority** (Low, Medium, High, or Emergency) based on urgency, category risk, and safety keywords found in the description
- **Explains why** that priority was selected
- Recommends a **next action** for the department

Built with plain HTML, CSS, and vanilla JavaScript. All data persists in the browser's LocalStorage — no backend, no external APIs, no fake AI.

## Modules

| Module | What it does |
|---|---|
| **Dashboard** | Live counters for total, pending, resolved, and high-priority reports, plus a recent-reports table. Updates automatically after every change. |
| **Report Issue** | Validated form: student name, issue title, category, description, building, room/area, urgency. After submitting, the decision-engine panel shows the assigned department, priority, reasoning, and recommended action. |
| **Track Issue** | Students enter their unique Issue ID (e.g. `CF-2025-001`) to see status on a progress tracker (Submitted → In Progress → Resolved) plus full report details. |
| **Admin** | Lists every report with status filters (All / Pending / In Progress / Resolved). Status dropdowns update reports instantly. |
| **Analytics** | CSS bar charts for issues by category, most affected buildings, priority breakdown, and status breakdown. |

## How to Run

**Option 1 – just open the file.**
Double-click `index.html`. The app works directly from the file system because everything is client-side.

**Option 2 – run a local server (recommended).**

```bash
# If you have Node.js, use the included Vite setup:
npm install
npm run dev        # starts a dev server, usually http://localhost:5173

# Or with Python 3:
python3 -m http.server 8080
# then open http://localhost:8080
```

## How to Test

1. **Dashboard loads with sample data** — on first visit, 8 realistic demo reports are seeded automatically. Verify the four stat cards and the recent-reports table.
2. **Validation** — open *Report Issue* and submit the empty form. Each field shows a specific error message. Try a 1-character name or a 3-character description.
3. **Decision engine** — submit a report with description containing "sparks" or "smoke" and confirm the priority becomes **Emergency** with an explanation. Then submit a Low-urgency "Broken bench" report and confirm it stays **Low**.
4. **Issue ID** — after submitting, note the generated ID (e.g. `CF-2025-009`), open *Track Issue*, and look it up. Try a made-up ID to see the error message.
5. **Admin updates** — change a report's status dropdown and confirm the badges, dashboard counters, and analytics update immediately.
6. **Filters** — on the Admin view, click each status filter and verify the table narrows correctly.
7. **Persistence** — refresh the page; all changes survive. Submit a report, close the browser, reopen — it is still there.
8. **Reset demo data** — click the button on the Dashboard to restore the original 8 sample reports.
9. **Responsive** — resize below 760px: the nav collapses into a hamburger menu, stat cards stack, and tables scroll horizontally.

## How to Deploy

The app is three static files (`index.html`, `style.css`, `script.js`), so any static host works:

- **Netlify** — drag and drop the project folder at app.netlify.com, or run `npm run build` and deploy the `dist/` folder.
- **Vercel** — `npx vercel` from the project root (framework preset: "Other").
- **GitHub Pages** — push the files to a repository, then enable Pages from the repo settings.

No environment variables or server configuration are needed.

## Project Structure

```
index.html   # all five views (dashboard, report, track, admin, analytics)
style.css    # design tokens, layout, components, responsive breakpoints
script.js    # storage layer, decision engine, validation, rendering, events
README.md
```

## Notes for Judges

- The decision engine is **deterministic rule-based JavaScript**, not an AI API. Every decision is explainable and shown to the user.
- All user text is HTML-escaped before rendering to prevent script injection.
- Data survives reloads via LocalStorage; corrupted or unexpected stored data is handled gracefully (falls back to an empty list).
