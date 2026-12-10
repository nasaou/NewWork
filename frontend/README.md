# NewWork web app

React 19 + TypeScript + Vite. Talks to the Laravel API in `../backend`.

Product overview: [top-level README](../README.md). Design tokens and the
colour palette: `src/index.css` and [STYLE_GUIDE.md](STYLE_GUIDE.md).

## Run

```bash
npm install
cp .env.example .env     # only if the API is not on http://localhost:8000
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on port 5173 |
| `npm run build` | Typecheck with `tsc -b`, then build to `dist/` |
| `npm run typecheck` | Types only, no output |
| `npm run preview` | Serve the production build locally |

## Configuration

One variable, read at build time:

```
VITE_API_URL=http://localhost:8000/api
```

Leave it unset and the client falls back to `http://localhost:8000/api`, which
is what `php artisan serve` uses.

## Layout

```
src/
  pages/
    landing/            Public marketing page and its sections
    Login.tsx, Register.tsx
    Dashboard.tsx, Messages.tsx, Stats.tsx
    candidate/          JobFeed (the swipe deck), Profile, Applications
    recruiter/          PostJob, EditJob, MyJobs, JobApplicants, JobMatches, ShortlistedCandidates
  layouts/              GuestLayout (auth screens), MainLayout (signed in)
  components/ui/        Button, Card, Input, Badge, Sidebar, Logo
  contexts/AuthContext  Token storage and the current user
  lib/api.ts            Axios client, base URL and bearer token
  index.css             Tailwind entry, design tokens, base styles
```

## Routing

`/` is the landing page. `/login` and `/register` are the guest screens.
Everything else sits behind `PrivateRoute`, which redirects to `/login` when
there is no token:

| Path | Screen |
| --- | --- |
| `/dashboard` | Role-aware dashboard |
| `/jobs` | Candidate swipe deck |
| `/profile`, `/applications` | Candidate profile and application history |
| `/post-job`, `/my-jobs`, `/shortlisted` | Recruiter job management |
| `/jobs/:id/applicants`, `/jobs/:id/matches`, `/jobs/:id/edit` | Per-job views |
| `/messages`, `/stats` | Shared |

## Styling

Tailwind CSS 4 reads its theme from `src/index.css` through an `@theme` block.
There is no `tailwind.config.js`: in v4 a JS config is ignored unless it is
pulled in with `@config`, so tokens belong in the CSS file. Colours are
`brand-*` (blue), `neutral-*` (slate) and `success-*` (green); they mirror
`STYLE_GUIDE.md`.
