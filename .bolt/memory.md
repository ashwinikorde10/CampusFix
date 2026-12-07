# Project memory

## Product intent & audience

- **CampusFix** — Smart Campus Issue Management System (hackathon "Campus" category).
- Students report campus problems (broken fans, benches, projectors, Wi-Fi, leaks, cleanliness); system auto-assigns department, priority, recommended action.
- Two audiences: students (report + track issues) and admins (view reports, update status).
- Must be a complete, fully working app — no placeholders, no fake AI claims.

## Brand personality & voice

- Professional, practical, hackathon-credible: real functionality and transparent logic over visual flash.
- Trustworthy/transparent tone — decision engine explains *why* each priority was chosen.

## Visual design & UX direction

- Clean professional dashboard aesthetic: blue/neutral palette, consistent typography, card-based layout.
- Five views: Dashboard, Report Issue, Track Issue, Admin, Analytics; top nav collapses to hamburger + stacked cards on mobile.
- Dashboard stat cards (total, pending, resolved, high-priority) update automatically after every data change.
- Report form has per-field inline error messages; on submit, decision-engine panel shows department, priority, action, and explanation.
- Track view: Submitted → In Progress → Resolved progress tracker; IDs formatted `CF-YYYY-NNN`.
- Admin: report table with status filters and inline status dropdowns.
- Analytics: animated bar charts (category, buildings, priority, status).
- Toast notifications and confirmation dialogs as shared UI components.

## Decisions, constraints & rationale

- **Stack migrated to React (Vite + TS)**: original user requirement was vanilla HTML/CSS/JS, but latest request asked to replace placeholder `App.tsx` and build the full app in React components — React version is now canonical; old standalone files removed.
- Styling via `index.css` on top of Tailwind directives; Lucide icons per `.bolt/prompt` defaults (no extra UI packages).
- Decision engine: rule-based keyword scanning of description for safety terms ("sparks", "smoke", "gas leak"…) forces Emergency priority; urgency + category risk combine for low/medium/high. Every decision includes reasons. Explicitly not presented as AI.
- LocalStorage persistence; 8 realistic demo reports seed on first visit; "Reset demo data" button with confirmation dialog restores them.
- README includes run instructions, 9-step test checklist, and deployment notes (Netlify/Vercel/GitHub Pages).
- Type-check and production build verified passing; runtime click-through not tested in environment (flagged to user for manual visual pass).

## Open questions & assumptions

- Assumes single-browser, single-user usage (LocalStorage has no multi-device sync).
- No authentication — admin view is open; fine for hackathon demo, would need auth for real deployment.
- Department mapping rules and keyword lists are hard-coded; extensibility (custom categories/buildings) is unaddressed.
- Status limited to Pending / In Progress / Resolved; no timestamps, staff assignment, or notifications.
- Runtime behavior not yet visually confirmed by user across all five views.