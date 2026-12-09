# Follow-ups

Things noticed during objective 1 (code cleanup, December 2026) that were deliberately
left alone. Nothing here is built.

## Needs a decision from Edward

- **Security, flag for objective 3.** ESLint reports auth helpers that are imported
  but never called: `isAdmin` in `functions/api/tasks/[id]/assign.js` and
  `functions/api/teams/[id]/invite.js`, `isMember` in `functions/api/teams/[id].js`
  and `functions/api/teams/[id]/members.js`. That can mean a permission check was
  intended and never written. Not investigated or changed here; review these four
  endpoints first in objective 3.
- **Sticky Add Task fields.** Duration, deadline and project stay selected after
  adding a task (with a hint); name, colour, priority and team reset. Say if team
  should stay too, or if nothing should.
- **Dark-mode Week / Month toggle.** v1 used bright teal with white text, which is
  hard to read. Dark now uses the dark button colours. Light uses the v1 values.
- **"Due today" badges in the Day Schedule** never rendered (they read a field that
  did not exist) and are not in v1, so the dead code was removed rather than switched
  on. Bring them back in objective 2 if wanted.
- **Fireworks** fire when the last open task of a day is ticked. Rule 9 also mentions
  fireworks when a single task is completed; that is not in the code today.
- **Dark theme values.** The brief quotes header `#1A1F16` and cards `#1E2418`;
  `theme.js` and v1 both use `#1A2420` and `#1E2225`. Left as they are (v1 wins).

## Objective 2 (features and legal)

- "Up Next" / current-focus highlight (A4). `DaySchedule.jsx` lists its layers in a
  comment; add this as one more layer.
- Subtasks / epics (A5). Stub parked in `src/_parked/tasks/SubtaskList.jsx`.
- Outlook sync (A6). Pie chart by category (B1). Task categories (B3).
- Quick filter buttons for category, priority and timing (rest of B4).
- Claude-powered scheduling (B6).
- Events UI. The dashboard no longer fetches `/api/events` because nothing drew them.
  Stubs parked in `src/_parked/events` and `src/_parked/calendar/CalendarEvent.jsx`.
- Quick-add by clicking a slot. The no-op `onSlotClick` placeholder was removed.
- Move-to-another-day picker (stub parked). Today a task can only move to the next day.
- Working-hours shading (stub parked). Crosshatched blocked time, and a UI to create
  blocked times: the API and the schedule layer exist, but nothing creates them. The
  `days` column is read as JavaScript weekday numbers (0 = Sunday); confirm when
  building the UI.
- Rich-text notes. Inline double-click rename. Resizable side-by-side widths.
- Deadlines grouped under projects. The new deadline form always sends no project.
- Deadline progress counts only the tasks loaded for the visible week. The API
  already returns `task_count` / `done_count`; use them for all-time progress.
- The month view only has task dots for the visible week (tasks load a week at a time).
- v1 showed a deadline dot in the week strip; v2 only shows it in the month view.
- Timer typing and fade. Onboarding questionnaire (step stubs parked). Help hub.
- Project comments, share links and roles. Stripe and pricing CTAs. Avatars to R2.
- Recurring tasks, tags and search.
- Cookie notice, privacy policy, T&Cs. Email provider for verify and reset.
- `index.html` points `og:image` at `/og-image.png`, but only `public/og-image.svg`
  exists, so link previews have no image.

## Objective 3 (security)

- The four endpoints with unused permission helpers (see the top of this file).
- Refresh tokens and rotation. The password hashing scheme (single SHA-256 with a
  global salt). Rate limiting. Security headers and CSP. Input validation in depth.
- API-key scoping. JWT in localStorage vs cookies. Admin authorisation review.
- Signup reports every insert failure as "Email already in use", which hides real errors.
- Secret handling. Dependency audit (`npm audit` reports issues in dev dependencies).
- Git history still contains the formerly tracked `.claude/settings.local.json`
  (local test-DB commands with a password hash). Rewriting history is a decision.

## Code health

- The base `users` table is not created by any migration (it predates them), so a
  fresh local database needs the manual step in the README. A `000` migration would
  fix this; migrations were out of scope here.
- Pages outside the dashboard (Projects, Teams, Analytics, Account, Admin) still call
  `apiGet` / `apiPatch` directly and use snake_case fields. Move them onto `src/api/`
  modules and hooks the same way as the dashboard.
- 27 ESLint warnings remain, mostly `react-hooks/exhaustive-deps` in those pages.
  They were left because changing effect dependencies can change behaviour.
- Design-rule debt outside the dashboard: emoji used as icons on the Analytics page
  (stat cards, streak, trophy) and placeholder glyphs in onboarding. Header and
  sidebar icons use a 1.3px stroke rather than 1px.
- Only one toast shows at a time (a new one replaces the old one).
- `.claude/launch.json` still passes `--proxy 5173`; the README documents the
  build-then-serve flow that was used to verify this work.
- No end-to-end tests. `TESTPLAN.md` section 18 lists the manual regression checks.
