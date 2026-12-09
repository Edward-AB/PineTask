# PineTask

**Plan your day. Own your time.**

A visual task manager with smart scheduling, deadlines, focus timer, analytics, and celebrations. Built with React and deployed on Cloudflare.

**Live:** [pinetask.com](https://pinetask.com)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Vite 5 |
| Backend | Cloudflare Pages Functions (Workers) |
| Database | Cloudflare D1 (SQLite) |
| Auth | JWT (HMAC-SHA256 via Web Crypto API) |
| Hosting | Cloudflare Pages (auto-deploy on push) |

## Features

- **Dashboard** — Three-column layout with tasks, calendar, and deadlines
- **Day Schedule** — 24-hour drag-and-drop timeline with overlap handling
- **Tasks** — Priorities, colours, duration, scheduling, inline editing
- **Deadlines** — Grouped by project, progress tracking, overdue alerts
- **Projects** — Organisation with analytics, Gantt chart, progress bars
- **Focus Timer** — Presets, progress ring, alarm with Web Audio
- **Events** — Calendar events separate from tasks
- **Analytics** — Productivity chart, completion heatmap, streaks, priority breakdown
- **Celebrations** — Canvas fireworks when all daily tasks complete
- **Theme** — Forest (light) and dark modes with smooth transitions
- **PWA** — Installable progressive web app
- **Responsive** — Full mobile support with single-column layout

## Prerequisites

- Node.js 18+
- npm
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (for local dev with D1)

## Local Development

```bash
# Install dependencies
npm install

# Frontend only (Vite, no API)
npm run dev

# Full stack (recommended): build, then serve dist/ with the Functions and a local D1
npm run build
npx wrangler pages dev dist --port 8788
```

The D1 binding comes from `wrangler.toml`, so `wrangler pages dev` and
`wrangler d1 execute pinetask-db --local` share the same local database. (Passing
`--d1 DB=pinetask-db` creates a second, separate local database.)

First-time local setup:

```bash
# Secrets for local dev only (the file is git-ignored)
printf 'JWT_SECRET=local-dev-secret\nSALT=local-dev-salt\n' > .dev.vars

# The migrations extend a `users` table that predates them, so create it first
npx wrangler d1 execute pinetask-db --local --command "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, username TEXT UNIQUE, created_at INTEGER)"
for f in 001_create_tables 002_add_font_preference 003_teams_messaging 004_api_keys; do
  npx wrangler d1 execute pinetask-db --local --file=migrations/$f.sql
done
```

Then create a test user through `/signup`. **Never run these against the production
database** (always keep `--local`).

## Quality checks

```bash
npm test            # Vitest unit tests (pure logic: mappers, calendar layout, dates, sorting)
npm run lint        # ESLint (flat config, React + hooks rules)
npm run format      # Prettier, writes changes
npm run format:check
```

Run `npm run build`, `npm test` and `npm run lint` before every push. Browser checks are
manual: see `TESTPLAN.md`.

## Building

```bash
npm run build
```

Output goes to `dist/`. Cloudflare Pages auto-deploys on push to `main`.

## Deploying

Deployment is automatic via GitHub → Cloudflare Pages integration. Every push to `main` triggers a build and deploy.

Manual deploy (if needed):
```bash
npm run build
npx wrangler pages deploy dist
```

## Database Migrations

### Local

```bash
npx wrangler d1 execute pinetask-db --local --file=migrations/001_create_tables.sql
```

### Production

```bash
npx wrangler d1 execute pinetask-db --remote --file=migrations/001_create_tables.sql
```

D1 only supports single statements per execution. For multi-statement files, execute statements individually or use the Cloudflare dashboard.

## Project Structure

```
pinetask/
├── functions/api/            # Cloudflare Pages Functions (file-based routes)
│   ├── _middleware.js        # CORS, JWT and API-key auth
│   ├── _helpers/             # jwt, apikey, teams, schedule, http (JSON response helpers)
│   └── auth/ tasks/ deadlines/ projects/ teams/ messages/ ...   # one folder per resource
├── src/
│   ├── main.jsx              # Entry point and providers
│   ├── App.jsx               # Routes
│   ├── routes.js             # Lazy-loaded pages and hover prefetch
│   ├── api/                  # The only place that talks to the API
│   │   ├── client.js         #   fetch wrapper with the JWT
│   │   ├── mappers.js        #   snake_case rows <-> the camelCase frontend shape
│   │   ├── tasks.js deadlines.js dayNotes.js projects.js blockedTimes.js
│   │   └── cache.js          #   in-memory caches for instant return visits
│   ├── hooks/                # Data hooks (useDayTasks, useDeadlines, useDayNote), useScheduleDrag, ...
│   ├── context/              # Theme, Auth, Date, Sound, Toast, Confirm, Messaging providers
│   ├── pages/                # One component per route
│   ├── components/
│   │   ├── shared/           # Card, Checkbox, PriorityTag, TaskColorSwatches, Modal, Toast, ...
│   │   ├── icons/            # Every SVG icon (1px stroke, current colour)
│   │   ├── dashboard/        # Greeting, day note, skeleton, three-column layout
│   │   ├── tasks/            # AddTaskForm, TaskList, TaskItem, TaskEditor
│   │   ├── calendar/         # DaySchedule, ScheduleGrid, CalendarTask, NowLine, week/month
│   │   ├── deadlines/        # DeadlineList, DeadlineItem, DeadlineForm
│   │   └── ...               # projects, teams, messaging, timer, analytics, layout
│   ├── styles/               # theme.js (design tokens), globals.css, animations.css
│   ├── constants/index.js    # Slot sizes, storage keys, option lists
│   ├── utils/                # Pure helpers (dates, slots, calendar layout, colours, sorting)
│   └── _parked/              # Half-built features kept for later (see its README)
├── docs/FOLLOW_UPS.md        # Things noticed but deliberately not done yet
├── migrations/               # D1 SQL migrations
├── public/                   # Static assets, PWA manifest
└── v1-archive/               # The v1 codebase: the design authority for the dashboard
```

Where things go:

- **A new API call**: a function in `src/api/`, mapped through `mappers.js`. Components
  never see snake_case.
- **A task or deadline action**: the hooks in `src/hooks/` (`update(id, changes)` and
  friends are optimistic, reconcile with the server and roll back with a toast).
- **A colour**: a token in `src/styles/theme.js`. No hex values in components.
- **An icon**: `src/components/icons/index.jsx`. No emoji or text glyphs.

## Environment Variables

Set in Cloudflare Pages dashboard (never committed):

| Variable | Purpose |
|----------|---------|
| `JWT_SECRET` | JWT signing key (64-char hex) |
| `SALT` | Password hashing salt (64-char hex) |
| `NODE_VERSION` | Build Node.js version (`18`) |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/login | No | Login, returns JWT |
| POST | /api/auth/signup | No | Create account |
| GET | /api/auth/me | Yes | Current user info |
| GET | /api/tasks?from=&to= | Yes | Tasks in date range |
| POST | /api/tasks | Yes | Create task |
| PATCH | /api/tasks/:id | Yes | Update task |
| DELETE | /api/tasks/:id | Yes | Delete task |
| POST | /api/tasks/move | Yes | Move task to date |
| POST | /api/tasks/reorder | Yes | Reorder tasks |
| GET/POST | /api/deadlines | Yes | List/create deadlines |
| PATCH/DELETE | /api/deadlines/:id | Yes | Update/delete deadline |
| GET/POST | /api/projects | Yes | List/create projects |
| GET/PATCH/DELETE | /api/projects/:id | Yes | Project detail CRUD |
| GET/POST | /api/events | Yes | List/create events |
| PATCH/DELETE | /api/events/:id | Yes | Update/delete event |
| GET/POST | /api/blocked-times | Yes | List/create blocked times |
| GET/PUT | /api/day-notes | Yes | Day notes |
| GET/PATCH/DELETE | /api/account | Yes | Account management |
| POST | /api/account/change-password | Yes | Change password |
| GET/PUT | /api/account/settings | Yes | User settings |
| GET | /api/stats | Yes | Personal analytics |
| GET | /api/admin/stats | Admin | Platform stats |
| GET | /api/admin/users | Admin | User management |

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `N` | Add new task |
| `T` | Open timer |
| `D` | Toggle dark mode |
| `←` | Previous day |
| `→` | Next day |
| `Esc` | Close modal / cancel |
| `?` | Show help |

## Theming

Two built-in themes: **Forest** (light) and **Dark**. Themes are defined in `src/styles/theme.js` as JavaScript objects with 50+ tokens. The ThemeContext injects tokens as CSS custom properties on `<html>`.

To add a custom theme, create a new theme object in `theme.js` and add it to the theme map.

## Archived Versions

The v1 codebase is preserved in `v1-archive/` for reference. It contains the original single-file App.jsx with inline styles and JSON-blob database.

## Licence

Private project. All rights reserved.
