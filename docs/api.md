# API reference

Base path: `/api`. Every response is JSON. Authenticated routes need
`Authorization: Bearer <token>` and `Accept: application/json`.

Role and ownership rules are enforced in the controllers, not in the client.
Where a route says "job owner", the API compares `jobs.recruiter_id` with the
caller and returns 403 otherwise.

## Auth

| Method | Path | Who | Body | Notes |
| --- | --- | --- | --- | --- |
| POST | `/auth/register` | anyone | `name`, `email`, `password` (min 8), `role` (`recruiter` \| `candidate`) | Candidates get an empty profile and swipe preferences. Returns `access_token`, `token_type`, `user`. |
| POST | `/auth/login` | anyone | `email`, `password` | Returns a bearer token. Invalid credentials return 422. |
| GET | `/auth/me` | signed in | - | The current user. |
| POST | `/auth/logout` | signed in | - | Deletes the current token only. |

## Jobs

| Method | Path | Who | Notes |
| --- | --- | --- | --- |
| GET | `/jobs` | signed in | Open jobs, 10 per page. Filters: `q` (title, description, company), `location`, `type`. Case-insensitive on every supported database. |
| GET | `/jobs/{id}` | signed in | One job. |
| POST | `/jobs` | recruiter | `title`, `company`, `location`, `employment_type`, `description`, optional `salary_min`, `salary_max`, `skills[]`. |
| PUT | `/jobs/{id}` | job owner | Partial update. `status` accepts `open` or `closed`. |
| DELETE | `/jobs/{id}` | job owner | 204 on success. |
| GET | `/my-jobs` | recruiter | Your jobs with an `applications_count`. |
| GET | `/jobs/{id}/applications` | job owner | Applications with the candidate and their profile. |
| GET | `/jobs/{id}/likes` | job owner | Candidates who swiped `like` on this job. |
| GET | `/jobs/{id}/matches` | job owner | Every candidate with a profile, scored for this job, highest first. Each row carries `score`, `breakdown` and the candidate's current match `status`. |
| PUT | `/jobs/{id}/matches/{candidateId}` | job owner | `status`: `new`, `shortlisted`, `rejected`, `contacted`, `hired`. |
| GET | `/recruiter/shortlisted` | recruiter | Every `shortlisted` match across your jobs. |

## Profile

| Method | Path | Who | Notes |
| --- | --- | --- | --- |
| GET | `/me/profile` | candidate | The caller's profile, with swipe preferences attached. |
| PUT | `/me/profile` | candidate | Update summary, skills, experience, education and preferences. Recruiters get 403. |

## Applications

| Method | Path | Who | Notes |
| --- | --- | --- | --- |
| GET | `/applications` | candidate | Your applications with their jobs. |
| POST | `/applications` | candidate | `job_id`. 409 if you already applied. 403 `PROFILE_INCOMPLETE` if you have no profile. Stores a snapshot of the profile with the application. |
| PUT | `/applications/{id}` | job owner | `status`: `applied`, `interviewing`, `hired`, `rejected`, `shortlisted`, `contacted`. `hired` also closes the job and syncs the match record. |
| GET | `/jobs/{jobId}/candidates/{candidateId}/application` | job owner | One application for a candidate on a job. |

## Swipes and recommendations

| Method | Path | Who | Notes |
| --- | --- | --- | --- |
| POST | `/swipes` | candidate | `job_id`, `direction` (`like` \| `pass`). Upserts: swiping twice updates the first record. A `like` also creates an application, and is refused with 403 `PROFILE_INCOMPLETE` until the profile is complete. |
| GET | `/me/swipes` | candidate | Your swipe history with the jobs. |
| GET | `/recommendations/jobs` | candidate | Up to 20 open jobs you have not swiped, in random order. |

## Conversations

| Method | Path | Who | Notes |
| --- | --- | --- | --- |
| GET | `/conversations` | signed in | Threads you belong to, newest activity first, with the other person, the job and an unread count. |
| POST | `/conversations/initiate` | recruiter | `job_id` (must be yours), `candidate_id` (must be a candidate). Returns the existing thread if there is one. |
| GET | `/conversations/{id}` | participant | Messages oldest first. Marks the other side's messages read. |
| POST | `/conversations/{id}/messages` | participant | `type` (`text` \| `file` \| `system`), optional `content` and `metadata`. Updates the thread's `last_message_at`. |

## Dashboards

| Method | Path | Who | Notes |
| --- | --- | --- | --- |
| GET | `/dashboard/stats` | signed in | Recruiters: open jobs, total applicants, shortlisted, recent applications, status breakdown, top jobs. Candidates: applications, interviews, profile completeness, recent activity. |
| GET | `/stats/overview` | signed in | Time series for the same two dashboards. |

## Health

`GET /up` is Laravel's built-in health check and sits outside `/api`.
