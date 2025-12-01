# NewWork App Documentation

## Overview

A simple NewWork application with Recruiter and Candidate roles.

- **Recruiters** can post jobs, manage listings, and view applicants.
- **Candidates** can create profiles, swipe on jobs (Tinder-style), and apply.

## Tech Stack

- **Backend**: Laravel 11 (API, Sanctum Auth, PostgreSQL)
- **Frontend**: React 18 (Vite, TypeScript, Tailwind CSS)

## Setup Instructions

### Backend

1. Navigate to `backend` directory.
2. Install dependencies:
   ```bash
   composer install
   ```
3. Setup environment:
   - Copy `.env.example` to `.env` (if not done).
   - Set database credentials in `.env`.
4. Run migrations:
   ```bash
   php artisan migrate
   ```
5. Serve API:
   ```bash
   php artisan serve
   ```

### Frontend

1. Navigate to `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## API Routes

### Authentication

- `POST /api/auth/register`: Register new user (role: 'recruiter' | 'candidate')
- `POST /api/auth/login`: Login
- `GET /api/auth/me`: Get current user
- `POST /api/auth/logout`: Logout

### Jobs (Recruiter)

- `GET /api/my-jobs`: List jobs posted by current recruiter
- `POST /api/jobs`: Create a new job
- `GET /api/jobs/{id}`: Get job details
- `PUT /api/jobs/{id}`: Update job
- `DELETE /api/jobs/{id}`: Delete job
- `GET /api/jobs/{id}/applications`: View applicants for a job

### Jobs (Public/Candidate)

- `GET /api/jobs`: List all open jobs (searchable)
- `GET /api/recommendations/jobs`: Get jobs for swipe feed (excludes already swiped)

### Applications & Swipes (Candidate)

- `POST /api/swipes`: Swipe on a job (direction: 'like' | 'pass').
  - **Note**: Swiping 'like' automatically creates an application.
- `GET /api/me/swipes`: View history of swipes
- `POST /api/applications`: (Legacy/Direct) Apply for a job

### Profile (Candidate)

- `GET /api/me/profile`: Get candidate profile
- `PUT /api/me/profile`: Update candidate profile (summary, skills, etc.)

## Database Schema

- **Users**: id, name, email, password, role
- **Jobs**: id, recruiter_id, title, company, description, location, status, etc.
- **CandidateProfiles**: user_id, summary, skills (json), experience (json)
- **JobSwipes**: candidate_id, job_id, direction, weight
- **Applications**: id, job_id, candidate_id, status, profile_snapshot (json)

## Troubleshooting

- **CORS Issues**: Ensure `backend/config/cors.php` allows your frontend origin (default `*` enabled).
- **Auth**: Ensure `Authorization: Bearer <token>` header is sent (handled by `frontend/src/lib/api.ts`).
- **Database**: Ensure PostgreSQL is running and credentials in `.env` are correct.
