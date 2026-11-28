# Project memory

## Product intent & audience

- TaleemTrack: scholarship discovery, eligibility checking, and application tracking web app.
- Audience: university students.
- Goal: simple, stable, beginner-friendly single-page app with professional landing page + dashboard.

## Brand personality & voice

- Professional, trustworthy, education-focused.
- Demo data is clearly labeled as fictional/unverified; no claims that opportunities are verified.

## Visual design & UX direction

- Stack: React + Vite + TypeScript + Tailwind CSS + Lucide icons.
- Color scheme: clean white and blue; modern professional education platform aesthetic.
- Professional typography; card-based layouts; stat cards on dashboard.
- Landing page: hero with dashboard-preview mock, feature cards, how-it-works, CTAs to dashboard.
- Dashboard: persistent sidebar navigation; responsive (laptop + mobile).
- Application Tracker: kanban board (Applied/Pending/Completed) on desktop; stacked cards on mobile.
- Profile-strength meter and completion bar shown on profile and dashboard.
- Toast notifications used for user feedback.

## Decisions, constraints & rationale

- State persistence via localStorage only — no accounts, no backend, fully offline.
- Global React context shares one student profile and tracker state across all dashboard pages.
- No paid API dependencies; no external services.
- Demo data: 6 scholarships with fictional amounts/deadlines/requirements/documents; 10 common scholarship documents.
- All navigation, buttons, filters, and forms must be functional — no broken links, no console errors.
- Production build must pass cleanly (unused imports removed).
- Scope intentionally limited to frontend core functionality; no unnecessary complex features.

## Open questions & assumptions

- Scholarships and deadlines are demo-only; no real-world verification assumed.
- Data stored locally per-browser; no sync or multi-device continuity.
- No authentication or user accounts planned at this stage.