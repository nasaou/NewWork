# Architecture

Two applications, one API.

```
React app (Vite, port 5173)
        |  bearer token, JSON
        v
Laravel API (port 8000)
        |
        +-- controllers: auth, jobs, applications, swipes, chat, dashboards
        +-- MatchingService: the scoring function
        |
        v
SQLite (local, tests) or PostgreSQL (shared)
```

The frontend holds the token in `localStorage` and attaches it to every request
from one axios instance (`src/lib/api.ts`). There is no server-rendered session
and no cookie, so the API can be served from a different origin; the allowed
origins come from `CORS_ALLOWED_ORIGINS`.

## Data model

| Table | Holds | Notes |
| --- | --- | --- |
| `users` | name, email, password, `role` | `role` is `recruiter` or `candidate`. Passwords are hashed by the model's `hashed` cast. |
| `candidate_profiles` | summary, skills, experience, education, preferences | JSON columns for the list sections. One per candidate. |
| `jobs` | title, company, location, employment_type, description, salary range, `skills`, `status` | `status` is `open` or `closed`. `recruiter_id` owns the job. |
| `applications` | `job_id`, `candidate_id`, `status`, `profile_snapshot` | The snapshot is the candidate profile at the moment of applying, so a later profile edit does not rewrite history. |
| `job_swipes` | `job_id`, `candidate_id`, `direction`, `weight` | Unique per job and candidate; a second swipe updates the row. |
| `swipe_preferences` | preferred locations, types, salary range, remote flag, keywords | Used as a fallback in the location part of the score. |
| `job_matches` | `job_id`, `candidate_id`, `origin`, `status`, `score` | Written by the matching service and by recruiter status changes. Unique per job and candidate. |
| `conversations` | `job_id`, `recruiter_id`, `candidate_id`, `last_message_at` | One thread per job and candidate pair. |
| `messages` | `conversation_id`, `sender_id`, `content`, `type`, `metadata`, `read_at` | `type` is `text`, `file` or `system`. |

Statuses are plain strings rather than enums, so adding one is a code change in
the controller validation and the client, not a migration.

## The swipe to application path

1. The candidate opens the deck: `GET /recommendations/jobs` returns open jobs
   they have not swiped.
2. They swipe. `POST /swipes` writes `job_swipes`, and on `like` it also writes
   an `applications` row with a profile snapshot. The profile gate runs first:
   `CandidateProfile::isComplete()` needs summary, skills, experience and
   education.
3. The recruiter opens `/jobs/{id}/likes` to see interest, or
   `/jobs/{id}/matches` to see everyone scored.
4. Changing a match to `shortlisted` puts the candidate on
   `/recruiter/shortlisted`. Changing an application to `hired` closes the job.

## Scoring

`MatchingService::calculateMatchDetails()` returns a score out of 100 and a
breakdown: skills 50, title 30, location 10, education 10. Skills are compared
after lowercasing and trimming. When a job has no skills listed, the service
falls back to counting how many of the candidate's skills appear in the job
description.

`matchCandidates()` recomputes scores on request rather than caching them in a
queue, which is fine at the scale of a single recruiter's job list and is the
first thing to move to a job queue if the candidate table grows.

## Roles and ownership

There is no admin role and no policy layer. Each controller checks the two
things it needs: the caller's role, and for recruiter actions, that
`jobs.recruiter_id` matches the caller. That keeps the rules readable in one
place per endpoint, and it is why `routes/api.php` only carries
`auth:sanctum` rather than per-role middleware.

## Known gaps

- Messaging is request-response; there is no broadcast channel.
- Password reset does not exist.
- No file storage, so `type: file` messages carry metadata only.
- No rate limiting beyond Laravel's default throttle.
- Tests cover the framework's examples, not the domain rules.
