## Product Scope
- Two roles: `Recruiter` and `Candidate`
- Recruiters: create/manage jobs, view applicants
- Candidates: build in‑app CV, browse/apply to jobs
- Simple, readable code with minimal layers and dependencies

- Swipe-based job discovery (like/pass) to boost mobile engagement

## Tech & Structure
- Backend: Laravel + PostgreSQL + Sanctum (token auth)
- Frontend: Vite + React (or Vite + Vue) — choose one; both boilerplates provided
- Monorepo folders: `backend/` (Laravel), `frontend/` (React or Vue)

## Data Model (minimal)
- `users`: id, name, email, password, role(`recruiter|candidate`), timestamps
- `jobs`: id, recruiter_id(FK), title, company, location, employment_type, description, salary_min, salary_max, status(`open|closed`), timestamps
- `candidate_profiles`: id, user_id(FK), summary, skills(JSON[]), experience(JSON[]), education(JSON[]), timestamps
- `applications`: id, job_id(FK), candidate_id(FK), status(`applied|shortlisted|rejected|hired`), profile_snapshot(JSON), timestamps

## Data Model (swipe extension)
- `job_swipes`: id, job_id(FK), candidate_id(FK), direction(`like|pass`), weight, metadata(JSON), timestamps
- `swipe_preferences`: id, user_id(FK), preferred_locations(JSON[]), preferred_types(JSON[]), preferred_salary_min, preferred_salary_max, remote_preference, keywords(JSON[]), timestamps
- `job_matches`: id, job_id(FK), candidate_id(FK), origin(`auto|recruiter|mutual`), status(`new|contacted|rejected|hired`), score, timestamps

## API (minimal, REST)
- Auth
  - `POST /api/auth/register` (role required)
  - `POST /api/auth/login` → token
  - `GET /api/auth/me`
- Jobs
  - `GET /api/jobs` (list, filters: `q`, `location`, `type`)
  - `GET /api/jobs/{id}`
  - `POST /api/jobs` (recruiter only)
  - `PUT /api/jobs/{id}` (recruiter owner)
  - `DELETE /api/jobs/{id}` (recruiter owner)
- Candidate Profile & Applications
  - `GET /api/me/profile`
  - `PUT /api/me/profile`
  - `POST /api/applications` ({ job_id }) (candidate)
  - `GET /api/jobs/{id}/applications` (recruiter owner)

- Swipe
  - `POST /api/swipes` ({ job_id, direction }) (candidate)
  - `GET /api/me/swipes` (candidate)
  - `GET /api/recommendations/jobs` (candidate)
  - `GET /api/jobs/{id}/likes` (recruiter owner)

## Backend Implementation (Laravel)
1. New Laravel app in `backend/`; connect to PostgreSQL via `.env`
2. Install Sanctum; simple token auth (no OAuth)
3. Migrations/models: `User`, `Job`, `CandidateProfile`, `Application`
4. Seed minimal demo data for local dev
5. Role middleware: `auth:sanctum` + gates for `recruiter` vs `candidate`
6. Controllers: `AuthController`, `JobController`, `ProfileController`, `ApplicationController`
7. Validation with FormRequest; return clean JSON (no resources layer to keep simple)
8. Basic pagination and filtering on job listing

9. Swipe support: migrations/models `JobSwipe`, `SwipePreference`, `JobMatch`
10. Controllers/routes for swipes and recommendations feed
11. FormRequest validation, rate-limiting; DB indexes on swipes/jobs; upsert for swipes
12. Optional artisan job to populate `job_matches` with scores

## Frontend Implementation (React or Vue)
- Common
  - Minimal router: `/login`, `/register`, `/jobs`, `/jobs/:id`, `/dashboard`
  - Simple API client with base URL and token storage
  - Reusable form/input components kept tiny
  - Swipe view under Jobs: `SwipeDeck` with gestures (pointer/touch), prefetch, fallback buttons
- React (Vite)
  - Pages: `Login`, `Register`, `JobsList`, `JobDetail`, `Dashboard`
  - Dashboard switches by role
  - Candidate Dashboard: CV Builder (sections: Summary, Experience, Education, Skills), My Applications
  - Recruiter Dashboard: Post Job, My Jobs, Applicants
  - Swipe experience under Jobs: card deck with like/pass interactions
- Vue (Vite)
  - Equivalent pages and role‑based dashboard using `vue-router`

## CV Builder (in‑app, minimal)
- Schema: summary(text), skills(string[]), experience([{ company, role, start, end, description }]), education([{ school, degree, start, end }])
- Client: simple forms; local state → save via `PUT /api/me/profile`
- Server: store JSON as given; optional server‑side rendering to PDF is stretch goal

## Dashboards (role‑based)
- Detect role from `/auth/me`
- Candidate: edit profile, view jobs, apply, see application statuses
- Recruiter: create/edit jobs, list my jobs, view applicants for each job

- Candidate: swipe feed and liked jobs list
- Recruiter: view likes and matches aggregates per job

## Minimal Dependencies & Conventions
- Backend: Laravel core + Sanctum; avoid extra packages
- Frontend: Vite + Router + minimal state via component state (no Redux/Vuex initially)
- Coding style: controllers thin, models simple, no service layer

- Gestures implemented with native pointer/touch events to avoid heavy libs

## Dev Workflow
- Env: `.env` with `DB_*`, `SANCTUM_STATEFUL_DOMAINS` (if needed later), `APP_URL`
- Run backend: `php artisan migrate --seed` then `php artisan serve`
- Run frontend: `npm run dev` (Vite)
- Use `.http` or Postman collection for API checks

- Run additional migrations for swipe tables; seed demo data for swipes/preferences

## Milestones
1. Scaffold backend + DB + auth + CRUD for jobs
2. Implement candidate profile endpoints and applications
3. Scaffold frontend: auth, job browsing, dashboards
4. Swipe feed UI + swipes API + basic matching
5. CV builder UI + apply flow
6. Polish: pagination, filters, empty states

## Stretch (optional, later)
- PDF export of CV, email notifications, recruiter orgs, job analytics

- Real-time recommendations, push notifications, and A/B tests for swipe engagement

## Execution Steps After Approval
- Create `backend/` Laravel app, set PostgreSQL `.env`, add Sanctum, write migrations/models/controllers/routes
- Create `frontend/` with Vite + React (or Vue), add router and pages, implement API client, build dashboards and CV builder
- Provide boilerplate code in both folders with clear README snippets for running

- Add migrations/models/controllers for swipe (`JobSwipe`, `SwipePreference`, `JobMatch`)
- Implement `POST /api/swipes`, `GET /api/recommendations/jobs`, and related endpoints
- Build `SwipeDeck` in frontend and integrate with the recommendations/swipes API

## Choice Note
- Default frontend: React (simplest for many teams). If you prefer Vue, we will generate the Vue boilerplate instead with identical routes and components.
