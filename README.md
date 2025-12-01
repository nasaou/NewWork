# NewWork Job Board

NewWork is a modern, interactive job board application that connects recruiters and candidates through a streamlined, intuitive interface. It features a Tinder-style swipe mechanism for job discovery, real-time messaging, and comprehensive dashboards for both roles.

## 🚀 Tech Stack

### Backend
- **Framework:** Laravel 11
- **Database:** MySQL
- **Authentication:** Laravel Sanctum
- **API:** RESTful JSON API

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Charts:** Recharts

## ✨ Key Features

### For Candidates
- **Job Swiping:** "Tinder-style" card interface to Like or Pass on jobs.
- **Profile Management:** Create a professional profile with skills, experience, and education.
- **Application Tracking:** View status of applied jobs (Shortlisted, Interviewing, Hired, etc.).
- **Real-time Messaging:** Chat directly with recruiters who have contacted you.
- **Dashboard:** View personalized stats and application history.

### For Recruiters
- **Job Management:** Post, edit, and manage job listings.
- **Candidate Matching:** View AI-powered matches for your jobs.
- **Applicant Tracking:** Shortlist, reject, or mark candidates as hired.
- **Shortlisted View:** Dedicated page to manage top talent.
- **Statistics:** Visual insights into job performance and applicant data.
- **Direct Messaging:** Initiate conversations with promising candidates.

## 🛠️ Prerequisites

Before running the project, ensure you have the following installed:
- [PHP](https://www.php.net/) (>= 8.2)
- [Composer](https://getcomposer.org/)
- [Node.js](https://nodejs.org/) (>= 18)
- [MySQL](https://www.mysql.com/)

## 📦 Installation & Setup

### 1. Backend Setup

Navigate to the `backend` directory:
```bash
cd backend
```

Install PHP dependencies:
```bash
composer install
```

Configure environment variables:
```bash
cp .env.example .env
```
*Update `.env` with your database credentials (DB_DATABASE, DB_USERNAME, DB_PASSWORD).*

Generate application key:
```bash
php artisan key:generate
```

Run database migrations and seeders (creates test users and data):
```bash
php artisan migrate --seed
```

Start the backend server:
```bash
php artisan serve
```
*The API will be available at `http://localhost:8000`.*

### 2. Frontend Setup

Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
```

Install JavaScript dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
*The application will be available at `http://localhost:5173`.*

## 🔑 Default Test Accounts

The database seeder creates the following default accounts for testing:

**Recruiter:**
- **Email:** `recruiter@newwork.com`
- **Password:** `password`

**Candidate:**
- **Email:** `candidate@newwork.com`
- **Password:** `password`

## 📂 Project Structure

```
newWork/
├── backend/           # Laravel API
│   ├── app/           # Controllers, Models, Services
│   ├── database/      # Migrations, Factories, Seeders
│   └── routes/        # API Routes
├── frontend/          # React Application
│   ├── src/
│   │   ├── components/# Reusable UI components
│   │   ├── layouts/   # Page layouts (Main, Guest)
│   │   ├── pages/     # Application pages (Recruiter, Candidate, Public)
│   │   └── lib/       # Utilities and API configuration
└── README.md          # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
