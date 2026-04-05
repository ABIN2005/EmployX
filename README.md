# EmployX — Job Recommendation System

A modern, frontend-only **job platform demo** built with **Vite + React + Tailwind CSS**. It simulates authentication, role-based dashboards, job discovery with **skill-match scoring**, a **resume analyzer** (ATS + AI-style signals), and **recruiter → candidate interview notifications** — all backed by **mock data** and **localStorage** so you can swap in a real **Node + MongoDB** API later.

---

## Tech stack

| Layer | Technology |
|--------|------------|
| Build | [Vite](https://vitejs.dev/) |
| UI | React 19, [Tailwind CSS v4](https://tailwindcss.com/) |
| Routing | [React Router v7](https://reactrouter.com/) |
| State | React Context API (auth, theme, app data, toasts) |
| Motion | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Resume parsing | [pdfjs-dist](https://mozilla.github.io/pdf.js/) (PDF), [mammoth](https://github.com/mwilliamson/mammoth.js) (DOCX) |

---

## Prerequisites

- **Node.js** 18+ (recommended: current LTS)
- **npm** (comes with Node)

---

## Getting started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

---

## Project structure (`src/`)

```
src/
├── assets/              # Static assets
├── components/
│   ├── layout/          # Sidebar, Navbar, MainLayout
│   ├── shared/          # JobCard, filters, modals, charts, protected routes
│   └── ui/              # Button, Card, Input, Badge, Skeleton, etc.
├── context/             # Auth, Theme, Data, Toast
├── data/                # Seed: users.js, jobs.js, applications.js
├── hooks/               # Re-exports: useAuth, useTheme, useData, useToast
├── pages/               # Route-level screens
├── routes/              # AppRoutes (route table)
├── services/            # Mock APIs (jobs, auth, resume analysis)
├── utils/               # Storage helpers, recommendation math, resume/applicant analysis
├── App.jsx              # Providers + router
├── main.jsx
└── index.css            # Tailwind + glass / theme utilities
```

---

## Demo accounts (password for all: `demo123`)

| Role | Email |
|------|--------|
| Job seeker | `alex@employx.demo` |
| Recruiter | `recruiter@employx.demo` |
| Admin | `admin@employx.demo` |

Additional seed users (e.g. `sam@employx.demo`, `priya@employx.demo`) exist in mock data. You can also **sign up** a new account and pick a role.

---

## Features implemented (complete list)

### Authentication & access

- **Sign up** — name, email, password, role (job seeker / recruiter / admin), skills, headline, location, bio; new users stored in mock `extra_users` + `localStorage`.
- **Login** — mock validation against seed + extra users; session stored in `localStorage`.
- **Sign out** — clears session and redirects to the **landing page** (`/`) so protected routes do not send users to login by mistake.
- **Protected routes** — `/app/*` requires a logged-in user.
- **Role routes** — e.g. recruiter-only and admin-only paths reject other roles and redirect to the dashboard.

### UI / UX (global)

- **Landing page** — hero, CTAs, animated feature cards, glass-style panels.
- **App shell** — **sidebar** (role-aware links), **top navbar** with global search (navigates to jobs with `?q=`), **profile shortcut**, **notification bell**, **theme toggle** (light / dark / system).
- **Glassmorphism** — frosted cards, gradients, mesh background utilities in `index.css`.
- **Dark mode** — class-based dark theme with persistence.
- **Toast notifications** — success / error / info toasts for actions.
- **Skeleton loaders** — used on dashboard/jobs while mock “loading” delays run.
- **Framer Motion** — page and component transitions where used.
- **Responsive layout** — mobile sidebar drawer, responsive grids.

### Job seeker

- **Dashboard** — profile summary, skill tags, stats (applications, saved jobs, top match %), **recommended jobs** sorted by **skill match %** vs job required skills.
- **Job listings** — browse all jobs; **search** + **location** + **minimum match %** (seekers); jobs ranked by match for seekers.
- **Job detail** — full description, skills, salary, experience; **apply** (creates application); **bookmark**; match badge for seekers.
- **Applications** — list of the seeker’s applications with status and link to the job.
- **Profile** — edit name, headline, location, bio, skills (comma-separated); persisted for mock “extra” users where applicable.
- **Resume analyzer** — upload **PDF / DOCX / TXT** (in-browser text extraction); **ATS-style score** and **AI-style risk** heuristics; suggestions; scores are **deterministic from extracted text** (same file → same scores; different resume → different scores).

### Recruiter

- **Dashboard** — stats for your listings, applicant counts per job, quick links (post job, view job, edit).
- **Post / edit job** — create jobs stored in `extra_jobs` + `localStorage`; edit merges with seed jobs via override copy; fields include title, company, location, experience, salary, skills, description.
- **Delete job** — removes listing (and related applications from mock state) where implemented.
- **Applicants** — jobs you **own** (`recruiterId`); list of applicants per job with status and applied date.
- **Applicant analysis** — **Analyze applicant** opens a modal with profile, bio, skills, **role match %**, strengths/gaps, matched vs missing skills vs the job posting.
- **Interview notification** — from the analysis modal, **Send interview notification** sends an **in-app notification** to the candidate, sets application status to **interview**, optional custom message; duplicate sends blocked for the same application.

### Admin

- **Dashboard** — platform-style stats (users, jobs, applications), dummy weekly chart, quick links.
- **Admin console** — tables/lists for **users**, **jobs**, **applications** (read-only UI over mock data).

### Notifications

- **Job seekers (and non-recruiter inbox)** — bell shows **real** items from `localStorage`: interview invites with title, body, recruiter name, time; unread count; mark read on open; link to job.
- **Recruiters** — helper text in the dropdown explaining that invites are sent from **Applicants → Analyze**.

### Recommendation & analysis logic (frontend)

- **Match %** = (matching skills ÷ total job skills) × 100; used on job cards and seeker dashboards.
- **ATS / resume heuristics** — length, sections, contact info, metrics, bullets, keywords (`utils/resumeAnalyzer.js`).
- **AI-style risk** — buzzwords, sentence uniformity, clichés, lack of metrics (`utils/resumeAnalyzer.js`).
- **Applicant vs job** — recruiter view uses `utils/applicantAnalysis.js` for match, strengths, gaps, summary text.

### Data & persistence (mock)

- **Seed data** — `src/data/users.js`, `jobs.js`, `applications.js`.
- **localStorage keys** (prefix `employx_`) — user session, theme, applications, bookmarks, extra jobs, deleted job IDs, extra signups, **notifications**.
- **Mock services** — `src/services/mockApi.js` (`getJobs`, `getUser`, `applyJob`, `loginUser` with async delays); `resumeAnalysisApi.js` wraps resume text analysis.

### Backend-ready design

- Keep API-shaped functions under `src/services/` and replace internals with `fetch`/`axios` to a **Node + MongoDB** (or any) backend.
- `DataContext` centralizes jobs, applications, bookmarks, and notifications for easier rewiring.

---

## Limitations (demo scope)

- No real email, SMS, or push — interview “notifications” are **in-app + localStorage** only.
- **PDF** text extraction fails on **scanned/image-only** PDFs (no OCR).
- **Legacy `.doc`** files are not supported (use **DOCX** or **PDF**).
- ATS / AI scores are **heuristics**, not trained ML models.

---

## License

Private / educational use unless you add a license file.

---

## Author

**EmployX** — Job Recommendation System (hackathon / portfolio demo).
