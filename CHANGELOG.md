# Changelog

All notable changes to PineTask are documented in this file.

## Unreleased: code cleanup and polish

### Fixed

- **15-minute tasks** can be ticked, dragged and resized in the Day Schedule on the first try (A1).
- **Schedule pills** are one vertically centred row again, as in v1, at every duration and when side by side (A2).
- **Colour, priority and deadline now stick** after adding a task, and **every field can be edited** afterwards: name, colour, priority, duration, deadline and project (A3 / B2). A failed save reverts with a toast.
- A task is the **same colour in the list and the schedule** (a linked deadline's colour wins in both).
- **Resizing a task sends one request** instead of one per pixel moved, so the final duration is always right.
- **Deadlines**: the start date is required, defaults to today and cannot be after the due date. The old inline form silently failed when no start date was given. "Due today" is correct before noon.
- **Font preference** applies on every page from the moment the app starts, not only after opening Settings.
- **Dark mode**: the Week / Month toggle and the week-strip day cells are readable.
- **Day notes** autosave after a pause and no longer follow you to the next day if you switch date mid-edit.
- Blocked times now draw in the schedule (they read fields that did not exist). The week strip shows task dots for every day of the week.
- Failed requests show a toast instead of failing silently, across the dashboard, teams, projects and scheduling.

### Changed

- **Completed tasks move to the bottom** of Unscheduled and Scheduled with a soft animation.
- Add Task keeps the selected deadline and project for the next task and says so.
- Design rules restored: 14px SVG rounded-square checkbox, pill-shaped colour swatches that fill the column and do not shift, SVG icons instead of text glyphs, warm shimmer skeleton, cream toasts, 200ms modals, app-styled confirmation dialogs.
- Analytics is hidden from the top bar and sidebar for now; the page and its code remain at `/analytics`.
- Signing in no longer bounces back to the login page, and a wrong password shows "Invalid email or password" instead of reloading.
- Dark theme reworked: warm charcoal backgrounds and softer task, deadline and priority colours in the same hues as the light theme.
- Tickboxes have a white background and are 12px inside schedule pills so they clear the pill border.
- Fireworks only fire when you tick off the last task of a day, not every time a completed day is opened.

### Performance

- Removed the 300ms transition on every element; hovers take 150ms and the light/dark fade is kept.
- Pages other than the landing page and dashboard load on demand, with prefetch on hover. Main bundle 425 kB to 303 kB (114.5 to 92.5 kB gzipped).
- Logos are 12 kB WebP files instead of 112 to 119 kB PNGs.
- Returning to the dashboard paints instantly from memory and refreshes in the background.
- Deadline add, edit and delete no longer refetch the whole dashboard (6 requests each).
- `prefers-reduced-motion` is respected.

### Internal

- One data layer (`src/api/` + mappers) and one frontend shape (camelCase); optimistic hooks with rollback.
- `DashboardPage` reduced from 491 lines of handlers to hooks plus layout; the Day Schedule is split into grid, pill and a drag/resize hook.
- Shared `Checkbox`, `PriorityTag`, `TaskColorSwatches`, `Card`, `SectionLabel`, icons module, one drag helper, one colour resolver.
- Dead code removed; half-built features parked in `src/_parked/`.
- ESLint, Prettier and Vitest added (`npm run lint`, `npm run format`, `npm test`); 34 unit tests.
- Shared JSON response helpers for the API handlers.
- `.claude/settings.local.json` is no longer tracked.

## [2.0.0] — 2026-04-11

### Added

- **Multi-page application** with React Router v6 (17 routes)
- **RESTful API** with 25+ endpoints on Cloudflare Pages Functions
- **Relational database** schema with 11 tables (migrated from JSON blob)
- **Theme system** with forest (light) and dark modes, 50+ design tokens
- **Landing page** with hero, features grid, social proof, and CTA
- **Authentication** with JWT, password strength indicator, email validation
- **4-step onboarding wizard** (welcome, role, work hours, first project)
- **Dashboard** with three-column layout (greeting, tasks, calendar)
- **Day schedule** — 24-hour drag-and-drop timeline with overlap columns
- **Task management** — priorities, 6 colours, duration, scheduling, inline edit
- **Deadline system** — grouped by project, progress tracking, overdue alerts
- **Events** — calendar events separate from tasks, indigo styling
- **Projects** — list page, detail with manage/analytics tabs, Gantt chart
- **Focus timer** — presets, SVG progress ring, Web Audio alarm, header badge
- **Analytics** — productivity chart, completion heatmap, streaks, priority breakdown, project progress
- **Celebrations** — canvas fireworks with sound when all daily tasks complete
- **Day notes** — collapsible daily journal per date
- **Account management** — profile, password change, delete with confirmation
- **Settings** — theme, sounds, celebrations, work hours, task defaults
- **Admin panel** — platform stats, user table with search and pagination
- **Help page** — getting started guide, keyboard shortcuts, FAQ
- **74 React components** across 14 feature directories
- **15 custom hooks** (tasks, deadlines, projects, events, timer, keyboard, etc.)
- **14 CSS animations** (fadeIn, slideUp, scaleIn, shimmer, checkPop, confetti, etc.)
- **PWA manifest** with standalone display mode
- **SEO** — Open Graph tags, Twitter cards, theme-color
- **Loading skeletons** with shimmer animation on every page
- **Empty states** with friendly messages and icons
- **Keyboard shortcuts** (N, T, D, arrows, Esc, ?)
- **Responsive layout** — single-column on mobile, three-column on desktop

### Changed

- Migrated from single `App.jsx` (1,900 lines) to 125+ files
- Migrated from JSON blob (`store` table) to 11 relational tables
- Upgraded to React 18 + React Router v6
- All API calls use JWT authentication
- All task operations use optimistic updates
- Passwords hashed with HMAC-SHA256 + salt

### Fixed

- P-01: Pie chart artifact at 12 o'clock position for 0%/100% values
- P-03: Calendar task pills stay within schedule bounds
- P-05: Overlapping tasks compute columns correctly
- P-06: Consistent 3px priority border on all task items
- P-07: Distinct chart colours for priority levels
- P-22: Day schedule scrolls within card, not page
- P-29: Now-line updates position every 30 seconds
- P-57: Colour picker uses fixed grid layout (no shifting)
- Dev-43: All task fields editable after creation
- Dev-46: Add task form resets colour and priority after submit

## [1.0.0] — 2026-03-01

Initial release. Single-page app with inline styles and JSON-blob database.
