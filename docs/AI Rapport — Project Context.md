# Project Context for AI Rapport Generation

## 1. Project Overview

### Core Problem

- Traditional job boards rely on long lists and heavy forms, causing mobile friction and low early engagement.
- Candidates want a lightweight discovery flow to signal interest before committing to full applications.
- Recruiters need early, actionable signals to prioritize sourcing and improve time-to-match.

### Business Objectives

- Increase mobile engagement via a swipe-based discovery experience.
- Improve conversion from interest to application and reduce sourcing effort.
- Provide actionable analytics for product iteration and recruiter decision-making.

### Success Metrics

- Swipe adoption rate (sessions with swipe / total sessions).
- Like-to-open and like-to-apply conversion rates.
- Average time from first like to first application.
- Shortlist rate from liked jobs; recruiter-side aggregate likes per job.

### Target Audience & User Needs

- Candidates: quick discovery on mobile, micro-interactions, immediate feedback, ability to deep-dive when desired.
- Recruiters: early interest signals, aggregated insights, preserved structured application flow (CV, experience).

## 2. Solution Architecture

### Technical Approach

- Extend the existing REST architecture (Laravel + Sanctum) with endpoints for swipes and recommendations.
- Introduce data structures for swipe history, preferences, and match scoring.
- Implement a `SwipeDeck` UI in the frontend with native pointer/touch gestures, prefetching, and fallback buttons.

### System Components

- Backend (Laravel)
  - Controllers: `AuthController`, `JobController`, `ProfileController`, `ApplicationController` (+ `SwipeController`, optional `RecommendationController`).
  - Models: `User`, `Job`, `CandidateProfile`, `Application` (+ `JobSwipe`, `SwipePreference`, `JobMatch`).
  - Auth: `Sanctum` token-based, role gates for `recruiter` vs `candidate`.
- Frontend (Vite + React)
  - Pages: `Login`, `Register`, `JobsList`, `JobDetail`, `Dashboard`, `Jobs (Swipe)`.
  - Components: `SwipeDeck`, minimal form components, API client with token storage.
- Database (PostgreSQL)
  - Core tables: `users`, `jobs`, `candidate_profiles`, `applications`.
  - Swipe-related: `job_swipes`, `swipe_preferences`, `job_matches` with indices and upsert pattern.

### Interactions Diagram

```mermaid
flowchart LR
  C[Candidate UI (SwipeDeck)] -- like/pass --> S((POST /api/swipes))
  C -- fetch feed --> R((GET /api/recommendations/jobs))
  C -- open details --> J((GET /api/jobs/:id))
  C -- apply --> A((POST /api/applications))

  S --> DB[(PostgreSQL: job_swipes)]
  R --> DB
  A --> DB

  Recr[Recruiter UI] -- view likes --> L((GET /api/jobs/:id/likes))
  Recr -- manage jobs --> J
```

### Key Technologies

- Backend: `Laravel`, `Sanctum`, `Eloquent`, `FormRequest` validation.
- Database: `PostgreSQL` with enums, JSONB, GIN index for full-text search.
- Frontend: `Vite + React`, native pointer/touch events, CSS transforms for smooth animations.

## 3. Implementation Plan

### Phases & Milestones

- Phase 1: Backend scaffolding, DB, auth, CRUD for jobs.
- Phase 2: Candidate profile endpoints and applications.
- Phase 3: Frontend scaffolding (auth, job browsing, dashboards).
- Phase 4: Swipe feed UI + swipes API + basic matching.
- Phase 5: CV builder UI + apply flow.
- Phase 6: Polish (pagination, filters, empty states).

### Resource Allocation & Timelines (indicative)

- Backend Engineer: migrations/models/controllers for swipe, recommendation stub (2–3 weeks).
- Frontend Engineer: `SwipeDeck` UI, gesture handling, API integration (2 weeks).
- QA/Automation: endpoint tests, UX flows, analytics events validation (1–2 weeks, overlapping).
- Product/Design: card content hierarchy, micro-interactions, metrics definitions (ongoing).

### Risks & Mitigations

- Over-like with low apply conversion → contextual CTAs (“Apply now”), nudges post-like.
- Performance on mobile (gestures/images) → CSS transforms, lazy loading, prefetching next cards.
- Biased discovery (visual-heavy jobs favored) → keep list view with filters; ensure balanced recommendations.
- Data integrity (duplicate swipes) → upsert on `(candidate_id, job_id)` with last state retained.
- Security/abuse → rate-limiting, role gating, validation with `FormRequest`.

## 4. Reference Materials

### Project Plan

- `c:\Users\aarou\OneDrive\Desktop\newWork\.trae\documents\WeWork Job Board — Project Plan.md`

### Diagrams & Wireframes

- System interactions (Mermaid) included above.
- See `docs/UML Database Schema.md` for ER diagram and SQL definitions.
- See `docs/Analyse du SI.md` for architecture details and performance considerations.

### API Specifications

```http
# Auth
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me

# Jobs
GET  /api/jobs?q&location&type
GET  /api/jobs/{id}
POST /api/jobs        # recruiter only
PUT  /api/jobs/{id}   # recruiter owner
DELETE /api/jobs/{id} # recruiter owner

# Profile & Applications (candidate)
GET  /api/me/profile
PUT  /api/me/profile
POST /api/applications { job_id }
GET  /api/jobs/{id}/applications # recruiter owner

# Swipe (candidate)
POST /api/swipes { job_id, direction: like|pass }
GET  /api/me/swipes
GET  /api/recommendations/jobs

# Recruiter insights (optional)
GET  /api/jobs/{id}/likes
```

### Data Models (summary)

```sql
-- Swipe-related tables
CREATE TABLE job_swipes (
  id SERIAL PRIMARY KEY,
  job_id INT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  direction swipe_direction NOT NULL,
  weight INT NOT NULL DEFAULT 1,
  metadata JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (job_id, candidate_id)
);

CREATE TABLE swipe_preferences (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  preferred_locations JSONB,
  preferred_types JSONB,
  preferred_salary_min NUMERIC,
  preferred_salary_max NUMERIC,
  remote_preference BOOLEAN,
  keywords JSONB,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE job_matches (
  id SERIAL PRIMARY KEY,
  job_id INT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  origin match_origin NOT NULL DEFAULT 'auto',
  status match_status NOT NULL DEFAULT 'new',
  score FLOAT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (job_id, candidate_id)
);
```

## 5. Context for AI Assistance

### Areas for AI Support

- Recommendation ranking: generate heuristics or models to prioritize cards (combine preferences, job attributes, and swipe signals).
- UX optimization: evaluate gesture thresholds, animation timings, and micro-copy for improving conversions.
- Analytics insights: propose metric dashboards, anomaly detection on swipe/apply funnels.
- Matching strategy: derive scoring functions for `job_matches` and iterate with feedback.

### Expected Outcomes

- Actionable recommendations to improve engagement and conversion.
- Clear prioritization of data features for ranking (e.g., location match, salary range, keywords).
- A/B test plans and hypotheses with measurable KPIs.
- Risk flags and targeted mitigations specific to mobile UX and backend performance.

### Constraints & Requirements

- Respect current stack: `Laravel + PostgreSQL + Sanctum`, `Vite + React`.
- Avoid adding heavy dependencies; prefer native gestures and minimal libraries.
- Maintain thin controllers and simple models; no complex service layer initially.
- Ensure endpoints remain clean JSON with validation via `FormRequest`.
- Security: role-based access, rate-limits, and sanitized inputs.
