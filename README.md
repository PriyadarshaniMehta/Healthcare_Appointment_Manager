# AI-Powered Healthcare Appointment Management System

A full-stack Healthcare Appointment Management System that enables patients to register, log in, book appointments with doctors, receive email confirmations, and analyze symptoms using Google's Gemini AI.

---

## Live Demo

### Frontend
(https://healthcare-appointment-manager-yiym.onrender.com)

### Backend
https://healthcare-backend-n5pv.onrender.com/

---

## Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Role-Based Authorization (Patient / Doctor / Admin)

### Doctor Management
- Add Doctor
- View Available Doctors

### Appointment Management
- Book Appointment
- View Appointments
- Appointment Status

### AI Symptom Analysis
- Powered by Google Gemini AI
- Suggests:
  - Possible Condition
  - Recommended Specialist
  - Urgency Level
  - General Advice

### Email Notifications
- Appointment Confirmation Email
- Sent automatically using Nodemailer and Gmail SMTP

---

# Tech Stack

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- PostgreSQL (Supabase)
- Prisma ORM

## Authentication
- JWT
- bcrypt

## AI
- Google Gemini API

## Email
- Nodemailer

## Deployment
- Render
- GitHub

---


# Installation

## Clone Repository

```bash
git clone https://github.com/PriyadarshaniMehta/Healthcare_Appointment_Manager.git
```

## Backend

```bash
cd backend
npm install
```

Create a `.env` file.

```env
DATABASE_URL=

DIRECT_URL=

JWT_SECRET=

GEMINI_API_KEY=

EMAIL_USER=

EMAIL_PASS=
```

Run the backend

```bash
npm run dev
```

---

## Frontend

Open

```
frontend/index.html
```

using Live Server.

---

#  API Endpoints

## User

POST `/api/users/register`

POST `/api/users/login`

---

## Doctors

POST `/api/doctors`

GET `/api/doctors`

---

## Appointments

POST `/api/appointments`

GET `/api/appointments`

---

## AI

POST `/api/ai/symptoms`

---

#  Screenshots

Add screenshots of:

- ![Home](screenshots/home.png)
- ![Login](screenshots/login.png)
- ![Dashboard](screenshots/dashboard.png)
- ![AI_Symptom_Analysis](screenshots/ai.png)
- ![Appointment_Booking](screenshots/appointment.png)
- ![Email Confirmation](screenshots/email.png)

---

#  Future Enhancements

- Google Calendar Integration
- SMS Notifications
- Doctor Availability Scheduling
- Video Consultation
- Payment Gateway
- Medical History Management

---

# Author

**Priyadarshani Mehta**

B.Tech Computer Science (AI & ML)

Pranveer Singh Institute of Technology

GitHub:
https://github.com/PriyadarshaniMehta

---

#  Acknowledgements

- Google Gemini API
- Prisma
- Supabase
- Render
- Express.js