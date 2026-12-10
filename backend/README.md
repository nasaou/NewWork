# NewWork API

Laravel 12 JSON API for the NewWork job board. Sanctum bearer tokens, role
checks in the controllers, SQLite or PostgreSQL underneath.

The product overview and the match score explanation live in the
[top-level README](../README.md). Every endpoint is listed in
[docs/api.md](../docs/api.md).

## Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite      # or point .env at PostgreSQL
php artisan migrate --seed
php artisan serve
```

The seeder creates one recruiter and one candidate with demo jobs and
applications. Those accounts are for local development only.

## How auth works

`POST /api/auth/register` and `POST /api/auth/login` return a Sanctum bearer
token. Send it on every other request:

```
Authorization: Bearer <token>
Accept: application/json
```

There are no sessions and no cookies in the API path. `POST /api/auth/logout`
deletes the current token.

## Roles

Two roles, stored on `users.role`.

- `candidate`: swipe, apply, view own applications and profile, message on
  threads they belong to.
- `recruiter`: manage their own jobs, rank and shortlist candidates for those
  jobs, change application status, start conversations.

Ownership is checked per request: a recruiter can only touch jobs where
`recruiter_id` is theirs, and a candidate can only read their own
applications. Anything else returns 403.

## Where things live

| Path | What |
| --- | --- |
| `routes/api.php` | Every route and its middleware |
| `app/Http/Controllers/` | Auth, Job, Application, Swipe, Chat, Dashboard, Stats, Profile |
| `app/Services/MatchingService.php` | The scoring function |
| `app/Models/` | User, Job, CandidateProfile, Application, JobSwipe, SwipePreference, JobMatch, Conversation, Message |
| `database/migrations/` | Schema, one migration per table or change |

## Tests

```bash
php artisan test
```

The suite runs against SQLite in memory (see `phpunit.xml`), so no database
server is needed.
