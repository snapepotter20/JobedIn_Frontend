# JobedIn Frontend

Frontend for a full-stack Job Portal application built using React and Vite.

This application supports:

- JWT Authentication
- Email OTP Verification
- Role-based dashboards
- Recruiter job posting
- Candidate applications
- Admin approvals
- Responsive modern UI

---

# Tech Stack

- React.js
- Vite
- React Router DOM
- CSS
- Lucide React
- React Icons

---

# Features

## Authentication

- Login/Register
- JWT based authentication
- Email OTP verification
- Password visibility toggle
- Protected routes

---

## Candidate Features

- View jobs
- Apply to jobs
- View applications
- Manage profile

---

## Recruiter Features

- Company profile management
- Post jobs
- View applicants
- Manage listings

---

## Admin Features

- Approve recruiters
- Manage jobs
- Monitor candidates

---

# Project Structure

```bash
src/
│
├── api/
├── auth/
├── components/
├── features/
│   ├── admin/
│   ├── recruiter/
│   └── candidate/
├── navigation/
├── pages/
└── styles/
```

---

# Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:8080
```

---

# Installation

Clone repository:

```bash
git clone https://github.com/YOUR_USERNAME/jobedin-frontend.git
```

Move inside project:

```bash
cd jobedin-frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

# Backend Repository

Backend runs on Spring Boot.

Make sure backend is running before starting frontend.

---

# Authentication Flow

```text
Register
→ Receive OTP on Email
→ Verify OTP
→ JWT Generated
→ Access Dashboard
```

---

# Screens Included

- Authentication Page
- OTP Verification Page
- Admin Dashboard
- Recruiter Dashboard
- Candidate Dashboard

---

# Future Improvements

- Resume upload
- Real-time notifications
- Advanced job filters
- Pagination
- Dark mode
- Google OAuth

---

# Author

Sahil Kumar
