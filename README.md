# NewWork

A two-sided job board. Candidates swipe through open roles one card at a time,
and a like applies to that role with the profile they already built. Recruiters
post jobs, see who liked them, rank every candidate by a match score they can
read, and open a thread with anyone worth talking to.

The swipe is not decoration. Interest arrives before the form, so a recruiter
sees who wants the job before anybody fills in an application.

## What is in the app

**Candidates**

- Swipe deck: one job per card, pass or like. The feed never repeats a job you
  already swiped.
- Applying is the like. The API refuses it until your summary, skills,
  experience and education are filled in, so recruiters never receive an empty
  application.
- A match score per job, broken down into skills, title, location and
  education, including the skills you are missing.
- Application history and status, plus a thread with any recruiter who
  contacted you.

**Recruiters**

- Post, edit, close and delete your own jobs.
- See who liked a job, and rank every candidate in the database for that job by
  match score.
- Shortlist, reject, contact or mark a candidate hired. Marking someone hired
  closes the job.
- Pipeline dashboard: open jobs, applicants, shortlisted count, status
  breakdown and top jobs by applicants.
- Start a conversation with a candidate on one of your jobs.

## Stack

Versions come from `backend/composer.json` and `frontend/package.json`.

| Layer | What |
| --- | --- |
| API | Laravel 12, PHP 8.2+ |
| Auth | Laravel Sanctum, bearer tokens |
| Database | SQLite for local work and tests, PostgreSQL for anything shared |
| Frontend | React 19, TypeScript 5.9, Vite 7 (rolldown) |
| Styling | Tailwind CSS 4, tokens in `frontend/src/index.css` |
| UI | React Router 7, Framer Motion, Recharts, Lucide icons |

## Run it locally

You need PHP 8.2+, Composer, and Node 20.19+ or 22.12+.

**API**

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite   # skip if you point .env at PostgreSQL
php artisan migrate --seed
php artisan serve                # http://localhost:8000
```

**Web app**

```bash
cd frontend
npm install
cp .env.example .env             # only needed if the API is not on :8000
npm run dev                      # http://localhost:5173
```

`php artisan migrate --seed` creates demo data so both sides have something to
look at: one recruiter, one candidate, their jobs and applications. See
`backend/database/seeders/DatabaseSeeder.php`. Those accounts exist for local
development; delete or change them before this runs anywhere public.

## Configuration

| Variable | Where | What it does |
| --- | --- | --- |
| `DB_CONNECTION` | `backend/.env` | `sqlite` by default. Use `pgsql` with the commented block in `.env.example` for PostgreSQL. |
| `APP_URL` | `backend/.env` | Public URL of the API. |
| `CORS_ALLOWED_ORIGINS` | `backend/.env` | Comma-separated browser origins allowed to call the API. Defaults to the Vite dev server. |
| `VITE_API_URL` | `frontend/.env` | API base URL including `/api`. Defaults to `http://localhost:8000/api`. |

## How the match score works

Matching is one scoring function, not a model. It lives in
`backend/app/Services/MatchingService.php`.

| Weight | Signal |
| --- | --- |
| 50 | Skills shared between the job and the profile. Missing skills are listed by name. |
| 30 | Words from the job title found in the candidate's summary and experience. An exact title match takes all 30. |
| 10 | Location: remote roles score full marks, otherwise the location has to appear in the profile or a saved preference. |
| 10 | Education history present. |

Scores are stored per job and candidate in `job_matches`, so a recruiter's
shortlist survives a recompute.

## API

Every endpoint is listed in [docs/api.md](docs/api.md). Authentication is a
bearer token from `POST /api/auth/login`, sent as
`Authorization: Bearer <token>`.

## Repository layout

```
backend/                 Laravel API
  app/Http/Controllers/  One controller per area: auth, jobs, applications, swipes, chat, dashboards
  app/Models/            Eloquent models
  app/Services/          MatchingService
  database/migrations/   Schema
  routes/api.php         Every route, with its auth and role rules
frontend/                React app
  src/pages/             Landing, auth, candidate and recruiter screens
  src/components/ui/     Button, Card, Input, Badge, Sidebar, Logo
  src/index.css          Design tokens and base styles
  src/lib/api.ts         Axios client and token handling
docs/                    Architecture notes and the API reference
```

## Tests and checks

```bash
cd backend && php artisan test     # PHPUnit, SQLite in memory
cd frontend && npm run typecheck   # tsc, no emit
cd frontend && npm run build       # typecheck and production build
```

The test suite currently holds Laravel's example tests; feature coverage for
the swipe and application rules is the next thing to write.

## Status

Built and working: auth, jobs, swiping, applying, matching, shortlisting,
messaging, dashboards.

Not built yet:

- Real-time messaging. The thread refreshes on request; there is no broadcast
  channel yet.
- Password reset. The login screen has no recovery path.
- CV or file uploads.
- Pagination or infinite scroll in the swipe deck.
- Deployment configuration (containers, CI, environment provisioning).

## License

No license file yet, so all rights are reserved by default. Add one before
anyone else is expected to use this code.
